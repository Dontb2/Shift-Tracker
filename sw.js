/* Shift Tracker service worker. Palitan ang VERSION sa bawat bagong release para mag-update ang mga phone. */
var VERSION='2026-12-20.7',V='shift-tracker-'+VERSION,SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(SHELL.map(function(u){return fetch(u,{cache:'reload'}).then(function(r){if(!r.ok)throw 0;return c.put(u,r)}).catch(function(){if(u==='index.html'||u==='./')throw 0})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
function clean(m){if(!m||!m.redirected)return m;return m.blob().then(function(b){return new Response(b,{status:m.status,statusText:m.statusText,headers:m.headers})})}
function fromCache(r){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||(r.mode==='navigate'?caches.match('index.html').then(function(x){return x||caches.match('./')}):undefined)}).then(clean)}
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(new Promise(function(ok){var done=false,t=setTimeout(function(){fromCache(r).then(function(m){if(m&&!done){done=true;ok(m)}})},4000);
    fetch(r,{cache:'no-cache'}).then(function(res){clearTimeout(t);if(res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}if(!done){done=true;ok(res)}})
    .catch(function(){clearTimeout(t);fromCache(r).then(function(m){if(!done){done=true;ok(m||Response.error())}})})}))});
