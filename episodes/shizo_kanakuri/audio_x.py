import json,numpy as np
from scipy import signal
from scipy.io import wavfile
TOT=json.load(open('tot.json'));B=json.load(open('bounds.json'));caps=json.load(open('vo/caps.json'))
SR=44100;N=int(SR*TOT);t=np.arange(N)/SR;rng=np.random.default_rng(1201);noise=rng.standard_normal(N)
def wts(w,t0=0):return [c[3][i] for c in caps for i,x in enumerate(c[2].split()) if x.strip('[].,?:!…')==w and i<len(c[3]) and c[3][i]>=t0]
def w1(w,k,d):
    r=wts(w,B[k]);return r[0] if r else B[k]+d
def env(t0,dur,a=.004,r=.15):
    e=np.zeros(N);i0=int(max(t0,0)*SR);n=min(int(dur*SR),N-i0)
    if n>0:x=np.arange(n)/SR;e[i0:i0+n]=np.minimum(x/a,1)*np.exp(-x/r)
    return e
def gate(a,b,f=.4):return np.clip((t-a)/f,0,1)*np.clip((b-t)/f,0,1)
def bp(x,lo,hi):b,a=signal.butter(2,[lo/(SR/2),hi/(SR/2)],'band');return signal.lfilter(b,a,x)
def lp(x,f):b,a=signal.butter(2,f/(SR/2),'low');return signal.lfilter(b,a,x)
nb=len(B)-1
# nappe douce + transitions
out=(np.sin(2*np.pi*110*t)+.5*np.sin(2*np.pi*165*t)+.3*np.sin(2*np.pi*220*t))*.011*(.8+.2*np.sin(t*.4))
for k in range(1,nb):out+=bp(noise,400,3800)*env(B[k]-.12,.3,.15,.12)*.12
def add(x):
    global out;out+=x
def ding(t0,f=1047,a=.1):add((np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.01*t))*env(t0,.7,.003,.25)*a)
def thump(t0,a=.35):add(np.sin(2*np.pi*70*t)*env(t0,.4,.005,.1)*a)
def boing(t0,a=.18):add(np.sin(2*np.pi*(300+200*np.exp(-np.clip(t-t0,0,5)*18).clip(0,1))*t)*env(t0,.3,.003,.1)*a)
def sweep(t0,f0,f1,d,a=.07):
    ph=2*np.pi*np.cumsum(f0+(f1-f0)*np.clip((t-t0)/d,0,1))/SR;add(np.sin(ph)*gate(t0,t0+d,.05)*a)
def tick(t0,a=.16):add(bp(noise,2500,7000)*env(t0,.05,.001,.012)*a)
def pop_(t0,a=.14):add(np.sin(2*np.pi*(420+900*np.clip(t-t0,0,.08)/.08)*t)*env(t0,.12,.003,.05)*a)
def whoosh(t0,d=.35,a=.09):add(bp(noise,700,3500)*gate(t0-d*.6,t0+d*.4,d*.45)*a)
step_n=bp(noise,200,1400)
def steps(a_,b_,step=.2,a=.13):
    x=a_
    while x<b_-.1:add(step_n*env(x,.1,.002,.025)*a*(.8+rng.random()*.4));x+=step
crowd_n=bp(noise,250,1900)
def crowd(a_,b_,a=.06,f=.4):add(crowd_n*(.75+.25*np.sin(2*np.pi*t*1.7))*(.85+.15*np.sin(2*np.pi*t*.43))*gate(a_,b_,f)*a)
def cheer(t0,d=2.0,a=.18):
    add(bp(noise,500,3200)*gate(t0,t0+d,.25)*np.exp(-np.clip(t-t0-d*.5,0,9)*1.2)*a)
    for i,fq in enumerate([523,659,784,1047]):add(np.sin(2*np.pi*fq*t)*env(t0+i*.09,.7,.003,.25)*.08)
# accroche : stade, foulées, chrono
crowd(.0,B[1]-.1,.05);thump(.1,.4);steps(.15,w1('CINQUANTE',0,1.8)-.1)
tc=w1('CINQUANTE',0,1.8)
x=tc
for i in range(9):tick(x+i*.14,.18)
thump(tc,.3);boing(w1('RETARD',0,2.7),.15)
for i,f in enumerate([523,659,784]):ding(w1('SHIZO',0,4.8)+i*.09,f,.06)
# 1912 : Japon, Stockholm (oiseaux, cloches)
ding(B[1]+.15,880,.07);ding(w1('VINGT',1,2),1175,.08)
for d in (.3,.55,1.1):sweep(B[1]+d,2400,3300,.12,.025)
steps(w1('PART',1,2.4),w1('PART',1,2.4)+.9,.24,.09);ding(w1('STOCKHOLM',1,3.5),784,.08);ding(w1('STOCKHOLM',1,3.5)+.14,1047,.08)
# voyage : carte, bateau, train
sweep(B[2]+.1,300,700,1.7,.035);thump(w1('INTERMINABLE',2,1),.3)
tb=w1('BATEAU',2,2.35)-.25;tp=w1('PUIS',2,2.9)
add(lp(noise,800)*(.5+.5*np.sin(2*np.pi*t*.9))**2*gate(tb,tp,.15)*.16)
add((np.sin(2*np.pi*147*t)+.6*np.sin(2*np.pi*185*t))*gate(tb+.12,tb+.7,.06)*.07)
add(lp(noise,350)*gate(tp,B[3],.15)*.18)
x=tp
while x<B[3]-.2:
    for d in (0,.11):add(bp(noise,900,4000)*env(x+d,.07,.001,.018)*.13)
    x+=.42
add((np.sin(2*np.pi*620*t)+np.sin(2*np.pi*780*t))*gate(w1('TRAIN',2,3.7),w1('TRAIN',2,3.7)+.4,.05)*.04)
# départ : coup de sifflet, foulées
def whistle(t0,d=.35,a=.07):add(np.sin(2*np.pi*(2350+90*np.sin(2*np.pi*28*t))*t)*gate(t0,t0+d,.02)*a)
whistle(B[3]+.02,.35,.07);crowd(B[3],w1('CHALEUR',3,1.6)-.2,.08,.2);steps(B[3]+.3,w1('CHALEUR',3,1.6)-.4,.17,.12)
# chaleur : cigales + montée
th=w1('CHALEUR',3,1.6)-.4
add(bp(noise,4200,6500)*(.5+.5*np.sin(2*np.pi*t*23))*gate(th,B[4],.25)*.06)
sweep(th,220,620,1.2,.045);thump(w1('CHALEUR',3,1.6),.3)
x=w1('SHIZO',3,2.9)
while x<B[4]-.1:thump(x,.22);thump(x+.17,.15);x+=.55
# il s'arrête
steps(B[4],w1("S'ARRÊTE",4,.8),.2,.1);sweep(w1("S'ARRÊTE",4,.8),500,250,.35,.05)
for d in (.1,.45,1.0,1.5):sweep(w1('HABITANTS',4,1.4)+d,2500,3400,.1,.022)
tv=w1('BOIRE',4,2);ding(tv,2093,.06);ding(tv+.12,2637,.05)
add(bp(noise,500,1600)*(.5+.5*np.sin(2*np.pi*t*9))**3*gate(tv+.2,tv+.75,.06)*.1)
steps(w1('NE',4,3)-.1,B[5],.16,.07);tr=w1('REPARTIRA',4,3.2);thump(tr,.45);add(bp(noise,300,3000)*env(tr,.3,.002,.07)*.18)
# gêne, retour discret, disparu
sweep(B[5]+.1,440,330,.5,.04);boing(w1('RENTRE',5,1),.12)
ts=w1('SANS',5,1.7)-.1
for i in range(5):tick(ts+i*.25,.08)
add(lp(noise,700)*(.5+.5*np.sin(2*np.pi*t*.8))**2*gate(ts,w1('SUÈDE',5,3.1)-.2,.2)*.1)
td=w1('DISPARU',5,4.3);boing(w1('SUÈDE',5,3.1),.12);thump(td-.2,.5);add(bp(noise,400,3000)*env(td-.2,.3,.002,.06)*.2)
# il va très bien, retour aux Jeux, père du marathon
ding(w1('BIEN',6,1.5)-.15,1047,.1);ding(w1('BIEN',6,1.5),1319,.09)
tr6=w1('RETOURNE',6,2)-.15;crowd(tr6,B[7],.07,.2);steps(tr6,w1('DEVIENT',6,3.3)-.1,.18,.12)
cheer(w1('PÈRE',6,4.5)-.4,1.4,.12)
# 1967 : années qui défilent
x=w1('SOIXANTE',7,.7)-.35
for i in range(12):tick(x+i*.075,.17)
ding(w1('SOIXANTE',7,.7)+.55,988,.1)
# télé : caméra qui tourne
add(bp(noise,1800,5000)*(rng.random(N)>.985)*gate(w1('TÉLÉ',7,1.6)-.2,w1('ET',7,3.2),.1)*.35)
ding(w1('RETROUVE',7,2.4),784,.09);whoosh(w1('ET',7,3.2)+.1,.5,.1);pop_(w1('FINIR',7,4.1),.15)
# 75 ans, avion, arrivée
boing(w1('QUINZE',8,.6),.16)
ta=w1('SHIZO',8,1.2)-.1;add(lp(noise,500)*gate(ta,w1('FRANCHIT',8,2.8),.5)*.2);sweep(ta,130,190,1.6,.04)
tf=w1('FRANCHIT',8,2.8)-.2;tl=w1('LIGNE',8,3.9)-.15
crowd(tf,B[9],.08,.2);steps(tf,tl,.24,.11);sweep(tl-.7,300,800,.7,.045);add(bp(noise,1500,6000)*env(tl,.15,.001,.03)*.25);cheer(tl,2.0,.2)
# temps officiel
for wd,d,f in [('CINQUANTE',.8,523),('HUIT',1.9,659),('SIX',2.7,784),('QUELQUES',3.4,1047)]:
    x=w1(wd,9,d)-.05;ding(x,f,.1);thump(x,.2)
x=w1('QUELQUES',9,3.4)
for i in range(8):tick(x+i*.11,.12)
cheer(w1('QUELQUES',9,3.4)+.3,1.0,.1)
# réaction, famille, question
tl10=w1('LONG',10,1.3)-.4;pop_(tl10,.16);ding(tl10+.2,880,.06)
for i in range(6):pop_(w1('SIX',10,3)-.15+i*.07,.1)
for i in range(10):pop_(w1('DIX',10,3.9)-.1+i*.06,.08)
for i,f in enumerate([523,587,659,698,784]):ding(w1('CHEMIN',10,2)+i*.12,f,.045)
to=w1('TOI',10,5)
for i in range(4):ding(to+i*.1,600+i*110,.045)
crowd(to-.2,TOT-.6,.04);boing(w1('FINIR',10,6.1),.13)
add(np.sin(2*np.pi*55*t)*env(TOT-1.9,1.7,.01,.5)*.25)
out=out/np.max(np.abs(out))*.7;wavfile.write('audio_h.wav',SR,(np.stack([out,np.roll(out,40)],1)*32767).astype(np.int16));print('audio ok')
