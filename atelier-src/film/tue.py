# arrête un banc (live.py et son navigateur) d'après son port : python3 tue.py 8791
import os,sys,signal
port=sys.argv[1].encode();P={}
for d in os.listdir('/proc'):
    if d.isdigit():
        try:
            st=open('/proc/%s/stat'%d).read().rsplit(')',1)[1].split();P[int(d)]=int(st[1])
        except Exception: pass
R=[]
for q in P:
    try:
        c=open('/proc/%d/cmdline'%q,'rb').read();e=open('/proc/%d/environ'%q,'rb').read()
        if b'live.py' in c and (b'LVPORT='+port+b'\0' in e+b'\0' or (port==b'8790' and b'LVPORT=' not in e)): R.append(q)
    except Exception: pass
i=0
while i<len(R):
    R+=[q for q in P if P[q]==R[i] and q not in R];i+=1
for q in R[::-1]:
    try: os.kill(q,signal.SIGKILL)
    except Exception: pass
print('arrêtés',len(R))
