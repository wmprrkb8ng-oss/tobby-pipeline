/* ---- instants-clés (mots de la vraie voix) ---- */
const w=(x,k,d)=>WT(x,k,B[k]+d);
const tNAV=w('NAVIRES',0,1.7),tVRAIE=w('VRAIE',0,3.5),tJESS=w('JESSOP',0,4.8),
 tHOT=w('HÔTESSE',1,.8),tM11=w('MILLE',1,3.2),tOLY=w("L'OLYMPIC",1,5.5),tPERC=w('PERCUTÉ',1,6.4),tMAIS=w('MAIS',1,8),tSORT=w('SORT',1,9),
 tANN=w("L'ANNÉE",2,.1),tTIT=w('TITANIC',2,1.9),tHEU=w('HEURTE',2,2.5),tOFF=w('OFFICIER',2,4),tBEBE=w('BÉBÉ',2,5.2),tCAN=w('CANOT',2,7),
 tMAT3=w('MATIN',3,.2),tREC=w('RECUEILLE',3,1.7),tSAUV=w('SAUVÉE',3,3.1),tDEU=w('DEUXIÈME',3,4),
 tM16=w('MILLE',4,.1),tGUE=w('GUERRE',4,1.5),tINF=w('INFIRMIÈRE',4,2.5),tBRI=w('BRITANNIC',4,3.6),tJUM=w('JUMEAU',4,4.8),
 tMAT5=w('MATIN',5,.2),tMINE=w('MINE',5,.9),tEXP=w('EXPLOSE',5,1.3),tCINQ5=w('CINQUANTE',5,2.6),tGEA=w('GÉANT',5,4.1),tDISP=w('DISPARU',5,4.7),
 tCAN6=w('CANOT',6,.2),tASP=w('ASPIRÉ',6,.6),tHEL=w('HÉLICES',6,1.4),tSAUT=w('SAUTE',6,2.6),tCOG=w('COGNE',6,3.5),tSURV=w('SURVIT',6,5),
 tTRAV=w('TRAVAILLÉ',7,.2),tCINQ7=w('CINQUANTE',7,3.5),tVECU=w('VÉCU',7,4.6),tQUATRE=w('QUATRE',7,6.4),
 tSURN=w('SURNOMMÉE',8,.3),tMISS=w('MISS',8,1.1),tINS=w('INSUBMERSIBLE',8,1.6),
 tOSER=w('OSERAIS',9,.8);
/* ---- HUD : navires survécus (sous la barre TikTok) ---- */
const CT=[tSORT,tSAUV,tSURV],cnt=t=>t>=tSURV?3:t>=tSAUV?2:t>=tSORT?1:0;
function shipIcon(cx,cy,on,k=1){ctx.save();ctx.translate(cx,cy);ctx.scale(k,k);const c=on?GRN:'#4a5078';
  rr(-8,-12,5,8,1);fs(c,true,2);rr(-1,-12,5,8,1);fs(c,true,2);rr(-12,-4,24,6,2);fs('#e9ecf7',true,2);
  ctx.beginPath();ctx.moveTo(-15,2);ctx.lineTo(15,2);ctx.lineTo(10,9);ctx.lineTo(-10,9);ctx.closePath();fs(c,true,2.5);ctx.restore()}
function hudC(t){const c=cnt(t);ctx.save();ctx.textBaseline='middle';ctx.textAlign='left';
  rr(30,84,300,42,12);fs('rgba(12,16,40,.9)',true,3);ctx.strokeStyle=c==3?YEL:BLU;ctx.lineWidth=3;ctx.stroke();
  ctx.font='700 8px P';ctx.fillStyle='#cfe8ff';ctx.fillText('NAVIRES SURVÉCUS',40,95);
  for(let i=0;i<3;i++)shipIcon(60+i*52,112,i<c,i<c?1+.4*pk(t,CT[i],.4):1);
  ctx.font='700 22px P';ctx.textAlign='right';ctx.fillStyle=c==3?YEL:'#fff';ctx.fillText(c+'/3',316,108);ctx.restore()}
/* ---- personnage et accessoires ---- */
function tob(x,y,s,o={},fx={}){mini(x,y,s,o);ctx.save();ctx.translate(x,y);ctx.scale(s*(o.flip||1),s);
  if(fx.vest){rr(-18,4,36,36,10);fs(ORG,true,3);ctx.fillStyle='#fff';ctx.fillRect(-3,4,6,36)}
  if(fx.uni){rr(-18,4,36,36,10);fs('#2b3a6a',true,3);ctx.fillStyle=YEL;ctx.fillRect(-9,14,5,5);ctx.fillRect(4,14,5,5)}
  if(fx.cap){ctx.beginPath();ctx.roundRect(-22,-52,44,17,8);fs(fx.ccol||'#fff',true,3);ctx.fillStyle=fx.ccol?YEL:'#2b3a6a';ctx.fillRect(-22,-40,44,4)}
  if(fx.nurse){ctx.fillStyle=RED;ctx.fillRect(-2.5,-50,5,11);ctx.fillRect(-6,-47,12,5)}
  if(fx.bump){ctx.beginPath();ctx.arc(15,-42,8,0,7);fs('#ff9a7a',true,2.5);for(let i=0;i<3;i++){const a=T*5+i*2.1;ctx.fillStyle=YEL;ctx.fillRect(Math.cos(a)*32-3,-50+Math.sin(a)*10-3,6,6)}}
  if(fx.baby){ctx.save();ctx.translate(fx.bx??24,fx.by??14);baby(0,0,1);ctx.restore()}
  ctx.restore()}
function baby(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.ellipse(0,6,13,17,.3,0,7);fs('#fff',true,2.5);ctx.beginPath();ctx.arc(0,-12,9,0,7);fs(PSK,true,2.5);ctx.fillStyle=INK;ctx.beginPath();ctx.arc(-3,-12,1.4,0,7);ctx.arc(3,-12,1.4,0,7);ctx.fill();ctx.fillStyle='#ffb3c8';ctx.beginPath();ctx.arc(0,-19,6,Math.PI,0);ctx.fill();ctx.restore()}
function sea(y,u,c1='#2a74d6',c2='#0b3470',amp=4){ctx.beginPath();ctx.moveTo(0,H);for(let x=0;x<=W+10;x+=10)ctx.lineTo(x,y+Math.sin(x*.045+u*2)*amp);ctx.lineTo(W,H);ctx.closePath();const g=ctx.createLinearGradient(0,y,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=2;ctx.beginPath();for(let x=0;x<=W+10;x+=10){const yy=y+Math.sin(x*.045+u*2)*amp;x?ctx.lineTo(x,yy):ctx.moveTo(x,yy)}ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.22)';for(let i=0;i<9;i++){const x=((i*83+u*20*(i%2?1:-1))%380+380)%380-10,yy=y+22+(i*37)%(H-y-30);ctx.fillRect(x,yy,24,3)}}
function ship(x,y,s,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(o.tilt||0);ctx.scale(s*(o.flip||1),s);
  if(o.smoke){ctx.fillStyle='rgba(220,220,235,.55)';for(let i=0;i<4;i++){const q=(T*.6+i/4)%1;ctx.beginPath();ctx.arc(-44+i*32+q*18,-100-q*50,6+q*14,0,7);ctx.fill()}}
  for(const fx of[-52,-20,12,44]){rr(fx,-92,16,40,3);fs(o.fun||'#e0a63a',true,3);ctx.fillStyle=INK;ctx.fillRect(fx+1.5,-92,13,8)}
  rr(-84,-60,168,34,5);fs(o.cab||'#f4efe6',true,3.5);ctx.fillStyle=o.lit?'#ffe27a':'#8fb4d8';for(let i=0;i<11;i++)ctx.fillRect(-76+i*14,-50,8,7);
  ctx.beginPath();ctx.moveTo(-118,-26);ctx.lineTo(120,-26);ctx.lineTo(104,16);ctx.lineTo(-100,16);ctx.closePath();fs(o.hull||'#1d2a4a',true,4);
  ctx.fillStyle=o.stripe||'#fff';ctx.fillRect(-112,-20,228,4);
  if(o.cross){ctx.fillStyle=RED;ctx.fillRect(-4,-22,8,30);ctx.fillRect(-15,-11,30,8)}
  ctx.restore()}
function liner(x,y,s,o={}){ship(x,y,s,Object.assign({smoke:1},o))}
function britannic(x,y,s,o={}){ship(x,y,s,Object.assign({hull:'#f6f6f2',stripe:'#2fa86a',cab:'#f6f6f2',cross:1},o))}
function warship(x,y,s,o={}){ship(x,y,s,Object.assign({hull:'#7b8394',cab:'#9aa3b5',fun:'#6a7283',stripe:'#5a6173'},o))}
function iceberg(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(-70,10);ctx.lineTo(-50,-40);ctx.lineTo(-30,-30);ctx.lineTo(-5,-90);ctx.lineTo(20,-50);ctx.lineTo(40,-65);ctx.lineTo(75,10);ctx.closePath();fs('#e9f6ff',true,4);ctx.fillStyle='#bcd8f0';ctx.beginPath();ctx.moveTo(-5,-90);ctx.lineTo(20,-50);ctx.lineTo(0,10);ctx.lineTo(-20,-30);ctx.closePath();ctx.fill();ctx.restore()}
function lifeboat(x,y,s,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(-64,-12);ctx.lineTo(64,-12);ctx.quadraticCurveTo(50,20,0,22);ctx.quadraticCurveTo(-50,20,-64,-12);ctx.closePath();fs('#d9a45a',true,4);ctx.fillStyle='#fff';ctx.fillRect(-60,-6,120,5);ctx.restore()}
function mine(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);for(let i=0;i<8;i++){ctx.save();ctx.rotate(i*Math.PI/4);rr(-3,-30,6,12,2);fs('#8a92a8',true,2);ctx.restore()}ctx.beginPath();ctx.arc(0,0,22,0,7);fs('#3a3f55',true,4);ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(-8,-9,5,8,.5,0,7);ctx.fill();ctx.restore()}
function boom(x,y,k){if(k<=0)return;ctx.save();ctx.translate(x,y);const r=40+110*k;ctx.globalAlpha=Math.max(0,1-k*.7);ctx.beginPath();for(let i=0;i<20;i++){const a=i*Math.PI/10,rr_=i%2?r*.55:r;ctx.lineTo(Math.cos(a)*rr_,Math.sin(a)*rr_)}ctx.closePath();fs('#ff7a1a',true,4);ctx.beginPath();for(let i=0;i<20;i++){const a=i*Math.PI/10+.15,rr_=i%2?r*.3:r*.62;ctx.lineTo(Math.cos(a)*rr_,Math.sin(a)*rr_)}ctx.closePath();ctx.fillStyle='#ffe45a';ctx.fill();ctx.restore()}
function prop(x,y,s,u){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(u*9);for(let i=0;i<3;i++){ctx.save();ctx.rotate(i*2.094);ctx.beginPath();ctx.ellipse(0,-30,11,30,0,0,7);fs('#c9a14a',true,3.5);ctx.restore()}ctx.beginPath();ctx.arc(0,0,10,0,7);fs('#8a6a2a',true,3.5);ctx.restore()}
function clock(x,y,s,m){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.arc(0,0,44,0,7);fs('#fff',true,5);for(let i=0;i<12;i++){const a=i*Math.PI/6;ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(Math.sin(a)*36,-Math.cos(a)*36);ctx.lineTo(Math.sin(a)*41,-Math.cos(a)*41);ctx.stroke()}
  ctx.strokeStyle=RED;ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.sin(m*.1047)*32,-Math.cos(m*.1047)*32);ctx.stroke();ctx.restore()}
function ring(x,y,r,u=0){ctx.save();ctx.translate(x,y);ctx.rotate(u*.3);for(let i=0;i<8;i++){ctx.beginPath();ctx.arc(0,0,r,i*Math.PI/4,(i+1)*Math.PI/4);ctx.strokeStyle=INK;ctx.lineWidth=r*.52;ctx.stroke();ctx.strokeStyle=i%2?'#fff':RED;ctx.lineWidth=r*.4;ctx.stroke()}ctx.restore()}
function cal(x,y,s,top,big_,c=RED,k=1){ctx.save();ctx.translate(x,y);ctx.scale(s*k,s*k);rr(-52,-60,104,120,10);fs('#fff',true,4.5);rr(-52,-60,104,30,10);fs(c,true,4.5);ctx.fillStyle='#fff';ctx.font='700 14px P';ctx.textAlign='center';ctx.fillText(top,0,-39);ctx.fillStyle=INK;ctx.font='700 '+(big_.length>3?30:50)+'px P';ctx.fillText(big_,0,26);for(const sx of[-28,28]){rr(sx-4,-70,8,18,3);fs('#8892a8',true,2.5)}ctx.restore()}
function confetti(u,n=26){for(let i=0;i<n;i++){const q=(u*.45+i/n)%1;ctx.fillStyle=[RED,YEL,BLU,GRN,ORG][i%5];ctx.save();ctx.translate((i*47)%340+10+Math.sin(u*3+i)*8,110+q*430);ctx.rotate(u*4+i);ctx.fillRect(-4,-2,8,4);ctx.restore()}}
function bubbles(u,x0,y0,n=14){ctx.save();ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=2.5;for(let i=0;i<n;i++){const q=(u*.5+i/n)%1;ctx.beginPath();ctx.arc(x0+Math.sin(i*5+u*3)*50+((i*37)%80-40),y0-q*180,4+(i%3)*3,0,7);ctx.stroke()}ctx.restore()}
function splash(x,y,k){if(k<=0)return;ctx.save();ctx.globalAlpha=Math.max(0,1.2-k);ctx.strokeStyle='#fff';ctx.lineWidth=4;for(let i=0;i<7;i++){const a=-Math.PI+i*Math.PI/6.5,r=18+50*k;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5);ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);ctx.stroke()}ctx.restore()}
function pier(y){ctx.fillStyle='#8a5a3a';ctx.fillRect(0,y,W,H-y);ctx.fillStyle='#6a4228';for(let x=0;x<W;x+=48)ctx.fillRect(x,y,3,H-y);ctx.fillStyle='#a8744a';ctx.fillRect(0,y,W,6)}
function day(){bg('#6ec3ff','#d6f0ff');cloud(70,200,.9);cloud(280,240,.8)}
function night(){bg('#050818','#16224a');stars(46,330,9)}
/* ================= SCÈNES ================= */
function S0a(t,u){day();sea(330,u);liner(200,336,.9,{});pier(470);tob(90,470-68*1.5,1.5,{ar:.5},{cap:1});pill(180,150,262,'ET SI TU SURVIVAIS ?',RED,'#fff',14,34)}
function S0b(t,u){day();sea(250,u,'#3a86e0','#0b3470');const k=seg(t,tNAV,tNAV+.3);ship(95,305,.42,{});ship(240,375,.55,{});ship(120,460,.7,{});pill(180,150,262,'TROIS NAVIRES GÉANTS',BLU,'#fff',13,34);ctx.save();ctx.translate(235,230);ctx.scale(k,k);pill(0,0,120,'3 NAVIRES',YEL,INK,15,36);ctx.restore()}
function S0c(t,u){day();sea(360,u);liner(210,366,.7,{});pier(470);tob(100,470-68*1.6,1.6,{ar:.3},{cap:1});const k=seg(t,tJESS,tJESS+.3);pill(180,150,236,'UNE VRAIE FEMME',GRN,'#fff',15,34);ctx.save();ctx.translate(180,235);ctx.scale(k,k);pill(0,0,230,'VIOLET JESSOP',YEL,INK,19,42);ctx.restore()}
function S1a(t,u){day();sea(350,u);liner(190,356,.95,{});pier(480);tob(120,480-68*1.5,1.5,{ar:.4,step:1},{cap:1});pill(180,150,262,'HÔTESSE DE PAQUEBOT',BLU,'#fff',13,34)}
function S1b(t,u){day();sea(410,u);liner(170,416,.9,{});pill(180,150,236,'LE NAVIRE : OLYMPIC',BLU,'#fff',13,34);pop(t,tM11,k=>cal(100,290,.85,'SEPT.','1911',RED,k))}
function S1c(t,u){const v=Math.max(0,t-tPERC);day();sea(410,u);const hx=Math.max(215,380-120*Math.min(1,(t-tOLY)/(tPERC-tOLY)));liner(130,416,.8,{});warship(hx,416,.5,{flip:-1});if(v>0&&v<.7)boom(205,380,v/.7);pill(180,150,262,'UN BATEAU DE GUERRE',RED,'#fff',13,34)}
function S1d(t,u){bg('#7a3af0','#2a0f6a');rays(180,300,'#fff',20,u,.1);dots('#fff',.07,0,H,26,4);tob(170,375,1.5,{ar:.8,open:true},{cap:1});big('✓',270,300,64,GRN,0,seg(t,tSORT,tSORT+.25));pill(180,150,236,'ELLE S\'EN SORT !',GRN,'#fff',16,34)}
function S2a(t,u){night();moon(290,215,16);sea(430,u,'#16336e','#050c24');ship(150,436,.85,{lit:1,smoke:1});pill(180,150,262,'L\'ANNÉE SUIVANTE',BLU,'#fff',14,34);cal(80,265,.55,'AVRIL','1912',RED,1);pop(t,tTIT,k=>{ctx.translate(225,300);ctx.scale(k,k);pill(0,0,150,'TITANIC',YEL,INK,18,38)})}
function S2b(t,u){night();const v=Math.max(0,t-tHEU),sh=v>0&&v<.5?(.5-v)*10:0;ctx.save();ctx.translate((rnd()-.5)*sh,(rnd()-.5)*sh);sea(430,u,'#16336e','#050c24');iceberg(250,435,1.35);ship(110+Math.min(30,v*30),436,.8,{lit:1});ctx.restore();if(v>0&&v<.7)boom(190,390,v/.7);pill(180,150,236,'IL HEURTE UN ICEBERG',RED,'#fff',13,34)}
function S2c(t,u){night();ctx.fillStyle='#2a3a6a';ctx.fillRect(0,470,W,170);ctx.fillStyle='#4a5a8a';ctx.fillRect(0,470,W,5);const k=cl((t-tBEBE)/.9);tob(250,470-68*1.3,1.3,{ar:.4,flip:-1},{cap:1});tob(70,470-68*1.3,1.3,{ar:.5},{cap:1,ccol:'#fff',uni:1});if(k<1)baby(lerp(125,205,k),360,1);else baby(205,360,1);pill(180,150,262,'UN OFFICIER LUI CONFIE',ORG,'#fff',12,34);pop(t,tBEBE,q=>{ctx.translate(180,265);ctx.scale(q,q);pill(0,0,150,'UN BÉBÉ !',YEL,INK,18,38)})}
function S2d(t,u){night();moon(60,215,14);ship(255,400,.4,{lit:1,tilt:.1});const by=455+Math.sin(u*2)*3;tob(150,by-50,1.15,{ar:.3},{cap:1,baby:1,bx:24,by:16});lifeboat(150,by,1.1,Math.sin(u*2)*.04);sea(by+6,u,'#16336e','#050c24');pill(180,150,262,'CANOT DE SAUVETAGE',BLU,'#fff',13,34)}
function S3a(t,u){bg('#ff9a62','#ffe1a8');cglow(300,330,150,'rgba(255,240,170,.8)');ctx.beginPath();ctx.arc(300,330,34,0,7);ctx.fillStyle='#fff2b0';ctx.fill();cloud(70,230,.8);ship(235,420,.62,{hull:'#3a2a2a',cab:'#f0e0d0',smoke:1});const by=470+Math.sin(u*2)*3;tob(110,by-50,1.1,{ar:.3},{cap:1,baby:1});lifeboat(110,by,1,Math.sin(u*2)*.04);sea(by+6,u,'#3a7ad0','#12407a');pill(180,150,236,'AU MATIN',YEL,INK,16,34)}
function S3b(t,u){bg('#7a3af0','#2a0f6a');rays(180,300,'#fff',20,u,.12);confetti(u);tob(170,380,1.5,{ar:.9,open:true},{cap:1,baby:1,bx:26,by:14});big('SAUVÉE !',180,250,40,YEL,-.05,seg(t,tSAUV,tSAUV+.25));pill(180,150,262,'UN AUTRE NAVIRE ARRIVE',GRN,'#fff',12,34);pop(t,tDEU,k=>{ctx.translate(180,445);ctx.scale(k,k);pill(0,0,236,'2e FOIS !',ORG,'#fff',20,42)})}
function S4a(t,u){bg('#7a8ab0','#c8d0e4');dcloud(70,215,1);dcloud(290,250,.9);warship(180,430,.7,{});ctx.fillStyle='#4a5a7a';ctx.fillRect(0,430,W,H-430);cal(110,300,.9,'ANNÉE','1916',RED,1+.02*Math.sin(u*5));pill(180,150,236,'EN 1916 : LA GUERRE',RED,'#fff',14,34)}
function S4b(t,u){bg('#e9f6ff','#cfe6ff');rr(210,230,80,80,10);fs('#fff',true,4);ctx.fillStyle=RED;ctx.fillRect(244,242,12,56);ctx.fillRect(222,264,56,12);tob(130,380,1.6,{ar:.3},{cap:1,nurse:1});pill(180,150,236,'ELLE DEVIENT INFIRMIÈRE',GRN,'#fff',12,34)}
function S4c(t,u){bg('#8fd3ff','#e9f6ff');cloud(70,210,.8);sea(420,u);ship(270,396,.5,{lit:1});ctx.fillStyle='rgba(143,211,255,.55)';ctx.fillRect(190,330,170,70);britannic(150,426,.95,{smoke:1});sea(426,u,'#2a74d6','#0b3470');pill(180,150,236,'LE BRITANNIC',BLU,'#fff',16,34);pop(t,tJUM,k=>{ctx.translate(180,300);ctx.scale(k,k);pill(0,0,262,'JUMEAU DU TITANIC',YEL,INK,15,38)})}
function S5a(t,u){day();sea(410,u);britannic(160,416,.9,{smoke:1});pill(180,150,236,'UN MATIN',BLU,'#fff',17,34)}
function S5b(t,u){const v=Math.max(0,t-tEXP),sh=v>0&&v<.6?(.6-v)*8:0;day();ctx.save();ctx.translate((rnd()-.5)*sh,(rnd()-.5)*sh);britannic(160,400,.9,{tilt:.03*Math.min(1,v*3)});sea(400,u,'#2a74d6','#0b3470');if(v<=0)mine(150,445,1.1);boom(150,430,v/.8);ctx.restore();pill(180,150,236,'UNE MINE EXPLOSE',RED,'#fff',14,34)}
function S5c(t,u){const k=cl((t-tCINQ5)/(tGEA-tCINQ5));day();britannic(160,410+40*k,.9,{tilt:.05+.25*k});sea(420,u);pill(180,150,236,'EN 55 MINUTES',ORG,'#fff',16,34);clock(80,290,.8,5+50*k);pop(t,tCINQ5+.2,q=>{ctx.translate(235,290);ctx.scale(q,q);pill(0,0,130,'55 MIN',YEL,INK,22,44)})}
function S5d(t,u){const k=cl((t-tGEA)/(tDISP+.8-tGEA));day();britannic(160+20*k,410+110*k,.9,{tilt:.3+.45*k});sea(425,u);bubbles(u,170,470,12);pill(180,150,262,'LE GÉANT A DISPARU',RED,'#fff',13,34)}
function S6a(t,u){const k=cl((t-tCAN6)/(tHEL-tCAN6+1.2));bg('#4aa0e8','#bfe6ff');cloud(70,230,.8);prop(250,400,1.2,u);const bx=90+110*k,by=470+Math.sin(u*3)*3;tob(bx,by-50,1.1,{ar:.5,open:true},{cap:1,nurse:1});lifeboat(bx,by,1,Math.sin(u*3)*.05);sea(by+6,u,'#2a74d6','#0b3470',5);pill(180,150,236,'UN CANOT ASPIRÉ !',RED,'#fff',14,34)}
function S6b(t,u){const k=cl((t-tSAUT)/.7);bg('#4aa0e8','#bfe6ff');cloud(70,230,.8);prop(300,330,.8,u);tob(180-30*k,300+130*k,1.5,{ar:.9,open:true,spread:10},{cap:1,nurse:1});sea(440,u,'#2a74d6','#0b3470',5);splash(160,440,cl((t-tSAUT-.7)/.7));pill(180,150,236,'ELLE SAUTE À L\'EAU',ORG,'#fff',13,34)}
function S6c(t,u){const sh=Math.max(0,.7-(t-tCOG))*10;bg('#4aa0e8','#bfe6ff');ctx.save();ctx.translate((rnd()-.5)*sh,(rnd()-.5)*sh);tob(180,385,1.6,{ar:.7,open:true},{cap:1,nurse:1,bump:1});ctx.restore();sea(470,u,'#2a74d6','#0b3470',5);big('AÏE !',265,300,40,YEL,.08,seg(t,tCOG,tCOG+.2));pill(180,150,262,'ELLE SE COGNE LA TÊTE',RED,'#fff',12,34)}
function S6d(t,u){bg('#7a3af0','#2a0f6a');rays(180,300,'#fff',20,u,.12);confetti(u);tob(170,380,1.5,{ar:.9,open:true},{vest:1,cap:1,nurse:1});big('3/3 !',180,250,44,YEL,-.05,seg(t,tSURV,tSURV+.25));pill(180,150,236,'ELLE SURVIT ENCORE !',GRN,'#fff',14,34)}
function S7a(t,u){day();sea(350,u);liner(190,356,.95,{});pier(480);tob(120,480-68*1.5,1.5,{ar:.4,step:1},{cap:1});pill(180,150,236,'SUR LES MERS',BLU,'#fff',16,34);pop(t,tCINQ7,k=>cal(240,290,.8,'FIN','1950',ORG,k))}
function S7b(t,u){bg('#8fd3ff','#eefaff');cloud(70,200,.8);cloud(290,235,.7);ground(450,'#5ab55a','#3e9a45');house(100,455,1.4,true);pine(280,452,1.1,'#2f7a4a');tob(215,450-68*1.4,1.4,{ar:.3},{});pill(180,150,236,'EN PAIX',GRN,'#fff',17,34);pop(t,tQUATRE,k=>{ctx.translate(180,255);ctx.scale(k,k);pill(0,0,200,'JUSQU\'À 83 ANS',YEL,INK,19,42)})}
function S8(t,u){bg('#1c2048','#4a3f86');stars(26,300,3);cglow(180,330,170,'rgba(255,220,120,.35)');const k=seg(t,tMISS,tMISS+.3);ring(180,350,90,u);tob(180,360,1.3,{ar:.3+.2*Math.sin(u*4),open:true},{cap:1});pill(180,150,262,'MISS INSUBMERSIBLE',ORG,'#fff',15,36);ctx.save();ctx.translate(180,235);ctx.scale(k,k);big('★★★',0,0,30,YEL,0,1);ctx.restore()}
function S9(t,u){bg('#7a3af0','#2a0f6a');rays(180,300,'#fff',20,u,.1);dots('#fff',.08,0,H,26,4);tob(170,375,1.5,{ar:.3+.2*Math.sin(u*4),open:true},{cap:1});big('ET TOI ?',180,230,48,YEL,-.04);pop(t,tOSER,k=>{ctx.translate(180,300);ctx.scale(k,k);pill(0,0,236,'TU OSERAIS ?',RED,'#fff',20,44)})}
/* ---- enchaînement : plusieurs plans par paragraphe ---- */
const PLAN=[[B[0],S0a],[tNAV-.15,S0b],[tVRAIE-.1,S0c],[B[1],S1a],[tM11-.2,S1b],[tOLY+.3,S1c],[tMAIS-.1,S1d],[B[2],S2a],[tHEU-.2,S2b],[tOFF-.2,S2c],[tCAN-.2,S2d],[B[3],S3a],[tSAUV-.2,S3b],[B[4],S4a],[tINF-.2,S4b],[tBRI-.2,S4c],[B[5],S5a],[tMINE-.2,S5b],[tCINQ5-.15,S5c],[tGEA-.15,S5d],[B[6],S6a],[tSAUT-.2,S6b],[tCOG-.2,S6c],[tSURV-.2,S6d],[B[7],S7a],[tVECU-.2,S7b],[B[8],S8],[B[9],S9]];
CUTS=PLAN.map(p=>p[0]);
const planOf=t=>{let k=0;for(let i=0;i<PLAN.length;i++)if(t>=PLAN[i][0])k=i;return k};
window.frame=function(i){const t=i/30;ctx.setTransform(3,0,0,3,0,0);ctx.clearRect(0,0,W,H);const k=planOf(t);seed=i*13+1;const lc=PLAN[k][0];const kk=cl((t-lc)/.3),zs=1+.06*(1-kk)*(1-kk),sh=(1-kk)*5;T=t;
  ctx.save();ctx.translate(W/2,H/2);ctx.scale(zs,zs);ctx.translate(-W/2+(rnd()-.5)*sh,-H/2+(rnd()-.5)*sh);PLAN[k][1](t,t-lc);ctx.restore();
  hudC(t);capS(t,520);if(window.SAFE){ctx.fillStyle='rgba(255,0,0,.3)';ctx.fillRect(0,0,W,75);ctx.fillRect(300,327,60,252);ctx.fillRect(0,579,W,61);ctx.fillRect(0,75,17,504);ctx.fillRect(343,75,17,252)}
  const f=Math.max(1-t/.2,(t-(TOT-.4))/.4);if(f>0){ctx.fillStyle=`rgba(0,0,0,${cl(f)})`;ctx.fillRect(0,0,W,H)}return i};
document.fonts.load('700 38px P').then(()=>{window.READY=1});
</script></body></html>
