# icônes de l'application Android, à partir de l'icône du site
from PIL import Image
import os
S=Image.open('/home/claude/jean.github.io/icon-512.png').convert('RGBA')
for n,t in (('mdpi',48),('hdpi',72),('xhdpi',96),('xxhdpi',144),('xxxhdpi',192)):
    d='res/mipmap-'+n;os.makedirs(d,exist_ok=True)
    S.resize((t,t),Image.LANCZOS).save(d+'/ic_launcher.png')
    g=t*108//48;f=Image.new('RGBA',(g,g),(0,0,0,0));k=int(g*.64);f.alpha_composite(S.resize((k,k),Image.LANCZOS),((g-k)//2,(g-k)//2));f.save(d+'/ic_devant.png')
print(S.size)
