git pull
set -a; . /docker/de_knip/.env; set +a
docker build --build-arg VITE_SHOPIFY_STORE_DOMAIN="$VITE_SHOPIFY_STORE_DOMAIN" --build-arg VITE_SHOPIFY_STOREFRONT_TOKEN="$VITE_SHOPIFY_STOREFRONT_TOKEN" -t deknip:$(git rev-parse --short HEAD) .
# then set image: deknip:<that tag> in /docker/de_knip/docker-compose.yml and run:

cd /docker/de_knip && docker compose -f docker-compose.yml up -d --force-recreate

/root/deploy-deknip.sh