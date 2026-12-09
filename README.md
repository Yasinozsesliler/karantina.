# Karantina: Son Bölge — Android (Google Play)

Oyun `game/index.html` içinde. Uygulama Capacitor 7 ile paketlenir; three.js ve yazı tipleri uygulamanın içine gömülür, internet olmadan çalışır.

## Nasıl derlenir
Her `main` dalına gönderimde GitHub Actions otomatik derler (Actions sekmesi → "Android derlemesi").
Çıktılar, çalışmanın sayfasının altındaki **Artifacts** bölümünde:
- `karantina-test-apk` — telefona doğrudan kurulan test APK'sı (imzasız/debug).
- `karantina-google-play-aab` — Play Console'a yüklenecek imzalı paket (secrets ekliyse).

## Bir kerelik kurulum: imza anahtarı
Repo → Settings → Secrets and variables → Actions → **New repository secret** ile dört değer ekle:
`ANDROID_KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`.
Anahtar dosyasını ve şifreyi güvenli bir yerde sakla. Play App Signing açık olduğu için bu bir *yükleme anahtarı*dır; kaybolursa Play Console'dan sıfırlatılabilir.

## Oyunu güncellemek
`game/index.html` dosyasını yeni sürümle değiştir, `package.json` içindeki `version` değerini artır (ör. 1.0.1) ve gönder. `versionCode` her derlemede otomatik artar.

## Uygulama kimliği
`com.yasinozsesliler.karantina` — Play'de yayınlandıktan sonra değiştirilemez.

## Sonraki adım
Uygulama içi satın alma (Google Play Billing) ve ödüllü reklam (AdMob) eklentileri ikinci adımda bağlanacak. Oyun bunları `window.KarantinaShop` ve `window.KarantinaAds` üzerinden bekliyor.
