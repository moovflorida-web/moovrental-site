(function () {
  var d = document, h = d.querySelector('.site-header');
  function onScroll() { if (h) h.classList.toggle('scrolled', window.scrollY > 8); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  var btn = d.querySelector('.menu-btn');
  if (btn && h) {
    btn.addEventListener('click', function () {
      var open = h.classList.toggle('menu-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    d.querySelectorAll('.mobile-menu a').forEach(function (a) {
      a.addEventListener('click', function () { h.classList.remove('menu-open'); btn.setAttribute('aria-expanded', 'false'); });
    });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') { h.classList.remove('menu-open'); btn.setAttribute('aria-expanded', 'false'); } });
  }
  var items = d.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }
  var s = d.getElementById('office-status');
  if (s && window.Intl && Intl.DateTimeFormat) {
    try {
      var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date());
      var wd = p.filter(function (x) { return x.type === 'weekday'; })[0].value;
      var hr = parseInt(p.filter(function (x) { return x.type === 'hour'; })[0].value, 10) % 24;
      var open = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(wd) > -1 && hr >= 8 && hr < 18;
      s.className = 'status' + (open ? ' open' : '');
      s.querySelector('span').textContent = open ? 'Office open now' : 'Office closed right now. On-call support is available 24/7.';
    } catch (e) {}
  }
  var of = d.getElementById('sms-optin-form');
  if (of) {
    var ph = d.getElementById('of-phone'), em = d.getElementById('of-email'), cb = d.getElementById('of-consent');
    function check() {
      var p = ph.value.trim(), e = em.value.trim();
      ph.setCustomValidity(cb.checked && !p ? 'Enter your mobile number to receive text messages.' : (!p && !e ? 'Enter a mobile number or an email.' : ''));
      em.setCustomValidity(!p && !e ? 'Enter a mobile number or an email.' : '');
    }
    [ph, em, cb].forEach(function (el) { el.addEventListener('input', check); el.addEventListener('change', check); });
    check();
  }
})();
