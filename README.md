# Venkateswararao Banday — Executive Portfolio

Public portfolio site for **Venkateswararao Banday (VB)** — multi-sector operations, supply chain and business transformation leader based in London, with the right to work in the UK and India.

**Live site:** https://venkatbanday.github.io/venkateswararao-banday-portfolio/
**GitHub:** https://github.com/venkatbanday · **LinkedIn:** https://www.linkedin.com/in/venkateswararao-banday

## Deploying on GitHub Pages

1. Upload the **contents** of this folder to the **root** of the `venkateswararao-banday-portfolio` repository (`index.html` must sit at the top level, not inside another folder).
2. Keep the folder structure exactly as below — the page loads its styles, script and images from `assets/`.
3. In GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. After a minute or two the site is live at the URL above.

## Repository structure

```
index.html            Main page (all content)
404.html              Friendly "page not found" screen
favicon.svg           Browser icon
robots.txt            Search-engine rules
sitemap.xml           Sitemap for search engines
.nojekyll             Tells GitHub Pages to serve files as-is
assets/
  styles.css          All styling (light + dark themes)
  main.js             Interactions (theme, filters, search, contact card)
  vb-banner.webp      Hero banner (web-optimised)
  vb-banner.png       Full-resolution banner (download)
  og-image.jpg        1200×630 preview image for LinkedIn / WhatsApp / social shares
  apple-touch-icon.png
documents/            CV, LinkedIn profile, selected projects and
                      digital products register (PDF + Word)
```

## Features

- Responsive layout with automatic light / dark theme (follows the visitor's device; manual toggle)
- Recruiter snapshot, achievements, timeline experience, target-role families and credentials
- Nine business-transformation projects with sector filters
- Thirteen free live apps with category filter and search, plus five project showcases
- Download centre for CV and profile documents (PDF and Word) and a one-click "Save contact" card (.vcf)
- Social-share preview image, structured data and sitemap for search visibility
- Keyboard-accessible, skip link, reduced-motion support and print-friendly styling

## Updating content

Edit `index.html` directly (plain HTML). To add a new app, copy an existing `app-card` block in the `appGrid` section and change the title, description, category and link. Colours and fonts are controlled by the variables at the top of `assets/styles.css`.


## Latest recruiter-profile refinements
- Full display name: **Venkateswara Rao Banday** (VB).
- Hero banner uses the supplied London/global-network portrait artwork with left-aligned headline and readable dark overlay.
- Recruiter-facing UK work-authorisation statement: **Right to work in the UK and India; no visa sponsorship required.**
- Toastmasters leadership is shown as **Vice President Public Relations (VPR) and Treasurer — Bouncing Onward DTM Speakers and Leaders**.
- LinkedIn Profile ID is included in the website and document headers/footers: https://www.linkedin.com/in/venkateswararao-banday
- Word and PDF profile documents have consistent page margins, paragraph spacing, headings and profile identifiers.
