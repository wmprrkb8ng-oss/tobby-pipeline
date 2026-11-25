/* ---- instants-clés (mots de la vraie voix) ---- */
const w=(x,k,d)=>WT(x,k,B[k]+d);
const tTRAV=w('TRAVERSAIS',0,.5),tNIAG=w('NIAGARA',0,1.6),tCORDE0=w('CORDE',0,2.9),tFUN=w('FUNAMBULE',0,4.8),tBLON0=w('BLONDIN',0,6.4),
 tMILLE=w('MILLE',1,.6),tCORDE1=w('CORDE',1,2.1),tGOUF=w('GOUFFRE',1,4.3),tTROIS=w('TROIS',1,5.2),tMETR1=w('MÈTRES',1,6.2),
 tGRONDE=w('GRONDE',2,1.2),tQUAR=w('QUARANTE',2,2.4),tMILL=w('MILLIERS',2,3.7),tSOUF=w('SOUFFLE',2,5.6),
 tBLON3=w('BLONDIN',3,.1),tAVANCE=w('AVANCE',3,.6),tPERCHE=w('PERCHE',3,2.6),tEQUI=w("L'ÉQUILIBRE",3,3.8),
 tARRIVE=w('ARRIVE',4,.5),tRIVE=w('RIVE',4,1.9),tFOULE4=w('FOULE',4,3.2),tDEBUT=w('DÉBUT',4,5.2),
 tCOMP=w('COMPLIQUE',5,.4),tBROU=w('BROUETTE',5,2.8),tRECUL=w('RECULONS',5,4.8),tSAC=w('SAC',5,6.6),
 tARRET=w("S'ARRÊTE",6,1),tMILIEU=w('MILIEU',6,2.2),tRECH=w('RÉCHAUD',6,4.4),tOMEL=w('OMELETTE',6,6.1),tMANGE=w('TRANQUILLEMENT',6,8),tVIDE=w('VIDE',6,9.6),
 tPIRE=w('PIRE',7,.1),tHOMME=w('HOMME',7,2.2),tDOS=w('DOS',7,3.4),tTRAVS=w('TRAVERSÉE',7,4.5),
 tFOLLE=w('FOLLE',8,.9),tLEG=w('LÉGENDE',8,3.4),tMONDE=w('MONDE',8,4.7),
 tOSER=w('OSERAIS',9,.8),tPAS=w('PAS',9,2.2);
/* ---- personnage et accessoires ---- */
function tob(x,y,s,o={},fx={}){mini(x,y,s,o);ctx.save();ctx.translate(x,y);ctx.scale(s*(o.flip||1),s);
  if(fx.top){ctx.beginPath();ctx.ellipse(0,-42,31,6,0,0,7);fs('#1c1c28',true,3);rr(-15,-72,30,32,5);fs('#262636',true,3);ctx.fillStyle='#b23a3a';ctx.fillRect(-14.5,-50,29,6)}
  if(fx.cap){ctx.beginPath();ctx.roundRect(-22,-52,44,17,8);fs(fx.ccol||'#2a8a6a',true,3);ctx.fillStyle=YEL;ctx.fillRect(-22,-40,44,4)}
  if(fx.sack){rr(-27,-70,54,76,20);fs('#b58a55',true,3.5);ctx.strokeStyle='#7a5a30';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-14,-52);ctx.lineTo(-6,-20);ctx.moveTo(10,-56);ctx.lineTo(16,-24);ctx.stroke();ctx.fillStyle='#7a5a30';ctx.fillRect(-27,-4,54,5);ctx.beginPath();ctx.moveTo(-8,-70);ctx.lineTo(0,-82);ctx.lineTo(8,-70);ctx.closePath();fs('#b58a55',true,3)}
  if(fx.sweat){ctx.fillStyle='#bfe6ff';ctx.beginPath();ctx.ellipse(28,-40,3,5,0,0,7);ctx.fill()}
  ctx.restore()}
function pole(x,y,s,sw=0){ctx.save();ctx.translate(x,y);ctx.rotate(sw);for(const [c,wd] of[[INK,8],['#8a5a3a',4.5]]){ctx.strokeStyle=c;ctx.lineWidth=wd;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-118*s,6*s);ctx.lineTo(118*s,6*s);ctx.stroke()}ctx.fillStyle='#ff3b3b';ctx.fillRect(-118*s,2*s,5,9*s);ctx.fillRect(114*s,2*s,5,9*s);ctx.restore()}
const ropeAt=(x,y0,sag,x0=50,x1=310)=>y0+sag*Math.sin(Math.PI*cl((x-x0)/(x1-x0)));
function ropeLine(y0,sag,x0,x1,wd=5){ctx.save();ctx.lineCap='round';for(const [c,k] of[[INK,wd+4],['#d9b46a',wd]]){ctx.strokeStyle=c;ctx.lineWidth=k;ctx.beginPath();for(let x=x0;x<=x1;x+=6){const y=ropeAt(x,y0,sag,x0,x1);x==x0?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke()}ctx.restore()}
/* funambule sur la corde : x centre, ry = y de la corde sous ses pieds */
function walker(x,ry,s,o={},fx={},pl=1){const sw=Math.sin(T*3)*.05;tob(x,ry-68*s,s,Object.assign({step:1},o),Object.assign({top:1},fx));if(pl)pole(x,ry-68*s+22*s,s,sw)}
/* décor de gorge */
function cliffs(y0,u){for(const sd of[-1,1]){ctx.save();ctx.translate(sd<0?0:W,0);ctx.scale(sd,1);ctx.beginPath();ctx.moveTo(-5,y0);ctx.lineTo(62,y0);ctx.lineTo(74,y0+90);ctx.lineTo(56,y0+190);ctx.lineTo(70,H);ctx.lineTo(-5,H);ctx.closePath();fs('#8a7a68',true,4);ctx.fillStyle='#6a5c4c';ctx.fillRect(-5,y0+60,50,10);ctx.fillRect(-5,y0+150,44,10);ctx.beginPath();ctx.rect(-5,y0-8,70,12);fs('#4fa05a',true,3);ctx.restore()}}
function falls(u,x0=110,x1=250,y0=330,a=1){ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#6a7a88';ctx.fillRect(x0-10,y0,x1-x0+20,H-y0);const g=ctx.createLinearGradient(0,y0,0,H);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#bfe6ff');ctx.fillStyle=g;ctx.fillRect(x0,y0,x1-x0,H-y0);
  ctx.strokeStyle='rgba(120,170,220,.55)';ctx.lineWidth=3;for(let i=0;i<10;i++){const x=x0+8+i*((x1-x0-16)/9),o=((u*260+i*61)%160);ctx.beginPath();ctx.moveTo(x,y0+o);ctx.lineTo(x,y0+o+46);ctx.stroke()}
  ctx.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<9;i++){const x=x0-20+i*((x1-x0+40)/8),q=(u*.7+i*.13)%1;ctx.beginPath();ctx.arc(x,H-30-q*40,24+q*14,0,7);ctx.fill()}ctx.restore()}
function sky1(){bg('#7cc8ff','#e4f5ff');cloud(70,190,.9);cloud(285,225,.8)}
function gorge(u,ropeY=330,sag=8,fa=1){sky1();falls(u,110,250,ropeY+30,fa);cliffs(ropeY,u);ropeLine(ropeY,sag,52,308)}
function crowdFig(x,y,s,i,u,o={}){const hop=Math.abs(Math.sin(u*7+i))*4*(o.hop??1);tob(x,y-68*s-hop,s,{ar:.7+.3*Math.sin(u*6+i),open:o.open??true,flip:i%2?1:-1},i%3==0?{cap:1,ccol:['#e0733a','#2a8a6a','#7a3af0','#d94a6a'][i%4]}:{})}
function crowd(y,x0,x1,n,s,u,o={}){for(let i=0;i<n;i++){const x=x0+(x1-x0)*(n==1?.5:i/(n-1));crowdFig(x,y+(i%2)*10,s*(i%2?.9:1),i,u,o)}}
function confetti(u,n=26){for(let i=0;i<n;i++){const q=(u*.45+i/n)%1;ctx.fillStyle=[RED,YEL,BLU,GRN,ORG][i%5];ctx.save();ctx.translate((i*47)%340+10+Math.sin(u*3+i)*8,110+q*430);ctx.rotate(u*4+i);ctx.fillRect(-4,-2,8,4);ctx.restore()}}
function cal(x,y,s,top,big_,c=RED,k=1){ctx.save();ctx.translate(x,y);ctx.scale(s*k,s*k);rr(-52,-60,104,120,10);fs('#fff',true,4.5);rr(-52,-60,104,30,10);fs(c,true,4.5);ctx.fillStyle='#fff';ctx.font='700 14px P';ctx.textAlign='center';ctx.fillText(top,0,-39);ctx.fillStyle=INK;ctx.font='700 '+(big_.length>3?30:50)+'px P';ctx.fillText(big_,0,26);for(const sx of[-28,28]){rr(sx-4,-70,8,18,3);fs('#8892a8',true,2.5)}ctx.restore()}
function barrow(x,ry,s){ctx.save();ctx.translate(x,ry);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(-34,-44);ctx.lineTo(34,-44);ctx.lineTo(22,-18);ctx.lineTo(-22,-18);ctx.closePath();fs('#e0733a',true,4);for(const [c,wd] of[[INK,8],['#8a5a3a',4]]){ctx.strokeStyle=c;ctx.lineWidth=wd;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-34,-44);ctx.lineTo(-62,-56);ctx.stroke()}ctx.beginPath();ctx.arc(20,-12,12,0,7);fs('#3a3f55',true,3.5);ctx.fillStyle='#cfd3e6';ctx.beginPath();ctx.arc(20,-12,4,0,7);ctx.fill();ctx.restore()}
function stove(x,ry,s,u,fire=1){ctx.save();ctx.translate(x,ry);ctx.scale(s,s);rr(-26,-30,52,28,5);fs('#4a4f66',true,3.5);ctx.fillStyle='#ff3b3b';ctx.fillRect(-18,-24,8,5);if(fire)for(let i=-1;i<=1;i++)flame(i*12,-32,.42,u,i);ctx.beginPath();ctx.ellipse(0,-44,28,6,0,0,7);fs('#8892a8',true,3);ctx.restore()}
function omelet(x,y,s,u,steam=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.ellipse(0,0,34,10,0,0,7);fs('#3a3f55',true,3.5);ctx.beginPath();ctx.ellipse(0,-2,26,7,0,0,7);fs('#ffd24a',true,2.5);ctx.beginPath();ctx.moveTo(34,0);ctx.lineTo(62,-4);ctx.lineTo(62,2);ctx.closePath();fs('#3a3f55',true,3);
  if(steam){ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=3;ctx.lineCap='round';for(let i=0;i<3;i++){const q=(u*.9+i/3)%1;ctx.globalAlpha=1-q;ctx.beginPath();ctx.moveTo(-14+i*14,-8-q*8);ctx.quadraticCurveTo(-8+i*14+Math.sin(u*6+i)*5,-24-q*26,-14+i*14,-42-q*30);ctx.stroke()}}ctx.restore()}
function globe(x,y,r,u){ctx.beginPath();ctx.arc(x,y,r,0,7);fs('#3a86e0',true,4);ctx.save();ctx.beginPath();ctx.arc(x,y,r-2,0,7);ctx.clip();ctx.fillStyle='#4fa05a';for(const [dx,dy,rw,rh] of[[-.35,-.2,.4,.28],[.25,.15,.35,.3],[.1,-.55,.25,.14],[-.2,.5,.3,.14]]){const sh=((u*.12)%2)*r;ctx.beginPath();ctx.ellipse(x+dx*r+(((sh+r*2)%(r*4))-r*2)*.0,y+dy*r,rw*r,rh*r,0,0,7);ctx.fill()}ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=2;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.ellipse(x+Math.sin(u+i)*r*.1,y,r*(.3+.35*Math.abs(i)),r,0,0,7);ctx.stroke()}ctx.restore()}
/* ================= SCÈNES ================= */
function S0a(t,u){gorge(u,330,8);walker(180,ropeAt(180,330,8),1.05,{ar:.2});pill(180,150,262,'ET SI TU TRAVERSAIS ?',RED,'#fff',14,34)}
function S0b(t,u){sky1();falls(u,80,280,200,1);cliffs(380,u);ropeLine(380,10,40,320);walker(180,ropeAt(180,380,10,40,320),1.2,{ar:.2});pill(180,150,262,'LES CHUTES DU NIAGARA',BLU,'#fff',13,34)}
function S0c(t,u){gorge(u,380,8);walker(110,ropeAt(110,380,8),1,{ar:.3});pill(180,150,262,'SUR UNE SIMPLE CORDE',ORG,'#fff',13,34);pop(t,tFUN,k=>{ctx.translate(180,235);ctx.scale(k,k);pill(0,0,250,'UN FUNAMBULE FRANÇAIS',GRN,'#fff',13,38)})}
function S0d(t,u){bg('#7a3af0','#2a0f6a');rays(180,300,'#fff',20,u,.1);walker(180,430,1.5,{ar:.5,open:true});pill(180,150,236,'CHARLES BLONDIN',YEL,INK,18,42)}
function S1a(t,u){bg('#ffb36a','#ffe6b0');cloud(70,215,.8);pill(180,150,236,'AU XIXe SIÈCLE',BLU,'#fff',14,34);pop(t,tMILLE,k=>cal(180,300,1.5,'ANNÉE','1859',RED,k))}
function S1b(t,u){gorge(u,360,12);walker(120,ropeAt(120,360,12),.9,{ar:.3});pill(180,150,262,'UNE CORDE TENDUE',ORG,'#fff',14,34);pop(t,tGOUF,k=>{ctx.translate(180,288);ctx.scale(k,k);ctx.font='700 11px P';pill(0,0,150,'AU-DESSUS DU GOUFFRE',RED,'#fff',10,30)})}
function S1c(t,u){gorge(u,330,8);const k=seg(t,tTROIS-.1,tMETR1+.2);ctx.save();ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.lineCap='round';const a=62,b=62+(298-62)*k;ctx.beginPath();ctx.moveTo(a,295);ctx.lineTo(b,295);ctx.stroke();for(const x of[a,b]){ctx.beginPath();ctx.moveTo(x,284);ctx.lineTo(x,306);ctx.stroke()}ctx.restore();pill(180,150,262,'PLUS DE 300 MÈTRES',YEL,INK,15,38);pop(t,tMETR1,k=>{ctx.translate(180,255);ctx.scale(k,k);big('300 m +',0,0,34,YEL,-.04,1)})}
function S2a(t,u){bg('#5a7a9a','#cfe6f4');falls(u,30,330,0,1);ctx.fillStyle='rgba(20,30,50,.0)';pill(180,150,262,'EN DESSOUS, L\'EAU GRONDE',BLU,'#fff',12,34);const rx=ropeAt(180,290,6,-20,380);ropeLine(290,6,-20,380);walker(180,rx,.8,{ar:.3});const v=(u*60)%1;ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=3;ctx.setLineDash([6,6]);ctx.beginPath();ctx.moveTo(180,rx+4);ctx.lineTo(180,450);ctx.stroke();ctx.setLineDash([]);pop(t,tQUAR,q=>{ctx.translate(262,370);ctx.scale(q,q);big('40 m +',0,0,34,YEL,.05,1)})}
function S2b(t,u){bg('#a9d8ff','#eaf6ff');cliffs(380,u);ground(430,'#4fa05a','#3b8a48');crowd(430,24,336,6,.7,u);crowd(458,50,310,5,.6,u,{});pill(180,150,262,'DES MILLIERS DE CURIEUX',GRN,'#fff',12,34);pop(t,tMILL,k=>{ctx.translate(180,230);ctx.scale(k,k);pill(0,0,150,'× 1000',YEL,INK,17,38)})}
function S2c(t,u){bg('#a9d8ff','#eaf6ff');ground(430,'#4fa05a','#3b8a48');crowd(440,40,320,4,1.0,u,{hop:.2,open:false});pill(180,150,262,'ILS RETIENNENT LEUR SOUFFLE',RED,'#fff',11,34);pop(t,tSOUF,k=>{ctx.translate(180,255);ctx.scale(k,k);big('OH !',0,0,44,'#fff',-.06,1)})}
function S3a(t,u){const sw=Math.sin(u*3)*.04;sky1();falls(u,70,290,330,.8);ropeLine(440,6,-20,380);walker(180,440,1.5,{ar:.3},{sweat:1});pill(180,150,262,'BLONDIN AVANCE…',YEL,INK,14,34)}
function S3b(t,u){bg('#7cc8ff','#e4f5ff');cloud(70,215,.8);ropeLine(440,6,-20,380);tob(180,440-68*1.5,1.5,{step:1,ar:.3},{top:1});const sw=Math.sin(T*3)*.05;pole(180,440-68*1.5+22*1.5,1.5,sw);pill(180,150,262,'PAS APRÈS PAS',BLU,'#fff',15,34)}
function S3c(t,u){gorge(u,340,8);const k=cl((t-tPERCHE)/(tEQUI+1-tPERCHE));walker(lerp(110,200,k),ropeAt(lerp(110,200,k),340,8),1.2,{ar:.5});pill(180,150,262,'UNE GRANDE PERCHE',ORG,'#fff',14,34);pop(t,tEQUI,q=>{ctx.translate(180,235);ctx.scale(q,q);pill(0,0,250,'POUR GARDER L\'ÉQUILIBRE',YEL,INK,12,38)})}
function S4a(t,u){const k=cl((t-B[4])/(tRIVE-B[4]+.6));gorge(u,340,8);const x=lerp(110,262,k);walker(x,ropeAt(x,340,8),1.1,{ar:.3});pill(180,150,236,'IL Y ARRIVE !',GRN,'#fff',17,34)}
function S4b(t,u){bg('#a9d8ff','#eaf6ff');ground(440,'#4fa05a','#3b8a48');confetti(u);crowd(450,30,330,7,.8,u);walker(180,440,1.2,{ar:.9,open:true},{},0);pill(180,150,262,'SOUS LES CRIS DE LA FOULE',ORG,'#fff',12,34)}
function S4c(t,u){bg('#7a3af0','#2a0f6a');rays(180,300,'#fff',20,u,.1);walker(180,430,1.4,{ar:.4},{},1);pill(180,150,262,'CE N\'EST QUE LE DÉBUT',RED,'#fff',13,34);pop(t,tDEBUT,k=>{ctx.translate(180,235);ctx.scale(k,k);big('…',0,0,60,YEL,0,1)})}
function S5a(t,u){gorge(u,340,8);walker(180,ropeAt(180,340,8),1.1,{ar:.8,open:true});pill(180,150,236,'IL COMPLIQUE LE JEU',RED,'#fff',14,34)}
function S5b(t,u){const k=cl((t-tBROU)/2.2);gorge(u,340,8);const x=lerp(110,200,k),y=ropeAt(x,340,8);barrow(x+46,y,1);walker(x,y,1.0,{ar:.2},{},1);pill(180,150,262,'AVEC UNE BROUETTE',ORG,'#fff',14,34)}
function S5c(t,u){const k=cl((t-tRECUL)/2);gorge(u,340,8);const x=lerp(230,130,k),y=ropeAt(x,340,8);walker(x,y,1.1,{ar:.2,flip:-1},{},1);pill(180,150,262,'À RECULONS',BLU,'#fff',15,34);ctx.save();ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(250,285);ctx.lineTo(110,285);ctx.moveTo(130,270);ctx.lineTo(110,285);ctx.lineTo(130,300);ctx.stroke();ctx.restore()}
function S5d(t,u){bg('#7cc8ff','#e4f5ff');cloud(70,215,.8);ropeLine(440,6,-20,380);const sw=Math.sin(T*3)*.05;tob(180,440-68*1.5,1.5,{step:1,ar:.3},{top:1,sack:1});pole(180,440-68*1.5+22*1.5,1.5,sw);pill(180,150,262,'UN SAC SUR LA TÊTE',GRN,'#fff',13,34);pop(t,tSAC+.1,k=>{ctx.translate(290,255);ctx.scale(k,k);big('???',0,0,36,YEL,.1,1)})}
function S6a(t,u){gorge(u,340,8);walker(180,ropeAt(180,340,8),1.15,{ar:.8,open:true});pill(180,150,262,'IL S\'ARRÊTE AU MILIEU',ORG,'#fff',13,34)}
function S6b(t,u){gorge(u,350,8);const y=ropeAt(180,350,8);stove(215,y,1.2,u);walker(150,y,1.1,{ar:.6},{},0);pill(180,150,236,'UN PETIT RÉCHAUD',RED,'#fff',14,34)}
function S6c(t,u){bg('#ffb36a','#ffe6b0');sky1();ropeLine(400,6,-20,380);const y=400;stove(215,y,1.5,u);omelet(214,y-70,1.4,u);tob(120,y-68*1.5,1.5,{ar:.6,open:true},{top:1});pill(180,150,262,'IL FAIT CUIRE UNE OMELETTE',YEL,INK,12,34);pop(t,tOMEL,k=>{ctx.translate(290,250);ctx.scale(k,k);big('!',0,0,70,RED,.1,1)})}
function S6d(t,u){gorge(u,350,8);const y=ropeAt(180,350,8);ctx.save();ctx.translate(180,y-82);omelet(0,0,1,u,0);ctx.restore();walker(180,y,1.1,{ar:.5},{},0);pill(180,150,262,'AU-DESSUS DU VIDE',BLU,'#fff',14,34);pop(t,tVIDE,k=>{ctx.translate(180,235);ctx.scale(k,k);big('MIAM !',0,0,40,YEL,.06,1)})}
function S7a(t,u){bg('#7a3af0','#2a0f6a');rays(180,300,'#fff',20,u,.1);pill(180,150,236,'PIRE ENCORE…',RED,'#fff',17,34);walker(180,430,1.3,{ar:.4},{},0)}
function S7b(t,u){gorge(u,340,8);const x=180,y=ropeAt(x,340,8);tob(x-12,y-68*.95-26,.95,{ar:.9,open:true,flip:-1},{cap:1,ccol:'#e0733a'});walker(x,y,1.15,{ar:.2},{},1);pill(180,150,262,'IL PORTE UN HOMME',ORG,'#fff',14,34)}
function S7c(t,u){bg('#7cc8ff','#e4f5ff');cloud(70,215,.8);ropeLine(440,6,-20,380);const x=180,y=440;tob(x-12,y-68*1.1-34,1.1,{ar:.9,open:true,flip:-1},{cap:1,ccol:'#e0733a'});const sw=Math.sin(T*3)*.05;tob(x,y-68*1.45,1.45,{step:1,ar:.3},{top:1});pole(x,y-68*1.45+22*1.45,1.45,sw);pill(180,150,262,'SUR SON DOS',GRN,'#fff',15,34)}
function S8a(t,u){bg('#a9d8ff','#eaf6ff');ground(440,'#4fa05a','#3b8a48');confetti(u,34);crowd(450,28,332,8,.85,u);pill(180,150,262,'LA FOULE EST FOLLE DE JOIE',YEL,INK,12,34)}
function S8b(t,u){bg('#7a3af0','#2a0f6a');rays(180,300,'#fff',20,u,.12);confetti(u);globe(180,320,70,u);tob(180,430-68*1.0,1.0,{ar:.9,open:true},{top:1});pill(180,150,236,'UNE LÉGENDE',YEL,INK,18,42);pop(t,tMONDE,k=>{ctx.translate(180,235);ctx.scale(k,k);pill(0,0,262,'DANS LE MONDE ENTIER',RED,'#fff',13,38)})}
function S9(t,u){bg('#7cc8ff','#e4f5ff');cloud(70,200,.8);falls(u,90,270,430,.9);ropeLine(450,8,-20,380);walker(180,450,1.0,{ar:.4},{sweat:1},1);big('ET TOI ?',180,215,44,YEL,-.04);pop(t,tOSER,k=>{ctx.translate(180,262);ctx.scale(k,k);pill(0,0,262,'TU OSERAIS ?',RED,'#fff',16,44)})}
/* ---- enchaînement : plusieurs plans par paragraphe ---- */
const PLAN=[[B[0],S0a],[tNIAG-.2,S0b],[tCORDE0-.2,S0c],[tBLON0-.35,S0d],
 [B[1],S1a],[tCORDE1-.2,S1b],[tTROIS-.3,S1c],
 [B[2],S2a],[tMILL-.2,S2b],[tSOUF-.8,S2c],
 [B[3],S3a],[tAVANCE+.5,S3b],[tPERCHE-.3,S3c],
 [B[4],S4a],[tFOULE4-1.0,S4b],[tDEBUT-1.0,S4c],
 [B[5],S5a],[tBROU-.9,S5b],[tRECUL-.6,S5c],[tSAC-.9,S5d],
 [B[6],S6a],[tRECH-.7,S6b],[tOMEL-1.0,S6c],[tMANGE-.6,S6d],
 [B[7],S7a],[tHOMME-.8,S7b],[tDOS-.4,S7c],
 [B[8],S8a],[tLEG-.5,S8b],
 [B[9],S9]];
CUTS=PLAN.map(p=>p[0]);
const planOf=t=>{let k=0;for(let i=0;i<PLAN.length;i++)if(t>=PLAN[i][0])k=i;return k};
window.frame=function(i){const t=i/30;ctx.setTransform(3,0,0,3,0,0);ctx.clearRect(0,0,W,H);const k=planOf(t);seed=i*13+1;const lc=PLAN[k][0];const kk=cl((t-lc)/.3),zs=1+.06*(1-kk)*(1-kk),sh=(1-kk)*5;T=t;
  ctx.save();ctx.translate(W/2,H/2);ctx.scale(zs,zs);ctx.translate(-W/2+(rnd()-.5)*sh,-H/2+(rnd()-.5)*sh);PLAN[k][1](t,t-lc);ctx.restore();
  capS(t,520);if(window.SAFE){ctx.fillStyle='rgba(255,0,0,.3)';ctx.fillRect(0,0,W,75);ctx.fillRect(300,327,60,252);ctx.fillRect(0,579,W,61);ctx.fillRect(0,75,17,504);ctx.fillRect(343,75,17,252)}
  const f=Math.max(1-t/.2,(t-(TOT-.4))/.4);if(f>0){ctx.fillStyle=`rgba(0,0,0,${cl(f)})`;ctx.fillRect(0,0,W,H)}return i};
document.fonts.load('700 38px P').then(()=>{window.READY=1});
</script></body></html>
