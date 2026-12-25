/* RELIEF 3.4 — crochets : remplis plus bas par 06b_relief (une fois les villes, routes et voies placées) */
let XRELF=null,XRELZ=null,XWETF=null;
const PLSTAT=[];let XPLAH=null,XPAPOK=false,XPLVEG=null; // plantes des villes et de la villa : [espèce,x,z,hauteur,taille,angle,couleur,étirement] (93h_plantes)
const LISERE='#include <map_fragment>\ndiffuseColor.rgb/=pow(clamp(texelColor.a,.02,1.),2.2);'; // couleur vraie au bord des feuilles découpées (textures envoyées en alpha prémultiplié)
let XTREEH=null; // arbres détaillés (93b_arbres)
let XINM=null; // matières des intérieurs (97b_interieurs)
/* feuillages : éclairage léger (calculé par sommet), lumière du ciel et soleil qui traverse les feuilles ; partagé par les arbres proches et lointains */
const LEAFU={uSunV:{value:new THREE.Vector3(0,1,0)},uSunC:{value:new THREE.Color(1,.95,.85)},uAmb:{value:new THREE.Color(.40,.47,.52)},uNe:{value:0}};
function leafMat(map,o,vert,mip){o=o||{};if(map)map.premultiplyAlpha=true;const m=new THREE.MeshLambertMaterial(Object.assign({map,alphaTest:.34,side:THREE.DoubleSide},o));m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,LEAFU);sh.uniforms.uTime=windU;
    sh.vertexShader='uniform float uTime;varying vec3 vVP;varying float vUp;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvec3 ip=vec3(0.);\n#ifdef USE_INSTANCING\nip=instanceMatrix[3].xyz;\n#endif\n'+vert).replace('#include <fog_vertex>','#include <fog_vertex>\nvVP=-mvPosition.xyz;vUp=normal.y;');
    sh.fragmentShader='varying vec3 vVP;varying float vUp;uniform float uNe;uniform vec3 uSunV,uSunC,uAmb;\n'+sh.fragmentShader.replace('#include <map_fragment>','if(uNe>.01){float q=length(vVP)/uNe;if(q<1.&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>=smoothstep(.80,1.,q))discard;}\n'+LISERE+'\n'+(mip?`{vec2 dx=dFdx(vUv*${mip}.),dy=dFdy(vUv*${mip}.);diffuseColor.a*=1.+max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))))*.3;}`:''))
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{float bk=pow(max(dot(normalize(-vVP),uSunV),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*(vec3(1.25,1.2,.55)*uSunC*(bk*.42+.05)+uAmb*(.72+.42*vUp));}')
      .replace('( gl_FrontFacing ) ? vIndirectFront : vIndirectBack','vIndirectFront').replace('( gl_FrontFacing ) ? vLightFront : vLightBack','vLightFront')};return m}
