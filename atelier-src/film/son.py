# musique douce + grondement du décollage pour le film de l'espace (aucun morceau existant : tout est calculé ici)
import numpy as np,wave,sys
D=float(sys.argv[1]);S=44100;n=int(D*S);t=np.arange(n,dtype=np.float32)/S;out=np.zeros((n,2),np.float32);R=np.random.default_rng(7)
ac=[[57,60,64,71],[53,60,65,69],[48,55,64,67],[55,59,62,66]];L=6.0
def f(m):return 440*2**((m-69)/12)
for k in range(int(D/L)+1):
    a=int(k*L*S);b=min(n,int((k*L+L+2.2)*S))
    if a>=n:break
    q=np.arange(b-a,dtype=np.float32)/S;env=np.clip(q/1.6,0,1)*np.clip((L+2.2-q)/2.2,0,1)
    for i,m in enumerate(ac[k%4]):
        for d,p in((-.6,.35),(.6,.65)):
            w=np.sin(2*np.pi*(f(m)+d)*q)+.35*np.sin(4*np.pi*(f(m)+d)*q+.5)+.12*np.sin(6*np.pi*f(m)*q)
            out[a:b,0]+=w*env*.045*(1-p);out[a:b,1]+=w*env*.045*p
    m=ac[k%4][0]-12;out[a:b]+=(np.sin(2*np.pi*f(m)*q)*env*.07)[:,None]
    for j in range(16):# petites notes claires
        s=a+int(j*L/16*S)
        if s>=n:break
        e=min(n,s+int(1.4*S));g=np.arange(e-s,dtype=np.float32)/S;m=ac[k%4][[0,2,1,3][j%4]]+24;w=np.sin(2*np.pi*f(m)*g)*np.exp(-g*3.4)*.035*(1 if j%4 else 1.5);p=.3+.4*((j*7)%5)/4;out[s:e,0]+=w*(1-p);out[s:e,1]+=w*p
T0,T1=float(sys.argv[2]),float(sys.argv[3])# décollage
z=R.normal(size=n).astype(np.float32);c=np.cumsum(z);k=1200;lp=(c[k:]-c[:-k])/k;lp=np.concatenate([lp,np.zeros(k,np.float32)]);lp/=np.abs(lp).max()+1e-6;env=np.clip((t-T0)/1.2,0,1)*np.clip((T1-t)/3.5,0,1);out+=(lp*env*.55)[:,None]
g=np.clip(t/1.5,0,1)*np.clip((D-t)/2.5,0,1);out*=g[:,None];out/=max(1e-6,np.abs(out).max())/.82
w=wave.open('son.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(S);w.writeframes((out*32767).astype('<i2').tobytes());w.close();print('son',D)
