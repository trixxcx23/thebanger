/* THEBANGER chat engine, shared by index.html (customer) and admin.html.
   Bubbles, reply (swipe or menu), edit (10 min), delete for me / for everyone (5 min), growing composer. */
(function(){
"use strict";
var EDIT_MS=600000,DEL_MS=300000,SWIPE=56;
var CSS=[
'.cx-box{display:flex;flex-direction:column;gap:3px}',
'.cx-r{position:relative;display:flex;align-items:center;gap:4px;max-width:100%}',
'.cx-r.me{justify-content:flex-end}.cx-r.ot{justify-content:flex-start}',
'.cx-b{max-width:min(78%,430px);padding:8px 12px 5px;border-radius:18px;line-height:1.65;word-break:break-word;overflow-wrap:anywhere;font-size:.95rem;touch-action:pan-y;transition:transform .2s;animation:cxin .25s ease-out;box-shadow:0 3px 12px rgba(0,0,0,.22)}',
'.cx-r.me .cx-b{background:linear-gradient(135deg,var(--a1d),var(--a2));color:#fff;border-end-end-radius:6px}',
'.cx-r.ot .cx-b{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);border-end-start-radius:6px}',
'.cx-r.sys .cx-b{background:rgba(var(--a1c),.14);border:1px solid rgba(var(--a1c),.4)}',
'.cx-t{white-space:pre-wrap}',
'.cx-r.del .cx-t{font-style:italic;opacity:.6}',
'.cx-m{font-size:.66rem;opacity:.65;margin-top:2px;text-align:end;white-space:nowrap}',
'.cx-q{display:block;border-inline-start:3px solid var(--a1l);background:rgba(0,0,0,.24);border-radius:10px;padding:4px 9px;margin:0 0 5px;cursor:pointer;text-align:start}',
'.cx-q b{display:block;color:var(--a1l);font-size:.74rem}',
'.cx-q span{display:block;font-size:.8rem;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:230px}',
'.cx-dots{flex:none;width:28px;height:28px;border-radius:50%;border:0;background:transparent;color:var(--muted);display:grid;place-items:center;opacity:.5;padding:0;cursor:pointer;transition:opacity .15s,background .15s}',
'.cx-dots svg{width:16px;height:16px;fill:currentColor}',
'.cx-r:hover .cx-dots,.cx-dots:focus-visible{opacity:1;background:rgba(255,255,255,.08)}',
'.cx-sw{position:absolute;top:50%;margin-top:-14px;width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,.16);display:grid;place-items:center;opacity:0;pointer-events:none}',
'.cx-sw svg{width:16px;height:16px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.cx-r.flash .cx-b{animation:cxfl 1.2s}',
'@keyframes cxin{from{opacity:0;transform:translateY(8px) scale(.97)}to{opacity:1;transform:none}}',
'@keyframes cxfl{0%,60%{box-shadow:0 0 0 3px rgba(var(--a1c),.7)}100%{box-shadow:0 3px 12px rgba(0,0,0,.22)}}',
'.cx-menu{position:fixed;z-index:400;min-width:170px;padding:6px;border-radius:16px;background:rgba(10,12,24,.94);border:1px solid rgba(255,255,255,.14);box-shadow:0 16px 40px rgba(0,0,0,.5);animation:cxin .15s}',
'.cx-menu button{display:flex;align-items:center;gap:10px;width:100%;padding:11px 12px;border:0;background:none;color:var(--text);font-family:inherit;font-weight:700;font-size:.9rem;border-radius:10px;text-align:start;cursor:pointer}',
'.cx-menu button:hover,.cx-menu button:active{background:rgba(255,255,255,.09)}',
'.cx-menu .dg{color:#ff8da0}',
'.cx-menu svg{width:17px;height:17px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.cx-bar{display:flex;align-items:center;gap:10px;padding:8px 14px;border-top:1px solid rgba(255,255,255,.1);background:rgba(var(--a1c),.08)}',
'.cx-bar[hidden]{display:none}',
'.cx-bar i{width:3px;align-self:stretch;border-radius:3px;background:var(--a1l)}',
'.cx-bar div{flex:1;min-width:0}',
'.cx-bar b{display:block;font-size:.76rem;color:var(--a1l)}',
'.cx-bar span{display:block;font-size:.82rem;opacity:.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.cx-bar button{flex:none;width:30px;height:30px;border-radius:50%;border:0;background:rgba(255,255,255,.1);color:var(--text);font-size:1rem;cursor:pointer}',
/* composer: send button on the right, no scrollbar arrows, grows while typing */
'html body .chf,html body .cf{display:flex!important;flex-direction:row;align-items:flex-end!important;gap:10px}',
'html body .chf>button,html body .cf>button{order:-1;flex:none}',
'html body .chf textarea,html body .cf textarea,html body #ci{flex:1;min-width:0;min-height:46px;max-height:150px;overflow-y:hidden;resize:none;line-height:1.6;scrollbar-width:none}',
'html body .chf textarea::-webkit-scrollbar,html body .cf textarea::-webkit-scrollbar{display:none}',
'html[dir=rtl] body .chf>button svg,html[dir=rtl] body .cf>button svg{transform:scaleX(-1)}',
'.cx-m .ed::before{content:" \u00b7 "}',
'html body .chf textarea,html body .cf textarea,html body #ci{border-radius:24px!important;padding:12px 18px!important;background:rgba(255,255,255,.06)!important;border:1px solid rgba(255,255,255,.2)!important;color:var(--text);font-family:inherit}',
'html body .chf textarea:focus,html body .cf textarea:focus,html body #ci:focus{outline:0;border-color:var(--a1)!important;box-shadow:0 0 0 3px rgba(var(--a1c),.2)}',
'html body .cf>button,html body .cf #cs{width:48px!important;height:48px!important;border-radius:50%!important;border:0!important;padding:0!important;display:grid;place-items:center;background:linear-gradient(135deg,var(--a1),var(--a2))!important;color:#fff!important;box-shadow:0 6px 16px rgba(var(--a1c),.4)}',
'html body .cf>button svg{width:22px;height:22px}'
].join('\n');
var st=document.createElement("style");st.id="cx-style";st.textContent=CSS;document.head.appendChild(st);

var I_DOTS='<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
var I_REPLY='<svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 016 6v3"/></svg>';
var I_EDIT='<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.500 3.500a2.100 2.100 0 013 3L7 19l-4 1 1-4z"/></svg>';
var I_DEL='<svg viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>';
var I_ALL='<svg viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11l4 4M14 11l-4 4"/></svg>';

function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function closeMenus(){var m=document.querySelectorAll(".cx-menu");for(var i=0;i<m.length;i++)m[i].remove()}
document.addEventListener("click",function(e){if(!e.target.closest||!e.target.closest(".cx-menu,.cx-dots"))closeMenus()});
addEventListener("scroll",closeMenus,true);
addEventListener("resize",closeMenus);

function jump(box,id){
  var rows=box.querySelectorAll(".cx-r"),row=null;for(var i=0;i<rows.length;i++)if(rows[i].dataset.id===id){row=rows[i];break}
  if(!row)return;row.scrollIntoView({block:"center",behavior:"smooth"});row.classList.add("flash");setTimeout(function(){row.classList.remove("flash")},1300);
}

function openMenu(anchor,m,o){
  closeMenus();var age=Date.now()-m.ts,mine=o.mine(m),items=[];
  if(!m.del)items.push([I_REPLY,"رد",function(){o.actions.reply(m)}]);
  if(mine&&!m.del&&!m.sys&&age<EDIT_MS)items.push([I_EDIT,"تعديل",function(){o.actions.edit(m)}]);
  items.push([I_DEL,"حذف لدي",function(){o.actions.del(m,"me")},1]);
  if(mine&&!m.del&&age<DEL_MS)items.push([I_ALL,"حذف للجميع",function(){o.actions.del(m,"all")},1]);
  var menu=el("div","cx-menu");
  items.forEach(function(it){var b=el("button",it[3]?"dg":"");b.type="button";b.innerHTML=it[0];b.appendChild(el("span","",it[1]));b.onclick=function(e){e.stopPropagation();closeMenus();it[2]()};menu.appendChild(b)});
  document.body.appendChild(menu);
  var r=anchor.getBoundingClientRect(),w=menu.offsetWidth,h=menu.offsetHeight,vw=innerWidth,vh=innerHeight;
  var left=Math.min(Math.max(8,r.left+r.width/2-w/2),vw-w-8),top=r.bottom+6;if(top+h>vh-8)top=Math.max(8,r.top-h-6);
  menu.style.left=left+"px";menu.style.top=top+"px";
}

function swipe(row,bubble,m,cb){
  var sx=0,sy=0,dx=0,mode=0,arrow=el("div","cx-sw");arrow.innerHTML=I_REPLY;row.appendChild(arrow);
  bubble.addEventListener("touchstart",function(e){if(e.touches.length!==1)return;sx=e.touches[0].clientX;sy=e.touches[0].clientY;dx=0;mode=0;bubble.style.transition="none"},{passive:true});
  bubble.addEventListener("touchmove",function(e){
    var x=e.touches[0].clientX-sx,y=e.touches[0].clientY-sy;
    if(mode===0){if(Math.abs(x)>10&&Math.abs(x)>Math.abs(y)*1.4)mode=1;else if(Math.abs(y)>10)mode=2}
    if(mode!==1)return;if(e.cancelable)e.preventDefault();
    dx=Math.max(-72,Math.min(72,x));bubble.style.transform="translateX("+dx+"px)";
    arrow.style.opacity=Math.min(1,Math.abs(dx)/SWIPE);arrow.style[dx>0?"left":"right"]="6px";arrow.style[dx>0?"right":"left"]="auto";
  },{passive:false});
  function end(){
    bubble.style.transition="transform .2s";bubble.style.transform="";arrow.style.opacity=0;
    if(mode===1&&Math.abs(dx)>=SWIPE){if(navigator.vibrate)navigator.vibrate(12);cb(m)}
    mode=0;dx=0;
  }
  bubble.addEventListener("touchend",end);bubble.addEventListener("touchcancel",end);
}

var TBChat={
  limits:{edit:EDIT_MS,del:DEL_MS},
  /* o: {me:"c"|"a", hide:"hideC"|"hideA", key:chatId, names:{me,other}, texts:{deleted,edited}, fmtTime(ts), dkey(ts), fmtDate(key), actions:{reply,edit,del}} */
  render:function(box,msgs,o){
    var stick=box._key!==o.key||!box._init||(box.scrollHeight-box.scrollTop-box.clientHeight<150);
    box._key=o.key;box._init=1;closeMenus();box.innerHTML="";box.classList.add("cx-box");
    o.mine=o.mine||function(m){return m.from===o.me};
    var ld="",shown=0;
    msgs.forEach(function(m){
      if(m[o.hide])return;shown++;
      var d=o.dkey(m.ts);if(d!==ld){ld=d;box.appendChild(el("div","dsep",o.fmtDate(d)))}
      var mine=o.mine(m),row=el("div","cx-r "+(mine?"me":"ot")+(m.sys?" sys":"")+(m.del?" del":""));row.dataset.id=m.id||"";
      var b=el("div","cx-b");
      if(m.reply&&!m.del){var q=el("div","cx-q"),who=el("b","",m.reply.from===o.me?o.names.me:o.names.other),tx=el("span","",m.reply.text||"…");q.appendChild(who);q.appendChild(tx);q.onclick=function(){jump(box,m.reply.id)};b.appendChild(q)}
      b.appendChild(el("div","cx-t",m.del?o.texts.deleted:m.text));
      var meta=el("div","cx-m",o.fmtTime(m.ts));if(m.edited&&!m.del)meta.appendChild(el("span","ed",o.texts.edited));b.appendChild(meta);
      var dots=el("button","cx-dots");dots.type="button";dots.innerHTML=I_DOTS;dots.setAttribute("aria-label","more");
      dots.onclick=function(e){e.stopPropagation();openMenu(dots,m,o)};
      if(mine){row.appendChild(dots);row.appendChild(b)}else{row.appendChild(b);row.appendChild(dots)}
      if(!m.del)swipe(row,b,m,o.actions.reply);
      box.appendChild(row);
    });
    if(stick)box.scrollTop=box.scrollHeight;
    return shown;
  },
  /* composer: reply / edit banner above the input row, and a textarea that grows without scrollbar arrows */
  composer:function(o){
    var ta=o.ta,form=ta.parentNode,bar=el("div","cx-bar");bar.hidden=true;
    bar.innerHTML='<i></i><div><b></b><span></span></div>';var x=el("button","","\u2715");x.type="button";bar.appendChild(x);
    form.parentNode.insertBefore(bar,form);
    var C={reply:null,edit:null};
    function grow(){ta.style.height="auto";var h=Math.min(ta.scrollHeight,150);ta.style.height=h+"px";ta.style.overflowY=ta.scrollHeight>150?"auto":"hidden"}
    function paint(){
      var m=C.reply||C.edit;bar.hidden=!m;if(!m)return;
      bar.querySelector("b").textContent=C.edit?o.texts.editing:(o.texts.replyTo+" "+(m.from===o.me?o.names.me:o.names.other));
      bar.querySelector("span").textContent=(m.del?"":m.text||"").slice(0,90);
    }
    C.setReply=function(m){C.edit=null;C.reply=m;paint();ta.focus()};
    C.setEdit=function(m){C.reply=null;C.edit=m;ta.value=m.text;grow();paint();ta.focus()};
    C.reset=function(){C.reply=null;C.edit=null;ta.value="";ta.style.height="";ta.style.overflowY="hidden";paint()};
    C.payload=function(){return C.reply?{id:C.reply.id,from:C.reply.from,text:(C.reply.del?"":(C.reply.text||"")).slice(0,100)}:null};
    x.onclick=function(){if(C.edit)C.reset();else{C.reply=null;paint()}};
    ta.addEventListener("input",grow);
    return C;
  }
};
window.TBChat=TBChat;
})();
