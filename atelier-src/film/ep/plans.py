# LIB : plans réutilisables (js = décor, cam = caméra, av = à chaque image, ips, s = durée, g = monde figé avec profondeur)
LIB={}
def L(k,js,cam=None,**o):
    d=dict(js=js,s=8,ips=12);d.update(o)
    if cam: d['cam']=cam
    LIB[k]=d
# ---------- en ville, à pied
L('telA',"return TELF(53290,5556,2.9,{h:12.6})",ips=10,s=9)
L('telB',"return TELF(53362.8,5500,2.5,{h:14.5,s:-1})",ips=10,s=9)
L('telC',"return TELF(53268,5548,2.7,{h:18.5,s:-1})",ips=10,s=9)
L('foule',"AI.pos(53205,5380,1.57,{h:12.8,n:40,ch:400,moi:false});const r=AI.foule(1,53212,5380,24,{L:'30,12,W'});REG.sim(10,.05);return r","AI.va([53207.4,5.6,5338, 53212.6,2.7,5394],[53207.4,5.2,5354, 53212.6,2.9,5410],50,50)",s=8)
L('marche',"AI.pos(53362.8,5480,1.57,{h:12.8,n:30,ch:400,z:.7});return 1",None,av="()=>AI.marche(0)",s=9)
L('course',"AI.pos(53212.8,5458,1.57,{h:15,n:30,ch:400,z:.72});return 1",None,av="()=>AI.marche(1)",s=8)
L('vues',"AI.pos(53212.8,5590,1.57,{h:13.4,n:30,ch:400,z:.7});return 1",None,av="(u,t)=>{AI.marche(0);const k=t<2.6?0:t<5.2?1:2;if(k===1){ME.PL.fp=true;window.__camFn=null}else if(k===2){ME.PL.fp=false;REG.ME3V(true);window.__camFn=window.__camFn||AI.per({a0:-.35,a1:-.1,d0:7,d1:6,h0:3.4,lh:2.6,f:44,lin:1})}}",s=8.5)
L('presente',"AI.pos(53296,5560,2.9,{h:12.4,n:30,ch:300});return 1","AI.per({a0:-.5,a1:.35,d0:9,d1:6.6,h0:3.4,h1:3.1,lh:2.7,f:40})",ips=10)
L('tour360',"AI.pos(53256,5550,1.4,{h:16.8,n:30,ch:300});return 1","AI.per({a0:-1.6,a1:1.5,d0:11,d1:8.5,h0:4.2,h1:3.4,lh:2.6,f:42})",ips=12)
L('traverse',"AI.pos(53212.8,5546,1.57,{h:13,n:60,ch:400});return 1","AI.va([53196,7.6,5540, 53214,2.4,5572],[53200,6.4,5546, 53216,2.4,5580],54,60)",av="(u,t)=>{t>.8?AI.marche(0):AI.stop()}",s=9)

# ---------- intérieurs (caméra cadrée toute seule)
L('cafe',"return AI.sal('cafe',3,0,[.14,.12,5.2],[.72,.8,1.8],[.34,.16,4.6],[.66,.8,1.8],{fov:66})",ips=10)
L('resto',"return AI.sal('restaurant',2,0,[.12,.1,5.4],[.75,.8,1.6],[.34,.14,4.8],[.66,.8,1.6],{fov:68,t:13})",ips=10)
L('magasin',"return AI.sal('mode',2,0,[.2,.1,5.4],[.75,.8,2],[.45,.14,4.8],[.6,.8,2],{fov:68})",ips=10)
L('epicerie',"return AI.sal('epicerie',2,0,[.14,.1,5.4],[.75,.8,2],[.4,.14,4.8],[.6,.8,2],{fov:68})",ips=10)
L('hopital',"return AI.sal('hopital',0,0,[.12,.12,6],[.7,.75,1.6],[.35,.16,5],[.66,.75,1.6],{fov:64})",ips=10)
L('hotel',"return AI.sal('hotel',0,0,[.12,.1,5.4],[.72,.85,2.6],[.46,.1,5],[.5,.9,3],{fov:66})",ips=10)
L('hall',"return AI.sal('gare',0,0,[.3,.1,8],[.52,.95,5],[.4,.1,7],[.52,.95,5.4],{fov:62})",ips=10)
L('immeuble',"return AI.sal(()=>IM(20,1),0,0,[.14,.1,5.2],[.70,.85,2.2],[.46,.1,4.6],[.5,.9,2.6],{fov:72})",ips=10)
L('mairie',"return AI.sal('mairie',0,0,[.12,.1,6],[.7,.8,2],[.36,.14,5],[.6,.8,2],{fov:66})",ips=10)
L('bureau',"return AI.sal('tour',0,0,[.12,.1,6],[.75,.8,2],[.36,.14,5],[.62,.8,2],{fov:64})",ips=10)
L('bijou',"return AI.sal('bijouterie',1,0,[.14,.1,5.2],[.72,.8,2],[.36,.14,4.6],[.62,.8,2],{fov:68})",ips=10)

# ---------- voitures
L('voiture',"return CELROUTE('camp',55)","AI.obj(()=>CELO(),{a0:.95,a1:.55,d0:15,d1:12,h0:4.4,h1:3.2,lh:1.4,f:44})",av="(u,t)=>CELV()",s=9)
L('conduite',"return CELROUTE('ville',40,1)","AI.obj(()=>CELO(),{a0:3.0,a1:3.3,d0:15,d1:13,h0:5.6,h1:4.8,lh:2,av:8,f:50})",av="(u,t)=>CELV()",s=9)
L('volant',"return CELROUTE('ville2',40,2)",None,av="(u,t)=>{CELV();yawOff=.14*Math.sin(t*.7)}",s=8)
L('celeste',"return CELROUTE('expo',0)","AI.obj(()=>CELO(),{a0:.35,a1:1.7,d0:13,d1:11,h0:3.4,h1:4.2,lh:1.5,f:42})",s=9,ips=8)
L('bus',"const r=SUI(2,{ty:'bus',city:1,t:13,a:-.2,d:25,h:5.4,lh:3,f:46});for(let i=0;i<14;i++){SUIV();REG.sim(1,.04)}return r",None,av="SUIV",s=8)
# ---------- trains
L('tgv',"return TRX(FOLLOW[0],320,150,{h:16.4})","TRC({fw:120,sd:30,h:3,la:-10,lh:5,f:50},{fw:-10,sd:30,h:3,la:40,lh:5})",av="TRV",s=8,ips=15)
L('quai',"return QUAIP(0)","QUAIC(0)",s=9)

# ---------- SYMPHOR : dehors
EXT="return TRX(SYMX(),%d,%d,{h:%s,l:%d,b:%d,s:%d})"
L('symA',EXT%(300,120,'10.2',0,0,269200),"TRC({fw:46,sd:34,h:7,la:20,lh:4,f:44},{fw:30,sd:-30,h:9,la:26,lh:4})",av="TRV",s=9)
L('symB',EXT%(300,140,'17.9',0,0,338800),"TRC({fw:26,sd:30,h:3,la:40,lh:4.4,f:46},{fw:8,sd:26,h:4,la:60,lh:4})",av="TRV",s=9)
L('symC',EXT%(200,90,'14',0,0,188350),"TRC({fw:-6,sd:22,h:4.6,la:60,lh:4.2,f:44},{fw:-60,sd:22,h:4.6,la:114,lh:4.2})",av="TRV",s=9)
L('lev',EXT%(650,240,'12',1,0,650700),"TRC({fw:50,sd:30,h:5,la:20,lh:4,f:50},{fw:34,sd:24,h:3,la:40,lh:4})",av="TRV",s=9,ips=15)
L('boost',EXT%(930,300,'12.5',1,1,650250),"TRC({fw:64,sd:36,h:9,la:20,lh:4,f:52},{fw:36,sd:28,h:4,la:40,lh:4})",av="TRV",s=9,ips=15)
L('boost2',"return TRX(SYMX(),930,400,{h:19.2,l:1,b:1})","TRC({fw:-130,sd:26,h:16,la:20,lh:6,f:54},{fw:-84,sd:21,h:10,la:10,lh:6})",av="TRV",s=8,ips=15)
L('boost3',"return TRX(SYMX(),930,360,{h:11,l:1,b:1,no:2})","TRC({fw:190,sd:210,h:90,la:140,lh:4,f:44},{fw:90,sd:190,h:70,la:160,lh:4})",av="TRV",s=8,ips=15)
# ---------- SYMPHOR et TGV M : dedans
L('symI1',"return DANS(SYMX(),1,[-15,0,0],[6,0,.25],{d:0,v:260,s:269000})",None,av="DANV",s=8,ips=10)
L('symI2',"return DANS(SYMX(),2,[-15,0,0],[4,0,-.2],{d:1,v:300,h:17,s:338700})",None,av="DANV",s=8,ips=10)
L('symI3',"return DANS(SYMX(),3,[-15,0,0],[4,0,.2],{d:0,v:300,s:577500})",None,av="DANV",s=8,ips=10)
L('symBin',"return DANS(SYMX(),2,[-14,0,0],[2,0,.1],{d:1,l:1,b:1,k:930,v:480,h:21,p:.12,s:650400})",None,av="DANV",s=8,ips=10)
L('suite1',"return DANS(SYMX(),1,[-16,.4,0],[2,.2,.3],{d:0,suite:1,v:200,h:17.6,s:430500})",None,av="DANV",s=8,ips=10)
L('suite2',"return DANS(SYMX(),1,[14,.2,3.0],[-4,0,3.3],{d:1,suite:1,v:200,h:18.6,s:338700})",None,av="DANV",s=8,ips=10)
L('suite3',"return DANS(SYMX(),2,[-15,0,0],[3,0,-.2],{d:0,suite:1,v:240,s:122800})",None,av="DANV",s=8,ips=10)
L('couloir',"return DANS(FOLLOW[0],5,[-16,0,0],[14,0,0],{d:0,h:15,v:260,s:430500})",None,av="DANV",s=9,ips=10)
L('etage',"return DANS(FOLLOW[0],5,[-15,0,0],[8,0,.3],{d:1,h:16,v:260,s:523000})",None,av="DANV",s=8,ips=10)
L('bar',"return DANS(FOLLOW[0],3,[-15,0,0],[4,0,-.25],{d:1,h:12,v:180,s:188300})",None,av="DANV",s=8,ips=10)
L('cabine',"return DANS(FOLLOW[0],0,[0,0,0],[13,0,0],{d:1,h:10,v:260,s:650400})",None,av="DANV",s=8,ips=10)
L('cabineV',"return DANS(FOLLOW[0],0,[15.6,0,0],[15.8,0,0],{d:1,h:17.6,v:300,k:320,s:650300})",None,av="DANV",s=9,ips=15)
# ---------- le TGV M dehors
L('tgvA',"return TRX(FOLLOW[0],320,170,{h:9.8,s:430500})","TRC({fw:56,sd:38,h:9,la:20,lh:4,f:46},{fw:34,sd:28,h:5,la:40,lh:4})",av="TRV",s=9)
L('tgvB',"return TRX(FOLLOW[0],320,200,{h:18.3,s:523000})","TRC({fw:150,sd:170,h:70,la:140,lh:4,f:44},{fw:70,sd:150,h:52,la:160,lh:4})",av="TRV",s=9)
# ---------- la villa et les îles
L('villa',"return AI.vpos(-20,-60,16)","AI.vil([130,-88,46],[-14,0,9],[124,92,42],[-14,0,9],50)",s=9,g=1,cles=6)
L('villaP',"return AI.vpos(-20,-60,17.4)","AI.vil([60,50,8],[-20,0,9],[40,64,7],[-20,0,9],58)",s=8,g=1,cles=6)

# ---------- vie de tous les jours
L('dort',"return DORT()",s=9,ips=10)
L('piscine',"const a=EWP(96,-40);return NAG(a[0],a[1],-2.2,{v:4,h:12.6,k:50,d:13,h0:5.4,h1:4,lh:.6})",s=8)
L('nage',"return NAG(37990,9500,-2.0,{v:5,k:70,h:16.4})",s=9)
L('boit',"return BOIT('coco',38172,9894,2.0,{h:17.4})",av="BOITV",s=8,ips=12)
L('camp',"return CAMP()",s=9)
# ---------- en l'air
L('avionE',"const r=AVI(0,{a:.9,d:90,h:16,lh:6,f:46,t:9.6,pd:260});window.__av0=window.__suiv[0];return r","AI.obj(()=>({x:__av0.wx,y:__av0.wz,h:__av0.wy,hd:__av0.wa}),{a0:.95,a1:.5,d0:88,d1:74,h0:18,h1:12,lh:6,f:46,cs:120})",s=8,g=1,cles=5)
L('cabAv1',"REG.decor({n:2,ch:10});return VL('pre',{s:.4,t:10.5})",None,av="(u,t)=>{yawOff=-.5+1.2*u;pitchOff=.05}",s=9,ips=10)
L('cabAv2',"REG.decor({n:2,ch:10});return VL('eco',{s:.5,t:10.5})",None,av="(u,t)=>{yawOff=-.3+1.0*u;pitchOff=.05}",s=9,ips=10)
L('hublot',"REG.decor({n:2,ch:10});const r=VL('pre',{s:.08,t:10,ph:'montee'});const S=XVOL.S;S.pl=Object.assign({},S.pl,{x:S.pl.x-.37,z:S.pl.z<0?-5.1:5.1});window.__fov1=44;return r",None,av="(u,t)=>{const g=XVOL.S.pl&&XVOL.S.pl.z>0?1:-1;yawOff=g*(1.40+.24*u);pitchOff=.22;window.__fov1=40-6*u}",s=9,ips=12)
L('pilote',"return VOLP()",None,av="VOLV",s=9,ips=12)
L('jetE',"const r=AVI('jet',{a:.8,d:44,h:9,lh:4,f:44,t:17.2,pd:260});window.__av0=window.__suiv[0];return r","AI.obj(()=>({x:__av0.wx,y:__av0.wz,h:__av0.wy,hd:__av0.wa}),{a0:1.05,a1:.62,d0:78,d1:64,h0:13,h1:8,lh:4,f:46,cs:120})",s=8,g=1,cles=5)
L('jetI',"const D=ME._d;REG.decor({n:2,ch:10,h:16.6});D.startFlight(AIRPORTS[1]);D.JET.s=D.JET.leg.len*.45;for(let i=0;i<6;i++)REG.sim(1,.04);return JSON.stringify([XJET.J.on,ME.PL.mode,ME.PL.view])",None,av="(u,t)=>{yawOff=.7-1.1*u;pitchOff=.04}",s=9,ips=10)
# ---------- la mer
L('mer',"REG.decor({p:[62900,2700],h:16.2,n:6,ch:60,moi:false});return MER('voilier',{t:16.2,a:.9,d:70,h:10,lh:8})",None,s=8,ips=10)
L('paquebot',"REG.decor({p:[62900,2700],h:17,n:6,ch:60,moi:false});return MER('symphor',{t:17,a:.7,d:880,h:118,lh:52,f:44})",None,s=9,ips=10)
L('cargo',"REG.decor({p:[62900,2700],h:10,n:6,ch:60,moi:false});return MER('cargo',{t:10,a:.8,d:480,h:56,lh:24,f:46})",None,s=8,ips=10)
L('yacht',"REG.decor({p:[62900,2700],h:15.6,n:6,ch:60});return VOG(30,{a:.75,d:104,h:15,lh:7,t:15.6,x:62900,y:2700,hd:.2,dx:4})",None,s=9,ips=12)
L('yacht2',"REG.decor({p:[62900,2700],h:18.6,n:6,ch:60});return VOG(26,{a:2.6,d:84,h:22,lh:10,t:18.6,x:62900,y:2700,hd:.2,dx:4})",None,s=9,ips=12)

# ---------- les gens
L('jour',"return JOUR()","AI.va([8,8,-13,-3,7.4,-74],[2,8,-10,-4,7.4,-74],54,60)",av="JOURV",s=9,ips=10,sub=1)
L('kevin',"return AMI('kevin',{d:3.6,h:16.6,x:53296,y:5560})",s=7,ips=10)
L('maelle',"return AMI('maelle',{d:3.5,h:17.4,r:.2,x:53262,y:5550})",s=7,ips=10)
L('duo',"return DUO('kevin',8,-40,{h:15.8})",s=8,ips=10)
L('duo2',"return DUO('maelle',38180,9900,{h:17.6})",s=8,ips=10)
L('bande',"return BANDE(ME.NPCS.slice(0,6).map(n=>n.id),8,-38,{})",s=8,ips=10)
L('quartier',"const r=QT(0,'ancien',.3,{t:16,side:26,back:34,h:9});REG.sim(50,.05);return r",None,s=8,ips=10)
# ---------- maisons et chantiers
L('chant1',"return CHANT('case',23600,13500,20,{hd:.6,d:38})",s=8,ips=10)
L('case',"return CHANT('case',23600,13500,9999,{hd:.6,fini:1,h:16.6,d:36,r:30})",s=8,g=1,cles=5)
L('moderne',"return CHANT('villa',23900,13800,9999,{hd:.6,fini:1,h:15.6,d:50,r:40,h0:15,h1:10})",s=8,g=1,cles=5)
L('futur',"return CHANT('futur',24200,13500,9999,{hd:.6,fini:1,h:18.9,d:50,r:40,h0:14,h1:9})",s=8,g=1,cles=5)
# ---------- la nature
L('savane',"return AI.betes(['girafe','zebre','elephant','zebre'],{c:7,e:9,t:17.2,d:30,h:6,lh:4.4,m:1.6,a0:1.0,a1:1.8,g:5})",av="BETV",s=9)
L('lion',"return AI.betes(['lion','lion'],{c:7,e:5,t:17.6,d:13,h:3.2,lh:1.8,g:9})",av="BETV",s=9)
L('singe',"return AI.betes(['singe','agouti','singe'],{c:8,e:2.6,t:10,d:6.4,h:3,lh:1.3,f0:.02,f1:.09,g:29})",av="BETV",s=9)
L('ours',"return AI.betes(['ours'],{c:4,e:4,t:9.6,d:11,h:3,lh:2,f0:.15,m:1.4,g:7,mt:1})",av="BETV",s=9)
L('cerf',"return AI.betes(['biche','biche','elan'],{c:3,e:5,t:8.2,d:16,h:3.6,lh:2.4,f0:.12,g:13})",av="BETV",s=9)
L('loup',"return AI.betes(['loup','loup','loup'],{c:5,e:3.6,t:17.2,d:12,h:3,lh:1.8,m:1.8,g:31,f0:.01,f1:.06})",av="BETV",s=9)
L('jaguar',"return AI.betes(['jaguar'],{c:8,e:4,t:10.4,d:9,h:2.6,lh:1.4,f0:.12,m:1.5,g:21})",av="BETV",s=9)
# ---------- les îles
L('ile1',"return ILV(1,{st:'futur',h:10.6})","AI.orb(__I.x,__I.y,0,{a0:.2,a1:.75,d0:__I.r*1.9,d1:__I.r*1.55,h0:__I.r*.75,h1:__I.r*.55,lh:4,f:42,cs:900})",s=9,g=1,cles=5)
L('ile2',"return ILV(0,{st:'bali',h:17.6})","AI.orb(__I.x,__I.y,0,{a0:2.6,a1:3.2,d0:__I.r*1.5,d1:__I.r*1.2,h0:__I.r*.5,h1:__I.r*.36,lh:6,f:44,cs:600})",s=9,g=1,cles=5)
P={}
L('nage2',"return NAG(38030,9612,-2.0,{v:7,h:16.2,k:70,d:12,h0:4.6,h1:3.4,lh:.4})",s=8)
L('sorttel',"AI.pos(53290,5556,2.9,{h:12.6,n:26,ch:260});return 1","AI.per({a0:.62,a1:.34,d0:8.6,d1:7.2,h0:3.5,h1:3.3,lh:2.6,co:-1.2,f:38})",av="(u,t)=>{if(t>1.1&&!window.__stl){window.__stl=1;AI.tel();HUI()}if(t<.05)window.__stl=0}",s=8)
# ---------- 5e série
L('looks',"AI.pos(53296,5560,2.9,{h:12.4,n:30,ch:300});window.__lk=-1;return 1","AI.per({a0:-.35,a1:.35,d0:8.6,d1:7.4,h0:3.4,h1:3.2,lh:2.5,f:40})",av="LOOKV",s=9,ips=10)
L('entree',"return ENTREE('mode',0)",av="ENTREV",s=7)
L('fleches',"return FLECH()","AI.per({a0:2.86,a1:3.24,d0:13,d1:12,h0:6.6,h1:6.2,lh:1.6,av:11,f:46})",av="FLECV",s=9)
L('taxi',"const r=SUI(1,{vk:'taxi',city:1,t:13,a:-.3,d:16,h:4.2,lh:2,f:44});for(let i=0;i<14;i++){SUIV();REG.sim(1,.04)}return r",None,av="SUIV",s=8)
L('paye',"AI.pos(53276,5560,2.6,{h:13.5,n:30,ch:300});return 1","AI.per({a0:.5,a1:.2,d0:8.4,d1:7,h0:3.4,h1:3.1,lh:2.7,f:40})",ips=10)
L('bouche',"return BOUCHE()",None,av="BOUCHV",s=8)
L('quaiM',"return QUAIM(1)",s=9)
L('metroIn',"return METIN()",None,av="(u,t)=>{yawOff=-.95+.85*u;pitchOff=.03}",s=9,ips=12)
L('gareExt',"return GAREX({c:8})",s=8,g=1,cles=5)
L('monte',"return MONTE()",None,av="MONTV",s=8)
L('feu',"const r=CELROUTE('ville2',30,1);return r","AI.obj(()=>CELO(),{a0:-.24,a1:-.06,d0:18,d1:14,h0:3.4,h1:2.8,lh:1.6,f:46})",av="(u,t)=>CELV()",s=8)

# ---------- 6e série
L('appart',"return LOGIS(1,{lev:3,t:17,a:[.04,.05,3.9],b:[.40,.62,2.1],c:[.12,.05,3.9],d:[.34,.68,2.1]})",ips=10)
L('appart2',"return LOGIS(1,{lev:3,t:17,a:[.96,.05,3.9],b:[.62,.62,2.1],c:[.88,.05,3.9],d:[.68,.68,2.1]})",ips=10)
L('chant2',"return CHANT('villa',23900,13800,20,{hd:.6,h:16,d:42})",s=8,ips=10)
L('conseil',"return AMI('maman',{d:3.6,h:15.6,x:53318,y:5585})",s=7,ips=10)
L('equipe',"return EQUIPE()",ips=10)
L('biz',"return AI.sal('cafe',3,0,[.5,-.9,6],[.5,.3,3],[.6,-.62,5],[.5,.3,3],{fov:60,t:12.6})",ips=10)
L('mange',"return AI.sal('restaurant',2,0,[.6,.5,4.6],[.3,.2,2],[.55,.42,4.2],[.25,.2,2],{fov:62,t:13})",ips=10)
L('tourC',"return TOURC()",s=9,g=1,cles=5)
L('ciel',"return CIEL()",s=8,ips=10)
L('haut',"return HAUT()","AI.per({a0:2.85,a1:3.45,d0:12,d1:9,h0:4.2,h1:3.6,lh:3.4,f:46})",s=9,ips=10)
L('course2',"return COURSE2()","AI.obj(()=>CELO(),{a0:.10,a1:-.16,d0:25,d1:19,h0:6.4,h1:4.4,lh:1.6,f:48,lin:1})",av="COURS2V",s=9)
L('corail',"return PLON(null,{n:1,d:17,h:6.5,a:2.4,f:58,lh:2})",s=9,ips=10)
L('tortue',"return PLON('tortue',{d:9,h:2.4,a:.9,f:50})",s=8,ips=10)
L('raie',"return PLON('raie',{d:12,h:4,a:.9,f:52})",s=8,ips=10)
L('requin',"return REQ()",av="REQV",s=8,ips=10)
L('fusee',"return FUSEE(0)",s=9,g=1,cles=5)
L('lance',"return FUSEE(1)",s=9,ips=12)
L('ile3',"return ILV(2,{st:'creole',h:16.4,ex:{jardin:1,heli:1,yacht:1}})","AI.orb(__I.x,__I.y+14,gH(__I.x,__I.y),{a0:2.2,a1:1.4,d0:104,d1:80,h0:30,h1:18,lh:6,f:48,cs:160})",s=9,g=1,cles=5)

P={}
def S(e,i,*seg,**k): P[(e,i)]=dict(seg=list(seg),**k)
def J(t,js,**k): return dict(t=t,js=js,**k)
def C(t,q,**k): return dict(t=t,clic=q,**k)
PH=[.852,.586,1.14,.79,.51]   # le téléphone, un peu agrandi
PZ=[.852,.50,1.55,.74,.50]    # plus près
DZ=[.5,.5,1.42,.5,.47]
BA="REG.decor({p:[53290,5556],h:12.2,n:3,ch:0});ME.PL.money=%s;"
VU="XSURV.S.forced=true;"
# 1
S(1,0,'metropole/a1','metropole/a8')
S(1,1,'L:foule','L:traverse')
S(1,2,'nature/n2','nature/n4','L:ile1','valneige/v4')
S(1,3,'L:marche','L:conduite','L:case')
S(1,4,'L:cafe','L:tgvA','L:cabineV','esp:0-100')
S(1,5,'L:presente','L:telC')
S(1,6,'L:course')
# 2
S(2,0,'L:presente','L:tour360')
S(2,1,'L:sorttel',touche=[('P',.02,.3)],ui=[J(.34,"REG.app('')",z=PH),J(.58,"REG.ou('[data-go=\"perso\"]')",z=PH),C(.80,'[data-go="perso"]',z=PH)],uijs=BA%'5000')
CR="REG.app('perso');"
S(2,2,'vif',vif=1,uijs=BA%'5000',ui=[J(0,CR,z=PZ),C(.36,'#dlg [data-k="skin"]:nth-of-type(6)',z=PZ),C(.60,'#dlg [data-k="hair"][data-v="afro"]',z=PZ),C(.82,'#dlg [data-k="hairCol"]:nth-of-type(4)',z=PZ)])
S(2,3,'vif',vif=1,uijs=BA%'5000',ui=[J(0,CR,z=PZ),J(.10,"REG.ou('#dlg [data-k=\"eyes\"]:nth-of-type(3)')",z=PZ),C(.24,'#dlg [data-k="eyes"]:nth-of-type(3)',z=PZ),C(.42,'Pleine',z=PZ),C(.56,'Rondes',z=PZ),C(.72,'Costaud',z=PZ),C(.88,'#dlg [data-k="top"]:nth-of-type(3)',z=PZ)])
S(2,4,'vif',vif=1,uijs=BA%'5000',ui=[J(0,CR,z=PZ),C(.30,'Au hasard',z=PZ),C(.50,'Au hasard',z=PZ),C(.68,'Au hasard',z=PZ),C(.84,'Au hasard',z=PZ)])
S(2,5,'L:looks')
S(2,6,'L:marche','L:foule')
# 3
S(3,0,'L:marche',touche=[('▲',.35,.95),('Z',.55,.95)])
S(3,1,'L:course',touche=[('Maj',.12,.7)])
S(3,2,'L:vues',touche=[('V',.30,.42),('V',.62,.74)])
S(3,3,'L:entree','L:magasin')
S(3,4,'L:telB',ui=[J(0,"1"),C(.74,'🚇 Métro',z=[.5,.80,1.25,.5,.74])],uijs="REG.decor({p:[METR[0],METR[1]],h:12.2,n:3,ch:0});REG.sim(6,.05);",hud=1,touche=[('E',.55,.9)])
S(3,5,'L:traverse','L:bus')
S(3,6,'L:telC')
# 4
S(4,0,'L:sorttel',touche=[('P',.30,.55)],ui=[J(.55,"REG.app('')",z=PH)],uijs=BA%'2500')
TY="REG.app('trouver');"
TX="(()=>{const i=document.getElementById('lxQ');i.value='%s';i.dispatchEvent(new Event('input',{bubbles:true}));i.blur()})()"
S(4,1,'L:telA',uijs=BA%'2500',ui=[J(0,TY,z=PH),J(.28,TX%'p',z=PZ),J(.33,TX%'phar',z=PZ),J(.38,TX%'pharmacie',z=PZ),C(.80,'#lxR [data-g]',z=PZ)])
S(4,2,'L:fleches')
S(4,3,'L:marche',hud=1,uijs=BA%'2500'+"REG.sim(4,.04);",ui=[J(0,"1",z=[.5,.5,1,.5,.5]),J(.22,"1",z=[.90,.17,2.3,.70,.46])])
S(4,4,'L:telB',uijs=BA%'2500',ui=[J(.26,"ME._d.openTravel()",z=DZ),J(.62,"document.querySelector('#dlg .body')&&(document.querySelector('#dlg .body').scrollTop=260)",z=DZ)],touche=[('T',.12,.4)])
S(4,5,'L:telC',uijs=BA%'2500',ui=[J(0,"REG.app('sms')",z=PH),J(.17,"REG.app('meteo')",z=PH),J(.34,"REG.app('bank')",z=PH),J(.5,"REG.app('proches')",z=PH),J(.64,"REG.app('music')",z=PH)])
S(4,6,'L:taxi')
# 5
S(5,0,'L:marche',uijs="REG.decor({p:[53362,5500],h:9.4,n:3,ch:0});ME.PL.money=100;UI2.C.hide.plein={mini:1,mePanel:1};UI2.apply();try{ME._d.refreshPanel(true)}catch(e){}",hud=1,ui=[J(0,"1",z=[.5,.5,1,.5,.5]),J(.30,"1",z=[.15,.16,1.9,.30,.36])],txt=[('100 €',.42,.80)])
JO="REG.app('jobs');"
S(5,1,'L:telA',uijs=BA%'100'+VU,ui=[J(0,"REG.app('')",z=PH),J(.22,"REG.ou('[data-go=\"jobs\"]')",z=PH),C(.42,'[data-go="jobs"]',z=PH)])
S(5,2,'L:telA',uijs=BA%'100'+VU,ui=[J(0,JO,z=PZ),C(.80,'#phone [data-ja]',z=PZ)])
S(5,3,'L:course','L:paye',txt=[('+ 38 €',.72,.98)])
S(5,4,'L:telB',uijs=BA%'640'+VU,ui=[J(0,JO,z=PZ),J(.30,"REG.ou('Acheter')",z=PZ),C(.72,'Acheter',z=PZ)])
S(5,5,'L:boit',txt=[('+ 12 € par minute',.10,.95)])
S(5,6,'L:telC')
# 6
S(6,0,'L:marche',uijs=BA%'2500'+"ME.PL.vit={v:92,f:58,e:44};REG.sim(4,.04);",hud=1,ui=[J(0,"1",z=[.5,.5,1,.5,.5]),J(.25,"1",z=[.055,.925,2.8,.27,.56])])
S(6,1,'L:resto')
S(6,2,'L:epicerie',uijs=BA%'2500'+"['cafe','sandwich','eau','jus'].forEach(k=>{try{ME._d.addInv(k)}catch(e){}});",ui=[J(.44,"ME._d.openInv()",z=DZ)],touche=[('I',.34,.52)])
S(6,3,'L:dort')
S(6,4,'L:piscine','L:nage2','L:boit')
S(6,5,'L:hopital')
S(6,6,'L:bouche')
# 7
S(7,0,'metropole/a6','L:bus')
S(7,1,'L:bouche',touche=[('E',.72,.96)])
S(7,2,'L:bouche',uijs="REG.decor({p:[METR[0],METR[1]],h:12.2,n:3,ch:0});ME.PL.money=2500;",ui=[J(0,"openMetroF()",z=DZ),C(.62,'#dlg .mebtn:nth-of-type(4)',z=DZ,sec=1)])
S(7,3,'L:quaiM')
S(7,4,'L:metroIn')
S(7,5,'L:quartier','L:foule')
S(7,6,'L:quai')
# 8
S(8,0,'portazur/p4','L:tgvB')
S(8,1,'L:hall',uijs="REG.decor({p:GARE(),h:12.2,n:3,ch:0});ME.PL.money=2500;",ui=[J(.45,"openBillets()",z=DZ)])
S(8,2,'L:quai')
S(8,3,'L:couloir')
S(8,4,'L:etage','L:bar')
S(8,5,'L:tgvA','L:tgvB')
S(8,6,'L:voiture')
# 9
S(9,0,'L:voiture')
S(9,1,'L:monte',touche=[('E',.30,.52)])
S(9,2,'L:conduite',touche=[('▲',.05,.40),('▼',.40,.62),('◀ ▶',.62,.92)])
S(9,3,'L:volant',touche=[('V',.08,.26)])
S(9,4,'L:celeste')
S(9,5,'L:feu')
S(9,6,'L:case','L:moderne')
# 10
S(10,0,'L:hotel')
S(10,1,'L:immeuble','L:appart')
S(10,2,'L:telA',uijs=BA%'2600000',ui=[J(0,"REG.app('')",z=PH),J(.20,"REG.ou('[data-go=\"build\"]')",z=PH),C(.36,'[data-go="build"]',z=PZ)])
S(10,3,'L:chant1')
S(10,4,'L:chant2','L:case')
S(10,5,'L:appart2','L:duo2')
S(10,6,'L:villa','L:villaP')
# 11
S(11,0,'L:bande','L:foule')
S(11,1,'L:jour')
S(11,2,'L:duo',uijs="REG.decor({p:[53286,5560],h:15.8,n:3,ch:0});window.__kv=ME.NPCS.find(q=>q.id==='kevin');__kv.x=ME.PL.x+3;__kv.y=ME.PL.y;",ui=[J(.18,"ME._d.openChat(__kv)",z=DZ),J(.40,"CHT('Salut Kévin, tu fais quoi ce soir ?')",z=DZ),J(.58,"CHS('Salut Kévin, tu fais quoi ce soir ?')",z=DZ,w=2.2)],touche=[('Entrée',.10,.34)])
S(11,3,'L:conseil')
S(11,4,'L:telC',uijs=BA%'5000',ui=[J(0,"REG.app('')",z=PH),J(.18,"REG.ou('[data-go=\"habitants\"]')",z=PH),C(.34,'[data-go="habitants"]',z=PZ),J(.66,"(()=>{const b=document.querySelector('#dlg .body');if(b)b.scrollTop=260})()",z=PZ)])
S(11,5,'L:kevin','L:maelle')
S(11,6,'L:duo2')
# 12
MO="UI2.C.hide.plein={mini:1,mePanel:1};UI2.apply();try{ME._d.refreshPanel(true)}catch(e){}"
S(12,0,'metropole/a5','L:presente')
S(12,1,'L:telB',uijs=BA%'350000'+MO,hud=1,ui=[J(0,"1",z=[.15,.55,1.5,.30,.5]),J(.20,"REG.ou('Créer une entreprise')",z=[.15,.6,1.5,.30,.5]),C(.40,'Créer une entreprise',z=DZ)])
SB="(()=>{const d=document.getElementById('dlg');let b=null,m=8;for(const q of [d,...d.querySelectorAll('*')]){const v=q.scrollHeight-q.clientHeight;if(v>m&&/auto|scroll/.test(getComputedStyle(q).overflowY)){m=v;b=q}}if(b)b.scrollTop=%d})()"
S(12,2,'L:telB',uijs=BA%'350000'+"ME._d.openBiz();",ui=[J(0,"1",z=DZ),J(.18,SB%260,z=DZ),J(.32,SB%560,z=DZ),J(.46,SB%860,z=DZ),J(.60,SB%1160,z=DZ),C(.86,'Café-boulangerie',z=DZ)])
S(12,3,'L:telB',uijs=BA%'350000'+"ME._d.openBiz();REG.ou('Café-boulangerie');REG.clic();",ui=[J(0,"1",z=DZ),C(.28,'Port-Azur',z=DZ),C(.52,'#dlg button.mebtn:nth-of-type(1)',z=DZ),C(.82,'💳 Payer',z=DZ)])
S(12,4,'L:biz','L:cafe')
S(12,5,'L:cafe',uijs=BA%'350000'+"FAUXBIZ();ME._d.manage(ME.PL.biz[0]);",ui=[J(0,"1",z=DZ),C(.26,'Personnaliser',z=DZ),J(.55,SB%200,z=DZ),J(.76,SB%420,z=DZ)])
S(12,6,'L:equipe')
# 13
FB=BA%'350000'+"FAUXBIZ();"
S(13,0,'L:equipe')
S(13,1,'L:cafe',uijs=FB+"ME._d.manage(ME.PL.biz[0]);",ui=[J(0,"1",z=DZ),C(.40,'Employés',z=DZ),J(.72,SB%160,z=DZ)])
S(13,2,'L:cafe',uijs=FB+"ME._d.manage(ME.PL.biz[0]);REG.ou('Employés');REG.clic();",ui=[J(0,SB%0,z=DZ),J(.30,SB%220,z=DZ),C(.62,'Recruter un employé',z=DZ)])
S(13,3,'L:resto',uijs=FB+"ME._d.manage(ME.PL.biz[0]);",ui=[J(0,"1",z=DZ),C(.20,'Équipement',z=DZ),J(.48,SB%200,z=DZ),J(.70,"ME._d.manage(ME.PL.biz[0]);"+(SB%300),z=DZ)])
S(13,4,'L:telA',uijs=BA%'350000',ui=[J(0,"REG.app('perso2')",z=PH),J(.30,"1",z=PZ),J(.62,SB%180,z=PZ)])
S(13,5,'L:telA',uijs=BA%'350000',ui=[J(0,"REG.app('perso2')",z=PZ),C(.52,'Recruter',z=PZ)])
S(13,6,'metropole/a6')
# 14
S(14,0,'metropole/a4','L:foule')
S(14,1,'L:telB',uijs=FB,ui=[J(0,"REG.app('rivaux')",z=PH),C(.46,'Café-boulangerie',z=PZ,sec=1),C(.62,'Café',z=PZ)])
S(14,2,'L:telB',uijs=FB,ui=[J(0,"REG.app('rivaux');REG.ou('Café');REG.clic()",z=PZ),J(.45,SB%160,z=PZ),J(.70,SB%340,z=PZ)])
S(14,3,'L:telC',uijs=FB,ui=[J(0,"REG.app('patrons')",z=PH),C(.36,'Parler',z=PZ)])
S(14,4,'L:telC',uijs=FB,ui=[J(0,"REG.app('eco')",z=PH),J(.40,"REG.app('stock')",z=PH)])
S(14,5,'L:telC',uijs=FB,ui=[J(0,"REG.app('patrons')",z=PH),J(.50,SB%420,z=PZ),C(.78,'Impitoyable',z=PZ,sec=1)])
S(14,6,'L:quai')
# 15
FR=BA%'60000000'+"FAUXRAIL();"
S(15,0,'L:symA')
S(15,1,'L:telA',uijs=FR,ui=[J(0,"REG.app('')",z=PH),J(.30,"REG.ou('[data-go=\"rames\"]')",z=PH),C(.62,'[data-go="rames"]',z=PH)])
S(15,2,'L:telA',uijs=FR,ui=[J(0,"REG.app('rames')",z=PZ),J(.40,SB%180,z=PZ),J(.70,SB%60,z=PZ)])
S(15,3,'L:telC',uijs=FR+"FAUXRAME();",ui=[J(0,"REG.app('atelier')",z=PZ),C(.16,'Concevoir',z=PZ),J(.38,SB%220,z=PZ),J(.58,SB%480,z=PZ),J(.80,SB%760,z=PZ)])
S(15,4,'L:tgvB')
S(15,5,'L:quai','L:tgv')
S(15,6,'L:cabine')
# 16
S(16,0,'L:tgv')
S(16,1,'L:couloir')
S(16,2,'L:cabine',touche=[('E',.52,.74)])
S(16,3,'L:cabineV',comp=[(0,60),(.3,120),(.55,220),(1,300)],touche=[('▲',.08,.5)])
S(16,4,'L:cabineV',comp=[(0,300),(.45,300),(1,140)],touche=[('▼',.55,.95)],a=[3])
S(16,5,'L:quai')
S(16,6,'L:symB')
# 17
S(17,0,'L:symA')
S(17,1,'L:symB')
S(17,2,'L:symI1','L:symI2')
S(17,3,'L:symC','L:suite1')
S(17,4,'L:suite2','L:suite3')
S(17,5,'L:telC',uijs=BA%'900000000'+"FAUXRAIL();",ui=[J(0,"REG.app('rames')",z=PH),J(.30,"REG.ou('SYMPHOR');(()=>{const e=[...document.querySelectorAll('#dlg *')].find(q=>/SYMPHOR/.test(q.textContent)&&q.children.length<3);if(e)e.scrollIntoView({block:'center'})})()",z=PZ)])
S(17,6,'L:lev')
# 18
S(18,0,'L:symC')
S(18,1,'L:lev',comp=[(0,320),(.35,420),(1,650)])
S(18,2,'L:boost',comp=[(0,650),(.4,800),(1,940)])
S(18,3,'L:boost2')
S(18,4,'L:symBin')
S(18,5,'L:boost3')
S(18,6,'L:pilote')
# 19
S(19,0,'L:avionE')
S(19,1,'L:avionE',uijs="REG.decor({p:AERO(),h:10,n:3,ch:0});ME.PL.money=5000;",ui=[J(0,"XVOL.guichet?XVOL.guichet(AIRPORTS[0]):0",z=DZ),J(.55,SB%200,z=DZ)])
S(19,2,'L:cabAv2','L:cabAv1')
S(19,3,'L:hublot')
S(19,4,'L:pilote',touche=[('▲',.12,.5)])
S(19,5,'L:jetE','L:jetI')
S(19,6,'L:yacht')
# 20
S(20,0,'nature/n5','L:mer')
S(20,1,'L:mer','L:cargo','L:paquebot')
S(20,2,'L:yacht')
S(20,3,'L:nage')
S(20,4,'L:corail','L:tortue')
S(20,5,'L:requin','L:raie')
S(20,6,'L:ile3')
# 21
S(21,0,'L:tourC')
S(21,1,'L:ciel','metropole/a6')
S(21,2,'metropole/a9',uijs=BA%'900000000',ui=[J(.12,"TOURACH()",z=DZ),C(.70,'Signer',z=DZ,sec=1)])
S(21,3,'L:telC',uijs=BA%'30000000',ui=[J(0,"REG.app('')",z=PH),J(.34,"REG.ou('[data-go=\"isles\"]')",z=PH),C(.66,'[data-go="isles"]',z=PZ)])
S(21,4,'L:ile1')
S(21,5,'L:ile3')
S(21,6,'L:savane')
# 22
S(22,0,'nature/n2','nature/n3')
S(22,1,'L:savane','L:lion')
S(22,2,'L:singe','L:jaguar','L:ours')
S(22,3,'L:cerf',uijs=BA%'5000'+"BESTIF();",ui=[J(.20,"REG.app('besti')",z=PH),J(.60,"(()=>{const e=[...document.querySelectorAll('#phone *')].find(q=>q.scrollHeight>q.clientHeight+40&&/auto|scroll/.test(getComputedStyle(q).overflowY));if(e)e.scrollTop=240})()",z=PZ)])
S(22,4,'L:loup')
S(22,5,'L:camp')
S(22,6,'L:fusee')
# 23
S(23,0,'L:fusee')
S(23,1,'L:lance','esp:100-178',a=[0,0])
S(23,2,'L:lance','esp:150-236',a=[5.2,0])
S(23,3,'esp:236-355','esp:0-100')
S(23,4,'esp:354-400','esp:400-456','esp:500-579')
S(23,5,'esp:579-673')
S(23,6,'esp:673-736','esp:736-793','esp:793-831')
# 24
S(24,0,'L:bande')
EN="REG.app('');XNETF();"
S(24,1,'L:telA',uijs=BA%'5000',ui=[J(0,"REG.app('')",z=PH),J(.22,"REG.ou('[data-go=\"enligne\"]')",z=PH),C(.40,'[data-go="enligne"]',z=PH),J(.56,EN,z=DZ),C(.80,'Créer mon salon',z=DZ,sec=1)])
S(24,2,'L:telA',code='KR7M2B')
S(24,3,'L:telC',uijs=BA%'5000',ui=[J(0,EN,z=DZ),J(.40,"XNETC('KR')",z=DZ),J(.46,"XNETC('KR7M')",z=DZ),J(.52,"XNETC('KR7M2B')",z=DZ),C(.80,'Rejoindre',z=DZ,sec=1)])
S(24,4,'L:course2')
S(24,5,'L:telB',uijs=BA%'5000',ui=[J(0,EN,z=DZ),C(.36,'Tester ma connexion',z=DZ,sec=1)])
S(24,6,'L:duo')
# 25
S(25,0,'L:haut')
S(25,1,'L:telC',uijs=BA%'5000'+"CARRF();",ui=[J(0,"REG.app('carriere')",z=PH),J(.35,"1",z=PZ)])
S(25,2,'L:telB',uijs=FB,ui=[J(0,"REG.app('patrons')",z=PH),J(.40,"1",z=PZ)])
S(25,3,'metropole/b2',uijs=BA%'5000',ui=[J(.10,"REG.app('gov')",z=PH),J(.50,"1",z=PZ)])
S(25,4,'L:course','L:suite2','esp:0-100')
S(25,5,'L:presente')
S(25,6,'metropole/a8','L:symB')

# ---------- 3.8 : les grandes vues de villes sont refaites sur la carte agrandie
for _k,_c,_q,_s in (('metJour',0,'jour',7),('metSoir',0,'soir',7),('metNuit',0,'nuit',7),('metVue',0,'vue',8),('metMairieN',0,'mairieN',8),('gareA',1,'gare',8),('gareN',5,'gare',6)): L(_k,"return VILC(%d,'%s')"%(_c,_q),None,g=1,cles=4 if _q in('jour','soir','nuit','vue') else 6,s=_s)
REMPL={'metropole/a1':'L:metJour','metropole/a8':'L:metSoir','metropole/a9':'L:metNuit','metropole/a6':'L:metVue','metropole/a4':'L:metVue','metropole/a5':'L:tourC','metropole/b2':'L:metMairieN','portazur/p4':'L:gareA','valneige/v4':'L:gareN'}
for _p in P.values(): _p['seg']=[REMPL.get(x,x) for x in _p['seg']]
# ---------- longueur et cadence juste nécessaires (calculées d'après les phrases dites)
def ajuste():
    import json,os
    f='/home/claude/atelier/film/ep/voix/durees.json'
    if not os.path.exists(f): return
    D=json.load(open(f));TOT=59.0;bes={}
    for n in range(1,26):
        d=[D['%02d_%d'%(n,i)][0] for i in range(7)];A,Z=2.3,3.0;g=(TOT-A-Z-sum(d))/6
        if g>1.25: x=(g-1.25)*6;A+=min(.9,x*.3);Z+=x-min(.9,x*.3);g=1.25
        st=[];t=A
        for q in d: st.append(t);t+=q+g
        cu=[0]+[s-min(.35,g*.45) for s in st[1:]]+[TOT]
        for i in range(7):
            p=P[(n,i)];m=len(p['seg']);ln=(cu[i+1]-cu[i])/m+.3
            for j,x in enumerate(p['seg']):
                if x.startswith('L:'): bes[x[2:]]=max(bes.get(x[2:],0),ln+(p['a'][j] if p.get('a') else 0))
    lent='cafe resto magasin epicerie hopital hotel hall immeuble symI1 symI2 symI3 symBin suite1 suite2 suite3 couloir etage bar cabine appart appart2 biz equipe ciel haut dort kevin maelle conseil duo duo2 bande yacht paquebot cargo mer corail tortue raie cabAv1 cabAv2 jetI chant1 chant2 quartier hublot'.split()
    for k,l in LIB.items():
        if l.get('g'): continue
        if k in bes: l['s']=round(min(l['s'],max(3.2,bes[k])),2)
        l['ips']=6 if k in ('telA','telB','telC','presente','appart','appart2','suite1','suite2','suite3','symI1','symI2','couloir','etage','bar','cabine','dort') else 8 if k in lent or k in ('tour360','quai','voiture','looks','vues','fleches','boit','bouche','quaiM','metroIn','monte','feu','jour','pilote','nage','camp','paye','entree') else min(l['ips'],12 if k in ('tgv','lev','boost','boost2','boost3','cabineV','conduite','volant','course','course2','lance') else 10)
ajuste()
L('soir',"REG.decor({p:[38158,9882],h:19.55,n:10,ch:120,moi:false,nu:.28});return 1","AI.va([38174.1,6.4,9878.7, 37986,34,9522],[38143.5,14,9893.3, 37959,30,9534.9],54,120)",s=6,g=1,cles=4)
P[(0,0)]=dict(seg=['L:singe','L:soir'])  # tournés en premier (film de la nature)

# ---------- films des grandes villes (villes_film.py) : quatre plans par ville
for _c in range(21):
    L('v%d_jour'%_c,"return VILC(%d,'jour')"%_c,None,g=1,cles=4,s=7.2);L('v%d_rue'%_c,"return VILC(%d,'rue')"%_c,None,ips=8,s=7);L('v%d_gare'%_c,"return VILC(%d,'gare')"%_c,None,g=1,cles=5,s=6.6);L('v%d_mairie'%_c,"return VILC(%d,'mairie')"%_c,None,ips=8,s=6.6);L('v%d_soir'%_c,"return VILC(%d,'soir')"%_c,None,g=1,cles=4,s=6.6);L('v%d_nuit'%_c,"return VILC(%d,'nuit')"%_c,None,g=1,cles=4,s=8)
# le monument de chaque ville, avec les tours du centre derrière (ouverture du film)
for _c in range(1,21): L('v%d_monu'%_c,"return VILC(%d,'monu')"%_c,None,ips=8,s=6.9)
# un plan de la région, propre à certaines villes
L('v10_x',"return VILC(10,'aurore')",None,g=1,cles=4,s=6)
L('v18_x',"return AI.betes(['oursblanc','oursblanc'],{c:18,e:6.4,t:9.2,d:19,h:5,lh:2.0,m:1.3,g:13,f0:0,f1:.12,a0:1.35,a1:1.8})",av="BETV",ips=8,s=6)
L('v14_x',"return MANG(-24960,160680)",None,ips=8,s=6)
L('v3_x',"return GARM('Maglev Bellerive',[-104,40,-138],[-66,30,-120],[2,15,0],[4,17,0],15.4,52)",None,ips=8,s=6)
L('v4_x',"return AERO(0,[-420,74,-1060],[-300,56,-1010],[60,16,-740],[90,20,-740],10.2,52)",None,g=1,cles=4,s=6)

