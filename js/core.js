/* Zad restaurant demo — core */
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const M=window.M={mode:'c',nav:{c:[],a:[]},flags:{}};
const V={};
const KEY='zad_demo_v1';
let S=null;

/* ---------- money & time ---------- */
const jd=n=>(Math.round((+n||0)*1000)/1000).toFixed(3);
const money=n=>`<b class="mny">${jd(n)}<small> د.أ</small></b>`;
const pad2=n=>String(n).padStart(2,'0');
function hm(t){const d=new Date(t);let h=d.getHours(),m=d.getMinutes();const ap=h<12?'ص':'م';h=h%12||12;return `${h}:${pad2(m)} ${ap}`}
function dayLabel(t){const d=new Date(t),n=new Date();const a=new Date(d.getFullYear(),d.getMonth(),d.getDate()),b=new Date(n.getFullYear(),n.getMonth(),n.getDate());const df=Math.round((b-a)/864e5);if(df===0)return 'اليوم';if(df===1)return 'أمس';return `${d.getDate()}/${d.getMonth()+1}`}
function ago(t){const m=Math.max(0,Math.round((Date.now()-t)/6e4));if(m<1)return 'الآن';if(m<60)return `منذ ${m} د`;const h=Math.floor(m/60);if(h<24)return `منذ ${h} س`;return dayLabel(t)}
function greet(){const h=new Date().getHours();return h<12?'صباح الخير':h<17?'نهارك سعيد':'مساء الخير'}

/* ---------- icons ---------- */
const P={
back:'<path d="M9 5l7 7-7 7"/>',chev:'<path d="M15 5l-7 7 7 7"/>',
home:'<path d="M3.5 10.5L12 3.5l8.5 7V20a1 1 0 01-1 1h-5v-6h-5v6h-5a1 1 0 01-1-1z"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h10"/>',
tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8" r="1.4"/>',
bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 016 0v2"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.4-6 8-6s6.8 2 8 6"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.9-3.4 3.4-5 6.5-5s5.6 1.6 6.5 5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.3c2.6-.3 4.8 1.2 5.5 4.2"/>',
plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
pin:'<path d="M12 21s-7-6.2-7-12a7 7 0 0114 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.6"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
fire:'<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 01-10 0c0-2.4 1.2-3.8 2.4-5 .2 1.8 1 2.8 2 3.2C11 8.5 11.5 5.6 12 3z"/>',
bike:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l3.5-7H14l4 7M9.5 10L8 7H5.5M14 10l1.5-3H18"/>',
star:'<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.9z"/>',
phone:'<path d="M5 4h3.5l1.5 4.5-2.2 1.4a11 11 0 005.3 5.3l1.4-2.2L19 14.5V18a2 2 0 01-2 2A14 14 0 013 6a2 2 0 012-2z"/>',
chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
card:'<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
cash:'<rect x="3" y="6" width="18" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.8"/><path d="M6.5 9.5v.01M17.5 14.5v.01"/>',
bolt:'<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
gift:'<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-1.5-3.5-5.5-4-5.5-1.5S10 9 12 9zM12 9c1.5-3.5 5.5-4 5.5-1.5S14 9 12 9z"/>',
bell:'<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M4.2 6l2.6 1.5M17.2 16.5l2.6 1.5M4.2 18l2.6-1.5M17.2 7.5L19.8 6M2.5 12h3M18.5 12h3"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
print:'<path d="M7 8V3h10v5"/><rect x="3" y="8" width="18" height="9" rx="2"/><path d="M7 14h10v7H7z"/>',
logout:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.5 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z"/>',
repeat:'<path d="M17 3l3 3-3 3M4 11V9a3 3 0 013-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 01-3 3H4"/>',
store:'<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 2 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3M10 20v-5h4v5"/>',
hat:'<path d="M7 14c-2.5 0-3.5-3.5-1-4.5C6 6.5 9 5 11 7c1-2 5-2 6 .5 2.5 0 3.5 4 1 6.5"/><path d="M7 14h11v5H7z"/>',
dots:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 018 0v3"/>',
truck:'<path d="M3 6h11v10H3zM14 9h4l3 3.5V16h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>',
wa:'<path d="M4 20l1.3-3.8A8 8 0 1112 20a8 8 0 01-3.9-1z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-1-.5-1.6-1.1-2-2l.8-1-1-2z"/>'
};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${P[n]||''}</svg>`;

/* ---------- store ---------- */
function load(){try{const j=localStorage.getItem(KEY);return j?JSON.parse(j):null}catch(e){return null}}
let saveT=0;
function save(){S.rev=(S.rev||0)+1;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function resetDemo(){localStorage.removeItem(KEY);location.reload()}
function softRender(){const v=cur();if(v&&V[v.v]&&V[v.v].live&&!$('#sheet-root.open'))render('n')}

/* ---------- order stages ---------- */
const STAGES=[
 {k:'new',t:'وصل طلبك للمطعم',s:'بانتظار تأكيد المطعم',ic:'bell',a:'جديد'},
 {k:'oven',t:'طلبك بالفرن 🔥',s:'الشيف بحضّر طلبك هلّق',ic:'fire',a:'بالفرن'},
 {k:'ready',t:'طلبك جاهز',s:'تغليف وتجهيز للتسليم',ic:'bag',a:'جاهز'},
 {k:'way',t:'المندوب بالطريق',s:'طلبك في الطريق إليك',ic:'bike',a:'بالطريق'},
 {k:'done',t:'تم التسليم',s:'صحتين وعافية!',ic:'heart',a:'مكتمل'}
];

/* ---------- router ---------- */
const cur=()=>{const n=M.nav[M.mode];return n[n.length-1]};
function go(v,p={},opt={}){const n=M.nav[M.mode];if(opt.replace)n.pop();if(opt.root)n.length=0;n.push({v,p});render(opt.root?'f':'f')}
function back(){const n=M.nav[M.mode];if(n.length>1){n.pop();render('b');return true}return false}
function tab(v,p={}){M.nav[M.mode]=[{v,p}];render('t')}
let afterFns=[];
function after(fn){afterFns.push(fn)}
function render(dir='n'){
 const app=$('#app');const c=cur();if(!c)return;
 const keepScroll=dir==='n'?($('.scr',app)||{}).scrollTop||0:0;
 afterFns=[];
 let html='';try{html=V[c.v](c.p||{})}catch(e){console.error(e);html=`<div class="pad">خطأ: ${esc(e.message)}</div>`}
 app.className='m-'+M.mode+' v-'+c.v;
 app.innerHTML=`<div class="view ${dir==='f'?'in-f':dir==='b'?'in-b':dir==='t'?'in-t':''}">${html}</div>`;
 if(dir==='n'){const s=$('.scr',app);if(s)s.scrollTop=keepScroll}
 afterFns.forEach(f=>{try{f()}catch(e){console.error(e)}});
 bindCommon(app);
}
function bindCommon(r){
 $$('[data-go]',r).forEach(b=>b.addEventListener('click',()=>{let p={};try{p=b.dataset.p?JSON.parse(b.dataset.p):{}}catch(e){}go(b.dataset.go,p)}));
 $$('[data-tab]',r).forEach(b=>b.addEventListener('click',()=>tab(b.dataset.tab)));
 $$('[data-back]',r).forEach(b=>b.addEventListener('click',()=>back()));
 $$('.tilt',r).forEach(tiltify);
 $$('[data-count]',r).forEach(countUp);
 $$('.press',r).forEach(b=>{b.addEventListener('pointerdown',()=>b.classList.add('down'));['pointerup','pointerleave','pointercancel'].forEach(e=>b.addEventListener(e,()=>b.classList.remove('down')))});
}
window.__appBack=()=>{if($('#sheet-root.open')){closeSheet();return true}if($('#print.on')){closePrint();return true}return back()};

/* ---------- ui bits ---------- */
function topbar(title,o={}){return `<header class="top ${o.cls||''}">${o.noBack?'<span class="tb-sp"></span>':`<button class="tb-btn" data-back>${ic('back')}</button>`}<h2>${title}</h2>${o.right||'<span class="tb-sp"></span>'}</header>`}
function toast(msg,kind=''){const t=$('#toast');t.className='on '+kind;t.innerHTML=msg;clearTimeout(t._t);t._t=setTimeout(()=>t.className='',2300)}
function notify(title,sub,icn='bell'){const r=$('#phone');const n=document.createElement('div');n.className='notif';n.innerHTML=`<div class="nt-ic">${ic(icn)}</div><div><b>${esc(title)}</b><small>${esc(sub)}</small></div>`;r.appendChild(n);requestAnimationFrame(()=>n.classList.add('on'));n.onclick=()=>{n.remove()};setTimeout(()=>{n.classList.remove('on');setTimeout(()=>n.remove(),500)},4200)}
let shT=0;
function sheet(html,o={}){const r=$('#sheet-root');clearTimeout(shT);r.classList.remove('closing');r.innerHTML=`<div class="sh-bg"></div><div class="sh ${o.cls||''}"><div class="sh-grab"></div>${html}</div>`;r.classList.add('open');$('.sh-bg',r).onclick=closeSheet;bindCommon(r);if(o.after)o.after(r);
 // drag to close
 const sh=$('.sh',r),g=$('.sh-grab',r);let y0=null;g.addEventListener('pointerdown',e=>{y0=e.clientY;sh.style.transition='none';g.setPointerCapture(e.pointerId)});g.addEventListener('pointermove',e=>{if(y0==null)return;const d=Math.max(0,e.clientY-y0);sh.style.transform=`translateY(${d}px)`});g.addEventListener('pointerup',e=>{if(y0==null)return;const d=e.clientY-y0;y0=null;sh.style.transition='';if(d>90)closeSheet();else sh.style.transform=''});
 return r}
function closeSheet(){const r=$('#sheet-root');if(!r.classList.contains('open'))return;r.classList.add('closing');clearTimeout(shT);shT=setTimeout(()=>{r.className='';r.innerHTML=''},280)}
function badge(n){return n?`<i class="bdg">${n}</i>`:''}

/* tilt on pointer */
function tiltify(el){el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(600px) rotateY(${x*-10}deg) rotateX(${y*8}deg) translateZ(0)`});el.addEventListener('pointerleave',()=>{el.style.transform=''})}
/* count up */
function countUp(el){const to=+el.dataset.count,dec=+(el.dataset.dec||0),dur=900,t0=performance.now();const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/dur)),e=1-Math.pow(1-k,3);el.textContent=(to*e).toFixed(dec);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

/* ---------- sound: soft chime (ting) ---------- */
let actx=null;
function ting(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const t=actx.currentTime;[[1318.5,0],[1975.5,.09]].forEach(([f,d])=>{const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.16,t+d+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d+.9);o.connect(g).connect(actx.destination);o.start(t+d);o.stop(t+d+1)})}catch(e){}}

/* ---------- fx: embers, confetti, fly ---------- */
const FX={embers:null,raf:0,parts:[]};
function embers(canvas,opt={}){
 const ctx=canvas.getContext&&canvas.getContext('2d');if(!ctx)return ()=>{};let W,H;const dpr=Math.min(2,window.devicePixelRatio||1);
 const rs=()=>{W=canvas.clientWidth;H=canvas.clientHeight;canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)};rs();
 const N=opt.n||38;const ps=[];const mk=(init)=>({x:Math.random()*W,y:init?Math.random()*H:H+10,r:Math.random()*2.2+.6,vy:-(Math.random()*.7+.35),vx:(Math.random()-.5)*.35,a:Math.random()*.6+.4,t:Math.random()*6.28,h:Math.random()<.7?28:44});
 for(let i=0;i<N;i++)ps.push(mk(true));
 let alive=true;const loop=()=>{if(!alive||!canvas.isConnected)return;ctx.clearRect(0,0,W,H);ps.forEach((p,i)=>{p.t+=.03;p.x+=p.vx+Math.sin(p.t)*.25;p.y+=p.vy;p.a-=.0016;if(p.y<-10||p.a<=0)ps[i]=mk(false);const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);g.addColorStop(0,`hsla(${p.h},100%,65%,${p.a})`);g.addColorStop(1,`hsla(${p.h},100%,50%,0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,p.r*4,0,6.29);ctx.fill()});requestAnimationFrame(loop)};loop();
 return ()=>{alive=false}
}
function confetti(){const c=$('#fx');const ctx=c&&c.getContext&&c.getContext('2d');if(!ctx)return;const ph=$('#phone');const W=c.width=ph.clientWidth,H=c.height=ph.clientHeight;c.classList.add('on');
 const cols=['#D7261E','#F2B526','#FFF3DC','#3E8E41','#8B5A2B'];const ps=[];for(let i=0;i<140;i++)ps.push({x:W/2+(Math.random()-.5)*60,y:H*.42,vx:(Math.random()-.5)*11,vy:-Math.random()*12-4,r:Math.random()*6+3,c:cols[i%5],a:Math.random()*6,s:Math.random()<.4});
 let n=0;const f=()=>{ctx.clearRect(0,0,W,H);ps.forEach(p=>{p.vy+=.32;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=.12;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.fillStyle=p.c;if(p.s){ctx.beginPath();ctx.arc(0,0,p.r*.6,0,6.3);ctx.fill()}else ctx.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);ctx.restore()});if(++n<150)requestAnimationFrame(f);else{ctx.clearRect(0,0,W,H);c.classList.remove('on')}};f()}
function flyTo(fromEl,img){const target=$('#cartfab')||$('.bn-cart')||$('.cbar');if(!fromEl||!target)return;const ph=$('#phone').getBoundingClientRect();const a=fromEl.getBoundingClientRect(),b=target.getBoundingClientRect();if(!document.body.animate){target.classList.add('bump');return}const d=document.createElement('div');d.className='flyer';d.style.backgroundImage=`url(${img})`;d.style.left=(a.left-ph.left+a.width/2-28)+'px';d.style.top=(a.top-ph.top+a.height/2-28)+'px';$('#phone').appendChild(d);
 const dx=(b.left+b.width/2)-(a.left+a.width/2),dy=(b.top+b.height/2)-(a.top+a.height/2);
 d.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${dx*.5}px,${dy*.5-120}px) scale(.8)`,opacity:1,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.2)`,opacity:.6}],{duration:750,easing:'cubic-bezier(.5,0,.6,1)'}).onfinish=()=>{d.remove();target.classList.remove('bump');void target.offsetWidth;target.classList.add('bump')}}

/* ---------- print (kitchen ticket) ---------- */
function openPrint(html){const p=$('#print');p.innerHTML=`<div class="pr-bar"><button class="btn sm ghost" id="prClose">${ic('x')} إغلاق</button><button class="btn sm red" id="prGo">${ic('print')} طباعة</button></div><div class="pr-paper">${html}</div>`;p.classList.add('on');$('#prClose').onclick=closePrint;$('#prGo').onclick=()=>{if(window.AndroidBridge&&AndroidBridge.print)AndroidBridge.print();else window.print()}}
function closePrint(){const p=$('#print');p.classList.remove('on');p.innerHTML=''}

function pingOther(){const d=$('#switch .dot');if(!d)return;if(M.mode==='a'){d.style.left='auto';d.style.right='14px'}else{d.style.right='auto';d.style.left='14px'}d.classList.remove('on');void d.offsetWidth;d.classList.add('on')}
