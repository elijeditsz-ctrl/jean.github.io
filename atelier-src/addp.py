# ajoute une correction au bon endroit : fichier « new » modifié directement, sinon patches.py
import sys,glob
A='/home/claude/atelier/'
def ajoute(P,titre):
    p=A+'patches.py';s=open(p,encoding='utf-8').read();j=open(A+'jeu.js',encoding='utf-8').read();lot=[]
    for o,n in P:
        c=j.count(o)
        if c!=1: print('!! ',c,'fois :',o[:90]);continue
        F=[f for f in glob.glob(A+'new/*.js')+glob.glob(A+'new/early/*.js')+glob.glob(A+'override/*.js') if o in open(f,encoding='utf-8').read()]
        if F: t=open(F[0],encoding='utf-8').read();open(F[0],'w',encoding='utf-8').write(t.replace(o,n));print('module',F[0].split('/')[-1])
        else: lot.append((o,n))
    if lot:
        i=s.rindex(']');s=s[:i]+'# '+titre+'\n'+''.join("(%r,%r),\n"%q for q in lot)+s[i:];open(p,'w',encoding='utf-8').write(s);print('patches',len(lot))
