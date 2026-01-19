export const SHOPIFY_CONFIG = {
  storeDomain: process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN,
  storefrontAccessToken: process.env.NEXT_PUBLIC_SHOPIFY_TOKEN,
}

export const DROPPI_CONFIG = {
  apiKey: process.env.DROPPI_API_KEY,
  apiUrl: 'https://api.dropi.co',
}

export const PAYMENT_GATEWAYS = {
  wompi: {
    publicKey: process.env.WOMPI_PUBLIC_KEY,
    enabled: true,
  },
  mercadopago: {
    publicKey: process.env.MERCADOPAGO_PUBLIC_KEY,
    enabled: true,
  }
}

export const ANALYTICS = {
  ga4: process.env.NEXT_PUBLIC_GA4_ID,
  metaPixel: process.env.NEXT_PUBLIC_META_PIXEL_ID,
  tiktokPixel: process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID,
}
