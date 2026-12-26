/* =====================================================================
   ANIMAUX 3.4 — chaque bête a un corps d'un seul tenant (aucune articulation visible), un vrai squelette
   (épaule, coude, poignet, hanche, genou, jarret, cou, tête, mâchoire, queue en trois morceaux, oreilles),
   un pelage en relief fait de couches de poils, et des queues, oreilles et crinières qui bougent
   avec de vrais ressorts. Les formes sont calculées une fois par espèce, puis partagées.
   ===================================================================== */
const ANIG=(()=>{const T=THREE,HI=!!XED.detail,G=HUMG,{C,E,O,net,field,normals,join}=G,ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},PI=Math.PI,sin=Math.sin,cos=Math.cos;
  /* ---------- fiches : tout est mesuré par rapport à la hauteur au garrot (= 1) ----------
     h : garrot en mètres · L longueur du corps · D profondeur de poitrine · W demi-largeur · R hauteur de croupe · tk ventre rentré
     nl,na,n0,n1 : cou (longueur, angle, rayons) · hl,hs,mz : tête (longueur, crâne, museau) · ha : tête penchée
     lg : grosseur des pattes · ft : patte / sabot / plante · tl,tt : queue · er : oreilles · fu : longueur du poil
     c : [fond, dos, ventre, pattes, museau, motif] · pt : motif */
  const D0={L:1.12,D:.46,W:.155,R:.99,tk:.05,nl:.36,na:.75,n0:.15,n1:.105,hl:.40,hs:1,mz:1,ha:.25,mq:0,lg:1,ft:'patte',tl:.62,tt:'touffue',er:'droite',es:1,fu:.035,pt:0,pf:1,eye:0,wz:1};
  const S={
    chien:{h:.60,n:'chien',c:['#b9803f','#7a4a22','#e8cfa4','#d9b078','#4a2e1a','#2a1a10'],nl:.34,fu:.045,tl:.66,wag:1},
    berger:{h:.63,n:'berger',c:['#a8743c','#1c1712','#d9b483','#b98a52','#2a1d14','#15110d'],pt:7,nl:.35,fu:.05,tl:.72,tt:'touffue',R:.95,wag:1},
    labrador:{h:.58,n:'labrador',c:['#e2c38c','#cfa968','#f2e2c2','#e2c38c','#e8d2a8','#cfa968'],nl:.32,W:.17,n0:.165,er:'tombante',fu:.03,tl:.62,tt:'fouet',wag:1},
    husky:{h:.60,n:'husky',c:['#8d949c','#33383f','#e4e4e0','#e2e2de','#e4e4e0','#22262b'],pt:8,fu:.055,mq:1,tl:.68,tt:'panache',eye:3,wag:1},
    creole:{h:.52,n:'chien créole',c:['#c98a4a','#a8682e','#ead2ac','#e2c49a','#3a2414','#a8682e'],D:.42,W:.135,tk:.09,fu:.02,tl:.7,tt:'fouet',es:1.15,wag:1},
    loup:{h:.82,n:'loup',c:['#8b8880','#46464a','#d8d3c8','#b3aa98','#cfc9bd','#3a3a3e'],pt:8,L:1.14,nl:.36,n0:.19,n1:.14,hl:.42,fu:.068,mq:1,tl:.62,tt:'touffue',eye:4,lg:.95},
    renard:{h:.40,n:'renard',c:['#cf6a22','#a84e14','#f4e8d8','#2a1a12','#f6ece0','#2a1a12'],L:1.42,D:.42,W:.15,nl:.36,hl:.50,hs:.98,mz:.85,es:1.35,fu:.070,mq:1,tl:1.05,tt:'renard',lg:.82,eye:4},
    hyene:{h:.82,n:'hyène',c:['#a8946c','#6c5c40','#c4b48e','#8a7650','#3a2e22','#3a2e20'],pt:3,pf:5.5,R:.80,L:1.10,nl:.44,na:.7,n0:.19,n1:.14,hl:.38,mz:1.15,er:'ronde',es:1.2,fu:.04,tl:.42,mane:.6},
    chat:{h:.27,n:'chat',c:['#8c8478','#5a544c','#e6e0d6','#a89f92','#e6e0d6','#3a352f'],pt:1,pf:7,L:1.45,D:.46,W:.185,R:1.0,tk:.03,nl:.28,na:.62,n0:.16,n1:.14,hl:.34,hs:1.45,mz:.62,ha:.12,es:1.45,fu:.042,mq:1,chatte:1,tl:1.25,tt:'chat',lg:1.05,eye:5},
    lion:{h:1.15,n:'lion',c:['#c99a56','#a87a3a','#ecd8ae','#d3a865','#e6cfa0','#5a3414'],L:1.42,D:.47,W:.175,R:.95,nl:.32,na:.42,n0:.21,n1:.17,hl:.385,hs:1.28,mz:1.42,er:'ronde',es:1.25,fu:.022,mq:1,chatte:1,tl:.98,tt:'pinceau',criniere:1,eye:4,lg:1.15},
    lionne:{h:1.02,n:'lionne',c:['#cfa464','#b48646','#efdfbc','#d9b478','#ead8b0','#5a3414'],L:1.46,D:.46,W:.16,R:.96,nl:.32,na:.42,n0:.185,n1:.15,hl:.375,hs:1.24,mz:1.38,er:'ronde',es:1.35,fu:.020,mq:1,chatte:1,tl:.98,tt:'pinceau',eye:4,lg:1.1},
    tigre:{h:1.02,n:'tigre',c:['#d9822c','#c06a1c','#f8f0e2','#e6a460','#f8f0e2','#15110d'],pt:1,pf:5,L:1.5,D:.46,W:.18,R:.96,nl:.30,na:.40,n0:.2,n1:.165,hl:.375,hs:1.34,mz:1.42,er:'ronde',es:1.2,fu:.034,mq:1,chatte:1,tl:.98,tt:'chat',eye:5,lg:1.2},
    jaguar:{h:.74,n:'jaguar',c:['#d9a03a','#c4872a','#f6ead0','#e2b45e','#f2dfb4','#22150c'],pt:2,pf:4.6,L:1.5,D:.47,W:.19,R:.97,nl:.28,na:.38,n0:.195,n1:.165,hl:.375,hs:1.34,mz:1.42,er:'ronde',es:1.15,fu:.018,mq:1,chatte:1,tl:.8,tt:'chat',eye:5,lg:1.2},
    ours:{h:1.10,n:'ours brun',c:['#5c3b22','#3e2614','#6e4a2c','#3a2414','#a07a52','#2a1a0e'],L:1.40,D:.58,W:.26,R:.98,tk:-.02,nl:.34,na:.32,n0:.25,n1:.2,hl:.44,hs:1.35,mz:1.15,ha:.3,er:'ronde',es:1.05,fu:.095,tl:.1,tt:'boule',ft:'plante',lg:1.75,bosse:.05},
    oursblanc:{h:1.35,n:'ours blanc',c:['#d9cdb0','#c4b590','#e6dcc2','#c9bc9b','#d2c6a6','#a89a78'],L:1.50,D:.56,W:.26,R:1.02,tk:-.02,nl:.46,na:.34,n0:.24,n1:.17,hl:.42,hs:1.12,mz:1.1,ha:.3,er:'ronde',es:.75,fu:.075,tl:.1,tt:'boule',ft:'plante',lg:1.8},
    biche:{h:.98,n:'biche',c:['#a8703c','#7a4a26','#e8d4b4','#8a5c34','#d9c0a0','#f0e4cc'],L:1.10,D:.40,W:.135,tk:.07,nl:.56,na:.98,n0:.12,n1:.075,hl:.36,hs:.86,mz:.85,ha:.42,er:'feuille',es:1.25,fu:.022,tl:.14,tt:'boule',ft:'sabot',lg:.72,eye:1},
    cerf:{h:1.2,n:'cerf',c:['#9a6234','#6b3f20','#dcc4a0','#6e4a2c','#cbb090','#5a3a22'],L:1.12,D:.42,W:.15,tk:.06,nl:.54,na:.95,n0:.165,n1:.105,hl:.37,hs:.9,mz:.95,ha:.42,er:'feuille',es:1.05,fu:.035,tl:.12,tt:'boule',ft:'sabot',lg:.78,bois:1,eye:1,mane:.4},
    elan:{h:1.95,n:'élan',c:['#4a3626','#2e2016','#5e4732','#8a7a66','#6e5642','#2e2016'],L:1.12,D:.44,W:.15,R:.94,tk:.04,nl:.40,na:.55,n0:.17,n1:.12,hl:.42,hs:.86,mz:1.5,ha:.35,er:'feuille',es:1.0,fu:.04,tl:.06,tt:'boule',ft:'sabot',lg:.74,palmes:1,bosse:.07,cloche:1,eye:1},
    cheval:{h:1.6,n:'cheval',c:['#8a4a22','#6e3816','#a8683a','#1e1410','#5a2e16','#1a1210'],L:1.10,D:.42,W:.145,R:1.0,tk:.05,nl:.58,na:.92,n0:.165,n1:.095,hl:.42,hs:.86,mz:1.1,ha:.75,er:'droite',es:.68,fu:.010,tl:.62,tt:'crins',ft:'sabot',lg:.78,crins:1,eye:0},
    zebre:{h:1.35,n:'zèbre',c:['#ddd8ca','#d6cfbe','#e8e4d8','#ddd8ca','#26221f','#17151a'],pt:4,pf:5.2,L:1.10,D:.44,W:.155,tk:.04,nl:.52,na:.88,n0:.17,n1:.105,hl:.42,hs:.88,mz:1.12,ha:.7,er:'ronde',es:.95,fu:.010,tl:.45,tt:'pinceau',ft:'sabot',lg:.8,crins:2,eye:0},
    vache:{h:1.4,n:'vache',c:['#dfd9cc','#d6cfc0','#e6e1d5','#dfd9cc','#e0aa9a','#2a1e18'],pt:6,pf:1.5,L:1.36,D:.52,W:.215,R:1.0,tk:-.01,nl:.36,na:.35,n0:.2,n1:.13,hl:.42,hs:1.02,mz:1.35,ha:.45,er:'cote',es:1.0,fu:.014,tl:.78,tt:'pinceau',ft:'sabot',lg:.92,cornes:'vache',pis:1,eye:0},
    vachebrune:{h:1.4,n:'vache brune',c:['#8a5a34','#6b4226','#b08660','#7a4e2c','#e6d8c4','#5a3820'],L:1.36,D:.52,W:.215,tk:-.01,nl:.36,na:.35,n0:.2,n1:.13,hl:.42,hs:1.02,mz:1.35,ha:.45,er:'cote',es:1.0,fu:.016,tl:.78,tt:'pinceau',ft:'sabot',lg:.92,cornes:'vache',pis:1},
    bison:{h:1.75,n:'bison',c:['#5a3c24','#7a5230','#3e2818','#2a1a10','#2a1a10','#2a1a10'],L:1.22,D:.60,W:.22,R:.80,tk:.05,nl:.26,na:-.1,n0:.27,n1:.2,hl:.40,hs:1.25,mz:1.2,ha:.75,er:'cote',es:.7,fu:.06,tl:.36,tt:'pinceau',ft:'sabot',lg:.85,cornes:'bison',bosse:.13,barbe:1,mane:1},
    bouquetin:{h:.85,n:'bouquetin',c:['#8b7354','#6b5438','#c8b896','#4a3826','#6b5438','#3a2c1c'],L:1.18,D:.46,W:.17,tk:.03,nl:.40,na:.85,n0:.155,n1:.105,hl:.34,hs:.92,mz:.95,ha:.5,er:'feuille',es:.8,fu:.04,tl:.14,tt:'boule',ft:'sabot',lg:.92,cornes:'bouquetin',barbe:1,eye:4},
    cabri:{h:.66,n:'chèvre',c:['#dcd2be','#a8784a','#e6dece','#5a3c26','#e6dece','#6b4426'],pt:6,pf:2,L:1.2,D:.46,W:.17,tk:.02,nl:.42,na:.85,n0:.14,n1:.095,hl:.36,hs:.92,mz:.95,ha:.5,er:'tombantelongue',es:.95,fu:.03,tl:.16,tt:'levee',ft:'sabot',lg:.88,cornes:'chevre',barbe:1,pis:.7,eye:4},
    mouton:{h:.70,n:'mouton',c:['#ddd3bd','#cfc3a8','#e0d7c2','#2a2420','#2a2420','#bdb196'],pt:9,L:1.2,D:.56,W:.24,tk:-.03,nl:.32,na:.7,n0:.19,n1:.13,hl:.34,hs:.88,mz:.95,ha:.5,er:'cote',es:.8,fu:.10,tl:.2,tt:'boule',ft:'sabot',lg:.8,eye:4,laine:1},
    sanglier:{h:.80,n:'sanglier',c:['#4a3a2e','#241a14','#5a483a','#1e1610','#6b5646','#1a120e'],L:1.34,D:.60,W:.19,R:.88,tk:.03,nl:.24,na:.05,n0:.24,n1:.2,hl:.50,hs:1.1,mz:1.15,ha:.42,er:'droite',es:.8,fu:.065,tl:.3,tt:'fine',ft:'sabot',lg:.78,groin:1,defenses:1,mane:1},
    cochon:{h:.72,n:'cochon',c:['#eab0a0','#e2a08e','#f2c4b6','#e8ae9e','#f0b8a8','#c88878'],L:1.42,D:.56,W:.23,R:.98,tk:-.04,nl:.18,na:.1,n0:.25,n1:.21,hl:.42,hs:1.15,mz:1.1,ha:.35,er:'tombante',es:1.0,fu:.006,tl:.24,tt:'tire',ft:'sabot',lg:.85,groin:1},
    rhinoceros:{h:1.7,n:'rhinocéros',c:['#8a867c','#74706a','#98948a','#7c786e','#847f76','#5e5a54'],pt:10,pf:9,L:1.42,D:.60,W:.25,R:.98,tk:-.03,nl:.28,na:-.05,n0:.27,n1:.2,hl:.54,hs:1.15,mz:1.5,ha:.45,er:'cornet',es:.85,fu:0,tl:.42,tt:'pinceau',ft:'pied',lg:1.65,rhino:1},
    hippopotame:{h:1.45,n:'hippopotame',c:['#7a625e','#5e4a48','#c49a90','#6c5652','#a87e76','#5a4644'],pt:10,pf:9,L:1.62,D:.74,W:.35,R:.98,tk:-.08,nl:.22,na:-.02,n0:.31,n1:.27,hl:.56,hs:1.25,mz:2.3,ha:.22,er:'ronde',es:.55,fu:0,tl:.3,tt:'fine',ft:'pied',lg:1.75},
    elephant:{h:3.1,n:'éléphant',c:['#837f79','#706c66','#8e8a83','#7a766f','#837f79','#5e5a55'],pt:10,pf:7,L:1.06,D:.54,W:.235,R:.95,tk:-.04,nl:.13,na:.40,n0:.205,n1:.185,hl:.20,hs:1.9,mz:1.3,ha:.8,er:'elephant',es:1,fu:0,tl:.42,tt:'pinceau',ft:'pied',lg:1.95,trompe:1},
    girafe:{h:3.0,n:'girafe',c:['#e6c688','#d9b26c','#f2e2bc','#ecd9ae','#d9b98a','#8a4e22'],pt:5,pf:3.6,L:.78,D:.36,W:.125,R:.88,tk:.05,nl:.86,na:1.02,n0:.13,n1:.06,hl:.24,hs:.62,mz:.95,ha:.35,er:'feuille',es:.62,fu:.006,tl:.34,tt:'pinceau',ft:'sabot',lg:.62,ossicones:1,crins:3,eye:0},
    chameau:{h:1.85,n:'dromadaire',c:['#c9a06a','#a87d4a','#dcc096','#b8905a','#b8905a','#8a6436'],L:1.06,D:.44,W:.165,R:.94,tk:.07,nl:.56,na:.55,n0:.13,n1:.08,hl:.28,hs:.82,mz:1.15,ha:.15,er:'ronde',es:.55,fu:.035,tl:.34,tt:'pinceau',ft:'pied',lg:.78,chameau:1},
    agouti:{h:.30,n:'agouti',c:['#8a6436','#5e4222','#b48c56','#4a3420','#7a5630','#3a2814'],L:1.55,D:.62,W:.23,R:1.12,tk:-.02,nl:.26,na:.4,n0:.19,n1:.16,hl:.44,hs:1.3,mz:1.05,er:'ronde',es:.9,fu:.05,tl:.04,tt:'boule',lg:.72},
    mangouste:{h:.22,n:'mangouste',c:['#7a6248','#5a4632','#a08a6c','#5e4a36','#8a7056','#4a3828'],pt:3,pf:14,L:2.2,D:.62,W:.24,R:1.06,tk:0,nl:.42,na:.25,n0:.2,n1:.16,hl:.52,hs:1.25,mz:.9,er:'ronde',es:.6,fu:.09,tl:2.0,tt:'fuseau',lg:.95},
    singe:{h:.44,n:'singe',c:['#6b4a2e','#4a3220','#a8835a','#5a3e28','#d9b48a','#3a2818'],L:.98,D:.40,W:.145,R:1.04,tk:.06,nl:.16,na:.95,n0:.13,n1:.11,hl:.30,hs:1.42,mz:.80,ha:.1,mq:0,er:'ronde',es:1.05,fu:.05,tl:1.55,tt:'chat',lg:.86,eye:1},
    lapin:{h:.20,n:'lapin',c:['#9b8b78','#6e5f4e','#efe9de','#a8998a','#b0a08c','#5a4c3e'],L:1.55,D:.74,W:.32,R:1.25,tk:-.05,nl:.2,na:.75,n0:.24,n1:.2,hl:.5,hs:1.75,mz:.85,ha:.1,er:'lapin',es:1.9,fu:.12,tl:.14,tt:'pompon',lg:1.1,lapin:1}
  };
  /* ---------- squelette au repos ---------- */
  function squel(k){const q=Object.assign({},D0,S[k]);const xs=q.L*.34,xh=-q.L*.37,R=q.R,zf=q.W*.60,zh=q.W*.62;
    const J={};J.xs=xs;J.xh=xh;J.zf=zf;J.zh=zh;
    J.cou=[xs+.03,1-q.D*.30];const cn=cos(q.na),sn=sin(q.na);J.tete=[J.cou[0]+cn*q.nl,J.cou[1]+.10+sn*q.nl];J.dir=[cos(-q.ha),sin(-q.ha)];
    J.S=[xs+.015,.70];J.C=[xs-.055,.505];J.P=[xs-.01,.255];J.F=[xs+.005,.055];                       // épaule, coude, poignet, pied
    J.H=[xh+.035,R*.70];J.G=[xh+.115,R*.485];J.K=[xh-.115,R*.275];J.E=[xh-.055,.055];                    // hanche, genou, jarret, pied
    if(q.ft==='plante'||q.ft==='pied'){J.K=[xh-.03,R*.20];J.G=[xh+.10,R*.44];J.P=[xs-.012,.19]}if(q.trompe){J.G=[xh+.05,R*.44];J.K=[xh-.01,R*.18]}if(q.lapin){J.G=[xh+.22,.42];J.K=[xh-.20,.16];J.E=[xh+.10,.05];J.H=[xh+.02,.80]}
    J.Q=[xh-q.D*.36,R-.10];const td=q.tt==='chat'||q.tt==='panache'||q.tt==='levee'||q.tt==='tire'?.25:q.tt==='fouet'?-.15:-1.05,ta=[PI-td*0+(td<0?-td:-td)];// direction de la queue
    J.ta=q.tt==='levee'||q.tt==='tire'?2.0:q.tt==='panache'?2.1:q.tt==='chat'?2.75:q.tt==='fouet'?3.0:q.tt==='renard'||q.tt==='fuseau'?3.35:q.tt==='touffue'?3.9:4.35;const u=[cos(J.ta),sin(J.ta)],t3=q.tl/3;J.Q2=[J.Q[0]+u[0]*t3,J.Q[1]+u[1]*t3];const bd=q.tt==='chat'?.35:q.tt==='panache'?-.9:q.tt==='tire'?-1.3:.18,u2=[cos(J.ta+bd),sin(J.ta+bd)];J.Q3=[J.Q2[0]+u2[0]*t3,J.Q2[1]+u2[1]*t3];const u3=[cos(J.ta+bd*2),sin(J.ta+bd*2)];J.Q4=[J.Q3[0]+u3[0]*t3,J.Q3[1]+u3[1]*t3];
    return{q,J}}
  /* point du repère de la tête : a le long du museau, b vers le haut */
  const hp=(J,a,b)=>[J.tete[0]+J.dir[0]*a-J.dir[1]*b,J.tete[1]+J.dir[1]*a+J.dir[0]*b];
  /* œil : point de la peau (cherché de côté) */
  function oeil(Z,L){const{q,J}=Z,s=q.hs*q.hl/.40,cat=q.hs>1.05&&q.chatte,front=q.er==='lapin'||q.ft==='sabot'||q.ft==='pied'||q.lapin,r=(cat?.0185:front?.0170:.0155)*s*(q.nl>.75?1.05:1),e=q.trompe?[J.tete[0]+.13,J.tete[1]-.03]:hp(J,cat?.142*s:front?.135*s:.146*s,front?.022*s:.026*s);let z=.3;for(let i=0;i<80;i++){const d=field(L,e[0],e[1],z);if(d<.0008)break;z-=Math.max(.0008,d*.8);if(z<.01)break}const zf=(cat||!front)?z*.86:z;let x=e[0];if(cat||!front){x=e[0]+.08;for(let i=0;i<60;i++){const d=field(L,x,e[1],zf);if(d<.0008)break;x-=Math.max(.0008,d*.8)}}return{x,y:e[1],z:zf,r,avant:cat||!front}}
  /* os : 0 bassin, 1 poitrine, 2 cou, 3 tête, 4 mâchoire, 5-7 queue, 8 oreille, 9 bras, 10 avant-bras, 11 pied avant, 12 cuisse, 13 jambe, 14 pied arrière */
  function formes(k,Z){const{q,J}=Z,L=[],{xs,xh,zf,zh}=J,R=q.R,w=q.lg,add=(...p)=>L.push(...p),D=q.D,W=q.W;
    const F=(p,f)=>{p.w=f;return p};// f : longueur de poil relative (0..1)
    // tronc
    add(E(xs-.03,1-D*.53,0,D*.52,D*.53,W,1,0,1),E(q.L*.06,1-D*.5+q.tk*.25,0,q.L*.30,D*.49,W*1.0,1,.10,1),E(-q.L*.17,(1+R)/2-D*.43+q.tk*.7,0,q.L*.25,D*.42-q.tk*.35,W*.93,0,.12,1),E(xh+.02,R-D*.40,0,D*.46,D*.43,W*.95,0,.12,1),C(xs-.02,1-.085,0,xh,R-.10,0,.085,.085,0,.06,1));
    if(q.bosse)add(E(xs-.02,1+q.bosse*.35,0,.24,.12+q.bosse*.5,W*.72,1,.12,1));
    if(q.chameau)add(E(-.02,1.03,0,.235,.235,W*.74,1,.14,1.2));
    add(E(xs+.035,.80,W*.62,.115,.20,.075,1,.09,.9),E(xh+.03,R*.70,W*.62,.155*Math.min(1.2,.7+.3*w),.215,.085,0,.10,.9));
    // cou
    add(C(J.cou[0]-.02,J.cou[1]+.03,0,J.tete[0]-.02,J.tete[1]-.01,0,q.n0,q.n1,2,.12,1),C(xs+.06,1-D*.62,0,(J.cou[0]+J.tete[0])/2+.03,(J.cou[1]+J.tete[1])/2-q.n0*.35,0,q.n0*.95,q.n1*.85,2,.10,1));
    if(q.nl>.75)add(C(J.cou[0]+.02,J.cou[1]+.1,0,J.tete[0]-.03,J.tete[1]-.05,0,q.n0*.85,q.n1,2,.1,1));
    // tête : crâne, front, museau, joues, mâchoire
    const s=q.hs*q.hl/.40,m=q.mz*q.hl/.40,hl=q.hl,P=(a,b)=>hp(J,a,b),a0=P(.05*s,.02*s),a1=P(.13*s,.03*s),b0=P(hl*.40,-.012*s),mf=q.chatte?.66:.86,b1=P(hl*mf,-.030*s-(.012)*m),c0=P(.05*s,-.062*s);
    if(!q.trompe){const ch=q.ft==='patte'&&!q.chatte;add(E(a0[0],a0[1],0,.110*s,.100*s,(ch?.100:.094)*s,3,.05,.75),E(a1[0],a1[1]+(ch?.010:.004)*s,0,.070*s,.058*s,(ch?.076:.068)*s,3,.035,.6));const r0=(ch?.056:.066)*m,r1=(ch?.037:.044)*m,rz=q.mz>1.2?1.2:1;add(C(b0[0],b0[1],0,b1[0],b1[1],0,r0,r1,3,.05,.35));if(rz>1){const e=P(hl*.80,-.035*s);add(E(e[0],e[1],0,.075*m*.8,.055*m,.062*m,3,.05,.2))}
      const ck=P(.10*s,-.030*s);add(E(ck[0],ck[1],.058*s,.066*s,.055*s,.036*s,3,.05,.8));
      const j0=P(.10*s,-.075*s),j1=P(hl*(mf-.10),-.062*s-.014*m);add(C(j0[0],j0[1],0,j1[0],j1[1],0,.040*m,.022*m,4,.022,.3));
      if(q.ft==='patte'||q.ft==='plante'){const st=P(hl*.42,.018*s);add(E(st[0],st[1],.030*s,.05*s,.024*s,.022*s,3,.03,.5));const wk=P(hl*(mf-.08)+(q.chatte?.010:0),-.040*s),wg=q.chatte?1.22:1;add(E(wk[0],wk[1],.026*m*wg,.042*m,.031*m*wg,.028*m*wg,3,.025,.25))}
      if(q.groin){const g=P(hl*.93,-.036*s);add(E(g[0],g[1],0,.028*m,.046*m,.046*m,3,.02,0))}}
    else{add(E(a0[0]+.0,a0[1]-.02,0,.17,.185,.150,3,.08,1),E(a0[0]+.055,a0[1]+.085,.055,.085,.085,.07,3,.06,1));const t=[[a0[0]+.12,a0[1]-.05,.085],[a0[0]+.215,a0[1]-.22,.066],[a0[0]+.245,a0[1]-.42,.052],[a0[0]+.255,a0[1]-.60,.041],[a0[0]+.30,a0[1]-.73,.034]];for(let i=0;i<4;i++)add(C(t[i][0],t[i][1],0,t[i+1][0],t[i+1][1],0,t[i][2],t[i+1][2],4,.05,1));add(C(a0[0]+.04,a0[1]-.13,0,a0[0]+.13,a0[1]-.23,0,.06,.030,3,.04,1))}
    // pattes avant et arrière
    const lb=(a,b,r0,r1,bo,k2,f)=>C(a[0],a[1],a===J.S||a===J.H?(bo<12?zf:zh)*.98:bo<12?zf:zh,b[0],b[1],bo<12?zf:zh,r0,r1,bo,k2,f);
    add(lb(J.S,J.C,.080*w,.054*w,9,.09,.8),lb(J.C,J.P,.053*w,.034*w,10,.03,.45),lb(J.P,J.F,.034*w,.032*w,11,.022,.35),lb(J.H,J.G,.104*Math.min(1.35,w*.6+.45),.066*w,12,.10,.85),lb(J.G,J.K,.060*w,.033*w,13,.035,.5),lb(J.K,J.E,.034*w,.031*w,14,.022,.35));
    if(q.ft==='patte')add(E(J.F[0]+.030,.036*Math.max(1,w*.9),zf,.064*w,.037*w,.044*w,11,.022,.25),E(J.E[0]+.034,.036*Math.max(1,w*.9),zh,.064*w,.036*w,.042*w,14,.022,.25));
    else if(q.ft==='plante')add(E(J.F[0]+.045,.045,zf,.085*w*.72,.030*w,.050*w,11,.03,.3),E(J.E[0]+.04,.045,zh,.105*w*.72,.030*w,.050*w,14,.03,.3));
    else if(q.ft==='pied')add(E(J.F[0]+.008,.045,zf,.046*w,.046,.046*w,11,.03,0),E(J.E[0]+.008,.045,zh,.046*w,.046,.046*w,14,.03,0));
    else add(C(J.F[0]+.004,.085,zf,J.F[0]+.016,.018,zf,.031*w,.042*w,11,.012,0),C(J.E[0]+.004,.085,zh,J.E[0]+.016,.018,zh,.031*w,.042*w,14,.012,0));
    // queue
    if(q.tl>.02){const t=q.tt,r=t==='renard'?[.045,.085,.092,.03]:t==='touffue'?[.045,.062,.058,.018]:t==='panache'?[.05,.07,.068,.03]:t==='chat'?[.030,.027,.024,.018]:t==='fouet'?[.040,.032,.022,.012]:t==='fuseau'?[.085,.066,.044,.012]:t==='boule'||t==='pompon'?[.045,.055,.05,.03]:t==='crins'?[.032,.040,.052,.03]:t==='levee'?[.04,.035,.03,.02]:t==='tire'?[.022,.018,.014,.01]:[.026,.017,.013,.012],f=t==='chat'||t==='fouet'?.6:t==='pinceau'||t==='fine'||t==='tire'?.15:1.35,q1=J.Q,q2=J.Q2,q3=J.Q3,q4=J.Q4,sc=q.lapin?2:1;
      add(C(q1[0]+.03,q1[1],0,q2[0],q2[1],0,r[0]*sc,r[1]*sc,5,.05,f),C(q2[0],q2[1],0,q3[0],q3[1],0,r[1]*sc,r[2]*sc,6,.02,f),C(q3[0],q3[1],0,q4[0],q4[1],0,r[2]*sc,r[3]*sc,7,.02,f));if(t==='pinceau')add(E(q4[0],q4[1]-.02,0,.028,.055,.028,7,.02,1.3))}
    // oreilles
    const es=q.es*s,ez=.052*s,eb=P(.010*s,.092*s);J.O=[eb[0],eb[1],ez];const ty=q.er;
    if(ty==='droite'){for(const d of[-.020,.020])add(C(eb[0]+d*es,eb[1]-.005,ez,eb[0]-.022*es,eb[1]+.105*es,ez+.030*es,.022*es,.006,8,.022,.4))}
    else if(ty==='ronde')add(E(eb[0]-.012,eb[1]+.012*es,ez+.018*s,.016*es,.036*es,.034*es,8,.018,.6));
    else if(ty==='tombante'){add(C(eb[0],eb[1]-.010,ez+.010,eb[0]+.012,eb[1]-.045*es,ez+.050*es,.026*es,.030*es,8,.012,.6),C(eb[0]+.012,eb[1]-.045*es,ez+.050*es,eb[0]+.030,eb[1]-.105*es,ez+.046*es,.030*es,.014*es,8,.02,.6))}
    else if(ty==='tombantelongue'){add(C(eb[0],eb[1]-.02,ez+.01,eb[0]+.01,eb[1]-.06*es,ez+.060*es,.022*es,.028*es,8,.012,.4),C(eb[0]+.01,eb[1]-.06*es,ez+.060*es,eb[0]+.035,eb[1]-.17*es,ez+.066*es,.028*es,.012*es,8,.02,.4))}
    else if(ty==='feuille'){add(C(eb[0]-.012,eb[1]-.018,ez,eb[0]-.040*es,eb[1]+.040*es,ez+.060*es,.014*es,.030*es,8,.016,.5),C(eb[0]-.040*es,eb[1]+.040*es,ez+.060*es,eb[0]-.062*es,eb[1]+.082*es,ez+.105*es,.030*es,.007,8,.02,.5))}
    else if(ty==='cote')add(C(eb[0]-.022,eb[1]-.055,ez+.02,eb[0]-.03,eb[1]-.055,ez+.075*es,.018*es,.031*es,8,.016,.6),C(eb[0]-.03,eb[1]-.055,ez+.075*es,eb[0]-.032,eb[1]-.072,ez+.130*es,.031*es,.012,8,.02,.6));
    else if(ty==='cornet')add(C(eb[0]-.02,eb[1]-.01,ez,eb[0]-.025,eb[1]+.055*es,ez+.018,.020*es,.030*es,8,.016,0),C(eb[0]-.025,eb[1]+.055*es,ez+.018,eb[0]-.022,eb[1]+.095*es,ez+.016,.030*es,.008,8,.02,0));
    else if(ty==='lapin'){for(const d of[-.018,.018])add(C(eb[0]+d,eb[1]-.02,ez*.6,eb[0]-.08*es+d*1.5,eb[1]+.17*es,ez*.6+.030*es,.022*es,.030*es,8,.02,.35));add(C(eb[0]-.08*es,eb[1]+.17*es,ez*.6+.030*es,eb[0]-.105*es,eb[1]+.23*es,ez*.6+.034*es,.034*es,.012,8,.03,.35))}
    else if(ty==='elephant')J.O=[J.tete[0]-.02,J.tete[1]+.06,.128];
    if(q.barbe){const e=P(q.hl*.55,-.13*s);const u=P(q.hl*.52,-.075*s);add(C(u[0],u[1],0,e[0]-.01,e[1]-.05*s,0,.024*s,.008,4,.012,2.2))}if(q.cloche){const u=P(.10,-.10);add(C(u[0],u[1],0,u[0]-.02,u[1]-.12,0,.026,.014,2,.02,1.4))}
    if(q.pis)add(E(xh+.13,R-D*.93+.015,.045,.085*q.pis,.055*q.pis,.055*q.pis,0,.03,0),C(xh+.10,R-D*.98,.045,xh+.10,R-D*1.06,.047,.012,.008,0,.01,0),C(xh+.17,R-D*.98,.045,xh+.17,R-D*1.06,.047,.012,.008,0,.01,0));
    if(q.criniere){add(E(J.tete[0]-.07,J.tete[1]+.01,0,.165,.215,.185,2,.10,2.6),E((J.cou[0]+J.tete[0])/2-.02,(J.cou[1]+J.tete[1])/2-.05,0,.22,.27,.20,2,.12,2.6),E(xs+.05,1-D*.62,0,.17,.20,.15,1,.1,2.2))}
    if(q.laine)add(E(J.tete[0]-.05,J.tete[1]+.055,0,.085,.065,.085,3,.05,1));
    return L}
  /* poids d'os */
  function os(Z,b,x,y,z){const{q,J}=Z,s=z<0?-1:1,az=Math.abs(z),al=(A,B,r)=>{const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1,t=((x-A[0])*dx+(y-A[1])*dy)/l;return 1-ss(-r,r,t)};
    switch(b){case 0:case 1:return[1,s,1-ss(-q.L*.16,q.L*.16,x)];case 2:return[2,0,al(J.cou,J.tete,Math.min(.17,q.nl*.42))];case 3:return[3,0,al(J.tete,hp(J,1,0),.055*q.hs)];case 4:if(q.trompe){return[4,0,1-ss(.02,.34,J.tete[1]-y)]}return[4,0,1-ss(.05*q.hs,.13*q.hs,(x-J.tete[0])*J.dir[0]+(y-J.tete[1])*J.dir[1])];
      case 5:return[5,0,al(J.Q,J.Q2,.05)];case 6:return[6,0,al(J.Q2,J.Q3,.05)];case 7:return[7,0,al(J.Q3,J.Q4,.045)];case 8:{const t=q.er==='elephant'?(J.O[0]+.02-x)/.10:q.er==='tombante'||q.er==='tombantelongue'?(J.O[1]-y)/.05:(Math.hypot(x-J.O[0],y-J.O[1],az-J.O[2]))/.04;return[8,s,1-ss(0,1,t)]}
      case 9:return[9,s,al(J.S,J.C,.10)];case 10:return[10,s,al(J.C,J.P,.055)];case 11:return[11,s,al(J.P,J.F,.045)];case 12:return[12,s,al(J.H,J.G,.12)];case 13:return[13,s,al(J.G,J.K,.06)];case 14:return[14,s,al(J.K,J.E,.045)]}return[0,s,0]}
  /* maillage */
  function peau(k,cs){const Z=squel(k),L=formes(k,Z),EY=Z.oeil=oeil(Z,L);let lo=[9,9,0],hi=[-9,-9,0];for(const p of L){const A=p.t===0?[[p.ax,p.ay,p.az,Math.max(p.r0,p.r0+p.dr)],[p.ax+p.dx,p.ay+p.dy,p.az+p.dz,Math.max(p.r0,p.r0+p.dr)]]:[[p.cx,p.cy,p.cz,Math.max(1/p.ix,1/p.iy,1/p.iz)]];for(const a of A)for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],a[i]-a[3]-.05);hi[i]=Math.max(hi[i],a[i]+a[3]+.05)}}lo[2]=0;
    const lb=G.lab,f=(x,y,z)=>field(L,x,y,z),M=net(f,lo,hi,cs),P=M.P,n=P.length/3,B=new Float32Array(n*4),h=.006;for(let i=0;i<n;i++){let x=P[i*3],y=P[i*3+1],z=Math.abs(P[i*3+2]);const sg=P[i*3+2]<0?-1:1;for(let u=0;u<2;u++){const d=f(x,y,z),gx=f(x+h,y,z)-d,gy=f(x,y+h,z)-d,gz=f(x,y,z+h)-d,l=Math.hypot(gx,gy,gz)||1,e=Math.max(-cs*.6,Math.min(cs*.6,d));x-=gx/l*e;y-=gy/l*e;z-=gz/l*e}P[i*3]=x;P[i*3+1]=y;P[i*3+2]=sg*Math.max(0,z);
      // os de la forme la plus proche, longueur de poil adoucie entre les formes voisines
      let bd=1e9,b=0,sw=0,sf=0;for(const p of L){const d=field([p],x,y,z);if(d<bd){bd=d;b=p.b}const wq=Math.exp(-Math.max(0,d)*42);sw+=wq;sf+=wq*p.w}const w=os(Z,b,x,y,sg*z);B[i*4]=w[0];B[i*4+1]=w[1];B[i*4+2]=w[2];{const de=Math.hypot(x-EY.x,y-EY.y,z-EY.z)/EY.r,nz=w[0]===3?1-ss(Z.q.hl*(Z.q.chatte?.52:.70),Z.q.hl*(Z.q.chatte?.68:.88),(x-Z.J.tete[0])*Z.J.dir[0]+(y-Z.J.tete[1])*Z.J.dir[1])*.7:1;B[i*4+3]=Math.max(0,sf/(sw||1))*(.10+.90*ss(1.1,3.6,de))*nz}}
    return{Z,o:{P,I:M.I,B,N:normals(P,M.I),C:null}}}
  /* pièces dures : yeux, truffe, cornes, bois, défenses, crins, griffes. code : 1 œil, 2 truffe, 3 corne, 4 sabot, 5 ivoire, 6 crin, 7 langue */
  function dur(Z,lod){const{q,J}=Z,P=[],I=[],B=[],N=[],s=q.hs*q.hl/.40,m=q.mz*q.hl/.40,hP=(a,b)=>hp(J,a,b);const push=(g,code,b,side,f)=>{const p=g.attributes.position.array,n=g.attributes.normal.array,b0=P.length/3;for(let i=0;i<p.length/3;i++){P.push(p[i*3],p[i*3+1],p[i*3+2]);N.push(n[i*3],n[i*3+1],n[i*3+2]);const w=typeof b==='function'?b(p[i*3],p[i*3+1],p[i*3+2]):[b,side==null?(p[i*3+2]<0?-1:1):side,0];B.push(w[0],w[1],w[2],-code)}if(g.index)for(const i of g.index.array)I.push(b0+i);else for(let i=0;i<p.length/3;i++)I.push(b0+i);g.dispose()};
    const sph=(r,x,y,z,k)=>{const g=new T.SphereGeometry(r,lod?7:14,lod?5:10);if(k)g.scale(k[0],k[1],k[2]);return g.translate(x,y,z)},tube=(pts,r0,r1,n,rs)=>{const cv=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),g=new T.TubeGeometry(cv,n||14,1,rs||(lod?5:8)),p=g.attributes.position,u=g.attributes.uv,c=new T.Vector3();for(let i=0;i<p.count;i++){const t=u.getX(i),r=r0+(r1-r0)*Math.pow(t,.8);cv.getPoint(t,c);p.setXYZ(i,c.x+(p.getX(i)-c.x)*r,c.y+(p.getY(i)-c.y)*r,c.z+(p.getZ(i)-c.z)*r)}g.computeVertexNormals();return g};
    const cat=q.hs>1.05&&q.chatte,front=q.er==='lapin'||q.ft==='sabot'||q.ft==='pied'||q.lapin;
    {const e=Z.oeil,r=e.r;for(const d of[-1,1]){const k=e.avant?[.55,-.2]:[-.05,-.32];push(sph(r,e.x-r*(e.avant?.45:.1),e.y,d*(e.z-r*(e.avant?.05:.42))),1,3,0);if(!lod){const g=new T.SphereGeometry(r*1.12,14,8,0,PI*2,0,PI*.40);g.rotateX(-d*(e.avant?.05:.30));g.rotateZ(e.avant?.30:.0);push(g.translate(e.x-r*(e.avant?.45:.1),e.y,d*(e.z-r*(e.avant?.05:.42))),8,3,0)}}}
    if(!q.trompe&&!q.groin){const e=hP(q.hl*(q.chatte?.66:.86)+.040*m,-.022*s-.006*m);if(q.ft==='patte'||q.ft==='plante')push(sph((q.chatte?.023:.020)*m,e[0]+(q.chatte?.016*m:0),e[1]+(q.chatte?.010*m:0),0,[.75,.62,1]),2,3,0)}if(q.groin){const e=hP(q.hl*.93+.026*m,-.036*s);for(const d of[-1,1])push(sph(.010*m,e[0],e[1],d*.014*m,[.4,1.2,.8]),2,3,0)}
    const cz=.045*s,cb=hP(.03*s,.098*s);
    if(q.cornes)for(const d of[-1,1]){const c=q.cornes;if(c==='vache')push(tube([[cb[0]-.02,cb[1]-.02,d*cz],[cb[0]-.02,cb[1]+.02,d*(cz+.07)],[cb[0]+.02,cb[1]+.085,d*(cz+.095)]],.019,.004),3,3,0);else if(c==='bison')push(tube([[cb[0]-.02,cb[1]-.03,d*cz*1.5],[cb[0]-.02,cb[1]+.0,d*(cz+.10)],[cb[0]-.0,cb[1]+.09,d*(cz+.095)]],.028,.004),3,3,0);
      else if(c==='bouquetin')push(tube([[cb[0]+.01,cb[1]-.02,d*cz*.7],[cb[0]+.0,cb[1]+.20,d*cz*1.1],[cb[0]-.14,cb[1]+.36,d*cz*1.8],[cb[0]-.32,cb[1]+.33,d*cz*2.5],[cb[0]-.42,cb[1]+.20,d*cz*2.9]],.036,.008,26),3,3,0);else push(tube([[cb[0]-.0,cb[1]-.02,d*cz*.7],[cb[0]-.03,cb[1]+.10,d*cz*1.1],[cb[0]-.12,cb[1]+.17,d*cz*1.6]],.021,.004,14),3,3,0)}
    if(q.bois)for(const d of[-1,1]){const x=cb[0],y=cb[1],z=cz*.75,A=[[x,y-.02,d*z],[x-.05,y+.16,d*(z+.10)],[x-.11,y+.36,d*(z+.19)],[x-.05,y+.58,d*(z+.20)]];push(tube(A,.017,.008,16),3,3,0);push(tube([[x-.01,y+.03,d*(z+.02)],[x+.10,y+.09,d*(z+.06)],[x+.16,y+.17,d*(z+.07)]],.012,.003,8),3,3,0);push(tube([[x-.06,y+.18,d*(z+.11)],[x+.05,y+.25,d*(z+.15)],[x+.10,y+.34,d*(z+.15)]],.012,.003,8),3,3,0);push(tube([[x-.11,y+.37,d*(z+.19)],[x-.20,y+.48,d*(z+.20)],[x-.20,y+.60,d*(z+.17)]],.011,.003,8),3,3,0);push(tube([[x-.07,y+.50,d*(z+.20)],[x+.03,y+.56,d*(z+.23)],[x+.05,y+.64,d*(z+.22)]],.009,.003,6),3,3,0)}
    if(q.palmes)for(const d of[-1,1]){const x=cb[0],y=cb[1];push(tube([[x-.01,y-.02,d*cz],[x-.02,y+.02,d*(cz+.13)],[x-.05,y+.07,d*(cz+.23)]],.022,.030,8),3,3,0);push((()=>{const g=sph(.15,0,0,0,[1.25,.80,.13]);g.rotateX(d*.55);return g.translate(x-.10,y+.165,d*(cz+.30))})(),3,3,0);for(let i=0;i<6;i++){const a=.15+i*.42;push(tube([[x-.10+cos(a)*.13,y+.155+sin(a)*.09,d*(cz+.33)],[x-.10+cos(a)*.23,y+.19+sin(a)*.17,d*(cz+.37)]],.016,.004,4),3,3,0)}}
    if(q.ossicones)for(const d of[-1,1]){push(tube([[cb[0]-.0,cb[1]-.02,d*cz*.6],[cb[0]-.02,cb[1]+.055,d*cz*.8]],.010,.011,4),9,3,0);push(sph(.013,cb[0]-.021,cb[1]+.060,d*cz*.8),4,3,0)}
    if(q.rhino){const a=hP(q.hl*.86,.02*s),b=hP(q.hl*.62,.05*s);push(tube([[a[0]-.02,a[1]-.02,0],[a[0]+.02,a[1]+.12,0],[a[0]-.03,a[1]+.27,0]],.050,.006,14),3,3,0);push(tube([[b[0],b[1]-.02,0],[b[0]+.01,b[1]+.055,0],[b[0]-.01,b[1]+.11,0]],.040,.008,8),3,3,0)}
    if(q.defenses){const a=hP(q.hl*.70,-.06*s);for(const d of[-1,1])push(tube([[a[0],a[1],d*.036*m],[a[0]+.02,a[1]+.02,d*.058*m],[a[0]+.012,a[1]+.075,d*.056*m]],.010,.002,8),5,4,0)}
    if(q.trompe)for(const d of[-1,1])push(tube([[J.tete[0]+.13,J.tete[1]-.15,d*.075],[J.tete[0]+.22,J.tete[1]-.30,d*.10],[J.tete[0]+.36,J.tete[1]-.36,d*.095]],.020,.005,16),5,3,0);
    if(q.er==='elephant')for(const d of[-1,1]){const nu=lod?7:12,nv=lod?6:10,g=new T.PlaneGeometry(1,1,nu,nv),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)+.5,v=p.getY(i)+.5,w=.42*sin(PI*(.30+(1-v)*.60)),X=J.O[0]+.02-u*w,Y=J.O[1]+.055-(1-v)*.54+(u*u)*.05*(v-.35),zz=J.O[2]+.022+Math.pow(u,.75)*.155+.020*sin(u*5+v*7)+.02*sin(v*PI);p.setXYZ(i,X,Y,d*zz)}g.computeVertexNormals();{const g2=g.clone(),ix=g2.index.array,nn=g2.attributes.normal.array;for(let k=0;k<ix.length;k+=3){const q0=ix[k+1];ix[k+1]=ix[k+2];ix[k+2]=q0}for(let k=0;k<nn.length;k++)nn[k]=-nn[k];push(g2,9,(x,y,z)=>[8,d,1-ss(-.02,.10,J.O[0]-x)])}push(g,9,(x,y,z)=>[8,d,1-ss(-.02,.10,J.O[0]-x)])}
    // crinière de cheval / zèbre / girafe : lames de crin le long du cou ; queue de crins
    if(q.crins){const n=lod?12:28,br=q.crins>1,h=q.crins===3?.035:br?.075:.13;for(let i=0;i<n;i++){const t=i/(n-1)*1.06-.06,an0=Math.atan2(J.tete[1]-J.cou[1],J.tete[0]-J.cou[0]),nx=-sin(an0),ny=cos(an0),rr=(q.n0*(1-t)+q.n1*t)*.93,x=J.cou[0]+(J.tete[0]-J.cou[0])*t+nx*rr,y=J.cou[1]+(J.tete[1]-J.cou[1])*t+ny*rr+.02*(1-t),g=new T.PlaneGeometry(.085+.02*(1-t),h,1,4),p=g.attributes.position;for(let k=0;k<p.count;k++){const u=p.getX(k),v=(p.getY(k)/h+.5),c=cos(an0),sn=sin(an0);if(br)p.setXYZ(k,x+c*u+nx*v*h,y+sn*u+ny*v*h,(i%2?.006:-.006));else {const w=1-v,zz=rr*Math.sin(Math.min(1.5,w*1.35))*1.08+.008,dn=rr*(1-Math.cos(Math.min(1.5,w*1.35)));p.setXYZ(k,x+c*u-nx*dn-w*.02,y+sn*u-ny*dn-Math.max(0,w-.6)*h*.9+.014*(1-w),zz+(i%2?.006:0))}}g.computeVertexNormals();{const g2=g.clone(),ix=g2.index.array,nn=g2.attributes.normal.array;for(let k=0;k<ix.length;k+=3){const q0=ix[k+1];ix[k+1]=ix[k+2];ix[k+2]=q0}for(let k=0;k<nn.length;k++)nn[k]=-nn[k];for(const gg of[g,g2]){const N1=gg.attributes.normal.array,P1=gg.attributes.position.array;for(let k=0;k<N1.length;k+=3){const zz=P1[k+2],l=Math.hypot(nx*.6,ny*.6,zz*9)||1;N1[k]=nx*.6/l;N1[k+1]=ny*.6/l;N1[k+2]=zz*9/l}}const w6=(a,b,c)=>os(Z,t>.86?3:2,a,b,c);push(g,6,w6);push(g2,6,w6)}}}
    if(q.tt==='crins'){const n=lod?6:12;for(let i=0;i<n;i++){const a=i/n*6.283,r=.030;push(tube([[J.Q[0]+cos(a)*r*.6,J.Q[1],sin(a)*r*.6],[J.Q2[0]-.03+cos(a)*r,J.Q2[1],sin(a)*r],[J.Q3[0]-.02+cos(a)*r*1.5,J.Q3[1],sin(a)*r*1.5],[J.Q4[0]+.01+cos(a)*r*.9,J.Q4[1]-.05-.05*(i%3),sin(a)*r*.9]],.020,.004,10,5),6,(x,y,z)=>y>J.Q2[1]+.03?[5,0,1-ss(-.05,.05,J.Q[1]-y)]:y>J.Q3[1]?[6,0,1-ss(-.05,.05,J.Q2[1]-y)]:[7,0,1-ss(-.05,.05,J.Q3[1]-y)])}}
    if(q.ft==='patte'&&!lod||q.ft==='plante'&&!lod)for(const[f,zz,b] of[[J.F,J.zf,11],[J.E,J.zh,14]])for(const d of[-1,1])for(const e of[-.024,-.008,.008,.024])push(sph(.0075*q.lg,f[0]+(q.ft==='plante'?.105:.088)*q.lg*(q.ft==='plante'?.72:1),.018,d*(zz+e*q.lg*(q.ft==='plante'?.9:1)),[1.5,.7,.6]),4,b,d);
    const n=P.length/3;return n?{P,I,B:new Float32Array(B),N:new Float32Array(N),C:null}:null}
  const CACHE=new Map();
  function get(k,lod){const key=k+lod;if(CACHE.has(key))return CACHE.get(key);const q=Object.assign({},D0,S[k]),cs=(lod===2?.052:lod===1?.034:HI?.0190:.0255)*(q.L>1.6?1.2:1)*(q.lapin?1.35:1);let r=null;try{const M=peau(k,cs),L=[M.o,dur(M.Z,lod)].filter(Boolean);const g=join(L);g.deleteAttribute('color');r={g,Z:M.Z,q:M.Z.q};let t=0;const p=g.attributes.position.array;for(let i=1;i<p.length;i+=3)if(p[i]>t)t=p[i];r.top=t}catch(e){console.warn('[TGVM] animal',k,e)}CACHE.set(key,r);return r}
  /* pivots envoyés à la carte graphique (15 os) */
  function pivots(Z){const{q,J}=Z,V=(a,z)=>new T.Vector3(a[0],a[1],z||0),hj=hp(J,.05*q.hs,-.03);return[V([0,.8]),V([0,.8]),V(J.cou),V(J.tete),q.trompe?V([J.tete[0]+.12,J.tete[1]-.07]):V(hj),V(J.Q),V(J.Q2),V(J.Q3),new T.Vector3(...J.O),V(J.S,J.zf),V(J.C,J.zf),V(J.P,J.zf),V(J.H,J.zh),V(J.G,J.zh),V(J.K,J.zh)]}
  const POSE=`attribute vec4 bw;attribute vec4 iA,iB,iC,iD,iE,iG;uniform vec3 uJ[15];
vec3 arz(vec3 p,vec3 c,float a){float s=sin(a),k=cos(a);p-=c;return vec3(p.x*k-p.y*s,p.x*s+p.y*k,p.z)+c;}
vec3 ary(vec3 p,vec3 c,float a){float s=sin(a),k=cos(a);p-=c;return vec3(p.x*k+p.z*s,p.y,-p.x*s+p.z*k)+c;}
vec3 arx(vec3 p,vec3 c,float a){float s=sin(a),k=cos(a);p-=c;return vec3(p.x,p.y*k-p.z*s,p.y*s+p.z*k)+c;}
vec3 apose(vec3 p,float b,float s){vec3 g=vec3(1.,1.,s<0.?-1.:1.);bool R=s>0.;
  if(b>11.5){if(b>13.5)p=arz(p,uJ[14]*g,R?iC.w:iC.z);if(b>12.5)p=arz(p,uJ[13]*g,R?iB.w:iB.z);return arz(p,uJ[12]*g,R?iB.y:iB.x);}
  if(b>8.5){if(b>10.5)p=arz(p,uJ[11]*g,R?iC.y:iC.x);if(b>9.5)p=arz(p,uJ[10]*g,R?iA.w:iA.z);p=arz(p,uJ[9]*g,R?iA.y:iA.x);b=1.;}
  if(b>4.5&&b<7.5){if(b>6.5){p=ary(p,uJ[7],iE.x);p=arz(p,uJ[7],iE.z*1.1);}if(b>5.5){p=ary(p,uJ[6],iE.x*.9);p=arz(p,uJ[6],iE.z);}p=ary(p,uJ[5],iE.x*.8);return arz(p,uJ[5],iE.y);}
  if(b>7.5&&b<8.5){p=arz(p,uJ[8]*g,iE.w);p=arx(p,uJ[8]*g,iG.w*g.z);b=3.;}
  if(b>3.5&&b<4.5){p=arz(p,uJ[4],-iG.z);b=3.;}
  if(b>2.5&&b<3.5){p=arz(p,uJ[3],iD.z);p=ary(p,uJ[3],iD.w);b=2.;}
  if(b>1.5&&b<2.5){p=arz(p,uJ[2],iD.x);p=ary(p,uJ[2],iD.y);b=1.;}
  if(b>.5&&b<1.5)p=arz(p,uJ[1],iG.x);return p;}
float apar(float b){return b>13.5?13.:b>12.5?12.:b>11.5?0.:b>10.5?10.:b>9.5?9.:b>8.5?1.:b>7.5?3.:b>6.5?6.:b>5.5?5.:b>4.5?0.:b>3.5?3.:b>2.5?2.:b>1.5?1.:0.;}
vec3 askin(vec3 p){vec3 a=apose(p,bw.x,bw.y);if(bw.z<.004)return a;return mix(a,apose(p,apar(bw.x),bw.y),bw.z);}
`;
  const PAT=`uniform vec3 uC[6];uniform float uPt,uPf,uMg;uniform vec3 uHd;
float ah(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
float an(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(ah(i),ah(i+vec3(1.,0.,0.)),f.x),mix(ah(i+vec3(0.,1.,0.)),ah(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(ah(i+vec3(0.,0.,1.)),ah(i+vec3(1.,0.,1.)),f.x),mix(ah(i+vec3(0.,1.,1.)),ah(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}
/* distance aux cellules (taches, plaques) */
vec2 av(vec3 p){vec3 b=floor(p),f=fract(p);float d=9.,e=9.;for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec3 g=vec3(float(i),float(j),float(k));vec3 o=vec3(ah(b+g),ah(b+g+7.1),ah(b+g+13.7));vec3 r=g+o-f;float q=dot(r,r);if(q<d){e=d;d=q;}else if(q<e)e=q;}return vec2(sqrt(d),sqrt(e));}
uniform float uMq;
vec3 robe(vec3 p,vec3 n,float b,float fu){float up=n.y,y=p.y;float jb=step(8.5,b)*smoothstep(.74,.52,y);float bas=smoothstep(.44,.20,y)*jb;
 vec3 c=mix(uC[0],uC[1],smoothstep(.15,.85,up)*(1.-jb*.8));c=mix(c,uC[2],smoothstep(-.10,-.72,up)*(1.-jb*.55));c=mix(c,uC[3],jb*smoothstep(.62,.34,y));
 bool tete=b>2.5&&b<4.6;vec3 q=p-uHd;if(tete){float mq=smoothstep(.10,.26,q.x)*(uPt>3.5&&uPt<4.5?smoothstep(.27,.34,q.x):1.);if(uMq>.5)mq=max(smoothstep(-.012,-.05,q.y+q.x*.10)*smoothstep(-.02,.08,q.x),smoothstep(.028,.008,length((q.xy-vec2(.128,.052))*vec2(.8,1.)))*step(.018,abs(p.z))*(uPt>7.5?.7:uPt>.5&&uPt<1.5?.35:0.));c=mix(c,uC[4],mq);}
 if(uMg>.5)c=mix(c,uC[5]*(.75+.5*an(p*24.)),smoothstep(1.05,1.6,fu)*.92);
 float t=uPt,k=0.;
 if(t>.5&&t<1.5){float f=uPf;float w=an(p*vec3(3.,4.,3.))*2.2;float s=sin((p.x*(1.-jb)+y*jb*1.0)*f*6.2832+w*2.+abs(p.z)*5.-y*3.*(1.-jb));k=smoothstep(.42,.72,s)*(1.-smoothstep(-.35,-.75,up)*(1.-jb));if(b>4.5&&b<7.6)k=smoothstep(.1,.5,sin(length(p.xy-uHd.xy)*f*7.));if(tete)k=smoothstep(.35,.7,sin(q.y*70.+abs(p.z)*46.))*smoothstep(.12,.02,q.x)*step(-.02,q.y);}
 else if(t<2.5&&t>.5){vec2 v=av(p*uPf*2.1);float r=v.x;float an1=an(p*31.);k=smoothstep(.10,.03,abs(r-.36)-.055*an1)*step(.30,an(p*uPf*7.+3.));k=max(k,smoothstep(.12,.07,r)*step(.55,an(floor(p*uPf*2.1))));if(jb>.5||tete||b>4.5&&b<7.6){v=av(p*uPf*3.6);k=smoothstep(.34,.26,v.x);}k*=1.-.5*smoothstep(-.5,-.9,up);}
 else if(t<3.5&&t>.5){vec2 v=av(p*uPf*1.9);k=smoothstep(.33,.24,v.x)*(1.-smoothstep(-.3,-.7,up))*(tete?.15:1.)*.8;}
 else if(t<4.5&&t>.5){float f=uPf;float w=(an(p*vec3(5.,5.,5.))-.5)*.9;float bd=p.x*(1.-jb)*(1.+.25*smoothstep(-.1,-.5,p.x))-smoothstep(-.12,-.42,p.x)*(1.-jb)*(y-.75)*1.1;float s=sin((bd+jb*y*1.7)*f*6.2832+w*2.);if(b>1.5&&b<2.6)s=sin((p.x*.62-y*.78)*f*6.2832*1.05+w*2.);if(tete)s=sin((q.y*1.3+abs(p.z)*1.6-q.x*.55)*f*13.+w*2.);k=smoothstep(-.12,.12,s)*(1.-smoothstep(-.55,-.85,up)*(1.-jb));}
 else if(t<5.5&&t>.5){vec2 v=av(p*uPf*vec3(1.6,1.45,1.6)*(b>1.5&&b<2.6?1.35:1.)*(jb>.5?1.5:1.));k=smoothstep(.055,.13,v.y-v.x)*(1.-smoothstep(.40,.26,y)*jb)*(1.-smoothstep(-.55,-.9,up)*.8);if(tete)k*=smoothstep(.12,.02,q.x)*.8;}
 else if(t<6.5&&t>.5){float s=an(p*vec3(1.6,1.9,1.9)*uPf+vec3(3.7,1.2,.6))*.7+an(p*vec3(3.7)*uPf+9.)*.3;k=smoothstep(.50,.53,s)*(1.-.8*bas);if(tete)k=smoothstep(.40,.44,abs(p.z)*6.5-.02+.3*step(.12,q.x)*0.)*(1.-smoothstep(.16,.24,q.x));}
 else if(t<7.5&&t>.5){float s=smoothstep(.02,.34,up+(an(p*7.)-.5)*.35)*(1.-jb*smoothstep(.75,.55,y));k=s;if(b>1.5&&b<2.6)k*=.7;if(tete)k=smoothstep(.09,.24,q.x)*.9;if(b>4.5&&b<7.6)k=smoothstep(-.4,.4,up)*.9;}
 else if(t<8.5&&t>.5){float s=smoothstep(.0,.7,up+(an(p*vec3(9.,9.,9.))-.5)*.7)*(1.-jb);k=s*.62;if(tete)k=max(smoothstep(.03,.075,q.y+.10*step(.12,q.x)*0.)*smoothstep(.26,.14,q.x)*.75*(1.-.85*smoothstep(.030,.012,abs(abs(p.z)-.030))*step(.0,q.x)),0.);if(b>6.5&&b<7.6)k=smoothstep(.5,.95,1.-an(p*3.)*.2)*.8;}
 c=mix(c,uC[5],k);return c;}
`;
  function mat(k,sh,K){const R=get(k,sh>=0?0:1)||get(k,1),q=R.q,col=q.c.map(h=>{const c=LC(h);return new T.Vector3(c.r,c.g,c.b)}),u={uJ:{value:pivots(R.Z)},uC:{value:col},uPt:{value:q.pt},uPf:{value:q.pf},uMg:{value:q.criniere||0},uMq:{value:q.mq||0},uHd:{value:new T.Vector3(R.Z.J.tete[0],R.Z.J.tete[1],0)},uFu:{value:q.fu},uS:{value:sh<0?0:(sh+1)/K},uEy:{value:q.eye},uEd:{value:new T.Vector3(...(R.Z.oeil.avant?[.86,.10,.50]:[.38,.05,.92])).normalize()},uDs:{value:q.laine?34:q.fu>.07?78:q.fu>.03?104:140},uWd:ANIU};
    const m=std(null,{roughness:q.fu>0?.88:.72});const D=q.fu<=0;
    const pre=`uniform float uFu,uS;uniform vec3 uWd;varying vec3 vRP,vRN;flat varying float vBn;varying float vFu;\n`;
    const vx=s=>{Object.assign(s.uniforms,u);s.vertexShader=pre+POSE+`vec3 afull(vec3 p,vec3 n){float f=max(0.,bw.w)*uFu;return askin(p+n*(iG.y*.05*step(0.,bw.w)+f*uS));}\n`+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvec3 hP=afull(position,normal);{vec3 hu=abs(normal.y)<.9?normalize(cross(normal,vec3(0.,1.,0.))):vec3(1.,0.,0.),hv=cross(normal,hu);objectNormal=normalize(cross(afull(position+hu*.008,normal)-hP,afull(position+hv*.008,normal)-hP));if(dot(objectNormal,afull(position+normal*.01,normal)-hP)<0.)objectNormal=-objectNormal;}')
      .replace('#include <begin_vertex>',`#include <begin_vertex>\ntransformed=hP;vRP=position;vRN=normal;vBn=bw.x;vFu=bw.w;if(uS>0.&&bw.w>0.){float q=uS*uS*uFu*bw.w;transformed+=vec3(uWd.x*(.5+.5*sin(uWd.z*5.+position.x*7.+position.y*9.))-.35,-.55,uWd.y*.6)*q;}`)};
    m.onBeforeCompile=s=>{vx(s);s.fragmentShader=pre+'uniform float uEy,uDs;uniform vec3 uEd;\n'+PAT+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
{float nd=length(vViewPosition);if(vFu<-.5){float c=floor(-vFu+.5);if(c<1.5){vec3 ir=uEy<.5?vec3(.030,.014,.008):uEy<1.5?vec3(.045,.022,.010):uEy<3.5?vec3(.16,.34,.52):uEy<4.5?vec3(.42,.22,.04):vec3(.30,.38,.08);float de=dot(normalize(vRN),vec3(uEd.xy,uEd.z*sign(vRP.z)));float pu=uEy>4.5?smoothstep(.955,.975,de+.25*max(0.,.0)):smoothstep(.90,.93,de);ir=mix(ir,vec3(.004),pu);ir=mix(ir,vec3(.010,.007,.005),smoothstep(.62,.46,de));diffuseColor.rgb=ir;aEy=1.;}else if(c<2.5){diffuseColor.rgb=vec3(.012,.010,.010);aRo=.35;}else if(c<3.5){float r=an(vRP*vec3(60.,90.,60.));diffuseColor.rgb=mix(vec3(.22,.16,.10),vec3(.42,.34,.24),r)*(.75+.35*sin(vRP.y*170.+vRP.x*90.)*.5+.2);aRo=.6;}else if(c<4.5){diffuseColor.rgb=vec3(.030,.022,.018);aRo=.5;}else if(c<5.5){diffuseColor.rgb=vec3(.78,.70,.55);aRo=.4;}else if(c<6.5){diffuseColor.rgb=uC[5]*(.55+.9*an(vec3(vRP.x*150.,vRP.y*30.,vRP.z*150.)));}else if(c<8.5)diffuseColor.rgb=mix(robe(vRP,vRN,3.,0.),vec3(.02),.55);else diffuseColor.rgb=robe(vRP,vRN,3.,0.);if(uS>0.)discard;}
else{vec3 c=robe(vRP,normalize(vRN),vBn,vFu);float kn=1.-smoothstep(14.,50.,nd);
${D?`float w=an(vRP*vec3(26.,34.,26.)*uPf*.16)*.6+an(vRP*vec3(60.,75.,60.)*uPf*.16)*.4;aBp=(abs(w-.5)*.0075)*kn;c*=.88+.20*smoothstep(.0,.16,abs(w-.5));c*=.88+.22*an(vRP*5.);`:
`float g=an(vRP*uDs)*.62+an(vRP*uDs*2.3+5.)*.38;if(uS>0.){float ln=clamp(vFu*uFu*40.,.0,1.2);if(vFu<.03||g<uS*.80+.10)discard;c*=mix(.55,1.22,uS)*(.84+.32*g);}else{c*=${sh<0&&K===0?'mix(.92,.66+.62*g,kn)':'.50+.30*g'};aBp=g*${(Math.min(.006,q.fu*.16)).toFixed(4)}*kn;}`}
diffuseColor.rgb*=c;}}`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(aRo>0.)roughnessFactor=aRo;if(aEy>.5)roughnessFactor=.06;').replace('#include <common>','#include <common>\nfloat aEy=0.,aRo=-1.,aBp=0.;\nvec3 abump(vec3 sp,vec3 n,float h){vec3 sx=dFdx(sp),sy=dFdy(sp),r1=cross(sy,n),r2=cross(n,sx);float dt=dot(sx,r1);vec3 g=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(dt)*n-g);}')
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nif(aBp!=0.)normal=abump(-vViewPosition,normal,aBp*3.);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.04;if(aEy>.5){vec3 vv=normalize(vViewPosition);float q=max(0.,dot(normalize(vNormal),normalize(vv+vec3(.25,.55,.1))));totalEmissiveRadiance+=vec3(.9)*pow(q,90.);}')};
    m.customProgramCacheKey=()=>'ani'+(D?1:0)+(sh<0&&K===0?1:0);
    const dm=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});dm.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=POSE+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed=askin(position);')};dm.customProgramCacheKey=()=>'anid';m.userData.dm=dm;return m}
  const ANIU={value:new T.Vector3(.15,.05,0)};
  return{S,D0,get,mat,POSE,squel,wind:ANIU,HI,ss}})();
/* ---------- dessin en série, une série par espèce ---------- */
const ANIR=(()=>{const T=THREE,HI=!!XED.detail,LOW=(MOBILE||XED.k==='mobile'||XED.k==='gratuite')&&!XED.heavy,NS=LOW?0:HI?12:6;
  function make(scene,o){o=o||{};const L=new Map(),cost={t:0};
    function lot(k,lod){const key=k+lod;let e=L.get(key);if(e!==undefined)return e;if(cost.t<=0)return null;const t0=performance.now(),R=ANIG.get(k,lod);cost.t-=performance.now()-t0;if(!R){L.set(key,0);return 0}const cap=lod===0?(o.near||12):(o.far||28),fur=lod===0&&NS&&R.q.fu>.012,at={};for(const c of'ABCDEG'){const b=new T.InstancedBufferAttribute(new Float32Array(cap*4),4);b.setUsage(T.DynamicDrawUsage);at[c]=b}
      const g=new T.BufferGeometry();for(const a in R.g.attributes)g.setAttribute(a,R.g.attributes[a]);g.setIndex(R.g.index);for(const c in at)g.setAttribute('i'+c,at[c]);const im=new T.InstancedBufferAttribute(new Float32Array(cap*16),16),ic=new T.InstancedBufferAttribute(new Float32Array(cap*3).fill(1),3);im.setUsage(T.DynamicDrawUsage);ic.setUsage(T.DynamicDrawUsage);
      const M=[],mk=(sh,K)=>{const x=new T.InstancedMesh(g,ANIG.mat(k,sh,K),1);x.instanceMatrix=im;x.instanceColor=ic;x.count=0;x.visible=false;x.frustumCulled=false;x.castShadow=sh<0&&lod<2&&!LOW;x.receiveShadow=true;x.customDepthMaterial=x.material.userData.dm;x.raycast=()=>{};scene.add(x);M.push(x)};mk(-1,fur?NS:0);if(fur)for(let i=0;i<NS;i++)mk(i,NS);
      e={M,at,im,ic,cap,n:0,R};L.set(key,e);return e}
    return{lots:L,begin(ms){cost.t=ms==null?8:ms;for(const e of L.values())if(e)e.n=0},
      /* k espèce ; M matrice ; A : six groupes de quatre angles ; c couleur */
      add(k,M,A,c,lod){const e=lot(k,lod);if(!e)return false;if(e.n>=e.cap)return false;const i=e.n++,j=i*4;e.im.array.set(M,i*16);e.ic.array[i*3]=c.r;e.ic.array[i*3+1]=c.g;e.ic.array[i*3+2]=c.b;let q=0;for(const a of'ABCDEG')e.at[a].array.set(A[q++],j);return true},
      end(){for(const e of L.values()){if(!e)continue;for(const m of e.M){m.count=e.n;m.visible=e.n>0}if(!e.n)continue;for(const b of[e.im,e.ic,...Object.values(e.at)]){b.updateRange.offset=0;b.updateRange.count=e.n*b.itemSize;b.needsUpdate=true}}},hide(){for(const e of L.values())if(e)for(const m of e.M)m.visible=false}}}
  /* ---------- allures : pose des quatre pattes par cinématique inverse, pieds posés au sol ---------- */
  const cl=(v,a,b)=>v<a?a:v>b?b:v,PI=Math.PI;
  function ik(x,y,a,b,dir){const d=cl(Math.hypot(x,y),Math.abs(a-b)+.004,a+b-.002),f=Math.atan2(y,x),q=Math.acos(cl((a*a+d*d-b*b)/(2*a*d),-1,1))*dir,t1=f+q,ex=Math.cos(t1)*a,ey=Math.sin(t1)*a,t2=Math.atan2(y*d/(Math.hypot(x,y)||1)-ey,x*d/(Math.hypot(x,y)||1)-ex);return[t1,t2]}
  const an=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]),ln=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),wr=a=>{while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a};
  /* o : {v vitesse en garrots/s, ph phase 0..1, lie couché 0..1, sit assis 0..1, A sortie} ; rend l'abaissement du corps */
  function gait(Z,o){const J=Z.J,q=Z.q,A=o.A,Fr=o.v*o.v/9.8,run=ANIG.ss(1.1,2.6,Fr),trot=ANIG.ss(.28,.6,Fr)*(1-run),walk=1-run-trot,amp=ANIG.ss(.02,.25,o.v),SL=o.sl,be=walk*.64+trot*.5+run*.34,lift=(.055*walk+.10*trot+.15*run)*(q.lapin?1.5:1),lie=o.lie||0,sit=o.sit||0;
    // décalages de phase : arrière gauche, avant gauche, arrière droite, avant droite
    const off={w:[0,.25,.5,.75],t:[0,.5,.5,0],r:q.lapin?[0,.45,.04,.52]:[0,.42,.10,.55]};let drop=0;const bob=o.bob||0;
    for(let i=0;i<4;i++){const fr=i%2===1,sd=i>1?1:0,p0=(o.ph+off.w[i]*walk+off.t[i]*trot+off.r[i]*run)%1,N=fr?[J.S,J.C,J.P,J.F]:[J.H,J.G,J.K,J.E],st=p0<be,u=st?p0/be:(p0-be)/(1-be),sw=st?.5-u:-.5+u*u*(3-2*u),fx=N[3][0]+sw*SL*be*amp+(run*(fr?.05:-.02)),fy=N[3][1]+(st?0:Math.sin(u*PI)*lift*amp);
      const l1=ln(N[0],N[1]),l2=ln(N[1],N[2]),l3=ln(N[2],N[3]),r1=an(N[0],N[1]),r2=an(N[1],N[2]),r3=an(N[2],N[3]);
      // le bas de la patte : presque droit à l'appui, replié en l'air
      const fold=st?(u>.7?-(u-.7)/.3*(fr?.35:.55):0)*amp:-(fr?1.35:.95)*Math.sin(Math.min(1,u*1.15)*PI)*amp*(.7+.5*run)-(1-u)*(fr?.35:.55)*amp,g3=r3+fold*(q.lapin&&!fr?.3:1)+sw*.55*amp*be;
      const cy=o.dy||0,ax=fx-Math.cos(g3)*l3-N[0][0],ay=fy-Math.sin(g3)*l3-(N[0][1]+cy+(fr?o.pt:-o.pt)*(Math.abs(N[0][0]))),dir=wr(r2-r1)<0?1:-1,[t1,t2]=ik(ax,ay,l1,l2,dir);let d1=wr(t1-r1),d2=wr(t2-r2)-d1,d3=wr(g3-r3)-wr(t2-r2);
      if(lie>0){const a=fr?[-.75,2.05,-1.55]:[1.15,-1.75,1.25];d1=d1*(1-lie)+a[0]*lie;d2=d2*(1-lie)+a[1]*lie;d3=d3*(1-lie)+a[2]*lie}
      if(sit>0){const a=fr?[.10,-.02,-.05]:[1.35,-1.55,1.15];d1=d1*(1-sit)+a[0]*sit;d2=d2*(1-sit)+a[1]*sit;d3=d3*(1-sit)+a[2]*sit}
      if(fr){A[0][sd]=d1-(o.sp||0);A[0][sd+2]=d2;A[2][sd]=d3}else{A[1][sd]=d1;A[1][sd+2]=d2;A[2][sd+2]=d3}}
    return drop}
  /* posture complète d'une bête. o : v, ph, lie (couché), sit (assis), broute 0..1, n/ny (cou), h/hy (tête), tx/ty/tz (queue), e/er (oreilles), m (gueule), f (ventre), saut ; rend {dy, tangage} en garrots */
  function posture(Z,o,A){const q=Z.q,v=o.v||0,Fr=v*v/9.8,run=ANIG.ss(1.1,2.6,Fr),lie=o.lie||0,sit=(o.sit||0)*(1-lie),br=o.broute||0,ph=((o.ph||0)%1+1)%1;const c=Math.cos(ph*6.2832),s=Math.sin(ph*6.2832);
    // galop : le dos se tend et se ramasse, le corps bascule
    const flex=run*.20*Math.sin(ph*6.2832+.6),pitch=run*.085*s+sit*.60+(o.pitch||0),dyr=run*.055*c+(1-run)*ANIG.ss(.05,.3,v)*.010*Math.cos(ph*12.566);
    gait(Z,{v,ph,lie,sit,A,sl:(.70+.98*Math.sqrt(Math.max(.02,Fr)))*(q.lapin?1.5:1),pt:0,dy:dyr-lie*.50,sp:flex});
    if(sit>0){for(const i of[0,1])A[0][i]-=pitch*sit;}
    const legN=q.nl+q.hl*.8,down=br*Math.min(2.0,Math.max(.75,(q.na+.95+(legN<.75?.25:0))));A[3][0]=(o.n||0)-down*.82-sit*.42+lie*.10-run*.10+(1-run)*ANIG.ss(.05,.3,v)*.02*s;A[3][1]=(o.ny||0)*(1-br*.7);A[3][2]=(o.h||0)-br*.12-sit*.12+run*.10;A[3][3]=(o.hy||0)*(1-br*.6);
    A[4][0]=o.tx||0;A[4][1]=(o.ty||0)-sit*.25+(q.tt==='boule'?0:lie*.12);A[4][2]=o.tz||0;A[4][3]=o.e||0;A[5][0]=flex;A[5][1]=o.f||0;A[5][2]=o.m||0;A[5][3]=o.er||0;
    return[dyr-lie*(Math.min(.62,.98-q.D)-.03)-sit*.06,pitch]}
  return{make,gait,posture,NS,HI,LOW,ik,cl,wr}})();

/* ---------- intégration au jeu ---------- */
const XANI=(()=>{const T=THREE,D=ME._d,PL=ME.PL,{HI,LOW,wr,cl}=ANIR,U=4.83/1.8,ss=ANIG.ss,S=ANIG.S,C={on:true,n:[0,0,0],err:null};
  const R=ANIR.make(scene,{near:HI?10:6,far:HI?44:26}),NR=(LOW?0:HI?19:12)*(XED.k==='ultime'?1.4:1),MR=(LOW?34:HI?95:60),FR=(LOW?150:HI?520:340);
  /* hauteur réelle visée par l'ancien module (sert à garder les variantes de taille) */
  const HR={biche:1.5,sanglier:.95,mangouste:.35,lapin:.3,renard:.5,bouquetin:1.45,loup:.9,ours:1.55,oursblanc:1.7,jaguar:.9,lion:1.35,zebre:1.6,girafe:5,elephant:3.3,singe:.75,agouti:.5,chameau:2.2,elan:2.4,tigre:1.15,hyene:.9,rhinoceros:1.85,hippopotame:1.5,bison:1.9};
  const HERB=/biche|cerf|zebre|girafe|elephant|bison|elan|bouquetin|chameau|vache|cheval|cabri|mouton|lapin|agouti|rhino|hippo|sanglier|cochon/,CHIEN=/^(chien|berger|labrador|husky|creole)$/,PETIT=/biche|zebre|girafe|elephant|bison|elan|bouquetin|chameau|vache|cabri|mouton|ours|sanglier|lion|cheval/;
  const M=new T.Matrix4(),Q=new T.Quaternion(),Q2=new T.Quaternion(),Q3=new T.Quaternion(),P=new T.Vector3(),V1=new T.Vector3(),V2=new T.Vector3(),SC=new T.Vector3(),YY=new T.Vector3(0,1,0),ZZ=new T.Vector3(0,0,1),XX=new T.Vector3(1,0,0),W1=new T.Color(1,1,1),A=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],rd=Math.random;
  let tt=0,fr=0;
  const neuf=(k,sc,c)=>({k,sc,c:c||W1,hd:null,v:0,ph:rd(),lie:0,sit:0,br:0,n:0,ny:0,h:0,hy:0,tx:0,vtx:0,ty:0,vty:0,tz:0,e:0,er:0,m:0,pit:0,rol:0,w:0,sd:rd(),md:'',mt:0,joie:0,souf:0,oy:0});
  /* ressort amorti */
  const res=(o,a,va,cible,k,c,dt)=>{o[va]+=(k*(cible-o[a])-c*o[va])*dt;o[a]+=o[va]*dt;o[a]=cl(o[a],-1.9,1.9)};
  /* anime et dessine une bête : x,y,z au sol, cap, vitesse (unités/s) */
  function bete(o,x,y,z,hd,sp,st,dt,opt){const c=camera.position,dx=x-c.x,dy=y-c.y,dz=z-c.z,d2=dx*dx+dy*dy+dz*dz;if(d2>FR*FR)return false;const q=S[o.k],g=q.h*U*o.sc;
    if(o.hd==null)o.hd=hd;const dh=wr(hd-o.hd),tr=cl(dh*7,-6,6);o.hd+=dh*Math.min(1,dt*7);const v=sp/g;o.v+=(v-o.v)*Math.min(1,dt*7);const Fr=o.v*o.v/9.8;o.ph=(o.ph+o.v*dt/((.70+.98*Math.sqrt(Math.max(.02,Fr)))*(q.lapin?1.5:1)))%1;
    const mv=o.v>.12,run=ss(1.1,2.6,Fr),prox=opt&&opt.prox!=null?opt.prox:1e9;
    // humeur au repos : brouter, regarder, se coucher, s'asseoir, se gratter
    if(mv){if(o.md!=='marche'){o.md='marche';o.mt=0}}else if(st==='eat'){o.md='mange'}else{o.mt-=dt;if(o.md==='marche'||o.md==='mange'||o.mt<=0){const r=rd();o.mt=4+rd()*8;o.md=HERB.test(o.k)?(r<.62?'broute':r<.82?'regarde':'couche'):CHIEN.test(o.k)||/loup|renard|chat|hyene/.test(o.k)?(r<.45?'assis':r<.7?'regarde':r<.88?'couche':'renifle'):r<.4?'couche':r<.75?'regarde':'renifle';if(o.md==='couche'){o.mt=14+rd()*22;if(opt&&opt.repos)opt.repos(o.mt)}}}
    if(opt&&opt.md)o.md=opt.md;const alerte=prox<(opt&&opt.peur||0)*1.7&&!mv;if(alerte&&(o.md==='broute'||o.md==='couche'))o.md='regarde';
    const k3=Math.min(1,dt*3.2),k6=Math.min(1,dt*6);o.lie+=((o.md==='couche'?1:st==='stalk'?.30:0)-o.lie)*(mv?k6:k3*.6);o.sit+=((o.md==='assis'?1:0)-o.sit)*(mv?k6:k3);o.br+=((o.md==='broute'?1:o.md==='mange'?.95:o.md==='renifle'?.8:0)-o.br)*k3;
    // regard : vers le joueur quand il approche, sinon au hasard
    let ty=0,tp=0;if(opt&&opt.px!=null&&prox<46&&o.md!=='broute'&&o.md!=='mange'){const a=wr(Math.atan2(opt.py-z,opt.px-x)-o.hd);if(Math.abs(a)<2.1)ty=cl(-a,-1.25,1.25)}else if(!mv)ty=Math.sin(tt*.37+o.sd*40)*Math.sin(tt*.23+o.sd*70)*.8;ty-=tr*.05;o.ny+=(ty*.55-o.ny)*k3;o.hy+=(ty*.45-o.hy)*k3;o.n+=((st==='stalk'||st==='hunt'?-.45:alerte?.16:0)+(o.br>.5?Math.sin(tt*2.1+o.sd*9)*.03:0)-o.n)*k3;o.h+=((o.br>.5?Math.sin(tt*6.3+o.sd*9)*.025:0)-o.h)*k6;
    // queue : ressorts, remuée par l'humeur, lancée par les virages et les secousses
    const by=run*Math.cos(o.ph*6.2832)*.5,wag=CHIEN.test(o.k)?Math.sin(tt*(9+o.joie*5)+o.sd*9)*(.18+.55*o.joie)*(o.md==='couche'?.3:1):o.k==='chat'?Math.sin(tt*1.4+o.sd*20)*.42:/vache|cheval|zebre|bison|elephant|girafe|lion|tigre/.test(o.k)?Math.pow(Math.sin(tt*.9+o.sd*30),3)*.75:Math.sin(tt*1.1+o.sd*20)*.12;
    res(o,'tx','vtx',wag+tr*.16,70,7.5,dt);res(o,'ty','vty',(o.k==='biche'&&run>.3?1.5:CHIEN.test(o.k)?-.15-.25*o.joie:0)+run*(-.45)+by*.8,55,6.5,dt);o.tz+=((o.k==='chat'?Math.sin(tt*.8+o.sd*9)*.35:0)-run*.12+by*.3-o.tz)*k6;
    const tic=Math.sin(tt*2.7+o.sd*90)>.985?.5:0;o.e+=((run*.55+(alerte?-.18:0)+tic)-o.e)*Math.min(1,dt*12);o.er+=(((q.er==='tombante'||q.er==='tombantelongue')?-by*.7+run*.35:tic*.4)+(q.er==='elephant'?Math.sin(tt*1.7+o.sd*8)*.16+.05:0)-o.er)*Math.min(1,dt*9);
    if(run>.4)o.souf=Math.min(1,o.souf+dt*.25);else o.souf=Math.max(0,o.souf-dt*.06);o.m+=((st==='hunt'||st==='charge'?.42:o.md==='broute'?.05+.06*Math.sin(tt*7+o.sd*9):(CHIEN.test(o.k)||/loup|lion|tigre/.test(o.k))?o.souf*(.24+.05*Math.sin(tt*14)):0)+(opt&&opt.cri||0)-o.m)*Math.min(1,dt*10);
    // pente du sol sous les pattes
    if(!(opt&&opt.plat)&&d2<8100&&((fr+(o.sd*7|0))%3===0)){const cx=Math.cos(o.hd),sx=Math.sin(o.hd),L=q.L!=null?q.L:1.12,a=g*L*.37,w=g*.22,h1=gHm(x+cx*a,z+sx*a),h2=gHm(x-cx*a,z-sx*a),h3=gHm(x-sx*w,z+cx*w),h4=gHm(x+sx*w,z-cx*w);o.tp=cl(Math.atan2(h1-h2,2*a),-.6,.6);o.tr2=cl(Math.atan2(h3-h4,2*w),-.35,.35)}
    o.pit+=((o.tp||0)-o.pit)*k6;o.rol+=((o.tr2||0)*.7-tr*run*.05-o.rol)*k6;
    let lod=d2<(NR*(.55+.45*Math.min(2.2,q.h)))**2?0:d2<MR*MR*(.6+.4*Math.min(3,q.h))?1:2;const G=ANIG.get(o.k,lod===0?0:1);if(!G)return false;const sit=o.sit*(1-o.lie);
    const pd=ANIR.posture(G.Z,{v:o.v,ph:o.ph,lie:o.lie,sit:o.sit,broute:o.br,n:o.n,ny:o.ny,h:o.h,hy:o.hy,tx:o.tx,ty:o.ty,tz:o.tz,e:o.e,er:o.er,m:o.m,f:(opt&&opt.f||0)+Math.sin(tt*(1.4+o.souf*4)+o.sd*9)*.05},A);
    Q.setFromAxisAngle(YY,-o.hd);Q3.copy(Q);Q2.setFromAxisAngle(ZZ,o.pit);Q3.multiply(Q2);Q2.setFromAxisAngle(XX,o.rol);Q3.multiply(Q2);Q.copy(Q3);Q2.setFromAxisAngle(ZZ,pd[1]);Q.multiply(Q2);
    const px=sit*G.Z.J.xs*g,py=(1-sit)*.6*g;V1.set(px,py,0).applyQuaternion(Q);V2.set(px,py,0).applyQuaternion(Q3);P.set(x,y+pd[0]*g,z).add(V2).sub(V1);M.compose(P,Q,SC.set(g,g,g));
    if(lod===2&&d2>FR*FR*.98)return false;for(let l=lod;l<3;l++)if(R.add(o.k,M.elements,A,o.c,l)){C.n[l]++;return true}return false}
  const cache=(a,L,v)=>{if(a.__cv===v)return;a.__cv=v;for(const m of L){if(!m)continue;m.traverse(o=>{if(!o.isMesh)return;if(v){if(o.layers.mask!==0){o.userData.anL=o.layers.mask;o.layers.mask=0}}else if(o.userData.anL){o.layers.mask=o.userData.anL;delete o.userData.anL}})}};
  /* ---------- faune du pays ---------- */
  const oldH={};function base(a){const k=a.k+(a.alt?'!':'');if(oldH[k]==null){const g=a.alt&&a.S.alt?a.S.alt.g:a.S.bodyG;g.computeBoundingBox();oldH[k]=g.boundingBox.max.y}return oldH[k]}
  const esp=a=>a.k==='biche'&&a.alt?'cerf':a.k==='lion'&&(a.__sx=a.__sx==null?rd():a.__sx)<.55?'lionne':S[a.k]?a.k:null;
  const suivi=[];
  function petit(m,x,y){return{m,o:neuf(m.__o.k,.5+rd()*.12,m.__o.c),x:x+2,y:y+2,hd:m.hd,sp:0,a:rd()*6.28,j:0}}
  function faune(dt){const on=PL.ctrl,px=on?PL.x:null,py=on?PL.y:null;
    if(typeof FAUNA!=='undefined')for(const a of FAUNA.land){if(a.__k===undefined){a.__k=esp(a);if(a.__k){let mul=1;const t=HR[a.k];if(t)mul=cl(a.g.scale.y*base(a)/(t*U),.6,1.5);if(a.k==='lion'||a.alt)mul=1;const c=a.mt?a.mt.color.clone():new T.Color(1,1,1);if(!/ours|loup/.test(a.k)){const v=.86+rd()*.26;c.setRGB(v,v*(.97+rd()*.06),v*(.94+rd()*.08))}a.__o=neuf(a.__k,mul*(a.S.ferme?.94+rd()*.12:1),c);if(PETIT.test(a.k)&&!a.alt&&rd()<.34)a.__bb=petit(a,a.x,a.y)}}
      if(!a.__k)continue;const y=a.g.position.y,dP=on?Math.hypot(a.x-px,a.y-py):1e9,o=a.__o,ok=C.on&&root(a.g)&&bete(o,a.x,y,a.y,a.hd,a.sp,a.st,dt,{px,py,prox:dP,peur:a.S.pred?0:a.S.flee,repos:t=>{if(a.st==='idle')a.t=Math.max(a.t,t)}});cache(a,[a.body,...a.legs],ok);
      const b=a.__bb;if(b&&C.on){let tx=a.x-Math.cos(a.hd+b.a*.12)*2.2*o.sc*S[o.k].h*U*.6,ty=a.y-Math.sin(a.hd+b.a*.12)*2.2*o.sc*S[o.k].h*U*.6;b.j-=dt;if(b.j<-8)b.j=rd()<.4?3:0;if(b.j>0){const w=tt*1.7+b.a;tx+=Math.cos(w)*6;ty+=Math.sin(w)*6}const dx=tx-b.x,dy=ty-b.y,d=Math.hypot(dx,dy);if(d>120){b.x=tx;b.y=ty}const vv=d>1.4?Math.min(a.S.run*1.15,Math.max(a.sp,d*.9)):0;b.sp+=(vv-b.sp)*Math.min(1,dt*4);if(d>.4&&b.sp>.3){b.hd=Math.atan2(dy,dx);b.x+=Math.cos(b.hd)*b.sp*dt;b.y+=Math.sin(b.hd)*b.sp*dt}bete(b.o,b.x,gHm(b.x,b.y),b.y,b.hd,b.sp,a.st==='idle'?'idle':'',dt,{px,py,prox:dP,peur:20,f:.35})}}
    if(typeof NAT2!=='undefined')sauv(NAT2.wild,dt,px,py,on)}
  function sauv(L,dt,px,py,on){if(!L)return;for(const a of L){if(a.__k===undefined){a.__k=S[a.k]?a.k:null;if(a.__k){const v=.88+rd()*.22;a.__o=neuf(a.__k,.92+rd()*.16,new T.Color(v,v,v))}}if(!a.__k)continue;const dP=on?Math.hypot(a.x-px,a.y-py):1e9,ok=C.on&&bete(a.__o,a.x,a.g.position.y,a.y,a.hd,a.sp,a.st,dt,{px,py,prox:dP,peur:a.d[5]==='pred'?0:a.d[6]});cache(a,a.g.children,ok)}}
  const root=g=>{let o=g;while(o){if(o.visible===false)return false;if(o===scene)return true;o=o.parent}return false};
  /* ---------- compagnon du joueur ---------- */
  function compagnon(dt){if(typeof PETS==='undefined')return;const g=PETS.G,p=PETS.pet;if(!g||!p||!S[p.k])return;if(!g.visible||!root(g)){return}
    if(!g.__o||g.__o.k!==p.k)g.__o=neuf(p.k,1);const o=g.__o,x=g.position.x,z=g.position.z,hd=-g.rotation.y;const v=dt>0?Math.min(26,Math.hypot(x-(g.__x==null?x:g.__x),z-(g.__z==null?z:g.__z))/dt):0;g.__x=x;g.__z=z;g.__v=(g.__v||0)+(v-(g.__v||0))*Math.min(1,dt*8);o.joie+=((p.joy>50?.75:.2)-o.joie)*Math.min(1,dt);
    const ok=C.on&&bete(o,x,g.position.y,z,hd,g.__v<.4?0:g.__v,'',dt,{px:PL.x,py:PL.y,prox:3,plat:PL.mode!=='walk',md:g.__v>.6?'marche':(g.__at=(g.__at||0)+dt)>2.2?(g.__at>26?'couche':'assis'):'regarde'});if(g.__v>.6)g.__at=0;cache(g,g.children,ok)}
  /* ---------- animaux de ferme : au pré, autour des villages ---------- */
  const B0=new T.BoxGeometry(.01,.01,.01),FER={vache:['🐄 Des vaches au pré',4,1.3,9],vachebrune:['🐄 Des vaches créoles au pré',4,1.3,9],cabri:['🐐 Des cabris',5,1.6,12],mouton:['🐑 Des moutons',6,1.3,10],cheval:['🐎 Des chevaux',3,2.0,19],cochon:['🐖 Des cochons',4,1.4,9]};
  if(typeof FAUNA!=='undefined')for(const k in FER){const f=FER[k];FAUNA.LAND[k]={n:f[0],kind:k,ferme:1,pack:f[1],walk:f[2],run:f[3],flee:3.2,hip:1,hz:.3,ly:1,ll:1,lw:.1,warn:f[0]+' : tu peux approcher doucement.',bodyG:B0,legG:B0}}
  let ft=2;function ferme(dt){ft-=dt;if(ft>0||typeof FAUNA==='undefined')return;ft=3.5;if(!PL.ctrl||C.on===false)return;let n=0;for(const a of FAUNA.land)if(a.S.ferme)n++;if(n>(LOW?4:9))return;let V=null,bd=1500;for(const t of TOWNS){if(t.type==='city')continue;const d=Math.hypot(t.x-PL.x,t.y-PL.y);if(d<bd){bd=d;V={x:t.x,y:t.y,r:(t.r||250)}}}
    const vi=typeof XREL!=='undefined'&&XREL.village?XREL.village(PL.x,PL.y):null;if(vi){const d=Math.hypot(vi.x-PL.x,vi.y-PL.y);if(d<bd){bd=d;V={x:vi.x,y:vi.y,r:170}}}if(!V)return;
    const cold=coldAt(V.y),bio=typeof XBIO!=='undefined'?XBIO.at(V.x,V.y).k:'',L=cold>.4?['mouton','cheval','cabri']:/savane|desert/.test(bio)?['vachebrune','cabri','cabri']:/jungle|lagon/.test(bio)?['cochon','cabri','vachebrune']:/prairie/.test(bio)?['cheval','vache','vache','mouton']:['vache','vachebrune','cabri','cheval','mouton','cochon'];
    for(let i=0;i<8;i++){const a=rd()*6.283,r=V.r+40+rd()*230,x=V.x+Math.cos(a)*r,y=V.y+Math.sin(a)*r,d=Math.hypot(x-PL.x,y-PL.y);if(d<45||d>620)continue;if(isWater(x,y)||nearRoad(x,y,18)||typeof HG!=='undefined'&&HG.near(x,y,26)||XREL.slope&&XREL.slope(x,y,14)>.42)continue;const k=pk(L),h0=rd()*6.283;for(let q=0;q<FER[k][1];q++){const w=FAUNA.spawn(k,x+(q%3)*6+rd()*3,y+(q/3|0)*7+rd()*3);w.hd=h0+(rd()-.5)*1.6;w.t=6+rd()*14}break}}
  const pk=a=>a[(rd()*a.length)|0];suivi.push(ferme);
  /* les troupeaux restent groupés */
  let gt=0;suivi.push(dt=>{gt-=dt;if(gt>0||typeof FAUNA==='undefined')return;gt=1.4;const L=FAUNA.land;for(const a of L){if(!a.S.pack||a.S.pred||a.st!=='walk')continue;let x=0,y=0,n=0;for(const b of L)if(b!==a&&b.k===a.k&&Math.hypot(b.x-a.x,b.y-a.y)<130){x+=b.x;y+=b.y;n++}if(n&&Math.hypot(x/n-a.x,y/n-a.y)>14)a.hd=Math.atan2(y/n-a.y,x/n-a.x)+(rd()-.5)*.8}});
  let last=performance.now();
  function tick(){const n=performance.now(),dt=Math.min(.08,(n-last)/1000);last=n;tt+=dt;fr++;ANIG.wind.value.set(Math.cos(tt*.13)*.35,Math.sin(tt*.17)*.35,tt);R.begin(tt<15?14:6);C.n[0]=C.n[1]=C.n[2]=0;try{faune(dt);compagnon(dt);for(const f of suivi)f(dt)}catch(e){if(!C.err){C.err=String(e&&e.stack||e);XERR('animaux',e)}}R.end()}
  XT.postDay=XT.postDay||[];XT.postDay.push(tick);
  return{C,R,bete,neuf,suivi,tick,HERB,CHIEN,NR,MR,FR,U,cache,root,t:()=>tt}})();
