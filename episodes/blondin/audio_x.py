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
# chutes : grondement continu + léger souffle de vent
fall=bp(noise,120,2200)*(.7+.3*np.sin(2*np.pi*t/3.1))*.085
out=fall+(np.sin(2*np.pi*110*t)+.5*np.sin(2*np.pi*165*t))*.008*(.8+.2*np.sin(t*.3))
for k in range(1,nb):out+=bp(noise,400,4000)*env(B[k]-.12,.3,.15,.12)*.15
def boing(t0,a=.2):
    global out;out+=np.sin(2*np.pi*(300+200*np.exp(-np.clip(t-t0,0,5)*18).clip(0,1))*t)*env(t0,.3,.003,.1)*a
def ding(t0,f=1047,a=.1):
    global out;out+=(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.01*t))*env(t0,.7,.003,.25)*a
def cheer(t0,dur=1.6,a=.2):
    global out;out+=bp(noise,500,3500)*(.6+.4*np.sin(2*np.pi*7*t))*env(t0,dur,.15,dur/2.2)*a
for x in[w1('NIAGARA',0,1.6),w1('BLONDIN',0,6.4),w1('MILLE',1,.6),w1('QUARANTE',2,2.4),w1('MILLIERS',2,3.7),w1('BROUETTE',5,2.8),w1('RECULONS',5,4.8),w1('SAC',5,6.6),w1('HOMME',7,2.2),w1('OSERAIS',9,.8)]:boing(x,.14)
# foule qui retient son souffle puis acclame
cheer(w1('ARRIVE',4,.5)+.1,1.8,.22);cheer(w1('FOULE',8,.2),1.8,.2)
# crépitement de l'omelette
to=w1('OMELETTE',6,6.1);out+=bp(noise,3000,9000)*env(to-.3,2.2,.05,1.0)*.06
# fanfare
for key,k,d in[('LÉGENDE',8,3.4),('DÉBUT',4,5.2)]:
    tr=w1(key,k,d)
    for i,f in enumerate([523,659,784,1047]):out+=np.sin(2*np.pi*f*t)*env(tr+i*.08,.6,.003,.22)*.1
# tension avant la traversée
ts=w1('SOUFFLE',2,5.6);out+=np.sin(2*np.pi*(220+40*np.clip((t-ts)/1.5,0,1))*t)*np.clip((t-ts+.2)/.5,0,1)*np.clip((ts+1.8-t)/.4,0,1)*.03
ding(w1('PAS',9,2.2),880,.07)
out+=np.sin(2*np.pi*55*t)*env(TOT-1.9,1.7,.01,.5)*.25
out=out/np.max(np.abs(out))*.7;wavfile.write('audio_h.wav',SR,(np.stack([out,np.roll(out,40)],1)*32767).astype(np.int16));print('audio ok')
