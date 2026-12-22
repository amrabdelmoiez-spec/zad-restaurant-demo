/* Zad restaurant demo — restaurant panel */
'use strict';
const isToday=t=>{const d=new Date(t),n=new Date();return d.toDateString()===n.toDateString()};
const liveOrders=()=>S.orders.filter(o=>!o.cancelled&&o.status<4);
const PAYN={cash:'كاش',card:'بطاقة',cliq:'CliQ'};
function anav(active){const n=S.orders.filter(o=>!o.cancelled&&o.status===0).length;
 const t=[['aHome','الرئيسية','grid'],['aOrders','الطلبات','bell'],['aMenu','القائمة','menu'],['aReports','التقارير','chart'],['aMore','المزيد','dots']];
 return `<nav class="bnav dark">${t.map(([v,l,i])=>`<button class="${active===v?'on':''}" data-tab="${v}">${ic(i)}<span>${l}</span>${v==='aOrders'&&n?`<i class="bdg">${n}</i>`:''}</button>`).join('')}</nav>`}

V.aLogin=()=>{after(()=>{const r=$('#app');const c=$('#alFx',r);if(c)embers(c,{n:26});
 $('#alFill',r).onclick=()=>{$('#alU',r).value='admin@zad.jo';$('#alP',r).value='1234'};
 $('#alGo',r).onclick=()=>{const u=$('#alU',r).value.trim(),p=$('#alP',r).value.trim();if(!u||!p){toast('اكتب الإيميل وكلمة السر','err');return}const b=$('#alGo',r);b.innerHTML='<span class="spin"></span>';setTimeout(()=>{M.flags.aLogged=1;tab('aHome')},700)}});
 return `<div class="alog"><img class="kb" src="img/baker.jpg" alt=""><canvas id="alFx" class="embers"></canvas><div class="al-sh"></div>
 <div class="al-c"><img src="img/logo.png" class="al-logo" alt=""><h2>لوحة تحكم المطعم</h2><p>الطلبات، القائمة، العروض والتقارير من مكان واحد</p>
 <label class="fld dk"><span>الإيميل</span><input id="alU" placeholder="admin@zad.jo"></label><label class="fld dk"><span>كلمة السر</span><input id="alP" type="password" placeholder="••••"></label>
 <button class="btn red big press" id="alGo">دخول</button><button class="link lt" id="alFill">تعبئة بيانات تجريبية</button></div></div>`};

/* ---------- dashboard ---------- */
V.aHome=()=>{const td=S.orders.filter(o=>isToday(o.at)&&!o.cancelled);const sales=td.reduce((s,o)=>s+o.total,0);const avg=td.length?sales/td.length:0;const live=liveOrders();
 const hours=Array.from({length:12},(_,i)=>{const h=(new Date().getHours()-11+i+24)%24;const v=td.filter(o=>new Date(o.at).getHours()===h).reduce((s,o)=>s+o.total,0);return {h,v}});const mx=Math.max(1,...hours.map(x=>x.v));
 const top={};td.forEach(o=>o.items.forEach(i=>{top[i.n]=(top[i.n]||0)+i.q}));const tops=Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,5);const tmx=tops.length?tops[0][1]:1;
 const nw=S.orders.filter(o=>!o.cancelled&&o.status===0);
 after(()=>{const r=$('#app');$('#ahOpen',r).onclick=()=>{S.settings.open=!S.settings.open;save();render('n');toast(S.settings.open?'المطعم صار مفتوح للطلبات':'تم إيقاف استقبال الطلبات')};
  $$('[data-ord]',r).forEach(b=>b.onclick=()=>go('aOrder',{id:b.dataset.ord}))});
 return `<div class="scr has-nav dk">
 <div class="ah-top"><div><small>${greet()} 👋</small><h1>${esc(S.settings.name)}</h1></div><button class="openx ${S.settings.open?'on':''}" id="ahOpen"><i></i>${S.settings.open?'مفتوح':'مسكّر'}</button></div>
 ${nw.length?`<button class="alert-new press" data-ord="${nw[0].id}"><span class="an-ring">${ic('bell')}</span><div><b>${nw.length===1?'طلب جديد':nw.length===2?'طلبين جداد':nw.length+' طلبات جديدة'} بانتظارك</b><small>${esc(nw[0].cust.n)} · ${nw[0].items.length===1?'صنف واحد':nw[0].items.length===2?'صنفين':nw[0].items.length+' أصناف'} · ${jd(nw[0].total)} د.أ</small></div>${ic('chev')}</button>`:''}
 <div class="kpis">
  <div class="kpi k1"><small>مبيعات اليوم</small><b><span data-count="${sales.toFixed(3)}" data-dec="3">0</span><em>د.أ</em></b><i class="up">▲ 12% عن أمس</i></div>
  <div class="kpi k2"><small>طلبات اليوم</small><b><span data-count="${td.length}">0</span></b><i>${td.filter(o=>o.type==='del').length} توصيل · ${td.filter(o=>o.type==='pick').length} استلام</i></div>
  <div class="kpi k3"><small>متوسط الطلب</small><b><span data-count="${avg.toFixed(3)}" data-dec="3">0</span><em>د.أ</em></b></div>
  <div class="kpi k4"><small>قيد التحضير</small><b><span data-count="${live.length}">0</span></b><i class="live"><s></s>مباشر</i></div>
 </div>
 <div class="dcard"><div class="dc-h"><b>المبيعات بالساعة</b><small>آخر 12 ساعة</small></div><div class="bars">${hours.map((x,i)=>`<div class="bar" style="--h:${Math.max(4,x.v/mx*100)}%;--d:${i*50}ms"><i></i><small>${x.h%12||12}</small></div>`).join('')}</div></div>
 <div class="dcard"><div class="dc-h"><b>الطلبات الحالية</b><button data-tab="aOrders">عرض الكل</button></div>${live.slice(0,4).map(o=>`<button class="lrow" data-ord="${o.id}"><span class="st st${o.status}">${STAGES[o.status].a}</span><div><b>${o.id} · ${esc(o.cust.n)}</b><small>${o.items.map(i=>i.q+'× '+i.n).join('، ')}</small></div><span class="tm">${ago(o.at)}</span></button>`).join('')||'<p class="mut">ما في طلبات حالياً</p>'}</div>
 <div class="dcard"><div class="dc-h"><b>الأكثر مبيعاً اليوم</b></div>${tops.map(([n,q],i)=>`<div class="trow"><span>${i+1}</span><b>${esc(n)}</b><div class="tb"><i style="width:${q/tmx*100}%"></i></div><em>${q}</em></div>`).join('')}</div>
 </div>${anav('aHome')}`};
V.aHome.live=true;

/* ---------- orders board ---------- */
V.aOrders=()=>{const f=M.flags.af==null?0:M.flags.af;const tabs=[[0,'جديد'],[1,'بالفرن'],[2,'جاهز'],[3,'بالطريق'],[4,'مكتمل']];
 const list=S.orders.filter(o=>!o.cancelled&&o.status===f&&(f<4||isToday(o.at)));
 after(()=>{const r=$('#app');$$('[data-af]',r).forEach(b=>b.onclick=()=>{M.flags.af=+b.dataset.af;render('n')});bindOrderBtns(r);
  clearInterval(M.flags.tick);M.flags.tick=setInterval(()=>{if(cur().v!=='aOrders'){clearInterval(M.flags.tick);return}$$('[data-since]').forEach(e=>e.textContent=elapsed(+e.dataset.since))},15000)});
 return `<div class="scr has-nav dk">${topbar('الطلبات',{noBack:1,cls:'dk',right:`<span class="tb-cnt live"><s></s>${liveOrders().length} نشط</span>`})}
 <div class="atabs">${tabs.map(([k,l])=>{const n=S.orders.filter(o=>!o.cancelled&&o.status===k&&(k<4||isToday(o.at))).length;return `<button class="${f===k?'on':''} s${k}" data-af="${k}">${l}<i>${n}</i></button>`}).join('')}</div>
 <div class="pad">${list.map(orderCard).join('')||`<div class="empty dk">${ic('check')}<b>ما في طلبات هون</b><small>${f===0?'أول ما يوصل طلب جديد بتسمع صوت تنبيه':''}</small></div>`}</div></div>${anav('aOrders')}`};
V.aOrders.live=true;
function elapsed(t){const m=Math.round((Date.now()-t)/6e4);return m<1?'الآن':m<60?m+' د':Math.floor(m/60)+' س'}
function nextLabel(o){return [`${ic('check')} قبول وإدخال للفرن`,`${ic('bag')} جاهز`,o.type==='del'?`${ic('bike')} تسليم للمندوب`:`${ic('check')} تم الاستلام`,`${ic('check')} تم التوصيل`][o.status]}
function orderCard(o){const late=o.status<2&&(Date.now()-o.at)>20*6e4;return `<div class="aord s${o.status} ${late?'late':''}">
 <div class="ao-h" data-ord="${o.id}"><div><b>${o.id}</b><small>${esc(o.cust.n)} · ${o.type==='del'?`${ic('bike','xs')} ${esc(o.area)}`:`${ic('store','xs')} استلام`}</small></div><span class="tmr ${late?'red':''}">${ic('clock','xs')} <span data-since="${o.at}">${elapsed(o.at)}</span></span></div>
 <div class="ao-items">${o.items.map(i=>`<div><span class="q">${i.q}</span><b>${esc(i.n)}</b>${i.opts&&i.opts.length?`<small>${i.opts.map(esc).join('، ')}</small>`:''}${i.note?`<small class="nt">📝 ${esc(i.note)}</small>`:''}</div>`).join('')}${o.note?`<p class="nt">💬 ${esc(o.note)}</p>`:''}</div>
 <div class="ao-f"><div>${money(o.total)}<small>${PAYN[o.pay]}${o.mine?' · <em class="mine">من التطبيق الآن</em>':''}</small></div>${o.status<4?`<div class="ao-b">${o.status===0?`<button class="btn xs ghost dk" data-rej="${o.id}">رفض</button>`:''}<button class="btn sm red press" data-adv="${o.id}">${nextLabel(o)}</button></div>`:`<span class="done">${ic('check')} ${o.rate?'★'.repeat(o.rate):'مكتمل'}</span>`}</div></div>`}
function bindOrderBtns(r){
 $$('[data-ord]',r).forEach(b=>b.onclick=()=>go('aOrder',{id:b.dataset.ord}));
 $$('[data-adv]',r).forEach(b=>b.onclick=e=>{e.stopPropagation();const o=S.orders.find(x=>x.id===b.dataset.adv);if(o.status===2&&o.type==='del'){pickDriver(o);return}advance(o,b)});
 $$('[data-rej]',r).forEach(b=>b.onclick=e=>{e.stopPropagation();const o=S.orders.find(x=>x.id===b.dataset.rej);sheet(`<div class="pad"><h3>رفض الطلب ${o.id}؟</h3><p class="mut">الزبون رح يوصله إشعار بالإلغاء.</p><div class="chips">${['صنف غير متوفر','المطعم مزدحم','خارج منطقة التوصيل'].map(x=>`<span class="chip" onclick="this.parentNode.querySelectorAll('.chip').forEach(c=>c.classList.remove('on'));this.classList.add('on')">${x}</span>`).join('')}</div><div class="row2"><button class="btn ghost" onclick="closeSheet()">رجوع</button><button class="btn red" id="rjY">رفض</button></div></div>`,{after:rr=>$('#rjY',rr).onclick=()=>{o.cancelled=true;save();closeSheet();render('n');toast('تم رفض الطلب')}})});
}
function advance(o,btn,driver){if(o.status>=4)return;if(o.type==='pick'&&o.status===2)o.status=4;else o.status++;if(driver)o.driver=driver;o.hist.push({s:o.status,at:Date.now()});save();
 const card=btn&&btn.closest('.aord');if(card){card.classList.add('fly');setTimeout(()=>render('n'),380)}else render('n');
 toast(`${ic('check')} ${o.id}: ${STAGES[o.status].a}${o.mine?' · وصل إشعار للزبون':''}`);if(o.mine)pingOther()}
function pickDriver(o){sheet(`<div class="pad"><h3>مين رح يوصّل ${o.id}؟</h3><p class="mut">${esc(o.addr)}</p><div class="drv">${S.drivers.map((d,i)=>`<button data-d="${d}"><span class="dv-av">${ic('bike')}</span><b>${d}</b><small>${['متاح','متاح · قريب','بطلب ثاني'][i]}</small></button>`).join('')}</div></div>`,{after:r=>$$('[data-d]',r).forEach(b=>b.onclick=()=>{closeSheet();advance(o,null,b.dataset.d)})})}

V.aOrder=(p)=>{const o=S.orders.find(x=>x.id===p.id);if(!o)return topbar('الطلب',{cls:'dk'});
 after(()=>{const r=$('#app');bindOrderBtns(r);$('#aoPrint',r).onclick=()=>openPrint(ticket(o))});
 return `<div class="scr dk">${topbar('طلب '+o.id,{cls:'dk',right:`<button class="tb-btn" id="aoPrint">${ic('print')}</button>`})}<div class="pad">
 ${orderCard(o)}
 <div class="dcard"><div class="dc-h"><b>الزبون</b></div><div class="cu"><span class="pf-av sm">${esc(o.cust.n.trim()[0])}</span><div><b>${esc(o.cust.n)}</b><small dir="ltr">${esc(o.cust.ph)}</small></div><button class="ibtn">${ic('phone')}</button><button class="ibtn">${ic('wa')}</button></div><div class="addr">${ic(o.type==='del'?'pin':'store')}<span>${esc(o.addr)}</span></div>${o.driver?`<div class="addr">${ic('bike')}<span>المندوب: ${esc(o.driver)}</span></div>`:''}</div>
 <div class="dcard"><div class="dc-h"><b>الحساب</b></div><div class="sum flat dk"><div><span>المجموع</span>${money(o.sub)}</div>${o.disc?`<div class="g"><span>خصم ${esc(o.coupon||'')}</span><b>- ${jd(o.disc)}</b></div>`:''}<div><span>التوصيل</span>${money(o.fee)}</div><div class="tot"><span>الإجمالي · ${PAYN[o.pay]}</span>${money(o.total)}</div></div></div>
 <div class="dcard"><div class="dc-h"><b>سجل الطلب</b></div>${o.hist.map(h=>`<div class="hrow"><i class="st st${h.s}"></i><b>${STAGES[h.s].a}</b><small>${hm(h.at)}</small></div>`).join('')}</div>
 <button class="btn wood big" onclick="openPrint(ticket(S.orders.find(x=>x.id==='${o.id}')))">${ic('print')} طباعة فاتورة المطبخ</button>
 </div></div>`};
V.aOrder.live=true;
function ticket(o){return `<div class="tk"><img src="img/logo.png" alt=""><h3>${esc(S.settings.name)}</h3><small>${esc(S.settings.addr)}</small><hr><div class="tk-r"><b>${o.id}</b><span>${dayLabel(o.at)} ${hm(o.at)}</span></div><div class="tk-r"><span>${o.type==='del'?'توصيل':'استلام'}</span><span>${PAYN[o.pay]}</span></div><div class="tk-r"><span>${esc(o.cust.n)}</span><span dir="ltr">${esc(o.cust.ph)}</span></div><hr>
 ${o.items.map(i=>`<div class="tk-i"><span>${i.q}×</span><span>${esc(i.n)}${i.opts&&i.opts.length?`<small>${i.opts.map(esc).join('، ')}</small>`:''}${i.note?`<small>* ${esc(i.note)}</small>`:''}</span><span>${jd(i.unit*i.q)}</span></div>`).join('')}<hr>
 <div class="tk-r"><span>المجموع</span><span>${jd(o.sub)}</span></div>${o.disc?`<div class="tk-r"><span>خصم</span><span>-${jd(o.disc)}</span></div>`:''}<div class="tk-r"><span>التوصيل</span><span>${jd(o.fee)}</span></div><div class="tk-r big"><b>الإجمالي</b><b>${jd(o.total)} د.أ</b></div><hr><p>${esc(o.addr)}</p>${o.note?`<p>ملاحظة: ${esc(o.note)}</p>`:''}<p class="tk-th">صحتين وعافية ❤</p></div>`}

/* ---------- menu management ---------- */
V.aMenu=()=>{const c=M.flags.amc||S.cats[0].id;const items=S.menu.filter(m=>m.cat===c);
 after(()=>{const r=$('#app');$$('[data-amc]',r).forEach(b=>b.onclick=()=>{M.flags.amc=b.dataset.amc;render('n')});
  $$('[data-av]',r).forEach(b=>b.onclick=e=>{e.stopPropagation();const m=mItem(b.dataset.av);m.av=!m.av;save();b.classList.toggle('on',m.av);b.closest('.mrow2').classList.toggle('na',!m.av);toast(m.av?`«${esc(m.n)}» رجع متوفر`:`«${esc(m.n)}» صار غير متوفر بالتطبيق`)});
  $$('[data-ed]',r).forEach(b=>b.onclick=()=>editItem(b.dataset.ed));$('#amAdd',r).onclick=()=>editItem(null,c)});
 return `<div class="scr has-nav dk">${topbar('إدارة القائمة',{noBack:1,cls:'dk',right:`<button class="tb-btn red" id="amAdd">${ic('plus')}</button>`})}
 <div class="atabs sc">${S.cats.map(x=>`<button class="${x.id===c?'on':''}" data-amc="${x.id}">${x.e} ${x.n}<i>${S.menu.filter(m=>m.cat===x.id).length}</i></button>`).join('')}</div>
 <div class="pad">${items.map(m=>`<div class="mrow2 ${m.av?'':'na'}" data-ed="${m.id}"><img src="${IMG(m.img)}" alt=""><div><b>${esc(m.n)}</b><small>${m.opts.length?m.opts.map(g=>g.g).join(' · '):'بدون خيارات'}</small>${money(m.p)}</div><button class="sw ${m.av?'on':''}" data-av="${m.id}"></button></div>`).join('')}
 <p class="mut ctr">اضغط على أي صنف لتعديل اسمه أو سعره أو صورته · التغيير بيظهر فوراً بتطبيق الزبون</p></div></div>${anav('aMenu')}`};
function editItem(id,cat){const m=id?mItem(id):{id:'n'+Date.now(),cat,n:'',d:'',p:1,img:S.cats.find(c=>c.id===cat).img,tags:[],opts:[],av:true,cal:'—'};
 const imgs=['zaatar_tea','cheese_zaatar','lahm','zaatar_mini','oven','meat_pastry','cheese_pastry','spinach','hummus','msabaha','foul','falafel','falafel_bags','breakfast','lemonade'];
 sheet(`<div class="pad"><h3>${id?'تعديل صنف':'صنف جديد'}</h3>
 <div class="imgpick">${imgs.map(i=>`<img src="${IMG(i)}" data-im="${i}" class="${m.img===i?'on':''}" alt="">`).join('')}</div>
 <label class="fld"><span>اسم الصنف</span><input id="eN" value="${esc(m.n)}" placeholder="مثلاً: منقوشة محمرة"></label>
 <label class="fld"><span>الوصف</span><textarea id="eD" rows="2">${esc(m.d)}</textarea></label>
 <div class="row2"><label class="fld"><span>السعر (د.أ)</span><input id="eP" inputmode="decimal" value="${jd(m.p)}"></label><label class="fld"><span>القسم</span><select id="eC">${S.cats.map(c=>`<option value="${c.id}" ${c.id===m.cat?'selected':''}>${c.n}</option>`).join('')}</select></label></div>
 <div class="chips">${['الأكثر طلباً','حار من الفرن','جديد','عرض','نباتي'].map(t=>`<span class="chip ${m.tags.includes(t)?'on':''}" data-tg="${t}">${t}</span>`).join('')}</div>
 <div class="row2">${id?`<button class="btn ghost" id="eDel">${ic('trash')} حذف</button>`:''}<button class="btn red" id="eSave">حفظ</button></div></div>`,{after:r=>{
  let img=m.img;$$('[data-im]',r).forEach(x=>x.onclick=()=>{img=x.dataset.im;$$('[data-im]',r).forEach(y=>y.classList.toggle('on',y===x))});
  $$('[data-tg]',r).forEach(x=>x.onclick=()=>x.classList.toggle('on'));
  $('#eSave',r).onclick=()=>{const n=$('#eN',r).value.trim();const p=parseFloat($('#eP',r).value);if(!n||!(p>0)){toast('اكتب الاسم والسعر','err');return}m.n=n;m.d=$('#eD',r).value.trim();m.p=p;m.cat=$('#eC',r).value;m.img=img;m.tags=$$('[data-tg].on',r).map(x=>x.dataset.tg);if(!id)S.menu.push(m);save();closeSheet();M.flags.amc=m.cat;render('n');toast(`${ic('check')} تم الحفظ وظهر بتطبيق الزبون`)};
  const d=$('#eDel',r);if(d)d.onclick=()=>{S.menu=S.menu.filter(x=>x.id!==m.id);save();closeSheet();render('n');toast('تم حذف الصنف')};
 }})}

/* ---------- reports ---------- */
V.aReports=()=>{const rng=M.flags.rng||7;const now=new Date();const days=Array.from({length:7},(_,i)=>{const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-6+i);const os=S.orders.filter(o=>!o.cancelled&&new Date(o.at).toDateString()===d.toDateString());return {d,v:os.reduce((s,o)=>s+o.total,0),n:os.length}});
 const all=S.orders.filter(o=>!o.cancelled&&o.at>Date.now()-7*864e5);const tot=all.reduce((s,o)=>s+o.total,0);const mx=Math.max(...days.map(x=>x.v),1);
 const pays=['cash','card','cliq'].map(k=>({k,v:all.filter(o=>o.pay===k).reduce((s,o)=>s+o.total,0)}));
 const dn=['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
 const cats={};all.forEach(o=>o.items.forEach(i=>{const m=mItem(i.id);const c=m?catOf(m.cat).n:'أخرى';cats[c]=(cats[c]||0)+i.unit*i.q}));const cl=Object.entries(cats).sort((a,b)=>b[1]-a[1]);const cmx=cl.length?cl[0][1]:1;
 const rated=all.filter(o=>o.rate);const avgR=rated.length?rated.reduce((s,o)=>s+o.rate,0)/rated.length:0;
 // donut
 let acc=0;const R=42,C=2*Math.PI*R;const cols={cash:'#F2B526',card:'#D7261E',cliq:'#3E8E41'};
 const arcs=pays.map(p=>{const f=tot?p.v/tot:0;const s=`<circle r="${R}" cx="60" cy="60" fill="none" stroke="${cols[p.k]}" stroke-width="16" stroke-dasharray="${f*C} ${C}" stroke-dashoffset="${-acc*C}" transform="rotate(-90 60 60)"/>`;acc+=f;return s}).join('');
 const pts=days.map((x,i)=>`${20+i*46},${150-x.v/mx*120}`).join(' ');
 return `<div class="scr has-nav dk">${topbar('التقارير',{noBack:1,cls:'dk'})}<div class="pad">
 <div class="kpis two"><div class="kpi k1"><small>مبيعات آخر 7 أيام</small><b><span data-count="${tot.toFixed(3)}" data-dec="3">0</span><em>د.أ</em></b></div><div class="kpi k2"><small>عدد الطلبات</small><b><span data-count="${all.length}">0</span></b><i>تقييم ${avgR.toFixed(1)} ★</i></div></div>
 <div class="dcard"><div class="dc-h"><b>المبيعات اليومية</b><small>د.أ</small></div><svg class="line" viewBox="0 0 320 170"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D7261E" stop-opacity=".45"/><stop offset="1" stop-color="#D7261E" stop-opacity="0"/></linearGradient></defs>${[0,1,2,3].map(i=>`<line x1="10" x2="310" y1="${30+i*40}" y2="${30+i*40}" stroke="#ffffff12"/>`).join('')}<polygon points="20,150 ${pts} ${20+6*46},150" fill="url(#lg)"/><polyline points="${pts}" fill="none" stroke="#FF5A4E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="draw"/>${days.map((x,i)=>`<circle cx="${20+i*46}" cy="${150-x.v/mx*120}" r="4" fill="#FFF3DC"/><text x="${20+i*46}" y="166" text-anchor="middle" fill="#bfae9a" font-size="10">${dn[x.d.getDay()].replace('ال','')}</text><text x="${20+i*46}" y="${140-x.v/mx*120}" text-anchor="middle" fill="#F2B526" font-size="9">${Math.round(x.v)}</text>`).join('')}</svg></div>
 <div class="dcard"><div class="dc-h"><b>طرق الدفع</b></div><div class="donut"><svg viewBox="0 0 120 120">${arcs}<text x="60" y="58" text-anchor="middle" fill="#FFF3DC" font-size="15" font-weight="800">${Math.round(tot)}</text><text x="60" y="74" text-anchor="middle" fill="#bfae9a" font-size="9">د.أ</text></svg><div class="dlg">${pays.map(p=>`<div><i style="background:${cols[p.k]}"></i><b>${PAYN[p.k]}</b><span>${jd(p.v)}</span><small>${tot?Math.round(p.v/tot*100):0}%</small></div>`).join('')}</div></div></div>
 <div class="dcard"><div class="dc-h"><b>المبيعات حسب القسم</b></div>${cl.map(([n,v])=>`<div class="trow"><b>${n}</b><div class="tb"><i style="width:${v/cmx*100}%"></i></div><em>${Math.round(v)}</em></div>`).join('')}</div>
 <div class="dcard"><div class="dc-h"><b>التوصيل حسب المنطقة</b></div>${S.areas.map(a=>{const n=all.filter(o=>o.area===a.n&&o.type==='del').length;return `<div class="arow"><b>${a.n}</b><span>${n} طلب</span><small>رسوم ${jd(a.fee)}</small></div>`}).join('')}</div>
 <button class="btn wood big" onclick="toast('تم تصدير التقرير PDF (تجريبي)')">${ic('print')} تصدير التقرير PDF</button>
 </div></div>${anav('aReports')}`};

/* ---------- more ---------- */
V.aMore=()=>`<div class="scr has-nav dk">${topbar('المزيد',{noBack:1,cls:'dk'})}<div class="pad"><div class="mlist dk">
 <button class="mrow" data-go="aOffers">${ic('tag')}<span>العروض وأكواد الخصم</span>${ic('chev')}</button>
 <button class="mrow" data-go="aCust">${ic('users')}<span>الزبائن ونقاط الولاء</span>${ic('chev')}</button>
 <button class="mrow" data-go="aStaff">${ic('hat')}<span>الموظفين والمندوبين</span>${ic('chev')}</button>
 <button class="mrow" data-go="aSet">${ic('gear')}<span>إعدادات المطعم والتوصيل</span>${ic('chev')}</button>
 <button class="mrow" onclick="M.flags.aLogged=0;tab('aLogin')">${ic('logout')}<span>تسجيل خروج</span></button>
 <button class="mrow dim" onclick="resetDemo()">${ic('repeat')}<span>إعادة تعيين بيانات الديمو</span></button></div></div></div>${anav('aMore')}`;
V.aOffers=()=>{after(()=>{const r=$('#app');$$('[data-of]',r).forEach(b=>b.onclick=()=>{const o=S.offers.find(x=>x.id===b.dataset.of);o.on=!o.on;save();b.classList.toggle('on',o.on);toast(o.on?'العرض ظاهر للزبائن':'تم إخفاء العرض')});
 $('#ofAdd',r).onclick=()=>sheet(`<div class="pad"><h3>عرض جديد</h3><label class="fld"><span>عنوان العرض</span><input id="oT" placeholder="مثلاً: عرض رمضان"></label><label class="fld"><span>الوصف</span><input id="oS" placeholder="خصم على كل المعجنات"></label><div class="row2"><label class="fld"><span>الكود</span><input id="oC" placeholder="RAMADAN20"></label><label class="fld"><span>الخصم %</span><input id="oP" inputmode="numeric" value="20"></label></div><button class="btn red big" id="oGo">نشر العرض</button></div>`,{after:rr=>$('#oGo',rr).onclick=()=>{const t=$('#oT',rr).value.trim();if(!t){toast('اكتب عنوان العرض','err');return}S.offers.unshift({id:'o'+Date.now(),t,s:$('#oS',rr).value.trim()||'عرض لفترة محدودة',img:'zaatar_mini',code:$('#oC',rr).value.trim().toUpperCase(),pct:+$('#oP',rr).value||0,on:true});save();closeSheet();render('n');toast(`${ic('check')} العرض ظهر بتطبيق الزبون`)}})});
 return `<div class="scr dk">${topbar('العروض والأكواد',{cls:'dk',right:`<button class="tb-btn red" id="ofAdd">${ic('plus')}</button>`})}<div class="pad">${S.offers.map(o=>`<div class="mrow2"><img src="${IMG(o.img)}" alt=""><div><b>${esc(o.t)}</b><small>${esc(o.s)}</small>${o.code?`<span class="code sm">${o.code} · ${o.pct}%</span>`:''}</div><button class="sw ${o.on?'on':''}" data-of="${o.id}"></button></div>`).join('')}</div></div>`};
V.aCust=()=>{const m={};S.orders.filter(o=>!o.cancelled).forEach(o=>{const k=o.cust.n;m[k]=m[k]||{n:k,ph:o.cust.ph,c:0,v:0,last:0};m[k].c++;m[k].v+=o.total;m[k].last=Math.max(m[k].last,o.at)});const l=Object.values(m).sort((a,b)=>b.v-a.v);
 return `<div class="scr dk">${topbar('الزبائن',{cls:'dk',right:`<span class="tb-cnt">${l.length}</span>`})}<div class="pad">${l.map((c,i)=>`<div class="crow"><span class="pf-av sm ${i<3?'gold':''}">${esc(c.n.trim()[0])}</span><div><b>${esc(c.n)}${i<3?' 👑':''}</b><small dir="ltr">${esc(c.ph)}</small></div><div class="cr-n"><b>${jd(c.v)}</b><small>${c.c} طلب · ${Math.floor(c.v)*S.settings.points} نقطة</small></div></div>`).join('')}</div></div>`};
V.aStaff=()=>`<div class="scr dk">${topbar('الموظفين',{cls:'dk'})}<div class="pad">${S.staff.map(s=>`<div class="crow"><span class="pf-av sm">${esc(s.n[0])}</span><div><b>${esc(s.n)}</b><small>${esc(s.r)}</small></div><span class="st st${s.r.includes('مندوب')?3:1}">${s.r.includes('مندوب')?'توصيل':'مطبخ'}</span></div>`).join('')}<p class="mut ctr">كل موظف إله صلاحيات حسب دوره: المدير بيشوف كل إشي، المطبخ بيشوف الطلبات بس، والمندوب بيشوف طلبات التوصيل.</p></div></div>`;
V.aSet=()=>{after(()=>{const r=$('#app');$$('[data-fee]',r).forEach(i=>i.addEventListener('change',()=>{const a=S.areas.find(x=>x.n===i.dataset.fee);a.fee=parseFloat(i.value)||0;save();toast('تم تحديث رسوم التوصيل')}));
 const mo=$('#sMin',r);mo.addEventListener('change',()=>{S.settings.minOrder=parseFloat(mo.value)||0;save();toast('تم الحفظ')});const et=$('#sEta',r);et.addEventListener('change',()=>{S.settings.eta=parseInt(et.value)||30;save();toast('تم الحفظ')})});
 return `<div class="scr dk">${topbar('الإعدادات',{cls:'dk'})}<div class="pad">
 <div class="dcard"><div class="dc-h"><b>معلومات المطعم</b></div><div class="kv"><span>الاسم</span><b>${esc(S.settings.name)}</b></div><div class="kv"><span>الدوام</span><b>${esc(S.settings.hours)}</b></div><div class="kv"><span>العنوان</span><b>${esc(S.settings.addr)}</b></div><div class="kv"><span>العملة</span><b>دينار أردني (د.أ)</b></div></div>
 <div class="dcard"><div class="dc-h"><b>الطلبات</b></div><div class="row2"><label class="fld dk"><span>الحد الأدنى (د.أ)</span><input id="sMin" inputmode="decimal" value="${jd(S.settings.minOrder)}"></label><label class="fld dk"><span>وقت التوصيل (د)</span><input id="sEta" inputmode="numeric" value="${S.settings.eta}"></label></div></div>
 <div class="dcard"><div class="dc-h"><b>مناطق ورسوم التوصيل</b></div>${S.areas.map(a=>`<div class="fee-r"><b>${a.n}</b><input data-fee="${a.n}" inputmode="decimal" value="${jd(a.fee)}"><small>د.أ</small></div>`).join('')}</div>
 <div class="dcard"><div class="dc-h"><b>طرق الدفع</b></div>${[['كاش عند الاستلام',1],['بطاقة فيزا / ماستركارد',1],['CliQ',1]].map(([n,o])=>`<div class="kv"><span>${n}</span><span class="sw ${o?'on':''}" onclick="this.classList.toggle('on')"></span></div>`).join('')}</div>
 </div></div>`};
