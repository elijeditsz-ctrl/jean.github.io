import cv2,glob,sys,os,numpy as np
D='/home/claude/atelier/film/ep/plans/';out=sys.argv[1];A=[];u=float(sys.argv[3]) if len(sys.argv)>3 else .5
for q in sys.argv[2].split(','):
    f=sorted(glob.glob(D+'F_v%s/f*.jpg'%q));g=D+'F_v%s/g.mp4'%q;a=None
    if os.path.exists(g): v=cv2.VideoCapture(g);v.set(1,int(v.get(7)*u));a=v.read()[1]
    elif f: a=cv2.imread(f[int(len(f)*u)])
    if a is None: print('manque',q);continue
    a=cv2.resize(a,(960,540),interpolation=cv2.INTER_AREA);cv2.putText(a,q,(10,40),0,1.1,(0,255,255),3);A.append(a)
if len(A)%2: A.append(np.zeros_like(A[0]))
if A: cv2.imwrite(out,np.vstack([np.hstack(A[k:k+2]) for k in range(0,len(A),2)]))
