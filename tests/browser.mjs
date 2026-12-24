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
  const tools = p.locator('.tools a')
  const jpm = p.locator('.tools a[href="https://github.com/jihoop-lang/jpm"]')
  assert.equal(await tools.count(), 5)
  assert.equal(await p.locator('.tools a[href="https://github.com/jihoop-lang/jbuild"] strong').innerText(), 'jbuild')
  assert.equal(await jpm.locator('strong').innerText(), 'jpm')
  assert.match(await jpm.innerText(), /Jihoop Script/)
  assert(await jpm.isVisible())
  for (const width of [320, 360, 390, 680, 690, 768, 881, 1024, 1280, 1440, 1920]) {
    await p.setViewportSize({width, height: 850})
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), String(width))
    const rows = await tools.evaluateAll(items => items.map(item => item.getBoundingClientRect().top))
    assert.equal(new Set(rows).size, width > 880 ? 3 : 5, String(width))
    assert(await p.evaluate(() => [...document.images].every(i => i.naturalWidth > 0)))
  }
}

try {
  const page = await visit()
  await sizes(page)
  const search = page.locator('#manuals input')
  await search.fill('png')
  assert.equal(await page.locator('.directory li:visible strong').innerText(), 'image')
  await search.fill('no-such-manual')
  assert(await page.locator('#manuals [role=status]').isVisible())
  await search.fill('')
  assert.equal(await page.locator('.directory li:visible').count(), 10)
  assert.equal(await page.locator('html').getAttribute('lang'), 'en')
  await page.locator('nav a[href="#guides"]').click()
  const tabs = page.getByRole('tab')
  const example = page.getByRole('tabpanel')
  for (const [i, name] of ['hello.jhp', 'kernel.jhp', 'pipeline.jhps', 'odd.jhp'].entries()) {
    await tabs.nth(i).click()
    assert.equal(await example.count(), 1)
    assert.equal(await example.locator('.filename').innerText(), name)
    assert.equal(await tabs.nth(i).getAttribute('aria-selected'), 'true')
    assert.equal(await example.locator('.links a').first().getAttribute('href'), await tabs.nth(i).getAttribute('href'))
  }
  await page.keyboard.press('ArrowDown')
  assert.equal(await example.locator('.filename').innerText(), 'hello.jhp')
  await page.keyboard.press('ArrowUp')
  assert.equal(await example.locator('.filename').innerText(), 'odd.jhp')
  await page.locator('.locale').click()
  await page.waitForURL(base + 'ko/#guides')
  assert.equal(await page.locator('html').getAttribute('lang'), 'ko')
  await sizes(page)
  await page.setViewportSize({width: 375, height: 812})
  await page.locator('.menu').click()
  assert(await page.locator('nav').isVisible())
  await page.keyboard.press('Escape')
  assert(await page.locator('nav').isHidden())
  await page.locator('.menu').click()
  await page.locator('nav a[href="#projects"]').click()
  assert(await page.locator('nav').isHidden())
  assert.equal(await page.locator('.math .links a').first().getAttribute('href'), '/libmath/docs/ko/')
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
  assert.equal(await plain.locator('.example:visible').count(), 4)
  assert.equal(await plain.locator('#tab-kernel').getAttribute('href'), '/jihoop/docs/kernel/')
  assert.deepEqual(errors, [])
  console.log('Mobile and desktop navigation, keyboard, examples, locales and static reading passed')
} finally {
  await browser.close()
}
