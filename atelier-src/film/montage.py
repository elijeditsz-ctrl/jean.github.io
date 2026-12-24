# assemble les images, les bandeaux et la musique : python3 montage.py images/s sortie.mp4
import subprocess,sys,glob
FPS=int(sys.argv[1]);OUT=sys.argv[2];N=len(glob.glob('espace/f*.jpg'));D=N/FPS
S=[('00',0,3.2),('01',3.6,6.6),('02',7.0,9.6),('03',10,14.2),('04',14.6,16.2),('05',16.7,20.3),('06',20.8,23.4),('07',23.8,28.0),('08',28.4,30.4),('09',30.8,32.6),('10',32.9,D-.2)]
S=[s for s in S if s[1]<D-.3]
c=['ffmpeg','-y','-loglevel','error','-framerate',str(FPS),'-i','espace/f%05d.jpg','-i','son.wav']
for n,_,_ in S:c+=['-loop','1','-t',str(D),'-i',f'cap/{n}.png']
f='[0:v]format=yuv444p,setpts=PTS-STARTPTS[v0]'
for i,(n,a,b) in enumerate(S):f+=f';[{i+2}:v]format=rgba,fade=in:st={a}:d=0.3:alpha=1,fade=out:st={max(a,b-.3)}:d=0.3:alpha=1[c{i}];[v{i}][c{i}]overlay=0:0:enable=\'between(t,{a},{b})\':shortest=0[v{i+1}]'
f+=f';[v{len(S)}]fade=in:st=0:d=0.6,fade=out:st={D-.9}:d=0.9,scale=1920:1080:flags=lanczos,format=yuv420p[v]'
c+=['-filter_complex',f,'-map','[v]','-map','1:a','-t',str(D),'-r','30','-c:v','libx264','-preset','veryfast','-crf','20','-c:a','aac','-b:a','160k','-movflags','+faststart',OUT]
print(N,'images',round(D,1),'s');subprocess.run(c,check=True)
