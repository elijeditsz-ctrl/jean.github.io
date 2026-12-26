/* =====================================================================
   ENVOIS UTILES SEULEMENT (3.8s) — pour les objets répétés (voitures, passants, passagers…), le moteur renvoyait à chaque
   image toute la place réservée (5 200 cases pour 84 voitures) : 4,9 Mo par image, dont 0,14 utile. Maintenant il n'envoie
   que les exemplaires montrés ; s'il en faut plus ensuite, il complète. a.__gc = nombre d'exemplaires à jour sur la carte.
   Crochet dans la bibliothèque 3D : LIB4 de build.py (juste avant l'envoi d'un objet répété).
   ===================================================================== */
globalThis.__IR=(()=>{const pl=(a,k,c,n)=>{const s=n.get(a);if(s===undefined){a.__gc=a.count;return}const u=a.updateRange;if(u.count!==-1){a.__gc=undefined;return}/* le module a déjà choisi */if(!a.array)return;
    if(s.version<a.version){if(c<a.count*.8){u.offset=0;u.count=Math.max(1,c)*k;a.__gc=Math.max(1,c)}else a.__gc=a.count}
    else if(a.__gc!==undefined&&c>a.__gc){u.offset=a.__gc*k;u.count=(Math.min(c,a.count)-a.__gc)*k;a.__gc=c;a.needsUpdate=true}};
  return(o,n)=>{const c=o.count;if(o.instanceMatrix.isBufferAttribute)pl(o.instanceMatrix,16,c,n);if(o.instanceColor!==null&&o.instanceColor!==undefined)pl(o.instanceColor,o.instanceColor.itemSize,c,n)}})();
