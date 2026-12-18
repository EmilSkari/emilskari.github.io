// Mobil: hamburgermeny. Bygges fra lenkene i toppmenyen, så de to alltid er like.
(function () {
  var bar = document.getElementById('bar');
  var nav = bar && bar.querySelector('.nav');
  var links = nav && nav.querySelector('.nav-links');
  if (!links) return;

  var root = document.documentElement;
  var services = [].slice.call(links.querySelectorAll('.nav-menu a'));
  var others = [].slice.call(links.children).filter(function (el) {
    return el.tagName === 'A' && !el.classList.contains('nav-cta');
  });
  var cta = links.querySelector('.nav-cta');

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'menu-toggle';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'mnav');
  btn.setAttribute('aria-label', 'Åpne meny');
  btn.innerHTML = '<span></span><span></span>';
  nav.appendChild(btn);

  function copy(a, cls) {
    var c = document.createElement('a');
    c.href = a.getAttribute('href');
    c.textContent = a.textContent.trim();
    if (cls) c.className = cls;
    if (a.getAttribute('aria-current')) c.setAttribute('aria-current', a.getAttribute('aria-current'));
    return c;
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  var panel = el('div', 'mnav');
  panel.id = 'mnav';
  panel.hidden = true;
  var inner = el('nav');
  inner.setAttribute('aria-label', 'Meny');
  inner.appendChild(el('p', 'mnav-h', 'Tjenester'));
  var list = el('div', 'mnav-list');
  services.forEach(function (a) { list.appendChild(copy(a)); });
  inner.appendChild(list);
  var main = el('div', 'mnav-list mnav-main');
  others.forEach(function (a) { main.appendChild(copy(a)); });
  inner.appendChild(main);
  if (cta) inner.appendChild(copy(cta, 'btn btn-solid mnav-cta'));
  var foot = el('p', 'mnav-foot');
  foot.innerHTML = '<a href="tel:+4792099363">+47 920 99 363</a><a href="mailto:rev@foresight-consulting.no">rev@foresight-consulting.no</a>';
  inner.appendChild(foot);
  panel.appendChild(inner);
  bar.parentNode.insertBefore(panel, bar.nextSibling);

  function set(open) {
    panel.hidden = !open;
    root.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Lukk meny' : 'Åpne meny');
  }
  btn.addEventListener('click', function () { set(panel.hidden); });
  // en lenke til samme side (for eksempel #tjenester) skal også lukke menyen
  panel.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) { set(false); btn.focus(); }
  });
  var wide = window.matchMedia('(min-width: 761px)');
  var onWide = function () { if (wide.matches) set(false); };
  if (wide.addEventListener) wide.addEventListener('change', onWide); else wide.addListener(onWide);
})();
