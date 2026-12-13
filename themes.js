/* THEBANGER themes engine (shared by index.html and admin.html) */
(function(){
"use strict";
var LS=function(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}};
var hx=function(h){h=h.replace("#","");return[parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]};
var toH=function(a){return"#"+a.map(function(n){n=Math.max(0,Math.min(255,Math.round(n)));return(n<16?"0":"")+n.toString(16)}).join("")};
var mix=function(a,b,t){var x=hx(a),y=hx(b);return toH([x[0]+(y[0]-x[0])*t,x[1]+(y[1]-x[1])*t,x[2]+(y[2]-x[2])*t])};
var lite=function(c,t){return mix(c,"#ffffff",t)},dark=function(c,t){return mix(c,"#000000",t)};
var rgb=function(c){return hx(c).join(",")};

/* ---------- logo styles ---------- */
var LG={
 neon:{f:'"Bebas Neue",Impact,sans-serif',z:1,c:"rgb(var(--pc1))",st:"1.5px var(--a1l)",sh:"0 0 6px var(--a1l),0 0 16px var(--a1)",ls:"1px"},
 bungee:{f:'Bungee,Impact,sans-serif',z:.6,c:"var(--a1)",sh:"3px 3px 0 var(--ex2),0 0 14px rgba(var(--a1c),.45)",ls:"0"},
 mono:{f:'Monoton,Impact,sans-serif',z:.5,c:"var(--a1l)",sh:"0 0 8px var(--a1),0 0 22px var(--a2)",flat:1,ls:"0"},
 script:{f:'Pacifico,cursive',t:"The Banger",z:.78,c:"var(--a3)",sh:"0 0 8px var(--a1),0 0 22px var(--a1d)",flat:1,ls:"0"},
 chrome:{f:'Righteous,Impact,sans-serif',z:.72,grad:"linear-gradient(180deg,var(--a3l) 0%,var(--a1l) 45%,var(--a1d) 100%)",ls:"2px"},
 pixel:{f:'"Press Start 2P",monospace',z:.38,c:"var(--a1l)",sh:"3px 3px 0 var(--ex2)",ls:"0"},
 serif:{f:'Cinzel,serif',t:"THE BANGER",z:.6,c:"var(--a3)",sh:"0 2px 0 var(--a1d),0 0 18px rgba(var(--a1c),.5)",flat:1,fw:800,ls:".04em"},
 marker:{f:'"Permanent Marker",cursive',t:"The Banger",z:.7,c:"var(--a1l)",st:"1px rgb(var(--pc0))",sh:"3px 3px 0 var(--a2)",rot:-3,ls:"0"},
 plain:{f:'Cairo,Tajawal,sans-serif',z:1,c:"var(--a3)",fw:800,ls:".08em",flat:1,sh:"none"},
 audio:{f:'Audiowide,sans-serif',z:.54,c:"transparent",st:"1.4px var(--a1l)",sh:"0 0 10px var(--a1)",flat:1,ls:"1px"}
};

/* ---------- palettes for the new themes ---------- */
var NEW=[
 {id:"aurora",en:"Aurora",n:"شفق قطبي",a1:"#36f1c4",a2:"#7b61ff",a3:"#5ad7ff",a4:"#b9ff8a",bg:"#02080f",fx:"aurora",lg:["audio","script","chrome"],nav:["🌠","✂️","🎁","💬","🧑‍🚀"]},
 {id:"royal",en:"Royal Purple",n:"أرجواني ملكي",a1:"#b57bff",a2:"#6d28d9",a3:"#f5d27a",a4:"#f5d27a",bg:"#0a0414",fx:"gold",lg:["serif","script","chrome"],nav:["👑","⚜️","💎","💬","🤴"]},
 {id:"desert",en:"Desert",n:"صحراء",a1:"#f0a04b",a2:"#b5532a",a3:"#ffe0a8",a4:"#e8c07a",bg:"#0e0803",fx:"gold",lg:["marker","bungee","serif"],nav:["🏜️","🐪","🎁","💬","🧭"]},
 {id:"neon",en:"Neon Pink",n:"نيون وردي",a1:"#ff3cac",a2:"#784ba0",a3:"#2bd2ff",a4:"#2bd2ff",bg:"#08020f",fx:"city",lg:["mono","neon","script"],nav:["💡","⚡","🎁","💬","🕶️"]},
 {id:"carbon",en:"Carbon",n:"كربون",a1:"#ff2d2d",a2:"#4a5160",a3:"#e6e6e6",a4:"#ffb300",bg:"#050505",fx:"lines",lg:["bungee","pixel","audio"],nav:["🏁","🔧","🏆","💬","🏎️"]},
 {id:"solid",en:"Solid Dark",n:"سادة داكن",a1:"#6c8cff",a2:"#262c3a",a3:"#e6e9f0",a4:"#9aa4b8",bg:"#0b0d11",fx:"none",lg:["plain"],nav:null,static:1,pvx:"linear-gradient(135deg,#0b0d11,#1a1f2a)"},
 {id:"storm",en:"Storm",n:"عاصفة",a1:"#ffd23f",a2:"#3d5afe",a3:"#9fb4ff",a4:"#9fb4ff",bg:"#03050f",fx:"city",lg:["neon","chrome","marker"],nav:["⚡","🌩️","🎁","💬","🌀"]}
];

/* existing themes keep their hand-made CSS; only metadata is added here */
var OLD=[
 {id:"salon",n:"صالون كلاسيك",pv:"repeating-linear-gradient(-45deg,#d6283b 0 8px,#f4efe3 8px 16px,#2a5bd7 16px 24px,#f4efe3 24px 32px)",lg:["neon","bungee","serif"],nav:null,keepIcons:1},
 {id:"barber",n:"صالون ساكن",pv:"linear-gradient(180deg,rgba(255,255,255,.07) 1px,transparent 1px) 0 0/16px 8px,repeating-linear-gradient(-45deg,#1b5e44 0 8px,#f4efe3 8px 16px,#b8742c 16px 24px,#f4efe3 24px 32px)",lg:["serif","marker","bungee"],nav:["💈","✂️","🎁","💬","🧔"],fx:"none",keepIcons:1},
 {id:"",n:"فضاء",pv:"linear-gradient(135deg,#1b0f4a,#4b1d8f 55%,#c2268a)",lg:["neon","audio","chrome"],nav:["🪐","🚀","🌟","💬","👽"],fx:"space"},
 {id:"cyan",n:"مدينة نيون",pv:"linear-gradient(180deg,#050c22,#0a1838 60%,#1fa5b8)",lg:["neon","mono","audio"],nav:["🌃","🛵","🎁","💬","🕶️"],fx:"city"},
 {id:"sunset",n:"سينث ويف",pv:"linear-gradient(180deg,#240a4a,#ff4f8b 58%,#ff9a3d 60%,#12031f 60%)",lg:["chrome","script","mono"],nav:["🌇","🎧","🎁","💬","🕹️"],fx:"synth"},
 {id:"matrix",n:"ماتريكس",pv:"repeating-linear-gradient(90deg,#03140b 0 6px,#0f7a3a 6px 7px)",lg:["pixel","neon","audio"],nav:["💾","⌨️","🎁","💬","🧑‍💻"],fx:"matrix"},
 {id:"gold",n:"ذهب ملكي",pv:"radial-gradient(circle at 30% 30%,#f5c451,#2a1e08 70%)",lg:["serif","chrome","script"],nav:["🪙","✂️","🏆","💬","💎"],fx:"gold"},
 {id:"red",n:"جحيم",pv:"linear-gradient(0deg,#ff5a14,#240808 75%)",lg:["bungee","marker","neon"],nav:["🔥","🪒","🎁","💬","😈"],fx:"ember"},
 {id:"frost",n:"جليد",en:"Frost",pv:"linear-gradient(180deg,#0a2540,#2a6fa0 60%,#d6f3ff)",lg:["chrome","audio","serif"],nav:["❄️","🧊","🎁","💬","⛄"],fx:"frost"},
 {id:"sakura",n:"ساكورا",en:"Sakura",pv:"radial-gradient(circle at 70% 30%,#e0314f,#2a0c1a 65%)",lg:["script","serif","marker"],nav:["🌸","✂️","🎀","💬","👘"],fx:"sakura"},
 {id:"arcade",n:"أركيد",en:"Arcade",pv:"linear-gradient(135deg,#12084a,#6a3dff 55%,#ff2e97)",lg:["pixel","bungee","mono"],nav:["🕹️","👾","🏆","💬","🎮"],fx:"arcade"},
 {id:"ocean",n:"محيط",en:"Ocean",pv:"linear-gradient(180deg,#0a6a9a,#043552 70%,#01101c)",lg:["script","chrome","bungee"],nav:["🐚","🧭","🐠","🫧","🌊"],fx:"ocean"},
 {id:"forest",n:"غابة سحرية",en:"Enchanted Forest",pv:"radial-gradient(circle at 25% 20%,#6fdc6a,#0b2412 70%)",lg:["serif","marker","bungee"],nav:["🌲","🍄","🍀","💬","🦌"],fx:"forest"}
];
/* themes that already carry a hand-made logo/look in themes2.css: that look is the first of their logo rotation */
var EN_OLD={"salon":"Classic Salon","barber":"Still Barbershop","":"Space","cyan":"Neon City","sunset":"Synthwave","matrix":"Matrix","gold":"Royal Gold","red":"Inferno"};
var SIG=["barber","","cyan","sunset","matrix","gold","red","frost","sakura","arcade","ocean","forest"];
var TM={"salon":"font-family:Bangers;color:#fff","barber":"font-family:Rye;color:#f6d9a6","":"font-family:Audiowide;color:#cfe3ff","cyan":"font-family:Monoton;color:#ffd2f1","sunset":"font-family:Righteous;color:#ffe066","matrix":"font-family:VT323;color:#7dffb0","gold":"font-family:'Cinzel Decorative';color:#fff1c4","red":"font-family:'Black Ops One';color:#ffd27a","frost":"font-family:'Julius Sans One';color:#fff","sakura":"font-family:'Rock Salt';color:#ffc2d1","arcade":"font-family:'Press Start 2P';color:#ffe600;font-size:.8rem","ocean":"font-family:Pacifico;color:#a6ecff","forest":"font-family:'Uncial Antiqua';color:#c6f5b0"};

/* ---------- generate CSS for the new themes ---------- */
var css="";
NEW.forEach(function(p){
 var bg0=p.bg,bg1=mix(bg0,p.a2,.1),bg2=mix(bg0,p.a2,.2),pop1=mix(bg0,p.a2,.18),pop2=mix(bg0,p.a2,.08);
 var a1l=lite(p.a1,.42),a1d=dark(p.a1,.25),a3l=lite(p.a3,.35);
 var v={"--a1":p.a1,"--a1l":a1l,"--a1d":a1d,"--a1m":p.a1,"--a2":p.a2,"--a3":p.a3,"--a3l":a3l,"--a4":p.a4,"--ex1":p.a2,"--ex2":dark(p.a2,.4),
 "--bg0":bg0,"--bg1":bg1,"--bg2":bg2,"--pop1":pop1,"--pop2":pop2,"--rim1":a1l,"--rim2":dark(p.a1,.65),"--rim3":p.a3,"--sa":a3l,"--sb":a1l,"--sn":pop1,
 "--a1c":rgb(p.a1),"--a1dc":rgb(a1d),"--a2c":rgb(p.a2),"--a3c":rgb(p.a3),"--a4c":rgb(p.a4),"--n1c":rgb(a1d),"--n2c":rgb(dark(p.a2,.2)),"--n3c":rgb(dark(p.a4,.4)),
 "--pc0":rgb(bg0),"--pc1":rgb(pop1),"--pc2":rgb(pop2),"--lnc":rgb(p.a3),
 "--s0":mix(p.a1,bg0,.62),"--s1":mix(p.a2,bg0,.45),"--s2":mix(p.a3,bg0,.72),"--s3":mix(p.a4,bg0,.66),"--s4":mix(p.a1,p.a2,.5)};
 var s="";for(var k in v)s+=k+":"+v[k]+";";
 css+='html[data-theme="'+p.id+'"]{'+s+'}\n';
 css+='html[data-theme="'+p.id+'"] body{background:radial-gradient(ellipse 80% 38% at 50% 0%,rgba('+rgb(p.a1)+',.17),transparent 65%),radial-gradient(ellipse 70% 40% at 50% 105%,rgba('+rgb(p.a2)+',.26),transparent 65%),linear-gradient(180deg,'+bg0+','+bg1+' 55%,'+bg2+') fixed}\n';
 p.pv=p.pvx||("linear-gradient(135deg,"+bg0+","+p.a2+" 55%,"+p.a1+")");
});
/* shared tweaks so every theme re-colors header, nav, menu stripes and tags */
css+='html:not([data-theme="salon"]):not([data-theme="barber"]) .mb::before{background:repeating-linear-gradient(-45deg,var(--a1) 0 10px,var(--a3) 10px 20px,var(--a2) 20px 30px,var(--a3) 30px 40px);background-size:57px 100%}\n'+
'html:not([data-theme="salon"]):not([data-theme="barber"]) .mb::after{background:repeating-conic-gradient(var(--a3) 0 25%,rgb(var(--pc0)) 0 50%) 0 0/24px 24px}\n'+
'html:not([data-theme="salon"]):not([data-theme="barber"]) .mt .pl{background:repeating-linear-gradient(-45deg,var(--a1) 0 9px,var(--a3) 9px 18px,var(--a2) 18px 27px,var(--a3) 27px 36px);box-shadow:0 0 12px rgba(var(--a1c),.4)}\n'+
'html:not([data-theme="salon"]):not([data-theme="barber"]) .tag{background:linear-gradient(135deg,var(--a1m),var(--a1d));box-shadow:0 0 12px rgba(var(--a1c),.3)}\n'+
'html:not([data-theme="salon"]):not([data-theme="barber"]) .mc.hot::after{background:var(--a2)}\n'+
''+
':root{--svf:hue-rotate(0deg)}.msi,.mic img{filter:var(--svf) drop-shadow(0 2px 6px rgba(0,0,0,.55))}\n'+
'.nav button .em{font-size:1.35rem;line-height:1.3;filter:drop-shadow(0 0 6px rgba(var(--a1c),.4))}\n'+
'html[data-lgf] .l1,html[data-lgf] .hd .l1{filter:none!important}\n'+
'.logo{cursor:pointer;-webkit-user-select:none;user-select:none}.logo .l1{transition:opacity .3s}\n';

var GLASS=[
'.tb-badge{position:absolute;top:0;left:calc(50% - 25px);font-style:normal;font-size:.82rem;line-height:1;pointer-events:none;filter:drop-shadow(0 0 5px rgba(var(--a1c),.65));animation:tbb 3.2s ease-in-out infinite}',
'.tb-badge[hidden]{display:none}@keyframes tbb{50%{transform:translateY(-2px) scale(1.12)}}',
/* header + tab bar: frosted iOS glass */
'html body .hd,html body .nav{background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.05)),rgba(var(--pc0),.5)!important;backdrop-filter:blur(24px) saturate(190%)!important;-webkit-backdrop-filter:blur(24px) saturate(190%)!important;border-color:rgba(255,255,255,.2)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 8px 30px rgba(0,0,0,.28)}',
'html body .nav button.on{background:rgba(255,255,255,.17);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 4px 14px rgba(0,0,0,.25)}',
/* cards: translucent glass with a specular edge */
'html body .card,html body .pn{background:linear-gradient(135deg,rgba(255,255,255,.15),rgba(255,255,255,.05) 40%,rgba(255,255,255,.09)),rgba(var(--pc1),.4)!important;border:1px solid rgba(255,255,255,.2)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 -1px 0 rgba(255,255,255,.06),0 12px 32px rgba(0,0,0,.32)!important}',
'html body .card.chc{background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.03)),rgba(var(--pc0),.55)!important}',
'html.gl body .card,html.gl body .pn,html.gl body .mb{backdrop-filter:blur(18px) saturate(170%)!important;-webkit-backdrop-filter:blur(18px) saturate(170%)!important}',
'html body input:not([type=radio]):not([type=checkbox]),html body select,html body textarea{background:rgba(255,255,255,.07)!important;border:1px solid rgba(255,255,255,.2)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.12)}',
'html body .btn,html body .bt{box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 8px 20px rgba(var(--a1c),.35)}',
'html body .pop{background:rgba(var(--pc0),.45)!important;backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%)}',
'html body .pop>*{background:linear-gradient(135deg,rgba(255,255,255,.16),rgba(255,255,255,.05)),rgba(var(--pc1),.6);border:1px solid rgba(255,255,255,.22);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 20px 50px rgba(0,0,0,.5)}',
/* price menu */
'html body .mb{background:linear-gradient(160deg,rgba(255,255,255,.14),rgba(255,255,255,.03) 45%,rgba(255,255,255,.08)),rgba(var(--pc0),.5)!important;border:1px solid rgba(255,255,255,.22)!important;border-radius:28px!important;padding:26px 14px 30px;box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 18px 50px rgba(0,0,0,.45)!important}',
'html body .mt{margin:10px 0 8px}html body .mt b{font-size:1.85rem;letter-spacing:.5px;background:linear-gradient(180deg,#fff,var(--a1l) 55%,var(--a1));-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 2px 10px rgba(var(--a1c),.45))}',
'html body .ms{margin:24px 0 14px;padding:8px 14px;border-radius:999px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.25);justify-content:flex-start;gap:12px}html body .ms::before{display:none}html body .ms::after{height:1px;background:linear-gradient(90deg,rgba(var(--a1c),.6),transparent);opacity:1}',
'html body .msi{width:34px;height:34px;padding:4px;border-radius:50%;background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.25),rgba(var(--a1c),.18));box-shadow:0 0 14px rgba(var(--a1c),.35)}',
'html body .mc{padding:14px;border-radius:20px;background:linear-gradient(135deg,rgba(255,255,255,.12),rgba(255,255,255,.03) 50%,rgba(255,255,255,.07));border:1px solid rgba(255,255,255,.16);border-inline-start:1px solid rgba(255,255,255,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 8px 22px rgba(0,0,0,.22);overflow:hidden}',
'html body .mc::before{content:"";position:absolute;inset-inline-start:0;top:14%;bottom:14%;width:3px;border-radius:3px;background:linear-gradient(180deg,var(--a1l),var(--a1d));box-shadow:0 0 10px rgba(var(--a1c),.7)}',
'html body .mc:hover,html body .mc:active{transform:translateY(-2px) scale(1.005)}',
'html body .mic{width:64px;height:64px;border-radius:50%;background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.22),rgba(var(--a1c),.14) 60%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 0 18px rgba(var(--a1c),.25)}',
'html body .mic img{width:48px;height:48px}',
'html body .mtx b{font-size:1.08rem;color:#fff}',
'html body .tag{position:relative;overflow:hidden;background:linear-gradient(135deg,var(--a1m),var(--a1d));border:1px solid rgba(255,255,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 6px 16px rgba(var(--a1c),.35)}',

'html body .bk{border:1px solid rgba(255,255,255,.3);background:linear-gradient(135deg,rgba(var(--a1c),.35),rgba(var(--a2c),.3));color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.35)}',
'html body .bk:active{transform:scale(.94)}',
'html body .mf{margin:14px 4px 0;padding:10px 14px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);font-size:.85rem;line-height:1.7}'
].join('\n');
css+=GLASS+'\n';
if((navigator.hardwareConcurrency||4)>4)document.documentElement.classList.add("gl");

var BIG='html body .card,html body .pn,html body .mb,html body details.ac,html body .odock,html body .nav,html body .stps';
var SMALL='html body .mc,html body .svc,html body .dc,html body .tc,html body .opts .opt,html body .ms,html body .chq button,html body .pill';
/* pure clear glass: a transparent pane that blurs what is behind it. No shine, no reflections. */
var G2=[
BIG+'{background:rgba(5,7,16,.55)!important;border:1px solid rgba(255,255,255,.13)!important;box-shadow:0 8px 24px rgba(0,0,0,.3)!important;animation:none!important}',
BIG.replace(/html body /g,'html.gl body ')+'{background:rgba(5,7,16,.24)!important;backdrop-filter:blur(8px) saturate(140%)!important;-webkit-backdrop-filter:blur(8px) saturate(140%)!important}',
SMALL+'{background:rgba(0,0,0,.22)!important;border:1px solid rgba(255,255,255,.11)!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}',
'html body .card.chc{background:rgba(5,7,16,.6)!important}html.gl body .card.chc{background:rgba(5,7,16,.3)!important}',
'html body .nav{width:calc(100% - 20px)!important;bottom:calc(10px + env(safe-area-inset-bottom,0px))!important;padding:6px!important;border-radius:30px!important}',
'html body .nav button{border-radius:24px!important}html body .nav button.on{background:rgba(255,255,255,.16)!important;box-shadow:none}',
/* header: no bar, no hard corners; it sits inside the page and scrolls away with it */
'html body .hd{position:relative!important;top:auto!important;background:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border-radius:0!important;margin:0 0 12px!important;padding:4px 2px!important}',
'html body .pill{border-radius:20px!important;box-shadow:none!important}',
'html.gl body .pill{backdrop-filter:blur(8px) saturate(140%)!important;-webkit-backdrop-filter:blur(8px) saturate(140%)!important;background:rgba(0,0,0,.28)!important}',
'html body .anon .hd{padding:24px 0 0!important}',
/* soft colour behind the glass so the blur has something to blur */
'#orbs{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}',
'#orbs i{position:absolute;width:62vmax;height:62vmax;border-radius:50%;will-change:transform;animation:orb 26s ease-in-out infinite alternate}',
'#orbs i:nth-child(1){left:-20vmax;top:-18vmax;background:radial-gradient(circle,rgba(var(--a1c),.2),transparent 62%)}',
'#orbs i:nth-child(2){right:-24vmax;top:28vh;background:radial-gradient(circle,rgba(var(--a2c),.22),transparent 62%);animation-delay:-9s}',
'#orbs i:nth-child(3){left:10vw;bottom:-30vmax;background:radial-gradient(circle,rgba(var(--a3c),.16),transparent 62%);animation-delay:-17s}',
'@keyframes orb{from{transform:translate(0,0) scale(1)}to{transform:translate(9vw,7vh) scale(1.12)}}',
'@media(prefers-reduced-motion:reduce){#orbs i{animation:none}}'
].join('\n');
css+=G2+'\n';
var SO='html[data-theme="solid"][data-theme] body ';
var solidBig=BIG.split(',').map(function(x){return x.replace('html body ',SO)}).join(',')+',html[data-theme="solid"][data-theme] body .hd,html[data-theme="solid"][data-theme] body .atop,html[data-theme="solid"][data-theme] body .anav,html[data-theme="solid"][data-theme] body .sc,html[data-theme="solid"][data-theme] body .oc,html[data-theme="solid"][data-theme] body .pc,html[data-theme="solid"][data-theme] body .cc';
var solidSmall=SMALL.split(',').map(function(x){return x.replace('html body ',SO)}).join(',');
css+=[
'html[data-theme="solid"] body{background:#0b0d11!important}',
'html[data-theme="solid"] *,html[data-theme="solid"] *::before,html[data-theme="solid"] *::after{animation:none!important;transition:none!important;text-shadow:none!important;scroll-behavior:auto!important}',
'html[data-theme="solid"] #orbs,html[data-theme="solid"] #rain{display:none!important}',
solidBig+'{background:#151922!important;border:1px solid #242b39!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}',
solidSmall+'{background:#1b212c!important;border:1px solid #2a3243!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}',
'html[data-theme="solid"][data-theme] body .anon .hd,html[data-theme="solid"][data-theme] body.anon .hd{background:none!important;border:0!important}'
].join('\n')+'\n';

var st=document.createElement("style");st.id="tbt-style";st.textContent=css;(document.head||document.documentElement).appendChild(st);

/* ---------- state ---------- */
var ALL=OLD.concat(NEW);
ALL.forEach(function(x){if(x.en===undefined&&EN_OLD[x.id]!==undefined)x.en=EN_OLD[x.id];if(SIG.indexOf(x.id)>=0)x.sig=1;x.tm=TM[x.id]||("font-family:"+((LG[(x.lg||["neon"])[0]]||LG.neon).f)+";color:var(--a1l)")});
var byId=function(id){for(var i=0;i<ALL.length;i++)if(ALL[i].id===id)return ALL[i];return null};
var T={all:ALL,cfg:{off:[],def:null,force:null},scope:"site",lgi:0,listeners:[]};
try{var c0=JSON.parse(LS("tb-tcfg")||"null");if(c0&&typeof c0==="object")T.cfg={off:c0.off||[],def:c0.def==null?null:c0.def,force:c0.force==null?null:c0.force}}catch(e){}
T.allowed=function(){var off=T.cfg.off||[];return ALL.filter(function(t){return off.indexOf(t.id)<0||t.id===T.cfg.force})};
T.effective=function(){
 var ok=T.allowed().map(function(t){return t.id});
 if(T.scope==="admin"){var a=LS("tb-atheme");if(a!==null&&byId(a))return a;var s=LS("tb-theme");return s!==null&&byId(s)?s:"salon"}
 if(T.cfg.force!=null&&byId(T.cfg.force))return T.cfg.force;
 var u=LS("tb-theme");if(u!==null&&ok.indexOf(u)>=0)return u;
 if(T.cfg.def!=null&&ok.indexOf(T.cfg.def)>=0)return T.cfg.def;
 return ok.indexOf("salon")>=0?"salon":(ok.length?ok[0]:"salon");
};
T.name=function(x){return(window.I18N&&I18N.lang==="en"&&x.en)?x.en:x.n};
T.current=function(){return byId(document.documentElement.dataset.theme||"")||byId("salon")};
T.hueOf=function(){var c=getComputedStyle(document.documentElement).getPropertyValue("--a1").trim();if(c.charAt(0)!=="#"||c.length<7)return 0;var r=hx(c),R=r[0]/255,G=r[1]/255,B=r[2]/255,mx=Math.max(R,G,B),mn=Math.min(R,G,B),d=mx-mn,h=0;if(d){h=mx===R?((G-B)/d)%6:mx===G?(B-R)/d+2:(R-G)/d+4;h*=60;if(h<0)h+=360}return h};

/* ---------- icons ---------- */
function applyIcons(th){
 var order=["menu","order","rew","chat","acc"];
 document.querySelectorAll("#nav button").forEach(function(b){
  var old=b.querySelector(".em");if(old&&b._svg){var h=document.createElement("div");h.innerHTML=b._svg;old.replaceWith(h.firstChild)}
  if(!b._svg){var sv=b.querySelector("svg");if(sv)b._svg=sv.outerHTML}
  var bd=b.querySelector(".tb-badge");if(!bd){bd=document.createElement("i");bd.className="tb-badge notr";bd.setAttribute("aria-hidden","true");b.appendChild(bd)}
  var em=th.nav&&th.nav[order.indexOf(b.dataset.t)];bd.textContent=em||"";bd.hidden=!em;
 });
 var f=(th.keepIcons&&th.id==="salon")?"hue-rotate(0deg)":(th.id==="barber"?"hue-rotate(60deg) saturate(.9)":"hue-rotate("+Math.round(T.hueOf()-42)+"deg) saturate(1.1)");
 document.documentElement.style.setProperty("--svf",f);
}

/* ---------- logo ---------- */
/* all logo variants are scaled to the same width, so the size never changes between themes */
function fitLogos(){
 document.querySelectorAll(".hd .logo .l1").forEach(function(e){
  var hd=e.closest(".hd"),anon=!!e.closest(".anon"),W=hd?hd.clientWidth:320,tw=anon?Math.min(300,W*.8):Math.min(150,W*.4);if(tw<80)return;
  e.style.setProperty("zoom","1","important");e.style.setProperty("font-size","40px","important");
  var r=document.createRange();r.selectNodeContents(e);var w=r.getBoundingClientRect().width;if(!w)return;
  e.style.setProperty("font-size",Math.max(12,Math.min(anon?84:30,40*tw/w)).toFixed(1)+"px","important");
 });
}
var fitT=0;addEventListener("resize",function(){clearTimeout(fitT);fitT=setTimeout(fitLogos,150)});
if(document.fonts){document.fonts.ready.then(fitLogos);if(document.fonts.addEventListener)document.fonts.addEventListener("loadingdone",fitLogos)}

var lgTimer=null;
function paintLogo(){
 var th=T.current(),arr=th.lg||["neon"],root=document.documentElement,n=arr.length+(th.sig?1:0),idx=T.lgi%n;
 var els=document.querySelectorAll(".logo .l1");
 if(th.sig&&idx===0){
  root.removeAttribute("data-lgf");
  els.forEach(function(e){e.style.cssText="";e.textContent="THEBANGER"});
  document.querySelectorAll(".logo .l2").forEach(function(e){if(/^menu$/i.test(e.textContent.trim()))e.textContent="MENU"});
  fitLogos();return;
 }
 var key=arr[th.sig?idx-1:idx],v=LG[key]||LG.neon;
 if(v.flat)root.setAttribute("data-lgf","1");else root.removeAttribute("data-lgf");
 els.forEach(function(e){
  var P=function(k,val){e.style.setProperty(k,val,"important")};
  e.style.cssText="";
  e.textContent=v.t||"THEBANGER";
  P("font-family",v.f);P("letter-spacing",v.ls||"0");P("zoom",String(v.z));P("transform",v.rot?"rotate("+v.rot+"deg)":"none");P("font-weight",v.fw||"400");
  P("font-size",e.closest(".hd,.atop")?"1.45rem":"clamp(3.4rem,17vw,5.6rem)");
  P("filter",v.flat?"none":"drop-shadow(2px 2px 0 var(--ex1)) drop-shadow(4px 4px 0 var(--ex2))");
  if(v.grad){P("background",v.grad);P("-webkit-background-clip","text");P("background-clip","text");P("color","transparent");P("-webkit-text-fill-color","transparent");P("-webkit-text-stroke","0");P("text-shadow","none")}
  else{P("background","none");P("color",v.c);P("-webkit-text-fill-color",v.c);P("-webkit-text-stroke",v.st||"0");P("text-shadow",v.sh||"none")}
 });
 document.querySelectorAll(".logo .l2").forEach(function(e){
  if(/^menu$/i.test(e.textContent.trim()))e.textContent=(v.t&&/[a-z]/.test(v.t.slice(1,2)))?"Menu":"MENU";
 });
 fitLogos();
}
function nextLogo(){
 var els=document.querySelectorAll(".logo .l1");
 els.forEach(function(e){e.style.opacity="0"});
 setTimeout(function(){T.lgi++;paintLogo();document.querySelectorAll(".logo .l1").forEach(function(e){e.style.opacity="1"})},260);
}
function startLogoLoop(){
 clearInterval(lgTimer);
 if(T.current().static)return;
 if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 lgTimer=setInterval(function(){if(!document.hidden)nextLogo()},7000);
}
document.addEventListener("click",function(e){var l=e.target.closest&&e.target.closest(".logo");if(l){nextLogo();startLogoLoop()}});

/* ---------- apply ---------- */
T.apply=function(id,silent){
 var th=byId(id)||byId("salon");
 document.documentElement.dataset.theme=th.id;
 var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=getComputedStyle(document.documentElement).getPropertyValue("--bg0").trim()||"#0a090e";
 T.lgi=0;paintLogo();applyIcons(th);startLogoLoop();
 if(window.reStars)window.reStars();
 T.listeners.forEach(function(f){try{f(th,silent)}catch(e){}});
};
T.choose=function(id){
 if(T.scope==="admin")LS("tb-atheme",id);else LS("tb-theme",id);
 T.apply(id);
};
T.refresh=function(){var id=T.effective();if(id!==(document.documentElement.dataset.theme||""))T.apply(id,true);else{T.listeners.forEach(function(f){try{f(T.current(),true)}catch(e){}})}};
T.setCfg=function(c){
 c=c||{};T.cfg={off:Array.isArray(c.off)?c.off:[],def:c.def==null?null:c.def,force:c.force==null?null:c.force};
 LS("tb-tcfg",JSON.stringify(T.cfg));T.refresh();
};
T.onChange=function(f){T.listeners.push(f)};
T.fx=function(){var m={};ALL.forEach(function(t){if(t.fx)m[t.id]=t.fx});return m};

/* extra canvas scenes used by the new themes (the engine in each page merges them) */
T.scenes=function(H){
 var rnd=H.rnd,cvl=H.cvl,still=H.still,S={};
 S.petals=function(){var P=[],cs=[];var mk=function(W,Hh,i){return{x:rnd(0,W),y:i?rnd(-20,Hh):-20,v:rnd(.5,1.4),sw:rnd(.4,1.1),p:rnd(0,6),r:rnd(0,6.28),vr:rnd(-.03,.03),s:rnd(5,10),c:Math.random()}};
  return{slow:1,init:function(W,Hh){cs=[cvl("--a1l"),cvl("--a1"),cvl("--a3")];P=Array.from({length:Math.min(36,Math.round(W/10))},function(){return mk(W,Hh,true)})},
  draw:function(x,W,Hh,t,k){x.clearRect(0,0,W,Hh);P.forEach(function(p){x.save();x.translate(p.x+Math.sin(t*p.sw+p.p)*20,p.y);x.rotate(p.r);x.globalAlpha=.55;x.fillStyle=cs[p.c*3|0];x.beginPath();x.ellipse(0,0,p.s,p.s*.55,0,0,6.283);x.fill();x.restore();if(!still){p.y+=p.v*k;p.r+=p.vr*k;if(p.y>Hh+20)Object.assign(p,mk(W,Hh,false))}});x.globalAlpha=1}}};
 S.snow=function(){var P=[];return{slow:1,init:function(W,Hh){P=Array.from({length:Math.min(90,Math.round(W/5))},function(){return{x:rnd(0,W),y:rnd(0,Hh),r:rnd(.8,3),v:rnd(.3,1.1),p:rnd(0,6)}})},
  draw:function(x,W,Hh,t,k){x.clearRect(0,0,W,Hh);x.fillStyle="#fff";P.forEach(function(p){x.globalAlpha=.35+p.r/5;x.beginPath();x.arc(p.x+Math.sin(t*.6+p.p)*10,p.y,p.r,0,6.283);x.fill();if(!still){p.y+=p.v*k;if(p.y>Hh+4){p.y=-4;p.x=rnd(0,W)}}});x.globalAlpha=1}}};
 S.bubbles=function(){var P=[],c1="#fff";var mk=function(W,Hh,i){return{x:rnd(0,W),y:i?rnd(0,Hh):Hh+20,r:rnd(3,14),v:rnd(.3,1),p:rnd(0,6)}};
  return{slow:1,init:function(W,Hh){c1=cvl("--a3");P=Array.from({length:Math.min(30,Math.round(W/14))},function(){return mk(W,Hh,true)})},
  draw:function(x,W,Hh,t,k){x.clearRect(0,0,W,Hh);x.lineWidth=1.2;P.forEach(function(p){var px=p.x+Math.sin(t*.7+p.p)*10;x.globalAlpha=.4;x.strokeStyle=c1;x.beginPath();x.arc(px,p.y,p.r,0,6.283);x.stroke();x.globalAlpha=.55;x.fillStyle="#fff";x.beginPath();x.arc(px-p.r*.35,p.y-p.r*.35,p.r*.2,0,6.283);x.fill();if(!still){p.y-=p.v*k;if(p.y<-20)Object.assign(p,mk(W,Hh,false))}});x.globalAlpha=1}}};
 S.aurora=function(){var c=[],st=[];return{slow:1,init:function(W,Hh){c=[cvl("--a1"),cvl("--a2"),cvl("--a3")];st=Array.from({length:Math.round(W*Hh/9000)},function(){return{x:rnd(0,W),y:rnd(0,Hh*.7),r:rnd(.4,1.3),p:rnd(0,6)}})},
  draw:function(x,W,Hh,t){x.clearRect(0,0,W,Hh);x.fillStyle="#fff";st.forEach(function(s){x.globalAlpha=.25+.5*Math.abs(Math.sin(t*.8+s.p));x.fillRect(s.x,s.y,s.r,s.r)});
   x.globalCompositeOperation="lighter";
   for(var b=0;b<3;b++){var g=x.createLinearGradient(0,0,0,Hh*.62);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(.45,c[b]);g.addColorStop(1,"rgba(0,0,0,0)");x.globalAlpha=.16;x.fillStyle=g;x.beginPath();x.moveTo(0,0);
    for(var px=0;px<=W;px+=20)x.lineTo(px,Hh*(.08+b*.07)+Math.sin(px*.012+t*.5+b*2)*Hh*.05);
    for(px=W;px>=0;px-=20)x.lineTo(px,Hh*(.46+b*.05)+Math.sin(px*.01+t*.4+b)*Hh*.06);
    x.closePath();x.fill()}
   x.globalCompositeOperation="source-over";x.globalAlpha=1}}};
 S.lines=function(){var L=[],c="#f00";return{slow:1,init:function(W,Hh){c=cvl("--a1");L=Array.from({length:22},function(){return{x:rnd(0,W),y:rnd(0,Hh),l:rnd(40,160),v:rnd(8,20),a:rnd(.08,.3)}})},
  draw:function(x,W,Hh,t,k){x.clearRect(0,0,W,Hh);x.strokeStyle=c;x.lineWidth=1.4;L.forEach(function(l){x.globalAlpha=l.a;x.beginPath();x.moveTo(l.x,l.y);x.lineTo(l.x,l.y+l.l);x.stroke();if(!still){l.y-=l.v*k*.6;if(l.y+l.l<0){l.y=Hh+10;l.x=rnd(0,W)}}});x.globalAlpha=1}}};
 return S;
};

window.TBT=T;
/* first paint, before the page renders */
document.documentElement.dataset.theme=T.effective();
document.addEventListener("DOMContentLoaded",function(){if(!document.getElementById("orbs")){var o=document.createElement("div");o.id="orbs";o.setAttribute("aria-hidden","true");o.innerHTML="<i></i><i></i><i></i>";document.body.insertBefore(o,document.body.firstChild)}T.apply(T.effective(),true)});
})();
