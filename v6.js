/* v6: price list tabs, rewards hub, AI haircut chat */
document.addEventListener("DOMContentLoaded",function(){
const $=id=>document.getElementById(id),en=()=>window.I18N&&I18N.lang==="en",T=(a,e)=>en()?e:a;
const el=(tag,cls,html)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(html)x.innerHTML=html;return x};
/* price list tabs */
const mh=$("mHair"),ms=$("mStyle");
if(mh&&ms){const bar=el("div","mtabs notr");mh.parentNode.insertBefore(bar,mh.parentNode.firstChild);
 const pick=i=>{mh.hidden=i!==0;ms.hidden=i!==1;[...bar.children].forEach((b,j)=>b.classList.toggle("on",i===j))};
 [0,1].forEach(i=>{const b=el("button");b.type="button";b.onclick=()=>pick(i);bar.appendChild(b)});
 var names=()=>{bar.children[0].textContent=T("الحلاقة","Haircuts");bar.children[1].textContent=T("تصفيف الشعر","Styling")};pick(0)}
/* rewards hub */
const rew=$("t-rew"),seg=$("seg");let tiles=[];
if(rew&&seg){const hub=el("div","hub notr"),back=el("button","hback notr");back.type="button";
 const I={tasks:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18M8 15l3 3 5-5"/>',wheels:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/>',mine:'<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M2 9h20M12 9v12M12 9C8 9 6 3 12 6c6-3 4 3 0 3"/>',games:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10v5M4.5 12.5h5M16 11h.01M18 14h.01"/>'};
 const D=[["tasks","#e8590c","#c2255c","المهام والدخول اليومي","Tasks and daily login","استلم نقاطك كل يوم","Collect points every day"],["wheels","#7048e8","#1c7ed6","عجلة الحظ","Lucky wheel","لفّ واربح الخصومات","Spin and win discounts"],["mine","#099268","#1c7ed6","جوائزي","My prizes","فعّل خصوماتك","Activate your discounts"],["games","#495057","#212529","Mini Game","Mini Game","ماكينة الحلاقة","Hair clipper"]];
 tiles=D.map(d=>{const b=el("button");b.type="button";b.style.setProperty("--g1",d[1]);b.style.setProperty("--g2",d[2]);b.innerHTML='<span><b></b><small></small></span><svg viewBox="0 0 24 24">'+I[d[0]]+"</svg>";
  b.onclick=()=>{seg.querySelector('[data-s="'+d[0]+'"]').click();scrollTo(0,0)};hub.appendChild(b);return[b,d]});
 rew.insertBefore(hub,rew.firstChild);rew.insertBefore(back,hub);rew.classList.add("hubmode");
 seg.addEventListener("click",e=>{if(e.target.closest("[data-s]"))rew.classList.remove("hubmode")});
 back.onclick=()=>rew.classList.add("hubmode");
 const nav=document.querySelector('#nav [data-t="rew"]');nav&&nav.addEventListener("click",e=>{if(e.isTrusted)rew.classList.add("hubmode")});
 var labels=()=>{back.textContent=T("‹ رجوع","‹ Back");tiles.forEach(([b,d])=>{b.querySelector("b").textContent=T(d[3],d[4]);b.querySelector("small").textContent=T(d[5],d[6])})}}
/* AI assistant */
const CUTS={lowfade:["تدريج منخفض","Low fade"],midfade:["تدريج متوسط","Mid fade"],crop:["كروب فرنسي","French crop"],sidepart:["فرق جانبي","Side part"],pompadour:["بومبادور","Pompadour"],curly:["تدريج مع شعر مجعّد","Curly fade"],buzz:["حلاقة قصيرة جداً","Buzz cut"],long:["شعر طويل للخلف","Slick back"]};
const HAIR={lowfade:"M62 92Q55 30 100 30Q148 30 138 92Q132 62 100 62Q70 62 62 92",midfade:"M66 76Q58 24 102 24Q146 26 134 76Q120 54 100 56Q78 54 66 76",crop:"M64 82Q56 32 100 32Q144 32 136 82L130 62L70 62Z",sidepart:"M62 90Q48 26 108 26Q152 34 138 90Q136 58 122 50Q90 72 62 90",pompadour:"M66 74Q40 6 118 8Q156 20 134 74Q120 46 96 52Q76 54 66 74",curly:"M64 74q-16-12 0-22q-4-20 16-18q6-18 22-8q18-12 24 8q22 0 14 20q14 12-4 22q-6-24-36-18q-30-6-36 16",buzz:"M66 76Q62 40 100 40Q138 40 134 76Q126 54 100 54Q74 54 66 76",long:"M54 140Q36 24 100 24Q164 24 146 140L134 140Q146 62 100 58Q54 62 66 140Z"};
const art=id=>"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#26263a"/><path d="M45 200q5-40 55-40t55 40z" fill="#3b5bdb"/><rect x="86" y="128" width="28" height="36" fill="#d99c73"/><ellipse cx="100" cy="94" rx="36" ry="46" fill="#eab28a"/><path d="M84 92h8M108 92h8M90 118q10 7 20 0" stroke="#4a2e20" stroke-width="3" fill="none"/><path d="'+HAIR[id]+'" fill="#2b1a12"/></svg>');
const fab=el("button","notr",'<svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 01-8 8H4l2-3a8 8 0 1115-5z"/><path d="M9 9l6 6M15 9l-6 6"/></svg>');fab.id="bot";fab.type="button";fab.setAttribute("aria-label","AI");document.body.appendChild(fab);
let chat=null,panel=null,list=null;
async function model(){if(chat)return chat;
 const V="https://www.gstatic.com/firebasejs/13.4.0/",[A,F]=await Promise.all([import(V+"firebase-app.js"),import(V+"firebase-ai.js")]);
 const app=A.initializeApp(TB_CFG,"ai"),m=F.getGenerativeModel(F.getAI(app,{backend:new F.GoogleAIBackend()}),{model:"gemini-3.8-flash",systemInstruction:"You are the haircut consultant of THEBANGER barbershop. Answer only about hair, beard and styling, briefly and warmly. Arabic replies must be Modern Standard Arabic; reply in the language of the user. When you suggest cuts, append their ids as tags such as [[lowfade]] (at most 4). Allowed ids: "+Object.keys(CUTS).join(", ")+". Ask one question if you need face shape or hair type."});
 return chat=m.startChat()}
function say(text,me){const d=el("div","m"+(me?" u":""));d.textContent=text;list.appendChild(d);list.scrollTop=list.scrollHeight;return d}
function cuts(ids){const g=el("div","cuts");ids.filter(i=>CUTS[i]).forEach(i=>{const f=el("figure"),im=el("img"),c=el("figcaption");im.src="cuts/"+i+".jpg";im.onerror=()=>{im.onerror=null;im.src=art(i)};c.textContent=CUTS[i][en()?1:0];f.append(im,c);g.appendChild(f)});if(g.children.length)list.appendChild(g);list.scrollTop=list.scrollHeight}
async function send(q){say(q,true);const w=say("…");
 try{const r=(await(await model()).sendMessage(q)).response.text();w.textContent=r.replace(/\[\[\w+\]\]/g,"").trim();cuts([...r.matchAll(/\[\[(\w+)\]\]/g)].map(x=>x[1]))}
 catch(e){console.warn(e);chat=null;w.textContent=T("المساعد الذكي غير مُفعَّل أو تعذّر الاتصال. إليك بعض القصات:","The AI is not enabled or could not connect. Here are some cuts:");cuts(Object.keys(CUTS))}}
fab.onclick=()=>{panel=el("div","notr");panel.id="botP";panel.innerHTML='<header><b></b><button type="button">✕</button></header><div class="ms2"></div><form><input autocomplete="off" maxlength="300"><button></button></form>';
 document.body.appendChild(panel);list=panel.querySelector(".ms2");panel.querySelector("b").textContent=T("مستشار القصات الذكي","AI haircut consultant");panel.querySelector("header button").onclick=()=>{panel.remove();chat=null};
 const f=panel.querySelector("form"),i=f.firstChild;i.placeholder=T("مراسلة","Message");f.lastChild.textContent=T("إرسال","Send");
 f.onsubmit=e=>{e.preventDefault();const v=i.value.trim();if(v){i.value="";send(v)}};
 say(T("أهلاً بك. صف لي شكل وجهك ونوع شعرك، أو اطلب رؤية القصات.","Welcome. Describe your face shape and hair type, or ask to see the cuts."));
 const b=el("button");b.type="button";b.textContent=T("اعرض صور القصات","Show the cuts");b.onclick=()=>cuts(Object.keys(CUTS));list.appendChild(b)};
const relabel=()=>{names&&names();labels&&labels()};relabel();
new MutationObserver(relabel).observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir"]});
});
