# The Jihoop Project

[The Jihoop Project](https://jihoop-lang.github.io/) · [Contributing](https://github.com/jihoop-lang/.github/blob/main/CONTRIBUTING.md)

[English](https://jihoop-lang.github.io/) · [한국어](https://jihoop-lang.github.io/ko/)

The [jihoop-lang organization](https://github.com/jihoop-lang) homepage brings
together the language, cubical kernel, scripting tools and mathematics library.

Start with one line of Jihoop 0.19 in [six browser lessons](https://jihoop-lang.github.io/jihoop/#learn),
then try [six festival challenges](https://jihoop-lang.github.io/jihoop/#challenges).
To explore proofs, [flip a switch twice](https://jihoop-lang.github.io/jihoop/?example=learn/switch#playground).
Replace `decide` with `?` to see the goal and a hint. Then
[try the same idea with libmath](https://jihoop-lang.github.io/libmath/?example=switches#playground).

브라우저에서 Jihoop 0.19 코드 한 줄로 [6단계 실습](https://jihoop-lang.github.io/jihoop/#learn)을
시작하세요. 실습을 마치면 [축제 도전 문제 6개](https://jihoop-lang.github.io/jihoop/#challenges)를 풀어 보세요.
[스위치를 두 번 누르는 예제](https://jihoop-lang.github.io/jihoop/?example=learn/switch#playground)에서
`decide`를 `?`로 바꾸면 증명할 목표와 힌트가 나옵니다.
[libmath로 같은 성질을 증명](https://jihoop-lang.github.io/libmath/?example=switches#playground)해 보세요.

| Project | Guides | Source |
| --- | --- | --- |
| jihoop | [Language](https://jihoop-lang.github.io/jihoop/docs/language/) · [언어 문법](https://jihoop-lang.github.io/jihoop/docs/ko/language/) | [jihoop](https://github.com/jihoop-lang/jihoop) |
| jihoop kernel | [Kernel](https://jihoop-lang.github.io/jihoop/docs/kernel/) · [커널 문법](https://jihoop-lang.github.io/jihoop/docs/ko/kernel/) | [jihoop](https://github.com/jihoop-lang/jihoop) |
| Jihoop Script | [Script](https://jihoop-lang.github.io/jihoop-script/docs/script/) · [스크립트 문법](https://jihoop-lang.github.io/jihoop-script/docs/ko/script/) | [jihoop-script](https://github.com/jihoop-lang/jihoop-script) |
| libmath | [Mathematics](https://jihoop-lang.github.io/libmath/docs/math/) · [수학 라이브러리](https://jihoop-lang.github.io/libmath/docs/ko/math/) | [libmath](https://github.com/jihoop-lang/libmath) |
| jsh | [Pipelines](https://jihoop-lang.github.io/jsh/docs/pipelines/) · [파이프라인](https://jihoop-lang.github.io/jsh/docs/ko/pipelines/) | [jsh](https://github.com/jihoop-lang/jsh) |

Browse [all projects](https://jihoop-lang.github.io/#projects) by category or
search for a name or task such as `PNG`. Select a title to open the project
site. The GitHub icon opens the repository. Links at the bottom of each card
lead to guides, examples or troubleshooting. The old `#manuals` and `#tools`
links still point into the directory.

[전체 프로젝트](https://jihoop-lang.github.io/ko/#projects)에서 분류를 고르거나
`압축 해제`, `PNG` 같은 작업이나 프로젝트 이름을 검색하세요. 카드 제목을 누르면
프로젝트 홈페이지가 열리고 GitHub 아이콘을 누르면 저장소가 열립니다. 카드 아래에서
문서와 실습, 문제 해결 안내로 바로 이동할 수 있습니다.

## Preview

Install jbuild, [Jihoop Script](https://github.com/jihoop-lang/jihoop-script) and a current [Folio](https://github.com/jihoop-lang/folio) for local preview. From this checkout,
run the following commands and open [the preview](http://127.0.0.1:4180/).

```sh
jbuild build
jbuild test --list
jbuild test --show site/projects
jbuild test site
jbuild run preview
```

The local server serves the organization site. Project links such as
`/jihoop/` and `/folio/ko/` use the corresponding GitHub Pages paths.
To preview them together, serve each project's build directory under its
repository name. The [workflow](.github/workflows/pages.yml) publishes
`out/site/` on pushes to `main`.

With Jihoop 0.19 and a sibling checkout of [libmath](https://github.com/jihoop-lang/libmath)
at `../libmath`, run `jbuild test examples` to verify all four outputs and the
missing proof hint. To check only the switch proof, run `jbuild test examples/switch`.

To check the layout, project filters, language switch, keyboard and mobile navigation with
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
renders every [project card](site/card.html) and all four examples in both
languages. Without JavaScript, all projects and examples remain visible
and the guide links open the corresponding manuals.

The `projects` list in [build.jhps](site/build.jhps) sets the order, category,
repository, display name, illustration and optional file or package label.
For a new Folio manual, add a row, its SVG in `site/assets/`, the description
and `task_<repository>` in both translations, and its name in
[the directory checks](testing/pages.jhps). The build links to the English
and Korean indexes, first steps and troubleshooting chapters. The project
owns its chapters in `docs/`. Run `folio dev` from that checkout to preview them.

The examples use [hello.jhp](https://github.com/jihoop-lang/jihoop/blob/main/site/hello.jhp),
[switch.jhp](https://github.com/jihoop-lang/jihoop/blob/main/examples/learn/switch.jhp),
[pipeline.jhps](https://github.com/jihoop-lang/jihoop-script/blob/main/examples/script/pipeline.jhps)
and [the first libmath proof](https://github.com/jihoop-lang/libmath/blob/main/docs/math.md#first-proof).
The [full libmath example](https://github.com/jihoop-lang/libmath/blob/main/examples/switches.jhp)
also proves that adding any bit twice cancels.
Keep the examples aligned with their destinations when changing a guide.

Distributed under [Apache-2.0](LICENSE). The rabbit icon comes from
[jihoop](https://github.com/jihoop-lang/jihoop). The clipboard, chip and
picture icons come from [Folio](https://github.com/jihoop-lang/folio).
The lake illustration was generated with ImageGen. Font licenses are in
[site/assets](site/assets/).
