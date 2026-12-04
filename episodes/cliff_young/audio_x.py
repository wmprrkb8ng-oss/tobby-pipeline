import json,numpy as np
from scipy import signal
from scipy.io import wavfile
TOT=json.load(open('tot.json'));B=json.load(open('bounds.json'));caps=json.load(open('vo/caps.json'))
SR=44100;N=int(SR*TOT);t=np.arange(N)/SR;rng=np.random.default_rng(1204);noise=rng.standard_normal(N)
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
def baa(t0,a=.05):add(np.sign(np.sin(2*np.pi*(330+25*np.sin(2*np.pi*9*t))*t))*gate(t0,t0+.4,.07)*(.7+.3*np.sin(2*np.pi*9*t))*a*.5)
def crickets(a_,b_,a=.03):add(np.sin(2*np.pi*4200*t)*(np.sin(2*np.pi*28*t)>0)*(np.sin(2*np.pi*1.8*t)>.2)*gate(a_,b_,.2)*a)
def snore(t0,a=.12):add(lp(noise,320)*gate(t0,t0+.7,.3)*(.6+.4*np.sin(2*np.pi*23*t))*a*2)
def alarm(a_,b_,a=.07):add(np.sign(np.sin(2*np.pi*1900*t))*(np.sin(2*np.pi*14*t)>0)*gate(a_,b_,.02)*a)
def stampS(t0):thump(t0,.55);add(bp(noise,300,3200)*env(t0,.2,.002,.05)*.3)
def coins(t0,n=5,a=.06):
    for i in range(n):ding(t0+i*.08,1600+((i*397)%700),a)
# accroche
crowd(0,B[0]+1.6,.1,.1);cheer(.05,1.4,.11);whoosh(w1('HUIT',0,1.6)-.12,.35,.1);steps(w1('HUIT',0,1.6),w1('SOIXANTE',0,2)+1.1,.2,.2)
ding(w1('KILOMÈTRES',0,2.7),988,.08);boing(wts('SOIXANTE',2.5)[0],.2);baa(w1('FERMIER',0,4.6)+.05,.04)
for i,f in enumerate([523,659,784]):ding(w1('CLIFF',0,5.7)+i*.09,f,.06)
# Australie, départ, champions
ding(B[1]+.12,880,.07);sweep(w1('AVRIL',1,1),300,700,1.5,.028);crowd(w1('IL',1,2.8)-.1,B[2],.06,.3);steps(w1('IL',1,2.8)-.1,w1('IL',1,2.8)+1.1,.26,.18)
pop_(w1('SYDNEY',1,4.1)-.1,.15);thump(w1('CHAMPIONS',1,5.4)-.2,.4);ding(w1('CHAMPIONS',1,5.4),659,.06)
# patates, pantalon
for i in range(4):thump(w1('POMMES',2,1.1)+i*.17,.16)
pop_(w1('POMMES',2,1.1)-.1,.15);whoosh(w1('PORTE',2,2.2)-.1,.35,.12);stampS(w1('TROUS',2,3.8)-.12);boing(w1('TROUS',2,3.8)+.3,.13)
# moutons
for d in (.25,1.5,2.4,3.5,4.4):baa(B[3]+d,.05)
steps(w1('COURIR',3,1.1)-.1,B[4]-.1,.19,.19);ding(w1('TROIS',3,3.2)-.3,1047,.08);pop_(w1('RACONTE-T-IL',3,4.1),.13)
# départ
crowd(B[4],w1('PROS',4,1.4)+.4,.1,.15);stampS(B[4]+.08);add(bp(noise,500,5000)*env(B[4]+.1,.5,.002,.09)*.35)
tp=w1('PROS',4,1.4)-.4;steps(tp,w1('CLIFF',4,2.4)-.1,.11,.24);whoosh(w1('PROS',4,1.4)+.2,.5,.17)
steps(w1('CLIFF',4,2.4),B[5]-.1,.16,.12);sweep(w1('LOIN',4,5.2)-.1,520,240,.7,.05)
# nuit
crickets(B[5]+.3,w1('REPART',5,5.3)+1.2,.028);sweep(B[5]+.05,600,260,.9,.03)
for d in (0,1.0):snore(w1('FAVORIS',5,1.4)+d,.12)
ta=w1('RÉVEILLE',5,3.6)-.05;alarm(ta,ta+.9,.05);pop_(w1('DEUX',5,4.1)-.1,.17)
steps(w1('REPART',5,5.3),B[6],.19,.18);crickets(w1('REPART',5,5.3)+1,B[6],.02)
# la tête
steps(B[6],B[7],.18,.15);sweep(B[6]+.2,260,620,2.4,.03);snore(w1('PENDANT',6,1.1),.09);cheer(w1('TÊTE',6,3.2)-.12,1.1,.16)
# jour et nuit
steps(B[7],B[8]-.1,.19,.17)
for i in range(6):tick(w1('JOUR',7,1.3)+i*.24,.14)
stampS(w1('PEINE',7,2.7)-.12)
# arrivée
x=B[8]+.05
while x<w1('QUINZE',8,.9)+.5:tick(x,.15);x+=.13
ding(w1('QUINZE',8,.9),1319,.09);crowd(w1('ARRIVE',8,2.2)-.4,w1('PRÈS',8,3.3),.13,.2);cheer(w1('MELBOURNE',8,2.6)-.15,1.3,.16)
sweep(w1('PRÈS',8,3.3),300,760,.8,.035);ding(w1('DEUX',8,3.8),988,.08);stampS(w1('RECORD',8,4.6)-.02)
# prix
coins(w1('GAGNE',9,.2),5,.045);ding(w1('DIX',9,.65),1319,.09);coins(w1('DOLLARS',9,1.1),6,.045)
for i in range(8):pop_(w1('DONNE',9,1.7)+i*.22,.1)
cheer(w1('AUTRES',9,3.3)-.2,.9,.12)
# question
pop_(w1('TOI',10,.2),.15);coins(w1('PLACE',10,.9),3,.035)
for i in range(4):ding(w1('GARDÉ',10,1.8)+i*.1,600+i*110,.045)
pop_(w1("L'ARGENT",10,2.1)+.35,.15)
add(np.sin(2*np.pi*55*t)*env(TOT-1.9,1.7,.01,.5)*.25)
out=out/np.max(np.abs(out))*.7;wavfile.write('audio_h.wav',SR,(np.stack([out,np.roll(out,40)],1)*32767).astype(np.int16));print('audio ok')
