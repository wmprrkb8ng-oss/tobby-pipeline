import json,numpy as np
from scipy import signal
from scipy.io import wavfile
TOT=json.load(open('tot.json'));B=json.load(open('bounds.json'));caps=json.load(open('vo/caps.json'))
SR=44100;N=int(SR*TOT);t=np.arange(N)/SR;rng=np.random.default_rng(62);noise=rng.standard_normal(N)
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
out=(np.sin(2*np.pi*98*t)+.5*np.sin(2*np.pi*147*t)+.3*np.sin(2*np.pi*196*t))*.012*(.8+.2*np.sin(t*.35))
for k in range(1,nb):out+=bp(noise,400,3800)*env(B[k]-.12,.3,.15,.12)*.13
def add(x):
    global out;out+=x
def ding(t0,f=1047,a=.1):add((np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.01*t))*env(t0,.7,.003,.25)*a)
def thump(t0,a=.35):add(np.sin(2*np.pi*70*t)*env(t0,.4,.005,.1)*a)
def boing(t0,a=.18):add(np.sin(2*np.pi*(300+200*np.exp(-np.clip(t-t0,0,5)*18).clip(0,1))*t)*env(t0,.3,.003,.1)*a)
def sweep(t0,f0,f1,d,a=.07):
    ph=2*np.pi*np.cumsum(f0+(f1-f0)*np.clip((t-t0)/d,0,1))/SR;add(np.sin(ph)*gate(t0,t0+d,.05)*a)
def drip(t0,a=.09):
    f=900+rng.random()*600
    for k,g in ((0,1),(.17,.4),(.34,.16)):
        x=t0+k;ph=2*np.pi*np.cumsum((f+1100*np.clip(t-x,0,.09)/.09)*((t>=x)&(t<x+.12)))/SR;add(np.sin(ph)*env(x,.11,.003,.035)*a*g)
def tick(t0,a=.16):add(bp(noise,2500,7000)*env(t0,.05,.001,.012)*a)
wind=bp(noise,150,800)*(.65+.35*np.sin(2*np.pi*t/3.1))
# gouttes dans la grotte (tout le temps passé sous terre)
for a_,b_ in ((.2,B[0]+4),(B[1]+5,B[6]+1.5),(B[7]+1.4,B[8]-.2),(B[9],TOT-1)):
    x=a_
    while x<b_:
        drip(x,.06+rng.random()*.04);x+=.8+rng.random()*.9
thump(.1,.4);boing(w1('DEUX',0,.9),.15)
ding(w1('SANS',0,2.1)+.2,392,.09);ding(w1('SOLEIL',0,2.9),330,.09)
for i,f in enumerate([523,659,784]):ding(w1('MICHEL',0,5.9)+i*.09,f,.06)
ding(w1('JUILLET',1,.1),784,.07);boing(w1('CE',1,2.1)+.45,.13)
td=w1('DESCEND',1,3.5);sweep(td,700,190,w1('DANS',1,5.1)-td,.07);thump(w1('DANS',1,5.1),.3)
add(wind*gate(w1('DANS',1,5.1)-.2,B[3],.5)*.13)
for i,d in enumerate([0,.14,.28]):ding(w1('GLACIAL',2,1.6)+d,1760-i*180,.05)
tp=w1('PIEDS',2,2.7)
for d in (0,.45,.9):add(bp(noise,500,4000)*env(tp+d,.35,.01,.09)*.2)
for k_,wd in enumerate(['TENTE','LAMPE','LIVRES']):boing(w1(wd,2,5+k_*.7)-.1,.15)
# téléphone
def ring(t0,a=.045):
    for d in (0,.3):add((np.sign(np.sin(2*np.pi*480*t))*.5+np.sin(2*np.pi*620*t))*(1+np.sign(np.sin(2*np.pi*22*t)))*.5*gate(t0+d,t0+d+.2,.015)*a)
ring(B[3]+.05,.035)
for wd,d,f in (('RÉVEILLE',1.6,784),('MANGE',2.3,988),('COUCHE',3,659)):ding(w1(wd,3,d)-.1,f,.08)
th=w1("L'HEURE",3,4.9);thump(th,.4);add(np.sign(np.sin(2*np.pi*150*t))*gate(th,th+.3,.03)*.04)
# temps qui s'emballe
tpe=w1('PERD',4,1.6)
x=B[4];step=.28
while x<w1('DORT',4,3.2)-.25:
    tick(x,.18);x+=step;step=max(.07,step*.9)
sweep(tpe,300,900,.8,.045)
ts=w1('DORT',4,3.2)
for d in (0,.9):
    add(lp(noise,500)*gate(ts+d,ts+d+.7,.3)*.16)
for d in (0,.35,.7):thump(w1('MANGE',4,4.6)+d,.14)
boing(w1('FAIM',4,5.3),.15)
# test : tic-tac du comptage
tc=w1('COMPTER',5,1)
for i in range(int((w1('IL',5,3.8)-tc)/.22)):tick(tc+i*.22,.17)
tm=w1('IL',5,3.8);tq=w1('CINQ',5,4.3)
for i in range(7):tick(tm+i*(tq-tm)/7,.2)
thump(tq,.45);ding(tq,523,.09);boing(w1('AU',5,5),.14)
# annonce
ring(B[6]+.1,.05);ring(B[6]+.85,.045)
tf=w1('FINI',6,1.9)
for i,f in enumerate([523,659,784,1047]):add(np.sin(2*np.pi*f*t)*env(tf-.1+i*.09,.6,.003,.22)*.1)
ding(w1('QUATORZE',6,3),988,.1)
# choc, bulle, jours envolés
tcr=w1('CROIT',7,.7);thump(tcr-.1,.5);sweep(tcr,700,200,.5,.06)
tv=w1('VINGT',7,2.6);ding(tv-.45,660,.07);ding(tv,440,.11)
tpr=w1('PRESQUE',7,3.5);tdi=w1('DISPARU',7,4.5)
for i in range(12):tick(tpr+i*(tdi-tpr)/12,.2)
sweep(tdi,900,150,.6,.08);thump(tdi+.1,.4)
# surface : oiseaux, ampoule, battements
for k0 in (B[8]+.2,B[8]+1.3):
    for i in range(3):
        x=k0+i*.14;ph=2*np.pi*np.cumsum(2400+1300*np.clip((t-x)/.09,0,1))/SR;add(np.sin(ph)*gate(x,x+.1,.02)*.03)
tde=w1('DÉCOUVERTE',8,2.5)
for i,f in enumerate([784,988,1319]):ding(tde-.2+i*.08,f,.07)
tn=w1('NOTRE',8,4.5)
for i in range(6):thump(tn+i*.4,.2);thump(tn+i*.4+.13,.12)
ding(w1('HORLOGE',8,5.9),1047,.1)
boing(w1('MONTRE',9,1.2),.13)
tco=w1('COMBIEN',9,1.9)
for i in range(5):ding(tco-.2+i*.1,600+i*110,.045)
add(np.sin(2*np.pi*55*t)*env(TOT-1.9,1.7,.01,.5)*.25)
out=out/np.max(np.abs(out))*.7;wavfile.write('audio_h.wav',SR,(np.stack([out,np.roll(out,40)],1)*32767).astype(np.int16));print('audio ok')
