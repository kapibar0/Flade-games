// Inside the Android app (Capacitor) or an installed PWA the app is already fullscreen,
// so the fullscreen buttons are hidden and fullscreen requests are skipped.
(function () {
  var native = false;
  var standalone = false;
  try { native = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); } catch (e) {}
  try {
    standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  } catch (e) {}
  if (/Electron/.test(navigator.userAgent)) native = true;
  if (!native && !standalone) return;
  window.FLADE_IN_APP = true;
  document.documentElement.classList.add('in-app');
  var st = document.createElement('style');
  st.textContent = '.in-app #fsBtn, .in-app #fullscreenBtn, .in-app .fs-btn { display: none !important; }';
  (document.head || document.documentElement).appendChild(st);
})();
