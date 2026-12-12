#!/usr/bin/env python3
"""Set your real addresses everywhere in one go.
Usage: python3 scripts/set-links.py --site https://YOUR-SITE   (--worker is only needed if the API runs on a separate address) [--blog https://chandramukhideb.blogspot.com] [--old-site PREVIOUS-SITE-URL]
Run it from the package folder. Run it again later with --old-site <the address you used before> to change it."""
import argparse, pathlib, re, sys
p = argparse.ArgumentParser()
p.add_argument("--site", required=True); p.add_argument("--worker", default=None)
p.add_argument("--blog", default="https://chandramukhideb.blogspot.com")
p.add_argument("--old-site", default="https://chandramukhi-deb.pages.dev")
a = p.parse_args()
if not a.worker: a.worker = a.site  # the API is served from the site itself
for v in (a.site, a.worker, a.blog):
    if not re.fullmatch(r"https://[A-Za-z0-9.-]+(:\d+)?", v): sys.exit("Addresses must look like https://example.com with no trailing slash: " + v)
root = pathlib.Path(__file__).resolve().parent.parent
def sub(path, pairs):
    f = root / path; s = f.read_text(encoding="utf-8"); n = s
    for old, new in pairs: n = n.replace(old, new)
    f.write_text(n, encoding="utf-8"); print(("updated " if n != s else "no change ") + path)
import glob
for fp in sorted(glob.glob(str(root / "site" / "*.html")) + [str(root / "site" / "sitemap.xml"), str(root / "site" / "robots.txt")]):
    rel = pathlib.Path(fp).relative_to(root).as_posix()
    sub(rel, [("__SITE_URL__", a.site), (a.old_site, a.site)] + ([('data-api=""', 'data-api="%s"' % a.worker)] if rel.endswith("index.html") else []))
sub("blogger-theme/chandramukhi-theme-v0.4.xml", [(a.old_site, a.site)])
sub("gallery/gallery-seed.sql", [(a.old_site, a.site)])
f = root / "worker/wrangler.toml"; s = f.read_text(encoding="utf-8")
s = re.sub(r'ALLOWED_ORIGINS = "[^"]*"', 'ALLOWED_ORIGINS = "%s,%s"' % (a.blog, a.site), s); f.write_text(s, encoding="utf-8"); print("updated worker/wrangler.toml (allowed websites)")
print("Done. Now commit the changes, redeploy the Worker, and re-upload the theme to Blogger.")
