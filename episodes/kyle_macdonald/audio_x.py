import json,numpy as np
from scipy import signal
from scipy.io import wavfile
TOT=json.load(open('tot.json'));B=json.load(open('bounds.json'));caps=json.load(open('vo/caps.json'))
SR=44100;N=int(SR*TOT);t=np.arange(N)/SR;rng=np.random.default_rng(30);noise=rng.standard_normal(N)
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
crowd_n=bp(noise,250,1900)
def cheer(t0,d=2.2,a=.2):
    add(bp(noise,500,3200)*gate(t0,t0+d,.25)*np.exp(-np.clip(t-t0-d*.5,0,9)*1.2)*a)
    for i,fq in enumerate([523,659,784,1047]):add(np.sin(2*np.pi*fq*t)*env(t0+i*.09,.7,.003,.25)*.09)
def pop_(t0,a=.14):add(np.sin(2*np.pi*(420+900*np.clip(t-t0,0,.08)/.08)*t)*env(t0,.12,.003,.05)*a)
def whoosh(t0,d=.35,a=.09):add(bp(noise,700,3500)*gate(t0-d*.6,t0+d*.4,d*.45)*a)
def swap(t0):
    whoosh(t0-.05,.4,.1);pop_(t0+.05,.13);ding(t0+.1,1175,.055)
# accroche
thump(.1,.4);boing(w1('TROMBONE',0,1.2),.14);ding(w1('MAISON',0,2.2),784,.09);ding(w1('MAISON',0,2.2)+.12,1047,.09)
for i,f in enumerate([523,659,784]):ding(w1('KYLE',0,4.4)+i*.09,f,.06)
# idée
ding(w1('IDÉE',1,2),1319,.1);boing(w1('ROUGE',1,3.8)-.35,.12)
for i,f in enumerate([523,587,659,784]):ding(w1('CONTRE',1,4.4)-.35+i*.22,f,.07)
# les 14 échanges
for wd,k,d in [('STYLO',2,.7),('POIGNÉE',2,2.6),('RÉCHAUD',2,4.2),('GÉNÉRATEUR',3,.8),('KIT',3,2.4),('MOTONEIGE',4,4),('VOYAGE',5,1.4),('CAMION',5,3),('CONTRAT',5,4.4),('LOYER',6,1.8),('APRÈS-MIDI',6,3.8),('BOULE',7,2.2),('RÔLE',8,3.9),('MAISON',9,4.3)]:
    swap(w1(wd,k,d)-.05)
# camping : crépitement
a0=w1('RÉCHAUD',2,4.2)-.5;add(bp(noise,1500,6000)*(rng.random(N)>.996)*gate(a0,B[3],.1)*.5)
# générateur
tg=w1('GÉNÉRATEUR',3,.8);add((np.sign(np.sin(2*np.pi*62*t))*.5+lp(noise,300))*gate(tg,w1('KIT',3,2.4)-.3,.2)*.05)
# fête
k0=w1('KIT',3,2.4)-.3
x=k0
while x<B[4]-.2:thump(x,.2);tick(x+.23,.12);x+=.46
cheer(w1('ENSEIGNE',3,4.2),.9,.08)
# radio + motoneige
ding(w1('MICHEL',4,1.6),880,.07)
tm=w1('MOTONEIGE',4,4)-.5;ph=2*np.pi*np.cumsum(70+60*np.clip((t-tm)/.8,0,1))/SR;add((np.sin(ph)+.5*np.sign(np.sin(2*ph)))*gate(tm,B[5],.2)*.035)
cheer(w1('MOTONEIGE',4,4),1.0,.09)
# camion : klaxon
tc=w1('CAMION',5,3)
for d in (0,.28):add((np.sin(2*np.pi*370*t)+np.sin(2*np.pi*466*t))*gate(tc+.15+d,tc+.34+d,.02)*.035)
# disque + scène rock
for wd,k,d,notes in [('DISQUE',5,5,[523,659,784]),('ALICE',6,5,[196,262,392])]:
    for i,f in enumerate(notes):add((np.sin(2*np.pi*f*t)+.5*np.sign(np.sin(2*np.pi*f*t))*.4)*env(w1(wd,k,d)-.2+i*.13,.5,.004,.18)*.07)
# boule à neige : carillon
tb=w1('BOULE',7,2.2)
for i,f in enumerate([1568,1319,1760,1397,2093]):ding(tb+.15+i*.12,f,.045)
boing(w1('FOU',7,3.8),.16);thump(w1('ATTENDS',7,4.4),.4)
x=w1('ATTENDS',7,4.4)+.15
for i in range(3):tick(x+i*.18,.17)
ding(w1('COLLECTIONNE',8,1.8),988,.08)
# clap de cinéma
tr=w1('RÔLE',8,3.9);tick(tr-.15,.4);thump(tr-.15,.2)
# maison
tv=w1('EN',9,2.7);sweep(tv,250,800,w1('MAISON',9,4.3)-tv-.1,.04)
tm=w1('MAISON',9,4.3);thump(tm,.45);cheer(tm,2.0,.22)
for i,f in enumerate([523,659,784,1047,1319]):add((np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*env(tm+i*.11,.9,.004,.3)*.08)
# bilan
for i in range(15):pop_(B[10]+.04+i*.07,.07)
ding(w1('QUATORZE',10,.8),988,.09);boing(w1('TROMBONE',10,2.3),.14)
to=w1('TOI',10,3.2)
for i in range(4):ding(to+i*.1,600+i*110,.045)
add(np.sin(2*np.pi*55*t)*env(TOT-1.9,1.7,.01,.5)*.25)
out=out/np.max(np.abs(out))*.7;wavfile.write('audio_h.wav',SR,(np.stack([out,np.roll(out,40)],1)*32767).astype(np.int16));print('audio ok')
