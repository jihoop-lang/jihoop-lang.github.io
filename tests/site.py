"""Check both static pages without requiring any project checkout or network."""
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.parse import urljoin, urlsplit

SITE = Path("out/site")
HOST = "https://jihoop-lang.github.io"
REPO = "https://github.com/jihoop-lang"
PROJECTS = ("jihoop", "jihoop-script", "libmath")
CHAPTERS = ("jihoop/language", "jihoop/kernel", "jihoop-script/script", "libmath/math")


class Page(HTMLParser):
    def __init__(self, locale):
        super().__init__()
        self.links = set()
        self.ids = set()
        self.lang = None
        self.canonical = None
        self.examples = []
        self.in_code = False
        self.titles = 0
        self.path = "/" + locale
        self.feed((SITE / locale / "index.html").read_text())
        self.close()

    def handle_starttag(self, tag, pairs):
        data = dict(pairs)
        if "id" in data:
            assert data["id"] not in self.ids, data
            self.ids.add(data["id"])
        if tag == "html":
            self.lang = data["lang"]
        if tag == "link" and data["rel"] == "canonical":
            self.canonical = data["href"]
        if tag == "h1":
            self.titles += 1
        if tag == "img":
            assert "alt" in data
        if tag == "pre":
            self.in_code = True
            self.examples.append("")
        for attr in ("src", "href"):
            if attr in data:
                self.links.add(data[attr])

    def handle_endtag(self, tag):
        if tag == "pre":
            self.in_code = False

    def handle_data(self, text):
        if self.in_code:
            self.examples[-1] += text

    def check(self):
        assert self.canonical == HOST + self.path
        assert self.titles == 1
        for link in self.links:
            url = urlsplit(urljoin(self.canonical, link))
            if url.hostname == "github.com":
                assert link == REPO or link.startswith(REPO + "/"), link
                continue
            assert url.scheme == "https" and url.netloc == urlsplit(HOST).netloc, link
            if url.path == self.path and url.fragment:
                assert url.fragment in self.ids, link
            if url.path.startswith(tuple("/" + name + "/" for name in PROJECTS)):
                continue
            dest = SITE / url.path.lstrip("/")
            assert (dest / "index.html" if url.path.endswith("/") else dest).is_file(), link
        for name in PROJECTS:
            assert {f"/{name}/", f"/{name}/docs{self.path}", f"{REPO}/{name}"} <= self.links
        for pair in CHAPTERS:
            project, chapter = pair.split("/")
            assert f"/{project}/docs{self.path}{chapter}/" in self.links
        assert {"/jihoop/?example=hello#playground", "/jihoop/?example=kernel#playground",
                "/jihoop-script/?example=script/pipeline.jhps#playground"} <= self.links
        proof = "첫-증명" if self.lang == "ko" else "first-proof"
        assert f"/libmath/docs{self.path}math/#{proof}" in self.links
        for name in ["folio", "tui", "jpm", "jihoop-lang.github.io"]:
            assert f"{REPO}/{name}" in self.links


en, ko = Page(""), Page("ko/")
assert en.lang == "en" and ko.lang == "ko"
assert "/ko/" in en.links and "/" in ko.links
assert en.ids == ko.ids
assert en.examples == ko.examples == [
    (Path("site/examples") / name).read_text().rstrip()
    for name in ("hello.jhp", "kernel.jhp", "pipeline.jhps", "odd.jhp")
]
for page in (en, ko):
    page.check()
strings = [json.loads(Path("site", lang + ".json").read_text()) for lang in ("en", "ko")]
assert strings[0].keys() == strings[1].keys()
for css in (SITE / "assets").glob("*.css"):
    for url in re.findall(r"url\(([^)]*)\)", css.read_text()):
        assert (css.parent / url).is_file(), url
print("Both locales, project and guide links, assets and four examples passed")
