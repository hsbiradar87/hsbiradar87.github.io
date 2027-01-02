# Letter Lantern website

Public pages for the Letter Lantern Android app, served by GitHub Pages at https://hsbiradar87.github.io/

| Page | URL |
|---|---|
| Home | https://hsbiradar87.github.io/ |
| Privacy policy | https://hsbiradar87.github.io/letter-lantern/privacy/ |
| Terms of use | https://hsbiradar87.github.io/letter-lantern/terms/ |
| Support | https://hsbiradar87.github.io/letter-lantern/support/ |
| For parents | https://hsbiradar87.github.io/letter-lantern/parents/ |
| Credits | https://hsbiradar87.github.io/letter-lantern/credits/ |
| Glim's Orbit home | https://hsbiradar87.github.io/glims-orbit/ |
| Glim's Orbit privacy policy | https://hsbiradar87.github.io/glims-orbit/privacy/ |
| OldieTechPlay home | https://hsbiradar87.github.io/oldietechplay/ |
| OldieTechPlay privacy policy | https://hsbiradar87.github.io/oldietechplay/privacy/ |
| Wreckwing (game, built from the private crazygames-games repo) | https://hsbiradar87.github.io/wreckwing/ |
| app-ads.txt | https://hsbiradar87.github.io/app-ads.txt |

## Checks

- `python3 .github/scripts/check_site.py` checks the files: the pages Google Play links to exist, internal links work, images have a size and alt text, and no keys are committed. It runs on every pull request and on `main`.
- `python3 .github/scripts/check_site.py --live` checks that those pages are up on the public site and that the school database answers. It runs once a day.
- To undo a bad change, open the merged pull request on GitHub, choose **Revert**, and merge the new pull request. The site redeploys from `main`.

Made with ❤️ in India by an independent developer.

Site code is MIT licensed (see LICENSE). Page text, the Letter Lantern name and Glim are not covered by that license.
