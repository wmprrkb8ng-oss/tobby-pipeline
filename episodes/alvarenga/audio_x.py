import json,numpy as np
from scipy import signal
from scipy.io import wavfile
TOT=json.load(open('tot.json'));B=json.load(open('bounds.json'));caps=json.load(open('vo/caps.json'))
SR=44100;N=int(SR*TOT);t=np.arange(N)/SR;rng=np.random.default_rng(7);noise=rng.standard_normal(N)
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
swell=lp(noise,500)*(.55+.45*np.sin(2*np.pi*t/5.5))*.06
out=swell+(np.sin(2*np.pi*98*t)+.5*np.sin(2*np.pi*147*t))*.012*(.8+.2*np.sin(t*.3))
for k in range(1,nb):out+=bp(noise,400,4000)*env(B[k]-.12,.3,.15,.12)*.15
def boing(t0,a=.2):
    global out;out+=np.sin(2*np.pi*(300+200*np.exp(-(t-t0)*18).clip(0,1))*t)*env(t0,.3,.003,.1)*a
def ding(t0,f=1047,a=.1):
    global out;out+=(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.01*t))*env(t0,.7,.003,.25)*a
def splash(t0,a=.35):
    global out;out+=bp(noise,600,5000)*env(t0,.8,.01,.2)*a
for x in[w1('QUATRE',0,1.4),w1('JOSÉ',0,5.3),w1('MEXIQUE',1,1.6),w1('DÉCEMBRE',1,2.3),w1('JOURNÉE',1,6),w1('ATTRAPE',4,1),w1('DIX',5,2),w1('ATOLL',6,6.7)]:boing(x,.14)
# tempête : vent + pluie + tonnerre
tt=w1('TEMPÊTE',2,.4);tc=w1('CÔTE',2,6.4)
storm=bp(noise,300,3000)*np.clip((t-tt+.2)/.4,0,1)*np.clip((tc+.3-t)/.6,0,1)
out+=storm*.16
for tx in[tt,tt+1.9]:out+=lp(noise,200)*env(tx,1.2,.01,.4)*.55+np.sin(2*np.pi*(50+30*np.exp(-(t-tx)*5).clip(0,1))*t)*env(tx,1.0,.01,.3)*.3
# moteur qui cale
tm=w1('PANNE',2,3.4)
out+=np.sin(2*np.pi*(120-60*np.clip((t-tm+.6)/.6,0,1))*t)*np.clip((tm-t+.6)/.2,0,1)*np.clip((t-tm+1.2)/.3,0,1)*.08
boing(tm,.2)
# jours qui passent : bips
for i in range(6):ding(w1('JOURS',3,.1)+i*.35,660+i*40,.04)
# oiseau
tb=w1('OISEAUX',4,4.2);out+=np.sin(2*np.pi*(1200+300*np.sin((t-tb)*30))*t)*env(tb-.2,.35,.01,.12)*.05
# gouttes d'eau
te=w1("L'EAU",4,6.3)
for i in range(6):splash(te+i*.35,.05)
# fanfare à l'arrivée
for key,k,d in[('ÎLE',6,5),('HISTOIRE',8,6)]:
    tr=w1(key,k,d)
    for i,f in enumerate([523,659,784,1047]):out+=np.sin(2*np.pi*f*t)*env(tr+i*.08,.6,.003,.22)*.1
ding(w1('TIENDRAIS',9,.6),880,.07)
out+=np.sin(2*np.pi*55*t)*env(TOT-1.9,1.7,.01,.5)*.25
out=out/np.max(np.abs(out))*.7;wavfile.write('audio_h.wav',SR,(np.stack([out,np.roll(out,40)],1)*32767).astype(np.int16));print('audio ok')
