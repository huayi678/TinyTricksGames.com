# Tiny Tricks

The English studio site for Tiny Tricks, featuring the lakeside fairground, a studio introduction, and a contact address.

[Visit the website](https://tinytricksgames.com/)

## Preview

Open `index.html` in a recent browser. The page works directly from the project folder. No build step, package installation, or API keys are needed. To test through a web server, serve this directory as its document root.

## Project guide

- `index.html` contains the page, email links, website privacy notice, and social preview metadata.
- `styles/site.css` controls the responsive layout, colors, and motion. The fairground illustration is in `assets/art`.
- `scripts/site.js` handles navigation, dialogs, intro playback, and email copying.
- `assets/brand` contains the Tiny Tricks brand kit marks, the original 3.6-second intro, and the social preview.
- `assets/word-parade` holds the lake, illustrated cards, and in-game star texture used throughout the site.
- `assets/fonts` contains Fredoka and Nunito with their respective SIL Open Font Licenses.

## Before publishing

1. Confirm that the public contact address in both email links can receive mail from outside the domain.
2. Keep the studio description and contact address current.
3. Review the website privacy notice if the hosting setup adds analytics, cookies, or other services.
4. GitHub Pages serves the root of `main`. Keep `CNAME`, the canonical URL, and the social preview URLs in sync. The primary domain is `tinytricksgames.com`, with `www` pointing to `huayi678.github.io`. Check the HTTPS certificate and the redirect from `www` after DNS changes.

## Quick checks

- Follow the main navigation and return to the top from the footer.
- Open the studio intro from the header and from the postcard.
- Close the intro during playback. Sound should stop immediately.
- Copy the contact address and check the email link. Open and dismiss the website privacy notice.
- Check a narrow phone layout, landscape orientation, and reduced motion.
