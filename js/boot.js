/* Zad restaurant demo — boot */
var seenC={},seenA={};
function snap(f){const m={};S.orders.filter(f).forEach(o=>m[o.id]=o.status+(o.cancelled?'x':''));return m}
function switchMode(m){if(M.mode===m)return;
 if(M.mode==='c')seenC=snap(o=>o.mine);else seenA=snap(()=>true);
 closeSheet();closePrint();M.mode=m;$$('#switch button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));updSwitch();$('#switch .dot').classList.remove('on');
 const c=cur();if(m==='a'&&M.flags.aLogged&&c.v==='aLogin')M.nav.a=[{v:'aHome',p:{}}];
 render('t');
 setTimeout(()=>{if(m==='c'){const ch=S.orders.filter(o=>o.mine&&seenC[o.id]!==undefined&&seenC[o.id]!==o.status+(o.cancelled?'x':''));if(ch.length){ting();const o=ch[0];notify(o.cancelled?'تم إلغاء طلبك من المطعم':STAGES[o.status].t,`طلب ${o.id} · ${o.cancelled?'تواصل معنا لأي استفسار':STAGES[o.status].s}`,o.cancelled?'x':STAGES[o.status].ic)}}
  else{const nw=S.orders.filter(o=>seenA[o.id]===undefined&&!o.cancelled);if(nw.length){ting();notify('طلب جديد وصل! 🔔',`${nw[0].id} · ${nw[0].cust.n} · ${jd(nw[0].total)} د.أ`,'bell')}}},450)}
function updSwitch(){const on=$('#switch button.on'),pill=$('#switch .pill');if(!on||!pill)return;pill.style.width=on.offsetWidth+'px';pill.style.left=on.offsetLeft+'px'}
window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){S=JSON.parse(e.newValue);softRender()}});
(function(){
 S=load();if(!S||S.v!==1){seed();S.seededAt=Date.now();save()}
 // keep demo orders fresh: shift sample orders so the dashboard always looks live
 else{const nw=Math.max(...S.orders.filter(o=>!o.mine).map(o=>o.at));const d=Date.now()-2*6e4-nw;if(d>10*6e4){S.orders.forEach(o=>{if(o.mine)return;o.at+=d;(o.hist||[]).forEach(h=>h.at+=d)});save()}}
 const ph=$('#phone');
 ph.insertAdjacentHTML('afterbegin',`<div id="switch"><span class="pill"></span><button data-m="c" class="on">📱 تطبيق الزبون</button><button data-m="a">👨‍🍳 لوحة المطعم</button><span class="dot"></span></div>`);
 ph.insertAdjacentHTML('beforeend',`<canvas id="fx"></canvas><div id="print"></div>`);
 $$('#switch button').forEach(b=>b.onclick=()=>switchMode(b.dataset.m));
 M.nav.c=[{v:'splash',p:{}}];M.nav.a=[{v:'aLogin',p:{}}];
 const q=new URLSearchParams(location.search);if(q.get('app')==='admin'){M.mode='a';$$('#switch button').forEach(b=>b.classList.toggle('on',b.dataset.m==='a'))}
 seenC=snap(o=>o.mine);seenA=snap(()=>true);
 render('f');setTimeout(updSwitch,60);setTimeout(updSwitch,600);window.addEventListener('resize',updSwitch);
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
