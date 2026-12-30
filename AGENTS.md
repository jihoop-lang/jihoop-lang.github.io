# Working on the Jihoop homepage

Read the [README](README.md), check `git status` and preserve local edits.

- Edit [site/](site/) and the project list in [site/build.jhp](site/build.jhp).
  The build publishes both languages in `out/site/`.
- Keep every card and example usable without JavaScript. Preserve the
  selected example, search and filters across language changes.

For a directory change, run `jihoop test --offline site/projects`.
Use `jihoop build --offline` to render both editions.
Leave full suites to CI. Push only when authorized. Monitor CI only on request.

Use the relevant section of [AGENTS-full.md](AGENTS-full.md) for
[pages and examples](AGENTS-full.md#pages-and-examples),
[focused checks](AGENTS-full.md#focused-checks),
[shared tools](AGENTS-full.md#shared-tools)
or [tests and CI](AGENTS-full.md#tests-and-ci).
