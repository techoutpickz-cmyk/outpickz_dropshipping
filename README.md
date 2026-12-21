# Outpickz Dropshipping – Next.js

Responsive landing page implemented from the supplied 869 × 1810 reference design. It uses the Next.js App Router, JavaScript, React and plain CSS; no CSS framework or remote image service is required.

## 1. Prerequisites
Install Node.js 22 LTS or another version supported by Next.js 15 (Node.js 20.9+), along with npm. To check the installation:
```bash
node -v
npm -v
```

## 2. Run locally
1. Extract the ZIP file.
2. Open the extracted `outpickz-dropshipping` folder in VS Code.
3. Open Terminal > New Terminal.
4. Install the locked dependencies:
   ```bash
   npm ci
   ```
5. Run the development server:
   ```bash
   npm run dev
   ```
6. Open http://localhost:3000 in your browser. If the port is busy, use the port printed in the terminal.
7. Press Ctrl+C in the terminal to stop the server.

## 3. Production build
```bash
npm run build
npm start
```
Open http://localhost:3000 again. Build output and dependencies are generated locally and are not included in the ZIP.

## Project structure
```
outpickz-dropshipping/
  app/
    layout.js         # root layout and metadata
    page.js           # all landing page sections and FAQ content
    globals.css       # styling, layout and responsive breakpoints
  components/
    Header.js         # navigation, selected links and mobile menu
    Icons.js          # custom line icons
    site-config.js    # centralized CTA, footer and contact destinations
  public/images/
    hero.webp
    entrepreneur.webp
    warehouse.webp
    logo.webp
    logo-footer.webp
  next.config.mjs
  package.json
  package-lock.json
  README.md
```

## Responsive layout
Desktop: full horizontal navigation, two-column introductory sections, five steps, two-column benefits and FAQs, and four service columns. Smaller laptops and tablets: collapsible navigation and adaptive spacing. Portrait tablets: adaptive three-column steps and two-column service grids. Phones: stacked sections, touch-friendly buttons, two-column step and service grids where space permits, and one-column FAQ and benefit cards. Extra-small phones (360px or narrower): one-column steps and services.

## Image and layout notes
- The warehouse hero, entrepreneur, warehouse team image and both logo crops are extracted from the exact screenshot you supplied. They are separate local WebP assets, not a full-page image.
- The screenshot is only 869 pixels wide, so the original stand-alone source photographs and logo artwork are not available at higher resolution. Replace the files under `public/images/` with original high-resolution versions if you have them. Keep the intended aspect ratios and update matching width/height attributes if needed.
- The screenshot does not identify the font or source vector icon set. The implementation uses a similar system sans-serif and custom line icons. The desktop layout is adapted for different viewport sizes rather than being a fixed-width pixel image.
- All content is genuine selectable HTML with CSS.

## Before deploying
- Set the official application/registration URL in `components/site-config.js` under `startUrl`.
- Replace the temporary email-based footer and social link destinations with your approved real URLs. These URLs are not visible in the screenshot; the email links are usable enquiry fallbacks, not actual cart, policy, or social pages.
- Review the FAQ answer drafts in `app/page.js`. The questions are taken from the reference, but answers are not shown in it and need brand approval.
- Review any promotional claims in the supplied visual before publishing, including investment, profit, shipping and payment statements.
- The website is a frontend landing page. It does not implement an account, checkout, inventory, registration backend, shipping tracker, or order-processing API.

## Validation
The production build was successfully compiled and statically generated. A production HTTP smoke test checks the HTML and image assets. Responsive CSS is included, but physical device and visual browser testing should be performed before release.
