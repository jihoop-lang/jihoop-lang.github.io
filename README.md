# The Jihoop Project

[The Jihoop Project](https://jihoop-lang.github.io/) · [Contributing](https://github.com/jihoop-lang/.github/blob/main/CONTRIBUTING.md)

[English](https://jihoop-lang.github.io/) · [한국어](https://jihoop-lang.github.io/ko/)

The website for the [jihoop-lang organization](https://github.com/jihoop-lang).
It connects the language, kernel, scripting tools and mathematics library.
Each project publishes its own manuals, examples and playground.

| Project | Guides | Source |
| --- | --- | --- |
| jihoop | [Language](https://jihoop-lang.github.io/jihoop/docs/language/) · [언어 문법](https://jihoop-lang.github.io/jihoop/docs/ko/language/) | [jihoop](https://github.com/jihoop-lang/jihoop) |
| jihoop kernel | [Kernel](https://jihoop-lang.github.io/jihoop/docs/kernel/) · [커널 문법](https://jihoop-lang.github.io/jihoop/docs/ko/kernel/) | [jihoop](https://github.com/jihoop-lang/jihoop) |
| Jihoop Script | [Script](https://jihoop-lang.github.io/jihoop-script/docs/script/) · [스크립트 문법](https://jihoop-lang.github.io/jihoop-script/docs/ko/script/) | [jihoop-script](https://github.com/jihoop-lang/jihoop-script) |
| libmath | [Mathematics](https://jihoop-lang.github.io/libmath/docs/math/) · [수학 라이브러리](https://jihoop-lang.github.io/libmath/docs/ko/math/) | [libmath](https://github.com/jihoop-lang/libmath) |
| jsh | [Pipelines](https://jihoop-lang.github.io/jsh/docs/pipelines/) · [파이프라인](https://jihoop-lang.github.io/jsh/docs/ko/pipelines/) | [jsh](https://github.com/jihoop-lang/jsh) |

The [developer tools](https://jihoop-lang.github.io/#tools) include
[Folio](https://github.com/jihoop-lang/folio), [tui](https://github.com/jihoop-lang/tui),
[jpm](https://github.com/jihoop-lang/jpm) for installing commands,
[jsh](https://github.com/jihoop-lang/jsh) for running them and
[jbuild](https://github.com/jihoop-lang/jbuild) for building and testing projects.

Browse the [project manuals](https://jihoop-lang.github.io/#manuals) or
[한국어 설명서](https://jihoop-lang.github.io/ko/#manuals) by task. Each project
owns its English and Korean chapters in `docs/`. To preview one of these
manuals, run `folio dev` from its checkout.

## Preview

Install jbuild, [Jihoop Script](https://github.com/jihoop-lang/jihoop-script) and a current [Folio](https://github.com/jihoop-lang/folio) for local preview. From this checkout,
run the following commands and open [the preview](http://127.0.0.1:4180/).

```sh
jbuild build
jbuild test --list
jbuild test --show site/translations
jbuild test site
jbuild run preview
```

The local server serves the organization site. Links under `/jihoop/`,
`/jihoop-script/` and `/libmath/` go to the corresponding project sites on
GitHub Pages. To preview them together, serve their build directories under
those paths. The [workflow](.github/workflows/pages.yml) publishes `out/site/`
on pushes to `main`.

To check the layout, language switch, keyboard and mobile navigation with
Chrome, run the following commands. The [test plan](build.jbuild) starts
and stops a separate loopback preview. Set `CHROME` to a
Chromium executable or `BASE` to the deployed website URL ending in `/`.

```sh
npm install --prefix out/browser --no-save playwright-core
NODE_PATH="$PWD/out/browser/node_modules" jbuild test browser
```

## Edit the site

Edit [home.html](site/home.html), the [English](site/en.json) and
[Korean](site/ko.json) copy, or the [examples](site/examples/). The build
renders the code on both pages. Without JavaScript all four examples are
visible and the guide links open the corresponding manuals.

The examples use excerpts from [hello.jhp](https://github.com/jihoop-lang/jihoop/blob/main/site/hello.jhp),
[kernel.jhp](https://github.com/jihoop-lang/jihoop/blob/main/examples/kernel.jhp),
[pipeline.jhps](https://github.com/jihoop-lang/jihoop-script/blob/main/examples/script/pipeline.jhps)
and [the first libmath proof](https://github.com/jihoop-lang/libmath/blob/main/docs/math.md).
Keep the examples aligned with their destinations when changing a guide.

Distributed under [Apache-2.0](LICENSE). The rabbit icon comes from
[jihoop](https://github.com/jihoop-lang/jihoop). The lake illustration was
generated with ImageGen. Font licenses are in [site/assets](site/assets/).
