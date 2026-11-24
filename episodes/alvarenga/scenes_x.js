/* ---- instants-clés (mots de la vraie voix) ---- */
const w=(x,k,d)=>WT(x,k,B[k]+d);
const tDER=w('DÉRIVAIS',0,.6),tQUAT=w('QUATRE',0,1.4),tJOURS0=w('JOURS',0,2.6),tPECH=w('PÊCHEUR',0,4.6),tJOSE=w('JOSÉ',0,5.3),
 tMEX=w('MEXIQUE',1,1.6),tDEC=w('DÉCEMBRE',1,2.3),tMER=w('MER',1,4.6),tJOURN=w('JOURNÉE',1,6),
 tTEMP=w('TEMPÊTE',2,.4),tMOT=w('MOTEUR',2,2.2),tPANNE=w('PANNE',2,3.4),tCOUR=w('COURANT',2,4.6),tCOTE=w('CÔTE',2,6.4),
 tJOURS3=w('JOURS',3,.1),tSEM=w('SEMAINES',3,1.5),tMOIS=w('MOIS',3,3),tOCE=w("L'OCÉAN",3,5.5),tCOMPTE=w('COMPTE',3,7),
 tMANG=w('MANGER',4,.1),tATT=w('ATTRAPE',4,1),tMAINS=w('MAINS',4,2.5),tOIS=w('OISEAUX',4,4.2),tBOIRE=w('BOIRE',4,5.2),tEAU=w("L'EAU",4,6.3),
 tDERIVE=w('DÉRIVE',5,.2),tDIX=w('DIX',5,2),tKM=w('KILOMÈTRES',5,2.8),tPACI=w('PACIFIQUE',5,4.4),tNUITS=w('NUITS',5,6.4),
 tAP=w('APERÇOIT',6,3.7),tILE=w('ÎLE',6,5),tATOLL=w('ATOLL',6,6.7),
 tDEUX=w('DEUX',7,.1),tCHEV=w('CHEVEUX',7,2.1),tDEB=w('DÉBUT',7,4.4),tCROI=w('CROIENT',7,6),
 tSCI=w('SCIENTIFIQUES',8,.4),tVER=w('VÉRIFIÉ',8,1.8),tCOURA=w('COURANTS',8,3),tHIST=w('HISTOIRE',8,6),
 tTIEN=w('TIENDRAIS',9,.6);
const tCNT0=B[3]+.1,tCNT1=w('ATOLL',6,6.7)-0;
/* ---- HUD : jours à la dérive (sous la barre TikTok) ---- */
const dayN=t=>{if(t<tTEMP)return 0;return Math.round(438*cl((t-tTEMP)/(tAP-tTEMP)))};
function hudC(t){const n=Math.min(438,dayN(t)),done=t>=tAP+.5;ctx.save();ctx.textBaseline='middle';ctx.textAlign='left';
  rr(30,84,300,42,12);fs('rgba(12,16,40,.9)',true,3);ctx.strokeStyle=done?YEL:BLU;ctx.lineWidth=3;ctx.stroke();
  ctx.font='700 8px P';ctx.fillStyle='#cfe8ff';ctx.fillText('JOURS À LA DÉRIVE',40,95);
  const f=cl(n/438);rr(40,108,140,8,4);ctx.fillStyle='#2a3566';ctx.fill();if(f>0){rr(40,108,Math.max(8,140*f),8,4);ctx.fillStyle=done?YEL:BLU;ctx.fill()}
  ctx.font='700 24px P';ctx.textAlign='right';ctx.fillStyle=done?YEL:'#fff';ctx.fillText(n+' j',318,107);ctx.restore()}
/* ---- personnage et accessoires ---- */
function tob(x,y,s,o={},fx={}){mini(x,y,s,o);ctx.save();ctx.translate(x,y);ctx.scale(s*(o.flip||1),s);
  if(fx.cap){ctx.beginPath();ctx.roundRect(-22,-52,44,17,8);fs(fx.ccol||'#2a8a6a',true,3);ctx.fillStyle=YEL;ctx.fillRect(-22,-40,44,4)}
  if(fx.hat){ctx.beginPath();ctx.ellipse(0,-42,34,7,0,0,7);fs('#d9b46a',true,3);rr(-18,-66,36,26,9);fs('#e6c47a',true,3);ctx.fillStyle='#b23a3a';ctx.fillRect(-17,-50,34,6)}
  if(fx.beard){ctx.beginPath();ctx.moveTo(-23,-14);ctx.quadraticCurveTo(-26,16,0,22);ctx.quadraticCurveTo(26,16,23,-14);ctx.quadraticCurveTo(0,0,-23,-14);ctx.closePath();fs('#6a4a2a',true,2.5);
    ctx.strokeStyle='#6a4a2a';ctx.lineWidth=5;ctx.lineCap='round';for(const sx of[-1,1]){ctx.beginPath();ctx.moveTo(sx*22,-34);ctx.quadraticCurveTo(sx*34,-14,sx*26,6);ctx.stroke()}}
  if(fx.fish){ctx.save();ctx.translate(fx.fx??26,fx.fy??-6);ctx.rotate(.3+Math.sin(T*9)*.25);fish(0,0,.9);ctx.restore()}
  if(fx.sweat){ctx.fillStyle='#bfe6ff';ctx.beginPath();ctx.ellipse(28,-40,3,5,0,0,7);ctx.fill()}
  ctx.restore()}
function fish(x,y,s,c='#ff8a1e'){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.ellipse(0,0,20,10,0,0,7);fs(c,true,3);ctx.beginPath();ctx.moveTo(18,0);ctx.lineTo(32,-10);ctx.lineTo(32,10);ctx.closePath();fs(c,true,3);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-10,-2,3.5,0,7);ctx.fill();ctx.fillStyle=INK;ctx.beginPath();ctx.arc(-10,-2,1.6,0,7);ctx.fill();ctx.restore()}
function bird(x,y,s,fl){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.ellipse(0,0,15,8,0,0,7);fs('#fff',true,3);ctx.beginPath();ctx.arc(13,-4,6,0,7);fs('#fff',true,3);ctx.beginPath();ctx.moveTo(18,-5);ctx.lineTo(27,-3);ctx.lineTo(18,-1);ctx.closePath();fs('#ffb020',true,2);
  const a=Math.sin(fl)*.9;ctx.beginPath();ctx.moveTo(-4,-2);ctx.quadraticCurveTo(-8,-26*Math.cos(a)-4,-26,-14*Math.cos(a)-4);ctx.quadraticCurveTo(-12,-6,2,0);ctx.closePath();fs('#e8eef8',true,3);ctx.restore()}
function sea(y,u,c1='#2a74d6',c2='#0b3470',amp=4){ctx.beginPath();ctx.moveTo(0,H);for(let x=0;x<=W+10;x+=10)ctx.lineTo(x,y+Math.sin(x*.045+u*2)*amp);ctx.lineTo(W,H);ctx.closePath();const g=ctx.createLinearGradient(0,y,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=2;ctx.beginPath();for(let x=0;x<=W+10;x+=10){const yy=y+Math.sin(x*.045+u*2)*amp;x?ctx.lineTo(x,yy):ctx.moveTo(x,yy)}ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.22)';for(let i=0;i<9;i++){const x=((i*83+u*20*(i%2?1:-1))%380+380)%380-10,yy=y+22+(i*37)%(H-y-30);ctx.fillRect(x,yy,24,3)}}
/* petit bateau de pêche (x,y = ligne de flottaison) */
function boat(x,y,s,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(o.tilt||0);ctx.scale(s*(o.flip||1),s);
  ctx.beginPath();ctx.moveTo(-70,-24);ctx.lineTo(74,-24);ctx.quadraticCurveTo(62,10,30,12);ctx.lineTo(-44,12);ctx.quadraticCurveTo(-64,6,-70,-24);ctx.closePath();fs('#f4efe6',true,4);
  ctx.fillStyle=o.stripe||'#2a8a6a';ctx.fillRect(-66,-20,136,7);
  rr(-24,-52,38,28,4);fs('#c9d3e8',true,3.5);ctx.fillStyle='#8fb4d8';ctx.fillRect(-18,-46,26,12);
  if(!o.nomotor){rr(-84,-34,18,40,3);fs('#3a3f55',true,3.5);ctx.fillStyle='#ff3b3b';ctx.fillRect(-80,-30,10,6);}
  if(o.smoke){ctx.fillStyle='rgba(60,60,70,.65)';for(let i=0;i<4;i++){const q=(T*.8+i/4)%1;ctx.beginPath();ctx.arc(-76-q*20,-40-q*50,5+q*12,0,7);ctx.fill()}}
  ctx.restore()}
function skip(bx,by,bs,o={},fx={},bo={}){const sc=(o.sc||1.25)*bs;ctx.save();ctx.translate(bx,by);ctx.rotate(bo.tilt||0);tob((o.dx??38)*bs,-24*bs-44*sc,sc,o,fx);boat(0,0,bs,Object.assign({},bo,{tilt:0}));ctx.restore()}
function palm(x,y,s,sw=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=INK;ctx.lineWidth=11;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(10,-45,4,-90);ctx.stroke();ctx.strokeStyle='#8a5a3a';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(10,-45,4,-90);ctx.stroke();
  for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.55+Math.sin(T*2+i)*.05*(1+sw);ctx.save();ctx.translate(4,-90);ctx.rotate(a);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(26,-22,60,0);ctx.quadraticCurveTo(26,-8,0,0);ctx.closePath();fs('#3ba85a',true,3);ctx.restore()}ctx.restore()}
function island(x,y,s,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(-120,0);ctx.quadraticCurveTo(-70,-34,0,-30);ctx.quadraticCurveTo(70,-34,120,0);ctx.closePath();fs('#f2dca0',true,4);ctx.restore();
  if(o.palms!==0){palm(x-40*s,y-22*s,.55*s);palm(x+30*s,y-24*s,.7*s)}}
function sunS(x,y,r,u){cglow(x,y,r*3.4,'rgba(255,240,170,.8)');ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle='#fff2b0';ctx.fill();ctx.strokeStyle='rgba(255,230,120,.8)';ctx.lineWidth=3;for(let i=0;i<10;i++){const a=i*Math.PI/5+u*.4;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*(r+6),y+Math.sin(a)*(r+6));ctx.lineTo(x+Math.cos(a)*(r+16),y+Math.sin(a)*(r+16));ctx.stroke()}}
function cal(x,y,s,top,big_,c=RED,k=1){ctx.save();ctx.translate(x,y);ctx.scale(s*k,s*k);rr(-52,-60,104,120,10);fs('#fff',true,4.5);rr(-52,-60,104,30,10);fs(c,true,4.5);ctx.fillStyle='#fff';ctx.font='700 14px P';ctx.textAlign='center';ctx.fillText(top,0,-39);ctx.fillStyle=INK;ctx.font='700 '+(big_.length>3?30:50)+'px P';ctx.fillText(big_,0,26);for(const sx of[-28,28]){rr(sx-4,-70,8,18,3);fs('#8892a8',true,2.5)}ctx.restore()}
function confetti(u,n=26){for(let i=0;i<n;i++){const q=(u*.45+i/n)%1;ctx.fillStyle=[RED,YEL,BLU,GRN,ORG][i%5];ctx.save();ctx.translate((i*47)%340+10+Math.sin(u*3+i)*8,110+q*430);ctx.rotate(u*4+i);ctx.fillRect(-4,-2,8,4);ctx.restore()}}
function splash(x,y,k){if(k<=0)return;ctx.save();ctx.globalAlpha=Math.max(0,1.2-k);ctx.strokeStyle='#fff';ctx.lineWidth=4;for(let i=0;i<7;i++){const a=-Math.PI+i*Math.PI/6.5,r=18+50*k;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5);ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);ctx.stroke()}ctx.restore()}
function pier(y){ctx.fillStyle='#8a5a3a';ctx.fillRect(0,y,W,H-y);ctx.fillStyle='#6a4228';for(let x=0;x<W;x+=48)ctx.fillRect(x,y,3,H-y);ctx.fillStyle='#a8744a';ctx.fillRect(0,y,W,6)}
function day(){bg('#6ec3ff','#d6f0ff');cloud(70,200,.9);cloud(280,240,.8)}
function night(){bg('#050818','#16224a');stars(46,330,9)}
function bucket(x,y,s,fill){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(-22,-40);ctx.lineTo(22,-40);ctx.lineTo(16,0);ctx.lineTo(-16,0);ctx.closePath();fs('#c9d3e8',true,3.5);ctx.save();ctx.beginPath();ctx.moveTo(-22+4*(1-fill),-40+40*(1-fill));ctx.lineTo(22-4*(1-fill),-40+40*(1-fill));ctx.lineTo(16,0);ctx.lineTo(-16,0);ctx.closePath();ctx.fillStyle='#4aa8e8';ctx.fill();ctx.restore();ctx.restore()}
/* ================= SCÈNES ================= */
function S0a(t,u){day();sea(400,u);skip(150,410+Math.sin(u*2)*3,1.1,{ar:.3},{hat:1},{tilt:Math.sin(u*2)*.03});pill(180,150,262,'ET SI TU DÉRIVAIS ?',RED,'#fff',14,34)}
function S0b(t,u){bg('#4aa0e8','#bfe6ff');cloud(70,215,.8);sea(430,u,'#2a74d6','#0b3470',5);boat(180,440+Math.sin(u*2)*3,.8,{});const k=seg(t,tQUAT,tQUAT+.3);pill(180,150,262,'438 JOURS EN MER',BLU,'#fff',14,34);ctx.save();ctx.translate(180,270);ctx.scale(k,k);cal(0,0,1,'JOURS','438',RED,1);ctx.restore()}
function S0c(t,u){day();sea(420,u);pier(470);boat(220,424,.8,{});tob(100,470-68*1.6,1.6,{ar:.3},{hat:1});const k=seg(t,tJOSE,tJOSE+.3);pill(180,150,236,'UN VRAI PÊCHEUR',GRN,'#fff',15,34);ctx.save();ctx.translate(180,235);ctx.scale(k,k);pill(0,0,250,'JOSÉ ALVARENGA',YEL,INK,18,42);ctx.restore()}
function S1a(t,u){day();sea(390,u);pier(470);boat(230,394,.85,{});tob(90,470-68*1.5,1.5,{ar:.4,step:1},{hat:1});pill(180,150,236,'AU MEXIQUE',GRN,'#fff',16,34);pop(t,tMEX,k=>{ctx.translate(250,255);ctx.scale(k,k);pill(0,0,170,'🇲🇽 MEXIQUE',YEL,INK,16,38)})}
function S1b(t,u){bg('#ffb36a','#ffe6b0');sunS(90,250,26,u);sea(430,u,'#3a86e0','#0b3470');boat(220,436,.8,{});pill(180,150,236,'DÉCEMBRE 2012',BLU,'#fff',14,34);pop(t,tDEC,k=>cal(110,310,.9,'DÉC.','2012',RED,k))}
function S1c(t,u){day();sea(400,u);skip(150,408+Math.sin(u*2)*3,1,{ar:.3,open:true},{hat:1},{tilt:Math.sin(u*2)*.03});pill(180,150,262,'UNE SIMPLE JOURNÉE',ORG,'#fff',14,34);pop(t,tJOURN,k=>{ctx.translate(250,270);ctx.scale(k,k);pill(0,0,120,'1 JOUR',YEL,INK,17,38)})}
function S2a(t,u){const v=Math.max(0,t-tTEMP);bg('#141a40','#5a3f86');dcloud(70,200,1.1,'#2a2f5a');dcloud(280,230,1,'#2a2f5a');dcloud(180,270,1.2,'#3b4070');rain(u,.55);const fl=Math.floor(u*30)%34<3;if(fl){ctx.fillStyle='rgba(255,255,235,.35)';ctx.fillRect(0,0,W,H)}sea(430,u,'#16336e','#050c24',9);const tl=Math.sin(u*5)*.1;skip(150,445+Math.sin(u*5)*8,.95,{ar:.8,open:true},{hat:1,sweat:1},{tilt:tl});pill(180,150,236,'UNE TEMPÊTE !',RED,'#fff',17,34)}
function S2b(t,u){bg('#2a2f5a','#6a5aa0');dcloud(80,210,1,'#3b4070');dcloud(280,240,1,'#3b4070');rain(u,.4);sea(430,u,'#16336e','#050c24',7);skip(150,442+Math.sin(u*4)*5,1.05,{ar:.8,open:true},{hat:1,sweat:1},{smoke:1,tilt:Math.sin(u*4)*.06});pill(180,150,236,'MOTEUR EN PANNE',ORG,'#fff',14,34);pop(t,tPANNE,k=>{ctx.translate(105,300);ctx.scale(k,k);big('PFFT…',0,0,32,YEL,-.1,1)})}
function S2c(t,u){const k=cl((t-tCOUR)/(tCOTE+.8-tCOUR));bg('#6ea6e8','#d6ecff');cloud(70,215,.8);sea(430,u,'#2a74d6','#0b3470',6);ctx.fillStyle='#d8c58a';ctx.beginPath();ctx.moveTo(-10,430);ctx.lineTo(-10,400);ctx.quadraticCurveTo(40-70*k,380,70-110*k,430);ctx.closePath();ctx.fill();skip(lerp(120,250,k),438+Math.sin(u*2)*3,.8,{ar:.5},{hat:1});pill(180,150,262,'LE COURANT L\'EMPORTE',BLU,'#fff',13,34)}
function S3a(t,u){const ph=(u*1.4)%2,dn=ph<1?0:1;bg(dn?'#050818':'#6ec3ff',dn?'#16224a':'#d6f0ff');if(dn){stars(46,330,9);moon(290,215,16)}else{cloud(70,200,.9);sunS(290,225,20,u)}sea(430,u,dn?'#16336e':'#2a74d6',dn?'#050c24':'#0b3470');skip(150,438+Math.sin(u*2)*3,.9,{ar:.3},{hat:1});pill(180,150,236,'LES JOURS PASSENT',BLU,'#fff',14,34)}
function S3b(t,u){const ph=(u*1.8)%2,dn=ph<1?0:1;bg(dn?'#050818':'#ffb36a',dn?'#16224a':'#ffe6b0');if(dn){stars(46,330,13);moon(70,215,16)}else sunS(280,250,22,u);sea(430,u,dn?'#16336e':'#3a86e0',dn?'#050c24':'#0b3470');skip(150,438+Math.sin(u*2)*3,.9,{ar:.3},{hat:1,beard:1});pill(180,150,236,'DES SEMAINES…',ORG,'#fff',15,34)}
function S3c(t,u){bg('#4aa0e8','#bfe6ff');sea(410,u,'#2a74d6','#0b3470',4);skip(150,424+Math.sin(u*2)*2,.8,{ar:.2},{hat:1,beard:1});pill(180,150,262,'RIEN QUE L\'OCÉAN',BLU,'#fff',14,34);ctx.fillStyle='rgba(255,255,255,.9)';ctx.font='700 11px P';ctx.textAlign='center';ctx.fillText('— aucune terre en vue —',180,300)}
function S3d(t,u){bg('#1c2048','#4a3f86');stars(26,300,3);sea(440,u,'#16336e','#050c24');skip(150,448,.85,{ar:.3},{hat:1,beard:1});pill(180,150,262,'IL COMPTE LES JOURS',YEL,INK,14,34);for(let i=0;i<5;i++){const x=70+i*34;ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,250);ctx.lineTo(x,300);ctx.stroke()}ctx.beginPath();ctx.moveTo(62,290);ctx.lineTo(220,258);ctx.stroke()}
function S4a(t,u){day();sea(410,u);skip(150,420+Math.sin(u*2)*3,.95,{ar:.8,open:true},{hat:1,beard:1,fish:1});pill(180,150,236,'POUR MANGER',GRN,'#fff',17,34);pop(t,tATT,k=>{ctx.translate(255,270);ctx.scale(k,k);fish(0,0,1.4)})}
function S4b(t,u){day();sea(420,u);skip(120,428+Math.sin(u*2)*3,.95,{ar:.9,open:true},{hat:1,beard:1});pill(180,150,262,'MÊME DES OISEAUX',ORG,'#fff',14,34);const q=cl((t-tMAINS)/1.6);bird(lerp(330,170,q)+Math.sin(u*3)*10,lerp(240,330,q)+Math.sin(u*6)*6,1.2,u*14);pop(t,tOIS,k=>{ctx.translate(255,300);ctx.scale(k,k);big('HOP !',0,0,30,YEL,.1,1)})}
function S4c(t,u){bg('#2a3a6a','#7a8ab0');dcloud(80,200,1,'#3b4070');dcloud(280,230,1,'#3b4070');rain(u,.55);sea(440,u,'#16336e','#050c24',5);const f=cl((t-tEAU)/2.5);bucket(270,330,1.6,f);skip(130,446,.9,{ar:.5,open:true},{hat:1,beard:1});pill(180,150,236,'L\'EAU DE PLUIE',BLU,'#fff',15,34)}
function S5a(t,u){bg('#0b3470','#2a74d6');ctx.fillStyle='#d8c58a';ctx.beginPath();ctx.ellipse(40,420,50,70,0,0,7);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();for(const [x,y] of[[310,280],[330,300],[290,310],[318,330]]){ctx.beginPath();ctx.arc(x,y,6,0,7);fs('#d8c58a',true,2.5)}
  const k=seg(t,tDERIVE,tPACI+1);ctx.setLineDash([8,8]);ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(60,420);ctx.bezierCurveTo(120,500,200,300,300,300);ctx.stroke();ctx.setLineDash([]);
  const pt=q=>{const a=(1-q);return[a*a*a*60+3*a*a*q*120+3*a*q*q*200+q*q*q*300,a*a*a*420+3*a*a*q*500+3*a*q*q*300+q*q*q*300]};const [bx,by]=pt(k);boat(bx,by+6,.28,{});
  ctx.fillStyle='#fff';ctx.font='700 11px P';ctx.textAlign='center';ctx.fillText('MEXIQUE',40,500);ctx.fillText('ÎLES MARSHALL',290,360);pill(180,150,236,'LE GRAND PACIFIQUE',BLU,'#fff',14,34);pop(t,tDIX,q=>{ctx.translate(180,240);ctx.scale(q,q);pill(0,0,250,'10 000 KILOMÈTRES',YEL,INK,17,40)})}
function S5b(t,u){bg('#050818','#16224a');stars(60,400,5);moon(280,230,18);sea(450,u,'#16336e','#050c24');skip(150,456+Math.sin(u*2)*2,.8,{ar:.2},{hat:1,beard:1});pill(180,150,262,'DES CENTAINES DE NUITS',BLU,'#fff',12,34)}
function S6a(t,u){bg('#ffb36a','#ffe6b0');sunS(80,250,24,u);sea(420,u,'#3a86e0','#0b3470');const k=cl((t-tAP)/(tATOLL+1-tAP));island(270,420,.55+.35*k);skip(lerp(90,140,k),428+Math.sin(u*2)*3,.85,{ar:1,open:true},{hat:1,beard:1});pill(180,150,236,'UNE ÎLE !',GRN,'#fff',18,34)}
function S6b(t,u){bg('#8fd3ff','#eefaff');cloud(70,210,.8);cloud(290,235,.7);sea(430,u,'#3ac0d8','#0b6a90');island(250,436,1.2);boat(120,442+Math.sin(u*2)*2,.7,{});pill(180,150,262,'ATOLL DES ÎLES MARSHALL',BLU,'#fff',12,34);pop(t,tATOLL,k=>{ctx.translate(180,255);ctx.scale(k,k);pill(0,0,170,'438 JOURS !',YEL,INK,20,42)})}
function S7a(t,u){bg('#8fd3ff','#eefaff');cloud(70,200,.8);ctx.fillStyle='#f2dca0';ctx.fillRect(0,450,W,H-450);ctx.fillStyle='#d9c080';ctx.fillRect(0,450,W,5);palm(300,452,.9);tob(120,452-68*1.6,1.6,{ar:.6,open:true},{hat:1,beard:1});tob(230,452-68*1.3,1.3,{ar:.4,flip:-1},{cap:1,ccol:'#e0733a'});pill(180,150,262,'DEUX HABITANTS',GRN,'#fff',15,34);pop(t,tCHEV,k=>{ctx.translate(180,218);ctx.scale(k,k);pill(0,0,262,'CHEVEUX ET BARBE LONGS',YEL,INK,13,36)})}
function S7b(t,u){bg('#7a3af0','#2a0f6a');rays(180,300,'#fff',20,u,.08);tob(170,390,1.5,{ar:.3,open:true},{hat:1,beard:1});const k=seg(t,tCROI,tCROI+.3);big('???',270,290,50,YEL,.1,1);pill(180,150,262,'BEAUCOUP N\'Y CROIENT PAS',RED,'#fff',12,34);ctx.save();ctx.translate(90,300);ctx.scale(k,k);big('MENTEUR ?',0,0,22,'#fff',-.1,1);ctx.restore()}
function S8a(t,u){bg('#e9f6ff','#cfe6ff');ctx.fillStyle='#fff';rr(40,300,280,170,14);fs('#f6f9ff',true,4);ctx.strokeStyle=BLU;ctx.lineWidth=4;ctx.lineCap='round';for(let i=0;i<4;i++){ctx.beginPath();for(let x=60;x<=300;x+=10){const y=335+i*32+Math.sin(x*.05+u*3+i)*8;x==60?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke()}
  tob(110,234,1.0,{ar:.5},{cap:1,ccol:'#fff'});pill(180,150,262,'DES SCIENTIFIQUES VÉRIFIENT',BLU,'#fff',12,34);pop(t,tCOURA,k=>{ctx.translate(250,230);ctx.scale(k,k);pill(0,0,150,'COURANTS + VENTS',YEL,INK,11,34)})}
function S8b(t,u){bg('#7a3af0','#2a0f6a');rays(180,300,'#fff',20,u,.12);confetti(u);tob(170,345,1.5,{ar:.9,open:true},{hat:1,beard:1});big('✓',270,300,64,GRN,0,seg(t,tHIST-1.4,tHIST-1.1));pill(180,150,262,'TOUT COLLE À SON HISTOIRE',GRN,'#fff',12,34)}
function S9(t,u){bg('#7a3af0','#2a0f6a');rays(180,300,'#fff',20,u,.1);dots('#fff',.08,0,H,26,4);tob(170,385,1.5,{ar:.3+.2*Math.sin(u*4),open:true},{hat:1});big('ET TOI ?',180,230,48,YEL,-.04);pop(t,tTIEN,k=>{ctx.translate(180,283);ctx.scale(k,k);pill(0,0,262,'TU TIENDRAIS COMBIEN ?',RED,'#fff',16,44)})}
/* ---- enchaînement : plusieurs plans par paragraphe ---- */
const PLAN=[[B[0],S0a],[tQUAT-.15,S0b],[tPECH-.1,S0c],[B[1],S1a],[tDEC-.2,S1b],[tMER-.25,S1c],[B[2],S2a],[tMOT-.2,S2b],[tCOUR-.2,S2c],[B[3],S3a],[tSEM-.2,S3b],[tOCE-.45,S3c],[tCOMPTE-.2,S3d],[B[4],S4a],[tOIS-.8,S4b],[tBOIRE-.2,S4c],[B[5],S5a],[tNUITS-.2,S5b],[B[6],S6a],[tATOLL-.4,S6b],[B[7],S7a],[tDEB-.2,S7b],[B[8],S8a],[tHIST-1.5,S8b],[B[9],S9]];
CUTS=PLAN.map(p=>p[0]);
const planOf=t=>{let k=0;for(let i=0;i<PLAN.length;i++)if(t>=PLAN[i][0])k=i;return k};
window.frame=function(i){const t=i/30;ctx.setTransform(3,0,0,3,0,0);ctx.clearRect(0,0,W,H);const k=planOf(t);seed=i*13+1;const lc=PLAN[k][0];const kk=cl((t-lc)/.3),zs=1+.06*(1-kk)*(1-kk),sh=(1-kk)*5;T=t;
  ctx.save();ctx.translate(W/2,H/2);ctx.scale(zs,zs);ctx.translate(-W/2+(rnd()-.5)*sh,-H/2+(rnd()-.5)*sh);PLAN[k][1](t,t-lc);ctx.restore();
  hudC(t);capS(t,520);if(window.SAFE){ctx.fillStyle='rgba(255,0,0,.3)';ctx.fillRect(0,0,W,75);ctx.fillRect(300,327,60,252);ctx.fillRect(0,579,W,61);ctx.fillRect(0,75,17,504);ctx.fillRect(343,75,17,252)}
  const f=Math.max(1-t/.2,(t-(TOT-.4))/.4);if(f>0){ctx.fillStyle=`rgba(0,0,0,${cl(f)})`;ctx.fillRect(0,0,W,H)}return i};
document.fonts.load('700 38px P').then(()=>{window.READY=1});
</script></body></html>
