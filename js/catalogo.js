const plain = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
const form = document.querySelector('#filtro');
const input = document.querySelector('#buscar');
const buttons = [...form.querySelectorAll('button')];
const items = [...document.querySelectorAll('.fichas > li')].map((el) => ({ el, text: plain(el.dataset.texto) }));

// La búsqueda va en la dirección para poder compartirla y volver a ella.
const params = new URLSearchParams(location.search);
let area = buttons.some((b) => b.textContent === params.get('area')) ? params.get('area') : 'Todas';
input.value = params.get('q') ?? '';

function apply() {
  const words = plain(input.value).split(/\s+/);
  let count = 0;
  for (const { el, text } of items) {
    const inArea = area === 'Todas' || (area === 'Disponibles' ? 'lista' in el.dataset : el.dataset.area === area);
    el.hidden = !(inArea && words.every((w) => text.includes(w)));
    if (!el.hidden) count++;
  }
  for (const b of buttons) b.setAttribute('aria-pressed', String(b.textContent === area));
  document.querySelector('#cuenta').textContent = count === 1 ? '1 app' : `${count} apps`;
  document.querySelector('#nada').hidden = count > 0;
  const query = new URLSearchParams();
  if (input.value.trim()) query.set('q', input.value.trim());
  if (area !== 'Todas') query.set('area', area);
  history.replaceState(null, '', query.size ? `?${query}` : location.pathname);
}

form.hidden = false;
form.addEventListener('submit', (e) => e.preventDefault());
input.addEventListener('input', apply);
for (const b of buttons) b.addEventListener('click', () => { area = b.textContent; apply(); });
apply();
