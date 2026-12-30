# Jihoop homepage development guide

## Pages and examples

The [home template](site/home.html), [card template](site/card.html),
[English strings](site/en.json) and [Korean strings](site/ko.json) share one
[project list](site/build.jhp). Keep category, order, repository, title and
illustration there. Use stable fragment IDs, including legacy links such
as `#manuals` and `#tools`. Make both languages searchable from either page.

- For a card, add its illustration under `site/assets/`, its description
  and `task_<repository>` in both translations, and its name in
  [the directory checks](testing/pages.jhp). Link each manual to its
  localized chapters. Use repository files for projects without a site.
- Keep the [runnable snippets](site/examples/) aligned with the linked
  lessons. Copy only the displayed code or commands and retain the manual
  selection fallback when clipboard access fails.
- Escape prose and highlighted code when rendering templates. Interpolate
  fields once. Keep [OFL.txt](site/assets/OFL.txt) with bundled Gori fonts.

## Focused checks

| Change | Cases |
| --- | --- |
| Directory, anchors and image labels | `site/projects`, `site/navigation` |
| Interpolation and escaping | `site/rendering`, `site/boundaries` |
| Published files | `site/assets`, `site/search_verification` |
| Standalone examples | `examples/hello`, `examples/switch`, `examples/hint`, `examples/pipeline` |
| Library example | `examples/libmath` with a sibling libmath checkout |

Run `jihoop build preview --offline` with Folio available. The preview on
port 4180 serves the homepage. Project sites have their own build outputs.
For keyboard, mobile or filter changes, `browser/navigation` needs Node.js,
Playwright Core and Chromium. Use the [preview instructions](README.md#preview)
to select the browser. The [Pages workflow](.github/workflows/pages.yml)
publishes `out/site/` on pushes to main.

## Shared tools

Look for problems in dependencies even when only this project shows them.
When you copy a helper, rely on a private API, pack typed values into an
integer or rebuild arguments as text, reduce the problem to a small example.
Check the public API, the revision in use and other callers. Prefer an
existing operation and improve its examples if it was hard to find.

Keep directory links and search behavior here. Fix a broken project
chapter in that project's source. If Folio generates the wrong URL,
reproduce it in a small book and check the resulting homepage link.

Fix shared behavior in the component that owns it. Use the smallest useful
change here and test both the owner and the original workflow, including
boundaries and failures. Remove obsolete workarounds. If an upstream fix
is out of scope or its source is unavailable, report the reproducer, impact,
paths, proposed fix and when any remaining workaround can go.

## Tests and CI

Keep the entry, dependencies and resources in [project.jhp](project.jhp),
targets in [build.jhp](build.jhp) and repeatable jobs in [ci.jhp](ci.jhp).
Write scripts and helpers in Jihoop. Use `std.task` with separate arguments.
Register one file per topic with `pub import` in `tests/main.jhp` or use
`tests/optional.jhp` for groups that need extra tools. Use `std.testing` and
put shared helpers under `testing/`. Do not add private runners.

Give each `pub fn test_name` a stable ID, a short behavior description and
an observable expectation. Use `jihoop test --groups`, `jihoop test --list`
and `jihoop test --show GROUP/CASE` to choose cases. Run each new case by
ID and its group when relevant. Check affected script modes and arguments.
Write agent guides and default docs in English. Use `*.ko.md` for Korean
Markdown and `site/ko.json` for the translated page. Test program behavior
independently of each edition's examples. Check affected links, examples
and workflow commands.

In each checkout, read the README and local instructions, check Git status
and preserve local work. Reuse valid caches. Leave full suites,
installation sweeps and unrelated optional checks to CI unless requested
or needed to reproduce a failure. Push commits or tags only when authorized.
Report the commit or tag, local results and an Actions link. Leave CI,
deployments and releases running unless asked to monitor them.
