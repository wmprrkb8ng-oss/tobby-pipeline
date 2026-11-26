import json,numpy as np
from scipy import signal
from scipy.io import wavfile
TOT=json.load(open('tot.json'));B=json.load(open('bounds.json'));caps=json.load(open('vo/caps.json'))
SR=44100;N=int(SR*TOT);t=np.arange(N)/SR;rng=np.random.default_rng(11);noise=rng.standard_normal(N)
def wts(w,t0=0):return [c[3][i] for c in caps for i,x in enumerate(c[2].split()) if x.strip('[].,?:!…')==w and i<len(c[3]) and c[3][i]>=t0]
def w1(w,k,d):
    r=wts(w,B[k]);return r[0] if r else B[k]+d
def env(t0,dur,a=.004,r=.15):
    e=np.zeros(N);i0=int(max(t0,0)*SR);n=min(int(dur*SR),N-i0)
    if n>0:x=np.arange(n)/SR;e[i0:i0+n]=np.minimum(x/a,1)*np.exp(-x/r)
    return e
def bp(x,lo,hi):b,a=signal.butter(2,[lo/(SR/2),hi/(SR/2)],'band');return signal.lfilter(b,a,x)
def lp(x,f):b,a=signal.butter(2,f/(SR/2),'low');return signal.lfilter(b,a,x)
nb=len(B)-1
# ambiance sous-marine : grondement doux + nappe
out=lp(noise,320)*(.7+.3*np.sin(2*np.pi*t/4.3))*.16+(np.sin(2*np.pi*98*t)+.5*np.sin(2*np.pi*147*t))*.008*(.8+.2*np.sin(t*.4))
for k in range(1,nb):out+=bp(noise,400,3500)*env(B[k]-.12,.3,.15,.12)*.13
def add(x):
    global out;out+=x
def bubble(t0,n=7,a=.07):
    for i in range(n):
        s=t0+i*.075+rng.random()*.04;f0=350+rng.random()*500;ph=2*np.pi*np.cumsum((f0+900*np.clip(t-s,0,.12)/.12)*((t>=s)&(t<s+.14)))/SR
        add(np.sin(ph)*env(s,.12,.004,.04)*a)
def boing(t0,a=.18):add(np.sin(2*np.pi*(300+200*np.exp(-np.clip(t-t0,0,5)*18).clip(0,1))*t)*env(t0,.3,.003,.1)*a)
def ding(t0,f=1047,a=.1):add((np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.01*t))*env(t0,.7,.003,.25)*a)
def boom(t0,a=.6):
    add(np.sin(2*np.pi*58*t)*env(t0,.9,.004,.25)*a);add(lp(noise,900)*env(t0,.6,.003,.15)*a*.9)
def splash(t0,a=.35):
    add(bp(noise,600,6000)*env(t0,1.1,.02,.3)*a);bubble(t0+.25,6,.06)
def gulp(t0,a=.3):
    ph=2*np.pi*np.cumsum(220-150*np.clip((t-t0)/.28,0,1))/SR;add(np.sin(ph)*env(t0,.34,.02,.2)*a)
def heart(t0,n=3,a=.35):
    for i in range(n):
        for d,k in((0,1),(.2,.7)):add(np.sin(2*np.pi*52*t)*env(t0+i*.8+d,.18,.008,.06)*a*k)
bubble(.05,9)
gulp(w1('GOBAIT',0,1.2)+.35);boing(w1('PLONGEUR',0,3.8))
ding(w1('DEUX',1,.7),784,.07);boing(w1('BOSTON',1,2.8),.12);bubble(w1('HOMARD',1,4.6)-.4)
bubble(B[2]+.2,8)
tc=w1('CHOC',2,3.4);boom(tc)
heart(w1('NOIR',2,5)-.5,2)
boing(w1('REQUIN',3,1.2));ding(w1('DENT',3,3.2),330,.1);boing(w1('DOULEUR',3,4.8),.1)
# gueule : pression
for x in(w1('MUSCLES',4,1),w1('MUSCLES',4,1)+.55):add(lp(noise,180)*env(x,.5,.08,.2)*.9)
gulp(w1('COMPREND',4,2.8)-.1,.18)
tb=w1('BALEINE',4,4.6)
ph=2*np.pi*np.cumsum(150+60*np.sin(2*np.pi*.7*(t-tb)))/SR;add((np.sin(ph)+.3*np.sin(2*ph))*np.clip((t-tb)/.2,0,1)*np.clip((tb+1.3-t)/.5,0,1)*.09)
bubble(w1('RESPIRE',5,1.8),8,.09);heart(w1('DÉBAT',5,2.8),4,.3);ding(w1('ENFANTS',5,4.8),659,.07);heart(w1('FIN',5,6.3)-.4,2,.4)
# chrono puis remontée
tt=w1('TRENTE',6,1)
for i in range(8):add(bp(noise,2500,7000)*env(B[6]+.15+i*.22,.05,.001,.012)*.22)
ding(tt,988,.09)
tr=w1('REMONTE',6,2.4);ph=2*np.pi*np.cumsum(180+420*np.clip((t-tr+.5)/1.1,0,1))/SR;add(np.sin(ph)*np.clip((t-tr+.5)/.3,0,1)*np.clip((tr+.7-t)/.3,0,1)*.05);bubble(tr-.4,10)
ts=w1('SECOUE',6,3.4);splash(ts,.22);splash(ts+.45,.18)
trc=w1('RECRACHE',6,4.6);boom(trc+.03,.35);splash(trc+.05,.4);boing(w1('AIRS',6,5.6),.16)
splash(B[7]+1.05,.3);boing(w1('HISSE',7,1.8))
ding(w1("L'HÔPITAL",7,3.2),880,.07)
tk=w1('CASSÉ',7,5.6)
for i,f in enumerate([523,659,784,1047]):add(np.sin(2*np.pi*f*t)*env(tk+i*.08,.6,.003,.22)*.1)
ding(w1('EXPERTS',8,.6),700,.06);boing(w1('GORGE',8,3),.14);ding(w1('GORGE',8,3)+.35,220,.12);bubble(w1('ACCIDENT',8,5.8)-.5);boing(w1('ACCIDENT',8,5.8),.14)
ding(w1('RETOURNERAIS',9,1.2),880,.07)
add(np.sin(2*np.pi*55*t)*env(TOT-1.9,1.7,.01,.5)*.25)
out=out/np.max(np.abs(out))*.7;wavfile.write('audio_h.wav',SR,(np.stack([out,np.roll(out,40)],1)*32767).astype(np.int16));print('audio ok')
