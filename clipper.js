(function(){
  const root=document.getElementById("clipRoot");if(!root)return;
  const css=document.createElement("style");css.textContent=`
.clp{text-align:center}
.clp-stage{position:relative;width:min(230px,70%);margin:6px auto 12px;touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
.clp-stage svg{width:100%;display:block;filter:drop-shadow(0 16px 24px rgba(0,0,0,.6))}
.clp-hair{position:absolute;inset:-20px;width:calc(100% + 40px);height:calc(100% + 40px);pointer-events:none}
.clp-stage.on #clpBody{animation:clpsh .06s linear infinite}
.clp-stage.on #clpTeethB{animation:clpt .05s linear infinite alternate}
.clp-stage.on #clpLed{fill:#3dff8f;filter:drop-shadow(0 0 6px #3dff8f)}
.clp-stage.on #clpKnob{transform:translateY(-34px)}
#clpKnob{transition:transform .15s}
@keyframes clpsh{0%{transform:translate(.8px,.4px)}50%{transform:translate(-.8px,-.4px)}100%{transform:translate(.4px,-.8px)}}
@keyframes clpt{to{transform:translateX(3.6px)}}
.clp-ctl{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:8px}
.clp-ctl button{padding:8px 14px;border-radius:999px;border:1px solid var(--line);background:none;color:var(--muted);font-weight:700;font-family:inherit}
.clp-ctl button.on{border-color:var(--a1);color:var(--a1l);background:rgba(var(--a1c),.12)}
.clp .hint{color:var(--muted);font-size:.82rem;margin:6px 0 0}`;
  document.head.appendChild(css);
  let teeth="",teeth2="";for(let i=0;i<12;i++){teeth+='<rect x="'+(66+i*7.4).toFixed(1)+'" y="16" width="5" height="16" rx="1"/>';teeth2+='<rect x="'+(69.7+i*7.4).toFixed(1)+'" y="24" width="5" height="14" rx="1"/>'}
  root.innerHTML='<div class="card clp"><h2>ماكينة الحلاقة</h2><p class="sub">اضغط باستمرار على الماكينة لتسمع صوتها الحقيقي، وقرّبها من رأس صديقك لمقلب ممتع.</p>'
  +'<div class="clp-stage" id="clpStage"><svg id="clpSvg" viewBox="0 0 220 420" aria-label="ماكينة حلاقة"><defs><linearGradient id="cb" x1="0" x2="1"><stop offset="0" stop-color="#15171c"/><stop offset=".35" stop-color="#3a3f48"/><stop offset=".6" stop-color="#23262c"/><stop offset="1" stop-color="#0e1014"/></linearGradient><linearGradient id="cm" x1="0" x2="1"><stop offset="0" stop-color="#8d949e"/><stop offset=".4" stop-color="#eef1f5"/><stop offset="1" stop-color="#7c838d"/></linearGradient></defs>'
  +'<g id="clpBody"><path d="M52 130Q52 108 74 108H146Q168 108 168 130V362Q168 396 134 396H86Q52 396 52 362Z" fill="url(#cb)" stroke="#555a63" stroke-width="1.2"/><path d="M60 112V78Q60 66 72 66H148Q160 66 160 78V112Z" fill="url(#cm)"/><rect x="64" y="30" width="92" height="40" rx="4" fill="#c7ced8"/><g fill="#8a919b">'+teeth+'</g><g id="clpTeethB" fill="#f4f6f9" stroke="#9aa1ab" stroke-width=".5">'+teeth2+'</g><rect x="52" y="150" width="116" height="9" fill="var(--a1,#d6283b)" opacity=".9"/><text x="110" y="196" text-anchor="middle" font-family="Orbitron,sans-serif" font-size="14" font-weight="800" fill="#e8ecf2" letter-spacing="3">BANGER</text><text x="110" y="214" text-anchor="middle" font-family="Orbitron,sans-serif" font-size="9" fill="#9aa1ab" letter-spacing="3">PRO 9000</text><circle id="clpLed" cx="110" cy="236" r="5" fill="#2a2f35"/><rect x="94" y="252" width="32" height="76" rx="16" fill="#0b0c10" stroke="#666" stroke-width="1.5"/><circle id="clpKnob" cx="110" cy="310" r="11" fill="#d0d4db" stroke="#888"/><g stroke="#000" stroke-opacity=".35" stroke-width="2"><path d="M70 346H150M70 356H150M70 366H150"/></g></g></svg><canvas class="clp-hair" id="clpHair"></canvas></div>'
  +'<div class="clp-ctl" id="clpModes"></div><div class="clp-ctl"><button id="clpLatch">تشغيل مستمر</button></div><p class="hint">للمزاح فقط. ارفع صوت جهازك للحصول على أفضل تجربة.</p></div>';
  const PRE={classic:["كلاسيك",118,1],pro:["برو",168,.8],trimmer:["ترمر",245,1.2]};let mode="classic",ctx=null,eng=null,latched=false,isOn=false,vib=null;
  const st=document.getElementById("clpStage"),cv=document.getElementById("clpHair"),cx=cv.getContext("2d"),latch=document.getElementById("clpLatch"),modes=document.getElementById("clpModes");
  const vol=()=>{try{const j=JSON.parse(localStorage.getItem("tb-snd")||"{}");return typeof j.vol==="number"?j.vol:.7}catch(e){return .7}};
  function noiseBuf(){const n=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return n}
  function start(){
    if(eng)return;if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==="suspended")ctx.resume();
    const t=ctx.currentTime,f0=PRE[mode][1],nzv=PRE[mode][2],RAT=[1,2,.5];
    const out=ctx.createGain();out.gain.setValueAtTime(.0001,t);out.gain.exponentialRampToValueAtTime(Math.max(.06,vol()*.95),t+.22);
    const comp=ctx.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=8;out.connect(comp);comp.connect(ctx.destination);
    const lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=1700;lp.Q.value=.9;const hum=ctx.createGain();hum.gain.value=.5;lp.connect(hum);hum.connect(out);
    const types=["sawtooth","square","triangle"],gains=[.55,.22,.5],os=[];
    types.forEach((ty,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=ty;g.gain.value=gains[i];o.frequency.setValueAtTime(f0*.3*RAT[i],t);o.frequency.exponentialRampToValueAtTime(f0*RAT[i],t+.28);o.connect(g);g.connect(lp);os.push(o)});
    const wob=ctx.createOscillator();wob.frequency.value=5.4;const wg=ctx.createGain();wg.gain.value=f0*.012;wob.connect(wg);wg.connect(os[0].frequency);wg.connect(os[1].frequency);
    const nz=ctx.createBufferSource();nz.buffer=noiseBuf();nz.loop=true;
    const bp=ctx.createBiquadFilter();bp.type="bandpass";bp.frequency.value=3600;bp.Q.value=.8;const ng=ctx.createGain();ng.gain.value=.035*nzv;
    const lfo=ctx.createOscillator();lfo.type="sine";lfo.frequency.setValueAtTime(f0*.3,t);lfo.frequency.exponentialRampToValueAtTime(f0,t+.28);const lg=ctx.createGain();lg.gain.value=.035*nzv;lfo.connect(lg);lg.connect(ng.gain);
    nz.connect(bp);bp.connect(ng);ng.connect(out);
    const hp=ctx.createBiquadFilter();hp.type="highpass";hp.frequency.value=5200;const hg=ctx.createGain();hg.gain.value=.02;nz.connect(hp);hp.connect(hg);hg.connect(out);
    const all=[...os,wob,nz,lfo];all.forEach(n=>n.start(t));
    eng={out,os,lfo,ng,f0,nzv,all,RAT};
  }
  function load(x){if(!eng)return;const t=ctx.currentTime,k=1-x*.12;eng.os.forEach((o,i)=>o.frequency.setTargetAtTime(eng.f0*eng.RAT[i]*k,t,.08));eng.lfo.frequency.setTargetAtTime(eng.f0*k,t,.08);eng.ng.gain.setTargetAtTime(.035*eng.nzv*(1+x*.9),t,.08)}
  function stopSnd(){
    if(!eng)return;const e=eng;eng=null;const t=ctx.currentTime;
    e.out.gain.cancelScheduledValues(t);e.out.gain.setValueAtTime(Math.max(.0002,e.out.gain.value),t);e.out.gain.exponentialRampToValueAtTime(.0001,t+.45);
    e.os.forEach((o,i)=>{o.frequency.cancelScheduledValues(t);o.frequency.exponentialRampToValueAtTime(Math.max(20,e.f0*e.RAT[i]*.25),t+.45)});
    e.lfo.frequency.exponentialRampToValueAtTime(Math.max(20,e.f0*.25),t+.45);
    setTimeout(()=>e.all.forEach(n=>{try{n.stop()}catch(x){}}),520);
  }
  /* شعر متطاير */
  let P=[],raf=0;
  function sizeCv(){cv.width=cv.clientWidth;cv.height=cv.clientHeight}
  function burst(n){const w=cv.width,h=cv.height;for(let i=0;i<n;i++)P.push({x:w*.5+(Math.random()-.5)*w*.38,y:h*.1,vx:(Math.random()-.5)*3.4,vy:-Math.random()*1.5,l:1,len:6+Math.random()*10,r:Math.random()*6.28,c:["#2b1d14","#4a3222","#1c1410","#6b4a2e"][Math.random()*4|0]});if(!raf)raf=requestAnimationFrame(tickH)}
  function tickH(){
    cx.clearRect(0,0,cv.width,cv.height);
    if(isOn&&Math.random()<.55)burst(1);
    P=P.filter(p=>p.l>0);P.forEach(p=>{p.vy+=.12;p.x+=p.vx;p.y+=p.vy;p.l-=.012;p.r+=.08;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.globalAlpha=Math.max(0,p.l);cx.strokeStyle=p.c;cx.lineWidth=1.4;cx.lineCap="round";cx.beginPath();cx.moveTo(-p.len/2,0);cx.quadraticCurveTo(0,-p.len/3,p.len/2,0);cx.stroke();cx.restore()});
    raf=(P.length||isOn)?requestAnimationFrame(tickH):0;
  }
  function turnOn(){if(isOn)return;isOn=true;st.classList.add("on");start();sizeCv();if(!raf)raf=requestAnimationFrame(tickH);if(navigator.vibrate)vib=setInterval(()=>navigator.vibrate(34),52)}
  function turnOff(){if(!isOn||latched)return;isOn=false;st.classList.remove("on");stopSnd();if(vib){clearInterval(vib);vib=null;if(navigator.vibrate)navigator.vibrate(0)}}
  let down=false,px=0,py=0;
  st.addEventListener("pointerdown",e=>{down=true;try{st.setPointerCapture(e.pointerId)}catch(x){}px=e.clientX;py=e.clientY;turnOn()});
  st.addEventListener("pointermove",e=>{if(!isOn)return;const d=Math.hypot(e.clientX-px,e.clientY-py);px=e.clientX;py=e.clientY;load(Math.min(1,d/16));if(d>3)burst(2)});
  ["pointerup","pointercancel"].forEach(ev=>st.addEventListener(ev,()=>{down=false;load(0);turnOff()}));
  st.addEventListener("contextmenu",e=>e.preventDefault());
  latch.onclick=()=>{latched=!latched;latch.classList.toggle("on",latched);if(latched)turnOn();else turnOff()};
  Object.keys(PRE).forEach(k=>{const b=document.createElement("button");b.textContent=PRE[k][0];if(k===mode)b.classList.add("on");b.onclick=()=>{mode=k;[...modes.children].forEach(x=>x.classList.toggle("on",x===b));if(isOn){stopSnd();start()}};modes.appendChild(b)});
  document.addEventListener("visibilitychange",()=>{if(document.hidden){latched=false;latch.classList.remove("on");turnOff()}});
  setInterval(()=>{if(isOn&&!st.offsetParent){latched=false;latch.classList.remove("on");turnOff()}},600);
})();
