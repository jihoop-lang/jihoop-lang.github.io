// The project sites share the language preference on this Pages origin.
try {
  const last = localStorage.getItem('jihoop-lang')
  if (document.documentElement.lang === 'ko') {
    localStorage.setItem('jihoop-lang', 'ko')
  } else if (last === 'ko' || (!last && navigator.language.startsWith('ko'))) {
    location.replace('/ko/' + location.search + location.hash)
  }
} catch {}
