/* Altiora site-wide (registered site script "AltioraNav"): on phones and tablets the menu bar slides away while
   scrolling down and returns on scroll up. Alto's button stays in the bottom-right corner (a little smaller on phones)
   and tucks away below the screen edge at the same moment as the bar, so it never sits over text while you read.
   Desktop is unchanged. No data is collected or sent. */
(function () {
  var bar = document.querySelector('.navbar-4') || document.querySelector('.ac-header');
  if (!bar || !/sticky|fixed/.test(getComputedStyle(bar).position)) return;
  var mq = matchMedia('(max-width:991px),(max-height:560px)'), root = document.documentElement, lastY = scrollY, hidden = false, queued = false, styled = null;
  var CSS = ':host([data-m]) .lb{transition:transform .32s ease}:host([data-m]) .lbtn{width:50px;height:50px}:host([data-m]) .lbtn img{width:32px;height:32px}:host([data-m]) .tag{display:none}'
    + ':host([data-tuck]) .lb{transform:translateY(calc(100% + 40px))}@media (prefers-reduced-motion:reduce){:host([data-m]) .lb{transition:none}}';
  function alto() {
    var host = document.getElementById('alto-assistant'); if (!host) return;
    if (host.shadowRoot && styled !== host) { var st = document.createElement('style'); st.textContent = CSS; host.shadowRoot.appendChild(st); styled = host; }
    host.toggleAttribute('data-m', mq.matches); host.toggleAttribute('data-tuck', mq.matches && hidden);
  }
  function vis() { root.style.setProperty('--navvis', hidden ? '0px' : bar.offsetHeight + 'px'); alto(); }
  function set(h) { if (h === hidden) return; hidden = h; root.classList.toggle('alt-nav-up', h); vis(); }
  function menuOpen() { return !!bar.querySelector('.w--open') || bar.classList.contains('ac-open') || bar.contains(document.activeElement); }
  function check() {
    queued = false; var y = scrollY;
    if (!mq.matches || menuOpen() || y < bar.offsetHeight) { set(false); lastY = y; return; }
    if (y > lastY + 8) { set(true); lastY = y; } else if (y < lastY - 8) { set(false); lastY = y; }
  }
  addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(check); } }, { passive: true });
  addEventListener('resize', function () { vis(); check(); });
  addEventListener('load', vis); setTimeout(vis, 1500);
  bar.addEventListener('focusin', function () { set(false); });
  bar.addEventListener('click', function () { set(false); });
  addEventListener('focusin', function (e) { if (e.target && e.target.id === 'alto-assistant') set(false); });
  vis();
})();
