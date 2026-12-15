# Tiny Tricks

The English studio site for Tiny Tricks and its in-development mobile puzzle game, Word Parade.

[Visit the website](https://tinytricksgames.com/)

## Preview

Open `index.html` in a recent browser. The page works directly from the project folder. No build step, package installation, or API keys are needed. To test through a web server, serve this directory as its document root.

## Project guide

- `index.html` contains the page, email links, website privacy notice, and social preview metadata.
- `styles/site.css` controls the responsive layout, colors, and motion. The fairground illustration is in `assets/art`.
- `scripts/site.js` handles keyboard and touch navigation, dialogs, playback, and email copying. The `shots` array defines the gallery order and descriptions.
- `assets/brand` contains the Tiny Tricks brand kit marks, the original 3.6-second intro, and the social preview.
- `assets/word-parade` contains web-optimized artwork and English screenshots from the Word Parade project. The board uses the upper arch, star pattern, bottom panel, and card textures from gameplay.
- `assets/fonts` contains Fredoka and Nunito with their respective SIL Open Font Licenses.

## Before publishing

1. Confirm that the public contact address in both email links can receive mail from outside the domain.
2. Check the game name, development status, level count, and screenshots against the current build.
3. Review the website privacy notice if the hosting setup adds analytics, cookies, or other services.
4. GitHub Pages serves the root of `main`. Keep `CNAME`, the canonical URL, and the social preview URLs in sync. The primary domain is `tinytricksgames.com`, with `www` pointing to `huayi678.github.io`. Check the HTTPS certificate and the redirect from `www` after DNS changes.

## Quick checks

- Follow the main navigation and return to the top from the footer.
- Open the gallery from the board and from the screenshots button. Try the arrow keys, swipes, and Escape.
- Play the studio intro and close it during playback. Sound should stop immediately.
- Copy the contact address and check the email link. Open and dismiss the website privacy notice.
- Check a narrow phone layout, landscape orientation, and reduced motion.
