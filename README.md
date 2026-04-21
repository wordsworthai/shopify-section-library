# shopify-section-library

A modular Shopify starter theme built around reusable sections and snippets. Sections are independently styled and configurable through the Shopify theme editor. Built with Tailwind CSS v4.

## Requirements

- [Shopify CLI](https://shopify.dev/docs/api/shopify-cli)
- Node.js (for Tailwind CSS build)
- A Shopify Partner account or development store

## Install

```bash
npm install
cp -n config/settings_data.json.example config/settings_data.json 2>/dev/null || true
```

## Build

Compile Tailwind CSS (watch mode during development):

```bash
npm run dev
```

This compiles `assets/input.css` → `assets/output.css`.

## Deploy

```bash
shopify theme dev --store your-store.myshopify.com
shopify theme push --store your-store.myshopify.com
```

## Structure

- `layout/theme.liquid` — Main HTML entry point; wraps all page content
- `sections/` — Modular page components with schema-defined settings blocks
- `snippets/` — Reusable Liquid partials included by sections and layouts
- `templates/` — JSON page definitions that compose sections into pages
- `config/settings_schema.json` — Theme customization UI schema (colors, fonts, logo)
- `assets/` — CSS, JavaScript, and static assets

## Support

Best-effort maintenance unless stated otherwise. No warranty; see [LICENSE](LICENSE).

## License

MIT — see [LICENSE](LICENSE).
