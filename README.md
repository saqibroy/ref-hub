# Ref Hub

Ref Hub is an Astro site for comparing referral and bonus offers across finance-adjacent categories like banking, brokers, and crypto.

## Tech Stack

- Astro
- TypeScript
- Tailwind CSS
- `@astrojs/sitemap`

## Getting Started

Install dependencies:

```sh
npm install
```

Start the dev server:

```sh
npm run dev
```

Build for production:

```sh
npm run build
```

Preview the production build:

```sh
npm run preview
```

## Project Structure

```text
public/
  logos/
src/
  components/
  data/
    offers.json
  layouts/
  pages/
    offers/
    banking-bonuses/
    broker-bonuses/
```

Offer data lives in `src/data/offers.json`. Each entry uses:

```json
{
  "id": "string-slug",
  "name": "Provider Name",
  "category": "banking",
  "logo": "/logos/provider.svg",
  "bonusAmount": "€50",
  "bonusDescription": "Short offer summary.",
  "requirements": ["Requirement one"],
  "affiliateLink": "https://example.com/ref/provider",
  "lastVerified": "2026-06-14",
  "officialProgram": true
}
```

## Configuration

Set `PUBLIC_SITE_URL` in `.env` for local development and in your hosting provider's environment variables for deployments. This value controls canonical URLs, robots.txt, and sitemap output.

## Notes

This project includes placeholder offer data and placeholder logo assets. Verify all bonus amounts, requirements, affiliate links, and provider terms before publishing.
