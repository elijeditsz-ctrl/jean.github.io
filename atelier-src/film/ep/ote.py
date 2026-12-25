# retire les images gênées par un obstacle dans un plan filmé :  python3 ote.py plan i,j,k-l
import sys,os,json,glob,shutil
D='/home/claude/atelier/film/ep/plans/F_%s/'%sys.argv[1];B=set()
for a in sys.argv[2].split(','):
    x=a.split('-');B|=set(range(int(x[0]),int(x[-1])+1))
m=json.load(open(D+'meta.json'));f=sorted(glob.glob(D+'f*.jpg'));G=[q for i,q in enumerate(f) if i not in B]
for i,q in enumerate(G): os.rename(q,D+'n%05d.jpg'%i)
for q in glob.glob(D+'f*.jpg'): os.remove(q)
for i in range(len(G)): os.rename(D+'n%05d.jpg'%i,D+'f%05d.jpg'%i)
m['n']=len(G);m['ok']=1;json.dump(m,open(D+'meta.json','w'));print(sys.argv[1],len(f),'->',len(G),m)
