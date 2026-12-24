# musique originale calculée ici : python3 son2.py durée style sortie.wav
import numpy as np,wave,sys
D=float(sys.argv[1]);st=sys.argv[2];OUT=sys.argv[3];S=44100;n=int(D*S);out=np.zeros((n+S*4,2),np.float32);R=np.random.default_rng(abs(hash(st))%1000 if 0 else sum(map(ord,st)))
C={'ville':(100,[[57,60,64,67],[53,57,60,64],[48,52,55,59],[55,59,62,65]],1,'pluck'),'neige':(72,[[52,55,59,64],[48,52,55,62],[57,60,64,69],[50,54,57,62]],0,'cloche'),'tropique':(104,[[48,52,55,60],[53,57,60,64],[55,59,62,65],[53,57,60,65]],2,'marimba'),'port':(86,[[50,54,57,61],[55,59,62,66],[52,55,59,62],[57,61,64,67]],1,'guitare'),'nature':(68,[[53,57,60,64],[55,59,62,67],[52,55,59,64],[57,60,64,67]],0,'flute')}[st]
bpm,CH,beat,lead=C;b=60/bpm;bar=4*b;f=lambda m:440*2**((m-69)/12)
def put(t,w,g=1,pan=.5):
    i=int(t*S);e=min(len(out),i+len(w))
    if i>=len(out) or i<0:return
    w=w[:e-i];out[i:e,0]+=w*g*np.cos(pan*np.pi/2);out[i:e,1]+=w*g*np.sin(pan*np.pi/2)
T=lambda d:np.arange(int(d*S),dtype=np.float32)/S
def pad(m,d):
    t=T(d+1.6);e=np.clip(t/1.1,0,1)*np.clip((d+1.6-t)/1.6,0,1);w=0
    for k in range(1,7):w=w+np.sin(2*np.pi*f(m)*k*(1+.0011*(k%2*2-1))*t+k)*(.62**k)
    return w*e*(1+.12*np.sin(2*np.pi*.21*t))
def note(m,d,k):
    t=T(d);F=f(m)
    if k=='pluck':return (np.sin(2*np.pi*F*t)+.4*np.sin(4*np.pi*F*t)*np.exp(-t*9)+.2*np.sin(6*np.pi*F*t)*np.exp(-t*14))*np.exp(-t*5)*np.clip(t*300,0,1)
    if k=='cloche':return sum(np.sin(2*np.pi*F*r*t)*a*np.exp(-t*q) for r,a,q in((1,1,2.2),(2.76,.5,3.5),(5.4,.25,6),(.5,.3,1.6)))*np.clip(t*400,0,1)
    if k=='marimba':return (np.sin(2*np.pi*F*t)*np.exp(-t*7)+.35*np.sin(2*np.pi*F*4*t)*np.exp(-t*22))*np.clip(t*600,0,1)
    if k=='guitare':return sum(np.sin(2*np.pi*F*h*t+h)*np.exp(-t*(2.4+h*1.3))/h for h in range(1,9))*np.clip(t*500,0,1)
    v=1+.006*np.sin(2*np.pi*5*t);return (np.sin(2*np.pi*F*t*v)+.12*np.sin(4*np.pi*F*t))*np.clip(t/.09,0,1)*np.clip((d-t)/.18,0,1)*.8
kick=lambda:(lambda t:np.sin(2*np.pi*(46*t+34*(1-np.exp(-t*34))/34*3.2))*np.exp(-t*8.5))(T(.42))
def bruit(d,q,hp=1):
    t=T(d);w=R.normal(size=len(t)).astype(np.float32)
    if hp:w=np.diff(w,prepend=0)
    return w*np.exp(-t*q)
N=int(D/bar)+1
for k in range(N):
    c=CH[k%4];t0=k*bar;entree=t0>=bar*2
    for i,m in enumerate(c):put(t0,pad(m,bar),.030,.25+.17*i)
    put(t0,pad(c[0]-12,bar),.05,.5)
    if lead in('pluck','marimba','guitare','cloche'):
        P=[0,2,1,3,2,1,3,2] if lead!='cloche' else [0,None,2,None,3,None,1,None]
        for j in range(8):
            q=P[(j+k)%8]
            if q is None or (lead=='marimba' and j in(2,5)):continue
            put(t0+j*b/2,note(c[q]+(12 if lead!='guitare' else 0)+(12 if (j+k)%5==4 else 0),1.5 if lead=='cloche' else .9,lead),.075 if lead!='guitare' else .06,.28+.44*((j*3)%4)/3)
    if lead=='flute' and k%2==0:
        for a,q,d in((0,2,1.4),(1.5,3,.9),(2.5,1,1.4)):put(t0+a*b*1.3,note(c[q]+12,d,lead),.055,.45)
    if beat and entree:
        for j in range(4):
            if j%2==0:put(t0+j*b,kick(),.34)
            else:put(t0+j*b,bruit(.16,26),.075,.55)
        for j in range(8):put(t0+j*b/2,bruit(.05,80),.030 if j%2 else .018,.62)
        for j,q in((0,0),(1.5,0),(2.5,2 if beat==1 else 1)):put(t0+j*b,note(c[q]-12,.7,'pluck'),.15)
x=out[:n];t=T(D)[:n]
if st in('port','tropique','nature','neige'):# ambiance : vagues, vent
    w=R.normal(size=n).astype(np.float32);a=.035 if st!='neige' else .02;y=np.empty(n,np.float32);cs=np.cumsum(w);k=60 if st!='neige' else 160;y=np.concatenate([(cs[k:]-cs[:-k])/k,np.zeros(k,np.float32)]);x+=(y*a*7*(.35+.65*np.clip(np.sin(2*np.pi*t/7.3),0,1)**2))[:,None]
g=np.clip(t/1.2,0,1)*np.clip((D-t)/2.6,0,1);x=np.tanh(x*g[:,None]*1.5);x/=np.abs(x).max()/.80
w=wave.open(OUT,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(S);w.writeframes((x*32767).astype('<i2').tobytes());w.close();print(OUT,round(D,1),'s')
