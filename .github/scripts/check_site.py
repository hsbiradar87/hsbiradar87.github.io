"""Checks for the website. Run with --live to check the public site instead of the files."""
import re
import sys
import time
import urllib.error
import urllib.request
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

SITE = "https://hsbiradar87.github.io"
ROOT = Path(__file__).resolve().parents[2]

# Addresses that must keep working, each with text it must contain.
# Google Play and AdMob use the app pages and app-ads.txt.
# Moving or removing one can get an app rejected or stop its ads.
REQUIRED = {
    "/": "Letter Lantern",
    "/app-ads.txt": "google.com, pub-2206308686494288, DIRECT, f08c47fec0942fa0",
    "/letter-lantern/privacy/": "Privacy Policy",
    "/letter-lantern/terms/": "Terms of Use",
    "/letter-lantern/support/": "Support",
    "/glims-orbit/": "Glim's Orbit",
    "/glims-orbit/privacy/": "Privacy Policy",
    "/nestdirect/": "NestDirect",
    "/nestdirect/privacy/": "Privacy",
    "/nestdirect/delete-account/": "Delete your account",
}

# The Badami School websites moved, and these old pages send visitors to the new ones.
MOVED = {
    "/badami-school/": "https://badami-school.github.io/",
    "/badami-school/index.html": "https://badami-school.github.io/",
    "/badami-school/about.html": "https://badami-school.github.io/about.html",
    "/badami-school/academics.html": "https://badami-school.github.io/academics.html",
    "/badami-school/faculty.html": "https://badami-school.github.io/faculty.html",
    "/badami-school/noticeboard.html": "https://badami-school.github.io/noticeboard.html",
    "/badami-school/careers.html": "https://badami-school.github.io/careers.html",
    "/badami-school/apply.html": "https://badami-school.github.io/apply.html",
    "/badami-staff/": "https://badami-school.github.io/app/",
}

# Every file this repository must hold, with its text. Each old page must name its new address.
OWN_PAGES = {**REQUIRED, **{old: f'"{new}"' for old, new in MOVED.items()}}

# Pages taken down on purpose, which must stay down.
REMOVED = ["/badami-school/transport.html", "/badami-school/invest.html"]

# The Badami School website's database. The key is the publishable one, which that website also shows to every visitor.
SCHOOL_DATABASE = "https://yagscjgflummyxyuvhqc.supabase.co"
SCHOOL_KEY = "sb_publishable_k6ehhWg2hA-A86_DBYBXbQ_29BJ2PJt"

SECRETS = re.compile(
    r"AIza[\w-]{35}|-----BEGIN [A-Z ]*PRIVATE KEY-----|gh[pousr]_\w{36}|github_pat_\w{22}|AKIA[0-9A-Z]{16}"
)


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self.ids, self.images = [], set(), []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        for name in ("href", "src"):
            if attrs.get(name):
                self.links.append(attrs[name])
        if tag == "img":
            self.images.append(attrs)


def file_for(path):
    """The file GitHub Pages serves for a URL path, or None."""
    target = ROOT / unquote(path).lstrip("/")
    if path.endswith("/"):
        target /= "index.html"
    elif target.is_dir():
        target /= "index.html"
    return target if target.is_file() else None


def parse(file):
    page = Page()
    page.feed(file.read_text(encoding="utf-8"))
    return page


def check_files():
    problems = []
    for path, text in OWN_PAGES.items():
        file = file_for(path)
        if not file:
            problems.append(f"{path} is missing")
        elif text not in file.read_text(encoding="utf-8"):
            problems.append(f"{path} no longer contains {text!r}")

    problems += [f"{path} is back" for path in REMOVED if file_for(path)]

    for file in sorted(ROOT.rglob("*.html")):
        name = file.relative_to(ROOT).as_posix()
        page = parse(file)
        for link in page.links:
            url = urlsplit(urljoin(f"{SITE}/{name}", link))
            if f"{url.scheme}://{url.netloc}" != SITE:
                continue
            target = file_for(url.path)
            if not target:
                problems.append(f"{name}: broken link {link}")
            elif url.fragment and target.suffix == ".html" and unquote(url.fragment) not in parse(target).ids:
                problems.append(f"{name}: no section for {link}")
        for image in page.images:
            missing = [a for a in ("width", "height", "alt") if a not in image]
            if missing:
                problems.append(f"{name}: image {image.get('src')} needs {', '.join(missing)}")

    for file in ROOT.rglob("*"):
        if file.is_file() and ".git" not in file.relative_to(ROOT).parts:
            if SECRETS.search(file.read_bytes().decode("utf-8", "ignore")):
                problems.append(f"{file.relative_to(ROOT)}: looks like it contains a secret key")
    return problems


def check_school_database():
    """Reads one public row. The daily read also stops the free database being paused for inactivity."""
    request = urllib.request.Request(
        f"{SCHOOL_DATABASE}/rest/v1/settings?select=key&limit=1", headers={"apikey": SCHOOL_KEY}
    )
    for attempt in range(3):
        try:
            with urllib.request.urlopen(request, timeout=15) as response:
                return None if response.status == 200 else f"answered {response.status}"
        except OSError as e:
            error = str(e)
            if attempt < 2:
                time.sleep(10)
    return error


def check_live():
    problems = []
    pages = {SITE + path: text for path, text in OWN_PAGES.items()}
    pages |= {new: "Badami School" for new in MOVED.values()}
    for address, text in pages.items():
        for attempt in range(3):
            try:
                with urllib.request.urlopen(address, timeout=15) as response:
                    body = response.read().decode("utf-8")
                error = None if text in body else f"no longer contains {text!r}"
                break
            except (OSError, ValueError) as e:
                error = str(e)
                if attempt < 2:
                    time.sleep(10)
        print(f"{address}: {error or 'ok'}")
        if error:
            problems.append(f"{address}: {error}")

    for path in REMOVED:
        try:
            urllib.request.urlopen(SITE + path, timeout=15).close()
            error = "is still online"
        except urllib.error.HTTPError as e:
            error = None if e.code == 404 else str(e)
        except OSError as e:
            error = str(e)
        print(f"{path}: {error or 'gone, as expected'}")
        if error:
            problems.append(f"{SITE}{path}: {error}")

    error = check_school_database()
    print(f"school database: {error or 'ok'}")
    if error:
        problems.append(f"school database: {error}")
    return problems


if __name__ == "__main__":
    found = check_live() if "--live" in sys.argv[1:] else check_files()
    for problem in found:
        print(f"::error::{problem}")
    print(f"{len(found)} problem(s) found")
    sys.exit(bool(found))
