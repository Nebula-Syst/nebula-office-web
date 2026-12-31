const group = document.querySelector('#sistemas');
const buttons = [...group.querySelectorAll('button')];
const sections = buttons.map((b) => document.getElementById(b.dataset.os));

function detect() {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return 'android';
  if (/mac/i.test(ua)) return 'macos';
  if (/linux|x11/i.test(ua)) return 'linux';
  return 'windows';
}

function show(os) {
  for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.os === os));
  for (const s of sections) s.hidden = s.id !== os;
}

const fromHash = () => buttons.find((b) => `#${b.dataset.os}` === location.hash)?.dataset.os;
group.hidden = false;
document.body.classList.add('con-selector');
for (const b of buttons) b.addEventListener('click', () => { show(b.dataset.os); history.replaceState(null, '', `#${b.dataset.os}`); });
addEventListener('hashchange', () => fromHash() && show(fromHash()));
show(fromHash() ?? detect());
