# The Jihoop Project

[The Jihoop Project](https://jihoop-lang.github.io/) · [Contributing](https://github.com/jihoop-lang/.github/blob/main/CONTRIBUTING.md)

[English](https://jihoop-lang.github.io/) · [한국어](https://jihoop-lang.github.io/ko/)

The [jihoop-lang organization](https://github.com/jihoop-lang) homepage brings
together the language, cubical kernel, development tools and mathematics library.

Start with one line of Jihoop in [six browser lessons](https://jihoop-lang.github.io/jihoop/#learn),
then try [six festival challenges](https://jihoop-lang.github.io/jihoop/#challenges).
To explore proofs, [flip a switch twice](https://jihoop-lang.github.io/jihoop/?example=learn/switch#playground).
Replace `decide` with `?` to see the goal and a hint. Then
[try the same idea with libmath](https://jihoop-lang.github.io/libmath/?example=switches#playground).

브라우저에서 Jihoop 코드 한 줄로 [6단계 실습](https://jihoop-lang.github.io/jihoop/#learn)을
시작하세요. 실습을 마치면 [축제 도전 문제 6개](https://jihoop-lang.github.io/jihoop/#challenges)를 풀어 보세요.
[스위치를 두 번 누르는 예제](https://jihoop-lang.github.io/jihoop/?example=learn/switch#playground)에서
`decide`를 `?`로 바꾸면 증명할 목표와 힌트가 나옵니다.
[libmath로 같은 성질을 증명](https://jihoop-lang.github.io/libmath/?example=switches#playground)해 보세요.

| Project | Guides | Source |
| --- | --- | --- |
| jihoop | [Language](https://jihoop-lang.github.io/jihoop/docs/language/) · [언어 문법](https://jihoop-lang.github.io/jihoop/docs/ko/language/) | [jihoop](https://github.com/jihoop-lang/jihoop) |
| jihoop kernel | [Kernel](https://jihoop-lang.github.io/jihoop/docs/kernel/) · [커널 문법](https://jihoop-lang.github.io/jihoop/docs/ko/kernel/) | [jihoop](https://github.com/jihoop-lang/jihoop) |
| Jihoop | [Build & CI](https://jihoop-lang.github.io/jihoop/docs/tasks/) · [빌드와 CI](https://jihoop-lang.github.io/jihoop/docs/ko/tasks/) | [jihoop](https://github.com/jihoop-lang/jihoop) |
| Jihoop | [Tests](https://jihoop-lang.github.io/jihoop/docs/testing/) · [테스트](https://jihoop-lang.github.io/jihoop/docs/ko/testing/) | [jihoop](https://github.com/jihoop-lang/jihoop) |
| Jihoop | [Dependencies](https://jihoop-lang.github.io/jihoop/docs/packages/) · [의존성](https://jihoop-lang.github.io/jihoop/docs/ko/packages/) | [jihoop](https://github.com/jihoop-lang/jihoop) |
| Jihoop | [Install tools](https://jihoop-lang.github.io/jihoop/docs/tools/) · [도구 설치](https://jihoop-lang.github.io/jihoop/docs/ko/tools/) | [jihoop](https://github.com/jihoop-lang/jihoop) |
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

## Try jsh · jsh 사용하기

The [pipeline example](https://jihoop-lang.github.io/#pipeline) uses Git and
the [latest Jihoop download](https://jihoop-lang.github.io/jihoop/#install) or
a build from `main`. The `v0.19.0` tag predates the tool catalog.
Use `jihoop install jsh` or supply the repository URL with
`jihoop install https://github.com/jihoop-lang/jsh.git`.

[파이프라인 예제](https://jihoop-lang.github.io/ko/#pipeline)를 실행하려면
Git과 [최신 Jihoop](https://jihoop-lang.github.io/jihoop/#install)을 준비하세요.
`main`에서 직접 빌드해도 됩니다. `v0.19.0` 태그에는 도구 목록이 없습니다.
`jihoop install jsh`를 쓰거나 `jihoop install https://github.com/jihoop-lang/jsh.git`으로
저장소를 직접 지정하세요.

## Preview

Use a build of [Jihoop from `main`](https://github.com/jihoop-lang/jihoop/tree/main).
The site builds offline. To open [a local preview](http://127.0.0.1:4180/), put
[Folio](https://github.com/jihoop-lang/folio) on your `PATH` or build it in
a sibling checkout at `../folio`.

[Jihoop의 `main` 브랜치](https://github.com/jihoop-lang/jihoop/tree/main)로 빌드한
컴파일러를 사용하세요. 사이트를 빌드할 때 인터넷 연결은 필요 없습니다.
[로컬 미리보기](http://127.0.0.1:4180/)를 열려면 `PATH`에 Folio를 추가하거나
`../folio`에 빌드해 두세요.

```sh
jihoop build --offline
jihoop test --list
jihoop test --show site/projects
jihoop test --offline site
jihoop build preview --offline
```

The local server serves the organization site. Project links such as
`/jihoop/` and `/folio/ko/` use the corresponding GitHub Pages paths.
To preview them together, serve each project's build directory under its
repository name. The [workflow](.github/workflows/pages.yml) publishes
`out/site/` on pushes to `main`.

Run `jihoop ci --offline` to check both translations, assets and the standalone
examples. With a checkout of [libmath](https://github.com/jihoop-lang/libmath)
at `../libmath`, run `jihoop test --offline examples` to verify all four outputs
and the missing proof hint. To check only the switch proof, run
`jihoop test --offline examples/switch`.

`jihoop ci --offline`은 두 언어의 페이지, 정적 파일, 단독 실행 예제를 검사합니다.
`../libmath`에 libmath 저장소가 있으면 `jihoop test --offline examples`로
예제 네 개의 출력과 증명이 빠졌을 때 나오는 힌트를 확인할 수 있습니다.

The [browser check](tests/browser.jhp) starts a temporary local preview
for Chrome and tests project filters, the language switch, keyboard and
mobile navigation. Set `CHROME` to a Chromium executable or `BASE` to the
deployed website URL ending in `/`.

아래 명령은 임시 미리보기에서 프로젝트 필터, 언어 전환, 키보드와 모바일
메뉴를 검사합니다. `CHROME`으로 Chromium 실행 파일을 지정할 수 있습니다.

```sh
npm install --prefix out/browser --no-save playwright-core
NODE_PATH="$PWD/out/browser/node_modules" jihoop test --offline --timeout-ms 180000 browser/navigation
```

## Edit the site

Edit [home.html](site/home.html), the [English](site/en.json) and
[Korean](site/ko.json) copy, or the [examples](site/examples/). The build
renders every [project card](site/card.html) and all four examples in both
languages. Without JavaScript, all projects and examples remain visible
and the guide links open the corresponding manuals.

The `projects` list in [build.jhp](site/build.jhp) sets the order, category,
repository, display name, illustration and optional file or package label.
For a new Folio manual, add a row, its SVG in `site/assets/`, the description
and `task_<repository>` in both translations, and its name in
[the directory checks](testing/pages.jhp). The build links to the English
and Korean indexes, first steps and troubleshooting chapters. The project
owns its chapters in `docs/`. Run `folio dev` from that checkout to preview them.

The examples use [hello.jhp](https://github.com/jihoop-lang/jihoop/blob/main/site/hello.jhp),
[switch.jhp](https://github.com/jihoop-lang/jihoop/blob/main/examples/learn/switch.jhp),
[pipeline.jhp](https://github.com/jihoop-lang/jihoop/blob/main/examples/learn/pipeline.jhp)
and [the first libmath proof](https://github.com/jihoop-lang/libmath/blob/main/docs/math.md#first-proof).
The [full libmath example](https://github.com/jihoop-lang/libmath/blob/main/examples/switches.jhp)
also proves that adding any bit twice cancels.
Keep the examples aligned with their destinations when changing a guide.

Distributed under [Apache-2.0](LICENSE). The rabbit icon comes from
[jihoop](https://github.com/jihoop-lang/jihoop). The clipboard, chip and
picture icons come from [Folio](https://github.com/jihoop-lang/folio).
The lake illustration was generated with ImageGen. Font licenses are in
[site/assets](site/assets/).
