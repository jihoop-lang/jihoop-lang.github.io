# The Jihoop Project

[The Jihoop Project](https://jihoop-lang.github.io/) · [Contributing](https://github.com/jihoop-lang/.github/blob/main/CONTRIBUTING.md) · [Korean](README.ko.md)

The [jihoop-lang organization](https://github.com/jihoop-lang) homepage brings
together the language, cubical kernel, development tools and mathematics library.

Start with one line of Jihoop in [six browser lessons](https://jihoop-lang.github.io/jihoop/?lang=en#learn),
then try [six festival challenges](https://jihoop-lang.github.io/jihoop/?lang=en#challenges).
To explore proofs, [flip a switch twice](https://jihoop-lang.github.io/jihoop/?lang=en&example=learn/switch#playground).
Replace `decide` with `?` to see the goal and a hint. Then
[try the same idea with libmath](https://jihoop-lang.github.io/libmath/?lang=en&example=switches#playground).

In [Learning guides](https://jihoop-lang.github.io/#guides), use the arrow keys
to move between examples. Copy the address to share the selected example, such
as [the switch proof](https://jihoop-lang.github.io/#panel-kernel). Switching
languages opens the same example.

Use **Copy code** to copy just the example. **Copy commands** in the
[shell tutorial](https://jihoop-lang.github.io/#pipeline) copies all four
lines. If the browser blocks clipboard access, the page selects the text
for you. Press Ctrl+C or Cmd+C, or use Copy in the selection menu.

| Project | Guides | Source |
| --- | --- | --- |
| jihoop | [Language](https://jihoop-lang.github.io/jihoop/docs/language/) | [jihoop](https://github.com/jihoop-lang/jihoop) |
| jihoop kernel | [Kernel](https://jihoop-lang.github.io/jihoop/docs/kernel/) | [jihoop](https://github.com/jihoop-lang/jihoop) |
| Jihoop | [Build & CI](https://jihoop-lang.github.io/jihoop/docs/tasks/) | [jihoop](https://github.com/jihoop-lang/jihoop) |
| Jihoop | [Tests](https://jihoop-lang.github.io/jihoop/docs/testing/) | [jihoop](https://github.com/jihoop-lang/jihoop) |
| Jihoop | [Dependencies](https://jihoop-lang.github.io/jihoop/docs/packages/) | [jihoop](https://github.com/jihoop-lang/jihoop) |
| Jihoop | [Install tools](https://jihoop-lang.github.io/jihoop/docs/tools/) | [jihoop](https://github.com/jihoop-lang/jihoop) |
| libmath | [Mathematics](https://jihoop-lang.github.io/libmath/docs/math/) | [libmath](https://github.com/jihoop-lang/libmath) |
| [Jihoox](https://jihoop-lang.github.io/jihoox/) | [Boot in QEMU](https://jihoop-lang.github.io/jihoox/#boot) · [Desktop](https://jihoop-lang.github.io/jihoox/#workspace) | [jihoox](https://github.com/jihoop-lang/jihoox) |
| jsh | [Pipelines](https://jihoop-lang.github.io/jsh/docs/pipelines/) | [jsh](https://github.com/jihoop-lang/jsh) |
| JWC | [Set up a desktop](https://github.com/jihoop-lang/jwc/blob/main/docs/guide.md) | [jwc](https://github.com/jihoop-lang/jwc) |
| [Jihoop Gori](https://jihoop-lang.github.io/fonts/) | [Type tester](https://jihoop-lang.github.io/fonts/#test) · [Download fonts](https://jihoop-lang.github.io/fonts/#faces) | [fonts](https://github.com/jihoop-lang/fonts) |
| Canvas | [Draw a frame](https://github.com/jihoop-lang/canvas/blob/main/README.md#drawing-and-presentation) | [canvas](https://github.com/jihoop-lang/canvas) |

Browse [all projects](https://jihoop-lang.github.io/#projects) by category or
search for a name or task such as [PNG](https://jihoop-lang.github.io/?category=libraries&q=PNG#projects).
Search both English and Korean descriptions and guide labels in either
language. Copy the address to share your filters or switch languages to
read the same results. Select a title to open the project
site or the README in your chosen language. The GitHub icon opens the repository.
Links at the bottom of each card lead to guides, examples or troubleshooting.
The old `#manuals` and `#tools` links still point into the directory.

Search for [Jihoox](https://jihoop-lang.github.io/?q=Jihoox#projects) to find
the operating system and eight projects you can use on it. Select **Jihoox**
in a project description to open its guide. On the desktop image, enter
`jihoox.gui()` at the prompt to open Jem alongside System information.
Press **Ctrl+G**, release the keys and press **Enter** to start Jterm.

## Try jsh

The [pipeline example](https://jihoop-lang.github.io/#pipeline) uses Git and
[Jihoop 0.30.0 or later](https://jihoop-lang.github.io/jihoop/?lang=en#install).
Use `jihoop install jsh` or supply the repository URL with
`jihoop install https://github.com/jihoop-lang/jsh.git`.

## Preview

Install [Jihoop 0.30.0 or later](https://jihoop-lang.github.io/jihoop/?lang=en#install).
The site builds offline. To open [a local preview](http://127.0.0.1:4180/), put
[Folio](https://github.com/jihoop-lang/folio) on your `PATH` or build it in
a sibling checkout at `../folio`.

```sh
jihoop build --offline
jihoop test --list
jihoop test --show site/projects
jihoop test --offline site
jihoop build preview --offline
```

The local server serves the organization site. Project links such as
`/jihoop/` and `/folio/` use the corresponding GitHub Pages paths.
To preview them together, serve each project's build directory under its
repository name. The [workflow](.github/workflows/pages.yml) publishes
`out/site/` on pushes to `main`.

Run `jihoop ci --offline` to check both translations, assets and the standalone
examples. With a checkout of [libmath](https://github.com/jihoop-lang/libmath)
at `../libmath`, run `jihoop test --offline examples` to verify all five outputs
and the missing proof hint. To check only the switch proof, run
`jihoop test --offline examples/switch`.

The [browser check](tests/browser.jhp) starts a temporary local preview
for Chrome and tests project filters, the language switch, keyboard and
mobile navigation. Set `CHROME` to a Chromium executable or `BASE` to the
deployed website URL ending in `/`.

```sh
npm install --prefix out/browser --no-save playwright-core
NODE_PATH="$PWD/out/browser/node_modules" jihoop test --offline --timeout-ms 180000 browser/navigation
```

## Edit the site

Edit [home.html](site/home.html), the [English](site/en.json) and
[Korean](site/ko.json) copy, or the [examples](site/examples/). The build
renders every [project card](site/card.html) and all five examples in both
languages. Without JavaScript, all projects and examples remain visible
and the guide links open the corresponding manuals.

The `projects` list in [build.jhp](site/build.jhp) sets the order, category,
repository, display name, illustration and optional file or package label.
For a new Folio manual, add a row, its SVG in `site/assets/`, the description
and `task_<repository>` in both translations, and its name in
[the directory checks](testing/pages.jhp). The build links to the English
and Korean indexes, first steps and troubleshooting chapters. The project
owns its chapters in `docs/`. Run `folio dev` from that checkout to preview them.
For projects without a Pages site, link directly to files on GitHub as the
JWC and Canvas cards do.

The examples use [hello.jhp](https://github.com/jihoop-lang/jihoop/blob/main/site/hello.jhp),
[switch.jhp](https://github.com/jihoop-lang/jihoop/blob/main/examples/learn/switch.jhp),
[pipeline.jhp](https://github.com/jihoop-lang/jihoop/blob/main/examples/learn/pipeline.jhp),
[counter.jihoop](https://github.com/jihoop-lang/jihoop/blob/main/examples/checked/counter.jihoop)
and [the first libmath proof](https://github.com/jihoop-lang/libmath/blob/main/docs/math.md#first-proof).
The [full libmath example](https://github.com/jihoop-lang/libmath/blob/main/examples/switches.jhp)
also proves that adding any bit twice cancels.
Keep the examples aligned with their destinations when changing a guide.

Distributed under [Apache-2.0](LICENSE). The rabbit icon comes from
[jihoop](https://github.com/jihoop-lang/jihoop). The clipboard, chip and
picture icons come from [Folio](https://github.com/jihoop-lang/folio).
The lake illustration was generated with ImageGen. The site serves
[Jihoop Gori, Gori Mono and Gori Emoji](https://github.com/jihoop-lang/fonts) locally
under the [SIL Open Font License](site/assets/OFL.txt).
