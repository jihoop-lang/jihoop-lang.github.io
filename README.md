# Jihoop-lang homepage

[Website](https://jihoop-lang.github.io/) · [Korean](https://jihoop-lang.github.io/ko/) · [Organization](https://github.com/jihoop-lang)

The homepage is a plain HTML directory of Jihoop projects. Edit both `landing/index.html` and `landing/ko/index.html`, then copy the English page to `landing/en/index.html`. Project names link to GitHub and [docs] links open project sites.

The published static files are in `landing/`. The Pages workflow checks the bilingual pages and copies the original Search Console verification file from `site/`. Existing Jihoop-generated site sources, examples and assets remain in the repository for historical reference; the landing does not depend on that compiler build.

Preview locally with `python3 -m http.server 8000 --directory landing`. No network dependencies or analytics are needed for the landing itself.

- [Compiler](https://jihoop-lang.github.io/jihoop/)
- [libmath](https://jihoop-lang.github.io/libmath/)
- [Ecosystem recovery map (Korean)](https://github.com/jihoop-lang/jihoop/blob/main/RECOVERY-ECOSYSTEM.ko.md)
- [Jihoop Lambda research](https://github.com/jihoop-lang/jihoop-lambda)
