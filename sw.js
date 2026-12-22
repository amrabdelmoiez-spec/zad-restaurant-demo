const C='zad-v3';
const A=['./','index.html','app.css?v=3','js/core.js?v=3','js/data.js?v=3','js/cust.js?v=3','js/admin.js?v=3','js/boot.js?v=3','manifest.json',"img/baker.jpg","img/breakfast.jpg","img/cheese_pastry.jpg","img/cheese_zaatar.jpg","img/falafel.jpg","img/falafel_bags.jpg","img/foul.jpg","img/hummus.jpg","img/icon.png","img/icon192.png","img/lahm.jpg","img/lemonade.jpg","img/logo.png","img/logo.svg","img/mark.png","img/meat_pastry.jpg","img/msabaha.jpg","img/oven.jpg","img/spinach.jpg","img/touch.png","img/zaatar_mini.jpg","img/zaatar_tea.jpg"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
