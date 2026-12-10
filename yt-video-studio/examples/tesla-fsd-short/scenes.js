/* ---------- SHORT (1080x1920) scenes: safe zone x 70-910, y 280-1560 ---------- */
function src(t,t0,s){const a=inn(t,t0,.5);if(a<=0)return;txt(s,490,1520,26,C.dim,{w:400,a:a*.9,max:780});}
const SC={};
SC.hook=(t,p)=>{const s=pop(t,p.s-.3);
  ctx.save();ctx.fillStyle='#0f1424';ctx.fillRect(0,1110,W,160);ctx.strokeStyle='rgba(241,245,249,.5)';ctx.lineWidth=6;ctx.setLineDash([60,50]);ctx.lineDashOffset=t*600;ctx.beginPath();ctx.moveTo(0,1195);ctx.lineTo(W,1195);ctx.stroke();ctx.restore();
  carSide(430,1110,1.15*s,C.blue,t);
  grp(490,760+bob(t,1),pop(t,p.s+.15),1,()=>{panel(-230,-160,460,320,C.cyan,'rgba(17,26,51,.94)',24);grp(0,-40,2.1,1,()=>IC.wheel(C.cyan,Math.sin(t*2.2)*.8));txt('తనే నడుపుతుందా?',0,105,44,C.white);});
  stamp(t,tw('hook','మీదే')-.2,490,1390,'బాధ్యత: మీదే!',C.amber,-.07,76);
  burst(t,tw('hook','మీదే')-.05,490,1390,C.amber,24,330);
};
SC.level=(t,p)=>{const lv=tw('level','లెవల్');
  grp(490,600,pop(t,p.s),1,()=>txt('“FULL SELF-DRIVING”',0,0,66,C.white,{w:900,max:820}));
  if(t>lv+.2){const k=eo((t-lv-.2)/.3);ctx.save();ctx.strokeStyle=C.red;ctx.lineWidth=12;ctx.lineCap='round';ctx.shadowColor=C.red;ctx.shadowBlur=14;ctx.beginPath();ctx.moveTo(90,612);ctx.lineTo(90+800*k,590);ctx.stroke();ctx.restore();}
  const base=1130;for(let i=0;i<6;i++){const a=inn(t,lv-.3+i*.07,.35);if(a<=0)continue;const x=165+i*130,h=(70+i*44)*a,hl=i===2;
    const col=i<=2?C.blue:i===3?'#64748b':C.green;ctx.save();ctx.globalAlpha=hl||t<lv+.5?1:.4;ctx.fillStyle=col;if(hl){ctx.shadowColor=C.cyan;ctx.shadowBlur=36;}rr(x-52,base-h,104,h,12);ctx.fill();ctx.restore();
    txt(String(i),x,base-h+34,44,C.white,{w:900,a});}
  txt('ఆటోమేషన్ లెవల్స్ 0–5',490,base+40,28,C.dim,{a:inn(t,lv)});
  chip(t,lv+.3,425,820,'టెస్లా = లెవల్ 2',C.cyan,{sz:34});
  grp(300,1340,pop(t,tw('level','చేతులు')-.1),1,()=>{panel(-170,-125,340,250,C.blue,C.panel,16);const lift=inn(t,tw('level','చేతులు')+.2,.5);grp(0,-20,1.7,1,()=>IC.wheel(C.blue));
    for(const sx of[-1,1]){ctx.save();ctx.fillStyle='#fcd34d';ctx.beginPath();ctx.ellipse(sx*58,-24-lift*60,16,22,0,0,6.283);ctx.fill();ctx.restore();}txt('HANDS OFF',0,88,34,C.blue,{w:900});});
  grp(690,1340,pop(t,tw('level','కళ్లు')-.1),1,()=>{panel(-170,-125,340,250,C.green,C.panel,16);grp(0,-20,2,1,()=>IC.eye(C.green,1,Math.sin(t*1.5)*.3));txt('EYES ON',0,88,34,C.green,{w:900});});
  src(t,lv,'లెవల్స్: SAE J3016 ప్రమాణం');
};
SC.germany=(t,p)=>{const nn=tw('germany','అసిస్టెడ్')-.35;
  grp(490,620,pop(t,p.s),1,()=>{panel(-390,-105,780,210,C.line,C.panel,0);[['#111111',0],['#dd0000',1],['#ffce00',2]].forEach(([c,i])=>{ctx.fillStyle=c;rr(-360,-75+i*50,130,50,i===0?[10,10,0,0]:i===2?[0,0,10,10]:0);ctx.fill();});
    txt('జర్మనీ సందేహం',70,-28,50,C.white);txt('రవాణా మంత్రి బిల్గర్',70,36,30,C.dim);});
  grp(490,880,pop(t,p.s+.4),1,()=>{txt('FULL SELF-DRIVING',0,0,70,C.white,{w:900,a:t>nn?.35:1,max:820});
    if(t>nn){const k=eo((t-nn)/.3);ctx.save();ctx.strokeStyle=C.red;ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-410,8);ctx.lineTo(-410+820*k,-8);ctx.stroke();ctx.restore();}});
  stamp(t,tw('germany','తప్పుదారి')-.1,490,1010,'పేరు తప్పుదారి?',C.red,-.06,56);
  const a=pop(t,nn+.25);grp(490,1240,a,1,()=>{txt('TESLA ASSISTED',0,-50,82,C.cyan,{w:900,glow:26,max:820});txt('DRIVING',0,50,82,C.cyan,{w:900,glow:26});});
  chip(t,nn+.6,490,1410,'యూరప్‌లో కొత్త పేరు',C.cyan,{sz:30});
  src(t,p.s+.3,'మూలం: Reuters, 9 డిసెంబర్ 2026');
};
SC.vote=(t,p)=>{const n15=tw('vote','15',1),p65=tw('vote','65'),all=tw('vote','అంతటా');
  grp(490,640,pop(t,p.s),1,()=>{panel(-190,-160,380,320,C.star,C.panel,22);txt('డిసెంబర్',0,-95,38,C.star);txt('15',0,10,140,C.white,{w:900});txt('EU కమిటీ ఓటు?',0,115,32,C.dim);});
  for(let i=0;i<27;i++){const r=Math.floor(i/9),c=i%9,x=170+c*80,y=915+r*78;const s=pop(t,tw('vote','27')+i*.025,'none');const on=t>n15&&i<15;
    grp(x,y,s,1,()=>{ctx.save();ctx.fillStyle=on?C.blue:'#1e293b';ctx.strokeStyle=on?C.cyan:C.line;ctx.lineWidth=3;if(on){ctx.shadowColor=C.blue;ctx.shadowBlur=14;}ctx.beginPath();ctx.arc(0,0,30,0,6.283);ctx.fill();ctx.stroke();ctx.restore();});}
  grp(490,1170,pop(t,n15-.1),1,()=>txt('27 దేశాల్లో కనీసం 15',0,0,44,C.white));
  const pa=inn(t,p65-.3,.4);if(pa>0){ctx.save();ctx.globalAlpha=pa;rr(150,1235,680,48,24);ctx.fillStyle='#1e293b';ctx.fill();rr(150,1235,680*.65*inn(t,p65-.1,.6),48,24);ctx.fillStyle=C.star;ctx.fill();ctx.restore();
    txt('EU జనాభాలో 65%',490,1320,34,C.star,{a:pa});}
  grp(490,1430,pop(t,all-.2),1,()=>{euRing(-300,0,40,inn(t,all-.1,.9),1);txt('యూరప్ అంతటా అనుమతి',50,0,40,C.white);});
  src(t,p.s+.3,'మూలాలు: Reuters; basic-tutorials.com');
};
SC.india=(t,p)=>{grp(490,600,pop(t,p.s),1,()=>txt('మన కార్లలో ADAS',0,0,64,C.white,{glow:16,gc:C.cyan}));
  [['అడాప్టివ్','అడాప్టివ్ క్రూయిజ్','gauge'],['లేన్','లేన్ కీప్','lanes'],['ఎమర్జెన్సీ','ఎమర్జెన్సీ బ్రేకింగ్','brake']].forEach(([w,l,ic],i)=>
    grp(490,770+i*140,pop(t,tw('india',w)-.1),1,()=>{panel(-330,-55,660,110,C.blue,C.panel,14,55);grp(-250,0,.9,1,()=>IC[ic](C.cyan));txt(l,40,2,42,C.white);}));
  stamp(t,tw('india','సహాయకులు')-.1,490,1250,'సహాయకులు మాత్రమే',C.green,-.05,56);
  stamp(t,tw('india','కాదు')-.15,490,1400,'డ్రైవర్ కాదు',C.red,.05,64);
};
SC.cta=(t,p)=>{grp(490,760+bob(t,2),pop(t,p.s),1,()=>{ctx.save();ctx.fillStyle=C.panel;ctx.strokeStyle=C.cyan;ctx.lineWidth=6;ctx.shadowColor=C.cyan;ctx.shadowBlur=30;
    ctx.beginPath();ctx.roundRect(-380,-150,760,300,60);ctx.moveTo(-220,146);ctx.lineTo(-280,220);ctx.lineTo(-130,150);ctx.fill();ctx.stroke();ctx.restore();
    txt('మీరైతే',0,-60,48,C.dim);txt('నమ్ముతారా?',0,30,96,C.white,{glow:20,gc:C.cyan});});
  chip(t,tw('cta','కామెంట్‌లో')-.1,490,1080,'కామెంట్‌లో చెప్పండి',C.amber,{sz:40});
  grp(490,1260,pop(t,tw('cta','పూర్తి')-.1),1,()=>{panel(-330,-70,660,140,C.red,'rgba(60,10,10,.92)',24,70);ctx.save();ctx.fillStyle=C.white;ctx.beginPath();ctx.moveTo(-250,-28);ctx.lineTo(-200,0);ctx.lineTo(-250,28);ctx.closePath();ctx.fill();ctx.restore();txt('పూర్తి వీడియో చానెల్‌లో',40,2,40,C.white);});
  const aa=inn(t,tw('cta','కామెంట్‌లో')+.2,.3);if(aa>0){const b=Math.sin(t*7)*12;ctx.save();ctx.globalAlpha=aa;arrow(700+b,1340+b,850+b,1470+b,C.amber,1,12);ctx.restore();}
};

function kicks(){return[tw('hook','మీదే')-.2,tw('level','లెవల్')+.3,tw('germany','అసిస్టెడ్')-.1,tw('vote','15',1),tw('india','కాదు')-.15];}
