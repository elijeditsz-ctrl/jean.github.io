import sys;from PIL import Image
fs=sys.argv[2:];ims=[Image.open(f) for f in fs];W,H=ims[0].width//2,ims[0].height//2;cols=2;rows=(len(ims)+1)//2
c=Image.new('RGB',(W*cols,H*rows))
for i,im in enumerate(ims):c.paste(im.convert('RGB').resize((W,H)),((i%2)*W,(i//2)*H))
c.save(sys.argv[1],quality=85)
