# bandeaux de texte transparents
from PIL import Image,ImageDraw,ImageFont
import glob
F=[p for p in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if 'DejaVuSans-Bold.ttf' in p or 'LiberationSans-Bold.ttf' in p][0]
def bande(n,t,s=None,gros=0):
    im=Image.new('RGBA',(1280,720),(0,0,0,0));d=ImageDraw.Draw(im);f=ImageFont.truetype(F,64 if gros else 34)
    w=d.textlength(t,font=f)
    if gros:
        d.text((640-w/2,282),t,font=f,fill=(255,255,255,255),stroke_width=3,stroke_fill=(10,16,30,220));f2=ImageFont.truetype(F,34);w2=d.textlength(s,font=f2);d.text((640-w2/2,372),s,font=f2,fill=(79,227,255,255),stroke_width=2,stroke_fill=(10,16,30,220))
    else:
        d.rounded_rectangle((48,628,48+w+44,684),14,fill=(10,16,30,190));d.rectangle((48,640,54,672),fill=(212,35,122,255));d.text((70,636),t,font=f,fill=(255,255,255,255))
    im.save(f'cap/{n}.png')
bande('00','TGV M — Le Monde','La fusée et l’espace',1)
for i,t in enumerate(['La montée vers l’espace','Le ciel devient noir','En apesanteur','Un astronaute t’accueille','La station spatiale','La coupole','Sortie dans l’espace','Le retour sur Terre','Les parachutes','Amerrissage réussi !']):bande('%02d'%(i+1),t)
bande('99','Le jeu est dans TGVM Studio','Ouvre-le et joue',1)
