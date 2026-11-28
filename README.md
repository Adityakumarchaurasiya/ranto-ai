# Ranto AI Website

Official website for **Ranto AI** (https://www.rantoai.me), an AI automation, website and custom software agency.
*Intelligence. Automation. Growth.*

Built as a static, frontend-only site with **React + Vite + Tailwind CSS + Lucide Icons**. There is no backend or database. The contact form sends email through [Web3Forms](https://web3forms.com).

## Features

- Responsive layout: sticky navbar, hero with animated workflow card, metrics, services, 4-step process, filterable solutions, contact, footer
- Contact form with validation, loading state, success screen and `mailto:` fallback
- SEO: meta tags, canonical link, Open Graph and Twitter cards, JSON-LD (Organization and ProfessionalService), `robots.txt`, `sitemap.xml`
- Semantic HTML5 with a single `<h1>`

## Project structure

```
ranto-ai/
├── public/            logo files, favicon, og-image, robots.txt, sitemap.xml
├── src/
│   ├── App.jsx        all page sections and components
│   ├── main.jsx       app entry
│   └── index.css      Tailwind and global styles
├── index.html         SEO meta tags and JSON-LD
├── .env.example       template for environment variables
├── tailwind.config.js brand colors and fonts
└── package.json
```

## Requirements

- [Node.js](https://nodejs.org) 18 or newer

## Setup

1. Install dependencies:
   ```
   npm install
   ```
2. Create your environment file:
   ```
   cp .env.example .env
   ```
   (On Windows, copy `.env.example` and rename the copy to `.env`.)
3. Open `.env` and set:
   ```
   VITE_WEB3FORMS_ACCESS_KEY=your_key_here
   VITE_LINKEDIN_URL=https://www.linkedin.com/company/your-page
   ```
   Get a free access key at https://web3forms.com using `hr@rantoai.me`.
4. Start the local dev server:
   ```
   npm run dev
   ```
   Open the address shown in the terminal (usually http://localhost:5173).

## Build for production

```
npm run build
```

This creates a `dist/` folder, which is the finished website. Preview it locally with `npm run preview`.

Environment variables are baked in at build time, so rebuild after changing `.env`.

## Deploy to Netlify

**Option A: drag and drop**
1. Run `npm run build` on your computer.
2. In Netlify, open your site, go to Deploys, and drag the `dist/` folder onto the page.

**Option B: GitHub**
1. Push the project to GitHub (`.gitignore` keeps `node_modules`, `dist` and `.env` out).
2. In Netlify, choose Add new site, then Import from Git, and select the repository.
3. Build command: `npm run build`. Publish directory: `dist`.
4. Under Site configuration, then Environment variables, add `VITE_WEB3FORMS_ACCESS_KEY` and `VITE_LINKEDIN_URL`.
5. Deploy.

## Connect the domain (Namecheap and Netlify)

1. In Netlify, go to Domain management and click Add a domain. Add `rantoai.me`.
2. In Namecheap, open Domain List, then Manage, then Advanced DNS. Keep Nameservers on Namecheap BasicDNS.
3. Delete the default parking and URL redirect records.
4. Add these records:

   | Type  | Host | Value                         |
   |-------|------|-------------------------------|
   | A     | @    | 75.2.60.5                     |
   | CNAME | www  | your-site-name.netlify.app    |

5. In Netlify, set `www.rantoai.me` as the primary domain so `rantoai.me` redirects to it.
6. Wait for DNS (15 minutes to 24 hours), then provision the HTTPS certificate in Netlify.

## After launch: Google setup

1. Add `https://www.rantoai.me` to [Google Search Console](https://search.google.com/search-console) and verify it (DNS TXT record in Namecheap).
2. Submit `https://www.rantoai.me/sitemap.xml`.
3. Use URL Inspection on the homepage and click Request indexing.
4. Add the site to Bing Webmaster Tools.
5. Use the same company name, logo and description on LinkedIn and other profiles, and link them to the site.
6. Create a Google Business Profile only if you meet clients in person or travel to them. Online-only businesses are not eligible.

## Customize

- **Text and sections:** edit `src/App.jsx` (arrays at the top hold services, process steps, projects and metrics).
- **Colors and fonts:** edit `tailwind.config.js` and the font link in `index.html`.
- **SEO text:** edit the title, description and JSON-LD in `index.html`.
- **Founders (recommended):** add a `founder` and `sameAs` (LinkedIn URL) to the JSON-LD in `index.html`.
- **Sample projects:** replace the three placeholder solutions in `src/App.jsx` with real work.

## Scripts

| Command           | What it does                    |
|-------------------|---------------------------------|
| `npm run dev`     | Start the local dev server      |
| `npm run build`   | Create the production `dist/`   |
| `npm run preview` | Preview the production build    |

## Contact

Email: hr@rantoai.me
Website: https://www.rantoai.me