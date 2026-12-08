# Landscaping & Green Environment Company — Website

One-page static site (photo-led layout: hero slider, service cards, gallery with filters, FAQ, WhatsApp quote form) for a landscaping company with four divisions: Landscaping & Outdoor Development, Corporate Plant Rental (GreenSpace), Industrial Green Environment Solutions, and Home Care.

Plain HTML, CSS and a small vanilla JS file (`script.js`): no build step.

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deploy
GitHub Pages: Settings → Pages → Deploy from branch `main`, folder `/ (root)`.

## Before going live
Replace every placeholder in `index.html` and `script.js`:
`[YOUR COMPANY NAME]`, `[TELEPHONE]`, `[WHATSAPP]` (international format, e.g. 9477XXXXXXX), `[EMAIL]`, `[WEBSITE]`, `[ADDRESS]`, `[FACEBOOK]`, `[INSTAGRAM]`, `[MONTHLY RATE]`, and confirm the Home Care service area (`[CONFIRM]`).
The JSON-LD block in `<head>` uses the same placeholders.

`script.js` has its own `WHATSAPP` constant at the top for the quote form.

## Photos
All photos are free Unsplash stock images loaded from unsplash.com, used as stand-ins.
Replace them with your own project photos (put them in an `images/` folder, about 1600 px wide, compressed WebP or JPG)
before launch: real work builds more trust, and the stock files are large. The gallery is titled "Ideas for your space" so the stock photos are not presented as your projects; rename it to "Our Recent Work" once the photos are yours.
