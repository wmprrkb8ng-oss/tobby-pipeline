import json,numpy as np
from scipy import signal
from scipy.io import wavfile
TOT=json.load(open('tot.json'));B=json.load(open('bounds.json'));caps=json.load(open('vo/caps.json'))
SR=44100;N=int(SR*TOT);t=np.arange(N)/SR;rng=np.random.default_rng(29);noise=rng.standard_normal(N)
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
swish_n=bp(noise,2200,7500)
def swish(t0,a=.09,d=.32):add(swish_n*gate(t0,t0+d,d*.45)*a)
def skating(a_,b_,step=.46,a=.08):
    x=a_
    while x<b_-.3:swish(x,a*(.8+rng.random()*.4));x+=step
crowd_n=bp(noise,250,1900)
def crowd(a_,b_,a=.07,f=.5):add(crowd_n*(.75+.25*np.sin(2*np.pi*t*1.7))*(.85+.15*np.sin(2*np.pi*t*.43))*gate(a_,b_,f)*a)
def cheer(t0,d=2.2,a=.2):
    add(bp(noise,500,3200)*gate(t0,t0+d,.25)*np.exp(-np.clip(t-t0-d*.5,0,9)*1.2)*a)
    for i,fq in enumerate([523,659,784,1047]):add(np.sin(2*np.pi*fq*t)*env(t0+i*.09,.7,.003,.25)*.09)
def whistle(t0,d=.35,a=.07):add(np.sin(2*np.pi*(2350+90*np.sin(2*np.pi*28*t))*t)*gate(t0,t0+d,.02)*a)
def crash(t0,a=1.0):
    thump(t0,.45*a);add(bp(noise,300,5000)*env(t0,.5,.003,.12)*.22*a);boing(t0+.12,.14*a);add(swish_n*gate(t0+.1,t0+.8,.25)*.1*a)
# patinoire : foule + lames
crowd(.0,B[1]-.1,.05);crowd(B[3],B[4],.035);crowd(B[5],B[6],.05);crowd(B[6],B[8],.06);crowd(B[8],B[9],.07);crowd(B[9],TOT-.6,.03)
thump(.1,.4);cheer(w1('JEUX',0,.9),1.0,.06)
tt=w1('TOMBENT',0,2.8);crash(tt,.9)
for i,f in enumerate([523,659,784]):ding(w1('STEVEN',0,5.3)+i*.09,f,.06)
# Australie : vagues, patins, accidents
add(lp(noise,900)*(.5+.5*np.sin(2*np.pi*t/2.2))**2*gate(B[1],w1('FAIT',1,1)+.35,.25)*.18)
skating(w1('FAIT',1,1)+.35,w1('PENDANT',1,3),.38,.11)
ta=w1('ACCIDENTS',1,4.4);sweep(ta-.5,600,220,.5,.05);thump(ta,.35)
# Salt Lake City
ding(w1('SALT',2,1.8),784,.08);ding(w1('SALT',2,1.8)+.12,988,.08);boing(w1('VINGT',2,3.3),.14)
ts=w1('SAIT',2,4.5)
for d in (0,.45,.9,1.35):swish(ts+d,.15,.4)
thump(w1('MOINS',2,5),.2)
# quart de finale
skating(B[3],w1('TROISIÈME',3,1.8),.42,.07)
ding(w1('TROISIÈME',3,1.8),523,.1)
te=w1('ÉLIMINÉ',3,2.6);thump(te,.45);add(np.sign(np.sin(2*np.pi*140*t))*gate(te,te+.35,.03)*.04)
td=w1('DISQUALIFIÉ',3,4.4);whistle(td-.35,.3);whistle(td,.45,.08)
cheer(w1('PASSE',3,5.5),1.1,.12)
# le plan
boing(w1('PLAN',4,2.4),.15);ding(w1('RESTER',4,3),988,.08)
x=w1('ATTENDRE',4,5.4)-.4
for i in range(5):tick(x+i*.25,.17)
# demi-finale
skating(B[5],w1('TOMBE',5,3.2)-.2,.3,.1)
thump(w1('DERNIER',5,1.4),.25)
tf=w1('TOMBE',5,3.2);crash(tf)
cheer(w1('GAGNE',5,4),1.6,.15)
# finale
for i in range(5):ding(w1('CINQ',6,1.2)-.4+i*.09,600+i*90,.05)
whistle(w1('QUATRE',6,1.9)-.5,.25,.06)
skating(w1('QUATRE',6,1.9),B[7],.26,.12)
thump(w1('LOIN',6,4),.25)
# dernier virage : tension puis chute
skating(B[7],w1('TOMBENT',7,3.4)-.1,.22,.13)
sweep(B[7],220,700,w1('TOMBENT',7,3.4)-B[7]-.1,.04)
x=B[7]+.1;step=.4
while x<w1('TOMBENT',7,3.4)-.2:thump(x,.13);x+=step;step=max(.18,step*.9)
tb=w1('BOUSCULE',7,1.4);crash(tb,.45)
tc=w1('TOMBENT',7,3.4)
crash(tc-.05,1.1);crash(tc+.28,.7);crash(tc+.6,.55)
# victoire
skating(B[8],w1('BRAS',8,2),.5,.1)
cheer(w1('DEBOUT',8,1),1.8,.16);cheer(w1('BRAS',8,2),2.4,.2)
tp=w1('PREMIER',8,3.8)
for i,f in enumerate([523,659,784,1047,1319]):add((np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*env(tp-.25+i*.11,.9,.004,.3)*.09)
cheer(w1("L'AUSTRALIE",8,5.2),1.4,.14)
# fin
boing(w1('VICTOIRE',9,.7),.13);ding(w1('BRADBURY',9,3),988,.1)
to=w1('TOI',9,3.8)
for i in range(4):ding(to+i*.1,600+i*110,.045)
add(np.sin(2*np.pi*55*t)*env(TOT-1.9,1.7,.01,.5)*.25)
out=out/np.max(np.abs(out))*.7;wavfile.write('audio_h.wav',SR,(np.stack([out,np.roll(out,40)],1)*32767).astype(np.int16));print('audio ok')
