J=open('/home/claude/atelier/jeu.js',encoding='utf-8').read();h=open('/tmp/rue/rue.html',encoding='utf-8').read()
def fn(d,fin):
    global h
    i=J.index(d);j=J.index('\n',J.index(fin,i));a=h.index(d);b=h.index('\n',h.index(fin,a));h=h[:a]+J[i:j]+h[b:]
fn('function PAVX(',"'|pavx';return m}");fn('function RUEX(',"'|rx'+md;return m}");fn('function FINR(m)',"'|finr';return m}")
h=h.replace("PAVX(FINR(std(null,{map:concreteTex,roughness:.9})))","PAVX(std(null,{map:concreteTex,roughness:.9}))");open('/tmp/rue/rue.html','w',encoding='utf-8').write(h)
