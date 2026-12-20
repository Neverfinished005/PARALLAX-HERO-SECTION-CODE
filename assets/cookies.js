/* cookie notice: shown once; "No thanks" switches visit counting off. The choice can be changed on cookies.html */
(() => {
  const KEY = 'akCookies';
  const read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const save = v => { try { localStorage.setItem(KEY, v); } catch (e) {} };
  const countingOff = () => read() === 'no';

  /* Vercel Web Analytics: every count passes through here first, so a "no" stops it at once */
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  window.va('beforeSend', ev => (countingOff() ? null : ev));
  if (!countingOff()) {
    const s = document.createElement('script'); s.defer = true; s.src = '/_vercel/insights/script.js'; document.head.appendChild(s);
  }

  const here = document.getElementById('ckhere');
  const state = () => { if (here) here.textContent = countingOff() ? 'Visit counting is off in this browser.' : 'Visit counting is on in this browser.'; };
  const choose = v => { save(v); state(); const n = document.getElementById('cknote'); if (n) n.remove(); };
  document.querySelectorAll('[data-ck]').forEach(b => b.addEventListener('click', () => choose(b.dataset.ck)));
  state();
  if (read() || here) return; /* cookies.html already shows the choice */

  const n = document.createElement('section');
  n.id = 'cknote'; n.className = 'cknote'; n.setAttribute('aria-label', 'Cookie notice');
  n.innerHTML = '<p>This site sets no cookies. We only count visits. <a href="/cookies.html">Read more</a></p>' +
    '<div><button type="button" data-v="no">No thanks</button><button type="button" data-v="yes">OK</button></div>';
  n.querySelectorAll('button').forEach(b => b.addEventListener('click', () => choose(b.dataset.v)));
  document.body.appendChild(n);
})();
