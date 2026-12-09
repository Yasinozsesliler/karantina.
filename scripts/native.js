// Android/iOS uygulama köprüsü: geri tuşu, durum çubuğu, arka plana geçince duraklatma.
// Satın alma (window.KarantinaShop) ve reklam (window.KarantinaAds) eklentileri ikinci adımda bağlanacak.
(function () {
  function ready(fn) { if (window.Capacitor) fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function () {
    var C = window.Capacitor; if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
    var P = C.Plugins || {};
    try { P.StatusBar && P.StatusBar.hide(); } catch (e) {}
    try {
      P.App && P.App.addListener('backButton', function () {
        var handled = typeof window.karBack === 'function' ? window.karBack() : false;
        if (!handled) P.App.minimizeApp ? P.App.minimizeApp() : P.App.exitApp();
      });
    } catch (e) {}
  });
})();
