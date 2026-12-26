/* =====================================================================
   BARRAGE DE VALMONT 3.8l — le terrain : un vrai lac de montagne plein d'eau, une gorge taillée
   dans le bord du plateau, le barrage-voûte posé en travers, et le bassin à son pied.
   Repère du barrage : u le long de la crête, v vers l'aval (mêmes axes que le lac).
   ===================================================================== */
const XBAR=(()=>{const D=DAM,R=RESERVOIR,c=Math.cos(D.a),s=Math.sin(D.a),TAU=Math.PI*2;
  const EAU=R.H-2,CRETE=352,PLATEAU=366,FOND=13,POOL=9,RK=420,VC=272;          // niveaux ; rayon de la voûte et son centre (u=0, v=VC)
  const loc=(x,y)=>{const dx=x-D.x,dy=y-D.y;return[dx*c+dy*s,-dx*s+dy*c]},abs=(u,v)=>[D.x+u*c-v*s,D.y+u*s+v*c];
  const[LU,LV]=loc(R.x,R.y);                                                    // centre du lac
  const arc=(u,r)=>VC-Math.sqrt(Math.max(0,r*r-u*u));                           // v de la voûte de rayon r à l'abscisse u
  const bas={u:0,v:44,ru:152,rv:142},lac2={u:-190,v:372,ru:205,rv:128};         // bassin au pied du barrage et lac de compensation
  const inEl=(E,u,v)=>Math.hypot((u-E.u)/E.ru,(v-E.v)/E.rv);
  const bords=v=>v<0?95:95+210*sstep(60,620,v),raide=v=>v<0?1.62:lerp(1.62,.8,sstep(80,620,v));   // largeur du fond et pente des parois de la gorge
  let HC=null;/* terrain de la centrale, bien plat */
  function h(h0,x,y){{const ex=Math.abs(x-HYDRO.x-10),ey=Math.abs(y-HYDRO.y-4);if(ex<330&&ey<300){if(HC==null){HC=1;HC=Math.round(groundH(HYDRO.x,HYDRO.y))}const d=Math.max(ex-128,ey-92,0);if(d<150&&HC!==1)return lerp(HC,h0,sstep(0,150,d))}}
    const dx=x-D.x,dy=y-D.y;if(dx>2300||dx<-2300||dy>1500||dy<-2100)return h0;const[u,v]=loc(x,y);let q=h0;
    const n=vnoise(x*.021,y*.021),n2=vnoise(x*.0062+3,y*.0062),n3=vnoise(x*.075,y*.075),au=Math.abs(u);
    // le lac : fond creusé, rives au-dessus de l'eau
    const lr=Math.hypot((u-LU)/R.rx,(v-LV)/R.ry)+(n2-.5)*.07;
    if(lr<1.75&&v<-60){const rive=EAU+9+n*13+26*sstep(1.05,1.6,lr);q=lerp(Math.max(q,rive),q,sstep(1.35,1.75,lr))}
    // le plateau avance jusqu'au barrage
    if(v>-620&&v<900&&au<1300){const vs=-430*sstep(430,1120,au+(n2-.5)*160),k=(1-sstep(vs,vs+500+n2*120,v+(n-.5)*70))*sstep(-600,-430,v)*(1-sstep(1050,1300,au));if(k>0)q=lerp(q,Math.max(q,PLATEAU+n*12+(n2-.5)*16),k)}
    // rochers en gradins dans la pente
    if(v>-40&&v<560&&au<900&&q>60&&q<PLATEAU-6){const e=34,o=(n2-.5)*58+(n-.5)*26,f=(q+o)/e,g=Math.floor(f),t=f-g;q=lerp(q,(g+sstep(.22,.80,t))*e-o,.42*sstep(60,110,q)*sstep(.25,.6,n2+.15))}
    if(lr<1.12){const k=1-sstep(.985,1.05,lr);if(k>0)q=lerp(q,EAU-5-62*Math.pow(Math.max(0,1-lr*lr),.55)-n*3,k)}
    // la gorge : du lac jusqu'en bas
    if(v>-560&&v<900&&au<760){const t=au+(n-.5)*26*sstep(20,120,Math.abs(v-0)+au*.2)+(n3-.5)*5,b=bords(v),am=sstep(-470,-170,v);
      const f=lerp(EAU-66,FOND+(v>200?(v-200)*.012:0),am),p=lerp(1.15,raide(v),am),bb=lerp(250,b,am);let g=f+Math.max(0,t-bb)*p+0;
      const mur=(n2-.5)*34+(n-.5)*16;g+=mur*sstep(0,70,t-bb)+420*Math.pow(sstep(430,900,v+(n2-.5)*90),1.4);if(g<q)q=g}
    // terre-pleins de chaque côté de la crête : on arrive à pied sur le barrage
    if(v>-140&&v<190){for(const sg of[-1,1]){const d=Math.hypot(u-sg*392,(v-34)*.92);if(d<122)q=lerp(CRETE-.3,q,sstep(58,122,d))}}
    // la route de crête sort du rocher sans être recouverte
    if(au>230&&au<356&&v<VC&&q>CRETE-1.4){const dr=Math.max(0,Math.abs(Math.hypot(u,v-VC)-412.6)-10.5);if(dr<46)q=lerp(CRETE-1.4,q,sstep(0,46,dr))}
    // bassin au pied du barrage, chenal, lac de compensation
    if(v>-140&&v<560&&u<230&&u>-520){const d1=inEl(bas,u,v)+(n-.5)*.10,d2=inEl(lac2,u,v)+(n2-.5)*.16+(n-.5)*.06;let d=Math.min(d1,d2);
      {const pu=lac2.u-bas.u,pv=lac2.v-bas.v,L2=pu*pu+pv*pv,t=Math.max(0,Math.min(1,((u-bas.u)*pu+(v-bas.v)*pv)/L2)),ch=Math.hypot(u-bas.u-pu*t,v-bas.v-pv*t)/62+(n-.5)*.1;d=Math.min(d,ch)}
      if(d<1.5)q=d<1?POOL-1.3-11*(1-d*d):lerp(POOL+1.1+n*1.6,q,sstep(1.04,1.5,d))}
    return q}
  // vrai si le point est sous l'eau du lac, de son bras ou des bassins ; donne le niveau de l'eau
  function niv(u,v){if(Math.hypot((u-LU)/R.rx,(v-LV)/R.ry)<1.12)return EAU;if(v>-560&&v<20&&Math.abs(u)<460&&v<arc(u,RK+4)-.5)return EAU;
    if(v>-140&&v<560&&u<230&&u>-520){if(inEl(bas,u,v)<1.12||inEl(lac2,u,v)<1.14)return POOL;const pu=lac2.u-bas.u,pv=lac2.v-bas.v,L2=pu*pu+pv*pv,t=Math.max(0,Math.min(1,((u-bas.u)*pu+(v-bas.v)*pv)/L2));if(Math.hypot(u-bas.u-pu*t,v-bas.v-pv*t)<70)return POOL}return null}
  const pres=(x,y)=>Math.abs(x-D.x)<1500&&y-D.y>-1500&&y-D.y<700;
  function eau(x,y,g){if(!pres(x,y))return null;const[u,v]=loc(x,y),l=niv(u,v);return l!=null&&g<l-.25?{surf:l,bot:g,fresh:1}:null}
  const wet=(x,y)=>{if(Math.abs(x-HYDRO.x-10)<122&&Math.abs(y-HYDRO.y-4)<84)return true;if(!pres(x,y))return false;const[u,v]=loc(x,y);if(Math.hypot(Math.abs(u)-392,v-34)<66)return true;/* terre-pleins : ni arbre ni herbe */const l=niv(u,v);if(l==null)return corps(u,v,6);return groundH(x,y)<l-.2||corps(u,v,6)};
  // l'emprise du barrage lui-même
  const corps=(u,v,m)=>{const r=Math.hypot(u,v-VC);return v<VC&&r<RK+34+m&&r>RK-46-m&&Math.abs(u)<372};
  return{h,loc,abs,arc,eau,wet,corps,pres,EAU,CRETE,PLATEAU,FOND,POOL,RK,VC,LU,LV,bas,lac2,c,s}})();
{const z0=XRELZ;XRELZ=(h,x,y)=>XBAR.h(z0?z0(h,x,y):h,x,y);const w0=XWETF;XWETF=(x,y)=>!!(w0&&w0(x,y))||XBAR.wet(x,y)}
