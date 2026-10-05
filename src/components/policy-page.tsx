import type { ReactNode } from "react";
import { Footer, Header, TopBar } from "@/components/site-chrome";

export function PolicyPageShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-brand-cream text-brand-ink">
      <TopBar />
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-black text-brand-green sm:text-4xl">
          {title}
        </h1>
        <div className="mt-8 space-y-6 text-sm font-medium leading-relaxed text-brand-ink/80 sm:text-base">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function PolicySection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-xl font-black text-brand-green">{title}</h2>
      <div className="mt-2 space-y-3">{children}</div>
    </section>
  );
}
