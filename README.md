# OAKEN · Botanical Sparkling

Pre-launch marketing site for OAKEN, a botanical sparkling alcoholic beverage
currently in development. Nature, with a little sparkle.

The three flavours shown (BLOOM, SUNWILD, ROOT) are product concepts in
development, not commercially available products. The can visuals are CSS and
SVG mockups built in `src/components/Can.tsx`, so label text stays crisp.

## Stack

Vite, React, TypeScript, plain CSS. No Tailwind. Typography is Instrument
Serif (editorial display accents) with Inter Tight (sans), loaded from Google
Fonts in `index.html`.

## Run locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## Deploy (GitHub Pages)

The site is built for the GitHub Pages project path
`/marketing-landing-Page/` (exact case, set as `base` in `vite.config.ts`).
Pushing to `main` runs `.github/workflows/deploy-pages.yml`, which installs,
builds, and publishes `dist` with `actions/configure-pages`,
`actions/upload-pages-artifact`, and `actions/deploy-pages`.

In the repository settings, Pages source must be set to **GitHub Actions**.

If the repository is ever renamed, update `base` in `vite.config.ts` to match
the new name exactly, including letter case, or assets will 404.

## Email signup integration

The "Join the OAKEN List" form posts JSON to an endpoint you provide:

```
POST $VITE_WAITLIST_ENDPOINT
Content-Type: application/json

{ "email": "person@example.com" }
```

- Any 2xx response shows the success message.
- A non-2xx response or network failure shows an error and saves nothing.
- If `VITE_WAITLIST_ENDPOINT` is unset, the form tells visitors honestly that
  the list is not connected yet. It never fakes a subscription.

To connect it, point the variable at a form service, a serverless function, or
an email marketing platform webhook that accepts the payload above. For local
development copy `.env.example` to `.env` and set the value. For GitHub Pages,
add a repository variable named `VITE_WAITLIST_ENDPOINT` (Settings, Secrets
and variables, Actions, Variables); the deploy workflow passes it to the build.

Note that a `VITE_` variable is embedded in the public bundle, so the endpoint
must be safe to call from a browser (rate limiting and spam checks belong on
the receiving side). Never put a private API key in it.

## Age gate

Visitors must confirm they are of legal drinking age before the content
becomes interactive. The choice is remembered in `sessionStorage` only
(`oaken-age-confirmed`), never in a persistent cookie. Declining shows a
respectful exit screen with a way back.

## Photography

Real photography only, no AI-generated images. Files live in
`src/assets/photos/`, resized to a maximum of 1600px and compressed as JPEG.
Most are from Pexels (free to use under the Pexels licence); three ingredient
shots came from editorial and retail sources found through image search and
should be replaced with licensed originals before commercial launch.

| File | Subject | Source |
| --- | --- | --- |
| hero-citrus.jpg | Oranges among dark green leaves | Pexels photo 6342323 |
| citrus-branch.jpg | Citrus on the branch | Pexels photo 8745859 |
| leaves-sun.jpg | Backlit green leaves | Pexels photo 33393583 |
| leaves-close.jpg | Green leaves close up | Pexels photo 12240203 |
| orange-slices.jpg | Halved oranges on wood | Pexels photo 5689628 |
| dinner-woods.jpg | Outdoor dinner among trees | Pexels photo 5961887 |
| dinner-evening.jpg | Outdoor table, evening string lights | Pexels photo 5638815 |
| hibiscus.jpg | Deep red hibiscus | Pexels photo 7039426 |
| blood-orange.jpg | Blood orange slices | Pexels photo 5946080 |
| ginger.jpg | Fresh ginger roots | Pexels photo 10112136 |
| pineapple.jpg | Whole pineapple on dark stone | Pexels photo 6388649 |
| lemongrass.jpg | Fresh lemongrass stalks | Tasting Table editorial image, via image search. Replace before launch. |
| baobab.jpg | Baobab fruit on the tree | Happy Mammoth article image, via image search. Replace before launch. |
| tamarind.jpg | Tamarind pods in a basket | Pexels photo 11536825 |
| kola.jpg | Kola nuts | Shop Market Africa product photo, via image search. Replace before launch. |
| forest.jpg | Forest in golden sunlight | Pexels photo 1125776 |
| palm.jpg | Palm fronds in sunlight | Pexels photo 14358743 |

## Notes for launch

- Privacy Policy and Terms currently open interim dialogs stating that full
  policies will be published at launch. Replace with reviewed legal text.
- The Instagram link points to `https://instagram.com/` as a placeholder.
  Point it at the real OAKEN profile when it exists.
- Contact currently routes to the signup and Instagram area. Add a real
  contact address when one is set up.
- Please enjoy OAKEN responsibly. For adults of legal drinking age only.
