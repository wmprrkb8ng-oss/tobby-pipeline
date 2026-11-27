import json,numpy as np
from scipy import signal
from scipy.io import wavfile
TOT=json.load(open('tot.json'));B=json.load(open('bounds.json'));caps=json.load(open('vo/caps.json'))
SR=44100;N=int(SR*TOT);t=np.arange(N)/SR;rng=np.random.default_rng(23);noise=rng.standard_normal(N)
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
# nappe douce
out=(np.sin(2*np.pi*98*t)+.5*np.sin(2*np.pi*147*t)+.3*np.sin(2*np.pi*196*t))*.012*(.8+.2*np.sin(t*.35))
for k in range(1,nb):out+=bp(noise,400,3800)*env(B[k]-.12,.3,.15,.12)*.13
def add(x):
    global out;out+=x
def ding(t0,f=1047,a=.1):add((np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.01*t))*env(t0,.7,.003,.25)*a)
def thump(t0,a=.35):add(np.sin(2*np.pi*70*t)*env(t0,.4,.005,.1)*a)
def boing(t0,a=.18):add(np.sin(2*np.pi*(300+200*np.exp(-np.clip(t-t0,0,5)*18).clip(0,1))*t)*env(t0,.3,.003,.1)*a)
low=lp(noise,170);low/=np.max(np.abs(low))
def thunder(t0,a=.55):
    add(bp(noise,900,6000)*env(t0,.25,.002,.05)*a*.35);add(low*env(t0+.03,2.2,.02,.6)*a);add(np.sin(2*np.pi*48*t)*env(t0+.03,1.2,.01,.35)*a*.5)
# pluie et vent de tempête
wind=bp(noise,150,900)*(.65+.35*np.sin(2*np.pi*t/2.7))
rain=bp(noise,2200,8500)
add(wind*gate(-1,B[1],.5)*.16);add(rain*gate(-1,w1("C'EST",0,3.8)-.1,.2)*.035)
thunder(.15,.5);thunder(w1('ORAGE',0,1.2)+.25,.45)
boing(w1('QUARANTE',0,2.2),.14);ding(w1('RANKIN',0,5.6)-.4,880,.07)
# 1959 + avion
ding(w1('CINQUANTE',1,1.4),784,.06)
tm=w1('MOTEUR',2,.9)
jetn=lp(noise,1400)*.11+np.sin(2*np.pi*180*t)*.025+np.sin(2*np.pi*271*t)*.012
add(jetn*gate(w1('IL',1,3.4)-.2,tm,.35))
boing(w1('QUATORZE',1,4.2),.13);thunder(w1('GÉANT',1,7.2),.3)
# panne : toussotements puis alarme
for i in range(5):thump(tm-.2+i*.17+i*i*.02,.28-i*.035)
for i in range(6):add(np.sign(np.sin(2*np.pi*(880 if i%2==0 else 660)*t))*gate(tm+.15+i*.22,tm+.3+i*.22,.02)*.025)
te=w1("S'ÉJECTER",2,2.6)
thump(te,.5);add(bp(noise,500,5000)*env(te,.9,.02,.3)*.28)
boing(w1('SANS',2,3.5)+.35,.16)
# froid
tp=w1('PAR',2,5);add(bp(noise,300,1500)*gate(tp,B[4]-.8,.5)*.09*(.6+.4*np.sin(2*np.pi*t/1.3)))
ding(w1('DEGRÉS',2,6.2)-.55,1319,.08)
for x in (w1('GÈLE',3,.7),w1('GÈLE',3,.7)+.18):ding(x,1760,.05)
tv=w1('VENTRE',3,2);ph=2*np.pi*np.cumsum(120+260*np.clip((t-tv)/.9,0,1))/SR;add(np.sin(ph)*gate(tv,tv+1.0,.08)*.1);boing(tv+.55,.2)
tpl=w1('PUIS',3,3.6);add(lp(noise,1600)*np.clip((t-tpl)/1.2,0,1)*np.clip((B[4]+.2-t)/.4,0,1)*.2);thunder(w1('NOIR',3,5),.4)
# parachute
tch=w1('PARACHUTE',4,.4)+.05;thump(tch,.4);add(bp(noise,300,2500)*env(tch,.5,.01,.2)*.25)
ding(w1('TÔT',4,1.7),440,.1)
for i in range(7):ding(w1('TROMPÉ',4,2.2)+i*.09,600+(i%3)*260,.035)
td=w1('DES',4,3.5);add(wind*gate(td-.1,B[5],.3)*.3)
for x in (w1('HAUT',4,5.2)-.35,w1('ENCORE',4,5.9),w1('ENCORE',4,5.9)+.7):
    ph=2*np.pi*np.cumsum(220+520*np.clip((t-x)/.45,0,1))/SR;add(np.sin(ph)*gate(x,x+.5,.08)*.06)
# grêle, éclairs, tonnerre, pluie
add(wind*gate(B[5]-.1,B[7]+1.2,.4)*.14)
tg=B[5];te5=w1('ÉCLAIRS',5,1.8)
for i in range(34):
    x=tg+.05+i*(te5-.35-tg)/34+rng.random()*.04;add(bp(noise,1500,7000)*env(x,.05,.001,.012)*(.25+rng.random()*.2))
thunder(te5-.3,.45);thunder(te5+.38,.6)
tt=w1('TONNERRE',5,3.8);thunder(tt+.15,.85);thunder(tt+1.1,.4)
add(rain*gate(B[6]-.15,B[7]+.2,.3)*.1)
tn=w1('NOYER',6,3.4)
for i in range(12):
    x=tn-.5+i*.13;f0=350+rng.random()*500;ph=2*np.pi*np.cumsum((f0+900*np.clip(t-x,0,.12)/.12)*((t>=x)&(t<x+.14)))/SR;add(np.sin(ph)*env(x,.12,.004,.04)*.07)
# chrono puis sortie
tq=w1('QUARANTE',7,1)
for i in range(6):add(bp(noise,2500,7000)*env(B[7]+.1+i*.2,.05,.001,.012)*.22)
ding(tq+.15,988,.1)
ts=w1('IL',7,2)
for i,f in enumerate([523,659,784]):add(np.sin(2*np.pi*f*t)*env(ts+i*.1,.9,.02,.35)*.07)
# arbre : branches + choc
tf=w1('FINIT',7,3.4);add(bp(noise,1200,6000)*gate(tf+.25,tf+.9,.08)*(rng.random(N)>.35)*.12)
th=w1('SA',7,4.8)+.55;thump(th,.6);boing(th+.03,.28);
for i in range(3):ding(th+.25+i*.16,1568-i*120,.045)
ding(w1('CASQUE',7,6.6),1047,.1)
# forêt : oiseaux
for k0 in (B[8]+.3,B[8]+1.5,B[8]+3.0):
    for i in range(3):
        x=k0+i*.14;ph=2*np.pi*np.cumsum(2400+1300*np.clip((t-x)/.09,0,1))/SR;add(np.sin(ph)*gate(x,x+.1,.02)*.03)
tm8=w1('IL',8,1.8)
for i in range(8):thump(tm8+i*.25,.14)
tv8=w1('VOITURE',8,3.8)
add(lp(noise,500)*gate(tv8-.6,tv8+.8,.5)*.14)
for d in (.75,1.0):add(np.sign(np.sin(2*np.pi*392*t))*gate(tv8+d,tv8+d+.17,.015)*.03)
tsv=w1('SAUVÉ',8,5.6)
for i,f in enumerate([523,659,784,1047]):add(np.sin(2*np.pi*f*t)*env(tsv-.1+i*.09,.6,.003,.22)*.1)
boing(w1('LIVRE',9,1),.14);ding(w1('OSERAIS',9,2.4),880,.07)
thunder(w1("L'AVION",9,3),.3)
add(np.sin(2*np.pi*55*t)*env(TOT-1.9,1.7,.01,.5)*.25)
out=out/np.max(np.abs(out))*.7;wavfile.write('audio_h.wav',SR,(np.stack([out,np.roll(out,40)],1)*32767).astype(np.int16));print('audio ok')
