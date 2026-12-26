# monte le film d'une grande ville à partir de ses plans (vN_jour, vN_rue, vN_gare, vN_nuit…) :  python3 villes_film.py N…
import sys,os,json,re,unicodedata,subprocess
E='/home/claude/atelier/film/ep/';B='/home/claude/atelier/film/';sys.path[:0]=[E,E+'yt/']
import numpy as np,cv2
from PIL import Image,ImageDraw
from episode import source,plein,cal,pose,F,ez,W,H,FPS
NOMS=['Métropole','Port-Azur','Valmont','Bellerive','Hautefort','Valneige','Sable-d’Or','Savane-Royale','Tropica','Lagon-Bleu','Glacebourg','Port-Alizé','Porte-de-l’Ouest','Prairie-Royale','Port-Palétuvier','Altavie','Équatoria','Fort-Ponant','Cap-Boréal','Port-Austral','Port-Levant']
SUB=json.load(open(B+'plans/villes.json',encoding='utf-8'));SUB.update({'Métropole':['La plus grande ville du pays','ville'],'Port-Azur':['La grande ville au bord de l’eau','port'],'Valneige':['La ville de la neige','neige'],'Tropica':['La ville sous les tropiques','tropique']})
# un plan de la région par ville (déjà tourné pour la série) : ville → (plan, texte)
EXTRA={0:('lev','La SYMPHOR n° 1'),1:('mer','Au large'),2:('ours','Dans la forêt'),3:('v3_x','La gare du TGV M'),4:('v4_x','L’aéroport'),5:('loup','Dans la montagne'),6:('tgvB','Le TGV'),7:('savane','Dans la savane'),8:('jaguar','Dans la jungle'),9:('corail','Au fond du lagon'),10:('v10_x','Les aurores boréales'),11:('yacht','Dans la baie'),12:('tgvA','Le TGV'),13:('cerf','Dans la prairie'),14:('v14_x','Dans la mangrove'),15:('camp','Une nuit au camp'),16:('singe','Dans la jungle'),17:('cargo','Au large'),18:('v18_x','Les ours polaires'),19:('paquebot','Au large'),20:('requin','Sous la mer')}
LAB={'jour':'','monu':'','rue':'Le centre-ville','gare':'La gare','mairie':'La mairie','soir':'Le soir','nuit':'La nuit'}
def slug(t): return re.sub(r'[^A-Za-z0-9]+','-',unicodedata.normalize('NFD',t).encode('ascii','ignore').decode()).strip('-')
MONU={int(a):b.replace('\\u2019','’') for a,b in re.findall(r"  M\[(\d+)\]=\{.*?\bn:'([^']+)'",open('/home/claude/atelier/new/97j_monuments.js',encoding='utf-8').read())}
def titre(a,b,y=None):
    im=Image.new('RGBA',(W,360),(0,0,0,0));d=ImageDraw.Draw(im);d.text((W/2,120),a,font=F(136),fill=(255,255,255,255),anchor='mm',stroke_width=8,stroke_fill=(9,13,24,235));d.text((W/2,244),b,font=F(54),fill=(79,227,255,255),anchor='mm',stroke_width=5,stroke_fill=(9,13,24,235));return cal(im,0,H/2-190 if y is None else y)
def bande(t):
    f=F(48);w=int(f.getlength(t))+76;im=Image.new('RGBA',(w,86),(0,0,0,0));d=ImageDraw.Draw(im);d.rounded_rectangle((0,0,w-1,85),20,fill=(9,13,24,190));d.rounded_rectangle((0,18,8,68),4,fill=(212,35,122,255));d.text((38,43),t,font=f,fill=(255,255,255,255),anchor='lm');return cal(im,64,H-64-86)
def film(ci,ordre,durees,sortie=None):
    n=NOMS[ci];X=.45;S=[source('L:'+EXTRA[ci][0] if q=='x' else 'L:v%d_%s'%(ci,q)) for q in ordre];st=[];t=0
    for d in durees: st.append(t);t+=d-X
    tot=t+X;mo=ordre[0]=='monu';T0=titre(n,SUB.get(n,['',''])[0],H-400 if mo else None);MO=bande(MONU[ci]) if mo else None;BA=[bande(EXTRA[ci][1]) if q=='x' else bande(LAB[q]) if LAB[q] else None for q in ordre];o=sortie or E+'out/villes/%s-TGVM-3.8.mp4'%slug(n);os.makedirs(os.path.dirname(o),exist_ok=True);wv=o+'.wav'
    subprocess.run([sys.executable,B+'son2.py','%.2f'%tot,SUB.get(n,['','ville'])[1],wv],check=True,cwd=B,stdout=subprocess.DEVNULL)
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s','%dx%d'%(W,H),'-r',str(FPS),'-i','-','-i',wv,'-map','0:v','-map','1:a','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-g','60','-c:a','aac','-b:a','160k','-ar','48000','-ac','2','-movflags','+faststart','-t','%.3f'%tot,o],stdin=subprocess.PIPE)
    CL=np.array([min(255,int(255*(x/255.)**(1/1.36)*1.04)) for x in range(256)],np.uint8);CS=np.array([min(255,int(255*(x/255.)**(1/1.22)*1.03)) for x in range(256)],np.uint8)   # la nuit : un peu plus claire à l'écran
    def halo(a):   # lueur des lumières (teintes chaudes seulement, pas la neige) : calculée au quart de la taille
        g=cv2.resize(a,(W//4,H//4),interpolation=cv2.INTER_AREA);m=cv2.convertScaleAbs(cv2.subtract(g[:,:,2],g[:,:,0]),alpha=6);g=cv2.multiply(cv2.subtract(g,(46,46,46,0)),cv2.merge([m,m,m]),scale=1/255.);g=cv2.addWeighted(cv2.GaussianBlur(g,(0,0),2.2),1.1,cv2.GaussianBlur(g,(0,0),11),1.5,0);return cv2.add(a,cv2.resize(g,(W,H),interpolation=cv2.INTER_LINEAR))
    def plan(i,u): s=S[i];r=plein(s.get(min(s.dur,u*min(1.,s.dur/durees[i]))));return halo(cv2.LUT(r,CL)) if ordre[i]=='nuit' or (ordre[i]=='monu' and ci==18) else cv2.LUT(r,CS) if ordre[i]=='monu' and ci in (5,10) else r
    for k in range(int(tot*FPS)):
        t=k/FPS;i=max(0,sum(a<=t for a in st)-1);u=t-st[i];fr=plan(i,u)
        fr=cv2.addWeighted(plan(i-1,t-st[i-1]),1-ez(u/X),fr,ez(u/X),0) if i and u<X else fr.copy()
        if i==0:
            q=min(ez((t-.4)/.5),ez(((3.7 if mo else durees[0]-.7)-t)/.5))
            if q>0: pose(fr,T0,q,0,(1-ez((t-.4)/.6))*36)
            if mo:
                q=min(ez((t-3.8)/.35),ez((durees[0]-.5-t)/.35))
                if q>0: pose(fr,MO,q,(1-q)*-24,0)
        elif BA[i]:
            q=min(ez((u-.6)/.35),ez((durees[i]-.5-u)/.35))
            if q>0: pose(fr,BA[i],q,(1-q)*-24,0)
        q=min(1,t/.6,(tot-t)/.9);ff.stdin.write(np.ascontiguousarray(cv2.convertScaleAbs(fr,alpha=max(0,q)) if q<1 else fr).tobytes())
    ff.stdin.close();ff.wait();os.remove(wv);print(n,round(tot,1),'s',os.path.getsize(o)//1048576,'Mo',flush=True);return o
if __name__=='__main__':
    for a in sys.argv[1:]:
        c=int(a)
        if c==0: film(0,['jour','rue','mairie','gare','soir','nuit'],[7.2,7,6.6,6.6,6.6,8.4])
        else: film(c,['jour','rue','gare','nuit'],[7.4,7.2,6.8,8.2])
