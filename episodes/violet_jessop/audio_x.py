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
# houle de mer : bruit filtré qui respire
swell=lp(noise,500)*(.55+.45*np.sin(2*np.pi*t/5.5))*.06
out=swell+(np.sin(2*np.pi*98*t)+.5*np.sin(2*np.pi*147*t))*.012*(.8+.2*np.sin(t*.3))
for k in range(1,nb):out+=bp(noise,400,4000)*env(B[k]-.12,.3,.15,.12)*.15
def ding(t0,f=1047,a=.1):
    global out;out+=(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.01*t))*env(t0,.7,.003,.25)*a
def thump(t0,a=.35):
    global out;out+=np.sin(2*np.pi*70*t)*env(t0,.4,.005,.1)*a
def boing(t0,a=.2):
    global out;out+=np.sin(2*np.pi*(300+200*np.exp(-(t-t0)*18).clip(0,1))*t)*env(t0,.3,.003,.1)*a
def boom(t0,a=.5):
    global out;out+=lp(noise,300)*env(t0,1.2,.004,.35)*a*2+np.sin(2*np.pi*(45+40*np.exp(-(t-t0)*6).clip(0,1))*t)*env(t0,1.0,.004,.3)*a
def crash(t0,a=.4):
    global out;out+=bp(noise,200,2500)*env(t0,.6,.002,.12)*a+np.sin(2*np.pi*80*t)*env(t0,.4,.003,.1)*a*.6
def splash(t0,a=.35):
    global out;out+=bp(noise,600,5000)*env(t0,.8,.01,.2)*a
def bonk(t0,a=.3):
    global out;out+=np.sin(2*np.pi*(180+120*np.exp(-(t-t0)*25).clip(0,1))*t)*env(t0,.35,.002,.09)*a
for x in[w1('NAVIRES',0,1.7),w1('VRAIE',0,3.5),w1('HÔTESSE',1,.8),w1('MILLE',1,3.2),w1("L'ANNÉE",2,.1),w1('TITANIC',2,1.9),w1('BÉBÉ',2,5.2),w1('DEUXIÈME',3,4),w1('GUERRE',4,1.5),w1('INFIRMIÈRE',4,2.5),w1('BRITANNIC',4,3.6),w1('JUMEAU',4,4.8),w1('CINQUANTE',5,2.6),w1('CINQUANTE',7,3.5),w1('QUATRE',7,6.4),w1('MISS',8,1.1)]:boing(x,.14)
crash(w1('PERCUTÉ',1,6.4),.4)
crash(w1('HEURTE',2,2.5),.45)
boom(w1('EXPLOSE',5,1.3),.5)
# hélices : bourdonnement qui monte
th=w1('HÉLICES',6,1.4);ts=w1('SAUTE',6,2.6)
out+=bp(noise,120,900)*np.clip((t-th+1)/1.2,0,1)*np.clip((ts+.2-t)/.4,0,1)*.15
splash(ts+.6,.4)
bonk(w1('COGNE',6,3.5),.35)
# fanfares de réussite
for key,k,d in[('SORT',1,9),('SAUVÉE',3,3.1),('SURVIT',6,5)]:
    tr=w1(key,k,d)
    for i,f in enumerate([523,659,784,1047]):out+=np.sin(2*np.pi*f*t)*env(tr+i*.08,.6,.003,.22)*.1
tT=w1('OSERAIS',9,.8);ding(tT,880,.07)
out+=np.sin(2*np.pi*55*t)*env(TOT-1.9,1.7,.01,.5)*.25
out=out/np.max(np.abs(out))*.7;wavfile.write('audio_h.wav',SR,(np.stack([out,np.roll(out,40)],1)*32767).astype(np.int16));print('audio ok')
