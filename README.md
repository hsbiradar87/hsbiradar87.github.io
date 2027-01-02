# Main website

The home page for all the apps, games and websites, and the public pages the apps need, served by GitHub Pages at https://hsbiradar87.github.io/

| Page | URL |
|---|---|
| Home, with links to everything | https://hsbiradar87.github.io/ |
| Letter Lantern home | https://hsbiradar87.github.io/letter-lantern/ |
| Letter Lantern privacy policy | https://hsbiradar87.github.io/letter-lantern/privacy/ |
| Letter Lantern terms of use | https://hsbiradar87.github.io/letter-lantern/terms/ |
| Letter Lantern support | https://hsbiradar87.github.io/letter-lantern/support/ |
| Letter Lantern for parents | https://hsbiradar87.github.io/letter-lantern/parents/ |
| Letter Lantern credits | https://hsbiradar87.github.io/letter-lantern/credits/ |
| Glim's Orbit home | https://hsbiradar87.github.io/glims-orbit/ |
| Glim's Orbit privacy policy | https://hsbiradar87.github.io/glims-orbit/privacy/ |
| Tidebrawl home | https://hsbiradar87.github.io/tidebrawl/ |
| Tidebrawl privacy policy | https://hsbiradar87.github.io/tidebrawl/privacy/ |
| NestDirect home, privacy and account deletion | https://hsbiradar87.github.io/nestdirect/ |
| OldieTechPlay home | https://hsbiradar87.github.io/oldietechplay/ |
| OldieTechPlay privacy policy | https://hsbiradar87.github.io/oldietechplay/privacy/ |
| Wonderpatch (37 games, built from the private wonderpatch-games repo) | https://hsbiradar87.github.io/wonderpatch/app/ |
| Wreckwing (game, built from the private crazygames-games repo) | https://hsbiradar87.github.io/wreckwing/ |
| app-ads.txt | https://hsbiradar87.github.io/app-ads.txt |

`/Photo-tidy/`, `/humanai-concierge/` and `/status/` are on the same address but come from their own repositories.

To add an app or game, add it to `index.html`, `404.html` and the list in `home/404.js`. Their pictures and styles are in `home/`.

## Checks

- `python3 .github/scripts/check_site.py` checks the files: the pages Google Play links to exist, internal links work, images have a size and alt text, and no keys are committed. It runs on every pull request and on `main`.
- `python3 .github/scripts/check_site.py --live` checks that those pages are up on the public site and that the school database answers. It runs once a day.
- To undo a bad change, open the merged pull request on GitHub, choose **Revert**, and merge the new pull request. The site redeploys from `main`.

Made with ❤️ in India by an independent developer.

Site code is MIT licensed (see LICENSE). Page text, the Letter Lantern name and Glim are not covered by that license.
