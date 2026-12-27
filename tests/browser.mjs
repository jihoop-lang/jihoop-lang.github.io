// Optional Playwright checks against the local preview or GitHub Pages.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'

const {chromium} = createRequire(import.meta.url)('playwright-core')
const base = process.env.BASE || process.env.FOLIO_URL || 'http://127.0.0.1:4180/'
const browser = await chromium.launch(process.env.CHROME ? {executablePath: process.env.CHROME} : {channel: 'chrome'})
const errors = []

async function visit(options) {
  const p = await browser.newPage({reducedMotion: 'reduce', locale: 'en-US', ...options})
  p.on('pageerror', e => errors.push(e.message))
  p.on('response', r => { if (r.status() >= 400) errors.push(r.url() + ' ' + r.status()) })
  await p.goto(base)
  await p.evaluate(() => document.fonts.ready)
  return p
}

async function sizes(p) {
  const cards = p.locator('.project:visible')
  const tools = p.locator('#tools .project:visible')
  const actions = p.locator('.actions a:visible')
  assert.equal(await cards.count(), 12)
  assert.equal(await tools.count(), 10)
  assert.deepEqual(await actions.evaluateAll(links => links.map(link => link.getAttribute('href'))),
    ['/jihoop/#learn', '/jihoop/#challenges'])
  for (const width of [320, 360, 390, 680, 681, 768, 880, 881, 1024, 1280, 1300, 1440, 1920]) {
    await p.setViewportSize({width, height: 850})
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), String(width))
    assert(await actions.evaluateAll(links => links.length === 2 &&
      links[0].getBoundingClientRect().top === links[1].getBoundingClientRect().top), 'Lesson buttons at ' + width)
    const rows = await tools.evaluateAll(items => items.map(item => item.getBoundingClientRect().top))
    assert.equal(new Set(rows).size, width <= 680 ? 10 : width < 1300 ? 5 : 3, String(width))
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
  assert.equal((await p.locator('#pipeline code').textContent()).split('\n')[0], 'jihoop install jsh')
  assert.deepEqual(await p.locator('.workflow a').evaluateAll(links => links.map(a => a.getAttribute('href'))),
    ['tasks', 'testing', 'packages', 'tools'].map(topic => '/jihoop/docs/' + path + topic + '/'))
  const search = p.getByRole('searchbox')
  const buttons = p.locator('.categories button')
  const menu = p.locator('.picker select')
  const visible = p.locator('.project:visible')
  const ids = () => visible.evaluateAll(items => items.map(item => item.id))
  assert.deepEqual(await buttons.locator('span').allTextContents(), ['12', '2', '2', '4', '4'])
  await search.fill('  PNG  ')
  assert.deepEqual(await ids(), ['image'])
  assert.deepEqual(await buttons.locator('span').allTextContents(), ['1', '0', '0', '0', '1'])
  await buttons.nth(2).press('Space')
  assert.equal(await visible.count(), 0)
  assert(await p.locator('.empty').isVisible())
  await p.locator('.empty button').click()
  assert.equal(await search.inputValue(), '')
  assert.equal(await visible.count(), 12)
  assert.equal(await buttons.first().getAttribute('aria-pressed'), 'true')
  await buttons.nth(3).click()
  assert.deepEqual(await ids(), ['jem', 'jsh', 'jterm', 'jway'])
  await p.setViewportSize({width: 375, height: 812})
  assert(await buttons.first().isHidden())
  assert.equal(await menu.inputValue(), 'workspace')
  await menu.selectOption('libraries')
  assert.deepEqual(await ids(), ['gui', 'tui', 'image', 'compress'])
  await search.fill(lang === 'ko' ? '그래픽 인터페이스' : 'graphical interface')
  assert.deepEqual(await ids(), ['gui'])
  await search.fill(lang === 'ko' ? '압축 해제' : 'gzip')
  assert.deepEqual(await ids(), ['compress'])
  await search.fill('no-such-project')
  assert(await p.locator('.empty').isVisible())
  await search.fill('')
  await p.setViewportSize({width: 1024, height: 900})
  assert.equal(await buttons.last().getAttribute('aria-pressed'), 'true')
  const rows = await visible.evaluateAll(items => items.map(item => item.getBoundingClientRect().top))
  assert.equal(new Set(rows).size, 2)
  await buttons.first().click()
  await search.fill(lang === 'ko' ? '패키지' : 'packages')
  assert.deepEqual(await ids(), ['jihoop'])
  await search.fill('')
  assert.equal(await visible.count(), 12)
}

const guides = [
  ['hello.jhp', 'Hello, jihoop!', '/jihoop/?example=hello#playground'],
  ['switch.jhp', 'true false true', '/jihoop/?example=learn/switch#playground'],
  ['pipeline.jhp', '20', '/jihoop/?example=learn/pipeline#playground'],
  ['switches.jhp', 'false true false', '/libmath/?example=switches#playground']
]

async function learningGuides(page) {
  const tabs = page.getByRole('tab')
  const example = page.getByRole('tabpanel')
  for (const [i, [name, output, target]] of guides.entries()) {
    await tabs.nth(i).click()
    assert.equal(await example.count(), 1)
    assert.equal(await example.locator('.filename').innerText(), name)
    assert.equal(await example.locator('samp').innerText(), output)
    assert(await example.locator('pre').evaluate(box => box.scrollWidth <= box.clientWidth), name)
    assert.doesNotMatch(await example.locator('pre code').textContent(), /\p{Script=Hangul}/u)
    assert(await example.locator('p code').first().isVisible(), name + ' hint')
    assert.doesNotMatch(await example.locator('p').innerText(), /`|<code>/)
    assert.equal(await tabs.nth(i).getAttribute('aria-selected'), 'true')
    assert.equal(await example.locator('.links a').first().getAttribute('href'), await tabs.nth(i).getAttribute('href'))
    assert.equal(await example.locator('.links a').last().getAttribute('href'), target)
  }
  await page.keyboard.press('ArrowDown')
  assert.equal(await example.locator('.filename').innerText(), 'hello.jhp')
  await page.keyboard.press('ArrowUp')
  assert.equal(await example.locator('.filename').innerText(), 'switches.jhp')
}

try {
  const page = await visit()
  await sizes(page)
  await filterProjects(page, 'en')
  assert.equal(await page.locator('html').getAttribute('lang'), 'en')
  await page.locator('nav a[href="#guides"]').click()
  await learningGuides(page)
  await page.locator('.locale').click()
  await page.waitForURL(base + 'ko/#guides')
  assert.equal(await page.locator('html').getAttribute('lang'), 'ko')
  await sizes(page)
  await filterProjects(page, 'ko')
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
  assert.equal(await plain.locator('.example:visible').count(), 4)
  assert.deepEqual(await plain.locator('.example samp:visible').allTextContents(), guides.map(guide => guide[1]))
  assert.equal(await plain.locator('#tab-kernel').getAttribute('href'), '/jihoop/docs/kernel/')
  assert.deepEqual(errors, [])
  console.log('Project filters, mobile and desktop navigation, keyboard, examples, locales and static reading passed')
} finally {
  await browser.close()
}
