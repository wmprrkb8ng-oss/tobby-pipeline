/* ---- Douglas Corrigan, New York → Irlande, juillet 1938 : instants-clés (mots de la vraie voix) ---- */
const w=(x,k,d)=>WT(x,k,B[k]+d);
const tPART=w('PARTAIS',0,.4),tCAL0=w('CALIFORNIE',0,1.1),tATT=w('ATTERRISSAIS',0,2.4),tIRL0=w('IRLANDE',0,3),tPIL=w('PILOTE',0,3.9),tDOUG=w('DOUGLAS',0,4.8),
 tTRENTE=w('TRENTE',1,.5),tREVE=w('RÊVE',1,1.4),tOCEAN=w("L'OCÉAN",1,2.2),tMAIS1=w('MAIS',1,3.9),tINTER=w('INTERDIT',1,4.5),
 tVIEIL=w('VIEIL',2,.7),tTROIS=w('TROIS',2,1.8),tDOL=w('DOLLARS',2,2.4),tRAF=w('RAFISTOLÉ',2,3.6),
 tJUIL=w('JUILLET',3,.5),tDEC=w('DÉCOLLE',3,1.2),tOFF=w('OFFICIELLEMENT',3,2.2),tCAL3=w('CALIFORNIE',3,3.2),tMAIS3=w('MAIS',3,4),tAUTRE=w("L'AUTRE",3,4.7),
 tRADIO=w('RADIO',4,.3),tJUSTE4=w('JUSTE',4,.7),tBOUS4=w('BOUSSOLE',4,1.2),tCHOC=w('CHOCOLAT',4,2),tBISC=w('BISCUITS',4,2.8),
 tESS=w("L'ESSENCE",5,.9),tINON=w('INONDE',5,1.5),tPERCE=w('PERCE',5,2.8),tPLAN=w('PLANCHER',5,3.4),tTOURN=w('TOURNEVIS',5,4.2),tEVAC=w("L'ÉVACUER",5,4.9),
 tVINGT=w('VINGT',6,.1),tPOSE=w('POSE',6,1.4),tDUB=w('DUBLIN',6,2),tLANCE=w('LANCE',6,2.5),tJE=w('JE',6,3.2),tOU=w('OÙ',6,4.2),
 tEXC=w('EXCUSE',7,.2),tNUA=w('NUAGES',7,1),tBOUS7=w('BOUSSOLE',7,1.9),tAUTO=w('AUTORITÉS',7,3.2),tNY7=w("N'Y",7,3.6),
 tLIC=w('LICENCE',8,.2),tSUSP=w('SUSPENDUE',8,.7),tJUSTE8=w('JUSTE',8,2),tRENT=w('RENTRER',8,2.9),tBAT=w('BATEAU',8,3.3),
 tFOULE=w('FOULE',9,.9),tHER=w('HÉROS',9,2.4),tSURN=w('SURNOM',9,3.1),tCORR=w('CORRIGAN',9,3.8),tMAUV=w('MAUVAIS',9,4.5),
 tVIE=w('VIE',10,.3),tJURE=w('JURÉ',10,1),tERR=w('ERREUR',10,2.1),tTOI=w('TOI',10,2.8),tCROIS=w('CROIS',10,3.4);
/* ---------------- accessoires ---------------- */
function cross(x,y,r,k=1){ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.lineCap='round';for(const [c,wd] of[[INK,18],[RED,11]]){ctx.strokeStyle=c;ctx.lineWidth=wd;ctx.beginPath();ctx.moveTo(-r,-r);ctx.lineTo(r,r);ctx.moveTo(r,-r);ctx.lineTo(-r,r);ctx.stroke()}ctx.restore()}
function confetti(u,n=34,y0=140){for(let i=0;i<n;i++){const q=(u*.45+i/n)%1;ctx.fillStyle=[RED,YEL,BLU,GRN,ORG,'#fff'][i%6];ctx.save();ctx.translate((i*47)%340+10+Math.sin(u*3+i)*8,y0+q*400);ctx.rotate(u*4+i);ctx.fillRect(-4,-2,8,4);ctx.restore()}}
function sunI(x,y,r,t){ctx.save();ctx.translate(x,y);ctx.rotate(t*.4);ctx.lineCap='round';for(const [c,wd] of[[INK,10],[YEL,5]]){ctx.strokeStyle=c;ctx.lineWidth=wd;for(let i=0;i<8;i++){const g=i*Math.PI/4;ctx.beginPath();ctx.moveTo(Math.cos(g)*r*1.28,Math.sin(g)*r*1.28);ctx.lineTo(Math.cos(g)*r*1.65,Math.sin(g)*r*1.65);ctx.stroke()}}ctx.beginPath();ctx.arc(0,0,r,0,7);fs(YEL,true,4);ctx.restore()}
function cal(x,y,s,top,num,c=RED,k=1,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s*k,s*k);rr(-52,-60,104,120,10);fs('#fff',true,4.5);rr(-52,-60,104,30,10);fs(c,true,4.5);ctx.fillStyle='#fff';ctx.font='700 14px P';ctx.textAlign='center';ctx.fillText(top,0,-39);ctx.fillStyle=INK;ctx.font='700 '+(num.length>3?34:50)+'px P';ctx.fillText(num,0,26);for(const sx of[-28,28]){rr(sx-4,-70,8,18,3);fs('#8892a8',true,2.5)}ctx.restore()}
function badge(t,t0,x,y,wd,txt,c,tc,fz=14,h=38){pop(t,t0,k=>{ctx.translate(x,y);ctx.scale(k,k);pill(0,0,wd,txt,c,tc,fz,h)})}
const TY=159;
const title=(txt,c,tc='#fff',fz=15,wd=262)=>pill(180,TY,wd,txt,c,tc,fz,36);
function speed(x,y,wd,n=4,a=.8,dir=-1){ctx.save();ctx.strokeStyle=`rgba(255,255,255,${a})`;ctx.lineCap='round';ctx.lineWidth=4;for(let i=0;i<n;i++){const yy=y+i*17,off=((T*220+i*47)%36);ctx.beginPath();ctx.moveTo(x+dir*off,yy);ctx.lineTo(x+dir*(off+wd*(.6+.4*((i*7)%3)/2)),yy);ctx.stroke()}ctx.restore()}
function arrow(x,y,len,h,rot,c=RED,k=1){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(k,k);ctx.beginPath();ctx.moveTo(-len/2,-h*.28);ctx.lineTo(len/2-h*.7,-h*.28);ctx.lineTo(len/2-h*.7,-h*.6);ctx.lineTo(len/2,0);ctx.lineTo(len/2-h*.7,h*.6);ctx.lineTo(len/2-h*.7,h*.28);ctx.lineTo(-len/2,h*.28);ctx.closePath();fs(c,true,4.5);ctx.restore()}
function bubble(x,y,wd,h,txt,k,fz=17,tx=0){ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.beginPath();ctx.moveTo(tx-12,h/2-4);ctx.lineTo(tx,h/2+24);ctx.lineTo(tx+16,h/2-4);ctx.closePath();fs('#fff',true,4);rr(-wd/2,-h/2,wd,h,18);fs('#fff',true,4);ctx.fillStyle='#fff';ctx.fillRect(tx-9,h/2-7,22,6);ctx.fillStyle=INK;ctx.font='700 '+fz+'px P';ctx.textAlign='center';ctx.textBaseline='middle';const L=txt.split('|');L.forEach((l,i)=>ctx.fillText(l,0,(i-(L.length-1)/2)*(fz*1.25)+1));ctx.restore()}
function stamp(t,t0,x,y,txt,rot=-.12,fz=34,wd=230){pop(t,t0,k=>{ctx.translate(x,y);ctx.rotate(rot);const s=1+1.2*(1-k);ctx.scale(s,s);ctx.globalAlpha=k;rr(-wd/2,-fz*.95,wd,fz*1.9,12);fs('#fff',true,4);ctx.strokeStyle=RED;ctx.lineWidth=5;rr(-wd/2+8,-fz*.95+7,wd-16,fz*1.9-14,8);ctx.stroke();ctx.fillStyle=RED;ctx.font='700 '+fz+'px P';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,0,2)},.2)}
/* Tobby (sweat gris, gros yeux, sans nez) ; fx : pilot, old, blush, sweat, sad */
function tob(x,y,s,o={},fx={}){y=Math.min(y,466-73*s);ctx.save();ctx.translate(x,y);ctx.rotate(fx.rot||0);
  if(fx.shadow!==0){ctx.fillStyle='rgba(20,10,20,.2)';ctx.beginPath();ctx.ellipse(0,71*s,34*s,7*s,0,0,7);ctx.fill()}
  mini(0,0,s,o);ctx.scale(s*(o.flip||1),s);
  if(fx.pilot){ // casque d'aviateur en cuir, lunettes sur le front, écharpe
    for(const sx of[-1,1]){ctx.beginPath();ctx.ellipse(sx*22.5,-20,5,12,sx*-.12,0,7);fs('#8a5230',true,2.2)}
    ctx.beginPath();ctx.moveTo(-24,-27);ctx.quadraticCurveTo(-23,-45,0,-45);ctx.quadraticCurveTo(23,-45,24,-27);ctx.quadraticCurveTo(0,-34,-24,-27);ctx.closePath();fs('#8a5230',true,2.4);
    ctx.strokeStyle=INK;ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(-22,-36);ctx.quadraticCurveTo(0,-41,22,-36);ctx.stroke();
    for(const sx of[-1,1]){ctx.beginPath();ctx.ellipse(sx*8.5,-38,7,5,0,0,7);fs('#9fd8ff',true,2.4)}
    rr(-17,2,34,8,4);fs('#fff',true,2.2);ctx.beginPath();ctx.moveTo(9,8);ctx.quadraticCurveTo(24,12+Math.sin(T*8)*3,34,6+Math.sin(T*9)*4);ctx.lineTo(31,15+Math.sin(T*9)*4);ctx.quadraticCurveTo(20,20,6,10);ctx.closePath();fs('#fff',true,2.2)}
  if(fx.old){for(const sx of[-1,1]){ctx.beginPath();ctx.ellipse(sx*22,-28,6,9,sx*.5,0,7);fs('#e8ecf4',true,2);ctx.strokeStyle='#e8ecf4';ctx.lineWidth=3.2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(sx*4,-31);ctx.lineTo(sx*15,-32.5);ctx.stroke()}ctx.strokeStyle=INK;ctx.lineWidth=2.2;for(const sx of[-1,1]){ctx.beginPath();ctx.arc(sx*9.5,-20,9.6,0,7);ctx.stroke()}ctx.beginPath();ctx.moveTo(-1.5,-22);ctx.lineTo(1.5,-22);ctx.stroke()}
  if(fx.blush){ctx.fillStyle='rgba(255,80,80,.6)';for(const sx of[-1,1]){ctx.beginPath();ctx.ellipse(sx*16,-8,6,3.6,0,0,7);ctx.fill()}}
  if(fx.sad){ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.lineCap='round';for(const sx of[-1,1]){ctx.beginPath();ctx.moveTo(sx*17,-30);ctx.lineTo(sx*5,-34);ctx.stroke()}}
  if(fx.sweat){for(const [dx,dy,ph] of[[-30,-34,0],[30,-26,.5],[-27,-8,.8]]){const k=(T*1.3+ph)%1;sweat(dx,dy,k,.55)}}
  ctx.restore()}
function mate(x,y,s,c,o={},fx={}){if(s>=1&&!fx.rot)y=Math.min(y,466-73*s);ctx.save();ctx.translate(x,y);ctx.rotate(fx.rot||0);mini(0,0,s,o);ctx.scale(s*(o.flip||1),s);if(c){rr(-18,4,36,36,10);fs(c,true,3)}if(fx.cap){ctx.beginPath();ctx.ellipse(0,-38,30,7,0,0,7);fs(fx.cap,true,3);rr(-15,-55,30,18,8);fs(fx.cap,true,3)}if(fx.hat){ctx.beginPath();ctx.ellipse(0,-37,29,6,0,0,7);fs(fx.hat,true,3);rr(-16,-62,32,25,5);fs(fx.hat,true,3)}if(fx.moust){ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-9,-9);ctx.quadraticCurveTo(0,-14,9,-9);ctx.stroke()}ctx.restore()}
/* avion à aile haute (vue de profil, nez à droite) ; flip : nez à gauche */
function plane(x,y,s,rot=0,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s*(o.flip||1),s);
  // queue
  ctx.beginPath();ctx.moveTo(-104,-6);ctx.lineTo(-108,-52);ctx.quadraticCurveTo(-92,-58,-72,-8);ctx.closePath();fs('#e8923a',true,4);
  // fuselage
  ctx.beginPath();ctx.moveTo(-108,-10);ctx.lineTo(-40,-30);ctx.lineTo(58,-30);ctx.quadraticCurveTo(80,-26,82,-4);ctx.quadraticCurveTo(80,20,56,24);ctx.lineTo(-30,24);ctx.lineTo(-108,4);ctx.closePath();fs('#d8dee8',true,4.5);
  rr(-108,-16,40,9,4);fs('#c9d2e8',true,3);
  // capot moteur + hélice
  rr(60,-27,26,49,8);fs('#6a7288',true,4);for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(73,-20+i*12,4,0,7);fs('#3a3f55',true,2)}
  const pr=o.still?1:Math.abs(Math.sin(T*40));ctx.beginPath();ctx.ellipse(93,-3,4,40*(.35+.65*pr),0,0,7);fs(o.still?'#8a5a3a':'rgba(230,235,245,.85)',true,3);ctx.beginPath();ctx.arc(89,-3,6,0,7);fs(RED,true,3);
  // cabine vitrée + pilote
  rr(-30,-27,66,27,6);fs('#bfe4ff',true,3.5);
  if(!o.empty){ctx.save();rr(-30,-27,66,27,6);ctx.clip();ctx.scale(o.flip||1,1);tob(6*(o.flip||1),2,.72,{ar:.1},{pilot:1,shadow:0});ctx.restore();rr(-30,-27,66,27,6);ctx.strokeStyle=INK;ctx.lineWidth=3.5;ctx.stroke()}
  // aile haute + haubans
  ctx.lineCap='round';for(const [c,wd] of[[INK,9],['#8892a8',4]]){ctx.strokeStyle=c;ctx.lineWidth=wd;ctx.beginPath();ctx.moveTo(-22,22);ctx.lineTo(-44,-40);ctx.moveTo(12,22);ctx.lineTo(24,-40);ctx.stroke()}
  rr(-62,-52,112,17,8);fs('#e8923a',true,4.5);
  // roues
  for(const [c,wd] of[[INK,9],['#6a7288',4]]){ctx.strokeStyle=c;ctx.lineWidth=wd;ctx.beginPath();ctx.moveTo(20,22);ctx.lineTo(34,46);ctx.moveTo(52,22);ctx.lineTo(34,46);ctx.moveTo(-96,4);ctx.lineTo(-100,18);ctx.stroke()}
  ctx.beginPath();ctx.arc(34,48,13,0,7);fs('#22252f',true,3.5);ctx.beginPath();ctx.arc(34,48,5,0,7);fs('#c9d2e8',true,2);ctx.beginPath();ctx.arc(-100,20,6,0,7);fs('#22252f',true,2.5);
  if(o.patch){for(const [px,py,pw,ph,c,a] of[[-66,-8,22,18,'#a8703a',.15],[40,-1,16,17,'#6a9a5a',-.2],[-38,-52,24,14,'#c0503a',.08],[-100,-40,15,15,'#5a80c0',.3]]){ctx.save();ctx.translate(px+pw/2,py+ph/2);ctx.rotate(a);rr(-pw/2,-ph/2,pw,ph,3);fs(c,true,2.2);ctx.setLineDash([3,3]);ctx.strokeStyle='#fff';ctx.lineWidth=1.3;rr(-pw/2+3,-ph/2+3,pw-6,ph-6,2);ctx.stroke();ctx.restore()}
    ctx.strokeStyle='#5a4030';ctx.lineWidth=2.6;ctx.beginPath();for(let i=0;i<7;i++)ctx.arc(-20+i*3.4,10,6,-1.6,1.9);ctx.stroke()}
  ctx.restore()}
function compass(x,y,r,a,crack){ctx.save();ctx.translate(x,y);rr(-r*.16,-r*1.3,r*.32,r*.3,5);fs('#a8782a',true,4);ctx.beginPath();ctx.arc(0,0,r*1.08,0,7);fs('#d8a840',true,5);ctx.beginPath();ctx.arc(0,0,r*.9,0,7);fs('#fff6dc',true,4);
  ctx.fillStyle=INK;ctx.font='700 '+(r*.2)+'px P';ctx.textAlign='center';ctx.textBaseline='middle';[['N',0,-1],['E',1,0],['S',0,1],['O',-1,0]].forEach(([l,dx,dy])=>ctx.fillText(l,dx*r*.66,dy*r*.66+1));ctx.textBaseline='alphabetic';
  ctx.save();ctx.rotate(a);for(const [d,c] of[[-1,RED],[1,'#3a5ac0']]){ctx.beginPath();ctx.moveTo(-r*.11,0);ctx.lineTo(0,d*r*.52);ctx.lineTo(r*.11,0);ctx.closePath();fs(c,true,3)}ctx.restore();ctx.beginPath();ctx.arc(0,0,r*.07,0,7);fs('#fff',true,2.5);
  if(crack){ctx.strokeStyle=INK;ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(r*.78,-r*.45);ctx.lineTo(r*.42,-r*.34);ctx.lineTo(r*.38,-r*.12);ctx.lineTo(r*.2,-r*.1);ctx.moveTo(r*.42,-r*.34);ctx.lineTo(r*.28,-r*.55);ctx.stroke()}ctx.restore()}
function radio(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(22,-36);ctx.lineTo(48,-72);ctx.stroke();rr(-56,-38,112,76,10);fs('#8a5a3a',true,4.5);rr(-46,-28,56,34,6);fs('#e8d8a0',true,3);ctx.strokeStyle=RED;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-18,2);ctx.lineTo(-8,-22);ctx.stroke();for(const [cx,cy] of[[32,-16],[32,14]]){ctx.beginPath();ctx.arc(cx,cy,10,0,7);fs('#2a2f45',true,3)}for(let i=0;i<5;i++){ctx.fillStyle=INK;ctx.fillRect(-46+i*12,14,6,16)}ctx.restore()}
function choco(x,y,s,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);rr(-34,-48,68,96,6);fs('#6a3a1a',true,4);ctx.strokeStyle='#3a1a0a';ctx.lineWidth=3;for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(-34,-48+i*24);ctx.lineTo(34,-48+i*24);ctx.stroke()}ctx.beginPath();ctx.moveTo(0,-48);ctx.lineTo(0,48);ctx.stroke();rr(-37,4,74,48,5);fs(RED,true,4);rr(-37,12,74,8,1);fs(YEL,true,2);ctx.fillStyle='#fff';ctx.font='700 14px P';ctx.textAlign='center';ctx.fillText('CHOCO',0,40);ctx.restore()}
function fig(x,y,s,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);rr(-36,-26,72,52,16);fs('#e0a850',true,4);rr(-36,-9,72,18,3);fs('#7a2a4a',true,3);ctx.fillStyle='#e8c070';for(let i=0;i<9;i++){ctx.beginPath();ctx.arc(-28+i*7,(i%2)*5-2,1.6,0,7);ctx.fill()}ctx.restore()}
function screwdriver(x,y,s,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);rr(-5,-18,10,62,3);fs('#c9d2e8',true,3.5);ctx.beginPath();ctx.moveTo(-5,44);ctx.lineTo(-2.5,56);ctx.lineTo(2.5,56);ctx.lineTo(5,44);ctx.closePath();fs('#8892a8',true,3);rr(-16,-82,32,66,12);fs(RED,true,4);ctx.strokeStyle=INK;ctx.lineWidth=2.5;for(const dx of[-6,6]){ctx.beginPath();ctx.moveTo(dx,-72);ctx.lineTo(dx,-28);ctx.stroke()}rr(-11,-22,22,9,3);fs(YEL,true,3);ctx.restore()}
/* ---------------- décors ---------------- */
function sky(u,a='#4aa8e8',b='#dff2ff',v=1){bg(a,b);for(let i=0;i<6;i++){const x=((i*83-u*(34+i*9)*v)%460+460)%460-50;cloud(x,[232,300,430,262,398,470][i],[.8,.55,1.1,.45,.7,.9][i])}}
function waves(u,y=418){for(let r=0;r<4;r++){ctx.fillStyle=['#2a80c8','#2070b8','#1a60a8','#145098'][r];ctx.beginPath();ctx.moveTo(0,H);const y0=y+r*30;for(let x=0;x<=W;x+=10)ctx.lineTo(x,y0+Math.sin(x*.05+u*(3+r*.4)+r*2)*7);ctx.lineTo(W,H);ctx.closePath();ctx.fill();ctx.strokeStyle=r?'rgba(255,255,255,.25)':INK;ctx.lineWidth=3;ctx.beginPath();for(let x=0;x<=W;x+=10)ctx.lineTo(x,y0+Math.sin(x*.05+u*(3+r*.4)+r*2)*7);ctx.stroke()}}
function palm(x,y,s,u){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.lineCap='round';for(const [c,wd] of[[INK,19],['#a8703a',12]]){ctx.strokeStyle=c;ctx.lineWidth=wd;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(12,-60,2,-118);ctx.stroke()}ctx.translate(2,-120);ctx.rotate(Math.sin(u*2)*.04);for(const a of[-2.9,-2.2,-1.5,-.8,-.15,.5,2.7]){ctx.save();ctx.rotate(a);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(30,-20,64,6);ctx.quadraticCurveTo(30,4,0,0);fs('#3a9a4a',true,3);ctx.restore()}for(const [dx,dy] of[[-8,6],[8,8]]){ctx.beginPath();ctx.arc(dx,dy,8,0,7);fs('#7a4a2a',true,3)}ctx.restore()}
function beach(u){bg('#38a8f0','#ffe8b8');sunI(284,248,28,u);ctx.fillStyle='#2a90d0';ctx.fillRect(0,350,W,60);ctx.fillStyle=INK;ctx.fillRect(0,348,W,3);ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=3;for(let i=0;i<7;i++){ctx.beginPath();ctx.arc((i*61+u*20)%390-15,372+(i%2)*16,10,Math.PI,0);ctx.stroke()}ctx.fillStyle='#f4d48a';ctx.fillRect(0,408,W,232);ctx.fillStyle=INK;ctx.fillRect(0,406,W,3);palm(44,420,1.2,u);palm(336,410,.8,u+1)}
function sheep(x,y,s,fl=1){ctx.save();ctx.translate(x,y);ctx.scale(s*fl,s);for(const lx of[-14,-4,8,17]){rr(lx-3,6,6,18,2);fs('#3a3f55',true,2)}ctx.beginPath();for(const [dx,dy,r] of[[-16,0,14],[0,-8,17],[16,0,14],[0,6,16]]){ctx.moveTo(dx+r,dy);ctx.arc(dx,dy,r,0,7)}ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();ctx.fillStyle='#fff';ctx.fill();ctx.beginPath();ctx.ellipse(26,-9,11,12,.2,0,7);fs('#3a3f55',true,3);ctx.fillStyle='#fff';for(const dx of[23,31]){ctx.beginPath();ctx.arc(dx,-12,2.6,0,7);ctx.fill()}ctx.restore()}
function ireland(u){bg('#7ab0d8','#e8f4f0');cloud(70+u*6,228,.8);cloud(292+u*4,252,.62);
  ctx.beginPath();ctx.moveTo(-10,640);ctx.lineTo(-10,356);ctx.quadraticCurveTo(80,286,180,352);ctx.quadraticCurveTo(268,300,370,344);ctx.lineTo(370,640);ctx.closePath();fs('#5ab04a',true,4);
  ctx.beginPath();ctx.moveTo(-10,640);ctx.lineTo(-10,402);ctx.quadraticCurveTo(110,372,210,410);ctx.quadraticCurveTo(300,384,370,404);ctx.lineTo(370,640);ctx.closePath();fs('#3a9a44',true,4);
  house(296,378,.62,true);for(let i=0;i<13;i++){rr(i*30-8,424+Math.sin(i*1.7)*3,28,13,6);fs('#a8aab8',true,2.5)}
  sheep(52,372,.7);sheep(122,350,.5,-1);sheep(244,368,.42);for(let i=0;i<16;i++){const x=(i*67+11)%350,y=456+(i*29)%110;ctx.fillStyle='#8ad86a';for(const [dx,dy] of[[-3,0],[3,0],[0,-4]]){ctx.beginPath();ctx.arc(x+dx,y+dy,3.4,0,7);ctx.fill()}}}
function flagIE(x,y,s,u=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(Math.sin(u*4)*.05);rr(-37,-24,5,86,2);fs('#8a5a3a',true,3);rr(-33,-22,66,44,3);fs('#fff',true,3.5);ctx.fillStyle='#1a9a60';ctx.fillRect(-31,-20,21,40);ctx.fillStyle='#ff8a2a';ctx.fillRect(10,-20,21,40);ctx.restore()}
function skyline(u,a='#ff9a6a',b='#ffe2b0',base=424){bg(a,b);const L=[[0,300,44],[40,250,40],[78,316,38],[112,222,46],[156,288,36],[190,262,48],[236,308,34],[268,236,42],[308,290,56]];
  for(const [x,y,wd] of L){rr(x,y,wd,base-y+4,3);fs('#46527a',true,3.5);ctx.fillStyle='#ffe27a';for(let j=y+12;j<base-14;j+=20)for(let dx=8;dx<wd-8;dx+=14){if((x+j+dx)%5)ctx.fillRect(x+dx,j,7,10)}}
  rr(129,192,12,34,2);fs('#46527a',true,3);rr(133,168,4,26,1);fs('#8892a8',true,2);
  ctx.fillStyle='#8a8f9c';ctx.fillRect(0,base,W,H-base);ctx.fillStyle=INK;ctx.fillRect(0,base-1,W,3)}
function runway(u,mv){ctx.fillStyle='#5a5f6c';ctx.fillRect(0,444,W,52);ctx.fillStyle=INK;ctx.fillRect(0,442,W,3);ctx.fillRect(0,496,W,3);ctx.fillStyle='#fff';for(let i=0;i<8;i++)ctx.fillRect(((i*62-u*mv)%496+496)%496-60,467,30,6)}
function crowdS(u,y0=250,rows=5,jump=0){const cols=['#e2584a','#ffd24a','#4aa8e8','#3ddc84','#c98ae8','#f2f2f2'];for(let r=0;r<rows;r++){const y=y0+r*21;ctx.fillStyle=r%2?'#5a5a6a':'#66667a';ctx.fillRect(0,y+4,W,21);for(let i=0;i<19;i++){const x=i*20+(r%2)*10,dy=jump?-Math.abs(Math.sin(u*8+i*1.7+r))*7:Math.sin(u*3+i+r)*1.2;ctx.fillStyle=cols[(i*5+r*3)%6];ctx.beginPath();ctx.arc(x,y+14+dy,6,0,7);ctx.fill();ctx.fillStyle='#f2c49a';ctx.beginPath();ctx.arc(x,y+6+dy,4.2,0,7);ctx.fill()}}}
/* carte de l'Atlantique : New York à gauche, Irlande à droite */
function atlas(u,k,lab=1){rr(20,222,320,226,18);fs('#4a9ad8',true,5);ctx.save();rr(20,222,320,226,18);ctx.clip();
  ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=2.5;for(let i=0;i<14;i++){ctx.beginPath();ctx.arc(110+(i*53)%160+Math.sin(u*2+i)*4,250+(i*41)%190,7,Math.PI,0);ctx.stroke()}
  ctx.beginPath();[[10,215],[130,215],[112,246],[128,268],[96,292],[104,320],[78,338],[66,374],[82,404],[58,420],[44,460],[10,460]].forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();fs('#8ac86a',true,3.5);
  ctx.beginPath();[[282,256],[302,250],[312,268],[308,296],[290,310],[268,304],[274,286],[264,272]].forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();fs('#3ac070',true,3.5);
  ctx.beginPath();[[324,238],[346,244],[350,330],[330,318],[336,294],[320,276]].forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();fs('#8ac86a',true,3.5);
  const P=q=>{const a=1-q;return [a*a*98+2*a*q*180+q*q*280,a*a*316+2*a*q*220+q*q*284]};ctx.setLineDash([8,7]);ctx.lineCap='round';ctx.strokeStyle=RED;ctx.lineWidth=4.5;ctx.beginPath();for(let q=0;q<=k+.001;q+=.04){const [x,y]=P(q);q?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.setLineDash([]);
  for(const [x,y] of[[98,316],[280,284]]){ctx.beginPath();ctx.arc(x,y,7,0,7);fs(YEL,true,3)}
  const [x,y]=P(k),[x2,y2]=P(Math.min(1,k+.03));plane(x,y-4,.24,Math.atan2(y2-y,x2-x)||0,{empty:1});ctx.restore();
  if(lab){pill(92,352,92,'NEW YORK','#fff',INK,11,24);pill(286,334,86,'IRLANDE',GRN,INK,12,24)}}
/* carte des États-Unis : trajet officiel vers la Californie (à l'ouest) */
function usmap(u,k){rr(20,222,320,226,18);fs('#4a9ad8',true,5);ctx.save();rr(20,222,320,226,18);ctx.clip();
  ctx.beginPath();[[44,262],[78,252],[180,258],[232,262],[250,278],[272,270],[286,256],[316,250],[322,270],[300,290],[306,300],[286,326],[292,352],[272,372],[286,414],[272,418],[252,384],[216,386],[190,384],[170,412],[146,388],[112,384],[92,372],[66,368],[48,330],[40,296]].forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();fs('#f2d27a',true,3.5);
  ctx.beginPath();[[44,262],[68,258],[68,306],[100,352],[92,372],[66,368],[48,330],[40,296]].forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();fs(ORG,true,3.5);
  const P=q=>{const a=1-q;return [a*a*292+2*a*q*180+q*q*68,a*a*292+2*a*q*240+q*q*330]};ctx.setLineDash([8,7]);ctx.lineCap='round';ctx.strokeStyle=RED;ctx.lineWidth=4.5;ctx.beginPath();for(let q=0;q<=k+.001;q+=.04){const [x,y]=P(q);q?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.setLineDash([]);
  for(const [x,y] of[[292,292],[68,330]]){ctx.beginPath();ctx.arc(x,y,7,0,7);fs(YEL,true,3)}
  const [x,y]=P(k),[x2,y2]=P(Math.min(1,k+.03));plane(x,y-4,.24,(Math.atan2(y2-y,x2-x)||Math.PI)-Math.PI,{flip:-1,empty:1});ctx.restore();
  pill(278,318,92,'NEW YORK','#fff',INK,11,24);pill(96,404,104,'CALIFORNIE',ORG,'#fff',12,24)}
/* intérieur de cockpit : réservoir devant, hublots sur les côtés */
function cockpit(u,night){bg('#7a4a30','#4a2a1c');ctx.fillStyle='rgba(0,0,0,.2)';for(let x=0;x<W;x+=44)ctx.fillRect(x,180,4,300);
  for(const x of[18,266]){rr(x,226,76,104,22);fs(night?'#1a2858':'#8ad0ff',true,6);ctx.save();rr(x,226,76,104,22);ctx.clip();for(let i=0;i<3;i++){const q=((u*60+i*50+x)%160);ctx.globalAlpha=night?.35:.95;cloud(x+116-q,250+i*32,.42)}ctx.restore()}
  rr(112,218,136,96,18);fs('#8892a8',true,5);ctx.fillStyle=INK;ctx.font='700 12px P';ctx.textAlign='center';ctx.fillText('RÉSERVOIR',180,246);for(const [x,y] of[[126,232],[234,232],[126,300],[234,300]]){ctx.beginPath();ctx.arc(x,y,3,0,7);fs('#c9d2e8',true,1.5)}
  for(const [x,a] of[[152,u*1.3],[208,2+u*.8]]){ctx.beginPath();ctx.arc(x,278,19,0,7);fs('#fff6dc',true,3.5);ctx.strokeStyle=RED;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,278);ctx.lineTo(x+Math.cos(a)*13,278+Math.sin(a)*13);ctx.stroke()}
  ctx.fillStyle='#a8703a';ctx.fillRect(0,438,W,202);ctx.fillStyle=INK;ctx.fillRect(0,436,W,4);ctx.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<7;i++)ctx.fillRect(0,460+i*26,W,4)}
function fuel(u,y){if(y>=500)return;ctx.save();ctx.beginPath();ctx.moveTo(0,500);for(let x=0;x<=W;x+=10)ctx.lineTo(x,y+Math.sin(x*.06+u*5)*4);ctx.lineTo(W,500);ctx.closePath();ctx.fillStyle='rgba(255,176,40,.82)';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();for(let x=0;x<=W;x+=10)ctx.lineTo(x,y+Math.sin(x*.06+u*5)*4);ctx.stroke();ctx.restore()}
function drop(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(0,-12);ctx.quadraticCurveTo(10,2,0,10);ctx.quadraticCurveTo(-10,2,0,-12);fs('#ffb028',true,2.5);ctx.restore()}
function ship(x,y,u){ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(u*3)*.035);
  for(const fx_ of[18,66]){rr(fx_,-108,28,58,4);fs('#2a2f45',true,3.5);ctx.fillStyle=RED;ctx.fillRect(fx_+2,-98,24,14);for(let i=0;i<4;i++){const q=(u*.9+i*.25+fx_)%1;ctx.fillStyle=`rgba(235,238,245,${1-q})`;ctx.beginPath();ctx.arc(fx_+14-q*70,-118-q*46,8+q*16,0,7);ctx.fill()}}
  tob(-58,-90,1,{ar:.85,open:true},{shadow:0,pilot:1});
  rr(-8,-58,124,36,6);fs('#f4f8ff',true,4);for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(12+i*22,-40,6,0,7);fs('#8ad0ff',true,2.5)}
  ctx.beginPath();ctx.moveTo(-134,-26);ctx.lineTo(142,-26);ctx.lineTo(106,34);ctx.lineTo(-104,34);ctx.closePath();fs('#c0402a',true,5);ctx.fillStyle='#fff';ctx.fillRect(-122,-16,248,7);ctx.restore()}
function roadSign(x,y,wd,txt,c,dir,k=1){ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.beginPath();const h=19;if(dir<0){ctx.moveTo(-wd/2-20,0);ctx.lineTo(-wd/2,-h);ctx.lineTo(wd/2,-h);ctx.lineTo(wd/2,h);ctx.lineTo(-wd/2,h)}else{ctx.moveTo(-wd/2,-h);ctx.lineTo(wd/2,-h);ctx.lineTo(wd/2+20,0);ctx.lineTo(wd/2,h);ctx.lineTo(-wd/2,h)}ctx.closePath();fs(c,true,4);ctx.fillStyle='#fff';ctx.font='700 15px P';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,0,1);ctx.textBaseline='alphabetic';ctx.restore()}
/* ---------------- HUD : cap + temps de vol (sous la barre TikTok) ---------------- */
function hudG(t){const t0=tDEC-.15;if(t<t0||t>=B[7])return;const k=seg(t,t0,t0+.3);
  let lab='CAP OFFICIEL',cap='CALIFORNIE',c1=ORG,h='0 h',c2=BLU,flash=t0,fl2=0;
  if(t>=tAUTRE-.1){lab='CAP RÉEL';cap='PLEIN EST !';c1=RED;flash=tAUTRE-.1}
  if(t>=B[4])h=Math.round(lerp(1,9,cl((t-B[4])/(B[5]-B[4]))))+' h';
  if(t>=B[5])h='9 h';
  if(t>=tESS-.1){h=Math.round(lerp(10,22,cl((t-tESS-.6)/(B[6]-tESS-.6))))+' h';fl2=tESS-.1}
  if(t>=B[6]){h='28 h 13';fl2=tVINGT}
  if(t>=tDUB-.15){lab='ARRIVÉE';cap='IRLANDE !';c1=GRN;c2=GRN;flash=tDUB-.15}
  ctx.save();ctx.translate(180,105);ctx.scale(k,k);ctx.translate(-180,-105);ctx.textBaseline='middle';ctx.textAlign='center';
  for(const [x,l,val,col,f0] of[[30,lab,cap,c1,flash],[181,'TEMPS DE VOL',h,c2,fl2]]){
    rr(x,84,143,42,12);fs('rgba(12,16,40,.93)',true,3);ctx.strokeStyle=col;ctx.lineWidth=3;ctx.stroke();ctx.font='700 8px P';ctx.fillStyle='#cfe8ff';ctx.fillText(l,x+71.5,94);ctx.font='700 18px P';{const m=ctx.measureText(val).width;if(m>130)ctx.font='700 '+(18*130/m).toFixed(1)+'px P'}ctx.fillStyle='#fff';ctx.fillText(val,x+71.5,113);
    const f=f0?pk(t,f0,.6):0;if(f>0){ctx.save();ctx.globalAlpha=f;ctx.strokeStyle=col;ctx.lineWidth=4;rr(x-10*(1-f),84-10*(1-f),143+20*(1-f),42+20*(1-f),16);ctx.stroke();ctx.restore()}}
  ctx.textBaseline='alphabetic';ctx.restore()}
/* ================= SCÈNES ================= */
/* 0 : accroche */
function S0a(t,u){beach(u);const k=cl(u/2);plane(lerp(215,160,k),286+Math.sin(u*5)*4,.92,-.03,{flip:-1});speed(262,268,50,3,.9,1);tob(168,400,.88,{ar:.8,open:true,spread:6},{pilot:1});title('ET SI TU PARTAIS…',RED,'#fff',16,258);badge(t,tCAL0-.15,180,210,262,'POUR LA CALIFORNIE ?',YEL,INK,16,40)}
function S0b(t,u){ireland(u);flagIE(296,306,1,u);tob(166,378,1.75,{ar:.75,open:true,spread:7},{pilot:1,sweat:1});title('ET QUE TU ATTERRISSAIS…',BLU,'#fff',14,266);badge(t,tIRL0-.15,180,214,246,'EN IRLANDE ?!',GRN,INK,24,52);for(let i=0;i<2;i++)pop(t,tIRL0+i*.1,k=>{ctx.translate(i?272:66,344);ctx.scale(k,k);big('?!'[i],0,0,40,YEL,(i?1:-1)*.2)})}
function S0c(t,u){bg('#10285a','#3a6ab0');rays(180,330,'#fff',18,u,.13);plane(292-u*10,300,.4,-.08,{empty:1,patch:1});tob(168,355,1.95,{ar:.35+.5*Math.max(0,Math.sin(u*4)),spread:6},{pilot:1});title('UN PILOTE L\'A FAIT',GRN,INK,16,250);badge(t,tDOUG-.15,180,203,286,'DOUGLAS CORRIGAN',YEL,INK,20,44)}
/* 1 : son rêve, interdit */
function S1a(t,u){bg('#10285a','#4a7ac0');stars(24,216,5);atlas(u,sm(cl((t-tREVE)/1.8)));title('SON RÊVE…',BLU,'#fff',18,200);badge(t,tOCEAN-.2,180,200,240,'TRAVERSER L\'OCÉAN',YEL,INK,16,36)}
function S1y(t,u){bg('#ffb36a','#ffe6b0');rays(180,320,'#fff',18,u,.2);pop(t,B[1]+.05,k=>cal(92,296,.95,'ANNÉE','1938',RED,k,Math.sin(u*3)*.03));tob(232,372,1.65,{ar:.35,spread:5},{pilot:1});ctx.save();ctx.globalAlpha=.96;for(const [x,y,r] of[[260,262,5],[270,248,8]]){ctx.beginPath();ctx.arc(x,y,r,0,7);fs('#fff',true,3)}ctx.restore();ctx.beginPath();ctx.ellipse(288,214,48,26,0,0,7);fs('#fff',true,4);flagIE(291,210,.48,u);title('NOUS SOMMES EN…',ORG,'#fff',16,184)}
function S1b(t,u){bg('#3a4a70','#6a7aa0');ctx.fillStyle='rgba(255,255,255,.08)';for(let x=0;x<W;x+=48)ctx.fillRect(x,180,22,260);ctx.fillStyle='#8a5a3a';ctx.fillRect(0,440,W,200);
  mate(272,362,1.35,'#2a2f45',{ar:.1+.5*pk(t,tINTER-.1,.4),flip:-1,open:t>tINTER},{cap:'#2a3a60',moust:1});rr(176,388,196,66,6);fs('#a8703a',true,4.5);rr(206,374,44,16,2);fs('#fff',true,2.5);tob(78,372,1.45,{ar:-.1,spread:4},{pilot:1,sad:t>tINTER,sweat:t>tINTER});title('MAIS LES AUTORITÉS…',BLU,'#fff',15,258);stamp(t,tINTER-.12,180,236,'INTERDIT !',-.13,34,232)}
/* 2 : le vieil avion */
function hangar(u){bg('#5a4a5a','#8a7a80');ctx.beginPath();ctx.moveTo(-10,440);ctx.lineTo(-10,290);ctx.quadraticCurveTo(180,150,370,290);ctx.lineTo(370,440);ctx.closePath();fs('#7a6870',true,4);ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=4;for(let x=24;x<360;x+=42){ctx.beginPath();ctx.moveTo(x,290-Math.sin(x/360*Math.PI)*55);ctx.lineTo(x,440);ctx.stroke()}ctx.fillStyle='#b0a090';ctx.fillRect(0,438,W,202);ctx.fillStyle=INK;ctx.fillRect(0,436,W,4)}
function S2a(t,u){hangar(u);plane(176,368+Math.sin(u*14)*1.2,1.28,0,{patch:1,empty:1,still:1});for(let i=0;i<3;i++){const q=(u*.7+i*.33)%1;ctx.fillStyle=`rgba(70,70,80,${.65*(1-q)})`;ctx.beginPath();ctx.arc(286+q*20,340-q*80,7+q*14,0,7);ctx.fill()}title('SON AVION ?',ORG,'#fff',18,206);badge(t,tVIEIL-.15,180,208,216,'UN VIEUX COUCOU',YEL,INK,17,40)}
function S2b(t,u){bg('#0c4a40','#2a9a70');rays(180,320,'#fff',18,u,.12);plane(150,396,.82,0,{patch:1,empty:1,still:1});tob(296,396,.95,{ar:.2,flip:-1},{pilot:1});pop(t,tTROIS-.15,k=>{ctx.translate(180,274);ctx.rotate(-.08+Math.sin(u*5)*.02);ctx.scale(k,k);ctx.beginPath();ctx.moveTo(-108,0);ctx.lineTo(-76,-38);ctx.lineTo(108,-38);ctx.lineTo(108,38);ctx.lineTo(-76,38);ctx.closePath();fs(YEL,true,5);ctx.beginPath();ctx.arc(-80,0,8,0,7);fs('#0c4a40',true,3);ctx.fillStyle=INK;ctx.font='700 44px P';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('310 $',22,3);ctx.textBaseline='alphabetic'});title('IL L\'A ACHETÉ…',BLU,'#fff',17,228)}
function S2c(t,u){hangar(u);const sh=Math.sin(u*38)*2.2*(1-cl(u/1.2));plane(180+sh,366,1.22,.025*Math.sin(u*9),{patch:1,empty:1,still:1});const q=cl((t-tRAF)/.7);
  ctx.save();ctx.translate(112-q*40,392+q*q*60);ctx.rotate(q*5);ctx.beginPath();ctx.arc(0,0,11,0,7);fs('#8892a8',true,3);ctx.fillStyle=INK;ctx.fillRect(-7,-2,14,4);ctx.restore();
  ctx.save();ctx.translate(256+q*34,330+q*q*100);ctx.rotate(-q*4);ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.beginPath();for(let i=0;i<6;i++)ctx.arc(i*5-14,0,8,-1.4,2.2);ctx.stroke();ctx.restore();
  title('ET IL EST COMPLÈTEMENT…',BLU,'#fff',14,268);stamp(t,tRAF-.15,180,224,'RAFISTOLÉ !',-.1,31,240)}
/* 3 : décollage */
function S3a(t,u){skyline(u,'#ff7a6a','#ffe0a0');sunI(54,236,22,u);const q=cl((t-tDEC+.2)/1.3);runway(u,60+q*260);plane(lerp(88,208,q*q),424-q*q*118,.95,-.2*sm(q),{patch:1});if(q<.5)puff0(56,462,(u*1.8)%1);title('UN MATIN DE JUILLET…',BLU,'#fff',15,262);badge(t,tDEC-.15,180,204,230,'IL DÉCOLLE !',YEL,INK,20,42)}
function puff0(x,y,k){ctx.save();ctx.globalAlpha=1-k;ctx.fillStyle='#e8e0d8';for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(x-k*40+i*9,y-Math.abs(Math.sin(i))*14*k,6+k*9,0,7);ctx.fill()}ctx.restore()}
function S3b(t,u){bg('#10285a','#4a7ac0');stars(20,216,9);usmap(u,sm(cl((t-tOFF+.1)/1.6)));title('OFFICIELLEMENT…',ORG,'#fff',17,244);badge(t,tCAL3-.2,180,200,244,'VERS LA CALIFORNIE',YEL,INK,16,36)}
function S3c(t,u){sky(u,'#2a78c8','#bfe4ff',t>tAUTRE?1.6:-1.2);const tu=tAUTRE-.35,turn=cl((t-tu)/.4),fl=turn<.5?-1:1,sc=Math.max(.12,Math.abs(1-2*turn));ctx.save();ctx.translate(180+(turn>=1?cl((t-tu-.4)/1)*34:0),320+Math.sin(u*5)*4);ctx.scale(sc,1);plane(0,0,1.15,-.04,{flip:fl,patch:1});ctx.restore();
  if(turn<.5){arrow(104,420,120,32,Math.PI,ORG);pill(258,420,96,'OUEST',ORG,'#fff',13,28)}else{pop(t,tAUTRE,k=>arrow(204,420,148,38,0,RED,k));pill(70,420,76,'EST','#fff',INK,14,28)}title('MAIS IL FILE…',BLU,'#fff',18,214);badge(t,tAUTRE-.1,180,208,266,'DANS L\'AUTRE SENS !',RED,'#fff',18,44)}
/* 4 : équipement */
function S4a(t,u){cockpit(u);tob(180,382,1.4,{ar:.25,spread:4},{pilot:1});radio(84,396,.72);pop(t,tRADIO-.1,k=>cross(84,392,34,k));title('À BORD…',BLU,'#fff',18,170);badge(t,tRADIO-.15,180,196,220,'PAS DE RADIO !',RED,'#fff',19,38)}
function S4b(t,u){bg('#0c3a50','#2a7a90');rays(180,320,'#fff',18,u,.1);const a=.9+Math.sin(u*7)*.5*Math.exp(-u*.3)+Math.sin(u*2.3)*.35;compass(142,338,84,a,1);tob(290,398,.92,{ar:.3,flip:-1},{pilot:1,sweat:1});title('JUSTE UNE…',ORG,'#fff',17,206);badge(t,tBOUS4-.15,180,200,230,'VIEILLE BOUSSOLE',YEL,INK,17,38)}
function S4c(t,u){bg('#7a2a50','#d86a70');rays(180,330,'#fff',18,u,.13);rr(24,410,312,22,8);fs('#a8703a',true,4.5);pop(t,tCHOC-.2,k=>choco(92,350+Math.sin(u*4)*3,1.15*k,-.14));for(const [i,x,y,a] of[[0,222,386,-.1],[1,288,384,.14],[2,254,344,.02]])pop(t,tBISC-.15+i*.1,k=>fig(x,y,.9*k,a));tob(180,274,.82,{ar:.7,open:true},{pilot:1,shadow:0});title('POUR MANGER…',BLU,'#fff',17,220);badge(t,tCHOC-.15,96,206,122,'CHOCOLAT',YEL,INK,14,34);badge(t,tBISC-.15,260,206,150,'BISCUITS FIGUES','#fff',INK,12,34)}
/* 5 : la fuite */
function S5a(t,u){cockpit(u,1);const q=sm(cl((t-tESS+.2)/1.5)),sh=Math.sin(u*30)*1.4*q;tob(178+sh,372,1.5,{ar:.2+.7*q,open:t>tESS,spread:8},{pilot:1,sweat:1,shadow:0});fuel(u,500-q*66);ctx.save();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(238,314);ctx.lineTo(244,326);ctx.stroke();ctx.restore();for(let i=0;i<4;i++){const z=(u*1.6+i*.25)%1;drop(244+Math.sin(i)*3,322+z*z*(160-q*60),.9)}title('EN PLEIN VOL…',BLU,'#fff',17,220);badge(t,tESS-.15,180,196,250,'L\'ESSENCE FUIT !',RED,'#fff',19,38)}
function plank(u){bg('#a8703a','#7a4a24');ctx.fillStyle=INK;for(let y=232;y<560;y+=62)ctx.fillRect(0,y,W,4);ctx.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<14;i++){ctx.beginPath();ctx.arc((i*97+20)%350,250+Math.floor(i/3)*62+(i%3)*8,4,0,7);ctx.fill()}}
function S5b(t,u){plank(u);const q=cl((t-tPERCE+.1)/(tTOURN-tPERCE+.3)),jab=Math.abs(Math.sin(u*11))*13;ctx.beginPath();ctx.ellipse(168,408,8+22*sm(q),4+11*sm(q),0,0,7);fs('#1a0e08',true,3.5);for(let i=0;i<9;i++){const z=(u*2.4+i*.11)%1,a=Math.PI+i*.38;ctx.save();ctx.translate(168+Math.cos(a)*(24+z*64),406+Math.sin(a)*(10+z*54));ctx.rotate(z*7+i);ctx.fillStyle='#f2c48a';ctx.fillRect(-6,-2,12,4);ctx.restore()}
  screwdriver(196,336-jab,1.25,.5);tob(66,330,1,{ar:.5,open:true},{pilot:1,sweat:1,shadow:0});title('IL PERCE LE PLANCHER…',ORG,'#fff',15,264);badge(t,tTOURN-.15,180,208,260,'AVEC UN TOURNEVIS !',YEL,INK,17,42)}
function S5c(t,u){bg('#0a1030','#34508a');stars(36,360,9);moon(292,236,24);const y=306+Math.sin(u*4)*5;for(let i=0;i<10;i++){const z=(u*1.5+i*.1)%1;ctx.globalAlpha=1-z*.5;drop(188-z*70+Math.sin(i)*6,y+34+z*z*104,.75)}ctx.globalAlpha=1;plane(180,y,1.05,-.02,{patch:1});waves(u,452);title('POUR ÉVACUER…',BLU,'#fff',17,226);badge(t,tEVAC-.2,180,206,244,'L\'ESSENCE S\'ÉCOULE',ORG,'#fff',16,38)}
/* 6 : 28 h plus tard, Dublin */
function S6a(t,u){sky(u,'#f07a5a','#ffe6a8',1.8);sunI(66,250,28,u);plane(206,362+Math.sin(u*4)*7,1.1,.02,{patch:1});speed(86,344,56,4,.9);waves(u,462);title('BIEN PLUS TARD…',BLU,'#fff',17,240);pop(t,tVINGT,k=>{big('28 HEURES',180,222,38,YEL,-.04,k)})}
function S6b(t,u){ireland(u);const q=sm(cl((t-B[6]-1.1)/1.3));plane(lerp(40,196,q),lerp(272,402,q),.88,.14*(1-q),{patch:1,still:q>=1});flagIE(312,290,.8,u);title('IL SE POSE…',ORG,'#fff',18,200);badge(t,tDUB-.2,180,208,230,'PRÈS DE DUBLIN !',GRN,INK,19,44)}
function S6c(t,u){ireland(u);plane(204,366,.46,0,{flip:-1,still:1,empty:1,patch:1});mate(282,402,1,'#3a8a5a',{ar:.2+.6*cl((t-tOU)/.3),open:t>tOU,flip:-1},{cap:'#5a6a4a',moust:1});tob(104,382,1.4,{ar:.55+.2*Math.sin(u*6),open:t>tJE&&Math.floor(u*7)%2===0,spread:5},{pilot:1});title('ET IL LANCE :',BLU,'#fff',18,210);pop(t,tJE-.15,k=>bubble(160,214,246,50,'« JE VIENS DE NEW YORK… »',k,13.5,-46));pop(t,tOU-.12,k=>bubble(186,274,176,40,'« OÙ SUIS-JE ? »',k,17,-62));if(t>tOU+.1)big('?!',282,318,30,YEL,.15)}
/* 7 : l'excuse */
function S7a(t,u){bg('#5a6a8a','#c0ccdc');for(let i=0;i<7;i++)cloud((i*67+u*14)%420-30,220+(i*47)%210,1+(i%3)*.25);tob(180,364,1.85,{ar:.7+.1*Math.sin(u*5),spread:5,open:Math.floor(u*7)%2===0},{pilot:1,blush:1});title('SON EXCUSE ?',BLU,'#fff',18,210);badge(t,tNUA-.15,180,208,200,'LES NUAGES !','#fff',INK,19,42)}
function S7b(t,u){bg('#401a50','#9a4a80');rays(180,330,'#fff',18,u,.1);compass(180,336,88,u*9);for(let i=0;i<3;i++)big('?',[58,302,288][i],[300,282,404][i]+Math.sin(u*5+i)*8,40,YEL,(i-1)*.22);title('ET UNE BOUSSOLE…',ORG,'#fff',17,250);badge(t,tBOUS7+.3,180,208,190,'MAL LUE !',RED,'#fff',20,42)}
function S7c(t,u){bg('#243050','#46587a');ctx.fillStyle='rgba(255,255,255,.07)';for(let x=0;x<W;x+=48)ctx.fillRect(x,180,22,260);ctx.fillStyle='#8a5a3a';ctx.fillRect(0,440,W,200);ctx.fillStyle=INK;ctx.fillRect(0,438,W,3);
  const n=t>tNY7?Math.sin((t-tNY7)*13)*5:0;mate(70+n,382,1.15,'#2a2f45',{ar:-.45},{cap:'#2a3a60',moust:1});mate(180+n,372,1.3,'#4a2a30',{ar:-.45},{hat:'#22252f',moust:1});mate(290+n,382,1.15,'#2a3a30',{ar:-.45},{cap:'#22252f'});title('LES AUTORITÉS ?',BLU,'#fff',17,240);badge(t,tNY7-.15,180,208,220,'PERSONNE N\'Y CROIT',RED,'#fff',15,40);pop(t,tNY7+.25,k=>{ctx.translate(180,262);ctx.scale(k,k);big('MOUAIS…',0,0,30,YEL,-.06)})}
/* 8 : sanction */
function licence(x,y,k){ctx.save();ctx.translate(x,y);ctx.rotate(-.04);ctx.scale(k,k);rr(-130,-82,260,164,14);fs('#fff3d0',true,5);rr(-130,-82,260,36,14);fs('#2a4a8a',true,4);ctx.fillStyle='#fff';ctx.font='700 17px P';ctx.textAlign='center';ctx.fillText('LICENCE DE PILOTE',0,-58);rr(-114,-32,76,94,6);fs('#bfe4ff',true,3.5);ctx.save();rr(-114,-32,76,94,6);ctx.clip();tob(-76,34,1.25,{ar:0},{pilot:1,shadow:0});ctx.restore();ctx.fillStyle=INK;ctx.textAlign='left';ctx.font='700 14px P';ctx.fillText('D. CORRIGAN',-24,-8);ctx.fillStyle='#b0a080';for(let i=0;i<3;i++){rr(-24,6+i*18,128-i*22,8,4);ctx.fill()}ctx.restore()}
function S8a(t,u){bg('#4a1a2a','#a03a44');rays(180,320,'#fff',18,u,.08);licence(180,330,.9+.1*sm(cl(u/.3)));title('LA SANCTION ?',BLU,'#fff',18,220);stamp(t,tSUSP-.15,184,354,'SUSPENDUE',-.22,30,222);badge(t,tSUSP+.6,180,210,236,'QUELQUES JOURS…',YEL,INK,16,36)}
function S8b(t,u){bg('#3a8ad0','#ffe6c0');sunI(60,252,24,u);cloud(280-u*8,236,.8);ship(180+Math.sin(u)*6,420+Math.sin(u*3.4)*5,u);waves(u);title('JUSTE LE TEMPS…',ORG,'#fff',17,242);badge(t,tRENT-.15,180,208,260,'DE RENTRER EN BATEAU !',YEL,INK,15,40)}
/* 9 : héros à New York */
function paradeBg(u){skyline(u,'#3a80d0','#cfeaff',340);crowdS(u,322,4,1);ctx.fillStyle='#8a8f9c';ctx.fillRect(0,410,W,230);ctx.fillStyle=INK;ctx.fillRect(0,408,W,3)}
function convertible(x,y,s,u){ctx.save();ctx.translate(x,y);ctx.scale(s,s);tob(-4,-62,1.05,{ar:.75+.25*Math.sin(u*9),open:true},{pilot:1,shadow:0});rr(-96,-38,192,52,18);fs(RED,true,4.5);rr(-96,-18,192,9,3);fs('#fff',true,2.5);rr(38,-62,8,28,2);fs('#c9d2e8',true,3);ctx.beginPath();ctx.arc(92,-20,7,0,7);fs(YEL,true,3);for(const wx of[-58,58]){ctx.beginPath();ctx.arc(wx,18,20,0,7);fs('#22252f',true,4);ctx.beginPath();ctx.arc(wx,18,8,0,7);fs('#c9d2e8',true,2.5)}ctx.restore()}
function S9a(t,u){paradeBg(u);convertible(180,430+Math.sin(u*9)*1.5,1,u);confetti(u,64,130);title('À NEW YORK…',BLU,'#fff',18,210);badge(t,tFOULE-.15,180,206,222,'FOULE IMMENSE !',YEL,INK,18,42);badge(t,tHER-.15,180,254,170,'UN HÉROS !',RED,'#fff',18,38)}
function S9b(t,u){bg('#2a1048','#8a3a70');rays(180,330,'#fff',18,u,.12);rr(175,262,10,180,3);fs('#c9d2e8',true,4);pop(t,tSURN-.1,k=>roadSign(112,296,118,'CALIFORNIE',ORG,-1,k));pop(t,tCORR-.1,k=>roadSign(246,346,96,'IRLANDE',GRN,1,k));ctx.fillStyle='#5aa84a';ctx.fillRect(0,438,W,202);ctx.fillStyle=INK;ctx.fillRect(0,436,W,3);tob(88,396,1.15,{ar:.15+.5*Math.sin(u*4),spread:6},{pilot:1,blush:1});title('SON SURNOM :',BLU,'#fff',18,220);pop(t,tMAUV-.25,k=>{ctx.translate(180,214);ctx.scale(k,k);pill(0,0,286,'CORRIGAN « MAUVAIS SENS »',YEL,INK,14.5,46)})}
/* 10 : il a juré, et toi ? */
function S10a(t,u){bg('#ffb36a','#ffe6b0');rays(180,330,'#fff',18,u,.2);tob(172,368,1.8,{ar:t>tERR?.9:.3,spread:5,open:t>tJURE&&Math.floor(u*7)%2===0},{pilot:1,old:1});title('TOUTE SA VIE…',BLU,'#fff',18,220);pop(t,tJURE-.15,k=>bubble(180,222,264,60,'« C\'ÉTAIT UNE ERREUR ! »',k,16,-10));if(t>tERR+.1){ctx.save();ctx.fillStyle=INK;pop(t,tERR+.1,k=>{ctx.translate(292,326);ctx.scale(k,k);big('JURÉ !',0,0,24,GRN,.18)});ctx.restore()}}
function S10b(t,u){bg('#101a48','#6a4a90');rays(180,330,'#fff',18,u,.1);stars(30,230,7);plane(180+Math.sin(u*1.7)*22,261+Math.sin(u*3)*3,.44,-.05,{patch:1});tob(180,380,1.4,{ar:.35+.2*Math.sin(u*4),open:true,spread:6},{pilot:1});for(let i=0;i<4;i++){const x=[46,64,296,314][i],y=[304,408,408,304][i];pop(t,tTOI+i*.1,k=>{ctx.translate(x,y+Math.sin(u*4+i)*6);ctx.scale(k,k);big('?',0,0,38,['#fff',YEL,'#9fe0ff'][i%3],Math.sin(i)*.2)})}title('ET TOI ?',RED,'#fff',19,160);badge(t,tTOI+.15,104,210,140,'ERREUR ?',GRN,INK,18,42);badge(t,tCROIS-.1,258,210,140,'EXPRÈS ?',YEL,INK,18,42)}
/* ---------------- enchaînement : plusieurs plans par paragraphe ---------------- */
const PLAN=[[B[0],S0a],[tATT-.2,S0b],[tPIL-.2,S0c],
 [B[1],S1y],[tREVE-.1,S1a],[tMAIS1-.1,S1b],
 [B[2],S2a],[tTROIS-.35,S2b],[tRAF-.75,S2c],
 [B[3],S3a],[tOFF-.1,S3b],[tMAIS3-.1,S3c],
 [B[4],S4a],[tJUSTE4-.08,S4b],[tCHOC-.35,S4c],
 [B[5],S5a],[tPERCE-.2,S5b],[tEVAC-.55,S5c],
 [B[6],S6a],[B[6]+1.15,S6b],[tLANCE-.15,S6c],
 [B[7],S7a],[tBOUS7-.35,S7b],[tAUTO-.15,S7c],
 [B[8],S8a],[tJUSTE8-.1,S8b],
 [B[9],S9a],[tSURN-.35,S9b],
 [B[10],S10a],[tTOI-.2,S10b]];
CUTS=PLAN.map(p=>p[0]);
const planOf=t=>{let k=0;for(let i=0;i<PLAN.length;i++)if(t>=PLAN[i][0])k=i;return k};
window.PLANT=PLAN.map(p=>+p[0].toFixed(2));
window.frame=function(i){const t=i/30;ctx.setTransform(3,0,0,3,0,0);ctx.clearRect(0,0,W,H);const k=planOf(t);seed=i*13+1;const lc=PLAN[k][0];const kk=cl((t-lc)/.3),zs=1+.06*(1-kk)*(1-kk),sh=(1-kk)*5+(PLAN[k][1]===S1b?pk(t,tINTER-.05,.4)*7:0)+(PLAN[k][1]===S8a?pk(t,tSUSP-.08,.4)*7:0);T=t;
  ctx.save();ctx.translate(W/2,H/2);ctx.scale(zs,zs);ctx.translate(-W/2+(rnd()-.5)*sh,-H/2+(rnd()-.5)*sh);PLAN[k][1](t,t-lc);ctx.restore();
  hudG(t);capS(t,520);if(window.SAFE){ctx.fillStyle='rgba(255,0,0,.3)';ctx.fillRect(0,0,W,75);ctx.fillRect(300,327,60,252);ctx.fillRect(0,579,W,61);ctx.fillRect(0,75,17,504);ctx.fillRect(343,75,17,252)}
  const f=Math.max(0,(t-(TOT-.4))/.4);if(f>0){ctx.fillStyle=`rgba(0,0,0,${cl(f)})`;ctx.fillRect(0,0,W,H)}return i};
document.fonts.load('700 38px P').then(()=>{window.READY=1});
</script></body></html>
