# Veeranjaneya Medical & Fancy — Informational Business Website

Official informational website for **Veeranjaneya Medical & Fancy**, an established medical and fancy store on Kurnool Road, Opposite Mourya Inn, Ongole, Andhra Pradesh, India – 523001.

Built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

> **Note:** This is strictly an informational website for a physical medical store. It does not support online medicine ordering, shopping carts, checkout, payments, or prescription uploads.

---

## Project Folder Structure

```text
veeranjaneya-medical/
├── public/
│   ├── images/
│   │   ├── hero/          # Hero & About section visuals
│   │   ├── products/      # Representative category & product visuals
│   │   ├── gallery/       # Store gallery placeholders (replace with real photos)
│   │   └── owner/         # Owner photograph placeholder
│   ├── logo.svg           # Full horizontal SVG logo
│   ├── favicon.svg        # Compact SVG favicon
│   ├── robots.txt         # Search engine crawling rules
│   └── sitemap.xml        # Sitemap template (update domain after deployment)
├── src/
│   ├── assets/            # Reusable SVG BrandLogo component
│   ├── components/        # All 15 page sections, FloatingButtons, ScrollToTop, LegalModal
│   ├── data/              # Centralized business info, categories, products, gallery config
│   ├── hooks/             # Scroll & active-section hooks
│   ├── utils/             # WhatsApp URL builders & Asia/Kolkata opening-hours helper
│   ├── App.jsx            # Main single-page layout
│   ├── main.jsx           # React entry point
│   └── index.css          # Tailwind CSS & accessibility base styles
├── index.html             # SEO meta tags, Open Graph, fonts, LocalBusiness JSON-LD
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

---

## 1. Prerequisites & Opening in VS Code

### Installing Node.js
1. Visit [https://nodejs.org/](https://nodejs.org/) and download the **LTS (Long Term Support)** version for Windows, macOS, or Linux.
2. Run the installer with default settings (this installs both `node` and `npm`).
3. Verify installation in a terminal:
   ```bash
   node -v
   npm -v
   ```
   *(On Windows PowerShell, if `npm` gives a script execution-policy error, run `npm.cmd` instead or use Command Prompt / Git Bash.)*

### Opening the Project in VS Code
1. Open **Visual Studio Code**.
2. Click **File → Open Folder...** and select the `veeranjaneya-medical` folder.
3. Open the integrated terminal in VS Code via **Terminal → New Terminal** (`Ctrl + ~`).

---

## 2. Local Development & Production Build

### Installing Dependencies
```bash
npm install
```

### Running the Development Server
```bash
npm run dev
```
Open the local URL printed in the terminal (typically `http://localhost:5173`).

### Creating the Production Build
```bash
npm run build
```
This outputs optimized static files into the `dist/` directory.

### Previewing the Production Build
```bash
npm run preview
```
Open the preview URL printed in the terminal to test the production bundle locally.

---

## 3. Deploying to GitHub & Vercel

### Uploading the Project to GitHub
1. Create a free account or sign in at [https://github.com](https://github.com).
2. Click **New Repository**, name it `veeranjaneya-medical`, and keep it Public or Private.
3. In your VS Code terminal inside `veeranjaneya-medical/`, run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Veeranjaneya Medical & Fancy website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/veeranjaneya-medical.git
   git push -u origin main
   ```

### Connecting to Vercel & Deploying
1. Sign in at [https://vercel.com](https://vercel.com) using your GitHub account.
2. Click **Add New... → Project**.
3. Import your `veeranjaneya-medical` GitHub repository.
4. Vercel auto-detects **Vite**:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**. Your site will build and go live on a `.vercel.app` URL.

### Connecting a Custom Domain
1. In your Vercel project dashboard, open **Settings → Domains**.
2. Enter your purchased domain name (for example, `veeranjaneya-medical.com`) and click **Add**.
3. Follow Vercel's instructions to add the `A` / `CNAME` DNS records at your domain registrar.
4. Once your custom domain is live, update the placeholder domain in:
   - `index.html` (`<link rel="canonical" href="https://your-domain.com/" />` and Open Graph URLs if added)
   - `public/sitemap.xml` (`<loc>https://your-domain.com/</loc>`)
   - `public/robots.txt` (`Sitemap: https://your-domain.com/sitemap.xml`)
   - `src/data/business.js` (`seo.siteUrl`)

---

## 4. Updating Store Content & Photographs

All content and visuals are separated from UI components for easy maintenance:

### Replacing Shop Photographs
- **Gallery photos:** Add your real shop photographs into `public/images/gallery/`, update the `src` paths in `src/data/gallery.js`, and change `isPlaceholder: true` to `isPlaceholder: false`.
- **Owner photograph:** Place the owner's actual photograph in `public/images/owner/` (e.g., `gv-rajani.jpg`) and update the image path in `src/components/Owner.jsx`.
- **Hero & About visuals:** Replace `public/images/hero/pharmacy-hero.jpg` and `public/images/hero/about-pharmacy.jpg` with actual store interior photos if desired.

### Updating Product Categories & Search Catalogue
- **Five Main Categories:** Edit `src/data/categories.js` to adjust descriptions, representative items, images, or WhatsApp pre-filled messages.
- **Searchable Catalogue:** Edit `src/data/products.js` to add, remove, or update searchable items and keywords.

### Updating Business Information & Opening Hours
- Edit `src/data/business.js` to update phone/WhatsApp numbers, email address, street address, Plus Code, Google Maps query, opening hours, or legal disclaimers.
- Opening hours live status (`Open Now` / `Closed`) is calculated dynamically in `src/utils/openingHours.js` using the `Asia/Kolkata` timezone.
