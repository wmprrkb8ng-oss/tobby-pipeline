import json,numpy as np
from scipy import signal
from scipy.io import wavfile
TOT=json.load(open('tot.json'));B=json.load(open('bounds.json'));caps=json.load(open('vo/caps.json'))
SR=44100;N=int(SR*TOT);t=np.arange(N)/SR;rng=np.random.default_rng(1202);noise=rng.standard_normal(N)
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
# moteur d'avion (pétarade grave) et vent
def motor(a_,b_,a=.07,f0=62,f=.25):
    s=np.sign(np.sin(2*np.pi*f0*t+1.5*np.sin(2*np.pi*3.1*t)))
    add((lp(s,420)*.7+lp(noise,260)*1.6)*(.75+.25*np.sin(2*np.pi*13*t))*gate(a_,b_,f)*a)
def wind(a_,b_,a=.09,f=.3):add(bp(noise,250,1100)*(.6+.4*np.sin(2*np.pi*t*.7))**2*gate(a_,b_,f)*a)
def waves_(a_,b_,a=.14):add(lp(noise,750)*(.5+.5*np.sin(2*np.pi*t*.8))**2*gate(a_,b_,.2)*a)
def stampS(t0):thump(t0,.55);add(bp(noise,300,3200)*env(t0,.2,.002,.05)*.3)
# accroche : plage + avion, puis Irlande
motor(0,w1('ATTERRISSAIS',0,2.4),.06);waves_(0,w1('ATTERRISSAIS',0,2.4)-.1,.09);pop_(w1('CALIFORNIE',0,1.1),.15)
ta=w1('ATTERRISSAIS',0,2.4)-.2;sweep(ta,900,260,.6,.06);thump(ta+.55,.3)
ti=w1('IRLANDE',0,3)-.15;boing(ti,.18)
def baa(t0,a=.05):add(np.sign(np.sin(2*np.pi*(330+25*np.sin(2*np.pi*9*t))*t))*gate(t0,t0+.4,.07)*(.7+.3*np.sin(2*np.pi*9*t))*a*.5)
baa(ti+.45)
for i,f in enumerate([523,659,784]):ding(w1('DOUGLAS',0,4.8)+i*.09,f,.06)
# 1938, carte, interdit
ding(B[1]+.15,880,.07);x=w1('RÊVE',1,1.4)
sweep(x,300,720,1.8,.028);ding(w1("L'OCÉAN",1,2.2),988,.07);waves_(x,w1('MAIS',1,3.9),.08)
stampS(w1('INTERDIT',1,4.5)-.02);sweep(w1('INTERDIT',1,4.5)+.1,330,200,.45,.05)
# vieil avion : toux moteur, prix, ressorts
for d in (.2,.42,.95,1.1,1.7):thump(B[2]+d,.18);add(bp(noise,200,900)*env(B[2]+d,.15,.003,.04)*.18)
tp=w1('TROIS',2,1.8)-.15;ding(tp,1319,.09);ding(tp+.1,1760,.08)
tr=w1('RAFISTOLÉ',2,3.6)
for d in (-.65,-.4,-.2):tick(tr+d,.22)
boing(tr-.1,.2);boing(tr+.35,.13);stampS(tr-.12)
# décollage
td=w1('DÉCOLLE',3,1.2)
motor(B[3],td,.06,48,.15);motor(td-.1,B[4]-.05,.085,70,.3);sweep(td-.1,120,330,1.2,.045)
ding(w1('OFFICIELLEMENT',3,2.2),784,.07);sweep(w1('OFFICIELLEMENT',3,2.2),500,800,1.4,.025)
tau=w1("L'AUTRE",3,4.7);whoosh(tau-.25,.6,.18);thump(tau,.35);boing(tau+.1,.14)
# cockpit : moteur étouffé
motor(B[4],B[5],.035,62,.2);boing(w1('RADIO',4,.3),.14);add((rng.random(N)>.992)*bp(noise,1200,5000)*gate(B[4],w1('RADIO',4,.3),.05)*.4)
x=w1('JUSTE',4,.7)
for i in range(7):tick(x+i*.13,.12)
ding(w1('BOUSSOLE',4,1.2),659,.08);pop_(w1('CHOCOLAT',4,2)-.15,.18)
for i in range(3):pop_(w1('BISCUITS',4,2.8)-.1+i*.1,.14)
# fuite d'essence : alerte, gouttes, tournevis, écoulement
motor(B[5],B[6],.04,60,.2);te=w1("L'ESSENCE",5,.9)
for i in range(3):add(np.sin(2*np.pi*740*t)*gate(te-.1+i*.3,te+.07+i*.3,.02)*.05)
x=te
while x<w1('PERCE',5,2.8)-.1:sweep(x,900,380,.09,.07);x+=.23
add(bp(noise,500,2200)*(.5+.5*np.sin(2*np.pi*t*7))**2*gate(te,w1('PERCE',5,2.8),.2)*.07)
x=w1('PERCE',5,2.8)
while x<w1("L'ÉVACUER",5,4.9)-.6:thump(x,.22);add(bp(noise,1500,5500)*env(x,.12,.002,.03)*.2);x+=.285
ev=w1("L'ÉVACUER",5,4.9)-.55;add(bp(noise,900,3500)*gate(ev,B[6],.15)*.08);wind(ev,B[6],.1)
# 28 heures, atterrissage à Dublin
motor(B[6],B[6]+2.3,.07,66,.3);wind(B[6],B[6]+1.1,.07)
for i in range(9):tick(B[6]+.05+i*.1,.14)
ding(w1('VINGT',6,.1)+.5,1047,.09)
sweep(B[6]+1.15,520,180,1.1,.045);thump(B[6]+2.4,.4);add(bp(noise,300,2500)*env(B[6]+2.4,.3,.002,.07)*.18)
for d in (2.2,2.75,3.3,4.2):sweep(B[6]+d,2500,3400,.1,.02)
baa(w1('LANCE',6,2.5)-.1,.035);pop_(w1('JE',6,3.2)-.12,.15);pop_(w1('OÙ',6,4.2)-.1,.15);boing(w1('OÙ',6,4.2)+.45,.12)
# excuse
boing(w1('EXCUSE',7,.2),.12);wind(B[7],w1('BOUSSOLE',7,1.9),.11)
x=w1('BOUSSOLE',7,1.9)-.3
for i in range(10):tick(x+i*.1,.13)
sweep(x,400,900,.9,.025)
tn=w1("N'Y",7,3.6);sweep(tn,220,150,.6,.07);thump(tn,.25)
# sanction, bateau
whoosh(B[8]+.1,.4,.09);stampS(w1('SUSPENDUE',8,.7)-.08);ding(w1('SUSPENDUE',8,.7)+.65,784,.07)
tj=w1('JUSTE',8,2)-.1;waves_(tj,B[9],.17)
def horn(t0,d=.55,a=.075):add((np.sin(2*np.pi*147*t)+.6*np.sin(2*np.pi*185*t))*gate(t0,t0+d,.06)*a)
horn(w1('BATEAU',8,3.3),.5)
# parade
crowd(B[9],w1('SURNOM',9,3.1)-.2,.14,.2);cheer(w1('FOULE',9,.9)-.15,1.8,.15);cheer(w1('HÉROS',9,2.4)-.1,1.0,.14)
pop_(w1('SURNOM',9,3.1)-.05,.15);pop_(w1('CORRIGAN',9,3.8),.15);boing(w1('MAUVAIS',9,4.5)-.2,.18)
crowd(w1('SURNOM',9,3.1)-.2,B[10],.045,.2)
# fin : serment, question
pop_(w1('JURÉ',10,1)-.12,.15);ding(w1('ERREUR',10,2.1)+.1,880,.07)
to=w1('TOI',10,2.8)
for i in range(4):ding(to+i*.1,600+i*110,.045)
motor(to-.2,TOT-.3,.035,66,.3);pop_(w1('CROIS',10,3.4),.15)
add(np.sin(2*np.pi*55*t)*env(TOT-1.9,1.7,.01,.5)*.25)
out=out/np.max(np.abs(out))*.7;wavfile.write('audio_h.wav',SR,(np.stack([out,np.roll(out,40)],1)*32767).astype(np.int16));print('audio ok')
