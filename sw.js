const PREFIX = 'metropolis-new-frontier:' + self.registration.scope + ':';
const CACHE = PREFIX + 'pwa-1.2-launch-fix-1';
const path = name => new URL(name, self.registration.scope).href;
const ROOT = path('./');
const INDEX = path('./index.html');
const SHELL = ['./manifest.webmanifest','./pwa.js','./icon-192.png','./icon-512.png','./icon-maskable.png'].map(path);
// A redirected fetch response cannot safely be returned to a navigation request
// with redirect mode "manual". Store a fresh, non-redirected response instead.
function clean(response) {
  const headers = new Headers(response.headers);
  for (const name of ['content-encoding','content-length','transfer-encoding','location']) headers.delete(name);
  return new Response(response.body, {status:response.status,statusText:response.statusText,headers});
}
async function download(url, kind) {
  const r = await fetch(url,{cache:'reload',credentials:'same-origin',redirect:'follow'});
  if (!r.ok || new URL(r.url).origin !== new URL(ROOT).origin) throw new Error('Failed to cache '+url+' ('+r.status+')');
  if (kind && !(r.headers.get('content-type')||'').toLowerCase().includes(kind)) throw new Error('Unexpected content type for '+url);
  return clean(r);
}
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    try {
      await cache.put(ROOT,await download(ROOT,'text/html'));
      for(const url of SHELL) await cache.put(url,await download(url,url.endsWith('.png')?'image/png':url.endsWith('.js')?'javascript':null));
      await self.skipWaiting();
    } catch(e) {await caches.delete(CACHE);throw e;}
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    await self.clients.claim();
    const names=await caches.keys();
    await Promise.all(names.filter(n=>n.startsWith(PREFIX)&&n!==CACHE).map(n=>caches.delete(n)));
  })());
});
self.addEventListener('message',event=>{
  if(event.data==='METROPOLIS_CACHE_STATUS' && event.ports[0]) event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    const ready=(await Promise.all([ROOT,...SHELL].map(url=>cache.match(url)))).every(Boolean);
    event.ports[0].postMessage({ready,version:'1.2'});
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);url.search='';url.hash='';
  const entry=req.mode==='navigate'&&(url.href===ROOT||url.href===INDEX);
  if(!entry&&!SHELL.includes(url.href))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const key=entry?ROOT:url.href;
    const saved=await cache.match(key);
    if(saved)return saved.redirected?clean(saved):saved;
    try {
      const fresh=await download(key,entry?'text/html':null);
      try {await cache.put(key,fresh.clone());}catch(e){console.warn('Metropolis cache write:',e);}
      return fresh;
    }catch(e){
      if(!entry)return new Response('Resource unavailable',{status:503});
      return new Response('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Metropolis</title><style>body{font:16px system-ui;background:#12293a;color:white;padding:2rem}button{padding:12px}</style><h1>Metropolis</h1><p>Offline files are not yet available. Connect to the internet and retry. Your local city save has not been deleted.</p><button onclick="location.reload()">Retry</button>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
    }
  })());
});
