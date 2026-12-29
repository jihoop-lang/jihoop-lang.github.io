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
matchMedia('(max-width: 880px)').addEventListener('change', () => toggle(false))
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
  // Keep the visible example shareable without scrolling or adding a
  // history entry for each arrow key. replaceState skips hashchange.
  history.replaceState(history.state, '', '#' + panels[index].id)
  locale.hash = location.hash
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
locale.hash = location.hash
addEventListener('hashchange', () => {
  locale.hash = location.hash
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
const projects = [...document.querySelectorAll('.project')].map(card => ({
  card, text: (card.id + ' ' + card.textContent).toLowerCase()
}))

// The desktop buttons and mobile menu share their labels and selection.
const filters = [...category.options].map(option => {
  const button = document.createElement('button')
  const count = document.createElement('span')
  button.append(option.text, ' ', count)
  button.addEventListener('click', () => {
    category.value = option.value
    filterProjects()
  })
  categories.append(button)
  return {option, button, count}
})

function filterProjects() {
  const words = input.value.toLowerCase().trim().split(/\s+/)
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
category.addEventListener('change', filterProjects)
input.addEventListener('input', filterProjects)
empty.querySelector('button').addEventListener('click', () => {
  category.value = 'all'
  input.value = ''
  filterProjects()
  input.focus()
})
filterProjects()
search.hidden = picker.hidden = false
