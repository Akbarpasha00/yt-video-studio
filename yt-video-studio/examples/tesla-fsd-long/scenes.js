/* ---------- scenes ---------- */
const SC={};
SC.city=(t,p)=>{const q=tw('city','ఎవరిది');const dim=inn(t,q-.3,.6)*.72;
  city(t,0);carSide(820,770,1.25,C.blue,t);
  // software controls the wheel
  const s1=pop(t,tw('city','సాఫ్ట్‌వేర్')-.1);grp(1500,300,s1,1,()=>{panel(-170,-110,340,220,C.cyan,'rgba(17,26,51,.92)',20);IC.wheel(C.cyan,Math.sin(t*2)*.6);txt('</>',-110,-60,34,C.cyan,{w:900});txt('సాఫ్ట్‌వేర్ స్టీరింగ్',0,72,30,C.white);});
  chip(t,tw('city','బ్రేక్')-.05,1500,470,'బ్రేక్ కూడా',C.amber,{icon:c=>IC.brake(c),sz:30});
  if(dim>0){ctx.save();ctx.fillStyle=`rgba(10,15,31,${dim})`;ctx.fillRect(0,100,W,760);ctx.restore();}
  grp(960,250,pop(t,q-.1),1,()=>txt('తప్పు జరిగితే బాధ్యత ఎవరిది?',0,0,66,C.white,{glow:20,gc:C.blue}));
  const opts=[['కంపెనీదా','factory',C.purple,560],['సాఫ్ట్‌వేర్‌దా','cpu',C.cyan,960],['డ్రైవర్‌దా','person',C.amber,1360]];
  for(const [w,ic,col,x] of opts){const s=pop(t,tw('city',w)-.1);grp(x,520+bob(t,x),s,1,()=>{panel(-170,-140,340,280,col,'rgba(17,26,51,.95)',24,28);grp(0,-40,1.3,1,()=>IC[ic](col));txt(w.replace('దా','')+'?',0,80,44,C.white);});}
};
SC.intro=(t,p)=>{const s=pop(t,p.s);
  grp(960,250,s,1,()=>{txt('“FULL SELF-DRIVING”',0,0,96,C.white,{w:900,glow:24,gc:C.blue,max:1500});});
  grp(960,350,pop(t,tw('intro','పేరు')),1,()=>txt('టెస్లా పెట్టిన పేరు',0,0,40,C.dim));
  const e=tw('intro','దృష్టి');grp(760,540,pop(t,e-.15),1,()=>{panel(-200,-110,400,220,C.amber,C.panel,18);const look=t>e+.2?Math.sin((t-e)*2.5)*.9:0;grp(-100,0,1.3,1,()=>IC.eye(C.amber,1,look));txt('రోడ్డు నుంచి',60,-26,30,C.white);txt('దృష్టి తిప్పొచ్చా?',60,26,30,C.amber);});
  grp(1160,540,pop(t,tw('intro','యూరప్‌లో')-.1),1,()=>{panel(-200,-110,400,220,C.blue,C.panel,18);euRing(-100,0,44,1,1);txt('యూరప్‌లో',60,-26,30,C.white);txt('చర్చ',60,26,34,C.star);});
  const items=[['టెక్నాలజీ','1  టెక్నాలజీ ఏం చేయగలదు',C.cyan],['బాధ్యత','2  డ్రైవర్ బాధ్యత ఎక్కడ?',C.amber],['ఓటుతో','3  డిసెంబర్ 15 ఓటు',C.star]];
  items.forEach(([w,l,col],i)=>chip(t,tw('intro',w)-.1,460+i*500,760,l,col,{sz:32}));
};
SC.levels=(t,p)=>{const base=700,x0=260,step=240,lab=['ఆటోమేషన్ లేదు','ఒక్క సహాయం','పాక్షిక ఆటోమేషన్','షరతులతో','అధిక ఆటోమేషన్','పూర్తి ఆటోమేషన్'];
  const a0=tw('levels','లెవల్స్‌గా'),l2=tw('levels','టూలో'),l4=tw('levels','ఫోర్'),ts=tw('levels','టెస్లా');
  for(let i=0;i<6;i++){const s=inn(t,a0-.2+i*.12,.4);if(s<=0)continue;const h=(90+i*62)*s,x=x0+i*step;
    let col=i<=2?C.blue:i===3?'#64748b':C.green;const hl=(i===2&&t>l2)||(i>=4&&t>l4);
    ctx.save();ctx.globalAlpha=(t>l2&&!hl)?.45:1;ctx.fillStyle=col;if(hl){ctx.shadowColor=col;ctx.shadowBlur=34;}rr(x-95,base-h,190,h,14);ctx.fill();ctx.restore();
    txt(String(i),x,base-h+44,56,C.white,{w:900,a:s});txt('లెవల్ '+i,x,base+34,26,C.dim,{a:s});txt(lab[i],x,base+72,24,C.white,{a:s,max:220});}
  const da=tw('levels','అసిస్టెన్స్,'),au=tw('levels','అటానమస్');
  if(t>da-.1){const a=inn(t,da-.1,.4);ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=C.blue;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x0-95,300);ctx.lineTo(x0-95,280);ctx.lineTo(x0+2*step+95,280);ctx.lineTo(x0+2*step+95,300);ctx.stroke();ctx.restore();txt('డ్రైవర్ అసిస్టెన్స్',x0+step,240,40,C.blue,{a});}
  if(t>au-.1){const a=inn(t,au-.1,.4);ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=C.green;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x0+4*step-95,200);ctx.lineTo(x0+4*step-95,180);ctx.lineTo(x0+5*step+95,180);ctx.lineTo(x0+5*step+95,200);ctx.stroke();ctx.restore();txt('అటానమస్ డ్రైవింగ్',x0+4.5*step,140,40,C.green,{a});}
  chip(t,tw('levels','గమనిస్తూ')-.1,x0+2*step,370,'డ్రైవర్ ప్రతి క్షణం గమనించాలి',C.amber,{sz:26,icon:c=>IC.eye(c)});
  chip(t,ts-.1,x0+3*step+20,470,'టెస్లా సిస్టమ్: లెవల్ 2',C.cyan,{sz:28});
  if(t>ts+.2)arrow(x0+3*step-110,470,x0+2*step+70,540,C.cyan,inn(t,ts+.2,.3),6);
  chip(t,tw('levels','పూర్తిగా')-.1,x0+4.5*step,290,'డ్రైవింగ్ పని: సిస్టమ్‌దే',C.green,{sz:26});
  src(t,a0,'లెవల్స్: SAE J3016 ప్రమాణం');
};
function junctionEgo(t,p,pid){const go=tw(pid,'వస్తున్నారు')-.6;const stopAt=tw(pid,'తగ్గిస్తుంది');
  const u=clamp((t-go)/(stopAt+2-go));return lerp(1060,760,eo(u));}
SC.junction=(t,p)=>{const jx=1150,jy=380;ctx.save();ctx.beginPath();ctx.rect(0,100,W,760);ctx.clip();
  ctx.fillStyle='#0d1428';ctx.fillRect(0,100,W,760);roundsCross(jx,jy,360,280);
  const ped=tw('junction','పాదచారి'),step=tw('junction','అడుగు'),cam=tw('junction','కెమెరాలతో');
  // pedestrian waits at corner, then steps in
  const pk=t<step?0:eo((t-step)/1.4);const px=lerp(jx+215,jx+120,pk),py=jy+170;
  // ego car
  const ey=junctionEgo(t,p,'junction'),ex=jx+135;
  const brake=tw('junction','మీరే');
  // bus adjacent lane
  if(t>tw('junction','బస్సు')-.3)busTop(jx+45,lerp(1100,720,inn(t,tw('junction','బస్సు')-.3,1.6)),0);
  if(t>tw('junction','బైక్')-.3)bikeTop(ex,lerp(900,170-(t-tw('junction','బైక్'))*30,inn(t,tw('junction','బైక్')-.3,2.2)),0,C.cyan,1.2);
  if(t>ped-.3)walker(px,py,t,'#fbbf24',1.3,pk>0&&pk<1);
  carTop(ex,ey,0,C.blue,1.25);
  trafficLight(jx+240,jy-190,'green',.9);chip(t,tw('junction','ఆకుపచ్చగా')-.1,jx+430,jy-190,'సిగ్నల్: ఆకుపచ్చ',C.green,{sz:24});
  if(t>cam-.1){const a=inn(t,cam-.1,.4);cone(ex,ey-70,-Math.PI/2,420,.55,'rgba(34,211,238,.45)',a);
    box(jx+45,lerp(1100,720,inn(t,tw('junction','బస్సు')-.3,1.6)),90,280,C.purple,a,'బస్సు');box(ex,Math.max(200,lerp(900,170-(t-tw('junction','బైక్'))*30,inn(t,tw('junction','బైక్')-.3,2.2))),50,90,C.cyan,a,'బైక్');box(px,py,60,60,t>step?C.red:C.amber,a,'పాదచారి');}
  ctx.restore();
  // left info panel
  panel(80,140,560,520,C.line,'rgba(17,26,51,.92)',0);txt('అసిస్టెన్స్ సిస్టమ్ ఏం చేస్తుంది',360,190,30,C.dim);
  const L=[['కెమెరాలతో','కెమెరాలతో అన్నీ చూస్తుంది','camera',C.cyan],['తగ్గిస్తుంది','వేగం తగ్గిస్తుంది','gauge',C.cyan],['లేన్‌లో','లేన్‌లో ఉంచుతుంది','lanes',C.cyan],['మలుపు','మలుపు తిప్పగలదు','wheel',C.cyan]];
  L.forEach(([w,l,ic,col],i)=>{const s=pop(t,tw('junction',w,w==='లేన్‌లో'?1:0)-.1);grp(360,270+i*95,s,1,()=>{grp(-200,0,.75,1,()=>IC[ic](col));txt(l,30,2,32,C.white,{al:'center',max:360});});});
  const kmh=Math.round(lerp(40,25,inn(t,tw('junction','తగ్గిస్తుంది'),1.2)));if(t>tw('junction','తగ్గిస్తుంది')-.1)txt(kmh+' km/h',ex+150,ey,30,C.cyan,{al:'left'});
  if(t>step-.1){const a=pop(t,step-.1);grp(360,640,a,1,()=>{panel(-270,-60,540,120,C.red,'rgba(60,10,10,.92)',24);grp(-200,0,1,1,()=>IC.warn(C.red));txt('పాదచారి ఒక్కసారిగా రోడ్డుపైకి!',40,0,30,C.white,{max:400});});}
  stamp(t,brake-.25,1640,700,'బ్రేక్: మీరే',C.amber,-.06,52);
};
function roundsCross(...a){roadsCross(...a);}
SC.eyes=(t,p)=>{const h=tw('eyes','హ్యాండ్స్'),e=tw('eyes','ఐస్'),cam=tw('eyes','లోపలి'),turn=tw('eyes','తిప్పితే');
  grp(560,380,pop(t,p.s),1,()=>{panel(-300,-210,600,420,C.blue,C.panel,16);const lift=inn(t,h+.2,.6);IC.wheel(C.blue);grp(0,0,2.4,1,()=>IC.wheel(C.blue));
    for(const sx of[-1,1]){ctx.save();ctx.fillStyle='#fcd34d';ctx.globalAlpha=.95;ctx.beginPath();ctx.ellipse(sx*82,-10-lift*120,22,30,0,0,6.283);ctx.fill();ctx.restore();}
    txt('HANDS OFF',0,170,44,C.blue,{w:900});});
  grp(1360,380,pop(t,e-.05),1,()=>{panel(-300,-210,600,420,C.green,C.panel,16);grp(0,-20,3,1,()=>IC.eye(C.green,1,Math.sin(t*1.3)*.3));txt('EYES ON',0,170,44,C.green,{w:900});});
  chip(t,tw('eyes','చేతులు')-.1,560,660,'చేతులు తీయొచ్చు',C.blue,{sz:30});chip(t,tw('eyes','కళ్లు')-.1,1360,660,'కళ్లు రోడ్డు మీదే',C.green,{sz:30});
  if(t>cam-.2){const a=inn(t,cam-.2,.4);ctx.save();ctx.globalAlpha=a;ctx.fillStyle='rgba(10,15,31,.86)';ctx.fillRect(0,100,W,760);ctx.restore();
    grp(700,470,a,1,()=>{grp(0,0,2,1,()=>IC.camera(C.cyan));});cone(780,470,0,520,.22,'rgba(34,211,238,.4)',a);
    const look=t>turn-.3?eo((t-turn+.3)/.4):0;grp(1260,470,a,1,()=>{ctx.save();ctx.rotate(look*.9);ctx.fillStyle='#e2e8f0';ctx.beginPath();ctx.arc(0,0,90,0,6.283);ctx.fill();ctx.fillStyle=C.bg;ctx.beginPath();ctx.arc(-34,-10,12,0,6.283);ctx.arc(-34,30,12,0,6.283);ctx.fill();ctx.restore();});
    txt('కారు లోపలి కెమెరా',700,620,32,C.white,{a});txt('డ్రైవర్',1260,620,32,C.white,{a});
    if(t>turn){const fl=Math.floor((t-turn)*4)%2;grp(960,250,pop(t,turn),1,()=>{panel(-330,-55,660,110,C.amber,fl?'rgba(90,50,0,.95)':'rgba(40,25,0,.95)',30);grp(-270,0,.9,1,()=>IC.warn(C.amber));txt('రోడ్డు మీద దృష్టి పెట్టండి!',30,0,36,C.white);});}}
  src(t,h,'వర్ణన: basic-tutorials.com నివేదిక, డిసెంబర్ 2026');
};
SC.compare=(t,p)=>{const l4=p.s,shift=tw('compare','మళ్లుతుంది'),l2=p.s+.6,fin=tw('compare','డ్రైవర్‌దే');
  for(const [x,title,col,t0] of [[560,'లెవల్ 2 · అసిస్టెన్స్',C.blue,l2-.3],[1360,'లెవల్ 4–5 · అటానమస్',C.green,l4]]){grp(x,470,pop(t,t0),1,()=>{panel(-340,-300,680,600,col,C.panel,16);txt(title,0,-245,38,col);
    txt('డ్రైవర్',-200,-110,30,C.amber);txt('కంపెనీ / సిస్టమ్',190,-110,30,C.purple);ctx.save();rr(-280,-60,560,24,12);ctx.fillStyle=C.line;ctx.fill();ctx.restore();});}
  // level 4 slider moves from driver to company
  const k=inn(t,shift-.3,1.0);grp(1360,470,pop(t,l4),1,()=>{const x=lerp(-200,200,k);ctx.save();ctx.fillStyle=C.green;ctx.shadowColor=C.green;ctx.shadowBlur=20;ctx.beginPath();ctx.arc(x,-48,26,0,6.283);ctx.fill();ctx.restore();
    txt('బాధ్యత',x,0,30,C.white);grp(0,150,1.4,1,()=>IC.cpu(C.green));txt('సిస్టమ్ నిర్ణయాలు తీసుకుంటుంది',0,230,28,C.white,{a:inn(t,tw('compare','నిర్ణయాలు')-.1)});});
  grp(560,470,pop(t,l2-.3),1,()=>{ctx.save();ctx.fillStyle=C.amber;ctx.shadowColor=C.amber;ctx.shadowBlur=20;ctx.beginPath();ctx.arc(-200,-48,26,0,6.283);ctx.fill();ctx.restore();txt('బాధ్యత',-200,0,30,C.white);grp(0,150,1.6,1,()=>IC.person(C.amber));});
  stamp(t,fin-.15,560,720,'డ్రైవర్‌దే బాధ్యత',C.amber,-.06,50);
};
SC.germany=(t,p)=>{const s=pop(t,p.s);
  grp(960,250,s,1,()=>{panel(-520,-120,1040,240,C.line,C.panel,0);for(const [i,c] of [[0,'#111111'],[1,'#dd0000'],[2,'#ffce00']]){ctx.fillStyle=c;rr(-490,-90+i*60,150,60,i===0?[10,10,0,0]:i===2?[0,0,10,10]:0);ctx.fill();}
    txt('స్టెఫెన్ బిల్గర్',80,-36,52,C.white);txt('జర్మనీ రవాణా మంత్రి',80,30,32,C.dim);});
  chip(t,tw('germany','రాయిటర్స్')-.1,960,430,'రాయిటర్స్‌తో · డిసెంబర్ 9',C.blue,{sz:28});
  grp(620,620,pop(t,tw('germany','ఒకటి')-.05),1,()=>{panel(-260,-90,520,180,C.amber,C.panel,22);txt('1',-190,0,70,C.amber,{w:900});txt('పేరు',40,0,54,C.white);});
  grp(1300,620,pop(t,tw('germany','రెండు,')-.05),1,()=>{panel(-300,-90,600,180,C.amber,C.panel,22);txt('2',-230,0,70,C.amber,{w:900});txt('వేగ సామర్థ్యాలు',40,0,48,C.white);});
  src(t,p.s+.5,'మూలం: Reuters, 9 డిసెంబర్ 2026');
};
SC.name=(t,p)=>{const oct=tw('name','అక్టోబర్‌లో'),strike=oct+.3;
  grp(960,250,pop(t,p.s),1,()=>{txt('“FULL SELF-DRIVING”',0,0,92,C.white,{w:900,a:t>strike?.4:1,max:1500});
    if(t>strike){const k=eo((t-strike)/.35);ctx.save();ctx.strokeStyle=C.red;ctx.lineWidth=14;ctx.lineCap='round';ctx.shadowColor=C.red;ctx.shadowBlur=18;ctx.beginPath();ctx.moveTo(-720,6);ctx.lineTo(-720+1440*k,-10);ctx.stroke();ctx.restore();}});
  const self=tw('name','తనే'),drv=tw('name','డ్రైవర్‌దే');
  grp(560,560,pop(t,self-.1),1,()=>{panel(-300,-150,600,300,C.dim,C.panel,0);carTop(-120,0,Math.PI/2,C.blue,1.3);IC.q&&grp(140,-10,1.4,1,()=>IC.q(C.dim));txt('పేరు వింటే అనిపించేది',0,115,28,C.dim);});
  grp(1360,560,pop(t,drv-.1),1,()=>{panel(-300,-150,600,300,C.amber,C.panel,18);grp(-120,-10,1.6,1,()=>IC.person(C.amber));txt('వాస్తవం',90,-40,32,C.dim);txt('డ్రైవర్ బాధ్యత',90,20,40,C.white);});
  stamp(t,tw('name','తప్పుదారి')-.1,960,560,'తప్పుదారి పట్టించవచ్చు?',C.red,-.08,42);
  if(t>strike+.2){const a=pop(t,strike+.2);ctx.save();ctx.globalAlpha=inn(t,strike+.2,.3);ctx.fillStyle='rgba(10,15,31,.85)';ctx.fillRect(0,380,W,380);ctx.restore();
    grp(960,560,a,1,()=>{txt('TESLA ASSISTED DRIVING',0,-20,84,C.cyan,{w:900,glow:30,max:1500});txt('యూరప్‌లో కొత్త పేరు · అక్టోబర్ 2026',0,70,34,C.white);});}
  src(t,oct,'మూలం: Reuters');
};
SC.speed=(t,p)=>{const unk=p.s,ten=tw('speed','పది'),zero=tw('speed','సున్నాకు'),hw=tw('speed','130');
  chip(t,unk+.1,960,180,'జర్మనీ అభ్యంతరం: పూర్తి వివరాలు బయటకు రాలేదు',C.dim,{sz:28});
  chip(t,tw('speed','నివేదికలు')-.1,960,260,'యూరప్ వెర్షన్‌లో మార్పులు (నివేదికల ప్రకారం)',C.blue,{sz:28});
  // speed bar
  grp(560,520,pop(t,ten-.6),1,()=>{panel(-340,-200,680,400,C.line,C.panel,0);ctx.save();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-210,-60,70,0,6.283);ctx.fill();ctx.lineWidth=16;ctx.strokeStyle='#dc2626';ctx.stroke();ctx.restore();txt('100',-210,-56,54,'#111827',{w:900});
    const k=inn(t,ten,.8);rr(-90,-90,360,60,30);ctx.fillStyle=C.line;ctx.fill();rr(-90,-90,300,60,30);ctx.fillStyle=C.blue;ctx.fill();if(k>0){ctx.save();rr(210,-90,60*k,60,[0,30,30,0]);ctx.fillStyle=C.amber;ctx.shadowColor=C.amber;ctx.shadowBlur=20;ctx.fill();ctx.restore();}
    txt('లిమిట్',60,-130,26,C.dim);txt('+10% గరిష్టం',90,10,40,C.amber,{a:k});txt('100 km/h సైన్ → గరిష్టంగా 110',0,120,30,C.white,{a:k,max:620});});
  grp(1080,520,pop(t,zero-.3),1,()=>{panel(-140,-200,280,400,C.cyan,C.panel,16);const k=inn(t,zero,.6);ctx.save();ctx.strokeStyle=C.cyan;ctx.lineWidth=8;ctx.beginPath();ctx.arc(0,-60,50,-Math.PI/2+.5,-Math.PI/2-.5+6.283*1);ctx.stroke();ctx.fillStyle=C.cyan;ctx.fillRect(-4,-130,8,60);ctx.restore();
    txt(Math.round(lerp(10,0,k))+'%',0,50,60,C.white,{w:900});txt('స్టార్ట్ చేస్తే',0,120,26,C.dim);txt('మళ్లీ సున్నా',0,160,26,C.cyan);});
  grp(1550,520,pop(t,hw-.1),1,()=>{panel(-260,-200,520,400,C.amber,C.panel,16);txt('130+ km/h',0,-120,54,C.amber,{w:900});grp(0,10,2,1,()=>IC.wheel(C.white));for(const sx of[-1,1]){ctx.save();ctx.fillStyle='#fcd34d';ctx.beginPath();ctx.ellipse(sx*68,10,18,26,0,0,6.283);ctx.fill();ctx.restore();}txt('చేతులు స్టీరింగ్ మీద',0,150,32,C.white);});
  src(t,ten,'మూలం: basic-tutorials.com, 3 డిసెంబర్ 2026');
};
SC.signal=(t,p)=>{grp(560,420,pop(t,p.s),1,()=>{panel(-320,-170,640,340,C.green,C.panel,20);grp(0,-60,1.8,1,()=>IC.check(C.green));txt('జర్మనీ: EU ఆమోదానికి మద్దతు',0,80,34,C.white,{max:580});});
  grp(1360,420,pop(t,tw('signal','మంచి')-.1),1,()=>{panel(-360,-170,720,340,C.blue,C.panel,20);txt('“మంచి అవకాశం ఉంది”',0,-40,52,C.white,{max:660});txt('— బిల్గర్, రాయిటర్స్‌తో',0,50,30,C.dim);});
  const g=tw('signal','అంచనా');grp(960,720,pop(t,g-.1),1,()=>{txt('అంచనా',-220,0,64,C.amber,{w:700});txt('≠',0,0,80,C.white);txt('నిర్ణయం',220,0,64,C.green,{a:inn(t,tw('signal','తుది')-.1)});});
  src(t,p.s,'మూలం: Reuters, 9 డిసెంబర్ 2026');
};
SC.timeline=(t,p)=>{const y=470,x0=180,x1=1740;const ev=[['ఏప్రిల్','10 ఏప్రిల్ 2026','RDW (నెదర్లాండ్స్)','తాత్కాలిక అనుమతి',C.cyan],['డజను','2026','దాదాపు డజను దేశాలు','గుర్తింపు · ఇటలీ ఇటీవల',C.blue],['అక్టోబర్‌లో','అక్టోబర్ 2026','పేరు మార్పు','Tesla Assisted Driving',C.purple],['వాయిదా','1 డిసెంబర్','కమిటీ సమావేశం','15కి వాయిదా',C.dim],['15కి','15 డిసెంబర్','TCMV ఓటు?','EU సాంకేతిక కమిటీ',C.star]];
  const a=inn(t,p.s,.6);ctx.save();ctx.strokeStyle=C.line;ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(lerp(x0,x1,a),y);ctx.stroke();ctx.restore();
  let head=x0;ev.forEach(([w,d,l1,l2,col],i)=>{const t0=tw('timeline',w)-.1,x=x0+i*(x1-x0)/4;const s=pop(t,t0);if(t>t0)head=x;
    grp(x,y,s,1,()=>{ctx.save();ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=20;ctx.beginPath();ctx.arc(0,0,20,0,6.283);ctx.fill();ctx.restore();
      const up=i%2===0;const cy=up?-150:150;panel(-170,cy-80,340,160,col,C.panel,10);txt(d,0,cy-44,26,col);txt(l1,0,cy,30,C.white,{max:310});txt(l2,0,cy+42,24,C.dim,{max:310});
      ctx.save();ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,up?-20:20);ctx.lineTo(0,up?cy+80:cy-80);ctx.stroke();ctx.restore();});});
  if(t>tw('timeline','వాయిదా')){const k=inn(t,tw('timeline','వాయిదా'),.6);arrow(x0+3*(x1-x0)/4+26,y-34,lerp(x0+3*(x1-x0)/4+26,x1-30,k),y-34,C.amber,1,5);}
  ctx.save();ctx.fillStyle=C.white;ctx.shadowColor=C.white;ctx.shadowBlur=20;ctx.beginPath();ctx.arc(head,y,8,0,6.283);ctx.fill();ctx.restore();
  src(t,p.s+1,'మూలాలు: Reuters; basic-tutorials.com');
};
SC.qmv=(t,p)=>{const need=tw('qmv','15'),pop65=tw('qmv','65'),fr=tw('qmv','ఫ్రాన్స్'),de=tw('qmv','జర్మనీ');
  txt('27 సభ్య దేశాలు',520,180,36,C.dim,{a:inn(t,p.s)});
  for(let i=0;i<27;i++){const r=Math.floor(i/9),c=i%9,x=200+c*80,y=260+r*90;const s=pop(t,tw('qmv','27')+i*.03,'none');const on=t>need&&i<15;
    grp(x,y,s,1,()=>{ctx.save();ctx.fillStyle=on?C.blue:'#1e293b';ctx.strokeStyle=on?C.cyan:C.line;ctx.lineWidth=3;if(on){ctx.shadowColor=C.blue;ctx.shadowBlur=14;}ctx.beginPath();ctx.arc(0,0,30,0,6.283);ctx.fill();ctx.stroke();ctx.restore();
      if(i===0&&t>fr)txt('FR',0,2,22,C.white,{w:900});if(i===1&&t>de)txt('DE',0,2,22,C.white,{w:900});});}
  grp(520,580,pop(t,need-.1),1,()=>txt('కనీసం 15 దేశాలు అనుకూలంగా',0,0,40,C.white));
  // population bar
  const pa=inn(t,pop65-.6,.4);if(pa>0){ctx.save();ctx.globalAlpha=pa;txt('EU జనాభా',1420,200,34,C.dim);rr(1120,240,600,56,28);ctx.fillStyle='#1e293b';ctx.fill();
    const m=1120+600*.65;ctx.strokeStyle=C.star;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(m,220);ctx.lineTo(m,316);ctx.stroke();txt('65%',m,350,34,C.star,{w:900});
    let x=1120;if(t>fr){const w=600*.15*inn(t,fr,.4);rr(x,240,w,56,[28,0,0,28]);ctx.fillStyle=C.green;ctx.fill();txt('FR ≈15%',x+45,270,20,C.white);x+=600*.15;}
    if(t>de){const w=600*.19*inn(t,de,.4);ctx.fillStyle=C.amber;ctx.fillRect(x,240,w,56);txt('DE ≈19%',x+57,270,20,C.bg);}ctx.restore();}
  chip(t,fr-.1,1420,480,'ఫ్రాన్స్: అనుకూలంగా ఓటు',C.green,{sz:30,icon:c=>IC.check(c)});
  chip(t,de-.1,1420,600,'జర్మనీ మద్దతు: కీలకం',C.amber,{sz:30,icon:c=>IC.vote(c)});
  src(t,need,'నియమం: EU అర్హత మెజారిటీ · జనాభా శాతాలు సుమారు (Eurostat)');
};
SC.outcomes=(t,p)=>{const ap=p.s,de=tw('outcomes','జర్మనీ'),rj=tw('outcomes','తిరస్కరిస్తే');
  grp(360,470,pop(t,ap),1,()=>{panel(-170,-110,340,220,C.white,C.panel,10);grp(0,-20,1.6,1,()=>IC.vote(C.white));txt('డిసెంబర్ 15 ఓటు',0,74,28,C.white);});
  arrow(540,430,860,260,C.green,inn(t,ap+.3,.5));arrow(540,510,860,700,C.red,inn(t,rj-.1,.5));
  grp(1240,260,pop(t,ap+.6),1,()=>{panel(-380,-150,760,300,C.green,C.panel,18);euRing(-250,0,58,inn(t,tw('outcomes','అంతటా')-.2,1.2),1);txt('ఆమోదం',60,-80,40,C.green);txt('EU అంతటా ఒకే అనుమతి',60,-10,34,C.white,{max:460});txt('దేశానికో అనుమతి అక్కర్లేదు',60,50,26,C.dim,{max:460});});
  chip(t,de-.1,1240,450,'జర్మనీ డ్రైవర్లకూ అందుబాటులోకి?',C.green,{sz:28});
  grp(1240,700,pop(t,rj-.05),1,()=>{panel(-380,-110,760,220,C.red,C.panel,18);grp(-290,0,1.4,1,()=>IC.cross(C.red));txt('తిరస్కరణ',40,-40,40,C.red);txt('ఇప్పటి జాతీయ అనుమతులకూ ప్రమాదం',40,24,30,C.white,{max:560});});
  src(t,ap,'మూలాలు: Reuters; Teslarati; basic-tutorials.com');
};
SC.undecided=(t,p)=>{const Q=[['జరుగుతుందా','15న ఓటు నిజంగా జరుగుతుందా?','ఎజెండాలో “ఓటు జరగవచ్చు”'],['షరతులు','కమిషన్ ఏ షరతులు పెడుతుంది?','ఇంకా బహిరంగం కాలేదు'],['విడుదల','విడుదల ఎప్పుడు, ఏ రూపంలో?','ఆమోదం వచ్చినా ప్రశ్నే']];
  txt('ఇంకా తేలనివి',960,180,52,C.white,{a:inn(t,p.s)});
  Q.forEach(([w,a,b],i)=>{const x=420+i*540;grp(x,500+bob(t,i,5),pop(t,tw('undecided',w)-.2),1,()=>{panel(-240,-200,480,400,C.amber,C.panel,16);grp(0,-100,1.8,1,()=>IC.q(C.amber));txt(a,0,40,32,C.white,{max:440});txt(b,0,110,26,C.dim,{max:440});});});
  for(let i=0;i<14;i++){const x=R(i)*W,y=860-((t*40+R(i*2)*700)%700);txt('?',x,y,30+R(i*3)*40,C.amber,{a:.12});}
};
SC.india=(t,p)=>{ctx.save();ctx.beginPath();ctx.rect(0,100,W,760);ctx.clip();const sky=ctx.createLinearGradient(0,100,0,860);sky.addColorStop(0,'#2a1636');sky.addColorStop(1,'#3b1d1d');ctx.fillStyle=sky;ctx.fillRect(0,100,W,760);
  const jx=960,jy=420;roadsCross(jx,jy,420,300,false,'#2b2a33');ctx.fillStyle='rgba(255,170,90,.06)';ctx.fillRect(0,100,W,760);
  const au=tw('india','ఆటోలు'),tv=tw('india','టూ'),pe=tw('india','జనం'),bu=tw('india','బస్సు'),co=tw('india','పశువులు'),ln=tw('india','లేన్'),qq=tw('india','అర్థం');
  trafficLight(jx-280,jy-230,'red',1);
  if(t>au-.3)for(let i=0;i<3;i++)autoTop(jx-180+i*72,jy+170+R(i)*20+Math.sin(t*2+i)*3,(R(i)-.5)*.3,1.1*pop(t,au-.3+i*.1));
  if(t>tv-.3)for(let i=0;i<9;i++){const k=((t-tv)*0.35+R(i*5))%1;bikeTop(lerp(-60,1980,k),jy-40+R(i*2)*120,Math.PI/2+(R(i)-.5)*.3,['#22d3ee','#f472b6','#a3e635','#f59e0b'][i%4],1.1);}
  if(t>pe-.3)for(let i=0;i<6;i++){const k=((t-pe)*0.08+R(i*3))%1;walker(jx-200+i*20,lerp(jy+170,jy-170,k),t+i,['#fbbf24','#fb7185','#93c5fd'][i%3],1.1);}
  if(t>bu-.3)busTop(jx+110,lerp(1100,jy+170,inn(t,bu-.3,1.8)),0,'#b91c1c',1.1);
  if(t>co-.3)cowTop(jx+40+Math.sin(t*.4)*10,jy-30,Math.PI/2+Math.sin(t*.5)*.2,pop(t,co-.3));
  carTop(jx-110,lerp(1060,760,inn(t,p.s,2)),0,C.blue,1.2);
  if(t>qq-.4){const a=inn(t,qq-.4,.4);cone(jx-110,690,-Math.PI/2,520,.7,'rgba(34,211,238,.35)',a);for(let i=0;i<7;i++){txt('?',jx-400+R(i*7)*700,jy-120+R(i*9)*300,46,C.amber,{a:a*(.6+.4*Math.sin(t*5+i)),w:900});}}
  ctx.restore();
  chip(t,p.s+.4,300,170,'సాయంత్రం 6 గంటలు · మన నగరం',C.amber,{sz:26});
  chip(t,ln-.1,1600,170,'లేన్ గీతలు కనిపించవు',C.red,{sz:26,icon:c=>IC.lanes(c)});
  [['ఆటోలు',au],['టూ వీలర్లు',tv],['పాదచారులు',pe],['బస్సు',bu],['పశువులు',co]].forEach(([l,t0],i)=>chip(t,t0,190+i*0+0,300+i*90,l,C.white,{sz:26}));
  grp(1560,740,pop(t,qq-.2),1,()=>{panel(-330,-70,660,140,C.cyan,'rgba(17,26,51,.95)',20);txt('యూరప్ కోసం తయారైన సిస్టమ్',0,-24,28,C.dim);txt('ఈ కూడలిని ఎలా అర్థం చేసుకుంటుంది?',0,22,30,C.white,{max:620});});
};
SC.adas=(t,p)=>{const F3=[['అడాప్టివ్','అడాప్టివ్ క్రూయిజ్ కంట్రోల్','gauge'],['లేన్','లేన్ కీప్ అసిస్ట్','lanes'],['ఎమర్జెన్సీ','ఆటోమేటిక్ ఎమర్జెన్సీ బ్రేకింగ్','brake']];
  chip(t,tw('adas','ADAS')-.1,960,180,'ADAS · కొత్త కార్లలో డ్రైవర్ అసిస్టెన్స్',C.cyan,{sz:32});
  F3.forEach(([w,l,ic],i)=>{const x=420+i*540;grp(x,430,pop(t,tw('adas',w)-.1),1,()=>{panel(-240,-160,480,320,C.blue,C.panel,16);grp(0,-50,2,1,()=>IC[ic](C.cyan));txt(l,0,90,32,C.white,{max:440});});});
  stamp(t,tw('adas','సహాయకులు')-.1,760,720,'సహాయకులు మాత్రమే',C.green,-.04,48);
  stamp(t,tw('adas','కాదు')-.1,1300,720,'డ్రైవర్ కాదు',C.red,.05,48);
};
SC.questions=(t,p)=>{const qs=[['ఒకటి','ఏ పరిస్థితుల్లో పనిచేస్తుంది?',['lanes','rain','moon'],'మాన్యువల్ చదవండి',C.cyan,'మాన్యువల్'],['రెండు','ఎప్పుడు ఆగుతుంది? ఎలా తెలుస్తుంది?',['bell','warn'],'హెచ్చరికలు గుర్తుపెట్టుకోండి',C.blue,'హెచ్చరిక'],['మూడు','బాధ్యత ఎవరిది?',['person'],'లెవల్ 2లో సమాధానం ఒక్కటే',C.amber,'సమాధానం']];
  txt('ఆధారపడే ముందు 3 ప్రశ్నలు',960,170,48,C.white,{a:inn(t,p.s)});
  qs.forEach(([w,q,ics,tip,col,tw2],i)=>{const t0=tw('questions',w)-.15,x=380+i*580;grp(x,480,pop(t,t0),1,()=>{panel(-260,-220,520,440,col,C.panel,16);txt(String(i+1),0,-160,64,col,{w:900});txt(q,0,-70,30,C.white,{max:470});
    ics.forEach((ic,j)=>grp((j-(ics.length-1)/2)*110,30,1,1,()=>IC[ic](col)));txt(tip,0,140,28,C.dim,{a:inn(t,tw('questions',tw2)-.1),max:470});});});
  stamp(t,tw('questions','మీదే')-.12,1540,780,'మీదే',C.amber,-.1,64);
};
SC.outro=(t,p)=>{grp(960,250,pop(t,p.s),1,()=>{txt('పేరు ముఖ్యం కాదు',0,-40,52,C.dim);txt('అది నిజంగా ఏం చేయగలదు, అదే ముఖ్యం',0,40,56,C.white,{glow:16,gc:C.blue,max:1600});});
  chip(t,tw('outro','అప్‌డేట్')-.1,960,450,'డిసెంబర్ 15 ఓటు ఫలితం తర్వాత అప్‌డేట్',C.star,{sz:32,icon:c=>IC.cal(c)});
  grp(960,650,pop(t,tw('outro','జంక్షన్')-.1),1,()=>{ctx.save();ctx.fillStyle=C.panel;ctx.strokeStyle=C.cyan;ctx.lineWidth=5;ctx.shadowColor=C.cyan;ctx.shadowBlur=26;ctx.beginPath();ctx.roundRect(-460,-110,920,220,50);ctx.moveTo(-300,106);ctx.lineTo(-360,170);ctx.lineTo(-220,108);ctx.fill();ctx.stroke();ctx.restore();
    grp(-360,0,1.4,1,()=>IC.pin(C.red));txt('మీ నగరంలో ఏ జంక్షన్?',60,-30,46,C.white);txt('కామెంట్‌లో చెప్పండి',60,34,36,C.cyan,{a:inn(t,tw('outro','కామెంట్‌లో')-.1)});});
};


/* custom thumbnail for engine/thumb.py */
window.thumb=function(){ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.filter='none';ctx.fillStyle=C.bg;ctx.fillRect(0,0,W,H);
  ctx.save();ctx.translate(0,-40);ctx.scale(1,1.45);city(3.2,.15);ctx.restore();
  const g=ctx.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(5,7,13,.92)');g.addColorStop(.55,'rgba(5,7,13,.55)');g.addColorStop(1,'rgba(5,7,13,.05)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  euRing(1540,290,120,1,1);
  carSide(1380,860,2.1,C.blue,0);
  grp(1740,640,1,1,()=>{ctx.save();ctx.shadowColor=C.amber;ctx.shadowBlur=40;IC.warn(C.amber);ctx.restore();},0);ctx.save();ctx.translate(1740,640);ctx.scale(2.6,2.6);IC.warn(C.amber);ctx.restore();
  bigText('“FULL SELF-DRIVING”',80,150,92,C.white,{w:900,sw:12});
  ctx.save();ctx.strokeStyle=C.red;ctx.lineWidth=18;ctx.lineCap='round';ctx.shadowColor=C.red;ctx.shadowBlur=20;ctx.beginPath();ctx.moveTo(70,165);ctx.lineTo(1060,135);ctx.stroke();ctx.restore();
  bigText('డ్రైవర్ దృష్టి',80,390,150,C.white,{sw:22});
  bigText('తిప్పొచ్చా?',80,590,190,C.star,{sw:26,glow:30});
  ctx.save();rr(80,760,700,120,60);ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=30;ctx.fill();ctx.restore();
  txt('డిసెంబర్ 15 · EU ఓటు',430,822,64,C.white);
};
