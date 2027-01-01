const ko = document.documentElement.lang === 'ko';
const find = id => document.getElementById(id);
const locale = find('locale');
const choices = document.querySelectorAll('[data-count]');
const success = find('status').innerHTML;

function check(count) {
  const flip = on => !on;
  const paths = [false, true].map(on => {
    const steps = [on];
    for (let i = 0; i < count; i++) steps.push(flip(steps[i]));
    return steps;
  });
  const failed = paths.find(path => path[0] !== path[count]);
  find('expr').textContent = count === 1 ? 'flip(on)' : 'flip(flip(on))';
  find('status').classList.toggle('failed', !!failed);
  find('status').innerHTML = failed ? (ko ? '반례 발견' : 'Counterexample') : success;
  find('output').textContent = failed
    ? failed.join(' → ') + ' ≠ ' + failed[0]
    : paths.map(path => path.join(' → ')).join('\n');
  choices.forEach(btn => btn.setAttribute('aria-pressed', Number(btn.dataset.count) === count));
  const url = new URL(location.href);
  if (count === 1) url.searchParams.set('flip', '1');
  else url.searchParams.delete('flip');
  history.replaceState(null, '', url);
  locale.search = url.search;
}
choices.forEach(btn => btn.onclick = () => check(Number(btn.dataset.count)));
check(new URL(location.href).searchParams.get('flip') === '1' ? 1 : 2);
document.querySelector('.test').hidden = false;
function syncHash() { locale.hash = location.hash; }
syncHash();
window.addEventListener('hashchange', syncHash);

const page = document.documentElement;
try { page.dataset.theme = localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'); } catch {}
find('theme').hidden = false;
find('theme').onclick = () => {
  page.dataset.theme = getComputedStyle(page).colorScheme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', page.dataset.theme); } catch {}
};

document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.hidden = false;
  const original = btn.innerHTML;
  let timer;
  btn.onclick = async () => {
    const node = find(btn.dataset.copy);
    try {
      await navigator.clipboard.writeText(node.textContent);
      btn.textContent = '✓';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(node);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      btn.textContent = ko ? '선택됨' : 'Selected';
    }
    clearTimeout(timer);
    timer = setTimeout(() => btn.innerHTML = original, 1800);
  };
});
