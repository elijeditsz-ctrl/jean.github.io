ME._d.toast=()=>{};window.SR=ECO2.newRame('symphor');SR.fin='noir';window.SY=XFLEET.ensure(SR);selectTrain(FOLLOW.indexOf(SY));setCam(true);
// place la rame hors tunnel, loin d'une gare, sur un tronçon dégagé
window.symAt=(s)=>{SY.s=s;SY.dwell=0;SY.kmh=600;return[s|0,typeof inTun==='function'&&SY.path.tun?1:0]};
window.symFree=()=>{const P=SY.path;for(let s=20000;s<P.len;s+=500){let ok=1;for(let d=-1200;d<=1500;d+=100)if(hiddenAt(P,((s+d)%P.len+P.len)%P.len)){ok=0;break}if(ok)return s}return 0};
[SR.name,symFree(),SY.path===MAG]
