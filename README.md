# Burj Studio website

Marketing site for Burj Studio (creative production and digital marketing, Bangalore).
Built with Next.js (App Router), React and TypeScript. Development by [Liznat Labs](https://liznatlabs.com).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out, deployable to any host
npm start        # preview the built site
```

## Deploy on Vercel

The repo is ready to import as it is: no environment variables or extra settings are needed.

1. In Vercel choose **Add New → Project** and import this GitHub repository.
2. Leave the detected preset (**Next.js**), build command (`next build`) and output settings unchanged, then press **Deploy**.
3. After adding a custom domain, set `NEXT_PUBLIC_SITE_URL` (for example `https://www.example.com`) so link previews on WhatsApp and social apps point at it.

## Where things live

| Path | What it holds |
|---|---|
| `app/` | One folder per page: home, about, services, work, rates, contact. `globals.css` is the whole stylesheet. |
| `components/` | Page sections (hero, service tabs, contact form, header, footer). |
| `lib/services.ts` | The 14 services, their lists and tile pictures. |
| `lib/site.ts` | Phone numbers, WhatsApp number, email, Instagram, rates, process steps. |
| `public/assets/` | Logo and pictures. |

To change a phone number, the WhatsApp number or the email, edit `lib/site.ts`; every page picks it up.

## Picture credits

The pictures are placeholders until Burj Studio supplies stills from its own work.

- `svc-01.jpg`, `svc-02.jpg`: freestocks.org, CC0 (via Flickr)
- `svc-03.jpg`: Leeroy, CC0 (StockSnap)
- `svc-06.jpg`: Drew Coffman, CC0 (StockSnap)
- `svc-08.jpg`: StockyPics, CC0 (via Flickr)
- `fmt-*.jpg`: from the studio's pitch deck
