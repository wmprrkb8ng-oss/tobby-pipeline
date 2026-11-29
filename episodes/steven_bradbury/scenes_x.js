/* ---- Steven Bradbury, Salt Lake City 2002 : instants-clés (mots de la vraie voix) ---- */
const w=(x,k,d)=>WT(x,k,B[k]+d);
const tJEUX=w('JEUX',0,.9),tPARCE=w('PARCE',0,1.8),tTOMB0=w('TOMBENT',0,2.8),tCEST=w("C'EST",0,3.4),tSTEV=w('STEVEN',0,5.3),
 tFAIT=w('FAIT',1,1),tVIT=w('VITESSE',1,1.8),tPEND=w('PENDANT',1,3),tACC=w('ACCIDENTS',1,4.4),
 tSALT=w('SALT',2,1.8),tIL2=w('IL',2,2.9),tVINGT=w('VINGT',2,3.3),tSAIT=w('SAIT',2,4.5),tMOINS=w('MOINS',2,5),tFAV=w('FAVORIS',2,6),
 tTROIS=w('TROISIÈME',3,1.8),tELIM=w('ÉLIMINÉ',3,2.6),tMAIS=w('MAIS',3,3.4),tDISQ=w('DISQUALIFIÉ',3,4.4),tPASSE=w('PASSE',3,5.5),
 tENTR=w('ENTRAÎNEUSE',4,1),tPLAN=w('PLAN',4,2.4),tREST=w('RESTER',4,3),tLOINB=w('LOIN',4,4),tATT=w('ATTENDRE',4,5.4),
 tDERN=w('DERNIER',5,1.4),tSOUD=w('SOUDAIN',5,2),tTOMB5=w('TOMBE',5,3.2),tGAGNE=w('GAGNE',5,4),tFILE=w('FILE',5,4.6),
 tCINQ=w('CINQ',6,1.2),tQUAT=w('QUATRE',6,1.9),tSTV6=w('STEVEN',6,3.4),tLOIN6=w('LOIN',6,4),
 tVIR=w('VIRAGE',7,.5),tBOUS=w('BOUSCULE',7,1.4),tQ7=w('QUATRE',7,2.6),tTOMB7=w('TOMBENT',7,3.4),tCOUP=w('COUP',7,4.6),
 tDEB=w('DEBOUT',8,1),tBRAS=w('BRAS',8,2),tCROIRE=w('CROIRE',8,2.8),tPREM=w('PREMIER',8,3.8),tAUS=w("L'AUSTRALIE",8,5.2),
 tVICT=w('VICTOIRE',9,.7),tAPP=w("S'APPELLE",9,2),tBRAD=w('BRADBURY',9,3),tTOI=w('TOI',9,3.8),tOSE=w('OSÉ',9,4.4),tATT9=w('ATTENDRE',9,5);
/* ---------------- HUD : tour de la compétition / sa place (sous la barre TikTok) ---------------- */
function hudG(t){if(t<B[3]-.05||t>=B[9])return;const q=B[3],k=seg(t,q-.05,q+.25);
  let tour='QUART',place='?',c=YEL,cp='#fff',flash=-9;
  if(t>=tTROIS-.05){place='3e';flash=tTROIS-.05;c=ORG}
  if(t>=tPASSE-.05){c=GRN;cp=GRN;flash=tPASSE-.05}
  if(t>=B[4]){tour='DEMI';place='…';c=YEL;cp='#fff'}
  if(t>=tDERN-.05&&t<B[7]+99){if(t<B[6]){place='DERNIER';c=RED;cp='#ff6a6a';flash=tDERN-.05}}
  if(t>=tGAGNE-.05&&t<B[6]){place='1er';c=GRN;cp=GRN;flash=tGAGNE-.05}
  if(t>=B[6]){tour='FINALE';place='…';c=YEL;cp='#fff'}
  if(t>=tSTV6-.05){place='5e sur 5';c=RED;cp='#ff6a6a';flash=tSTV6-.05}
  if(t>=B[8]+.35){place='1er !';c=GRN;cp=GRN;flash=B[8]+.35}
  ctx.save();ctx.translate(177,105);ctx.scale(k,k);ctx.translate(-177,-105);ctx.textBaseline='middle';ctx.textAlign='center';
  for(const [x,lab,val,col,cv] of[[30,'COURSE',tour,YEL,'#fff'],[181,'SA PLACE',place,c,cp]]){
    rr(x,84,143,42,12);fs('rgba(12,16,40,.93)',true,3);ctx.strokeStyle=col;ctx.lineWidth=3;ctx.stroke();ctx.font='700 8px P';ctx.fillStyle='#cfe8ff';ctx.fillText(lab,x+71.5,94);ctx.font='700 19px P';ctx.fillStyle=cv;ctx.fillText(val,x+71.5,113)}
  const f=pk(t,flash,.6);if(f>0){ctx.globalAlpha=f;ctx.strokeStyle=c;ctx.lineWidth=4;rr(181-10*(1-f),84-10*(1-f),143+20*(1-f),42+20*(1-f),16);ctx.stroke()}
  ctx.restore()}
/* ---------------- accessoires ---------------- */
function cross(x,y,r,k=1){ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.lineCap='round';for(const [c,wd] of[[INK,18],[RED,11]]){ctx.strokeStyle=c;ctx.lineWidth=wd;ctx.beginPath();ctx.moveTo(-r,-r);ctx.lineTo(r,r);ctx.moveTo(r,-r);ctx.lineTo(-r,r);ctx.stroke()}ctx.restore()}
function check(x,y,r,k=1){ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.beginPath();ctx.arc(0,0,r,0,7);fs(GRN,true,4.5);ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#fff';ctx.lineWidth=r*.26;ctx.beginPath();ctx.moveTo(-r*.5,0);ctx.lineTo(-r*.12,r*.38);ctx.lineTo(r*.52,-r*.36);ctx.stroke();ctx.restore()}
function burst(x,y,r,k,c=YEL){ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.beginPath();for(let i=0;i<20;i++){const a=i*Math.PI/10,q=i%2?r*.55:r;ctx.lineTo(Math.cos(a)*q,Math.sin(a)*q*.75)}ctx.closePath();fs(c,true,4);ctx.restore()}
function cal(x,y,s,top,num,c=RED,k=1,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s*k,s*k);rr(-52,-60,104,120,10);fs('#fff',true,4.5);rr(-52,-60,104,30,10);fs(c,true,4.5);ctx.fillStyle='#fff';ctx.font='700 14px P';ctx.textAlign='center';ctx.fillText(top,0,-39);ctx.fillStyle=INK;ctx.font='700 '+(num.length>3?30:50)+'px P';ctx.fillText(num,0,26);for(const sx of[-28,28]){rr(sx-4,-70,8,18,3);fs('#8892a8',true,2.5)}ctx.restore()}
function confetti(u,n=34){for(let i=0;i<n;i++){const q=(u*.45+i/n)%1;ctx.fillStyle=[RED,YEL,BLU,GRN,ORG][i%5];ctx.save();ctx.translate((i*47)%340+10+Math.sin(u*3+i)*8,140+q*400);ctx.rotate(u*4+i);ctx.fillRect(-4,-2,8,4);ctx.restore()}}
function snowfall(u,n=24){ctx.fillStyle='#fff';for(let i=0;i<n;i++){const x=(i*67+Math.sin(u*2+i)*14+360)%360,y=((u*60+i*83)%520)+60;ctx.beginPath();ctx.arc(x,y,1.5+(i%3),0,7);ctx.fill()}}
function sunI(x,y,r,t){ctx.save();ctx.translate(x,y);ctx.rotate(t*.4);ctx.lineCap='round';for(const [c,wd] of[[INK,10],[YEL,5]]){ctx.strokeStyle=c;ctx.lineWidth=wd;for(let i=0;i<8;i++){const g=i*Math.PI/4;ctx.beginPath();ctx.moveTo(Math.cos(g)*r*1.28,Math.sin(g)*r*1.28);ctx.lineTo(Math.cos(g)*r*1.65,Math.sin(g)*r*1.65);ctx.stroke()}}ctx.beginPath();ctx.arc(0,0,r,0,7);fs(YEL,true,4);ctx.restore()}
function clockI(x,y,r,a,c='#fff'){ctx.save();ctx.translate(x,y);ctx.beginPath();ctx.arc(0,0,r,0,7);fs(c,true,3.5);ctx.strokeStyle=INK;ctx.lineCap='round';ctx.lineWidth=r*.12;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*r*.72,Math.sin(a)*r*.72);ctx.moveTo(0,0);ctx.lineTo(Math.cos(a*.37+1)*r*.45,Math.sin(a*.37+1)*r*.45);ctx.stroke();ctx.restore()}
function badge(t,t0,x,y,wd,txt,c,tc,fz=14,h=38){pop(t,t0,k=>{ctx.translate(x,y);ctx.scale(k,k);pill(0,0,wd,txt,c,tc,fz,h)})}
const TY=159;
const title=(txt,c,tc='#fff',fz=15,wd=262)=>pill(180,TY,wd,txt,c,tc,fz,36);
function star5(x,y,r,c=YEL,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;ctx.lineTo(Math.cos(a)*q,Math.sin(a)*q)}ctx.closePath();fs(c,true,2.5);ctx.restore()}
function medal(x,y,s,t,c='#ffcf3a'){ctx.save();ctx.translate(x,y);ctx.scale(s,s);for(const [sx,col] of[[-1,'#2a9a5a'],[1,'#ffd24a']]){ctx.beginPath();ctx.moveTo(sx*46,-84);ctx.lineTo(sx*18,-86);ctx.lineTo(sx*-4,-20);ctx.lineTo(sx*22,-16);ctx.closePath();fs(col,true,3.5)}ctx.beginPath();ctx.arc(0,8,40,0,7);fs(c,true,4.5);ctx.beginPath();ctx.arc(0,8,29,0,7);fs('#ffe27a',true,3);ctx.fillStyle=INK;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='700 34px P';ctx.fillText('1',0,10);ctx.restore();for(let i=0;i<6;i++){const a=t*.8+i*Math.PI/3;star5(x+Math.cos(a)*66*s,y+8*s+Math.sin(a)*56*s,5+2*Math.sin(t*5+i),'#fff3a0')}}
function speed(x,y,wd,n=4,a=.8,dir=-1){ctx.save();ctx.strokeStyle=`rgba(255,255,255,${a})`;ctx.lineCap='round';ctx.lineWidth=4;for(let i=0;i<n;i++){const yy=y+i*17,off=((T*300+i*47)%36);ctx.beginPath();ctx.moveTo(x+dir*off,yy);ctx.lineTo(x+dir*(off+wd*(.6+.4*((i*7)%3)/2)),yy);ctx.stroke()}ctx.restore()}
/* lame de patin sous chaque pied (repère du personnage) */
function blades(spread=0){for(const sx of[-1,1]){const x=sx*(8+spread);rr(x-9,59,19,10,4);fs('#2a2f45',true,2.5);ctx.lineCap='round';ctx.strokeStyle=INK;ctx.lineWidth=5.5;ctx.beginPath();ctx.moveTo(x-14,73);ctx.lineTo(x+15,73);ctx.stroke();ctx.strokeStyle='#e6edf8';ctx.lineWidth=2.5;ctx.stroke()}}
function helmetS(c,stripe){ctx.beginPath();ctx.moveTo(-27,-26);ctx.bezierCurveTo(-34,-64,34,-64,27,-26);ctx.quadraticCurveTo(0,-39,-27,-26);ctx.closePath();fs(c,true,3);ctx.strokeStyle=stripe;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-1,-54);ctx.quadraticCurveTo(0,-45,0,-35);ctx.stroke()}
/* Tobby patineur */
function tob(x,y,s,o={},fx={}){s=Math.min(s,1.65);y=Math.min(y,466-73*s);ctx.save();ctx.translate(x,y);ctx.rotate(fx.rot||0);
  mini(0,0,s,o);ctx.scale(s*(o.flip||1),s);if(fx.skates!==0)blades(o.spread||0);
  if(fx.band){ctx.save();ctx.translate(0,-33);ctx.rotate(-.18);rr(-25,-6,50,11,5);fs('#fff',true,2.5);ctx.restore();ctx.save();ctx.translate(15,-6);ctx.rotate(.6);rr(-8,-3.5,16,7,3);fs('#f2c49a',true,1.8);ctx.restore()}
  if(fx.sad){ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.lineCap='round';for(const sx of[-1,1]){ctx.beginPath();ctx.moveTo(sx*17,-30);ctx.lineTo(sx*5,-34);ctx.stroke()}}
  if(fx.helmet!==0)helmetS('#1f8a4c',YEL);
  if(fx.medal){ctx.strokeStyle='#ffd24a';ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(-12,5);ctx.lineTo(0,22);ctx.lineTo(12,5);ctx.stroke();ctx.beginPath();ctx.arc(0,26,8,0,7);fs('#ffcf3a',true,2.5)}
  ctx.restore()}
/* autre patineur */
function mate(x,y,s,c,o={},fx={}){if(s>=1&&!fx.rot){y=Math.min(y,466-73*s)}ctx.save();ctx.translate(x,y);ctx.rotate(fx.rot||0);mini(0,0,s,o);ctx.scale(s*(o.flip||1),s);blades(o.spread||0);rr(-18,4,36,36,10);fs(c,true,3);if(fx.pony){ctx.beginPath();ctx.ellipse(-30,-20,9,18,.5,0,7);fs('#8a4a2a',true,3)}helmetS(c,'#fff');ctx.restore()}
/* patineur tombé, qui glisse sur la glace avec des étoiles */
function fallen(x,y,s,c,rot,t,ph=0){ctx.save();ctx.fillStyle='rgba(30,80,130,.18)';ctx.beginPath();ctx.ellipse(x,y+22*s,62*s,13*s,0,0,7);ctx.fill();ctx.restore();mate(x,y,s,c,{ar:1,spread:12,open:true},{rot});const hx=x+Math.sin(rot)*20*s,hy=y-Math.cos(rot)*20*s;for(let i=0;i<3;i++){const a=t*5+i*2.1+ph;star5(hx+Math.cos(a)*30*s,hy-24*s+Math.sin(a)*9*s,6.5*s,YEL,a)}}
function snowpuff(x,y,k){if(k<=0||k>=1)return;ctx.save();ctx.globalAlpha=1-k;ctx.fillStyle='#fff';for(let i=0;i<10;i++){const a=i*.63;ctx.beginPath();ctx.arc(x+Math.cos(a)*(20+k*70),y-Math.abs(Math.sin(a))*(10+k*45),9*(1-k)+3,0,7);ctx.fill()}ctx.restore()}
/* patinoire : tribunes, barrière, glace */
function rink(u,a='#101a48',b='#31407a',jump=0){bg(a,b);for(const [x,d] of[[50,0],[310,2]]){ctx.fillStyle='rgba(255,255,230,.09)';ctx.beginPath();ctx.moveTo(x,40);ctx.lineTo(x-90+Math.sin(u+d)*25,420);ctx.lineTo(x+90+Math.sin(u+d)*25,420);ctx.closePath();ctx.fill()}
  const cols=['#e2584a','#ffd24a','#4aa8e8','#3ddc84','#c98ae8','#f2f2f2'];for(let r=0;r<7;r++){const y=214+r*21;ctx.fillStyle=r%2?'#1a2456':'#222e66';ctx.fillRect(0,y+4,W,19);for(let i=0;i<19;i++){const x=i*20+(r%2)*10,dy=jump?-Math.abs(Math.sin(u*8+i*1.7+r))*7:Math.sin(u*3+i+r)*1.2;ctx.fillStyle=cols[(i*5+r*3)%6];ctx.beginPath();ctx.arc(x,y+14+dy,6,0,7);ctx.fill();ctx.fillStyle='#f2c49a';ctx.beginPath();ctx.arc(x,y+6+dy,4.2,0,7);ctx.fill()}}
  ctx.fillStyle='rgba(10,14,40,.34)';ctx.fillRect(0,214,W,152);
  rr(-8,360,376,32,6);fs('#f4f8ff',true,4);ctx.fillStyle='#2a6ac0';ctx.fillRect(0,368,W,7);ctx.fillStyle=YEL;ctx.fillRect(0,379,W,4);
  const g=ctx.createLinearGradient(0,392,0,H);g.addColorStop(0,'#bfe6ff');g.addColorStop(1,'#eef9ff');ctx.fillStyle=g;ctx.fillRect(0,392,W,H-392);ctx.fillStyle=INK;ctx.fillRect(0,391,W,3);
  ctx.strokeStyle='rgba(60,130,200,.28)';ctx.lineWidth=3;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(180,690,250-i*52,235-i*40,0,Math.PI*1.1,Math.PI*1.9);ctx.stroke()}
  ctx.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<6;i++){const x=(i*83+20)%330;ctx.fillRect(x,405+(i*37)%140,38,3)}}
/* ligne d'arrivée à damier */
function finish(x){for(let r=0;r<12;r++)for(let c=0;c<2;c++){ctx.fillStyle=(r+c)%2?'#14161f':'#fff';const y=398+r*15;ctx.fillRect(x+c*13-r*2.2,y,13,15)}}
function ovalPlan(u,k){ctx.save();rr(44,214,272,206,18);fs('#fff',true,5);ctx.strokeStyle='#8cc8f0';ctx.lineWidth=26;ctx.beginPath();ctx.ellipse(180,318,98,60,0,0,7);ctx.stroke();ctx.strokeStyle=INK;ctx.lineWidth=3;for(const q of[13,-13]){ctx.beginPath();ctx.ellipse(180,318,98+q,60+q,0,0,7);ctx.stroke()}
  const P=a=>[180+Math.cos(a)*98,318+Math.sin(a)*60];[BLU,RED,'#8a4ac0',ORG].forEach((c,i)=>{const [px,py]=P(u*1.3+1.9+i*.3);ctx.beginPath();ctx.arc(px,py,10,0,7);fs(c,true,3)});const [gx,gy]=P(u*1.3+.2);ctx.beginPath();ctx.arc(gx,gy,13,0,7);fs(YEL,true,3.5);ctx.fillStyle=INK;ctx.font='700 13px P';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('S',gx,gy+1);ctx.fillText('LA PISTE',180,318);ctx.restore()}
function board(x,y,rows){ctx.save();rr(x-118,y-72,236,144,16);fs('#12183a',true,5);rows.forEach(([rank,name,c,hi],i)=>{const yy=y-60+i*43;rr(x-106,yy,212,36,9);fs(hi?c:'#222e66',true,3);ctx.fillStyle=hi?INK:'#fff';ctx.textBaseline='middle';ctx.textAlign='left';ctx.font='700 17px P';ctx.fillText(rank,x-92,yy+19);ctx.fillText(name,x-48,yy+19)});ctx.restore()}
function alps(yb=462){bg('#4a9ae8','#d5efff');cloud(66,235,.8);cloud(306,215,.6);
  for(const [x,h,wd,c] of[[40,200,150,'#6a7fa8'],[320,215,160,'#6a7fa8'],[185,255,185,'#5a6f98']]){ctx.beginPath();ctx.moveTo(x-wd,yb);ctx.lineTo(x,yb-h);ctx.lineTo(x+wd,yb);ctx.closePath();fs(c,true,4);ctx.beginPath();ctx.moveTo(x-wd*.3,yb-h*.7);ctx.lineTo(x,yb-h);ctx.lineTo(x+wd*.3,yb-h*.7);ctx.lineTo(x+wd*.14,yb-h*.74);ctx.lineTo(x,yb-h*.64);ctx.lineTo(x-wd*.15,yb-h*.75);ctx.closePath();fs('#fff',true,3)}
  ctx.fillStyle='#e8f4ff';ctx.fillRect(0,yb-4,W,H-yb+4);ctx.fillStyle=INK;ctx.fillRect(0,yb-6,W,3);ctx.fillStyle='#c5def2';for(let i=0;i<6;i++)ctx.fillRect((i*79)%300,yb+16+i*22,70,5)}
/* ================= SCÈNES ================= */
/* 0 : accroche */
function S0a(t,u){rink(u,'#101a48','#31407a',1);confetti(u,24);tob(172,350+Math.sin(u*6)*4,1.9,{ar:.95,open:true,spread:6},{medal:1});title('ET SI TU GAGNAIS…',RED,'#fff',16,250);badge(t,tJEUX-.1,180,214,262,'LES JEUX OLYMPIQUES ?',YEL,INK,16,44)}
function S0b(t,u){rink(u,'#2a1048','#6a2a60');const k=sm(cl((t-tPARCE)/Math.max(.3,tTOMB0-tPARCE)));[[BLU,62,438,-1.4],[RED,296,430,1.45],['#8a4ac0',84,330+90,1.5],[ORG,282,470,-1.55]].forEach(([c,x,y,r],i)=>{if(k<.55+i*.1)mate(x,y-30,1.05,c,{ar:.8,spread:8},{rot:r*k*.6});else fallen(x,y-8,1.05,c,r,u,i)});snowpuff(180,455,(t-tTOMB0+.1)/.7);tob(180,350,1.55,{ar:.2,open:true},{});title('PARCE QUE TOUS LES AUTRES…',BLU,'#fff',13,272);badge(t,tTOMB0-.1,180,216,200,'TOMBENT ?!',RED,'#fff',22,46)}
function S0c(t,u){rink(u,'#0c3a30','#1f7a58',1);rays(180,330,'#fff',18,u,.1);tob(176,348,2,{ar:.35+.5*Math.max(0,Math.sin(u*4)),spread:6},{});title('UN VRAI PATINEUR',GRN,'#fff',16,250);badge(t,tSTEV-.1,180,214,266,'STEVEN BRADBURY',YEL,INK,19,46)}
/* 1 : Australien, vitesse, accidents */
function S1a(t,u){bg('#3ab0f0','#c8f0ff');sunI(286,236,28,u);cloud(80,232,.8);ctx.fillStyle='#2a8ad0';ctx.fillRect(0,392,W,50);ctx.strokeStyle='#fff';ctx.lineWidth=3;for(let i=0;i<6;i++){ctx.beginPath();ctx.arc((i*71+u*26)%390-15,410+(i%2)*14,13,Math.PI,0);ctx.stroke()}ctx.fillStyle='#f6d98a';ctx.fillRect(0,440,W,200);ctx.fillStyle=INK;ctx.fillRect(0,438,W,3);
  ctx.save();ctx.translate(66,452);ctx.lineCap='round';for(const [c,wd] of[[INK,24],['#a86a3a',16]]){ctx.strokeStyle=c;ctx.lineWidth=wd;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-14,-70,10,-140);ctx.stroke()}for(const a of[-2.9,-2.2,-1.2,-.3,.4]){ctx.save();ctx.translate(10,-140);ctx.rotate(a+Math.sin(u*2+a)*.05);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(34,-22,70,4);ctx.quadraticCurveTo(34,6,0,0);fs('#2a9a4a',true,3);ctx.restore()}ctx.restore();
  tob(206,355,1.7,{ar:.45+.3*Math.sin(u*5),open:true,spread:6},{});title('IL VIENT D\'AUSTRALIE',ORG,'#fff',16,258);badge(t,tFAIT,110,214,176,'PAYS DU SOLEIL','#fff',INK,13,32)}
function S1b(t,u){rink(u);speed(150,352,90,5,.85);const x=205+Math.sin(u*4)*14;tob(x,372,1.65,{ar:.7,spread:18,open:false},{rot:.34});mate(330-((u*40)%60),330,.55,BLU,{ar:.5,spread:12},{rot:.3});title('COURSES DE VITESSE',BLU,'#fff',16,250);badge(t,tVIT-.1,180,214,170,'SUR GLACE !',YEL,INK,20,42)}
function S1c(t,u){bg('#2a3048','#5a6488');rink(u,'#141828','#2c3452');ctx.fillStyle='rgba(10,12,30,.35)';ctx.fillRect(0,0,W,H);tob(168,358,1.85,{ar:-.05,spread:4},{band:1,helmet:0,sad:1});ctx.save();ctx.translate(262,456);ctx.rotate(.14);ctx.lineCap='round';ctx.lineJoin='round';for(const [c,wd] of[[INK,12],['#c9d2e8',6]]){ctx.strokeStyle=c;ctx.lineWidth=wd;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-34);ctx.lineTo(-17,-62);ctx.lineTo(-17,-116);ctx.moveTo(0,-34);ctx.lineTo(17,-62);ctx.lineTo(17,-116);ctx.moveTo(-17,-80);ctx.lineTo(17,-80);ctx.stroke()}rr(-27,-128,54,16,8);fs('#8a5a3a',true,3.5);rr(-7,-4,14,10,4);fs('#2a2f45',true,2.5);ctx.restore();title('PENDANT DES ANNÉES…',BLU,'#fff',15,258);badge(t,tACC-.15,180,216,240,'DE GROS ACCIDENTS',RED,'#fff',17,42)}
/* 2 : Salt Lake City 2002, 28 ans, moins rapide */
function S2a(t,u){alps();snowfall(u,22);pop(t,B[2]+.05,k=>cal(110,330,1.15,'FÉVRIER','2002',RED,k,Math.sin(u*3)*.03));tob(250,400,1.25,{ar:.4,spread:5},{});title('LES JEUX D\'HIVER',BLU,'#fff',16,240);badge(t,tSALT-.1,180,214,252,'SALT LAKE CITY, USA',YEL,INK,15,40)}
function S2b(t,u){rink(u);rays(180,350,'#fff',18,u,.08);tob(170,356,1.95,{ar:.2,spread:6},{});title('IL A…',ORG,'#fff',18,160);badge(t,tVINGT-.1,180,218,170,'28 ANS',YEL,INK,28,54)}
function S2c(t,u){rink(u,'#201048','#4a2a70');const base=((t-tSAIT)*150);[[RED,0,330],['#8a4ac0',70,396],[ORG,150,442]].forEach(([c,d,y],i)=>{const x=((base+d+60)%460)-50;speed(x-25,y-4,60,3,.8);mate(x,y,.85,c,{ar:.7,spread:15},{rot:.34})});tob(78,405,1.35,{ar:.1,open:true,spread:5},{});title('IL LE SAIT…',BLU,'#fff',17,200);badge(t,tMOINS-.1,120,214,190,'MOINS RAPIDE',RED,'#fff',16,40);badge(t,tFAV-.1,268,260,128,'LES FAVORIS',YEL,INK,13,34)}
/* 3 : quart de finale, 3e, éliminé, rival disqualifié */
function S3a(t,u){rink(u);const hi=t>=tTROIS-.05;board(180,284,[['1er','RIVAL','#8892a8',0],['2e','RIVAL','#8892a8',0],['3e','STEVEN',hi?ORG:'#222e66',hi]]);tob(180,412,.74,{ar:.15,open:hi},{});title('QUART DE FINALE',BLU,'#fff',17,244);badge(t,B[3]+.3,180,198,230,'LES 2 PREMIERS PASSENT','#fff',INK,12,28)}
function S3b(t,u){rink(u,'#40101c','#7a2a34');const sh=Math.sin(u*40)*3*cl(1-u*1.6);tob(180+sh,360,1.85,{ar:-.05,open:false},{sad:1});title('3e PLACE…',BLU,'#fff',17,200);pop(t,tELIM-.1,k=>{ctx.translate(180,238);ctx.rotate(-.13);ctx.scale(k,k);rr(-120,-30,240,60,12);fs('#fff',true,4);ctx.strokeStyle=RED;ctx.lineWidth=5;rr(-112,-23,224,46,8);ctx.stroke();ctx.fillStyle=RED;ctx.font='700 33px P';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('ÉLIMINÉ !',0,2)})}
function S3c(t,u){rink(u);mate(246,372,1.45,BLU,{ar:.1,spread:5,open:true});pop(t,tDISQ-.15,k=>cross(246,368,52,k));ctx.save();ctx.translate(76,380);mate(0,0,1.15,'#2a2f45',{ar:.1});rr(24,-62,34,46,5);fs(YEL,true,3.5);ctx.restore();title('MAIS UN RIVAL…',ORG,'#fff',17,230);badge(t,tDISQ-.15,180,214,210,'DISQUALIFIÉ !',RED,'#fff',19,44)}
function S3d(t,u){rink(u,'#0c3a30','#1f7a58',1);rays(180,340,'#fff',18,u,.12);tob(155,360-Math.abs(Math.sin(u*7))*14,1.85,{ar:.95,open:true,spread:6},{});pop(t,tPASSE-.1,k=>check(276,300,34,k));title('ET STEVEN…',BLU,'#fff',17,210);badge(t,tPASSE-.1,180,214,180,'IL PASSE !',GRN,INK,22,46)}
/* 4 : le plan */
function S4a(t,u){rink(u);mate(100,372,1.5,'#c0503a',{ar:.55+.2*Math.sin(u*6),open:Math.floor(u*6)%2===0},{pony:1});tob(256,382,1.4,{ar:.1,spread:4,flip:-1},{});title('AVEC SON ENTRAÎNEUSE',BLU,'#fff',15,262);pop(t,tPLAN-.1,k=>{ctx.translate(182,232);ctx.scale(k,k);pill(0,0,150,'UN PLAN !',YEL,INK,19,44)})}
function S4b(t,u){rink(u,'#0b1438','#243a70');ovalPlan(u);title('LE PLAN :',ORG,'#fff',18,200);badge(t,tREST-.1,180,436,230,'RESTER DERRIÈRE',YEL,INK,17,40);badge(t,tLOINB-.05,180,196,250,'LOIN DES BOUSCULADES','#fff',INK,12,26)}
function S4c(t,u){rink(u,'#10285a','#3a6ab0');mate(300,334,.55,RED,{ar:.5,spread:12},{rot:.3});mate(262,346,.6,ORG,{ar:.5,spread:12},{rot:.3});mate(320,358,.6,BLU,{ar:.5,spread:12},{rot:.3});tob(118,378+Math.sin(u*3)*3,1.6,{ar:.25,spread:12},{rot:.14});pop(t,tATT-.15,k=>{ctx.translate(250,248);ctx.scale(k,k);clockI(0,0,34,u*4,YEL)});title('…ET ATTENDRE',GRN,'#fff',18,220);badge(t,tATT-.1,112,232,150,'PATIENCE…','#fff',INK,16,38)}
/* 5 : demi-finale */
function S5a(t,u){rink(u);[[RED,326,326,.6],['#8a4ac0',282,340,.66],[ORG,238,356,.72]].forEach(([c,x,y,s],i)=>{speed(x-20,y,26,2,.7);mate(x+Math.sin(u*4+i)*5,y,s,c,{ar:.6,spread:13},{rot:.32})});tob(92,402,1.35,{ar:.35,spread:15,open:true},{rot:.2});title('DEMI-FINALE',BLU,'#fff',18,220);badge(t,tDERN-.1,102,232,160,'IL EST DERNIER','#fff',RED,14,36)}
function S5b(t,u){rink(u,'#2a1048','#6a2a60');const v=t-tTOMB5+.15;if(v<0){[[RED,244,372],['#8a4ac0',290,402],[ORG,196,394]].forEach(([c,x,y],i)=>mate(x+Math.sin(u*9+i)*4,y,.9,c,{ar:.9,spread:13,open:true},{rot:.4+.15*Math.sin(u*11+i)}))}else{const k=cl(v/.4);fallen(244+k*30,390,.9,RED,1.45*k,u,0);fallen(286+k*8,438,.85,'#8a4ac0',-1.5*k,u,1);fallen(170+k*34,424,.9,ORG,1.7*k,u,2);snowpuff(238,440,v/.7)}tob(72,398,1.3,{ar:.5,open:true,spread:8},{});title('SOUDAIN…',ORG,'#fff',18,200);pop(t,tTOMB5-.05,k=>{ctx.translate(222,252);ctx.rotate(-.1);burst(0,0,78,k,YEL);ctx.scale(k,k);big('BOUM !',0,12,32,RED)})}
function S5c(t,u){rink(u,'#0c3a30','#1f7a58',1);finish(292);confetti(u,18);const k=sm(cl((t-tGAGNE+.15)/.9));fallen(52,432,.7,RED,-1.45,u,0);tob(lerp(96,196,k),362,1.7,{ar:.9,open:true,spread:10},{rot:.08});title('IL GAGNE !',GRN,'#fff',19,220);badge(t,tFILE-.1,180,214,220,'DIRECTION : FINALE',YEL,INK,16,40)}
/* 6 : la finale, cinq patineurs */
const FC=[RED,'#8a4ac0',ORG,BLU];
function S6a(t,u){rink(u,'#101a48','#31407a',1);ctx.fillStyle=RED;ctx.fillRect(0,470,W,5);[[40,RED],[108,'#8a4ac0'],[252,ORG],[316,BLU]].forEach(([x,c],i)=>mate(x,388+Math.sin(u*5+i)*2,.95,c,{ar:.35,spread:12}));tob(180,386,1.12,{ar:.35,spread:12},{});for(let i=0;i<5;i++){const x=[40,108,180,252,316][i];pop(t,tCINQ-.4+i*.09,k=>{ctx.translate(x,290);ctx.scale(k,k);ctx.beginPath();ctx.arc(0,0,17,0,7);fs(i===2?YEL:'#fff',true,3.5);ctx.fillStyle=INK;ctx.font='700 17px P';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(i+1),0,1)})}title('LA GRANDE FINALE',BLU,'#fff',17,250);badge(t,tCINQ-.1,180,216,180,'ILS SONT CINQ',YEL,INK,18,42)}
function S6b(t,u){rink(u);const k=cl((t-tQUAT+.2)/1.8);FC.forEach((c,i)=>{const x=lerp(40+i*38,170+i*42,sm(k)),y=372+(i%2)*38+i*6;speed(x-18,y-4,70,3,.85);mate(x,y,.95,c,{ar:.75,spread:15},{rot:.36})});title('LES QUATRE AUTRES…',ORG,'#fff',15,258);badge(t,tQUAT+.35,180,214,210,'ILS FONCENT !',RED,'#fff',19,44)}
function S6c(t,u){rink(u,'#0b1438','#243a70');[[RED,332,308],['#8a4ac0',308,318],[ORG,283,306],[BLU,258,322]].forEach(([c,x,y],i)=>mate(x,y,.36,c,{ar:.7,spread:15},{rot:.34}));tob(96,392,1.55,{ar:.25,open:true,spread:13},{rot:.2});const k=seg(t,tLOIN6-.2,tLOIN6+.5);ctx.save();ctx.setLineDash([9,7]);ctx.lineCap='round';ctx.strokeStyle=RED;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(142,352);ctx.quadraticCurveTo(190,318,142+100*k,352-26*k);ctx.stroke();ctx.restore();title('ET STEVEN ?',BLU,'#fff',18,210);badge(t,tLOIN6-.1,180,216,250,'TRÈS LOIN DERRIÈRE',YEL,INK,17,42)}
/* 7 : dernier virage */
function curve(){ctx.save();ctx.strokeStyle=RED;ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(90,640,260,215,0,Math.PI*1.35,Math.PI*1.98);ctx.stroke();for(let i=0;i<8;i++){const a=Math.PI*(1.38+i*.082);ctx.beginPath();ctx.arc(90+Math.cos(a)*222,640+Math.sin(a)*178,6,0,7);fs(ORG,true,2.5)}ctx.restore()}
function S7a(t,u){rink(u,'#301030','#702a50');curve();FC.forEach((c,i)=>{const x=150+i*45+Math.sin(u*7+i*2)*8,y=378+i*14+Math.sin(u*9+i)*5;mate(x,y,.82,c,{ar:.75,spread:14},{rot:.5})});tob(46,430,.9,{ar:.3,spread:12},{rot:.3});title('DERNIER VIRAGE !',RED,'#fff',18,250);pop(t,B[7]+.15,k=>big('!!!',286,232,40,YEL,.12,k))}
function S7b(t,u){rink(u,'#40101c','#8a2a40');curve();const sh=Math.sin(u*38)*5;[[RED,150,396,.7],['#8a4ac0',196,376,-.55],[ORG,236,402,.85],[BLU,278,384,-.7]].forEach(([c,x,y,r],i)=>mate(x+(i%2?sh:-sh),y,1,c,{ar:1,spread:14,open:true},{rot:r}));burst(214,322,30,cl(u/.2),'#fff');tob(52,424,.85,{ar:.5,open:true},{});title('ÇA SE BOUSCULE…',ORG,'#fff',17,244);pop(t,tBOUS+.1,k=>big('OH !',180,236,42,YEL,-.08,k))}
function S7c(t,u){rink(u,'#2a1048','#6a2a60',1);const v=t-tTOMB7+.2,k=cl(v/.45);fallen(150+k*14,388,.98,RED,1.5*k,u,0);fallen(262+k*22,394,.98,'#8a4ac0',-1.45*k,u,1);fallen(140+k*30,440,.92,ORG,-1.7*k,u,2);fallen(282+k*16,442,.9,BLU,1.65*k,u,3);snowpuff(215,452,v/.75);tob(56,372,1.05,{ar:.9,open:true,spread:6},{});title('ET LÀ…',BLU,'#fff',18,190);pop(t,tTOMB7-.05,q=>{ctx.translate(216,250);ctx.rotate(-.07);burst(0,0,104,q,YEL);ctx.scale(q,q);big('4 À TERRE !',0,11,26,RED)})}
/* 8 : il passe debout, premier or */
function S8a(t,u){rink(u,'#0c3a30','#1f7a58',1);finish(252);fallen(58,420,.72,RED,-1.45,u,0);fallen(40,452,.6,BLU,1.5,u,1);const k=sm(cl(u/(tBRAS-B[8]+.2)));speed(lerp(80,200,k)-30,350,50,3,.7);tob(lerp(100,226,k),362,1.6,{ar:.25,spread:11,open:true},{rot:.1});title('STEVEN PASSE…',BLU,'#fff',17,236);badge(t,tDEB-.1,120,218,150,'DEBOUT !',GRN,INK,21,44)}
function S8b(t,u){rink(u,'#3a2a08','#8a6a18',1);rays(180,340,'#fff',20,u,.16);finish(300);confetti(u,30);tob(172,356,2,{ar:1,open:true,spread:7},{});title('IL LÈVE LES BRAS',ORG,'#fff',16,250);badge(t,tCROIRE-.35,180,216,230,'SANS Y CROIRE !','#fff',INK,18,42)}
function S8c(t,u){bg('#0f5a3a','#2ab070');rays(180,320,'#fff',20,u,.16);confetti(u,40);pop(t,tPREM-.3,k=>medal(264,352,.82*k,u));tob(104,372,1.55,{ar:.95,open:true,spread:6},{medal:1});title('MÉDAILLE D\'OR !',YEL,INK,19,244);badge(t,tPREM-.1,180,206,262,'1er OR D\'HIVER','#fff',INK,19,40);badge(t,tAUS-.1,180,252,230,'POUR L\'AUSTRALIE !',YEL,INK,16,40)}
/* 9 : faire un Bradbury */
function S9a(t,u){bg('#ffb36a','#ffe6b0');rays(180,320,'#fff',18,u,.18);ctx.save();ctx.translate(180,298);ctx.rotate(Math.sin(u*2)*.015);rr(-140,-96,280,178,14);fs('#fffaf0',true,5);ctx.fillStyle=RED;ctx.fillRect(-124,-52,248,4);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=INK;ctx.font='700 11px P';ctx.fillText('EXPRESSION AUSTRALIENNE',0,-72);const k=seg(t,tBRAD-.25,tBRAD+.05);if(k>0){ctx.globalAlpha=k;ctx.font='700 25px P';ctx.fillText('FAIRE UN',0,-18);ctx.fillStyle=RED;ctx.font='700 33px P';ctx.fillText('BRADBURY',0,17);ctx.globalAlpha=1}else{ctx.font='700 40px P';ctx.fillStyle='#8892a8';ctx.fillText('. . .',0,-4)}ctx.fillStyle=INK;ctx.font='700 12px P';ctx.fillText('gagner quand personne',0,50);ctx.fillText('ne l\'attend',0,67);ctx.restore();tob(180,420,.7,{ar:.8,open:true},{medal:1});title('LÀ-BAS…',BLU,'#fff',18,190);badge(t,tVICT-.1,180,190,240,'VICTOIRE SURPRISE',YEL,INK,15,26)}
function S9b(t,u){rink(u,'#101a48','#31407a',1);tob(176,372,1.7,{ar:.35+.2*Math.sin(u*4),open:true,spread:6},{medal:1});for(let i=0;i<4;i++){const x=[50,98,276,318][i],y=[318,262,266,320][i];pop(t,tTOI+i*.1,k=>{ctx.translate(x,y+Math.sin(u*4+i)*6);ctx.scale(k,k);big('?',0,0,38,['#fff',YEL,'#9fe0ff'][i%3],Math.sin(i)*.2)})}big('ET TOI ?',180,174,40,YEL,-.04);badge(t,tOSE-.1,180,222,272,'TU AURAIS OSÉ ATTENDRE ?',RED,'#fff',15,42)}
/* ---------------- enchaînement : plusieurs plans par paragraphe ---------------- */
const PLAN=[[B[0],S0a],[tPARCE-.1,S0b],[tCEST-.1,S0c],
 [B[1],S1a],[tFAIT+.35,S1b],[tPEND-.1,S1c],
 [B[2],S2a],[tIL2-.1,S2b],[tSAIT-.25,S2c],
 [B[3],S3a],[tELIM-.15,S3b],[tMAIS-.1,S3c],[tPASSE-.55,S3d],
 [B[4],S4a],[tREST-.15,S4b],[tATT-.45,S4c],
 [B[5],S5a],[tSOUD-.1,S5b],[tGAGNE-.2,S5c],
 [B[6],S6a],[tQUAT-.15,S6b],[tSTV6-.1,S6c],
 [B[7],S7a],[tBOUS-.15,S7b],[tQ7-.1,S7c],
 [B[8],S8a],[tBRAS-.25,S8b],[tPREM-.4,S8c],
 [B[9],S9a],[tTOI-.1,S9b]];
CUTS=PLAN.map(p=>p[0]);
const planOf=t=>{let k=0;for(let i=0;i<PLAN.length;i++)if(t>=PLAN[i][0])k=i;return k};
window.PLANT=PLAN.map(p=>+p[0].toFixed(2));
window.frame=function(i){const t=i/30;ctx.setTransform(3,0,0,3,0,0);ctx.clearRect(0,0,W,H);const k=planOf(t);seed=i*13+1;const lc=PLAN[k][0];const kk=cl((t-lc)/.3),zs=1+.06*(1-kk)*(1-kk),sh=(1-kk)*5+(PLAN[k][1]===S7c?pk(t,tTOMB7-.1,.6)*9:0)+(PLAN[k][1]===S5b?pk(t,tTOMB5-.1,.6)*8:0);T=t;
  ctx.save();ctx.translate(W/2,H/2);ctx.scale(zs,zs);ctx.translate(-W/2+(rnd()-.5)*sh,-H/2+(rnd()-.5)*sh);PLAN[k][1](t,t-lc);ctx.restore();
  hudG(t);capS(t,520);if(window.SAFE){ctx.fillStyle='rgba(255,0,0,.3)';ctx.fillRect(0,0,W,75);ctx.fillRect(300,327,60,252);ctx.fillRect(0,579,W,61);ctx.fillRect(0,75,17,504);ctx.fillRect(343,75,17,252)}
  const f=Math.max(0,(t-(TOT-.4))/.4);if(f>0){ctx.fillStyle=`rgba(0,0,0,${cl(f)})`;ctx.fillRect(0,0,W,H)}return i};
document.fonts.load('700 38px P').then(()=>{window.READY=1});
</script></body></html>
