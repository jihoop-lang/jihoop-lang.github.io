// Optional Playwright checks against the local preview or GitHub Pages.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'

const {chromium} = createRequire(import.meta.url)('playwright-core')
const base = process.env.BASE || process.env.FOLIO_URL || 'http://127.0.0.1:4180/'
const browser = await chromium.launch(process.env.CHROME ? {executablePath: process.env.CHROME} : {channel: 'chrome'})
const errors = []
const projectCount = 16
const nativeProjects = ['jem', 'jsh', 'jterm', 'jway', 'jwc', 'canvas', 'gui', 'tui']

async function visit(options) {
  const p = await browser.newPage({reducedMotion: 'reduce', locale: 'en-US', ...options})
  p.on('pageerror', e => errors.push(e.message))
  p.on('response', r => { if (r.status() >= 400) errors.push(r.url() + ' ' + r.status()) })
  await p.goto(base)
  await p.evaluate(() => document.fonts.ready)
  return p
}

async function sizes(p) {
  const faces = await p.evaluate(async () => {
    await document.fonts.ready
    return [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family))].sort()
  })
  assert.deepEqual(faces, ['Jihoop Gori', 'Jihoop Gori Mono'])
  const cards = p.locator('.project:visible')
  const tools = p.locator('#tools .project:visible')
  const actions = p.locator('.actions a:visible')
  const lang = await p.locator('html').getAttribute('lang')
  assert.equal(await cards.count(), projectCount)
  const toolCount = projectCount - 2
  assert.equal(await tools.count(), toolCount)
  assert.deepEqual(await actions.evaluateAll(links => links.map(link => link.getAttribute('href'))),
    ['/jihoop/?lang=' + lang + '#learn', '/jihoop/?lang=' + lang + '#challenges'])
  const native = p.locator('.project p a')
  assert.deepEqual(await native.evaluateAll(links => links.map(a => a.closest('article').id)), nativeProjects)
  for (const a of await native.all()) {
    assert.equal(await a.textContent(), 'Jihoox')
    assert.match(await a.getAttribute('aria-label'), lang === 'ko' ? /^Jihoox에서 / : /^Jihoox guide for /)
    // A full-card title link covers the text underneath. Check which target actually gets a click.
    await a.click({trial: true, timeout: 3000})
  }
  // A hovered title lifts its card by two pixels. Measure each row at rest.
  await p.mouse.move(0, 0)
  const examples = await p.locator('.example .links a:last-child').evaluateAll(links =>
    links.map(link => {
      const url = new URL(link.href)
      return [url.searchParams.get('lang'), url.searchParams.get('example'), url.hash]
    }))
  assert.deepEqual(examples, ['hello', 'learn/switch', 'learn/pipeline', 'switches', 'checked/counter.jihoop'].map(name =>
    [lang, name, '#playground']))
  for (const width of [320, 360, 390, 680, 681, 768, 880, 881, 1024, 1280, 1300, 1440, 1920]) {
    await p.setViewportSize({width, height: 850})
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), String(width))
    assert(await actions.evaluateAll(links => links.length === 2 &&
      links[0].getBoundingClientRect().top === links[1].getBoundingClientRect().top), 'Lesson buttons at ' + width)
    const rows = await tools.evaluateAll(items => items.map(item => item.getBoundingClientRect().top))
    // The two build tools span two columns each in the four-column grid.
    const expectedRows = width <= 680 ? toolCount :
      width < 1300 ? Math.ceil(toolCount / 2) : Math.ceil((toolCount + 2) / 4)
    assert.equal(new Set(rows).size, expectedRows, String(width))
    const crowded = await cards.evaluateAll(items => items.filter(item => {
      const box = selector => item.querySelector(selector).getBoundingClientRect()
      return box('h3 a').top >= box('h3 img').bottom ||
        box('h3 a').right > box('.repo').left ||
        box('.links a').top !== box('.links a:last-child').top ||
        item.scrollWidth > item.clientWidth
    }).map(item => item.id))
    assert.deepEqual(crowded, [], 'Crowded project cards at ' + width)
    assert(await p.evaluate(() => [...document.images].every(i => i.naturalWidth > 0)))
  }
}

async function filterProjects(p, lang) {
  const path = lang === 'ko' ? 'ko/' : ''
  assert.deepEqual(await p.locator('.workflow a').evaluateAll(links => links.map(a => a.getAttribute('href'))),
    ['tasks', 'testing', 'packages', 'tools'].map(topic => '/jihoop/docs/' + path + topic + '/'))
  const search = p.getByRole('searchbox')
  const buttons = p.locator('.categories button')
  const menu = p.locator('.picker select')
  const visible = p.locator('.project:visible')
  const ids = () => visible.evaluateAll(items => items.map(item => item.id))
  assert.deepEqual(await buttons.locator('span').allTextContents(), [String(projectCount), '2', '2', '7', '5'])
  const readme = lang === 'ko' ? 'README.ko.md' : 'README.md'
  for (const repo of ['jwc', 'canvas']) {
    assert.equal(await p.locator('#' + repo + ' h3 a').getAttribute('href'),
      'https://github.com/jihoop-lang/' + repo + '/blob/main/' + readme)
  }
  await search.fill('  PNG  ')
  assert.deepEqual(await ids(), ['image'])
  assert.deepEqual(await buttons.locator('span').allTextContents(), ['1', '0', '0', '0', '1'])
  await buttons.nth(2).press('Space')
  assert.equal(await visible.count(), 0)
  assert(await p.locator('.empty').isVisible())
  await p.locator('.empty button').click()
  assert.equal(await search.inputValue(), '')
  assert.equal(await visible.count(), projectCount)
  assert.equal(await buttons.first().getAttribute('aria-pressed'), 'true')
  await search.fill('Jihoox')
  assert.deepEqual(await ids(), ['jihoox', ...nativeProjects])
  assert.deepEqual(await buttons.locator('span').allTextContents(), ['9', '0', '0', '6', '3'])
  await buttons.nth(3).click()
  assert.deepEqual(await ids(), ['jihoox', 'jem', 'jsh', 'jterm', 'jway', 'jwc'])
  await search.fill('')
  assert.deepEqual(await ids(), ['jihoox', 'jem', 'jsh', 'jterm', 'jway', 'jwc', 'fonts'])
  for (const query of ['operating system', '운영체제', 'QEMU']) {
    await search.fill(query)
    assert.deepEqual(await ids(), ['jihoox'])
  }
  const home = '/jihoox/' + path
  assert.equal(await p.locator('#jihoox h3 a').getAttribute('href'), home)
  assert.deepEqual(await p.locator('#jihoox .links a').evaluateAll(links => links.map(a => a.getAttribute('href'))),
    [home + '#boot', home + '#workspace'])
  for (const query of ['fonts', 'Gori', '고리', '고리'.normalize('NFD')]) {
    await search.fill(query)
    assert.deepEqual(await ids(), ['fonts'])
  }
  assert.equal(await p.locator('#fonts h3 a').getAttribute('href'), '/fonts/')
  assert.deepEqual(await p.locator('#fonts .links a').evaluateAll(links => links.map(a => a.getAttribute('href'))),
    ['/fonts/#test', '/fonts/#faces'])
  await search.fill(lang === 'ko' ? '컴포지터' : 'compositor')
  assert.deepEqual(await ids(), ['jwc'])
  await search.fill('')
  await p.setViewportSize({width: 375, height: 812})
  assert(await buttons.first().isHidden())
  assert.equal(await menu.inputValue(), 'workspace')
  await menu.selectOption('libraries')
  assert.deepEqual(await ids(), ['canvas', 'gui', 'tui', 'image', 'compress'])
  await search.fill('jihoox')
  assert.deepEqual(await ids(), ['canvas', 'gui', 'tui'])
  await search.fill(lang === 'ko' ? '텍스처' : 'textures')
  assert.deepEqual(await ids(), ['canvas'])
  await search.fill(lang === 'ko' ? '그래픽 인터페이스' : 'graphical interface')
  assert.deepEqual(await ids(), ['gui'])
  for (const query of ['압축 해제', 'gzip', 'Unpack data', '압축 풀기'.normalize('NFD')]) {
    await search.fill(query)
    assert.deepEqual(await ids(), ['compress'])
  }
  await search.fill('no-such-project')
  assert(await p.locator('.empty').isVisible())
  await search.fill('')
  await p.setViewportSize({width: 1024, height: 900})
  assert.equal(await buttons.last().getAttribute('aria-pressed'), 'true')
  const rows = await visible.evaluateAll(items => items.map(item => item.getBoundingClientRect().top))
  assert.equal(new Set(rows).size, 3)
  await buttons.first().click()
  await search.fill(lang === 'ko' ? '패키지' : 'packages')
  assert.deepEqual(await ids(), ['jihoop'])
  await search.fill('')
  assert.equal(await visible.count(), projectCount)
}

async function projectLinks(page) {
  const search = page.getByRole('searchbox')
  const category = page.locator('.picker select')
  const visible = page.locator('.project:visible')
  const ids = () => visible.evaluateAll(items => items.map(item => item.id))
  const count = page.locator('#projects output span')
  const previous = await page.evaluate(() => history.length)
  await page.locator('.categories button').last().click()
  await search.fill('압축 해제')
  const bookmark = new URL(await page.evaluate(() => location.href))
  assert.equal(bookmark.hash, '#projects')
  assert.equal(bookmark.searchParams.get('q'), '압축 해제')
  assert.equal(bookmark.searchParams.get('category'), 'libraries')
  assert.equal(await page.evaluate(() => history.length), previous)
  await page.reload()
  assert.deepEqual(await ids(), ['compress'])
  await page.locator('.locale').click()
  await page.waitForURL(base + 'ko/' + bookmark.search + bookmark.hash)
  assert.equal(await search.inputValue(), '압축 해제')
  assert.equal(await category.inputValue(), 'libraries')
  assert.deepEqual(await ids(), ['compress'])
  assert.equal(await count.textContent(), '1')
  await page.locator('nav a[href="#guides"]').click()
  await search.fill('PNG')
  assert.deepEqual(await ids(), ['image'])
  await page.goBack()
  assert.equal(await search.inputValue(), '압축 해제')
  assert.deepEqual(await ids(), ['compress'])
  await page.goForward()
  assert.equal(await search.inputValue(), 'PNG')
  assert.deepEqual(await ids(), ['image'])
  await page.goto(base + 'ko/?from=docs&category=unknown&q=PNG#projects')
  assert.equal(await category.inputValue(), 'all')
  assert.deepEqual(await ids(), ['image'])
  await search.fill('no-such-project')
  assert.equal(await count.textContent(), '0')
  await page.locator('.empty button').click()
  assert.equal(await page.evaluate(() => location.href), base + 'ko/?from=docs#projects')
  assert.equal(await visible.count(), projectCount)
  assert(await search.evaluate(input => input === document.activeElement))
}

async function learningGuides(page) {
  const tabs = page.getByRole('tab')
  const panel = page.getByRole('tabpanel')
  const before = await page.evaluate(() => history.length)
  assert(await tabs.count() > 1)
  for (const tab of await tabs.all()) {
    await tab.click()
    assert.equal(await tab.getAttribute('aria-selected'), 'true')
    assert.equal(await panel.getAttribute('id'), await tab.getAttribute('aria-controls'))
    assert.equal(new URL(page.url()).hash, '#' + await panel.getAttribute('id'))
    assert.equal(await panel.locator('.links a').first().getAttribute('href'), await tab.getAttribute('href'))
    assert.match(await panel.locator('.links a').last().getAttribute('href'), /#playground$/)
    assert(await panel.locator('pre').evaluate(box => box.scrollWidth <= box.clientWidth))
  }
  await page.keyboard.press('ArrowDown')
  assert.equal(await tabs.first().getAttribute('aria-selected'), 'true')
  await page.keyboard.press('ArrowUp')
  assert.equal(await tabs.last().getAttribute('aria-selected'), 'true')
  await page.keyboard.press('ArrowRight')
  assert.equal(await tabs.first().getAttribute('aria-selected'), 'true')
  await page.keyboard.press('ArrowLeft')
  assert.equal(await tabs.last().getAttribute('aria-selected'), 'true')
  assert.equal(await page.evaluate(() => history.length), before)
  // An incoming fragment may point to an example that was hidden.
  await page.evaluate(() => { location.hash = 'panel-kernel' })
  await page.waitForSelector('#panel-kernel:visible')
  await page.reload()
  assert.equal(await panel.getAttribute('id'), 'panel-kernel')
  assert.equal(await page.locator('.locale').evaluate(link => link.hash), '#panel-kernel')
}

async function copyExamples() {
  const page = await visit({viewport: {width: 320, height: 690}})
  for (const [prefix, copied] of [['', 'Copied'], ['ko/', '복사됨']]) {
    if (prefix) await page.goto(base + prefix)
    await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {
      value: {writeText: async text => {
        if (window.denied) throw Error('Clipboard unavailable')
        window.copied = text
      }}
    }))
    for (const [key, file] of [
      ['language', 'hello.jhp'], ['kernel', 'switch.jhp'],
      ['pipeline', 'pipeline.jhp'], ['math', 'switches.jhp'], ['counter', 'counter.jihoop']
    ]) {
      await page.locator('#tab-' + key).click()
      const button = page.getByRole('tabpanel').locator('.copy')
      const width = (await button.boundingBox()).width
      await button.press('Enter')
      assert.equal(await button.textContent(), copied)
      assert.equal((await button.boundingBox()).width, width)
      const source = readFileSync(new URL('../site/examples/' + file, import.meta.url), 'utf8')
      assert.equal(await page.evaluate(() => window.copied), source.trim())
    }
    const terminal = page.locator('.terminal')
    const action = terminal.locator('.copy')
    const commands = await terminal.locator('pre code').textContent()
    assert.match(commands, /\nexport PATH="\$HOME\/\.local\/bin:\$PATH"\n/)
    await action.click()
    assert.equal(await page.evaluate(() => window.copied), commands)
    await page.evaluate(() => { window.denied = true })
    for (const block of [terminal, page.getByRole('tabpanel')]) {
      await block.locator('.copy').click()
      assert(await block.locator('pre').evaluate(pre => document.activeElement === pre))
      assert.equal(await page.evaluate(() => getSelection().toString()), await block.locator('pre code').textContent())
      assert.match(await block.getByRole('status').innerText(), /Ctrl\+C/)
      assert(await block.evaluate(el => el.scrollWidth <= el.clientWidth))
    }
  }
  await page.close()
}

async function mobileMenu(page) {
  const original = page.viewportSize()
  await page.setViewportSize({width: 375, height: 812})
  const menu = page.locator('.menu')
  const nav = page.locator('#nav')
  const links = nav.locator('a')
  await menu.press('Enter')
  assert.equal(await menu.getAttribute('aria-expanded'), 'true')
  assert(await links.first().evaluate(a => a === document.activeElement))
  await page.keyboard.press('Tab')
  assert(await links.nth(1).evaluate(a => a === document.activeElement))
  await page.keyboard.press('Escape')
  assert(await nav.isHidden())
  assert(await menu.evaluate(button => button === document.activeElement))
  await menu.press('Space')
  await links.last().press('Tab')
  assert(await nav.isHidden())
  assert.equal(await menu.getAttribute('aria-expanded'), 'false')
  await menu.click()
  await page.setViewportSize({width: 881, height: 812})
  await page.waitForSelector('.menu[aria-expanded=false]', {state: 'attached'})
  assert(await nav.isVisible())
  await page.setViewportSize({width: 880, height: 812})
  assert(await nav.isHidden())
  await page.setViewportSize(original)
}

try {
  const page = await visit()
  await sizes(page)
  await filterProjects(page, 'en')
  await mobileMenu(page)
  assert.equal(await page.locator('html').getAttribute('lang'), 'en')
  await page.locator('nav a[href="#guides"]').click()
  await learningGuides(page)
  await page.locator('.locale').click()
  await page.waitForURL(base + 'ko/#panel-kernel')
  assert.equal(await page.getByRole('tabpanel').getAttribute('id'), 'panel-kernel')
  assert.equal(await page.locator('html').getAttribute('lang'), 'ko')
  await sizes(page)
  await filterProjects(page, 'ko')
  await mobileMenu(page)
  await page.setViewportSize({width: 320, height: 812})
  await learningGuides(page)
  await page.setViewportSize({width: 375, height: 812})
  await page.locator('.menu').click()
  assert(await page.locator('nav').isVisible())
  await page.keyboard.press('Escape')
  assert(await page.locator('nav').isHidden())
  await page.locator('.menu').click()
  await page.locator('nav a[href="#projects"]').click()
  assert(await page.locator('nav').isHidden())
  assert.equal(await page.locator('#libmath .links a').first().getAttribute('href'), '/libmath/docs/ko/')
  await page.locator('.locale').click()
  await page.waitForURL(base + '#projects')
  assert.equal(await page.evaluate(() => localStorage.getItem('jihoop-lang')), 'en')
  await projectLinks(await visit())
  await copyExamples()
  const automatic = await visit({locale: 'ko-KR'})
  await automatic.waitForURL(base + 'ko/')
  await automatic.locator('.locale').click()
  await automatic.waitForURL(base)
  await automatic.reload()
  assert.equal(await automatic.locator('html').getAttribute('lang'), 'en')
  const plain = await visit({javaScriptEnabled: false})
  await sizes(plain)
  await plain.setViewportSize({width: 360, height: 810})
  assert(await plain.locator('nav').isVisible())
  assert(await plain.locator('.search').isHidden())
  assert(await plain.locator('.picker').isHidden())
  assert.equal(await plain.locator('#image h3 a').getAttribute('href'), '/image/')
  assert.equal(await plain.locator('#image .links a').first().getAttribute('href'), '/image/start/')
  const examples = plain.locator('.example')
  assert(await examples.count() > 0)
  assert.equal(await plain.locator('button.copy:visible').count(), 0)
  for (const example of await examples.all()) assert(await example.isVisible())
  assert.equal(await plain.locator('#tab-kernel').getAttribute('href'), '/jihoop/docs/kernel/')
  await plain.locator('.locale').click()
  await plain.waitForURL(base + 'ko/')
  await sizes(plain)
  assert.equal(await plain.locator('#tab-kernel').getAttribute('href'), '/jihoop/docs/ko/kernel/')
  assert.deepEqual(errors, [])
  console.log('Project filters, mobile and desktop navigation, keyboard, examples, locales and static reading passed')
} finally {
  await browser.close()
}
