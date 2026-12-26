const CACHE = 'bible-app-bdbb9955a42b';
const PRECACHE = ["assets/AssetManifest.bin","assets/AssetManifest.bin.json","assets/assets/images/bible-search-not-found.webp","assets/assets/images/bible-search.webp","assets/assets/images/logo.png","assets/assets/images/logo-squared.svg","assets/assets/images/logo.svg","assets/assets/images/paper_grain.png","assets/assets/images/toutestaccompli.png","assets/FontManifest.json","assets/fonts/fallback/Roboto-Regular.ttf","assets/fonts/MaterialIcons-Regular.otf","assets/NOTICES","assets/packages/material_ui/shaders/ink_sparkle.frag","assets/shaders/ink_sparkle.frag","assets/shaders/stretch_effect.frag","canvaskit/canvaskit.js","canvaskit/canvaskit.wasm","canvaskit/chromium/canvaskit.js","canvaskit/chromium/canvaskit.wasm","favicon.png","flutter_bootstrap.js","flutter.js","fonts/Alice/Alice-Regular.ttf","fonts/Cardo/Cardo-Bold.ttf","fonts/Cardo/Cardo-Italic.ttf","fonts/Cardo/Cardo-Regular.ttf","fonts/CaveatBrush/CaveatBrush-Regular.ttf","fonts/Caveat/Caveat-VariableFont_wght.ttf","fonts/CrimsonPro/CrimsonPro-Italic-VariableFont_wght.ttf","fonts/CrimsonPro/CrimsonPro-VariableFont_wght.ttf","fonts/Delius/Delius-Regular.ttf","fonts/DMSans/DMSans-Italic-VariableFont_opsz,wght.ttf","fonts/DMSans/DMSans-VariableFont_opsz,wght.ttf","fonts/DynaPuff/DynaPuff-VariableFont_wdth,wght.ttf","fonts/EBGaramond/EBGaramond-Italic-VariableFont_wght.ttf","fonts/EBGaramond/EBGaramond-VariableFont_wght.ttf","fonts/Englebert/Englebert-Regular.ttf","fonts/FuzzyBubbles/FuzzyBubbles-Bold.ttf","fonts/FuzzyBubbles/FuzzyBubbles-Regular.ttf","fonts/GentiumPlus/GentiumPlus-BoldItalic.ttf","fonts/GentiumPlus/GentiumPlus-Bold.ttf","fonts/GentiumPlus/GentiumPlus-Italic.ttf","fonts/GentiumPlus/GentiumPlus-Regular.ttf","fonts/Inter/Inter-Italic-VariableFont_opsz,wght.ttf","fonts/Inter/Inter-VariableFont_opsz,wght.ttf","fonts/LibreBaskerville/LibreBaskerville-Italic-VariableFont_wght.ttf","fonts/LibreBaskerville/LibreBaskerville-VariableFont_wght.ttf","fonts/Lora/Lora-Italic-VariableFont_wght.ttf","fonts/Lora/Lora-VariableFont_wght.ttf","fonts/manifest.json","fonts/Merriweather/Merriweather-Italic-VariableFont_opsz,wdth,wght.ttf","fonts/Merriweather/Merriweather-VariableFont_opsz,wdth,wght.ttf","fonts/Montserrat/Montserrat-Italic-VariableFont_wght.ttf","fonts/Montserrat/Montserrat-VariableFont_wght.ttf","fonts/Nunito/Nunito-Italic-VariableFont_wght.ttf","fonts/Nunito/Nunito-VariableFont_wght.ttf","fonts/OpenSans/OpenSans-Italic-VariableFont_wdth,wght.ttf","fonts/OpenSans/OpenSans-VariableFont_wdth,wght.ttf","fonts/PlayfairDisplay/PlayfairDisplay-Italic-VariableFont_wght.ttf","fonts/PlayfairDisplay/PlayfairDisplay-VariableFont_wght.ttf","fonts/PTSerif/PTSerif-BoldItalic.ttf","fonts/PTSerif/PTSerif-Bold.ttf","fonts/PTSerif/PTSerif-Italic.ttf","fonts/PTSerif/PTSerif-Regular.ttf","fonts/Quattrocento/Quattrocento-Bold.ttf","fonts/Quattrocento/Quattrocento-Regular.ttf","fonts/Roboto/Roboto-Italic-VariableFont_wdth,wght.ttf","fonts/Roboto/Roboto-VariableFont_wdth,wght.ttf","fonts/SourceSerif4/SourceSerif4-Italic-VariableFont_opsz,wght.ttf","fonts/SourceSerif4/SourceSerif4-VariableFont_opsz,wght.ttf","fonts/SourGummy/SourGummy-Italic-VariableFont_wdth,wght.ttf","fonts/SourGummy/SourGummy-VariableFont_wdth,wght.ttf","icons/Icon-192.png","icons/Icon-512.png","icons/Icon-maskable-192.png","icons/Icon-maskable-512.png","main.dart.js","main.dart.js_1.part.js","manifest.json","pkg/package.json","pkg/rust_lib_bible_bg.wasm","pkg/rust_lib_bible.js"];
const OCR_CACHE = 'bible-ocr-37f90d12e8da';
const OCR_PRECACHE = ["ocr/worker.js","ocr/ort-wasm-simd-threaded.mjs","ocr/ort-wasm-simd-threaded.wasm","ocr/models/PP-OCRv6_small_det_onnx_infer.tar","ocr/models/PP-OCRv6_small_rec_onnx_infer.tar"];
const SHELL =
  /^(|index\.html|main\.dart\.js(_\d+\.part\.js)?|flutter[^/]*\.js|manifest\.json|favicon\.png|(canvaskit|pkg|fonts|assets|icons)\/.+)$/;
const scope = new URL(self.registration.scope);

const inScope = (path) => new URL(path, scope).href;
const ocrUrls = new Set(OCR_PRECACHE.map(inScope));

const download = (cache, urls) => cache.addAll(urls.map((url) => new Request(url, { cache: 'reload' })));

async function installOcr() {
  const cache = await caches.open(OCR_CACHE);
  for (const url of ocrUrls) if (!(await cache.match(url))) await download(cache, [url]);
}

self.addEventListener('install', (event) => {
  const shell = [scope.href, ...PRECACHE.map(inScope)];
  event.waitUntil(Promise.all([caches.open(CACHE).then((cache) => download(cache, shell)), installOcr()]));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const old = keys.filter((k) => k.startsWith('bible-app-') && k !== CACHE);
      const ocr = keys.filter((k) => k.startsWith('bible-ocr-') && k !== OCR_CACHE);
      await Promise.all([...old, ...ocr].map((k) => caches.delete(k)));
      if (old.length === 0) await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin) return;
  if (!url.pathname.startsWith(scope.pathname)) return;
  const ocr = ocrUrls.has(url.href);
  if (!ocr && !SHELL.test(url.pathname.slice(scope.pathname.length))) return;
  const key = request.mode === 'navigate' ? scope.href : request;
  event.respondWith(
    caches.open(ocr ? OCR_CACHE : CACHE).then(async (cache) => {
      const hit = await cache.match(key);
      if (hit) return hit;
      const response = await fetch(request);
      if (response.ok) await cache.put(key, response.clone());
      return response;
    }),
  );
});
