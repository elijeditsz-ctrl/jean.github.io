# film « La nature » en 1080p, à partir des plans d'animaux et de paysages :  python3 nature.py sortie.mp4 [secondes à montrer…]
import sys,os,json,subprocess,wave
import numpy as np,cv2
E='/home/claude/atelier/film/ep/';B='/home/claude/atelier/film/';sys.path.insert(0,E);cv2.setNumThreads(1)
from episode import Suite,Video,plein,cal,pose,F,ez,W,H
from PIL import Image,ImageDraw
FPS=30;X=.5
# plan, durée à l'écran, texte
PL=[('nature/n2',5.0,'Les forêts de montagne'),('L:cerf',4.6,'Les biches, les cerfs et les élans'),('L:ours',4.2,'L’ours et son petit'),('L:loup',4.8,'La meute dans la neige'),('nature/n3',4.2,'Une des 23 cascades'),
('L:jaguar',4.2,'Le jaguar de la jungle'),('L:singe',4.4,'Les singes et l’agouti'),('nature/n4',4.4,'Les dunes de Sable-d’Or'),('L:savane',5.4,'Girafes, zèbres et éléphants'),('L:lion',4.4,'Les lions'),
('L:soir',4.6,'Le soir au bord de l’eau'),('L:corail',4.2,'Le récif de corail'),('L:tortue',4.2,'La tortue marine'),('L:raie',4.0,'La raie léopard'),('L:requin',5.0,'Le requin-marteau')]
class Photo:
    # une image fixe, avec un lent mouvement avant
    def __init__(s,f,d,cx=.52,cy=.48,z0=1.0,z1=1.075): s.a=cv2.resize(cv2.imread(f),(W,H),interpolation=cv2.INTER_CUBIC);s.dur=d;s.p=(cx*W,cy*H,z0,z1)
    def get(s,t): cx,cy,a,b=s.p;z=a+(b-a)*t/s.dur;return cv2.warpAffine(s.a,np.float32([[z,0,cx-cx*z],[0,z,cy-cy*z]]),(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
def src(q):
    if q=='L:soir': return Photo(E+'plans/F_soir/k0.jpg',4.6)
    if q.startswith('L:'):
        d=E+'plans/F_'+q[2:]
        if os.path.exists(d+'/g.mp4'): return Video(d+'/g.mp4')
        m=json.load(open(d+'/meta.json'));return Suite(d,m['n'],m['ips'])
    return Video(B+'kf/'+q+'.mp4')
def bandeau(t):
    f=F(48);w=int(f.getlength(t))+86;im=Image.new('RGBA',(w,92),(0,0,0,0));d=ImageDraw.Draw(im);d.rounded_rectangle((0,0,w-1,91),22,fill=(9,13,24,195));d.rounded_rectangle((0,18,9,73),4,fill=(212,35,122,255));d.text((40,46),t,font=f,fill=(255,255,255,255),anchor='lm');return cal(im,72,H-168)
def titre(a,b):
    im=Image.new('RGBA',(W,420),(0,0,0,0));d=ImageDraw.Draw(im);d.text((W/2,120),a,font=F(150),fill=(255,255,255,255),anchor='mm',stroke_width=8,stroke_fill=(9,13,24,235));d.text((W/2,250),b,font=F(58),fill=(79,227,255,255),anchor='mm',stroke_width=5,stroke_fill=(9,13,24,225));return cal(im,0,H/2-190)
PL=[p for p in PL if not p[0].startswith('L:') or os.path.exists(E+'plans/F_'+p[0][2:]+'/meta.json') or os.path.exists(E+'plans/F_'+p[0][2:]+'/g.mp4')]
def main(out,vus):
    S=[(src(q),d,bandeau(t)) for q,d,t in PL];st=[];t=0
    for s,d,b in S: st.append(t);t+=d-X
    TOT=t+X+2.4;tit=titre('La nature','TGV M — Le Monde');fin=titre('TGV M — Le Monde','À toi d’explorer')
    def plan(i,u):
        s,d,b=S[i];k=min(1.,s.dur/(d+.01));return plein(s.get(min(s.dur,u*k)))
    def im(t):
        i=max(0,sum(a<=t for a in st)-1);u=t-st[i];n=len(S)
        if i==n-1 and u>S[i][1]: fr=plan(i,S[i][1]).copy()
        else: fr=plan(i,u)
        if i and u<X: fr=cv2.addWeighted(plan(i-1,t-st[i-1]),1-ez(u/X),fr,ez(u/X),0)
        else: fr=fr.copy()
        if i==0:
            o=min(ez((u-.3)/.5),ez((3.4-u)/.5))
            if o>0: fr=cv2.convertScaleAbs(fr,alpha=1-.25*o);pose(fr,tit,o,0,(1-ez((u-.3)/.6))*36)
            o=min(ez((u-3.5)/.3),ez((S[0][1]-.1-u)/.3))
            if o>0: pose(fr,S[0][2],o)
        else:
            d=S[i][1];o=min(ez((u-.55)/.35),ez((d-.45-u)/.35))
            if o>0: pose(fr,S[i][2],o,(1-ez((u-.55)/.45))*-40)
        a=t-(st[-1]+S[-1][1]-.4)
        if a>0: o=ez(a/.5);fr=cv2.convertScaleAbs(fr,alpha=1-.45*o);pose(fr,fin,o,0,(1-o)*40)
        o=min(1,t/.5,(TOT-t)/.7)
        return cv2.convertScaleAbs(fr,alpha=max(0,o)) if o<1 else fr
    if vus:
        L=[cv2.resize(im(v),(640,360),interpolation=cv2.INTER_AREA) for v in vus]
        while len(L)%3: L.append(L[0]*0)
        cv2.imwrite('/tmp/nature.jpg',np.vstack([np.hstack(L[i:i+3]) for i in range(0,len(L),3)]));print(round(TOT,1));return
    wv=E+'out/nature.wav';os.makedirs(E+'out',exist_ok=True);subprocess.run([sys.executable,B+'son2.py','%.2f'%TOT,'nature',wv],check=True,cwd=B,stdout=subprocess.DEVNULL)
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s','%dx%d'%(W,H),'-r',str(FPS),'-i','-','-i',wv,'-map','0:v','-map','1:a','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-g','60','-c:a','aac','-b:a','160k','-ar','48000','-movflags','+faststart','-t','%.3f'%TOT,out],stdin=subprocess.PIPE)
    for i in range(int(TOT*FPS)): ff.stdin.write(np.ascontiguousarray(im(i/FPS)).tobytes())
    ff.stdin.close();ff.wait();os.remove(wv);print(out,round(TOT,1),'s',os.path.getsize(out)//1024,'Ko')
if __name__=='__main__': main(sys.argv[1],[float(v) for v in sys.argv[2:]])
