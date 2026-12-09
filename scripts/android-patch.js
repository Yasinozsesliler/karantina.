// Capacitor'ın ürettiği android/ projesine sürüm numarası ve imzalama ayarını ekler.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const f = path.join(root, 'android', 'app', 'build.gradle');
let g = fs.readFileSync(f, 'utf8');
const code = parseInt(process.env.VERSION_CODE || '1', 10);
g = g.replace(/versionCode \d+/, 'versionCode ' + code).replace(/versionName "[^"]*"/, 'versionName "' + pkg.version + '"');
if (process.env.KEYSTORE_FILE && !g.includes('signingConfigs {')) {
  g = g.replace(/(\n\s*)buildTypes \{/, `$1signingConfigs {
        release {
            storeFile file(System.getenv("KEYSTORE_FILE"))
            storePassword System.getenv("KEYSTORE_PASSWORD")
            keyAlias System.getenv("KEY_ALIAS")
            keyPassword System.getenv("KEY_PASSWORD")
        }
    }$1buildTypes {`);
  g = g.replace(/release \{\n(\s*)minifyEnabled false/, 'release {\n$1signingConfig signingConfigs.release\n$1minifyEnabled false');
}
fs.writeFileSync(f, g);
// Google Play otomatik koruma için minSdk en az 24 olmalı (Capacitor 7 varsayılanı 23)
const vf = path.join(root, 'android', 'variables.gradle');
if (fs.existsSync(vf)) {
  let v = fs.readFileSync(vf, 'utf8');
  v = v.replace(/minSdkVersion\s*=\s*\d+/, 'minSdkVersion = 24');
  fs.writeFileSync(vf, v);
}
g = fs.readFileSync(f, 'utf8');
if (/minSdkVersion\s+\d+/.test(g)) { g = g.replace(/minSdkVersion\s+\d+/, 'minSdkVersion 24'); fs.writeFileSync(f, g); }
// ekran hep açık kalsın, ses kontrolü medya sesine bağlansın
const mf = path.join(root, 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
let m = fs.readFileSync(mf, 'utf8');
if (!m.includes('android.permission.WAKE_LOCK')) m = m.replace('<application', '<uses-permission android:name="android.permission.WAKE_LOCK" />\n    <application');
fs.writeFileSync(mf, m);
console.log('android yamandı: versionCode', code, 'versionName', pkg.version, process.env.KEYSTORE_FILE ? '(imzalı)' : '(imzasız)');
console.log('minSdk:', (fs.existsSync(vf) ? fs.readFileSync(vf, 'utf8').match(/minSdkVersion\s*=\s*\d+/) : null));
