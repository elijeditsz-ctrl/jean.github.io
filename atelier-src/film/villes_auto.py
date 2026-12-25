# films de 25 à 30 s pour les autres grandes villes :  LVPORT=8791 python3 villes_auto.py [plans|film|tout] numéros…
import sys,os,json,subprocess,re,unicodedata,glob
B='/home/claude/atelier/film/';sys.path.insert(0,'/home/claude/atelier')
JS=r'''(()=>{const ci=%d,C=CITIES[ci],T=C.town,G=C.grid,X=T.x,Y=T.y,g=gH(X,Y),S=[],pr=(V,v)=>{let b=0;for(let i=1;i<V.length;i++)if(Math.abs(V[i]-v)<Math.abs(V[b]-v))b=i;return b};
const D=Math.min(3600,T.w*.42),k=pr(G.VX,X),j=pr(G.HY,Y);
/* 1. la ville vue du ciel */S.push({k:'v1',s:6,h:10.4,p0:[X-D*.80,g+560,Y-D*.78],p1:[X-D*.62,g+470,Y-D*.74],t0:[X,g+110,Y],t1:[X+60,g+100,Y],fov:40,cs:1500,n:14});
/* 2. une rue du centre */{let kk=k,jj=j-2;for(const[a,b] of[[1,-2],[-1,-2],[2,-3],[-2,-3],[1,1],[-1,1],[3,-1]])if(G.hasV[k+a]&&G.hasV[k+a][j+b]&&G.hasV[k+a][j+b+1]){kk=k+a;jj=j+b;break}const x=G.VX[kk],y=G.HY[jj];S.push({k:'v2',s:4.8,h:11.2,p0:[x+1.6,5.2,y+20],p1:[x+1.2,5.5,y+38],t0:[x-5,10,y+220],t1:[x-5,10.5,y+238],fov:52,cs:60,n:20,u:[0,.25,.5,.75,1]})}
/* 3. la mairie */{const p=INTX.byKind('mairie').find(q=>q.city===ci);if(p){const a=INTX.toW(p,15,-48),b=INTX.toW(p,27,-44),t=INTX.toW(p,-3,4),u=INTX.toW(p,2,4),z=p.y0;S.push({k:'v3',s:4.8,h:12.4,p0:[a[0],z+7.6,a[1]],p1:[b[0],z+7.2,b[1]],t0:[t[0],z+9,t[1]],t1:[u[0],z+9,u[1]],fov:50,cs:70,pl:INTX.toW(p,0,-20),n:22,u:[0,.25,.5,.75,1]})}}
/* 4. la gare centrale et ses trains */{const L=STATIONS.filter(s=>s.city===ci&&!s.mag&&!s.priv),st=L.find(s=>/Centrale/.test(s.name))||L[0];if(st){const a=axeGare(st,-150,-250),b=axeGare(st,-120,-190),t=axeGare(st,10,40),z=gH(st.x,st.y);S.push({k:'v4',s:5,h:9.4,p0:[a[0],z+96,a[1]],p1:[b[0],z+78,b[1]],t0:[t[0],z+10,t[1]],t1:[t[0],z+10,t[1]],fov:46,cs:400,n:26})}}
/* 5. le soir */S.push({k:'v5',s:5.4,h:19.2,p0:[X+D*.70,g+330,Y+D*.86],p1:[X+D*.58,g+300,Y+D*.90],t0:[X-80,g+130,Y-200],t1:[X-120,g+130,Y-200],fov:40,cs:1500,n:14});
/* 6. la nuit */S.push({k:'v6',s:5,h:21.6,p0:[X-900,g+230,Y+1500],p1:[X-760,g+210,Y+1430],t0:[X+60,g+90,Y],t1:[X+80,g+90,Y],fov:46,cs:900,n:14});
return JSON.stringify(S)})()'''
V={3:'Valmont'}
def noms():
    from lv import call
    return {i:n for i,n in enumerate(json.loads(call(c='ev',code='JSON.stringify(CITIES.map(c=>c.name))')))}
def slug(t): return re.sub(r'[^A-Za-z0-9]+','-',unicodedata.normalize('NFD',t).encode('ascii','ignore').decode()).strip('-')
SUB=json.load(open(B+'plans/villes.json',encoding='utf-8')) if os.path.exists(B+'plans/villes.json') else {}
def plans(ci):
    open(B+'plans/auto_%d.js'%ci,'w',encoding='utf-8').write(JS%ci);json.dump({'v1':'','v2':'Le centre-ville','v3':'La mairie','v4':'La gare centrale','v5':'Le soir','v6':'La nuit'},open(B+'plans/auto_%d.txt'%ci,'w',encoding='utf-8'),ensure_ascii=False)
    subprocess.run([sys.executable,B+'ville.py','auto_%d'%ci],check=True)
def film(ci,nom):
    q=SUB.get(nom,['','ville']);o=B+'%s-TGVM-3.7.mp4'%slug(nom);subprocess.run([sys.executable,B+'monter.py','auto_%d'%ci,q[1],nom,q[0] or 'TGV M — Le Monde',o],check=True);return o
if __name__=='__main__':
    N=noms();m=sys.argv[1]
    for a in sys.argv[2:]:
        c=int(a)
        if m in('plans','tout'): plans(c)
        if m in('film','tout'): print(film(c,N[c]),flush=True)
