# Karwin E-commerce

E-commerce de productos de belleza facial - Dropshipping Colombia

## Stack Tecnológico

- **Frontend**: Next.js 14 + React 18
- **Estilos**: Tailwind CSS
- **E-commerce**: Shopify + Droppi
- **Pagos**: Wompi, MercadoPago
- **Analytics**: GA4, Meta Pixel, TikTok Pixel

## Estructura del Proyecto

```
karwin/
├── src/
│   ├── components/
│   │   ├── home/          # Componentes de página principal
│   │   ├── product/       # Componentes de producto
│   │   ├── checkout/      # Componentes de checkout
│   │   └── shared/        # Componentes compartidos
│   ├── styles/            # Estilos globales
│   ├── utils/             # Utilidades (analytics, helpers)
│   ├── hooks/             # Custom hooks
│   └── contexts/          # Context providers
├── public/                # Assets estáticos
├── config/                # Configuración
└── package.json
```

## Instalación

```bash
npm install
cp .env.example .env.local
# Configurar variables de entorno
npm run dev
```

## Paleta de Colores

- **Nude Rosado**: #F5E6E8
- **Negro**: #000000
- **Dorado**: #D4AF87
- **Blanco**: #FFFFFF

## Métricas Objetivo

- Conversión: 2-3%
- ROAS: > 3x
- LCP: < 2.5s
- PageSpeed: > 85
