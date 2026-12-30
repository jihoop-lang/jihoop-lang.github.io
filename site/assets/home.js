const menu = document.querySelector('.menu')
const nav = document.querySelector('#nav')
function toggle(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
}
menu.hidden = false
document.documentElement.classList.add('enhanced')
menu.addEventListener('click', () => {
  const open = !nav.classList.contains('open')
  toggle(open)
  // The links precede the button in reading order. Tab would skip them.
  if (open) nav.querySelector('a').focus()
})
document.addEventListener('focusin', event => {
  if (nav.classList.contains('open') && !nav.contains(event.target) && !menu.contains(event.target)) toggle(false)
})
matchMedia('(max-width: 880px)').addEventListener('change', event => {
  // On entry to the mobile layout the user may already have opened the menu.
  if (!event.matches) toggle(false)
})
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggle(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggle(false)
    menu.focus()
  }
})
const locale = document.querySelector('.locale')
function syncLocale() {
  locale.search = location.search
  locale.hash = location.hash
}
function replaceAddress(url) {
  // replaceState keeps the scroll position and skips hashchange.
  history.replaceState(history.state, '', url)
  syncLocale()
}
locale.addEventListener('click', () => {
  try { localStorage.setItem('jihoop-lang', locale.hreflang) } catch {}
})

// Without JavaScript the guide links go directly to the four manuals.
const group = document.querySelector('.choices')
const tabs = [...group.querySelectorAll('a')]
const panels = [...document.querySelectorAll('.example')]
group.setAttribute('role', 'tablist')
group.setAttribute('aria-orientation', 'vertical')
function select(index) {
  tabs.forEach((link, i) => {
    link.setAttribute('aria-selected', String(index === i))
    link.tabIndex = index === i ? 0 : -1
    panels[i].hidden = index !== i
  })
}
function activate(index) {
  select(index)
  replaceAddress('#' + panels[index].id)
}
function linkedGuide() {
  const id = location.hash.slice(1)
  return panels.findIndex((panel, i) => panel.id === id || tabs[i].id === id)
}
tabs.forEach((link, i) => {
  link.setAttribute('role', 'tab')
  link.setAttribute('aria-controls', panels[i].id)
  panels[i].setAttribute('role', 'tabpanel')
  panels[i].setAttribute('aria-labelledby', link.id)
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    activate(i)
  })
  link.addEventListener('keydown', event => {
    const step = {Home: 0, End: tabs.length - 1, ArrowUp: i - 1, ArrowDown: i + 1,
      ArrowLeft: i - 1, ArrowRight: i + 1, ' ': i}[event.key]
    if (step === undefined) return
    event.preventDefault()
    const next = (step + tabs.length) % tabs.length
    activate(next)
    tabs[next].focus()
  })
})
select(Math.max(0, linkedGuide()))
addEventListener('hashchange', () => {
  syncLocale()
  const index = linkedGuide()
  if (index < 0 || !panels[index].hidden) return
  select(index)
  if (location.hash === '#' + panels[index].id) panels[index].scrollIntoView({block: 'start'})
})

// Project links are usable before the filters load and without JavaScript.
const search = document.querySelector('.search')
const input = search.querySelector('input')
const picker = document.querySelector('.picker')
const category = picker.querySelector('select')
const categories = picker.querySelector('.categories')
const empty = document.querySelector('.empty')
const total = document.querySelector('#projects output span')
const normalized = text => text.normalize().toLowerCase()
const projects = [...document.querySelectorAll('.project')].map(card => ({
  card, text: normalized([card.id, card.textContent, card.dataset.alternate].join(' '))
}))

// The desktop buttons and mobile menu share their labels and selection.
const filters = [...category.options].map(option => {
  const button = document.createElement('button')
  const count = document.createElement('span')
  button.append(option.text, ' ', count)
  button.addEventListener('click', () => {
    category.value = option.value
    updateFilters()
  })
  categories.append(button)
  return {option, button, count}
})

function filterProjects() {
  const words = normalized(input.value).trim().split(/\s+/)
  const counts = {all: 0}
  for (const {card, text} of projects) {
    const group = card.dataset.category
    const match = words.every(word => text.includes(word))
    if (match) {
      counts.all++
      counts[group] = (counts[group] || 0) + 1
    }
    card.hidden = !match || (category.value !== 'all' && category.value !== group)
  }
  for (const {option, button, count} of filters) {
    count.textContent = counts[option.value] || 0
    option.label = option.text + ' (' + count.textContent + ')'
    button.setAttribute('aria-pressed', String(option.selected))
  }
  const visible = counts[category.value] || 0
  total.textContent = visible
  empty.hidden = visible > 0
}
// A copied address and the language switch should open the same results.
function updateFilters() {
  filterProjects()
  const url = new URL(location.href)
  const query = input.value.trim()
  if (query) url.searchParams.set('q', query)
  else url.searchParams.delete('q')
  if (category.value === 'all') url.searchParams.delete('category')
  else url.searchParams.set('category', category.value)
  url.hash = 'projects'
  replaceAddress(url)
}
function restoreFilters() {
  const params = new URLSearchParams(location.search)
  input.value = params.get('q') || ''
  category.value = params.get('category') || 'all'
  if (!category.value) category.value = 'all'
  filterProjects()
  syncLocale()
}
category.addEventListener('change', updateFilters)
input.addEventListener('input', updateFilters)
empty.querySelector('button').addEventListener('click', () => {
  category.value = 'all'
  input.value = ''
  updateFilters()
  input.focus()
})
addEventListener('popstate', restoreFilters)
restoreFilters()
search.hidden = picker.hidden = false

// Read the highlighted source itself so the filename, output and hints
// never enter the clipboard. Keep a native selection for restricted tabs.
const {copied, copyHint} = document.querySelector('main').dataset
for (const button of document.querySelectorAll('button.copy')) {
  const pre = button.parentElement.nextElementSibling
  const code = pre.querySelector('code')
  const icon = button.querySelector('use')
  const label = button.querySelector('span')
  const hint = document.createElement('div')
  hint.className = 'copy-hint'
  hint.setAttribute('role', 'status')
  pre.before(hint)
  pre.addEventListener('blur', () => { hint.textContent = '' })
  label.setAttribute('aria-live', 'polite')
  button.dataset.label = label.textContent
  button.hidden = false
  let timer
  function reset() {
    icon.setAttribute('href', '#copy')
    label.textContent = button.dataset.label
  }
  button.onclick = async () => {
    if (button.hasAttribute('aria-busy')) return
    const active = document.activeElement
    button.setAttribute('aria-busy', 'true')
    clearTimeout(timer)
    try {
      await navigator.clipboard.writeText(code.textContent)
      icon.setAttribute('href', '#check')
      label.textContent = copied
      timer = setTimeout(reset, 1600)
    } catch {
      reset()
      // Permission prompts can resolve after the reader chose another guide.
      if (button.closest('[hidden]') || document.activeElement !== active) return
      pre.focus({preventScroll: true})
      window.getSelection().selectAllChildren(code)
      hint.textContent = copyHint
    } finally {
      button.removeAttribute('aria-busy')
    }
  }
}
