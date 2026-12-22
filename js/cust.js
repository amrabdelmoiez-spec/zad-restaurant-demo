/* Zad restaurant demo — customer app */
'use strict';
const mItem=id=>S.menu.find(m=>m.id===id);
const catOf=id=>S.cats.find(c=>c.id===id);
const cartCount=()=>S.cart.reduce((s,c)=>s+c.q,0);
const pcs=n=>n===1?'قطعة':n===2?'قطعتين':n<=10?n+' قطع':n+' قطعة';
const lineUnit=c=>{const m=mItem(c.id);return (m?m.p:0)+(c.opts||[]).reduce((s,o)=>s+o.p,0)};
const cartSub=()=>S.cart.reduce((s,c)=>s+lineUnit(c)*c.q,0);
const myOrders=()=>S.orders.filter(o=>o.mine);
const activeOrder=()=>myOrders().find(o=>o.status<4&&!o.cancelled);
const areaFee=n=>{const a=S.areas.find(x=>x.n===n);return a?a.fee:1};

function cnav(active){
 const t=[['home','الرئيسية','home'],['menu','القائمة','menu'],['offers','العروض','tag'],['orders','طلباتي','bag'],['profile','حسابي','user']];
 const act=activeOrder();
 return `<nav class="bnav">${t.map(([v,l,i])=>`<button class="${active===v?'on':''}" data-tab="${v}">${ic(i)}<span>${l}</span>${v==='orders'&&act?'<i class="live-dot"></i>':''}</button>`).join('')}</nav>`;
}
function cartBar(){const n=cartCount();if(!n)return '';return `<button class="cbar press" id="cartfab" data-go="cart"><span class="cb-n">${n}</span><span class="cb-t">عرض السلة</span><span class="cb-p">${money(cartSub())}</span></button>`}
function ribbon(t,cls=''){return `<span class="ribbon ${cls}"><span>${t}</span></span>`}
function tagChip(t){const c={'الأكثر طلباً':'t-red','حار من الفرن':'t-fire','جديد':'t-green','نباتي':'t-green','عرض':'t-gold','مميز':'t-gold','اقتصادي':'t-wood','للعزايم':'t-wood'}[t]||'t-wood';return `<i class="tg ${c}">${t==='حار من الفرن'?'🔥 ':''}${t}</i>`}
function foodCard(m,o={}){const fav=S.user.favs.includes(m.id);return `<div class="fcard tilt ${m.av?'':'na'} ${o.cls||''}" data-item="${m.id}">
 <div class="fc-img"><img src="${IMG(m.img)}" alt="" loading="lazy">${m.tags[0]?tagChip(m.tags[0]):''}<span class="steam"><i></i><i></i><i></i></span><button class="fav ${fav?'on':''}" data-fav="${m.id}">${ic('heart')}</button></div>
 <div class="fc-b"><b>${esc(m.n)}</b><small>${esc(m.d)}</small><div class="fc-f">${money(m.p)}${m.av?`<button class="add press" data-add="${m.id}">${ic('plus')}</button>`:'<em>نفدت الكمية</em>'}</div></div></div>`}
function rowItem(m){return `<div class="ritem ${m.av?'':'na'}" data-item="${m.id}"><div class="ri-b"><b>${esc(m.n)}</b><small>${esc(m.d)}</small><div class="ri-f">${money(m.p)}${m.tags.map(tagChip).join('')}</div></div><div class="ri-img"><img src="${IMG(m.img)}" alt="" loading="lazy">${m.av?`<button class="add press" data-add="${m.id}">${ic('plus')}</button>`:'<em>نفدت</em>'}</div></div>`}
function bindFood(r){
 $$('[data-item]',r).forEach(el=>el.addEventListener('click',e=>{if(e.target.closest('[data-add],[data-fav]'))return;openItem(el.dataset.item)}));
 $$('[data-add]',r).forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const m=mItem(b.dataset.add);const req=(m.opts||[]).filter(g=>g.req);if(req.length){openItem(m.id);return}addToCart(m.id,[],1,'',b)}));
 $$('[data-fav]',r).forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const id=b.dataset.fav;const f=S.user.favs;const i=f.indexOf(id);if(i>=0)f.splice(i,1);else f.push(id);save();b.classList.toggle('on');b.classList.add('pop');setTimeout(()=>b.classList.remove('pop'),400)}));
}
function addToCart(id,opts,q,note,fromEl){const key=id+'|'+opts.map(o=>o.n).join(',')+'|'+note;const ex=S.cart.find(c=>c.key===key);if(ex)ex.q+=q;else S.cart.push({key,id,opts,q,note});save();const m=mItem(id);flyTo(fromEl,IMG(m.img));setTimeout(()=>{const v=cur().v;if(['home','menu','fav'].includes(v))render('n')},760);toast(`${ic('check')} انضافت «${esc(m.n)}» للسلة`)}

/* ---------- item sheet ---------- */
function openItem(id){const m=mItem(id);if(!m)return;const sel={};(m.opts||[]).forEach((g,gi)=>{sel[gi]=g.req?[0]:[]});let q=1;
 const price=()=>(m.p+(m.opts||[]).reduce((s,g,gi)=>s+sel[gi].reduce((a,ii)=>a+g.items[ii].p,0),0))*q;
 const html=`<div class="it-hero"><img src="${IMG(m.img)}" alt=""><span class="steam big"><i></i><i></i><i></i><i></i></span><div class="it-sh"></div>${m.tags.map(tagChip).join('')}</div>
 <div class="it-b"><h3>${esc(m.n)}</h3><p>${esc(m.d)}</p><div class="it-meta"><span>${ic('clock')} ${12+(m.id.charCodeAt(1)%3)*4} دقيقة</span><span>${ic('fire')} ${m.cal} سعرة</span><span>${ic('star')} 4.${7+(m.id.charCodeAt(1)%3)}</span></div>
 ${(m.opts||[]).map((g,gi)=>`<div class="og"><div class="og-h"><b>${g.g}</b><small>${g.req?'إجباري · اختار واحد':g.multi?'اختياري':'اختار واحد'}</small></div>${g.items.map((it,ii)=>`<label class="opt"><input type="${g.multi?'checkbox':'radio'}" name="g${gi}" data-g="${gi}" data-i="${ii}" ${g.req&&ii===0?'checked':''}><span class="o-box"></span><span class="o-n">${it.n}</span><span class="o-p">${it.p?'+ '+jd(it.p):'مجاناً'}</span></label>`).join('')}</div>`).join('')}
 <div class="og"><div class="og-h"><b>ملاحظات للمطبخ</b><small>اختياري</small></div><textarea id="itNote" rows="2" placeholder="مثلاً: بدون بصل، زيادة زعتر..."></textarea></div></div>
 <div class="it-foot"><div class="qty"><button id="qP">${ic('plus')}</button><b id="qN">1</b><button id="qM">${ic('minus')}</button></div><button class="btn red big press" id="itAdd" ${m.av?'':'disabled'}>${m.av?`أضف للسلة · <span id="itP">${jd(price())}</span> د.أ`:'غير متوفر حالياً'}</button></div>`;
 sheet(html,{cls:'sh-item',after:r=>{
  const upd=()=>{$('#qN',r).textContent=q;const p=$('#itP',r);if(p)p.textContent=jd(price())};
  $$('input[data-g]',r).forEach(inp=>inp.addEventListener('change',()=>{const gi=+inp.dataset.g,ii=+inp.dataset.i,g=m.opts[gi];if(g.multi){const a=sel[gi];const k=a.indexOf(ii);if(inp.checked&&k<0)a.push(ii);if(!inp.checked&&k>=0)a.splice(k,1)}else sel[gi]=[ii];upd()}));
  $('#qP',r).onclick=()=>{q=Math.min(30,q+1);upd()};$('#qM',r).onclick=()=>{q=Math.max(1,q-1);upd()};
  $('#itAdd',r).onclick=e=>{const opts=[];(m.opts||[]).forEach((g,gi)=>sel[gi].forEach(ii=>opts.push({g:g.g,n:g.items[ii].n,p:g.items[ii].p})));const src=$('.it-hero img',r);addToCart(m.id,opts,q,$('#itNote',r).value.trim(),src);closeSheet()};
 }})}

/* ---------- splash ---------- */
V.splash=()=>{after(()=>{const c=$('#spFx');if(c)embers(c,{n:46});setTimeout(()=>{if(cur().v==='splash')tab('home')},5200)});
 return `<div class="splash"><div class="sp-bg"><img src="img/oven.jpg" alt=""></div><canvas id="spFx" class="embers"></canvas><div class="sp-glow"></div>
 <div class="sp-c"><img class="sp-logo" src="img/logo.png" alt="مطعم زاد">${ribbon(esc(S.settings.slogan),'big')}<p class="sp-sub">مذاق شهي .. وجودة عالية</p></div>
 <button class="btn cream big press sp-go" data-tab="home">يلا نطلب ${ic('chev')}</button><small class="sp-foot">نسخة تجريبية · ${esc(S.settings.city)}</small></div>`};

/* ---------- home ---------- */
V.home=()=>{
 const pop=S.menu.filter(m=>m.tags.includes('الأكثر طلباً'));
 const hot=S.menu.filter(m=>m.tags.includes('حار من الفرن')||m.cat==='man').slice(0,5);
 const act=activeOrder();const offs=S.offers.filter(o=>o.on);
 after(()=>{const r=$('#app');bindFood(r);const c=$('#hmFx');if(c)embers(c,{n:22});
  // hero carousel
  const tr=$('.hero-tr',r);if(tr){let i=0;const n=offs.length;const dots=$$('.hero-dots i',r);const set=k=>{i=(k+n)%n;tr.style.transform=`translateX(${-i*100}%)`;dots.forEach((d,j)=>d.classList.toggle('on',j===i))};
   clearInterval(M.flags.hero);M.flags.hero=setInterval(()=>{if(!tr.isConnected){clearInterval(M.flags.hero);return}set(i+1)},4200);
   let x0=null;tr.parentNode.addEventListener('pointerdown',e=>x0=e.clientX);tr.parentNode.addEventListener('pointerup',e=>{if(x0==null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>40)set(i+(d>0?1:-1))})}
  $$('[data-cat]',r).forEach(b=>b.addEventListener('click',()=>tab('menu',{cat:b.dataset.cat})));
  $$('[data-offer]',r).forEach(b=>b.addEventListener('click',()=>openOffer(b.dataset.offer)));
  const sb=$('#hmSearch',r);if(sb)sb.addEventListener('click',()=>tab('menu',{search:1}));
  $('#hmArea',r).onclick=()=>pickArea(()=>render('n'));
 });
 return `<div class="scr has-nav">
 <div class="hm-top"><canvas id="hmFx" class="embers"></canvas>
  <div class="hm-row"><div><small>${greet()}${S.user.n?'، '+esc(S.user.n.split(' ')[0]):''} 👋</small><h1>شو بتحب تاكل اليوم؟</h1></div><img class="hm-logo" src="img/mark.png" alt=""></div>
  <button class="hm-area press" id="hmArea">${ic('pin')}<span>التوصيل إلى <b>${esc(S.user.area)}</b></span>${ic('chev','sm')}</button>
  <button class="hm-search" id="hmSearch">${ic('search')}<span>دوّر على منقوشة، فلافل، فطور...</span></button>
  <div class="open-pill ${S.settings.open?'':'off'}"><i></i>${S.settings.open?`مفتوح الآن · التوصيل خلال ${S.settings.eta} دقيقة`:'المطعم مسكّر حالياً · بتقدر تجدول طلبك'}</div>
 </div>
 ${act?`<button class="live-card press" data-go="track" data-p='{"id":"${act.id}"}'><span class="lc-ic">${ic(STAGES[act.status].ic)}</span><div><b>${STAGES[act.status].t}</b><small>طلب ${act.id} · ${STAGES[act.status].s}</small></div><span class="lc-bar"><i style="width:${(act.status+1)*20}%"></i></span></button>`:''}
 <div class="hero"><div class="hero-tr">${offs.map(o=>`<div class="hero-s" data-offer="${o.id}"><img class="kb" src="${IMG(o.img)}" alt=""><div class="hero-sh"></div><div class="hero-t">${ribbon(o.pct?`خصم ${o.pct}%`:'نقاط زاد','sm')}<h3>${esc(o.t)}</h3><p>${esc(o.s)}</p>${o.code?`<span class="code">كود: <b>${o.code}</b></span>`:''}</div></div>`).join('')}</div><div class="hero-dots">${offs.map((o,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div></div>
 <div class="sec-h"><h3>الأقسام</h3></div>
 <div class="boards">${S.cats.map((c,i)=>`<button class="board press" data-cat="${c.id}" style="--d:${i*60}ms"><span class="bd-img"><img src="${IMG(c.img)}" alt=""></span><span class="bd-n">${c.n}</span></button>`).join('')}</div>
 <div class="sec-h"><h3>🔥 طازة من الفرن</h3><button data-tab="menu">الكل</button></div>
 <div class="oven-strip"><div class="os-img"><img src="img/baker.jpg" alt=""><span class="flame"></span></div><div class="os-t"><b>الفرن شغّال من ${S.settings.hours.split('–')[0].trim()}</b><small>كل منقوشة بتنخبز لما تطلبها، مش قبل.</small><span class="live"><i></i>${S.orders.filter(o=>o.status===1).length} طلبات بالفرن هلّق</span></div></div>
 <div class="hscroll">${hot.map(m=>foodCard(m,{cls:'w'})).join('')}</div>
 <div class="sec-h"><h3>الأكثر طلباً</h3><button data-tab="menu">القائمة كاملة</button></div>
 <div class="grid2">${pop.map(m=>foodCard(m)).join('')}</div>
 <div class="brand-strip"><img src="img/logo.png" alt=""><p>${esc(S.settings.slogan)}<br><small>${esc(S.settings.addr)}</small></p></div>
 </div>${cartBar()}${cnav('home')}`};
V.home.live=true;

function pickArea(done){sheet(`<h3 class="sh-t">وين بدك نوصّلك؟</h3><div class="area-list">${S.areas.map(a=>`<button class="area ${S.user.area===a.n?'on':''}" data-a="${a.n}">${ic('pin')}<b>${a.n}</b><small>توصيل ${jd(a.fee)} د.أ · ${a.min} د</small></button>`).join('')}</div>`,{after:r=>$$('[data-a]',r).forEach(b=>b.onclick=()=>{S.user.area=b.dataset.a;save();closeSheet();done&&done()})})}
function openOffer(id){const o=S.offers.find(x=>x.id===id);if(!o)return;sheet(`<div class="of-hero"><img src="${IMG(o.img)}" alt="">${ribbon(o.pct?`خصم ${o.pct}%`:'نقاط زاد')}</div><div class="pad"><h3>${esc(o.t)}</h3><p class="mut">${esc(o.s)}</p>${o.code?`<div class="code-box"><span>استخدم الكود بالسلة</span><b>${o.code}</b><button class="btn sm red" id="cpy">نسخ</button></div>`:`<div class="pts"><b>${S.user.points}</b><span>نقطة معك · كل طلب بـ 1 د.أ = ${S.settings.points} نقاط</span><div class="pbar"><i style="width:${Math.min(100,S.user.points)}%"></i></div><small>${Math.max(0,100-S.user.points)} نقطة وبتاخد منقوشة مجاناً</small></div>`}<button class="btn red big press" id="ofGo">اطلب هلّق</button></div>`,{after:r=>{const c=$('#cpy',r);if(c)c.onclick=()=>{try{navigator.clipboard.writeText(o.code)}catch(e){}S.flags=S.flags||{};M.flags.coupon=o.code;toast('انسخ الكود، وبينحط تلقائي بالسلة')};$('#ofGo',r).onclick=()=>{closeSheet();if(o.code)M.flags.coupon=o.code;if(o.item)openItem(o.item);else tab('menu')}}})}

/* ---------- menu ---------- */
V.menu=(p)=>{const q=(M.flags.q||'').trim();const cat=p.cat||M.flags.cat||S.cats[0].id;
 after(()=>{const r=$('#app');bindFood(r);const s=$('#mnQ',r);if(p.search&&s){s.focus()}
  s.addEventListener('input',()=>{M.flags.q=s.value;const list=$('#mnList',r);list.innerHTML=listHtml();bindFood(list)});
  $$('[data-mc]',r).forEach(b=>b.addEventListener('click',()=>{const t=$('#sec-'+b.dataset.mc,r);if(t){const sc=$('.scr',r);sc.scrollTo({top:t.offsetTop-118,behavior:'smooth'})}$$('[data-mc]',r).forEach(x=>x.classList.toggle('on',x===b));b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}));
  const sc=$('.scr',r);if(p.cat){const t=$('#sec-'+p.cat,r);if(t)sc.scrollTop=t.offsetTop-118}
  sc.addEventListener('scroll',()=>{let on=null;$$('.msec',r).forEach(s=>{if(s.offsetTop-130<=sc.scrollTop)on=s.dataset.c});if(on)$$('[data-mc]',r).forEach(x=>x.classList.toggle('on',x.dataset.mc===on))},{passive:true});
 });
 const listHtml=()=>{const qq=(M.flags.q||'').trim();if(qq){const f=S.menu.filter(m=>(m.n+m.d).includes(qq));return f.length?`<div class="msec">${f.map(rowItem).join('')}</div>`:`<div class="empty">${ic('search')}<b>ما لقينا «${esc(qq)}»</b><small>جرّب: زعتر، فلافل، فطور</small></div>`}
  return S.cats.map(c=>`<div class="msec" id="sec-${c.id}" data-c="${c.id}"><div class="msec-h"><img src="${IMG(c.img)}" alt=""><h3>${c.n}</h3><small>${S.menu.filter(m=>m.cat===c.id).length} أصناف</small></div>${S.menu.filter(m=>m.cat===c.id).map(rowItem).join('')}</div>`).join('')};
 return `<div class="scr has-nav"><div class="mn-top"><h1>قائمة زاد</h1><div class="mn-s">${ic('search')}<input id="mnQ" placeholder="دوّر بالقائمة..." value="${esc(q)}"></div>
 <div class="mtabs">${S.cats.map(c=>`<button class="mtab ${c.id===cat?'on':''}" data-mc="${c.id}">${c.e} ${c.n}</button>`).join('')}</div></div>
 <div id="mnList">${listHtml()}</div></div>${cartBar()}${cnav('menu')}`};
V.menu.live=true;

/* ---------- offers ---------- */
V.offers=()=>{after(()=>{$$('[data-offer]').forEach(b=>b.addEventListener('click',()=>openOffer(b.dataset.offer)))});
 return `<div class="scr has-nav">${topbar('العروض',{noBack:1})}<div class="pad">
 <div class="pts-card"><div><small>نقاط زاد</small><b data-count="${S.user.points}">0</b><span>نقطة</span></div><div class="pc-r"><div class="pbar"><i style="width:${Math.min(100,S.user.points)}%"></i></div><small>كل 100 نقطة = منقوشة مجاناً</small></div></div>
 ${S.offers.filter(o=>o.on).map(o=>`<div class="ocard press" data-offer="${o.id}"><img class="kb" src="${IMG(o.img)}" alt=""><div class="oc-sh"></div><div class="oc-t">${ribbon(o.pct?`خصم ${o.pct}%`:'هدية','sm')}<h3>${esc(o.t)}</h3><p>${esc(o.s)}</p>${o.code?`<span class="code">${o.code}</span>`:''}</div></div>`).join('')}
 </div></div>${cartBar()}${cnav('offers')}`};

/* ---------- cart ---------- */
function couponPct(code){const o=S.offers.find(x=>x.on&&x.code&&x.code===String(code||'').toUpperCase().trim());return o?o.pct:0}
function totals(type){const sub=cartSub();const pct=couponPct(M.flags.coupon);const disc=sub*pct/100;const fee=type==='pick'?0:areaFee(S.user.area);return {sub,disc,fee,total:Math.max(0,sub-disc+fee),pct}}
V.cart=()=>{const type=M.flags.type||'del';const t=totals(type);
 after(()=>{const r=$('#app');
  $$('[data-q]',r).forEach(b=>b.onclick=()=>{const c=S.cart.find(x=>x.key===b.dataset.k);if(!c)return;c.q+=+b.dataset.q;if(c.q<=0)S.cart=S.cart.filter(x=>x!==c);save();render('n')});
  $$('[data-ty]',r).forEach(b=>b.onclick=()=>{M.flags.type=b.dataset.ty;render('n')});
  const cp=$('#cpIn',r);if(cp)$('#cpGo',r).onclick=()=>{const v=cp.value.trim().toUpperCase();if(couponPct(v)){M.flags.coupon=v;toast(`${ic('check')} تم تفعيل خصم ${couponPct(v)}%`);render('n')}else{cp.parentNode.classList.add('shake');setTimeout(()=>cp.parentNode.classList.remove('shake'),500);toast('الكود مش صحيح','err')}};
  const rm=$('#cpRm',r);if(rm)rm.onclick=()=>{M.flags.coupon='';render('n')};
  const ar=$('#ctArea',r);if(ar)ar.onclick=()=>pickArea(()=>render('n'));
  const g=$('#ctGo',r);if(g)g.onclick=()=>{if(t.sub<S.settings.minOrder){toast(`الحد الأدنى للطلب ${jd(S.settings.minOrder)} د.أ`,'err');return}if(!S.user.logged)login(()=>go('checkout'));else go('checkout')};
 });
 if(!S.cart.length)return `<div class="scr">${topbar('السلة')}<div class="empty big"><img src="img/mark.png" alt=""><b>سلتك فاضية</b><small>الفرن شغّال وبستناك 🔥</small><button class="btn red press" data-tab="menu">تصفّح القائمة</button></div></div>`;
 return `<div class="scr has-foot">${topbar('السلة',{right:`<span class="tb-cnt">${pcs(cartCount())}</span>`})}<div class="pad">
 <div class="seg"><button class="${type==='del'?'on':''}" data-ty="del">${ic('bike')} توصيل</button><button class="${type==='pick'?'on':''}" data-ty="pick">${ic('store')} استلام من المطعم</button></div>
 ${type==='del'?`<button class="row-btn press" id="ctArea">${ic('pin')}<div><b>التوصيل إلى ${esc(S.user.area)}</b><small>رسوم التوصيل ${jd(areaFee(S.user.area))} د.أ · ${(S.areas.find(a=>a.n===S.user.area)||{}).min||30} دقيقة تقريباً</small></div>${ic('chev')}</button>`:`<div class="row-btn">${ic('store')}<div><b>${esc(S.settings.name)} – ${esc(S.settings.addr.split('–')[1]||S.settings.addr)}</b><small>جاهز خلال 15 دقيقة تقريباً</small></div></div>`}
 <div class="clist">${S.cart.map(c=>{const m=mItem(c.id);return `<div class="cline"><img src="${IMG(m.img)}" alt=""><div class="cl-b"><b>${esc(m.n)}</b>${c.opts.length?`<small>${c.opts.map(o=>esc(o.n)).join('، ')}</small>`:''}${c.note?`<small class="nt">📝 ${esc(c.note)}</small>`:''}<span>${money(lineUnit(c)*c.q)}</span></div><div class="qty sm"><button data-q="1" data-k="${esc(c.key)}">${ic('plus')}</button><b>${c.q}</b><button data-q="-1" data-k="${esc(c.key)}">${ic(c.q>1?'minus':'trash')}</button></div></div>`}).join('')}</div>
 <button class="add-more" data-tab="menu">${ic('plus')} بدك تضيف إشي كمان؟</button>
 ${M.flags.coupon&&t.pct?`<div class="cp-on">${ic('tag')}<b>${esc(M.flags.coupon)}</b><span>خصم ${t.pct}% مفعّل</span><button id="cpRm">${ic('x')}</button></div>`:`<div class="cp"><input id="cpIn" placeholder="عندك كود خصم؟ (جرّب ZAD10)"><button class="btn sm wood" id="cpGo">تفعيل</button></div>`}
 <div class="sum"><div><span>المجموع</span>${money(t.sub)}</div>${t.disc?`<div class="g"><span>الخصم</span><b>- ${jd(t.disc)}</b></div>`:''}<div><span>${type==='del'?'رسوم التوصيل':'الاستلام'}</span>${type==='del'?money(t.fee):'<b>مجاناً</b>'}</div><div class="tot"><span>الإجمالي</span>${money(t.total)}</div><small class="earn">${ic('star')} رح تكسب ${Math.floor(t.total)*S.settings.points} نقطة زاد على هالطلب</small></div>
 </div></div><div class="foot"><button class="btn red big press" id="ctGo">متابعة الطلب · ${jd(t.total)} د.أ</button></div>`};

/* ---------- login (phone + otp) ---------- */
function login(done){
 sheet(`<div class="pad lg"><img src="img/mark.png" class="lg-mark" alt=""><h3>أهلاً فيك بزاد</h3><p class="mut">سجّل برقم موبايلك عشان نوصّلك طلبك ونبلّغك بحالته</p>
 <label class="fld"><span>الاسم</span><input id="lgN" placeholder="اسمك الكريم" value="${esc(S.user.n)}"></label>
 <label class="fld ph"><span>رقم الموبايل</span><div class="ph-in"><b>🇯🇴 +962</b><input id="lgP" inputmode="tel" placeholder="7X XXX XXXX" maxlength="11"></div></label>
 <button class="btn red big press" id="lgGo">أرسل رمز التحقق</button><button class="link" id="lgDemo">تعبئة تجريبية</button></div>`,{after:r=>{
  $('#lgDemo',r).onclick=()=>{$('#lgN',r).value='أحمد العمري';$('#lgP',r).value='79 123 4567'};
  $('#lgGo',r).onclick=()=>{const n=$('#lgN',r).value.trim(),p=$('#lgP',r).value.replace(/\D/g,'');if(!n){toast('اكتب اسمك','err');return}if(p.length<9){toast('رقم الموبايل لازم يكون 9 أرقام','err');return}
   $('.lg',r).innerHTML=`<h3>رمز التحقق</h3><p class="mut">بعتنالك رسالة على +962 ${esc(p)} · <b>للتجربة اكتب أي 4 أرقام</b></p><div class="otp">${[0,1,2,3].map(i=>`<input maxlength="1" inputmode="numeric" data-o="${i}">`).join('')}</div><button class="btn red big press" id="otGo">تأكيد</button>`;
   const os=$$('[data-o]',r);os[0].focus();os.forEach((o,i)=>o.addEventListener('input',()=>{o.value=o.value.replace(/\D/g,'');if(o.value&&os[i+1])os[i+1].focus();if(os.every(x=>x.value))fin()}));
   const fin=()=>{S.user.logged=true;S.user.n=n;S.user.ph='+962 '+p;save();closeSheet();toast(`${ic('check')} أهلاً ${esc(n.split(' ')[0])}!`);setTimeout(done,300)};
   $('#otGo',r).onclick=()=>{if(os.every(x=>x.value))fin();else os.forEach((o,i)=>{if(!o.value)o.value=String((i*3+1)%10)})||fin()};
  }}})}

/* ---------- checkout ---------- */
V.checkout=()=>{const type=M.flags.type||'del';const t=totals(type);const pay=M.flags.pay||'cash';const when=M.flags.when||'now';
 after(()=>{const r=$('#app');
  $$('[data-pay]',r).forEach(b=>b.onclick=()=>{M.flags.pay=b.dataset.pay;render('n')});
  $$('[data-when]',r).forEach(b=>b.onclick=()=>{M.flags.when=b.dataset.when;render('n')});
  const ad=$('#coAddr',r);if(ad)ad.addEventListener('input',()=>{S.user.addr=ad.value});
  const ar=$('#coArea',r);if(ar)ar.onclick=()=>pickArea(()=>render('n'));
  const loc=$('#coLoc',r);if(loc)loc.onclick=()=>{loc.classList.add('ld');setTimeout(()=>{S.user.addr=S.user.addr||`${S.user.area}، شارع الملكة رانيا، عمارة 24، الطابق الثاني`;save();render('n');toast(`${ic('pin')} تم تحديد موقعك`)},900)};
  $('#coGo',r).onclick=()=>placeOrder(type,t,pay,when,($('#coNote',r)||{}).value||'');
 });
 return `<div class="scr has-foot">${topbar('تأكيد الطلب')}<div class="pad">
 ${type==='del'?`<div class="card"><div class="card-h">${ic('pin')}<b>عنوان التوصيل</b></div>
  <div class="map"><svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice"><defs><pattern id="mp" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M0 13h26M13 0v26" stroke="#E7D3B4" stroke-width="5"/></pattern></defs><rect width="320" height="130" fill="#F6EAD6"/><rect width="320" height="130" fill="url(#mp)"/><path d="M-10 90 Q80 60 160 78 T340 50" stroke="#fff" stroke-width="14" fill="none"/><path d="M200 -10 L170 140" stroke="#fff" stroke-width="10"/><circle cx="60" cy="40" r="16" fill="#CFE3C2"/><circle cx="270" cy="105" r="20" fill="#CFE3C2"/></svg><span class="mpin">${ic('pin')}</span><span class="mpulse"></span></div>
  <button class="row-btn press" id="coArea"><div><b>${esc(S.user.area)}، ${esc(S.settings.city)}</b><small>تغيير المنطقة</small></div>${ic('chev')}</button>
  <textarea id="coAddr" rows="2" placeholder="الشارع، رقم العمارة، الطابق، أقرب معلم">${esc(S.user.addr)}</textarea>
  <button class="link" id="coLoc">${ic('pin')} استخدم موقعي الحالي</button></div>`:`<div class="card"><div class="card-h">${ic('store')}<b>استلام من المطعم</b></div><p class="mut">${esc(S.settings.addr)} · بنبلّغك أول ما يجهز طلبك.</p></div>`}
 <div class="card"><div class="card-h">${ic('clock')}<b>وقت الطلب</b></div><div class="seg sm"><button class="${when==='now'?'on':''}" data-when="now">الآن (${type==='del'?(S.areas.find(a=>a.n===S.user.area)||{}).min||30:15} د)</button><button class="${when==='later'?'on':''}" data-when="later">جدولة لوقت لاحق</button></div>${when==='later'?`<div class="slots">${['8:00 ص','9:00 ص','10:00 ص','1:00 م','7:00 م'].map((s,i)=>`<span class="slot ${i===1?'on':''}" onclick="this.parentNode.querySelectorAll('.slot').forEach(x=>x.classList.remove('on'));this.classList.add('on')">بكرا ${s}</span>`).join('')}</div>`:''}</div>
 <div class="card"><div class="card-h">${ic('cash')}<b>طريقة الدفع</b></div>
  ${[['cash','كاش عند الاستلام','ادفع للمندوب أو بالمطعم','cash'],['card','بطاقة فيزا / ماستركارد','دفع آمن من التطبيق','card'],['cliq','CliQ','تحويل فوري من تطبيق بنكك','bolt']].map(([k,n,s,i])=>`<button class="pay ${pay===k?'on':''}" data-pay="${k}"><span class="py-ic">${ic(i)}</span><div><b>${n}</b><small>${s}</small></div><span class="rd"></span></button>`).join('')}
  ${pay==='card'?`<div class="cardf"><input placeholder="رقم البطاقة" value="4242 4242 4242 4242" disabled><div><input value="12/28" disabled><input value="•••" disabled></div><small>بيانات تجريبية، ما في دفع حقيقي بالديمو</small></div>`:''}
  ${pay==='cliq'?`<div class="cliq"><small>حوّل على الاسم المستعار</small><b>ZADRESTAURANT</b><small>وبنأكد الدفع تلقائياً</small></div>`:''}
 </div>
 <div class="card"><div class="card-h">${ic('chat')}<b>ملاحظة للمندوب</b></div><textarea id="coNote" rows="2" placeholder="مثلاً: رن الجرس مرتين"></textarea></div>
 <div class="sum"><div><span>المجموع (${pcs(cartCount())})</span>${money(t.sub)}</div>${t.disc?`<div class="g"><span>خصم ${esc(M.flags.coupon)}</span><b>- ${jd(t.disc)}</b></div>`:''}<div><span>${type==='del'?'التوصيل':'الاستلام'}</span>${type==='del'?money(t.fee):'<b>مجاناً</b>'}</div><div class="tot"><span>الإجمالي</span>${money(t.total)}</div></div>
 </div></div><div class="foot"><button class="btn red big press" id="coGo">${ic('check')} تأكيد الطلب · ${jd(t.total)} د.أ</button></div>`};
function placeOrder(type,t,pay,when,note){
 if(type==='del'&&!(S.user.addr||'').trim()){toast('اكتب عنوان التوصيل','err');$('#coAddr').focus();return}
 const btn=$('#coGo');btn.classList.add('ld');btn.innerHTML='<span class="spin"></span> عم نبعت طلبك...';
 setTimeout(()=>{
  const no=S.orders.reduce((m,o)=>Math.max(m,+o.id.split('-')[1]),1000)+1;
  const o={id:'ZD-'+no,at:Date.now(),items:S.cart.map(c=>{const m=mItem(c.id);return {id:c.id,n:m.n,img:m.img,q:c.q,unit:lineUnit(c),opts:c.opts.map(x=>x.n),note:c.note}}),sub:t.sub,fee:t.fee,disc:t.disc,coupon:t.pct?M.flags.coupon:'',total:t.total,type,area:type==='del'?S.user.area:'',addr:type==='del'?S.user.addr:'استلام من المطعم',pay,when,status:0,mine:true,cust:{n:S.user.n,ph:S.user.ph},note,rate:0,hist:[{s:0,at:Date.now()}]};
  S.orders.unshift(o);S.cart=[];M.flags.coupon='';S.user.points+=Math.floor(t.total)*S.settings.points;save();
  M.nav.c=[{v:'home',p:{}},{v:'track',p:{id:o.id,fresh:1}}];render('f');setTimeout(confetti,250);ting();pingOther();
 },1100)}

/* ---------- tracking ---------- */
V.track=(p)=>{const o=S.orders.find(x=>x.id===p.id);if(!o)return `${topbar('تتبع الطلب')}<div class="empty">الطلب مش موجود</div>`;
 const st=o.status;const stages=o.type==='pick'?STAGES.filter(s=>s.k!=='way'):STAGES;const idx=stages.findIndex(s=>s.k===STAGES[st].k);
 const pic={0:'zaatar_tea',1:'oven',2:'falafel_bags',3:'baker',4:'breakfast'}[st];
 const eta=Math.max(0,Math.round((o.at+((o.type==='del'?((S.areas.find(a=>a.n===o.area)||{}).min||30):15))*6e4-Date.now())/6e4));
 after(()=>{const r=$('#app');const c=$('#trFx',r);if(c&&st===1)embers(c,{n:30});
  $$('[data-rate]',r).forEach(b=>b.onclick=()=>{o.rate=+b.dataset.rate;save();render('n');toast('شكراً على تقييمك ❤️')});
  const cn=$('#trCancel',r);if(cn)cn.onclick=()=>{sheet(`<div class="pad"><h3>إلغاء الطلب؟</h3><p class="mut">بتقدر تلغي طالما المطعم ما بلّش يحضّره.</p><div class="row2"><button class="btn ghost" onclick="closeSheet()">رجوع</button><button class="btn red" id="cnY">إلغاء الطلب</button></div></div>`,{after:rr=>$('#cnY',rr).onclick=()=>{o.cancelled=true;save();closeSheet();render('n');toast('تم إلغاء الطلب')}})};
  const ro=$('#trRe',r);if(ro)ro.onclick=()=>reorder(o);
  if(p.fresh){p.fresh=0}
 });
 return `<div class="scr">${topbar('تتبع الطلب',{right:`<span class="tb-cnt">${o.id}</span>`})}
 <div class="tr-hero s${st} ${o.cancelled?'cx':''}"><img src="${IMG(pic)}" alt="" class="kb"><canvas id="trFx" class="embers"></canvas><div class="tr-sh"></div>
  <div class="tr-ic">${ic(o.cancelled?'x':STAGES[st].ic)}</div><h2>${o.cancelled?'تم إلغاء الطلب':STAGES[st].t}</h2><p>${o.cancelled?'ما رح ينخصم إشي':STAGES[st].s}</p>
  ${!o.cancelled&&st<4?`<div class="eta"><b>${eta||'دقائق'}</b><small>${eta?'دقيقة تقريباً':'وبيوصل'}</small></div>`:''}</div>
 <div class="pad">
 ${o.cancelled?'':`<div class="steps">${stages.map((s,i)=>`<div class="step ${i<idx?'ok':i===idx?'now':''}"><span class="sd">${i<idx?ic('check'):ic(s.ic)}</span><div><b>${s.t.replace(' 🔥','')}</b><small>${(o.hist.find(h=>STAGES[h.s].k===s.k)||{}).at?hm(o.hist.find(h=>STAGES[h.s].k===s.k).at):i===idx?'هلّق':'—'}</small></div></div>`).join('')}</div>`}
 ${st===3&&!o.cancelled?`<div class="driver"><span class="dv-av">${ic('bike')}</span><div><b>${esc(o.driver||'خليل')} · مندوب زاد</b><small>على دراجة · رح يتصل فيك قبل ما يوصل</small></div><button class="ibtn">${ic('phone')}</button></div>`:''}
 ${st===0&&!o.cancelled&&o.mine?`<div class="hint">${ic('eye')}<span>جرّب: افتح <b>لوحة المطعم</b> من الزر اللي فوق، اقبل الطلب وحرّكه، وارجع هون تشوف الحالة بتتحدّث.</span></div>`:''}
 ${st===4&&!o.cancelled?`<div class="rate"><b>كيف كان الأكل؟</b><div class="stars">${[1,2,3,4,5].map(n=>`<button data-rate="${n}" class="${o.rate>=n?'on':''}">${ic('star')}</button>`).join('')}</div></div>`:''}
 <div class="card"><div class="card-h">${ic('bag')}<b>تفاصيل الطلب</b><small>${dayLabel(o.at)} ${hm(o.at)}</small></div>${o.items.map(i=>`<div class="oi"><span class="q">${i.q}×</span><div><b>${esc(i.n)}</b>${i.opts&&i.opts.length?`<small>${i.opts.map(esc).join('، ')}</small>`:''}</div>${money(i.unit*i.q)}</div>`).join('')}
 <div class="sum flat">${o.disc?`<div class="g"><span>الخصم</span><b>- ${jd(o.disc)}</b></div>`:''}<div><span>${o.type==='del'?'التوصيل':'استلام'}</span>${o.type==='del'?money(o.fee):'<b>مجاناً</b>'}</div><div class="tot"><span>الإجمالي · ${{cash:'كاش',card:'بطاقة',cliq:'CliQ'}[o.pay]}</span>${money(o.total)}</div></div>
 <div class="addr">${ic(o.type==='del'?'pin':'store')}<span>${esc(o.addr)}</span></div></div>
 <div class="row2">${st===0&&!o.cancelled?`<button class="btn ghost" id="trCancel">إلغاء الطلب</button>`:''}<a class="btn wood" href="#" onclick="return false">${ic('wa')} تواصل مع المطعم</a>${st===4||o.cancelled?`<button class="btn red" id="trRe">${ic('repeat')} اطلبه مرة ثانية</button>`:''}</div>
 </div></div>`};
V.track.live=true;
function reorder(o){o.items.forEach(i=>{const m=mItem(i.id);if(m&&m.av){const key=i.id+'|re|'+Math.random();S.cart.push({key,id:i.id,opts:[],q:i.q,note:''})}});save();toast(`${ic('check')} رجّعنا الأصناف للسلة`);go('cart')}

/* ---------- orders ---------- */
V.orders=()=>{const my=myOrders();
 return `<div class="scr has-nav">${topbar('طلباتي',{noBack:1})}<div class="pad">
 ${my.length?my.map(o=>`<button class="ocrd press" data-go="track" data-p='{"id":"${o.id}"}'><div class="oc-imgs">${o.items.slice(0,3).map(i=>`<img src="${IMG(i.img)}" alt="">`).join('')}</div><div class="oc-b"><b>${o.id} · ${pcs(o.items.reduce((a,i)=>a+i.q,0))}</b><small>${dayLabel(o.at)} ${hm(o.at)} · ${o.type==='del'?'توصيل':'استلام'}</small>${money(o.total)}</div><span class="st st${o.cancelled?'x':o.status}">${o.cancelled?'ملغي':STAGES[o.status].a}</span></button>`).join(''):`<div class="empty big"><img src="img/mark.png" alt=""><b>لسا ما طلبت إشي</b><small>أول طلب إلك عليه خصم 10% بكود ZAD10</small><button class="btn red press" data-tab="menu">اطلب هلّق</button></div>`}
 </div></div>${cartBar()}${cnav('orders')}`};
V.orders.live=true;

/* ---------- profile ---------- */
V.profile=()=>{const u=S.user;const favs=S.menu.filter(m=>u.favs.includes(m.id));
 after(()=>{const r=$('#app');bindFood(r);const l=$('#pfLogin',r);if(l)l.onclick=()=>login(()=>render('n'));const o=$('#pfOut',r);if(o)o.onclick=()=>{u.logged=false;save();render('n')};const rs=$('#pfReset',r);if(rs)rs.onclick=()=>resetDemo()});
 return `<div class="scr has-nav"><div class="pf-top"><div class="pf-av">${u.logged?esc(u.n.trim()[0]):ic('user')}</div><div><b>${u.logged?esc(u.n):'زائر'}</b><small>${u.logged?esc(u.ph):'سجّل دخولك عشان تتابع طلباتك'}</small></div>${u.logged?'':`<button class="btn sm cream" id="pfLogin">دخول</button>`}</div>
 <div class="pad">
 <div class="pts-card"><div><small>نقاط زاد</small><b data-count="${u.points}">0</b><span>نقطة</span></div><div class="pc-r"><div class="pbar"><i style="width:${Math.min(100,u.points)}%"></i></div><small>${Math.max(0,100-u.points)} نقطة وبتاخد منقوشة مجاناً</small></div></div>
 ${favs.length?`<div class="sec-h"><h3>${ic('heart')} المفضلة</h3></div><div class="hscroll">${favs.map(m=>foodCard(m,{cls:'w'})).join('')}</div>`:''}
 <div class="mlist">
  <button class="mrow" data-tab="orders">${ic('bag')}<span>طلباتي</span>${ic('chev')}</button>
  <button class="mrow" onclick="pickArea(()=>render('n'))">${ic('pin')}<span>عنواني: ${esc(u.area)}</span>${ic('chev')}</button>
  <button class="mrow" data-go="branch">${ic('store')}<span>عن المطعم وساعات الدوام</span>${ic('chev')}</button>
  <button class="mrow">${ic('bell')}<span>الإشعارات</span><span class="sw on"></span></button>
  <button class="mrow">${ic('chat')}<span>اللغة</span><small>العربية</small></button>
  ${u.logged?`<button class="mrow" id="pfOut">${ic('logout')}<span>تسجيل خروج</span></button>`:''}
  <button class="mrow dim" id="pfReset">${ic('repeat')}<span>إعادة تعيين بيانات الديمو</span></button>
 </div></div></div>${cartBar()}${cnav('profile')}`};
V.branch=()=>`<div class="scr">${topbar('عن مطعم زاد')}<div class="br-hero"><img src="img/baker.jpg" class="kb" alt=""><div class="tr-sh"></div><img class="br-logo" src="img/logo.png" alt=""></div><div class="pad">
 <p class="lead">${esc(S.settings.slogan)} مناقيش ومعجنات من الفرن، وحمص وفول وفلافل على الأصول، كل يوم من الصبح.</p>
 <div class="info">${[['clock','ساعات الدوام',S.settings.hours+' · كل الأيام'],['pin','العنوان',S.settings.addr],['phone','للطلب بالتلفون',S.settings.phone],['wa','واتساب',S.settings.wa],['bike','مناطق التوصيل',S.areas.map(a=>a.n).join('، ')]].map(([i,a,b])=>`<div>${ic(i)}<span><small>${a}</small><b>${esc(b)}</b></span></div>`).join('')}</div>
 <div class="row2"><button class="btn red">${ic('phone')} اتصل بالمطعم</button><button class="btn wood">${ic('pin')} الموقع على الخريطة</button></div></div></div>`;
