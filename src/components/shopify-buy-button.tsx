import { useEffect, useId, useRef, useState } from "react";
import { getShopifyConfig } from "@/lib/shopify";

const SCRIPT_URL = "https://sdks.shopifycdn.com/buy-button/latest/buy-button-storefront.min.js";

type ShopifyBuyUI = {
  createComponent: (
    type: string,
    config: {
      id: string | number;
      node: HTMLElement;
      moneyFormat?: string;
      options?: Record<string, unknown>;
    },
  ) => { destroy?: () => void } | void;
};

type ShopifyBuyGlobal = {
  buildClient: (opts: { domain: string; storefrontAccessToken: string }) => unknown;
  UI: {
    onReady: (client: unknown) => Promise<ShopifyBuyUI>;
  };
};

declare global {
  interface Window {
    ShopifyBuy?: ShopifyBuyGlobal;
  }
}

let scriptLoadPromise: Promise<void> | null = null;

function loadBuyButtonScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.ShopifyBuy?.UI) return Promise.resolve();
  if (scriptLoadPromise) return scriptLoadPromise;

  scriptLoadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_URL}"]`);
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Buy Button script failed")), {
        once: true,
      });
      if (window.ShopifyBuy?.UI) resolve();
      return;
    }

    const script = document.createElement("script");
    script.async = true;
    script.src = SCRIPT_URL;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Buy Button script failed"));
    document.head.appendChild(script);
  });

  return scriptLoadPromise;
}

const BUY_BUTTON_OPTIONS = {
  product: {
    contents: {
      img: false,
      imgWithCarousel: false,
      title: false,
      price: false,
      options: true,
      quantity: true,
      button: true,
      buttonWithQuantity: false,
      description: false,
    },
    styles: {
      product: {
        "text-align": "left",
        "@media (min-width: 601px)": {
          "max-width": "100%",
          "margin-left": "0",
          "margin-bottom": "0",
        },
      },
      button: {
        "background-color": "#1f5c3a",
        "border-radius": "999px",
        ":hover": {
          "background-color": "#16472c",
        },
        ":focus": {
          "background-color": "#16472c",
        },
      },
    },
    text: {
      button: "In winkelmand",
    },
  },
  cart: {
    text: {
      total: "Subtotaal",
      button: "Afrekenen",
      empty: "Je winkelmand is leeg",
      notice: "Verzendkosten worden berekend bij het afrekenen",
    },
  },
  toggle: {
    styles: {
      toggle: {
        "background-color": "#1f5c3a",
        ":hover": {
          "background-color": "#16472c",
        },
      },
    },
  },
} as const;

export function ShopifyBuyButton({ shopifyProductId }: { shopifyProductId?: string }) {
  const reactId = useId();
  const mountId = `product-buy-button-${reactId.replace(/:/g, "")}`;
  const nodeRef = useRef<HTMLDivElement>(null);
  const componentRef = useRef<{ destroy?: () => void } | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const mountNode = nodeRef.current;

    async function init() {
      const config = getShopifyConfig();
      if (!shopifyProductId) {
        setMessage("Koopknop volgt binnenkort");
        return;
      }
      if (!config) {
        setMessage("Koopknop volgt binnenkort");
        return;
      }

      setMessage(null);

      try {
        await loadBuyButtonScript();
        if (cancelled || !window.ShopifyBuy || !mountNode) return;

        // Clear previous mount contents (Strict Mode remounts)
        mountNode.innerHTML = "";
        if (componentRef.current?.destroy) {
          componentRef.current.destroy();
          componentRef.current = null;
        }

        const client = window.ShopifyBuy.buildClient({
          domain: config.domain,
          storefrontAccessToken: config.storefrontAccessToken,
        });

        const ui = await window.ShopifyBuy.UI.onReady(client);
        if (cancelled || !mountNode) return;

        const component = ui.createComponent("product", {
          id: shopifyProductId,
          node: mountNode,
          moneyFormat: "%E2%82%AC%7B%7Bamount_with_comma_separator%7D%7D",
          options: BUY_BUTTON_OPTIONS as unknown as Record<string, unknown>,
        });

        componentRef.current = component ?? null;
      } catch {
        if (!cancelled) setMessage("Koopknop kon niet worden geladen");
      }
    }

    void init();

    return () => {
      cancelled = true;
      if (componentRef.current?.destroy) {
        componentRef.current.destroy();
        componentRef.current = null;
      }
      if (mountNode) mountNode.innerHTML = "";
    };
  }, [shopifyProductId]);

  return (
    <div className="w-full max-w-md">
      {message && (
        <p className="mb-3 rounded-2xl border border-brand-green/15 bg-white/60 px-4 py-3 text-sm font-semibold text-brand-ink/50">
          {message}
        </p>
      )}
      <div
        id={mountId}
        ref={nodeRef}
        className={`shopify-buy-button-root min-h-[3.5rem] w-full [&_iframe]:max-w-full ${message ? "hidden" : ""}`}
      />
    </div>
  );
}
