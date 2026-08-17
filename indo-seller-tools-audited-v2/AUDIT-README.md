# Indo Seller Tools — Full Audit Build v2

Date: 2026-08-17

## Decision

This rebuild does **not** try to beat fee-database competitors at maintaining every Shopee/TikTok policy rule, and it does **not** try to become an ERP.

The product position is now:

> **Profit-first decision tools for marketplace sellers.**

The site asks sellers to enter the rates shown in their own seller dashboard, then answers higher-value decisions: net profit, break-even price, cost buffer, affiliate ceiling, ad buffer, COD risk, and live-session economics.

## Why this direction

Competitors such as DataPinter already go deep on platform fee components and promotion programs. ERP products such as BigSeller already connect order/settlement data and warn about negative-profit orders. Indo Seller Tools should therefore avoid maintaining a fragile universal fee database or imitating ERP workflows.

The gap this build targets is the layer between a fee table and an ERP: **fast scenario decisions before a seller changes price, affiliate rate, ads, discount, COD exposure, or live spend.**

## What changed

### 1. Canonical / indexing cleanup

- Standardized the site URL to `https://www.indosellertools.com`.
- Added/normalized canonical URLs on indexable pages.
- Rebuilt `sitemap.ts` so it contains only the 42 canonical, indexable routes.
- Removed fake `lastModified: new Date()` values from every sitemap entry.
- Standardized `robots.ts` to the same `www` host.
- Added language alternates where English/Indonesian counterparts exist.

### 2. Cannibalization cleanup

15 near-duplicate routes now permanently redirect to stronger intent owners:

| Old route | Canonical destination |
|---|---|
| `/categories/calculators` | `/tools` |
| `/categories/ecommerce-tools` | `/tools` |
| `/id/tools/kalkulator-komisi-shopee` | `/id/tools/kalkulator-biaya-shopee` |
| `/tools/shopee-commission-calculator` | `/tools/shopee-fee-calculator` |
| `/tools/shopee-discount-calculator` | `/tools/shopee-fee-calculator` |
| `/tools/shopee-free-shipping-calculator` | `/tools/shopee-fee-calculator` |
| `/tools/shopee-roi-calculator` | `/tools/shopee-fee-calculator` |
| `/tools/shopee-live-margin-calculator` | `/tools/shopee-live-profit-calculator` |
| `/tools/shopee-live-roi-calculator` | `/tools/shopee-live-profit-calculator` |
| `/tools/tiktok-commission-calculator` | `/tools/tiktok-affiliate-calculator` |
| `/tools/tiktok-shop-fee-calculator` | `/tools/tiktok-profit-calculator` |
| `/tools/tiktok-shop-margin-calculator` | `/tools/tiktok-profit-calculator` |
| `/tools/tiktok-shop-profit-calculator` | `/tools/tiktok-profit-calculator` |
| `/tools/tiktok-live-margin-calculator` | `/tools/tiktok-live-profit-calculator` |
| `/tools/tiktok-live-roi-calculator` | `/tools/tiktok-live-profit-calculator` |

The rule is now simple: **one search intent → one primary route**. A separate calculator survives only when the decision model is genuinely different.

### 3. Shopee core rebuilt as a Profit Guard

`/tools/shopee-fee-calculator`

`/id/tools/kalkulator-biaya-shopee`

Inputs include seller-entered marketplace fee plus product cost, packaging, affiliate, discount, ads/order, shipping subsidy, fixed fee, and other costs.

Outputs now include:

- net profit
- margin
- ROI (English tool)
- break-even price
- seller payout
- extra-cost buffer before loss
- extra percentage-fee buffer before loss
- fee stress test (+1 / +2 / +3 / +5 percentage points)

The calculator deliberately does not claim one official rate fits every seller.

### 4. TikTok Shop core rebuilt

`/tools/tiktok-profit-calculator`

`/id/tools/kalkulator-profit-tiktok-shop`

It now combines platform fee, affiliate, ads, discount and operational costs, then shows profit, margin, ROI, break-even price, cost buffer and the mathematical affiliate ceiling before break-even.

### 5. Promotion calculators made genuinely distinct

Kept as separate tools because their decision model differs from a basic order calculator:

- Shopee Affiliate Impact
- TikTok Affiliate Impact
- Shopee Ads ROI
- Shopee COD Profit Risk
- Shopee Live Profit
- TikTok Live Profit

Live calculators are now session-level P&L models instead of thin margin/ROI clones.

### 6. Marketplace tools hardened

Kept:

- Marketplace Profit Analyzer
- Marketplace Selling Price Calculator
- Marketplace Fee Comparison
- Lazada Fee Calculator
- Tokopedia Fee Calculator

Changes include removing arbitrary universal “good margin” warnings, setting marketplace percentage defaults to user-entered values where appropriate, and fixing the English Lazada cost formula that previously omitted product cost and counted packaging twice.

### 7. Broken / misleading utility logic fixed

- TikTok Affiliate Calculator no longer has the state bug where the creator-commission input updated the ads state.
- Product Title Generator no longer pretends to be live AI or injects unverified claims such as “Best Seller”, “Terlaris 2026”, or “Gratis Ongkir”. It is now a transparent rule-based title builder.
- WhatsApp Reply Generator is now a structured response builder instead of a static generic “AI” response.

### 8. Content strategy rebuilt

English guides were rewritten around formulas and decision frameworks instead of universal marketplace fee/margin claims. The methodology page now explains:

- which values come from the seller
- formulas used by the tools
- what “break-even” means
- what the site deliberately does not assume
- how to verify a result against Seller Centre / settlement records

### 9. Home and tool hubs rebuilt

The old “lots of tools” positioning was replaced by a clearer promise:

> **Know the profit before you chase the order.**

Tools are grouped by decision:

- order economics
- pricing
- promotion decisions
- business / period economics
- marketplace utilities

## Strategic route map

### KEEP + strengthen

- `/tools/shopee-fee-calculator`
- `/tools/tiktok-profit-calculator`
- `/tools/marketplace-profit-analyzer`
- `/tools/marketplace-price-calculator`
- `/tools/shopee-affiliate-calculator`
- `/tools/tiktok-affiliate-calculator`
- `/tools/shopee-ads-roi-calculator`
- `/tools/shopee-cod-calculator`
- `/tools/shopee-live-profit-calculator`
- `/tools/tiktok-live-profit-calculator`
- `/tools/lazada-fee-calculator`
- `/tools/tokopedia-fee-calculator`
- `/tools/marketplace-fee-comparison`
- `/tools/product-title-generator`
- `/tools/whatsapp-reply-generator`
- Indonesian counterparts that have a distinct intent

### MERGE / REDIRECT

The 15 routes in the cannibalization table above.

### DO NOT add yet

Do not create another calculator merely because a long-tail keyword exists. Add a new indexed route only when all three are true:

1. the user decision is materially different;
2. the inputs/outputs are materially different;
3. the page can stand on its own without copying most of another page.

## Deployment

This ZIP is a complete source package assembled from the audited `app/` plus the current project configuration/dependencies needed by the audited code.

`package-lock.json` is intentionally not included. The dependency list is unchanged from the current repository; when replacing an existing project you can keep your current lock file. If starting from the ZIP alone, run `npm install` once to generate a new lock file.

Recommended procedure:

1. Back up the current repository or create a Git branch.
2. Replace the project files with this package.
3. If you kept the existing `package-lock.json`, run `npm ci`; otherwise run `npm install`.
4. Run `npm run dev` and check the core routes.
5. Run `npm run build` before pushing.
6. Push to GitHub and let Vercel deploy.
7. After deployment, verify redirects, canonical tags, sitemap, `robots.txt`, and `ads.txt` on production.

## Minimum production QA

Check these URLs manually after deploy:

- `/`
- `/tools`
- `/tools/shopee-fee-calculator`
- `/tools/tiktok-profit-calculator`
- `/tools/shopee-ads-roi-calculator`
- `/tools/shopee-cod-calculator`
- `/tools/shopee-live-profit-calculator`
- `/id`
- `/id/tools/kalkulator-biaya-shopee`
- `/id/tools/kalkulator-profit-tiktok-shop`
- `/sitemap.xml`
- `/robots.txt`
- `/ads.txt`

Then test at least these redirects:

- `/tools/shopee-commission-calculator` → `/tools/shopee-fee-calculator`
- `/tools/tiktok-shop-fee-calculator` → `/tools/tiktok-profit-calculator`
- `/tools/shopee-live-roi-calculator` → `/tools/shopee-live-profit-calculator`

## What to measure for the next 28 days

Do not judge this rebuild by total page count. Track:

1. number of queries entering positions 10–30;
2. `kalkulator shopee` and related Shopee cluster positions;
3. impressions/clicks of the two core Shopee/TikTok pages;
4. whether redirected pages disappear and destination pages accumulate impressions;
5. calculator engagement in Vercel Analytics if available.

The next optimization should be based on those signals, not on adding another batch of thin tools.
