UPDATE: deploy to the SAME existing Workers or Pages project and URL. Do not delete site data or uninstall before exporting your city save. Open the same URL in Chrome while online, reload, and wait for Offline ready · PWA 1.2. Close and reopen the installed app, then test in airplane mode. If launch still fails, export your save from Chrome before removing/reinstalling the home screen app. The service worker now caches the canonical root and normalises redirected responses.

METROPOLIS NEW FRONTIER 1.1 | PWA EDITION 1.2 (LAUNCH FIX + LOCAL AUTOSAVE)

MOBILE INSTALLATION (HTTPS)
1. Create a free Cloudflare account and open https://dash.cloudflare.com/.
2. Open Workers & Pages, create a Pages project using Direct Upload / drag and drop.
3. Upload Metropolis-PWA-1.2-Launch-Fix.zip as supplied, or its extracted contents.
4. Deploy, then open the generated HTTPS pages.dev address in Chrome on Android.
5. Wait for the offline-ready notice. Use Chrome menu > Add to Home screen > Install (labels vary).
6. Launch Metropolis from the home screen. After caching, the app works offline.
On iOS, open the HTTPS address in Safari, then Share > Add to Home Screen.
The hosted URL is public unless you configure access protection.

LOCAL DESKTOP TEST (Windows)
Extract this ZIP to a folder, open CMD in that folder and run:
  python -m http.server 8080 --bind 127.0.0.1
Open http://localhost:8080/ in Chrome or Edge. Keep CMD running for first load.
Plain HTTP over a laptop LAN IP or opening index.html from a file manager is not a secure origin for PWA installation. Use HTTPS for mobile.

SAVES
City progress is automatically stored on the current device in localStorage, after confirmed changes and simulation updates, every 10 seconds if changed, and when the app is hidden or closed where supported. The last saved city is restored at startup. City > Save now forces a local save; Export and Import remain available for portable backups. Save now also requests persistent browser storage where supported.
Keep the same deployed HTTPS address when updating; browser storage is tied to the origin and browser profile. Do not clear site data. Uninstalling, storage eviction or device loss may remove data; export regular backups. Saves are not synced across devices. Progress before this update cannot be recovered automatically; import an existing exported JSON if available. If local storage fails or the stored city is unreadable, the City screen reports the problem and prevents overwriting an unreadable save automatically.

CONTENTS
index.html: original game and assets with local autosave and PWA head tags.
manifest.webmanifest: install metadata.
sw.js: offline cache and scope-specific update handling.
pwa.js: service worker registration and ready notice.
PNG icons: standalone and maskable app icons.
_headers: Cloudflare Pages cache/MIME settings.

RECOVERY: If the original app cannot open, visit /repair.html on the same deployed origin using Chrome while online. This page updates the worker without clearing localStorage. Once it reports success, open the app again.
