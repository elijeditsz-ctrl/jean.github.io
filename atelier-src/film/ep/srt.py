# sous-titres .srt d'un épisode ou de la grande vidéo
import sys,json
E='/home/claude/atelier/film/ep/';sys.path.insert(0,E)
from episode import horaire,morceaux
from textes import T
def hms(t): t=max(0,t);h=int(t//3600);m=int(t%3600//60);s=t%60;return '%02d:%02d:%02d,%03d'%(h,m,int(s),int(round((s-int(s))*1000))%1000)
def lignes(n,dec=0.):
    st,d,cu,g=horaire(n);L=[]
    for i,x in enumerate(T[n][2]):
        M=morceaux(x);tl=sum(len(q) for q in M);t=st[i]
        for q in M: dd=d[i]*len(q)/tl;L.append((t+dec,t+dd+dec,q.strip()));t+=dd
    return L
def ecrit(f,L): open(f,'w',encoding='utf-8').write('\n'.join('%d\n%s --> %s\n%s\n'%(i+1,hms(a),hms(b),t) for i,(a,b,t) in enumerate(L)))
if __name__=='__main__':
    for n in range(1,26): ecrit(E+'out/Episode-%02d.srt'%n,lignes(n))
    print('ok')
