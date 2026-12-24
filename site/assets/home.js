const menu = document.querySelector('.menu')
const nav = document.querySelector('#nav')
function toggle(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
}
menu.hidden = false
document.documentElement.classList.add('enhanced')
menu.addEventListener('click', () => toggle(!nav.classList.contains('open')))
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
  locale.hash = location.hash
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
tabs.forEach((link, i) => {
  link.setAttribute('role', 'tab')
  link.setAttribute('aria-controls', panels[i].id)
  panels[i].setAttribute('role', 'tabpanel')
  panels[i].setAttribute('aria-labelledby', link.id)
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    select(i)
  })
  link.addEventListener('keydown', event => {
    const step = {Home: 0, End: tabs.length - 1, ArrowUp: i - 1, ArrowDown: i + 1, ' ': i}[event.key]
    if (step === undefined) return
    event.preventDefault()
    const next = (step + tabs.length) % tabs.length
    select(next)
    tabs[next].focus()
  })
})
select(0)

const filter = document.querySelector('#manuals input')
filter.hidden = false
filter.addEventListener('input', () => {
  const query = filter.value.trim().toLowerCase()
  for (const list of document.querySelectorAll('.directory ul')) {
    for (const row of list.children) {
      row.hidden = !row.textContent.toLowerCase().includes(query)
    }
    list.hidden = !list.querySelector('li:not([hidden])')
    list.previousElementSibling.hidden = list.hidden
  }
  document.querySelector('#manuals [role=status]').hidden = !!document.querySelector('.directory li:not([hidden])')
})
