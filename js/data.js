/* Zad restaurant demo — data & seed */
'use strict';
const IMG=n=>`img/${n}.jpg`;
const CATS=[
 {id:'man',n:'مناقيش',img:'zaatar_tea',e:'🫓'},
 {id:'pas',n:'معجنات',img:'meat_pastry',e:'🥟'},
 {id:'hum',n:'حمص',img:'hummus',e:'🥣'},
 {id:'foul',n:'فول',img:'foul',e:'🫘'},
 {id:'fal',n:'فلافل',img:'falafel',e:'🧆'},
 {id:'fat',n:'فطور ووجبات',img:'breakfast',e:'🍽️'},
 {id:'drk',n:'مشروبات',img:'lemonade',e:'🥤'}
];
const EXTRA_MAN={g:'إضافات',multi:true,items:[{n:'جبنة إضافية',p:.25},{n:'زيت زيتون بلدي',p:.10},{n:'خضار (بندورة ونعنع)',p:.15},{n:'رشة سماق وسمسم',p:0}]};
const SIZE_MAN={g:'الحجم',multi:false,req:true,items:[{n:'عادي',p:0},{n:'كبير عائلي',p:.75}]};
const SIDE_PLATE={g:'مع الصحن',multi:true,items:[{n:'خبز طابون إضافي',p:.15},{n:'مخلل وزيتون',p:.20},{n:'بصل أخضر ونعنع',p:0},{n:'شطة زاد الحارة',p:.10}]};
const BREAD={g:'نوع الخبز',multi:false,req:true,items:[{n:'خبز عربي',p:0},{n:'كماج',p:.05},{n:'صمون',p:.10}]};
function seedMenu(){return [
 {id:'m1',cat:'man',n:'منقوشة زعتر',d:'زعتر بلدي وزيت زيتون على عجينة طازة من فرننا',p:.50,img:'zaatar_tea',tags:['الأكثر طلباً'],opts:[SIZE_MAN,EXTRA_MAN],cal:'280'},
 {id:'m2',cat:'man',n:'منقوشة جبنة',d:'جبنة عكاوي وموزاريلا ذايبة ورشة حبة البركة',p:1.00,img:'cheese_zaatar',tags:['حار من الفرن'],opts:[SIZE_MAN,EXTRA_MAN],cal:'420'},
 {id:'m3',cat:'man',n:'نص زعتر نص جبنة',d:'لكل حدا ما بقدر يختار: نص زعتر ونص جبنة بنفس الرغيف',p:.85,img:'cheese_zaatar',tags:['جديد'],opts:[SIZE_MAN,EXTRA_MAN],cal:'360'},
 {id:'m4',cat:'man',n:'لحمة بعجين',d:'لحمة غنم مفرومة مع بندورة وبصل وبهارات زاد',p:1.50,img:'lahm',tags:['الأكثر طلباً'],opts:[SIZE_MAN,{g:'مع',multi:true,items:[{n:'لبن',p:.25},{n:'ليمون',p:0},{n:'دبس رمان',p:.10}]}],cal:'480'},
 {id:'m5',cat:'man',n:'مناقيش زعتر صغيرة (6 حبات)',d:'حبات صغيرة مقرمشة، مثالية للعزايم والفطور',p:1.20,img:'zaatar_mini',tags:[],opts:[EXTRA_MAN],cal:'520'},
 {id:'m6',cat:'man',n:'منقوشة طالعة من الفرن',d:'منقوشة زعتر وجبنة على النار مباشرة، بتوصلك سخنة',p:1.10,img:'oven',tags:['حار من الفرن'],opts:[SIZE_MAN,EXTRA_MAN],cal:'390'},
 {id:'p1',cat:'pas',n:'فطاير لحمة (4 حبات)',d:'فطاير لحمة على الطريقة الشامية، محشية لحمة وصنوبر',p:1.60,img:'meat_pastry',tags:['الأكثر طلباً'],opts:[{g:'العدد',multi:false,req:true,items:[{n:'4 حبات',p:0},{n:'8 حبات',p:1.40},{n:'12 حبة',p:2.70}]}],cal:'560'},
 {id:'p2',cat:'pas',n:'فطاير جبنة (4 حبات)',d:'جبنة بيضا مع بقدونس وحبة البركة',p:1.40,img:'cheese_pastry',tags:[],opts:[{g:'العدد',multi:false,req:true,items:[{n:'4 حبات',p:0},{n:'8 حبات',p:1.20},{n:'12 حبة',p:2.30}]}],cal:'500'},
 {id:'p3',cat:'pas',n:'فطاير سبانخ (4 حبات)',d:'سبانخ بالسماق والبصل والليمون، مع صنوبر محمّص',p:1.20,img:'spinach',tags:['نباتي'],opts:[{g:'العدد',multi:false,req:true,items:[{n:'4 حبات',p:0},{n:'8 حبات',p:1.00},{n:'12 حبة',p:2.00}]}],cal:'380'},
 {id:'h1',cat:'hum',n:'صحن حمص',d:'حمص ناعم بالطحينة وزيت الزيتون، مزيّن بحبات حمص وبقدونس',p:1.25,img:'hummus',tags:['الأكثر طلباً'],opts:[{g:'الحجم',multi:false,req:true,items:[{n:'وسط',p:0},{n:'كبير',p:.75}]},SIDE_PLATE],cal:'340'},
 {id:'h2',cat:'hum',n:'مسبّحة',d:'حبات حمص دافية على طحينة وليمون وكمون',p:1.50,img:'msabaha',tags:[],opts:[{g:'الحجم',multi:false,req:true,items:[{n:'وسط',p:0},{n:'كبير',p:.75}]},SIDE_PLATE],cal:'380'},
 {id:'h3',cat:'hum',n:'حمص باللحمة والصنوبر',d:'حمص مع لحمة مقلية بالسمنة البلدية وصنوبر',p:2.75,img:'hummus',tags:['مميز'],opts:[SIDE_PLATE],cal:'620'},
 {id:'f1',cat:'foul',n:'صحن فول مدمّس',d:'فول بالليمون والثوم وزيت الزيتون والبندورة',p:1.25,img:'foul',tags:['الأكثر طلباً'],opts:[{g:'الطريقة',multi:false,req:true,items:[{n:'بالزيت',p:0},{n:'بالطحينة',p:.25},{n:'بالشطة',p:.10}]},SIDE_PLATE],cal:'330'},
 {id:'f2',cat:'foul',n:'فول بالحمص (مشكّل)',d:'نص فول ونص حمص بنفس الصحن، مع خبز طابون',p:1.50,img:'foul',tags:[],opts:[SIDE_PLATE],cal:'390'},
 {id:'l1',cat:'fal',n:'قرص فلافل (10 حبات)',d:'فلافل مقرمشة من برّا وطرية وخضرا من جوّا',p:.75,img:'falafel_bags',tags:['الأكثر طلباً'],opts:[{g:'مع',multi:true,items:[{n:'طحينة',p:.10},{n:'سمسم',p:0},{n:'شطة',p:.05}]}],cal:'300'},
 {id:'l2',cat:'fal',n:'صحن فلافل مع الطحينة',d:'12 حبة فلافل مع طحينة وخضار ومخلل',p:1.25,img:'falafel',tags:[],opts:[SIDE_PLATE],cal:'420'},
 {id:'l3',cat:'fal',n:'ساندويش فلافل',d:'فلافل مع طحينة وبندورة وبقدونس ومخلل',p:.35,img:'falafel_bags',tags:['اقتصادي'],opts:[BREAD,{g:'إضافات',multi:true,items:[{n:'بطاطا',p:.15},{n:'باذنجان مقلي',p:.15},{n:'شطة',p:0}]}],cal:'340'},
 {id:'b1',cat:'fat',n:'فطور زاد العائلي (4 أشخاص)',d:'حمص + فول + فلافل + 4 مناقيش مشكّلة + خضار وشاي',p:7.50,img:'breakfast',tags:['عرض'],opts:[{g:'المناقيش',multi:false,req:true,items:[{n:'زعتر وجبنة',p:0},{n:'كلها جبنة',p:1.00},{n:'مع لحمة بعجين',p:1.50}]}],cal:'—'},
 {id:'b2',cat:'fat',n:'فطور شخصين',d:'صحن حمص + صحن فول + قرص فلافل + منقوشتين زعتر',p:4.25,img:'breakfast',tags:['الأكثر طلباً'],opts:[],cal:'—'},
 {id:'b3',cat:'fat',n:'صينية معجنات مشكّلة (24 حبة)',d:'لحمة وجبنة وسبانخ ومناقيش صغيرة، للعزايم والجمعات',p:9.00,img:'zaatar_mini',tags:['للعزايم'],opts:[],cal:'—'},
 {id:'d1',cat:'drk',n:'ليمون ونعنع',d:'ليمون طازة مع نعنع مجروش وثلج',p:1.25,img:'lemonade',tags:[],opts:[{g:'الحجم',multi:false,req:true,items:[{n:'وسط',p:0},{n:'كبير',p:.50}]}],cal:'140'},
 {id:'d2',cat:'drk',n:'شاي بالنعنع',d:'شاي على الأصول، كاسة أو إبريق',p:.35,img:'zaatar_tea',tags:[],opts:[{g:'الحجم',multi:false,req:true,items:[{n:'كاسة',p:0},{n:'إبريق (4 كاسات)',p:1.15}]}],cal:'20'}
]}
const AREAS=[
 {n:'خلدا',fee:1.00,min:25},{n:'الصويفية',fee:1.25,min:30},{n:'تلاع العلي',fee:1.00,min:25},{n:'الجبيهة',fee:1.25,min:30},
 {n:'عبدون',fee:1.50,min:35},{n:'الشميساني',fee:1.25,min:30},{n:'مرج الحمام',fee:2.00,min:40},{n:'دابوق',fee:1.50,min:35}
];
const NAMES=['أبو خالد','رنا الحسن','محمد العبادي','سارة الزعبي','أحمد المومني','ليلى حداد','عمر الخطيب','هبة النسور','يزن الشريف','دانا القضاة','فراس الطراونة','نور المجالي'];
function seedOrders(menu){
 const now=Date.now();const out=[];let no=1041;
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const mk=(minsAgo,status,opt={})=>{const n=1+Math.floor(Math.random()*3);const items=[];for(let i=0;i<n;i++){const m=pick(menu.filter(x=>x.cat!=='drk'||Math.random()<.4));const q=1+Math.floor(Math.random()*2);items.push({id:m.id,n:m.n,img:m.img,q,unit:m.p,opts:[]})}
  const sub=items.reduce((s,i)=>s+i.unit*i.q,0);const ar=pick(AREAS);const type=opt.type||(Math.random()<.75?'del':'pick');const fee=type==='del'?ar.fee:0;
  out.push({id:'ZD-'+(no++),at:now-minsAgo*6e4,items,sub,fee,disc:0,total:sub+fee,type,area:ar.n,addr:type==='del'?`${ar.n}، شارع ${pick(['الملكة رانيا','المدينة المنورة','وصفي التل','الأمير هاشم','عبدالله غوشة'])}، عمارة ${10+Math.floor(Math.random()*80)}`:'استلام من المطعم',pay:pick(['cash','cash','card','cliq']),status,mine:false,cust:{n:opt.n||pick(NAMES),ph:'+962 7'+pick(['7','8','9'])+' '+(100+Math.floor(Math.random()*899))+' '+(1000+Math.floor(Math.random()*8999))},note:opt.note||'',rate:opt.rate||0,hist:[{s:0,at:now-minsAgo*6e4}]})};
 // today
 mk(2,0,{n:'رنا الحسن',note:'بدون بصل لو سمحت'});mk(5,0,{n:'عمر الخطيب'});mk(9,1,{});mk(14,1,{n:'هبة النسور'});mk(19,2,{type:'pick'});mk(26,3,{});
 [38,52,66,81,97,118,140,165,190,215,240,268,300,335].forEach((m,i)=>mk(m,4,{rate:i%3===0?5:i%4===0?4:0}));
 // past days
 for(let d=1;d<=6;d++){const c=10+Math.floor(Math.random()*9);for(let k=0;k<c;k++)mk(d*1440+60+k*47,4,{})}
 return out.sort((a,b)=>b.at-a.at);
}
function seed(){
 const menu=seedMenu();menu.forEach(m=>m.av=true);
 S={v:1,rev:0,
  settings:{name:'مطعم زاد',short:'زاد',slogan:'الطعم الأصيل بمكان واحد!',phone:'+962 7X XXX XXXX',wa:'+962 7X XXX XXXX',open:true,hours:'6:30 ص – 11:30 م',city:'عمّان',addr:'عمّان – خلدا، شارع وصفي التل',minOrder:2.00,eta:35,points:10,pinAdmin:'1234',cur:'د.أ'},
  cats:CATS.map(c=>({...c})),menu,areas:AREAS.map(a=>({...a})),
  offers:[
   {id:'o1',t:'فطور الجمعة العائلي',s:'خصم 15% على فطور زاد العائلي كل جمعة',img:'breakfast',code:'JUMAA15',pct:15,on:true,item:'b1'},
   {id:'o2',t:'أول طلب إلك',s:'خصم 10% على أول طلب من التطبيق',img:'oven',code:'ZAD10',pct:10,on:true},
   {id:'o3',t:'كل 10 مناقيش وحدة علينا',s:'اجمع نقاط زاد واستبدلها بمنقوشة مجانية',img:'zaatar_mini',code:'',pct:0,on:true}
  ],
  cart:[],user:{logged:false,n:'',ph:'',area:'خلدا',addr:'',points:40,favs:['m1','l1']},
  orders:seedOrders(menu),
  staff:[{n:'أبو زاد',r:'مدير الفرع'},{n:'سامر',r:'الشيف'},{n:'خليل',r:'مندوب توصيل'},{n:'مراد',r:'مندوب توصيل'}],
  drivers:['خليل','مراد','زياد']
 };
 return S;
}
