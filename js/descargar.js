const group = document.querySelector('#sistemas');
const buttons = [...group.querySelectorAll('button')];
const sections = [...document.querySelectorAll('.sistema')];

function detect() {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return 'android';
  if (/iphone|ipad/i.test(ua)) return 'ios';
  if (/mac/i.test(ua)) return 'macos';
  if (/linux|x11/i.test(ua)) return 'linux';
  return 'windows';
}

const has = (os) => buttons.some((b) => b.dataset.os === os);
function show(os) {
  for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.os === os));
  for (const s of sections) s.hidden = s.id !== os;
}

group.hidden = false;
document.body.classList.add('con-selector');
for (const b of buttons) b.addEventListener('click', () => { show(b.dataset.os); history.replaceState(null, '', `#${b.dataset.os}`); });
const fromHash = () => has(location.hash.slice(1)) && location.hash.slice(1);
addEventListener('hashchange', () => fromHash() && show(fromHash()));

const mine = detect();
document.querySelector('#aviso').hidden = has(mine) || Boolean(fromHash());
show(fromHash() || (has(mine) ? mine : buttons[0].dataset.os));
