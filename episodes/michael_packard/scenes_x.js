/* ---- instants-clés (mots de la vraie voix) ---- */
const w=(x,k,d)=>WT(x,k,B[k]+d);
const tGOB=w('GOBAIT',0,1.2),tPLON=w('PLONGEUR',0,3.8),
 tDEUX=w('DEUX',1,.7),tBOST=w('BOSTON',1,2.8),tHOM=w('HOMARD',1,4.6),
 tQUAT=w('QUATORZE',2,.9),tCHOC=w('CHOC',2,3.4),tNOIR=w('NOIR',2,5),
 tREQ=w('REQUIN',3,1.2),tDENT=w('DENT',3,3.2),tDOUL=w('DOULEUR',3,4.8),
 tMUSC=w('MUSCLES',4,1),tCOMP=w('COMPREND',4,2.8),tBOUCHE=w('BOUCHE',4,3.9),
 tBOUT=w('BOUTEILLE',5,.8),tDEB=w('DÉBAT',5,2.8),tENF=w('ENFANTS',5,4.8),tFIN=w('FIN',5,6.3),
 tTRENTE=w('TRENTE',6,1),tREM=w('REMONTE',6,2.4),tSEC=w('SECOUE',6,3.4),tRECR=w('RECRACHE',6,4.6),tAIRS=w('AIRS',6,5.6),
 tEQ=w('ÉQUIPIER',7,.4),tHIS=w('HISSE',7,1.8),tHOP=w("L'HÔPITAL",7,3.2),tCASSE=w('CASSÉ',7,5.6),
 tEXP=w('EXPERTS',8,.6),tGORGE=w('GORGE',8,3),tEUX=w('EUX',8,5),tACC=w('ACCIDENT',8,5.8),
 tRET=w('RETOURNERAIS',9,1.2);
/* ---------------- décors marins ---------------- */
function bubbles(u,x0,x1,y0,y1,n=14,sd=3){const s0=seed;seed=sd;ctx.save();for(let i=0;i<n;i++){const bx=x0+rnd()*(x1-x0),sp=.18+rnd()*.3,r=2+rnd()*5,ph=rnd();const q=(u*sp+ph)%1,y=y1-q*(y1-y0),x=bx+Math.sin(u*3+i)*5;ctx.globalAlpha=.75*(1-q*.6);ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.strokeStyle='#e8fbff';ctx.lineWidth=1.8;ctx.stroke();ctx.fillStyle='rgba(220,248,255,.2)';ctx.fill()}ctx.restore();seed=s0}
function sea(u,c1='#2aa6d8',c2='#07305c'){bg(c1,c2);ctx.save();ctx.fillStyle='#fff';for(let i=0;i<5;i++){ctx.globalAlpha=.07+.03*Math.sin(u*1.7+i);const x=20+i*82+Math.sin(u*.8+i)*14;ctx.beginPath();ctx.moveTo(x,-10);ctx.lineTo(x+30,-10);ctx.lineTo(x-45,660);ctx.lineTo(x-105,660);ctx.closePath();ctx.fill()}ctx.restore()}
function weed(x,y,h,u,i){ctx.save();ctx.lineCap='round';for(const [c,wd] of[[INK,11],['#2f9a5a',6]]){ctx.strokeStyle=c;ctx.lineWidth=wd;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+14*Math.sin(u*2+i),y-h*.5,x+8*Math.sin(u*2+i+1.5),y-h);ctx.stroke()}ctx.restore()}
function seabed(u,y=450){for(const [x,h,i] of[[18,70,0],[44,46,1],[312,84,2],[342,52,3]])weed(x,y+14,h,u,i);ctx.beginPath();ctx.moveTo(-5,y+10);ctx.quadraticCurveTo(90,y-18,180,y+8);ctx.quadraticCurveTo(270,y+30,365,y-4);ctx.lineTo(365,H+5);ctx.lineTo(-5,H+5);ctx.closePath();fs('#d9b46a',true,4);for(const [x,yy,rx] of[[60,y+40,26],[255,y+52,34],[170,y+110,22]]){ctx.beginPath();ctx.ellipse(x,yy,rx,rx*.45,0,0,7);fs('#8a7a68',true,3)}}
function fish(x,y,s,fl=1,c='#c9d2e8'){ctx.save();ctx.translate(x,y);ctx.scale(s*fl,s);ctx.beginPath();ctx.moveTo(12,0);ctx.lineTo(24,-8);ctx.lineTo(24,8);ctx.closePath();fs(c,true,2.5);ctx.beginPath();ctx.ellipse(0,0,15,6,0,0,7);fs(c,true,2.5);ctx.fillStyle=INK;ctx.beginPath();ctx.arc(-8,-1,1.6,0,7);ctx.fill();ctx.restore()}
function school(x,y,u,n=14,s=1){for(let i=0;i<n;i++){const dx=(i%5)*30-60+((i/5|0)%2)*14,dy=(i/5|0)*20-20;fish(x+dx*s+Math.sin(u*5+i)*3,y+dy*s+Math.cos(u*4+i*2)*3,s*.75,1)}}
function lob(x,y,s,u=0,fl=1){ctx.save();ctx.translate(x,y);ctx.scale(s*fl,s);const c='#e2483a';ctx.strokeStyle=INK;ctx.lineWidth=2.5;ctx.lineCap='round';ctx.beginPath();for(const sx of[-1,1]){ctx.moveTo(-18,sx*3);ctx.quadraticCurveTo(-44,sx*(22+4*Math.sin(u*5)),-62,sx*14)}for(let i=0;i<3;i++)for(const sx of[-1,1]){ctx.moveTo(-6+i*9,sx*8);ctx.lineTo(-10+i*10,sx*21)}ctx.stroke();
  for(const sx of[-1,1]){ctx.beginPath();ctx.ellipse(-30,sx*20,13,8,sx*.5+.12*Math.sin(u*6)*sx,0,7);fs(c,true,3);ctx.beginPath();ctx.moveTo(-38,sx*20);ctx.lineTo(-26,sx*20);ctx.stroke()}
  ctx.beginPath();ctx.ellipse(0,0,23,12,0,0,7);fs(c,true,3);for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(22+i*8,0,6,9-i*1.6,0,0,7);fs(c,true,2.5)}ctx.beginPath();ctx.moveTo(42,0);ctx.lineTo(54,-9);ctx.lineTo(54,9);ctx.closePath();fs(c,true,2.5);
  for(const sx of[-1,1]){ctx.beginPath();ctx.arc(-18,sx*5,3,0,7);ctx.fillStyle=INK;ctx.fill()}ctx.restore()}
/* ---------------- Tobby plongeur ---------------- */
function dv(x,y,s,o={},fx={}){ctx.save();ctx.translate(x,y);ctx.rotate(fx.rot||0);const fl=o.flip||1;
  ctx.save();ctx.scale(s*fl,s);rr(12,-6,18,44,8);fs('#ffd24a',true,3);rr(16,-13,10,9,2);fs('#8892a8',true,2.5);ctx.restore();
  mini(0,0,s,o);ctx.scale(s*fl,s);
  rr(-21,-32,42,23,10);ctx.fillStyle='rgba(150,230,255,.16)';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();ctx.lineWidth=3;ctx.strokeStyle='#19c3b1';ctx.stroke();
  for(const [c,wd] of[[INK,6],['#3a3f55',3]]){ctx.strokeStyle=c;ctx.lineWidth=wd;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(6,-4);ctx.quadraticCurveTo(30,4,22,-9);ctx.stroke()}
  for(const sx of[-1,1]){const ly=66+(o.step?Math.sin(T*10+sx)*5:0);ctx.beginPath();ctx.moveTo(sx*(8+(o.spread||0))-5,ly-3);ctx.lineTo(sx*(30+(o.spread||0)),ly+10);ctx.lineTo(sx*(12+(o.spread||0)),ly+14);ctx.closePath();fs('#ff8a1e',true,3)}
  ctx.restore()}
/* ---------------- baleine à bosse (profil, tête à gauche, pivot à la mâchoire) ---------------- */
function whale(x,y,s,o={}){const a=o.open||0;ctx.save();ctx.translate(x,y);ctx.rotate(o.rot||0);ctx.scale(s*(o.flip||1),s);
  const D='#2f4a78',L='#dfe8f4';
  // queue
  const tw=Math.sin(T*3)*.12;ctx.save();ctx.translate(168,6);ctx.rotate(tw);ctx.beginPath();ctx.moveTo(-8,-6);ctx.quadraticCurveTo(24,-18,48,-50);ctx.quadraticCurveTo(46,-14,30,0);ctx.quadraticCurveTo(46,14,48,48);ctx.quadraticCurveTo(22,18,-8,10);ctx.closePath();fs(D,true,4);ctx.restore();
  // corps
  ctx.beginPath();ctx.moveTo(-8,-52);ctx.quadraticCurveTo(80,-70,174,-3);ctx.lineTo(172,16);ctx.quadraticCurveTo(110,76,4,78);ctx.quadraticCurveTo(-26,40,-8,-52);ctx.closePath();fs(D,true,4);
  ctx.beginPath();ctx.moveTo(110,-36);ctx.quadraticCurveTo(122,-56,138,-50);ctx.quadraticCurveTo(134,-34,140,-22);ctx.closePath();fs(D,true,3.5);
  // gueule ouverte
  const U=a*.5,V=-a*.5;
  if(a>.02){const rot=(px,py,r)=>[px*Math.cos(r)-py*Math.sin(r),px*Math.sin(r)+py*Math.cos(r)];const u1=rot(-136,3,U),l1=rot(-140,13,V),um=rot(-70,-6,U),lm=rot(-70,14,V);
    ctx.beginPath();ctx.moveTo(14,6);ctx.quadraticCurveTo(um[0],um[1],u1[0],u1[1]);ctx.quadraticCurveTo((u1[0]+l1[0])/2-20*a,(u1[1]+l1[1])/2,l1[0],l1[1]);ctx.quadraticCurveTo(lm[0],lm[1],14,6);ctx.closePath();fs('#7a1c3c',true,4);
    ctx.beginPath();const t1=rot(-62,10,V*.82);ctx.ellipse(t1[0],t1[1],48,11,V*.82,0,7);fs('#e8607a',false)}
  // mâchoire inférieure (poche à sillons)
  ctx.save();ctx.rotate(V);ctx.beginPath();ctx.moveTo(14,6);ctx.quadraticCurveTo(-70,8,-142,12);ctx.quadraticCurveTo(-130,62,-50,80);ctx.quadraticCurveTo(0,90,46,70);ctx.quadraticCurveTo(52,34,14,6);ctx.closePath();fs(L,true,4);
  ctx.strokeStyle='#8fa4c4';ctx.lineWidth=2.6;ctx.lineCap='round';for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-122+i*10,26+i*12);ctx.quadraticCurveTo(-60,34+i*14,24-i*2,30+i*12);ctx.stroke()}ctx.restore();
  // mâchoire supérieure
  ctx.save();ctx.rotate(U);ctx.beginPath();ctx.moveTo(30,-50);ctx.quadraticCurveTo(-66,-58,-140,-10);ctx.quadraticCurveTo(-154,2,-136,5);ctx.quadraticCurveTo(-70,-6,14,7);ctx.quadraticCurveTo(40,-18,30,-50);ctx.closePath();fs(D,true,4);
  for(const [bx,by] of[[-118,-16],[-98,-27],[-76,-35],[-52,-41],[-110,-6],[-84,-18]]){ctx.beginPath();ctx.arc(bx,by,4.5,0,7);fs('#4a6a9c',true,2)}
  ctx.restore();
  // oeil
  ctx.beginPath();ctx.arc(30,-2,10,0,7);fs('#fff',true,3);ctx.fillStyle=INK;ctx.beginPath();ctx.arc(27,-1,5,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(25,-3,1.8,0,7);ctx.fill();
  // nageoire
  ctx.save();ctx.translate(62,38);ctx.rotate(.15*Math.sin(T*2.4));ctx.beginPath();ctx.moveTo(-14,-4);ctx.quadraticCurveTo(10,50,62,92);ctx.quadraticCurveTo(70,100,60,70);ctx.quadraticCurveTo(48,24,18,-6);ctx.closePath();fs('#eef3fb',true,4);ctx.restore();
  ctx.restore()}
/* ---------------- intérieur de la gueule ---------------- */
function mouthIn(u,squeeze=0){bg('#8a2340','#33071a');const q=squeeze*(.5+.5*Math.sin(u*7))*26;
  for(let i=0;i<5;i++){ctx.save();ctx.globalAlpha=.55;ctx.beginPath();ctx.ellipse(180,320,235-i*30-q*.6,330-i*44-q,0,0,7);ctx.lineWidth=13;ctx.strokeStyle=i%2?'#a8304f':'#5a1230';ctx.stroke();ctx.restore()}
  // fanons
  for(let i=0;i<19;i++){const x=i*20-4,h=52+26*Math.sin(Math.PI*i/18)*-1+30+Math.sin(u*4+i)*3+q*.5;ctx.beginPath();ctx.moveTo(x,-5);ctx.lineTo(x+17,-5);ctx.lineTo(x+9,h);ctx.closePath();fs(i%2?'#d9c89a':'#bfae80',true,2.5)}
  // langue
  ctx.beginPath();ctx.moveTo(-10,470-q);ctx.quadraticCurveTo(180,396-q*1.4,370,470-q);ctx.lineTo(370,H+5);ctx.lineTo(-10,H+5);ctx.closePath();fs('#e8607a',true,4);ctx.strokeStyle='#b83a58';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(180,440-q*1.2);ctx.quadraticCurveTo(192,520,176,640);ctx.stroke();
  // parois qui serrent
  if(squeeze>0){for(const sd of[-1,1]){ctx.save();ctx.translate(180,0);ctx.scale(sd,1);ctx.beginPath();ctx.moveTo(190,150);ctx.quadraticCurveTo(105-q*1.5,240,140-q,300);ctx.quadraticCurveTo(95-q*1.6,370,190,480);ctx.closePath();fs('#c0405e',true,4);ctx.restore()}}}
function dark(a){ctx.fillStyle=`rgba(4,2,14,${a})`;ctx.fillRect(0,0,W,H)}
function eyes(x,y,s,u,look=0){const bl=cl(1-Math.abs(Math.sin(u*2.3+.9))**30,.1,1);for(const sx of[-1,1]){ctx.save();ctx.translate(x+sx*30*s,y);ctx.scale(s,s*bl);ctx.beginPath();ctx.ellipse(0,0,24,29,0,0,7);fs('#fff',true,4);ctx.fillStyle=INK;ctx.beginPath();ctx.arc(look*8+sx*2,5,8,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(look*8,1,2.6,0,7);ctx.fill();ctx.restore()}}
/* ---------------- surface, bateau, accessoires ---------------- */
function waves(y,u,c1='#1f7ab8',c2='#155a92'){for(let j=0;j<3;j++){ctx.beginPath();ctx.moveTo(-10,H+5);const yy=y+j*30;ctx.lineTo(-10,yy);for(let x=-10;x<=372;x+=8)ctx.lineTo(x,yy+Math.sin(x*.05+u*(2.2+j*.6)+j*2)*6);ctx.lineTo(372,H+5);ctx.closePath();fs(j%2?c2:c1,true,3)}}
function skyS(){bg('#7cc8ff','#e4f5ff');cloud(70,200,.8);cloud(290,235,.7)}
function boat(x,y,s,u){ctx.save();ctx.translate(x,y+Math.sin(u*2.4)*3);ctx.rotate(Math.sin(u*1.7)*.025);ctx.scale(s,s);rr(10,-78,52,46,6);fs('#fff',true,4);rr(18,-70,18,18,3);fs('#bfe4ff',true,3);rr(40,-70,16,18,3);fs('#bfe4ff',true,3);for(const [c,wd] of[[INK,8],['#8892a8',4]]){ctx.strokeStyle=c;ctx.lineWidth=wd;ctx.beginPath();ctx.moveTo(36,-78);ctx.lineTo(36,-112);ctx.stroke()}ctx.beginPath();ctx.moveTo(36,-112);ctx.lineTo(60,-104);ctx.lineTo(36,-96);ctx.closePath();fs(RED,true,2.5);
  ctx.beginPath();ctx.moveTo(-96,-34);ctx.lineTo(96,-34);ctx.lineTo(70,12);ctx.lineTo(-72,12);ctx.closePath();fs('#e2483a',true,4);ctx.fillStyle='#fff';ctx.fillRect(-84,-24,166,7);ctx.restore()}
function mate(x,y,s,o={}){mini(x,y,s,o);ctx.save();ctx.translate(x,y);ctx.scale(s*(o.flip||1),s);ctx.beginPath();ctx.roundRect(-24,-48,48,18,9);fs('#2a8a6a',true,3);ctx.fillStyle=YEL;ctx.fillRect(-24,-36,48,4);ctx.restore()}
function splash(x,y,k){if(k<=0||k>=1)return;ctx.save();ctx.globalAlpha=1-k*k;for(let i=0;i<18;i++){const a=-Math.PI*(.08+.84*i/17),d=20+k*(70+(i*37)%50);ctx.beginPath();ctx.ellipse(x+Math.cos(a)*d,y+Math.sin(a)*d+k*k*60,4+(i%3)*2,7+(i%3)*3,a+Math.PI/2,0,7);fs('#e8fbff',true,2)}ctx.restore()}
function city(y){ctx.fillStyle='#5a6a9a';for(const [x,wd,h] of[[8,34,66],[46,26,104],[76,40,52],[122,22,86],[150,34,60]]){rr(x,y-h,wd,h+4,3);fs('#6a7aaa',true,3);ctx.fillStyle='#ffe27a';for(let j=0;j<h-16;j+=17)for(let i=6;i<wd-6;i+=11)ctx.fillRect(x+i,y-h+8+j,5,7)}}
function cal(x,y,s,top,big_,c=RED,k=1){ctx.save();ctx.translate(x,y);ctx.scale(s*k,s*k);rr(-52,-60,104,120,10);fs('#fff',true,4.5);rr(-52,-60,104,30,10);fs(c,true,4.5);ctx.fillStyle='#fff';ctx.font='700 14px P';ctx.textAlign='center';ctx.fillText(top,0,-39);ctx.fillStyle=INK;ctx.font='700 '+(big_.length>3?30:50)+'px P';ctx.fillText(big_,0,26);for(const sx of[-28,28]){rr(sx-4,-70,8,18,3);fs('#8892a8',true,2.5)}ctx.restore()}
function shark(x,y,s,fl=1){ctx.save();ctx.translate(x,y);ctx.scale(s*fl,s);ctx.beginPath();ctx.moveTo(52,0);ctx.lineTo(84,-30);ctx.lineTo(76,0);ctx.lineTo(84,24);ctx.closePath();fs('#8f9ab0',true,3.5);ctx.beginPath();ctx.moveTo(-6,-18);ctx.lineTo(16,-48);ctx.lineTo(26,-14);ctx.closePath();fs('#8f9ab0',true,3.5);ctx.beginPath();ctx.moveTo(-74,0);ctx.quadraticCurveTo(-20,-36,60,-6);ctx.lineTo(60,6);ctx.quadraticCurveTo(-10,36,-74,0);ctx.closePath();fs('#a8b4c8',true,4);
  ctx.beginPath();ctx.moveTo(-64,6);ctx.quadraticCurveTo(-42,24,-14,16);ctx.quadraticCurveTo(-40,8,-64,6);ctx.closePath();fs('#7a1c3c',true,3);ctx.fillStyle='#fff';for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(-58+i*7,8+Math.min(i,3));ctx.lineTo(-54+i*7,15+Math.min(i,3));ctx.lineTo(-51+i*7,9+Math.min(i,3));ctx.fill()}
  ctx.beginPath();ctx.arc(-46,-8,5,0,7);fs('#fff',true,2.5);ctx.fillStyle=INK;ctx.beginPath();ctx.arc(-47,-8,2.4,0,7);ctx.fill();ctx.restore()}
function cross(x,y,r,k=1){ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.lineCap='round';for(const [c,wd] of[[INK,18],[RED,11]]){ctx.strokeStyle=c;ctx.lineWidth=wd;ctx.beginPath();ctx.moveTo(-r,-r);ctx.lineTo(r,r);ctx.moveTo(r,-r);ctx.lineTo(-r,r);ctx.stroke()}ctx.restore()}
function check(x,y,r,k=1){ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.beginPath();ctx.arc(0,0,r,0,7);fs(GRN,true,5);ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#fff';ctx.lineWidth=r*.24;ctx.beginPath();ctx.moveTo(-r*.5,0);ctx.lineTo(-r*.12,r*.38);ctx.lineTo(r*.52,-r*.34);ctx.stroke();ctx.restore()}
function tooth(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(-34,-30);ctx.quadraticCurveTo(0,-44,34,-30);ctx.quadraticCurveTo(18,4,0,46);ctx.quadraticCurveTo(-18,4,-34,-30);ctx.closePath();fs('#fff',true,4.5);ctx.restore()}
function thought(x,y,rx,ry){for(const [dx,dy,r] of[[-rx*.55,ry+30,7],[-rx*.4,ry+10,12]]){ctx.beginPath();ctx.arc(x+dx,y+dy,r,0,7);fs('#fff',true,3.5)}ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);fs('#fff',true,4.5)}
function watch(x,y,r,k,lab){ctx.save();ctx.translate(x,y);rr(-12,-r-22,24,22,5);fs('#8892a8',true,4);ctx.beginPath();ctx.arc(0,0,r,0,7);fs('#fff',true,6);ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,r-12,-Math.PI/2,-Math.PI/2+Math.PI*k);ctx.closePath();ctx.fillStyle='rgba(255,59,59,.35)';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;for(let i=0;i<12;i++){const a=i*Math.PI/6;ctx.beginPath();ctx.moveTo(Math.cos(a)*(r-10),Math.sin(a)*(r-10));ctx.lineTo(Math.cos(a)*(r-18),Math.sin(a)*(r-18));ctx.stroke()}const a=-Math.PI/2+Math.PI*k;ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*(r-20),Math.sin(a)*(r-20));ctx.stroke();ctx.beginPath();ctx.arc(0,0,7,0,7);fs(RED,true,3);ctx.restore()}
function bruise(x,y,r){ctx.beginPath();ctx.ellipse(x,y,r,r*.75,.4,0,7);ctx.fillStyle='rgba(120,70,190,.8)';ctx.fill()}
function pk2(t,t0,fn){pop(t,t0,fn,.25)}
function badge(t,t0,x,y,wd,txt,c,tc,fz=14,h=38){pk2(t,t0,k=>{ctx.translate(x,y);ctx.scale(k,k);pill(0,0,wd,txt,c,tc,fz,h)})}
/* ================= SCÈNES ================= */
function S0a(t,u){sea(u);seabed(u,462);const k=cl(u/Math.max(.6,tGOB-.1));bubbles(u,20,340,180,460,16);dv(lerp(78,92,k),350,1.15,{ar:.8,open:true,flip:-1});whale(lerp(285,238,k),318,.86,{open:.45+.45*k});pill(180,150,262,'ET SI UNE BALEINE…',RED,'#fff',16,38)}
function S0b(t,u){sea(u,'#1c86b8','#041c3a');const k=sm(cl(u/1.1));bubbles(u,20,340,180,500,18,9);whale(lerp(285,215,k),330,1.2,{open:.85-.78*sm(cl((u-.55)/.55))});if(u<.75)dv(lerp(88,150,k),325-0,lerp(1,.7,k),{ar:.9,open:true},{rot:u*1.6});pill(180,150,262,'TE GOBAIT TOUT ENTIER ?',ORG,'#fff',14,36);badge(t,tGOB+.45,180,225,170,'GLOUPS !',YEL,INK,22,48)}
function S0c(t,u){bg('#1c86d8','#062a5c');rays(180,310,'#fff',20,u,.12);bubbles(u,30,330,190,480,14,5);dv(180,335,1.7,{ar:.5});pill(180,150,262,'UN VRAI PLONGEUR',GRN,'#fff',15,36);badge(t,B[0]+(tPLON-B[0])+.5,180,225,250,'MICHAEL PACKARD',YEL,INK,17,44)}
function S1a(t,u){bg('#ffb36a','#ffe6b0');cloud(70,215,.8);cloud(300,430,.6);pill(180,150,236,'NOUS SOMMES EN…',BLU,'#fff',14,34);pk2(t,tDEUX-.1,k=>cal(180,320,1.5,'ANNÉE','2021',RED,k))}
function S1b(t,u){skyS();city(390);waves(392,u);boat(232,420,1.0,u);mate(255,358+Math.sin(u*2.4)*3,.6,{ar:.2});dv(190,356+Math.sin(u*2.4)*3,.75,{ar:.9,flip:-1});pill(180,150,236,'PRÈS DE BOSTON',ORG,'#fff',16,38)}
function S1c(t,u){sea(u);seabed(u,440);bubbles(u,90,200,180,330,10,11);dv(120,350+Math.sin(u*3)*4,1.2,{ar:.25,step:1});lob(232+Math.sin(u*2)*8,436,1.15,u);lob(300,500,.7,u+1,-1);lob(64,478,.65,u+2);pill(180,150,262,'IL PÊCHE LE HOMARD',RED,'#fff',15,36);badge(t,tHOM+.35,236,255,150,'AU FOND !',YEL,INK,15,36)}
function S2a(t,u){sea(u,'#4fc0e8','#082a52');const k=sm(cl((t-B[2])/Math.max(.8,tQUAT+.8-B[2])));ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(0,192,W,4);ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(52,196);ctx.lineTo(52,440);for(let i=0;i<=7;i++){const y=196+i*244/7;ctx.moveTo(52,y);ctx.lineTo(68,y)}ctx.stroke();const y=lerp(240,418,k);bubbles(u,160,240,196,y-40,9,4);dv(200,y,1.0,{ar:.5,step:1});ctx.setLineDash([6,6]);ctx.beginPath();ctx.moveTo(70,lerp(196,440,k));ctx.lineTo(165,lerp(196,440,k));ctx.stroke();ctx.setLineDash([]);big(Math.round(14*k)+' m',118,lerp(196,440,k)-10,30,YEL);pill(180,150,262,'ENVIRON 14 MÈTRES',BLU,'#fff',15,36)}
function S2b(t,u){sea(u,'#1c6a98','#04142c');const d=t-tCHOC;const hit=cl(d/.35);seabed(u,455);whale(lerp(470,300,sm(cl((t-(tCHOC-.9))/.9))),340,1.15,{open:.8});dv(lerp(120,150,hit),345,1.05,{ar:.9,open:d>0,flip:-1},{rot:d>0?-.5*hit:0});pill(180,150,236,'SOUDAIN…',ORG,'#fff',17,36);if(d>=0){ctx.save();ctx.translate(190,300);ctx.beginPath();for(let i=0;i<20;i++){const a=i*Math.PI/10,r=(i%2?34:66)*Math.min(1,.4+d*4);ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r*.75)}ctx.closePath();if(d<.9)fs(YEL,true,4);ctx.restore();if(d<.9)big('CHOC !',190,312,32,RED,-.08);const f=pk(t,tCHOC,.35);if(f>0){ctx.fillStyle=`rgba(255,255,255,${f*.75})`;ctx.fillRect(0,0,W,H)}}}
function S2c(t,u){bg('#07040f','#000000');eyes(180,330,1.2,u,Math.sin(u*3));bubbles(u,90,270,200,300,6,8);pk2(t,B[2],k=>{pill(180,150,236,'TOUT DEVIENT NOIR','#2a2a44','#fff',14,36)})}
function S3a(t,u){bg('#101a3a','#04060f');dv(105,390,1.15,{ar:.3,open:true});pk2(t,B[3]+.15,k=>{ctx.translate(225,265);ctx.scale(k,k);thought(0,0,108,68);shark(-4,6,.95)});pill(180,150,262,'SA PREMIÈRE IDÉE :',BLU,'#fff',15,36);badge(t,tREQ,205,362,170,'UN REQUIN ?!',RED,'#fff',15,36)}
function S3b(t,u){bg('#7a3af0','#2a0f6a');rays(180,320,'#fff',18,u,.1);pk2(t,tDENT-.8,k=>{ctx.translate(180,320);ctx.scale(k,k);tooth(0,0,2)});pk2(t,tDENT-.2,k=>cross(180,320,72,k));pill(180,150,262,'MAIS AUCUNE DENT',RED,'#fff',16,38)}
function S3c(t,u){bg('#101a3a','#04060f');bubbles(u,60,300,190,470,12,6);dv(180,350+Math.sin(u*3)*5,1.5,{ar:.5});big('?',82,300+Math.sin(u*4)*5,54,YEL,-.2);big('?',280,270+Math.cos(u*4)*5,66,YEL,.18);pill(180,150,262,'PRESQUE AUCUNE DOULEUR',GRN,'#fff',13,36)}
function S4a(t,u){mouthIn(u,1);dv(180,345,1.15,{ar:.9,open:true},{rot:Math.sin(u*7)*.07});pill(180,150,262,'DES MUSCLES LE SERRENT',ORG,'#fff',13,36)}
function S4b(t,u){mouthIn(u,0);dark(.35);face(u,{cx:180,cy:320,s:.8,eye:1.15,brow:18,mouth:'open',look:[Math.sin(u*5)*.6,0]});pill(180,150,262,'ALORS IL COMPREND…',YEL,INK,14,36)}
function S4c(t,u){sea(u,'#1c86b8','#041c3a');bubbles(u,20,340,190,500,14,2);const s=1.12;whale(205,335,s,{open:.72});dv(106+Math.sin(u*8)*3,330,.52,{ar:.9,open:true},{rot:-.25});pill(180,150,262,'DANS LA BOUCHE…',RED,'#fff',15,36);badge(t,tBOUCHE+.35,180,225,262,'D\'UNE BALEINE !',YEL,INK,19,46)}
function S5a(t,u){mouthIn(u,0);dark(.18);bubbles(u,140,300,190,350,16,12);dv(165,350,1.5,{ar:.3});ctx.save();ctx.strokeStyle=YEL;ctx.lineWidth=5;ctx.setLineDash([9,7]);ctx.beginPath();ctx.ellipse(197,372,28+3*Math.sin(u*7),50+3*Math.sin(u*7),0,0,7);ctx.stroke();ctx.restore();pill(180,150,262,'IL A SA BOUTEILLE',BLU,'#fff',15,36);badge(t,w('RESPIRE',5,1.8)-.5,180,225,190,'IL RESPIRE !',GRN,'#fff',16,40)}
function S5b(t,u){mouthIn(u,.7);dark(.45);dv(180+Math.sin(u*17)*16,345+Math.cos(u*13)*10,1.25,{ar:.5+.5*Math.sin(u*15),open:true,step:1,spread:8},{rot:Math.sin(u*9)*.35});pill(180,150,262,'IL SE DÉBAT DANS LE NOIR',RED,'#fff',13,36)}
function S5c(t,u){bg('#1a0a20','#05020a');dv(92,408,1.0,{ar:.2});pk2(t,tENF-.55,k=>{ctx.translate(222,280);ctx.scale(k,k);thought(0,0,112,82);mini(-40,0,.82,{ar:.8});mini(34,8,.7,{ar:.8,flip:-1});ctx.save();ctx.translate(0,-48);ctx.scale(1+.1*Math.sin(u*7),1+.1*Math.sin(u*7));ctx.beginPath();ctx.moveTo(0,14);ctx.bezierCurveTo(-30,-6,-12,-26,0,-10);ctx.bezierCurveTo(12,-26,30,-6,0,14);fs(RED,true,3.5);ctx.restore()});pill(180,150,262,'IL PENSE À SES ENFANTS',ORG,'#fff',13,36)}
function S5d(t,u){bg('#07040f','#000000');eyes(180,330,lerp(1.2,1.5,cl(u/1.6)),u,0);pill(180,150,262,'POUR LUI, C\'EST LA FIN',RED,'#fff',14,36)}
function S6a(t,u){bg('#7a3af0','#2a0f6a');rays(180,320,'#fff',20,u,.1);const k=sm(cl((t-B[6])/Math.max(.8,tTRENTE+.5-B[6])));watch(180,330,86,k);pill(180,150,262,'MAIS SOUDAIN…',GRN,'#fff',16,36);badge(t,tTRENTE,180,225,200,'≈ 30 SECONDES',YEL,INK,17,42)}
function S6b(t,u){sea(u,'#8fe0ff','#0a4a7a');const k=sm(cl((t-(tREM-.7))/1.5));bubbles(u,60,320,200,520,22,13);ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillRect(0,196,W,5);whale(lerp(230,190,k),lerp(440,300,k),.95,{rot:.55,open:.05});pill(180,150,262,'LA BALEINE REMONTE',BLU,'#fff',14,36)}
function S6c(t,u){skyS();const sh=Math.sin(u*14)*.2;whale(215,385,1.05,{rot:.55+sh,open:.12+.1*Math.abs(Math.sin(u*14))});waves(405,u);for(let i=0;i<3;i++)splash(80+i*90,405,(u*1.8+i*.33)%1);pill(180,150,262,'ELLE SECOUE LA TÊTE',ORG,'#fff',14,36)}
function S6d(t,u){skyS();const d=t-(tRECR+.05),k=cl(d/1.5);whale(255,425,.95,{rot:.62,open:.8*sm(cl(d/.25)+.1)});waves(420,u);if(d>-.1){const x=lerp(152,92,k),y=lerp(345,245,sm(k*1.15));dv(x,y,.95,{ar:.9,open:true,spread:6},{rot:-d*4.2});splash(150,380,cl(d/.8));for(let i=1;i<6;i++){ctx.beginPath();ctx.arc(lerp(150,x,i/6),lerp(375,y+30,i/6),9-i,0,7);fs('#e8fbff',true,2)}}pill(180,150,262,'ET LE RECRACHE !',RED,'#fff',17,38);badge(t,tAIRS-.45,270,236,130,'PTOUH !',YEL,INK,18,42)}
function S7a(t,u){skyS();waves(395,u);boat(238,425,1.05,u);mate(222,360+Math.sin(u*2.4)*3,.75,{ar:.9,open:true,flip:-1});const k=cl((t-B[7])/1.1);if(k<1)dv(78,lerp(215,392,k*k),.85,{ar:.9,open:true},{rot:k*5});else dv(78,392+Math.sin(u*3)*4,.8,{ar:.9});waves(425,u+1,'#1a6aa6','#124e80');splash(78,420,cl((t-B[7]-1.05)/.8));pill(180,150,262,'SON ÉQUIPIER LE VOIT',BLU,'#fff',14,36)}
function S7b(t,u){skyS();waves(395,u);const k=sm(cl((t-(tHIS-.3))/.75));boat(210,432,1.25,u);const by=Math.sin(u*2.4)*3;mate(262,345+by,1.0,{ar:.9*(1-k)+.2,flip:-1});dv(lerp(60,172,k),lerp(425,345+by,k)-Math.sin(k*Math.PI)*70,.95,{ar:.9},{rot:Math.sin(k*Math.PI)*.4});waves(455,u+1,'#1a6aa6','#124e80');pill(180,150,236,'À BORD !',GRN,'#fff',18,38)}
function S7c(t,u){bg('#cfeee6','#eefaf6');ctx.fillStyle='#b8ded4';ctx.fillRect(0,430,W,210);rr(250,205,66,66,10);fs('#fff',true,4);ctx.fillStyle=RED;ctx.fillRect(275,214,16,48);ctx.fillRect(259,230,48,16);rr(40,382,280,34,10);fs('#fff',true,4);rr(34,330,18,130,6);fs('#8892a8',true,4);rr(308,368,18,92,6);fs('#8892a8',true,4);mini(150,342,1.4,{ar:.3});bruise(176,288,10);bruise(126,368,8);bruise(163,380,6);rr(90,380,222,38,12);fs('#4aa8e8',true,4);pill(180,150,236,'À L\'HÔPITAL…',ORG,'#fff',16,36)}
function S7d(t,u){bg('#3ddc84','#127a48');rays(180,320,'#fff',20,u,.12);mini(180,345,1.65,{ar:.9,open:false});bruise(214,284,11);bruise(142,320,7);pk2(t,tCASSE-.35,k=>check(284,265,34,k));pill(180,150,262,'DE GROS BLEUS…',BLU,'#fff',15,36);badge(t,tCASSE-.45,180,218,262,'RIEN DE CASSÉ !',YEL,INK,17,42)}
function S8a(t,u){bg('#e8ddff','#cfc0f4');rr(150,215,190,170,12);fs('#fff',true,5);whale(262,298,.42,{open:.2});fish(190,350,.8);fish(220,362,.7);mini(80,370,1.35,{ar:.7});ctx.save();ctx.strokeStyle=INK;ctx.lineWidth=3.5;for(const sx of[-1,1]){ctx.beginPath();ctx.arc(80+sx*12.2,343,12.5,0,7);ctx.stroke()}ctx.beginPath();ctx.moveTo(77,343);ctx.lineTo(83,343);ctx.stroke();for(const [c,wd] of[[INK,7],['#8a5a3a',3.5]]){ctx.strokeStyle=c;ctx.lineWidth=wd;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(110,365);ctx.lineTo(170,320);ctx.stroke()}ctx.restore();pill(180,150,262,'SELON LES EXPERTS',BLU,'#fff',15,36)}
function S8b(t,u){sea(u,'#1c86b8','#041c3a');pill(180,150,262,'SA GORGE EST TROP ÉTROITE',RED,'#fff',13,36);pk2(t,B[8]+(tGORGE-B[8])-1.2,k=>{ctx.translate(102,330);ctx.scale(k,k);ctx.beginPath();ctx.arc(0,0,74,0,7);fs('#c0405e',true,5);ctx.beginPath();ctx.arc(0,0,22+2*Math.sin(u*5),0,7);fs('#2a0614',true,4)});dv(256,322,1.15,{ar:.5,open:true,flip:-1});badge(t,tGORGE,102,236,120,'GORGE',YEL,INK,15,34);pk2(t,tGORGE+.3,k=>cross(186,330,26,k));badge(t,tGORGE+.35,180,445,230,'IMPOSSIBLE D\'AVALER',ORG,'#fff',13,34)}
function S8c(t,u){sea(u);bubbles(u,40,340,200,480,14,17);const k=cl((t-(tEUX-.4))/2.6);school(lerp(105,50,k),330,u,15,1);whale(lerp(360,262,sm(k)),335,.85,{open:.75});pill(180,150,262,'ELLE CHASSAIT DES POISSONS',GRN,'#fff',12,36);badge(t,tACC-.55,180,228,200,'UN ACCIDENT !',YEL,INK,17,42)}
function S9a(t,u){skyS();waves(395,u);boat(236,420,1.05,u);const by=Math.sin(u*2.4)*3;dv(160,352+by,1.05,{ar:.15,flip:-1});sweat(188,322+by,(u*1.3)%1,.9);waves(432,u+1,'#1a6aa6','#124e80');const k=sm(cl((t-B[9]-.4)/2.4));ctx.save();ctx.globalAlpha=.55;ctx.fillStyle='#06223f';ctx.beginPath();ctx.ellipse(lerp(-70,105,k),490,80,20,0,0,7);ctx.moveTo(lerp(-70,105,k)-70,490);ctx.lineTo(lerp(-70,105,k)-115,468);ctx.lineTo(lerp(-70,105,k)-115,512);ctx.fill();ctx.restore();big('ET TOI ?',180,170,44,YEL,-.04);badge(t,tRET-.1,180,228,262,'TU Y RETOURNES ?',RED,'#fff',17,44)}
/* ---- enchaînement : plusieurs plans par paragraphe ---- */
const PLAN=[[B[0],S0a],[tGOB-.15,S0b],[tPLON-.9,S0c],
 [B[1],S1a],[tBOST-.7,S1b],[tHOM-.8,S1c],
 [B[2],S2a],[tCHOC-.9,S2b],[tNOIR-.7,S2c],
 [B[3],S3a],[tDENT-1.1,S3b],[tDOUL-.5,S3c],
 [B[4],S4a],[tCOMP-.35,S4b],[tBOUCHE-.45,S4c],
 [B[5],S5a],[tDEB-.45,S5b],[tENF-.8,S5c],[tFIN-1.0,S5d],
 [B[6],S6a],[tREM-.7,S6b],[tSEC-.35,S6c],[tRECR-.25,S6d],
 [B[7],S7a],[tHIS-.3,S7b],[tHOP-.2,S7c],[tCASSE-1.2,S7d],
 [B[8],S8a],[tGORGE-1.4,S8b],[tEUX-.35,S8c],
 [B[9],S9a]];
CUTS=PLAN.map(p=>p[0]);
const planOf=t=>{let k=0;for(let i=0;i<PLAN.length;i++)if(t>=PLAN[i][0])k=i;return k};
window.PLANT=PLAN.map(p=>+p[0].toFixed(2));
window.frame=function(i){const t=i/30;ctx.setTransform(3,0,0,3,0,0);ctx.clearRect(0,0,W,H);const k=planOf(t);seed=i*13+1;const lc=PLAN[k][0];const kk=cl((t-lc)/.3),zs=1+.06*(1-kk)*(1-kk),sh=(1-kk)*5+(PLAN[k][1]===S2b?pk(t,tCHOC,.6)*14:0);T=t;
  ctx.save();ctx.translate(W/2,H/2);ctx.scale(zs,zs);ctx.translate(-W/2+(rnd()-.5)*sh,-H/2+(rnd()-.5)*sh);PLAN[k][1](t,t-lc);ctx.restore();
  capS(t,520);if(window.SAFE){ctx.fillStyle='rgba(255,0,0,.3)';ctx.fillRect(0,0,W,75);ctx.fillRect(300,327,60,252);ctx.fillRect(0,579,W,61);ctx.fillRect(0,75,17,504);ctx.fillRect(343,75,17,252)}
  const f=Math.max(i?0:0,(t-(TOT-.4))/.4);if(f>0){ctx.fillStyle=`rgba(0,0,0,${cl(f)})`;ctx.fillRect(0,0,W,H)}return i};
document.fonts.load('700 38px P').then(()=>{window.READY=1});
</script></body></html>
