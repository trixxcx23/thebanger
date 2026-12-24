window.TB_THEMES=[{id:"salon",ar:"صالون كلاسيك",en:"Classic Salon",pv:"repeating-linear-gradient(-45deg,#d6283b 0 8px,#f4efe3 8px 16px,#2a5bd7 16px 24px,#f4efe3 24px 32px)",tm:"font-family:Bangers;color:#fff"},{id:"barber",ar:"صالون ساكن",en:"Still Barbershop",pv:"repeating-linear-gradient(-45deg,#1b5e44 0 8px,#f4efe3 8px 16px,#b8742c 16px 24px,#f4efe3 24px 32px)",tm:"font-family:Rye;color:#f6d9a6"},{id:"",ar:"فضاء",en:"Space",pv:"linear-gradient(135deg,#1b0f4a,#4b1d8f 55%,#c2268a)",tm:"font-family:Audiowide;color:#cfe3ff"},{id:"cyan",ar:"مدينة نيون",en:"Neon City",pv:"linear-gradient(180deg,#050c22,#0a1838 60%,#1fa5b8)",tm:"font-family:Monoton;color:#ffd2f1"},{id:"sunset",ar:"سينث ويف",en:"Synthwave",pv:"linear-gradient(180deg,#240a4a,#ff4f8b 58%,#ff9a3d 60%,#12031f 60%)",tm:"font-family:Righteous;color:#ffe066"},{id:"matrix",ar:"ماتريكس",en:"Matrix",pv:"repeating-linear-gradient(90deg,#03140b 0 6px,#0f7a3a 6px 7px)",tm:"font-family:VT323;color:#7dffb0"},{id:"gold",ar:"ذهب ملكي",en:"Royal Gold",pv:"radial-gradient(circle at 30% 30%,#f5c451,#2a1e08 70%)",tm:"font-family:'Cinzel Decorative';color:#fff1c4"},{id:"red",ar:"جحيم",en:"Inferno",pv:"linear-gradient(0deg,#ff5a14,#240808 75%)",tm:"font-family:'Black Ops One';color:#ffd27a"},{id:"frost",ar:"جليد",en:"Frost",pv:"linear-gradient(180deg,#0a2540,#2a6fa0 60%,#d6f3ff)",tm:"font-family:'Julius Sans One';color:#ffffff"},{id:"sakura",ar:"ساكورا",en:"Sakura",pv:"radial-gradient(circle at 70% 30%,#e0314f,#2a0c1a 65%)",tm:"font-family:'Rock Salt';color:#ffc2d1"},{id:"arcade",ar:"أركيد",en:"Arcade",pv:"linear-gradient(135deg,#12084a,#6a3dff 55%,#ff2e97)",tm:"font-family:'Press Start 2P';color:#ffe600"},{id:"ocean",ar:"محيط",en:"Ocean",pv:"linear-gradient(180deg,#0a6a9a,#043552 70%,#01101c)",tm:"font-family:Pacifico;color:#a6ecff"},{id:"forest",ar:"غابة سحرية",en:"Enchanted Forest",pv:"radial-gradient(circle at 25% 20%,#6fdc6a,#0b2412 70%)",tm:"font-family:'Uncial Antiqua';color:#c6f5b0"}];
(function engine(){
  const $c=document.getElementById("rain"),x=$c.getContext("2d"),still=matchMedia("(prefers-reduced-motion:reduce)").matches;
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const cvl=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim()||"#fff";
  const spr=(r,st)=>{const c=document.createElement("canvas");c.width=c.height=r*2;const g=c.getContext("2d"),gr=g.createRadialGradient(r,r,0,r,r,r);st.forEach(s=>gr.addColorStop(s[0],s[1]));g.fillStyle=gr;g.fillRect(0,0,r*2,r*2);return c};
  const S={};
  S.none=()=>({stat:1,draw(x,W,H){x.clearRect(0,0,W,H)}});
  S.space=()=>{let st=[],sh=null;return{
    init(W,H){st=Array.from({length:Math.round(W*H/6500)},()=>{const z=Math.random();return{x:rnd(0,W),y:rnd(0,H),r:.4+z*1.4,z,p:rnd(0,6.28),sp:rnd(.4,1.8),c:["#ffffff",cvl("--sa"),cvl("--sb"),"#ffffff"][Math.random()*4|0]}})},
    draw(x,W,H,t){x.clearRect(0,0,W,H);
      st.forEach(s=>{x.globalAlpha=.3+.7*(.5+.5*Math.sin(t*s.sp+s.p));x.fillStyle=s.c;x.beginPath();x.arc(s.x,s.y,s.r,0,6.283);x.fill();if(!still){s.y+=.03+s.z*.1;if(s.y>H+2){s.y=-2;s.x=rnd(0,W)}}});
      x.globalAlpha=1;
      if(!still){
        if(!sh&&Math.random()<.004)sh={x:rnd(W*.2,W),y:rnd(0,H*.35),vx:-rnd(7,11),vy:rnd(3,5),l:1};
        if(sh){const e=[sh.x-sh.vx*7,sh.y-sh.vy*7],g=x.createLinearGradient(sh.x,sh.y,e[0],e[1]);g.addColorStop(0,"rgba(255,255,255,"+sh.l+")");g.addColorStop(1,"rgba(255,255,255,0)");x.strokeStyle=g;x.lineWidth=1.6;x.beginPath();x.moveTo(sh.x,sh.y);x.lineTo(e[0],e[1]);x.stroke();sh.x+=sh.vx;sh.y+=sh.vy;sh.l-=.012;if(sh.l<=0)sh=null}
      }}}};
  S.matrix=()=>{let cols=0,dr=[];const F=16,ch="01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ";return{slow:1,
    init(W){cols=Math.ceil(W/F);dr=Array.from({length:cols},()=>({y:rnd(-40,0),v:rnd(.4,1.2)}))},
    draw(x,W,H,t,k){
      x.globalCompositeOperation="destination-out";x.fillStyle="rgba(0,0,0,.16)";x.fillRect(0,0,W,H);x.globalCompositeOperation="source-over";x.font=F+"px monospace";
      for(let i=0;i<cols;i++){const d=dr[i],px=i*F,py=d.y*F;
        x.fillStyle="rgba(200,255,220,.95)";x.fillText(ch[Math.random()*ch.length|0],px,py);
        x.fillStyle="rgba(0,255,120,.55)";x.fillText(ch[Math.random()*ch.length|0],px,py-F);
        if(!still){d.y+=d.v*k;if(d.y*F>H&&Math.random()>.975)d.y=0}}}}};
  S.city=()=>{let B=[],D=[],fl=0;return{slow:1,
    init(W,H){B=[];let x0=-10;while(x0<W){const w=rnd(34,80),h=rnd(H*.12,H*.38),n=Math.floor(w/9)*Math.floor(h/12);B.push({x:x0,w,h,win:Array.from({length:n},()=>({on:Math.random()<.35,p:rnd(0,6),c:["#7fe9ff","#ff6ad5","#ffd27a"][Math.random()*3|0]})),neon:Math.random()<.3?["#ff3fb4","#3fe0ff"][Math.random()*2|0]:null});x0+=w+rnd(2,8)}
      D=Array.from({length:Math.min(110,Math.round(W/5))},()=>({x:rnd(0,W),y:rnd(0,H),l:rnd(10,22),v:rnd(14,24)}))},
    draw(x,W,H,t,k){x.clearRect(0,0,W,H);
      B.forEach(b=>{const y0=H-b.h,cols=Math.floor(b.w/9);x.fillStyle="#050816";x.fillRect(b.x,y0,b.w,b.h);
        if(b.neon){x.strokeStyle=b.neon;x.globalAlpha=.28;x.lineWidth=7;x.beginPath();x.moveTo(b.x,y0);x.lineTo(b.x+b.w,y0);x.stroke();x.globalAlpha=1;x.lineWidth=2;x.beginPath();x.moveTo(b.x,y0);x.lineTo(b.x+b.w,y0);x.stroke()}
        b.win.forEach((w,i)=>{if(!w.on)return;x.globalAlpha=.35+.35*Math.sin(t*1.2+w.p);x.fillStyle=w.c;x.fillRect(b.x+4+(i%cols)*9,y0+6+Math.floor(i/cols)*12,4,6)});x.globalAlpha=1});
      const g=x.createLinearGradient(0,H-70,0,H);g.addColorStop(0,"rgba(255,60,180,0)");g.addColorStop(1,"rgba(60,220,255,.28)");x.fillStyle=g;x.fillRect(0,H-70,W,70);
      x.strokeStyle="rgba(170,225,255,.35)";x.lineWidth=1;x.beginPath();
      D.forEach(d=>{x.moveTo(d.x,d.y);x.lineTo(d.x-d.l*.18,d.y+d.l);if(!still){d.y+=d.v*k;d.x-=d.v*.18*k;if(d.y>H){d.y=-20;d.x=rnd(0,W+40)}}});x.stroke();
      if(!still){if(Math.random()<.006)fl=.16;if(fl>0){x.fillStyle="rgba(200,220,255,"+fl+")";x.fillRect(0,0,W,H);fl-=.02}}}}};
  S.synth=()=>({slow:1,draw(x,W,H,t){x.clearRect(0,0,W,H);
    const hz=H*.6,R=Math.min(W,H)*.2,cx=W/2,cy=hz-R*.1;
    x.save();x.beginPath();x.arc(cx,cy,R,Math.PI,0);x.lineTo(cx+R,hz);x.lineTo(cx-R,hz);x.closePath();x.clip();
    const g=x.createLinearGradient(0,cy-R,0,hz);g.addColorStop(0,"#ffe066");g.addColorStop(.5,"#ff7a45");g.addColorStop(1,"#e11d74");x.fillStyle=g;x.fillRect(cx-R,cy-R,2*R,2*R);
    x.fillStyle="#12031f";for(let i=0;i<6;i++){const h=7-i;x.fillRect(cx-R,hz-(i+1)*R*.15-h/2,2*R,h)}x.restore();
    x.fillStyle="#1a0638";x.strokeStyle="rgba(255,79,200,.7)";x.lineWidth=1.5;x.beginPath();x.moveTo(0,hz);
    for(let px=0;px<=W;px+=14)x.lineTo(px,hz-(Math.abs(Math.sin(px*.011+1))*46+Math.abs(Math.sin(px*.029))*24));
    x.lineTo(W,hz);x.closePath();x.fill();x.stroke();
    const f=x.createLinearGradient(0,hz,0,H);f.addColorStop(0,"#1c0536");f.addColorStop(1,"#08010f");x.fillStyle=f;x.fillRect(0,hz,W,H-hz);
    const off=still?0:(t*.4)%1;
    [[3,.22],[1.2,.7]].forEach(([lw,al])=>{x.strokeStyle="rgba(255,70,190,"+al+")";x.lineWidth=lw;x.beginPath();
      for(let i=-14;i<=14;i++){x.moveTo(cx+i*9,hz);x.lineTo(cx+i*W*.17,H)}
      for(let k=0;k<16;k++){const p=(k+off)/16,y=hz+(H-hz)*p*p;x.moveTo(0,y);x.lineTo(W,y)}
      x.stroke()})}});
  S.gold=()=>{let P=[],bk=spr(32,[[0,"rgba(255,226,140,1)"],[1,"rgba(255,200,90,0)"]]);return{slow:1,
    init(W,H){P=Array.from({length:W<500?26:40},()=>({x:rnd(0,W),y:rnd(0,H),r:rnd(4,24),v:rnd(.1,.45),a:rnd(.1,.34),p:rnd(0,6)}))},
    draw(x,W,H,t,k){x.clearRect(0,0,W,H);
      for(let i=0;i<2;i++){const ox=((t*14+i*W*.6)%(W*1.6))-W*.3,g=x.createLinearGradient(ox,0,ox+160,H);g.addColorStop(0,"rgba(255,220,130,0)");g.addColorStop(.5,"rgba(255,220,130,.08)");g.addColorStop(1,"rgba(255,220,130,0)");x.fillStyle=g;x.beginPath();x.moveTo(ox,0);x.lineTo(ox+120,0);x.lineTo(ox+120-H*.35,H);x.lineTo(ox-H*.35,H);x.closePath();x.fill()}
      P.forEach(p=>{x.globalAlpha=p.a*(.6+.4*Math.sin(t*.8+p.p));x.drawImage(bk,p.x-p.r,p.y-p.r,p.r*2,p.r*2);if(!still){p.y-=p.v*k;p.x+=Math.sin(t*.5+p.p)*.3;if(p.y<-30){p.y=H+30;p.x=rnd(0,W)}}});
      x.globalAlpha=1;x.strokeStyle="rgba(255,236,170,.9)";x.lineWidth=1.2;
      for(let i=0;i<8;i++){const px=(Math.sin(i*91.7)*.5+.5)*W,py=(Math.sin(i*37.1)*.5+.5)*H,s=Math.sin(((t*.5+i*.13)%1)*Math.PI)*8;if(s>.5){x.beginPath();x.moveTo(px-s,py);x.lineTo(px+s,py);x.moveTo(px,py-s);x.lineTo(px,py+s);x.stroke()}}}}};
  S.ember=()=>{let E=[],sp=spr(16,[[0,"rgba(255,235,170,1)"],[.3,"rgba(255,140,40,.9)"],[1,"rgba(255,60,0,0)"]]);const mk=(W,H,ini)=>({x:rnd(0,W),y:ini?rnd(0,H):H+10,v:rnd(.6,2),s:rnd(6,14),sw:rnd(.5,2),p:rnd(0,6),l:ini?rnd(.3,1):1,d:rnd(.003,.007)});return{slow:1,
    init(W,H){E=Array.from({length:W<500?30:60},()=>mk(W,H,true))},
    draw(x,W,H,t,k){x.clearRect(0,0,W,H);
      E.forEach(e=>{e.l-=e.d*k;if(e.l<=0||e.y<-10)Object.assign(e,mk(W,H,false));const a=Math.max(0,e.l),s=e.s*(.5+a*.6);x.globalAlpha=a;x.drawImage(sp,e.x+Math.sin(t*e.sw+e.p)*14-s/2,e.y-s/2,s,s);if(!still)e.y-=e.v*k});
      x.globalAlpha=1}}};
  S.salon=()=>{let Hs=[],sn=[],gl=spr(12,[[0,"rgba(255,230,170,.95)"],[1,"rgba(255,190,90,0)"]]);const cols=["#e6c27a","#c0562b","#cfd3d8","#9a6a3a","#f1e3c2"];
    const mk=(W,H,ini)=>({x:rnd(0,W),y:ini?rnd(-20,H):-20,v:rnd(.5,1.5),sw:rnd(.4,1.2),p:rnd(0,6),r:rnd(0,6.28),vr:rnd(-.02,.02),l:rnd(8,18),c:cols[Math.random()*cols.length|0],a:rnd(.35,.7)});
    return{slow:1,
    init(W,H){Hs=Array.from({length:Math.min(40,Math.round(W/9))},()=>mk(W,H,true));sn=[]},
    draw(x,W,H,t,k){x.clearRect(0,0,W,H);
      const n=Math.ceil(H/34);
      for(let side=0;side<2;side++){const bx=side?W-7:7;for(let i=0;i<n;i++){const by=14+i*34,on=((i+Math.floor(t*3))%3)!==0;x.globalAlpha=on?1:.3;x.drawImage(gl,bx-10,by-10,20,20);x.fillStyle=on?"#fff3cf":"#6b5a3a";x.beginPath();x.arc(bx,by,2.6,0,6.283);x.fill()}}
      Hs.forEach(h=>{x.save();x.translate(h.x+Math.sin(t*h.sw+h.p)*18,h.y);x.rotate(h.r);x.strokeStyle=h.c;x.globalAlpha=h.a;x.lineWidth=1.4;x.lineCap="round";x.beginPath();x.moveTo(-h.l/2,0);x.bezierCurveTo(-h.l/4,-h.l/2.5,h.l/4,h.l/2.5,h.l/2,0);x.stroke();x.restore();if(!still){h.y+=h.v*k;h.r+=h.vr*k;if(h.y>H+20)Object.assign(h,mk(W,H,false))}});
      x.globalAlpha=1;
      if(!still&&Math.random()<.016&&sn.length<2)sn.push({x:rnd(40,W-40),y:rnd(90,H-120),t0:t,a:rnd(-.6,.6)});
      sn=sn.filter(s=>t-s.t0<1.6);
      sn.forEach(s=>{const q=(t-s.t0)/1.6,op=Math.abs(Math.cos(q*Math.PI*3))*.6+.05;x.save();x.translate(s.x,s.y);x.rotate(s.a);x.globalAlpha=Math.sin(q*Math.PI)*.75;x.strokeStyle="#f2d28a";x.lineWidth=2.4;x.lineCap="round";x.beginPath();x.moveTo(0,0);x.lineTo(34,-34*Math.sin(op));x.moveTo(0,0);x.lineTo(34,34*Math.sin(op));x.stroke();x.beginPath();x.arc(-8,-6,6,0,6.283);x.arc(-8,6,6,0,6.283);x.stroke();x.restore()});
      x.globalAlpha=1}}};

  S.frost=()=>{let F=[];const fl=spr(8,[[0,"rgba(255,255,255,1)"],[1,"rgba(255,255,255,0)"]]);return{slow:1,
    init(W,H){F=Array.from({length:Math.min(90,Math.round(W/4.5))},()=>({x:rnd(0,W),y:rnd(0,H),r:rnd(2,7),v:rnd(.4,1.4),sw:rnd(.3,1),p:rnd(0,6),a:rnd(.4,.9)}))},
    draw(x,W,H,t,k){x.clearRect(0,0,W,H);
      for(let i=0;i<3;i++){const hue=[170,190,210][i],g=x.createLinearGradient(0,0,0,H*.5);g.addColorStop(0,"hsla("+hue+",90%,70%,0)");g.addColorStop(.5,"hsla("+hue+",90%,70%,.11)");g.addColorStop(1,"hsla("+hue+",90%,70%,0)");x.fillStyle=g;x.beginPath();x.moveTo(0,H*.18);for(let px=0;px<=W;px+=24)x.lineTo(px,H*.18+Math.sin(px*.012+t*.35+i*1.7)*H*.07+i*H*.05);x.lineTo(W,H*.5);x.lineTo(0,H*.5);x.closePath();x.fill()}
      F.forEach(f=>{x.globalAlpha=f.a;x.drawImage(fl,f.x-f.r,f.y-f.r,f.r*2,f.r*2);if(!still){f.y+=f.v*k;f.x+=Math.sin(t*f.sw+f.p)*.5;if(f.y>H+10){f.y=-10;f.x=rnd(0,W)}}});x.globalAlpha=1}}};
  S.sakura=()=>{let P=[],sl=null;const pet=(W,H,ini)=>({x:rnd(0,W),y:ini?rnd(-20,H):-20,v:rnd(.5,1.3),sw:rnd(.4,1),p:rnd(0,6),r:rnd(0,6.28),vr:rnd(-.03,.03),s:rnd(5,10),a:rnd(.5,.9)});return{slow:1,
    init(W,H){P=Array.from({length:Math.min(46,Math.round(W/8))},()=>pet(W,H,true))},
    draw(x,W,H,t,k){x.clearRect(0,0,W,H);
      const mr=Math.min(W,H)*.2,mx=W*.74,my=H*.2,g=x.createRadialGradient(mx,my,mr*.2,mx,my,mr*1.9);g.addColorStop(0,"rgba(255,70,90,.55)");g.addColorStop(.35,"rgba(210,30,60,.22)");g.addColorStop(1,"rgba(210,30,60,0)");x.fillStyle=g;x.beginPath();x.arc(mx,my,mr*1.9,0,6.283);x.fill();
      const mg=x.createRadialGradient(mx-mr*.25,my-mr*.25,mr*.1,mx,my,mr);mg.addColorStop(0,"#ff9aa5");mg.addColorStop(1,"#c1223e");x.fillStyle=mg;x.beginPath();x.arc(mx,my,mr,0,6.283);x.fill();
      x.fillStyle="rgba(120,10,30,.28)";[[-.3,-.1,.18],[.25,.2,.22],[0,-.4,.12],[-.1,.35,.1]].forEach(c=>{x.beginPath();x.arc(mx+c[0]*mr,my+c[1]*mr,c[2]*mr,0,6.283);x.fill()});
      x.fillStyle="#12040a";const tx=W*.18,tw=Math.min(90,W*.22),th=tw*1.1;
      x.fillRect(tx,H-th,tw*.12,th);x.fillRect(tx+tw*.88,H-th,tw*.12,th);x.fillRect(tx-tw*.08,H-th,tw*1.16,tw*.1);x.fillRect(tx+tw*.05,H-th+tw*.22,tw*.9,tw*.07);
      x.beginPath();x.moveTo(0,H);for(let px=0;px<=W;px+=20)x.lineTo(px,H-30-Math.abs(Math.sin(px*.013+2))*50-Math.abs(Math.sin(px*.04))*18);x.lineTo(W,H);x.closePath();x.fill();
      P.forEach(q=>{x.save();x.translate(q.x+Math.sin(t*q.sw+q.p)*14,q.y);x.rotate(q.r);x.globalAlpha=q.a;x.fillStyle="#ff8fb3";x.beginPath();x.ellipse(0,0,q.s,q.s*.55,0,0,6.283);x.fill();x.restore();if(!still){q.y+=q.v*k;q.r+=q.vr*k;if(q.y>H+20)Object.assign(q,pet(W,H,false))}});
      x.globalAlpha=1;
      if(!still&&!sl&&Math.random()<.004)sl={t0:t,x:rnd(W*.1,W*.5),y:rnd(H*.1,H*.5),a:rnd(.4,.9)};
      if(sl){const q=(t-sl.t0)/.5;if(q>=1)sl=null;else{x.globalAlpha=Math.sin(q*Math.PI);x.strokeStyle="#fff";x.lineWidth=2.2;x.beginPath();x.moveTo(sl.x,sl.y);x.lineTo(sl.x+W*.55*q,sl.y+W*.55*q*Math.tan(sl.a));x.stroke();x.globalAlpha=1}}}}};
  S.arcade=()=>{let St=[],B=[];const cols=["#ff2e97","#00e5ff","#ffe600","#7cff4f","#b36bff"],shp=[[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[0,1],[1,1],[2,1]]];
    const blk=(W,H,ini)=>({x:Math.floor(rnd(0,W)/16)*16,y:ini?rnd(-60,H):-60,v:rnd(.4,1.1),c:cols[Math.random()*5|0],t:Math.random()*4|0,a:rnd(.14,.3)});return{slow:1,
    init(W,H){St=Array.from({length:Math.round(W*H/9000)},()=>({x:Math.floor(rnd(0,W)/2)*2,y:Math.floor(rnd(0,H)/2)*2,s:Math.random()<.2?4:2,p:rnd(0,6)}));B=Array.from({length:Math.min(10,Math.round(W/40))},()=>blk(W,H,true))},
    draw(x,W,H,t,k){x.clearRect(0,0,W,H);
      St.forEach(s=>{x.globalAlpha=.3+.7*(.5+.5*Math.sin(t*2+s.p));x.fillStyle="#fff";x.fillRect(s.x,s.y,s.s,s.s)});
      B.forEach(b=>{x.globalAlpha=b.a;x.fillStyle=b.c;shp[b.t].forEach(c=>x.fillRect(b.x+c[0]*16,b.y+c[1]*16,15,15));if(!still){b.y+=b.v*k;if(b.y>H+40)Object.assign(b,blk(W,H,false))}});x.globalAlpha=1}}};
  S.ocean=()=>{let Bu=[];const bub=(W,H,ini)=>({x:rnd(0,W),y:ini?rnd(0,H):H+20,r:rnd(2,10),v:rnd(.4,1.4),sw:rnd(.4,1.2),p:rnd(0,6)});return{slow:1,
    init(W,H){Bu=Array.from({length:Math.min(36,Math.round(W/10))},()=>bub(W,H,true))},
    draw(x,W,H,t,k){x.clearRect(0,0,W,H);
      for(let i=0;i<4;i++){const ox=W*(.15+.22*i)+Math.sin(t*.25+i)*W*.06,g=x.createLinearGradient(ox,0,ox+W*.12,H*.9);g.addColorStop(0,"rgba(120,230,255,.15)");g.addColorStop(1,"rgba(120,230,255,0)");x.fillStyle=g;x.beginPath();x.moveTo(ox,0);x.lineTo(ox+W*.1,0);x.lineTo(ox+W*.26,H*.9);x.lineTo(ox+W*.16,H*.9);x.closePath();x.fill()}
      Bu.forEach(b=>{const bx=b.x+Math.sin(t*b.sw+b.p)*10;x.globalAlpha=.55;x.strokeStyle="rgba(190,240,255,.9)";x.lineWidth=1.2;x.beginPath();x.arc(bx,b.y,b.r,0,6.283);x.stroke();x.globalAlpha=.8;x.fillStyle="rgba(255,255,255,.7)";x.beginPath();x.arc(bx-b.r*.35,b.y-b.r*.35,b.r*.22,0,6.283);x.fill();if(!still){b.y-=b.v*k;if(b.y<-20)Object.assign(b,bub(W,H,false))}});x.globalAlpha=1}}};
  S.forest=()=>{let Ff=[],Tr=[];const gl=spr(14,[[0,"rgba(190,255,140,1)"],[.4,"rgba(120,230,100,.6)"],[1,"rgba(80,200,80,0)"]]);return{slow:1,
    init(W,H){Ff=Array.from({length:Math.min(34,Math.round(W/10))},()=>({x:rnd(0,W),y:rnd(H*.3,H),ax:rnd(10,40),ay:rnd(6,24),sx:rnd(.2,.7),sy:rnd(.2,.6),p:rnd(0,6),s:rnd(8,16)}));Tr=[];let px=-20;while(px<W+40){const h=rnd(H*.14,H*.3),w=h*.45;Tr.push({x:px,h,w});px+=w*.7}},
    draw(x,W,H,t){x.clearRect(0,0,W,H);
      const g=x.createRadialGradient(W*.2,H*.12,0,W*.2,H*.12,H*.3);g.addColorStop(0,"rgba(200,255,200,.35)");g.addColorStop(1,"rgba(200,255,200,0)");x.fillStyle=g;x.fillRect(0,0,W,H*.5);
      for(let i=0;i<2;i++){const my=H*(.72+.08*i),mg=x.createLinearGradient(0,my-40,0,my+40);mg.addColorStop(0,"rgba(160,220,170,0)");mg.addColorStop(.5,"rgba(160,220,170,.10)");mg.addColorStop(1,"rgba(160,220,170,0)");x.fillStyle=mg;x.fillRect(Math.sin(t*.1+i)*30-30,my-40,W+60,80)}
      x.fillStyle="#04100a";Tr.forEach(tr=>{x.beginPath();x.moveTo(tr.x,H);x.lineTo(tr.x+tr.w/2,H-tr.h);x.lineTo(tr.x+tr.w,H);x.closePath();x.fill()});
      Ff.forEach(f=>{const fx=f.x+Math.sin(t*f.sx+f.p)*f.ax,fy=f.y+Math.cos(t*f.sy+f.p)*f.ay;x.globalAlpha=.35+.65*(.5+.5*Math.sin(t*1.6+f.p*3));x.drawImage(gl,fx-f.s,fy-f.s,f.s*2,f.s*2)});x.globalAlpha=1}}};
  const MAP={salon:"salon",barber:"none","":"space",cyan:"city",sunset:"synth",matrix:"matrix",gold:"gold",red:"ember",frost:"frost",sakura:"sakura",arcade:"arcade",ocean:"ocean",forest:"forest"};
  const low=(navigator.hardwareConcurrency||4)<=4;
  let sc=null,W=0,H=0,last=0,run=false;
  function size(){const d=Math.min(devicePixelRatio||1,low?1:1.5);W=innerWidth;H=innerHeight;$c.width=Math.round(W*d);$c.height=Math.round(H*d);x.setTransform(d,0,0,d,0,0);if(sc&&sc.init)sc.init(W,H);if(sc&&sc.stat)sc.draw(x,W,H,0,1)}
  function loop(now){
    if(!sc||sc.stat){run=false;return}
    requestAnimationFrame(loop);
    if(document.hidden||now-last<(sc.slow?32:15))return;last=now;
    sc.draw(x,W,H,now/1000,sc.slow?2:1);
  }
  function pick(){const th=document.documentElement.dataset.theme||"";sc=(S[MAP[th]]||S.space)();size();if(!run){run=true;requestAnimationFrame(loop)}}
  window.reStars=pick;addEventListener("resize",size);
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",pick);else pick();
})();
