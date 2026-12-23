/* =====================================================================
   JEU EN LIGNE 3.3 — jouer à plusieurs dans le même monde, sans serveur à louer.
   - 🏠 « Créer un salon » donne un CODE à 6 lettres et un lien d'invitation.
   - 🔗 « Rejoindre » : ton ami tape ce code (ou clique sur le lien). Vous vous voyez marcher, rouler,
     vous vous écrivez, vous faites des courses.
   Pourquoi la 3.2 ne marchait pas : elle dépendait d'UN seul relais public (0.peerjs.com), souvent
   saturé ; sans délai maximum, le salon restait bloqué ; et si ce relais coupait, le salon disparaissait.
   Maintenant :
   - une dizaine de relais publics indépendants sont essayés EN MÊME TEMPS (PeerJS, quatre serveurs MQTT,
     Nostr) ; un seul qui répond suffit, et chacun se reconnecte tout seul ;
   - la liaison est directe entre joueurs (WebRTC) quand le réseau le permet ; sinon, au bout de
     quelques secondes, elle passe par les relais (chiffrée avec le code du salon) ;
   - si la connexion saute, le jeu se reconnecte sans fermer le salon ;
   - deux fenêtres du même ordinateur se trouvent sans Internet ;
   - 🩺 « Tester ma connexion » dit en clair ce qui marche et ce qui bloque.
   Places : gratuit 2, Essentielle 4, Premium 8, Collector 16, Créateur 20. Rejoindre est gratuit.
   ===================================================================== */
const XNET=(()=>{const DD=ME._d,PL=ME.PL;
  const PRE='tgvm-lemonde-',VER=2,SITE='https://elijeditsz-ctrl.github.io/jean.github.io/',ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']},
    {urls:['turn:eu-0.turn.peerjs.com:3478','turn:us-0.turn.peerjs.com:3478'],username:'peerjs',credential:'peerjsp'}];
  const MQ=[['EMQX','wss://broker.emqx.io:8084/mqtt'],['HiveMQ','wss://broker.hivemq.com:8884/mqtt'],['Eclipse','wss://mqtt.eclipseprojects.io:443/mqtt'],['Mosquitto','wss://test.mosquitto.org:8081/mqtt']];
  const NO=[['Nostr 1','wss://relay.damus.io'],['Nostr 2','wss://nos.lol'],['Nostr 3','wss://relay.primal.net']];
  const S={on:false,host:false,code:'',id:'',cid:'',name:'',st:'',err:'',sync:true,max:5,peers:new Map(),pl:new Map(),chat:[],unread:0,sig:null,lastSend:0,lastWorld:0,re:0};
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const rnd=n=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';const b=new Uint8Array(n);crypto.getRandomValues(b);for(const x of b)s+=A[x%32];return s};
  const myName=()=>(S.name||PL.name||'Traveler').slice(0,24);
  // apparence : seulement des valeurs simples (couleurs, coiffure…) ; jamais de textures ni d'objets
  const clean=o=>{const r={};if(o&&typeof o==='object')for(const k in o){const v=o[k];if(typeof v==='string'&&v.length<40||typeof v==='number'&&isFinite(v)||typeof v==='boolean')r[k]=v}return r};
  const myLook=()=>{try{return clean(DD.playerLook?DD.playerLook():{})}catch(e){return{}}};
  /* =====================================================================
     CLÉ DU SALON : tout ce qui passe par un relais public est chiffré avec le code
     ===================================================================== */
  const TE=new TextEncoder(),TD2=new TextDecoder(),hex=u=>[...u].map(b=>b.toString(16).padStart(2,'0')).join(''),b64=u=>{let s='';for(const x of u)s+=String.fromCharCode(x);return btoa(s)},ub64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
  async function roomKey(code){const sub=window.crypto&&crypto.subtle;if(!sub){let h=7;const o=[];for(let i=0;i<12;i++){for(const c of code+i)h=(h*31+c.charCodeAt(0))>>>0;o.push(h&255)}return{topic:hex(o),key:null}}
    const topic=hex(new Uint8Array(await sub.digest('SHA-256',TE.encode('tgvm-lemonde-salon|'+code)))).slice(0,24);const km=await sub.importKey('raw',TE.encode(code),'PBKDF2',false,['deriveKey']);
    return{topic,key:await sub.deriveKey({name:'PBKDF2',salt:TE.encode('tgvm|'+topic),iterations:60000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}}
  async function seal(K,o){const j=TE.encode(JSON.stringify(o));if(!K.key)return j;const iv=crypto.getRandomValues(new Uint8Array(12)),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},K.key,j)),u=new Uint8Array(12+ct.length);u.set(iv);u.set(ct,12);return u}
  async function unseal(K,u){try{if(!K.key)return JSON.parse(TD2.decode(u));return JSON.parse(TD2.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},K.key,u.slice(12))))}catch(e){return null}}
  /* =====================================================================
     RELAIS PUBLICS : chacun sait envoyer un message à un joueur du salon et se reconnecte seul.
     Adresses : 'h' = l'hôte, sinon l'identifiant du joueur.
     ===================================================================== */
  const wait=n=>Math.min(20000,900*Math.pow(1.8,Math.min(n,6)));
  // 1) PeerJS : un WebSocket, des messages {type, dst, payload}
  function chPeer(me,code,onRaw,onState){let ws=null,hb=0,to=0,dead=false,n=0;const tok=rnd(12).toLowerCase(),ID=x=>x==='h'?PRE+code:PRE+code+'-'+x,un=x=>x===PRE+code?'h':String(x||'').slice(PRE.length+code.length+1),C={n:'PeerJS',s:'cx',max:16000};
    const st=s=>{if(C.s!==s){C.s=s;onState()}};
    const open=()=>{if(dead)return;st('cx');try{ws=new WebSocket('wss://0.peerjs.com:443/peerjs?key=peerjs&id='+encodeURIComponent(ID(me))+'&token='+tok+'&version=1.5.4')}catch(e){return again()}const w=ws;
      to=setTimeout(()=>{try{w.close()}catch(e){}if(w===ws)again()},12000);
      w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.type==='OPEN'){clearTimeout(to);n=0;st('ok');clearInterval(hb);hb=setInterval(()=>{try{w.readyState===1&&w.send('{"type":"HEARTBEAT"}')}catch(x){}},5000);return}
        if(m.type==='ID-TAKEN'||m.type==='ERROR'){st('ko');try{w.close()}catch(x){}return}
        if((m.type==='OFFER'||m.type==='ANSWER'||m.type==='CANDIDATE')&&m.payload&&m.payload.tg)onRaw(un(m.src),m.payload.tg,C)};
      w.onclose=()=>{clearTimeout(to);clearInterval(hb);if(w===ws)again()};w.onerror=()=>{}};
    const again=()=>{ws=null;if(dead)return;st('ko');setTimeout(open,wait(n++))};
    const T={offer:'OFFER',answer:'ANSWER',cand:'CANDIDATE'};
    C.send=(dst,msg)=>{try{ws&&ws.readyState===1&&ws.send(JSON.stringify({type:T[msg.k]||'CANDIDATE',dst:ID(dst),payload:{tg:msg,type:'data',connectionId:'tg'}}))}catch(e){}};
    C.close=()=>{dead=true;clearInterval(hb);clearTimeout(to);try{ws&&ws.close()}catch(e){}};C.kick=()=>{if(!ws||ws.readyState>1){n=0;if(!ws)open()}};open();return C}
  // 2) MQTT 3.1.1 sur WebSocket (client minimal : connexion, abonnement, publication QoS 0)
  const str2=s=>{const b=TE.encode(s),o=new Uint8Array(2+b.length);o[0]=b.length>>8;o[1]=b.length&255;o.set(b,2);return o};
  const pkt=(h,parts)=>{let n=0;for(const p of parts)n+=p.length;const L=[];let x=n;do{let d=x%128;x=Math.floor(x/128);if(x>0)d|=128;L.push(d)}while(x>0);const o=new Uint8Array(1+L.length+n);o[0]=h;o.set(L,1);let i=1+L.length;for(const p of parts){o.set(p,i);i+=p.length}return o};
  function chMqtt(nm,url,K,me,onRaw,onState){let ws=null,ping=0,to=0,dead=false,n=0,buf=new Uint8Array(0);const base='tgvm3/'+K.topic+'/',C={n:nm,s:'cx',data:1};const st=s=>{if(C.s!==s){C.s=s;onState()}};
    function feed(u,w){const b=new Uint8Array(buf.length+u.length);b.set(buf);b.set(u,buf.length);buf=b;while(buf.length>1){let i=1,l=0,m=1,d;do{if(i>=buf.length)return;d=buf[i++];l+=(d&127)*m;m*=128}while(d&128&&i<5);if(buf.length<i+l)return;const ty=buf[0]>>4,p=buf.slice(i,i+l);buf=buf.slice(i+l);
        if(ty===2){if(p[1]!==0){try{w.close()}catch(e){}return}w.send(pkt(0x82,[new Uint8Array([0,1]),str2(base+me),new Uint8Array([0])]))}
        else if(ty===9){clearTimeout(to);n=0;st('ok');clearInterval(ping);ping=setInterval(()=>{try{w.readyState===1&&w.send(new Uint8Array([0xC0,0]))}catch(e){}},25000)}
        else if(ty===3){const tl=(p[0]<<8)|p[1];unseal(K,p.slice(2+tl)).then(o=>{if(o&&o.s&&o.m)onRaw(o.s,o.m,C)})}}}
    const open=()=>{if(dead)return;st('cx');buf=new Uint8Array(0);try{ws=new WebSocket(url,'mqtt')}catch(e){return again()}const w=ws;w.binaryType='arraybuffer';to=setTimeout(()=>{try{w.close()}catch(e){}if(w===ws)again()},12000);
      w.onopen=()=>w.send(pkt(0x10,[str2('MQTT'),new Uint8Array([4,2,0,60]),str2('tgvm'+rnd(14))]));w.onmessage=e=>feed(new Uint8Array(e.data),w);w.onclose=()=>{clearTimeout(to);clearInterval(ping);if(w===ws)again()};w.onerror=()=>{}};
    const again=()=>{ws=null;if(dead)return;st('ko');setTimeout(open,wait(n++))};
    C.send=(dst,msg)=>{const w=ws;if(!w||w.readyState!==1||C.s!=='ok')return;seal(K,{s:me,m:msg}).then(u=>{try{w.readyState===1&&w.send(pkt(0x30,[str2(base+dst),u]))}catch(e){}})};
    C.close=()=>{dead=true;clearInterval(ping);clearTimeout(to);const w=ws;setTimeout(()=>{try{w&&w.readyState===1&&w.send(new Uint8Array([0xE0,0]));w&&w.close()}catch(e){}},250)};C.kick=()=>{if(!ws){n=0;open()}};open();return C}
  // 3) Nostr : messages éphémères signés (Schnorr sur secp256k1), port 443 : passe les réseaux fermés
  const NS=(()=>{const P=(1n<<256n)-(1n<<32n)-977n,N=0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141n,G=[0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798n,0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8n,1n];
    const md=(a,m)=>{const r=a%(m||P);return r>=0n?r:r+(m||P)},pw=(a,e,m)=>{let r=1n;a=md(a,m);while(e>0n){if(e&1n)r=md(r*a,m);a=md(a*a,m);e>>=1n}return r};
    const dbl=q=>{const[x,y,z]=q;if(!y)return[0n,1n,0n];const s=md(4n*x*y*y),m=md(3n*x*x),X=md(m*m-2n*s),Y=md(m*(s-X)-8n*md(y*y)*md(y*y)),Z=md(2n*y*z);return[X,Y,Z]};
    const add=(p,q)=>{if(!p[2])return q;if(!q[2])return p;const z1=md(p[2]*p[2]),z2=md(q[2]*q[2]),u1=md(p[0]*z2),u2=md(q[0]*z1),s1=md(p[1]*z2*q[2]),s2=md(q[1]*z1*p[2]);if(u1===u2)return s1===s2?dbl(p):[0n,1n,0n];const h=md(u2-u1),r=md(s2-s1),h2=md(h*h),h3=md(h*h2),v=md(u1*h2),X=md(r*r-h3-2n*v);return[X,md(r*(v-X)-s1*h3),md(h*p[2]*q[2])]};
    const T=[];const mul=k=>{if(!T.length){let g=G;for(let i=0;i<256;i++){T.push(g);g=dbl(g)}}let r=[0n,1n,0n];for(let i=0;k>0n;i++,k>>=1n)if(k&1n)r=add(r,T[i]);const zi=pw(r[2],P-2n),z2=md(zi*zi);return[md(r[0]*z2),md(r[1]*z2*zi)]};
    const b=(x)=>{const o=new Uint8Array(32);for(let i=31;i>=0;i--){o[i]=Number(x&255n);x>>=8n}return o},big=u=>{let x=0n;for(const q of u)x=(x<<8n)|BigInt(q);return x},cat=(...a)=>{let n=0;for(const q of a)n+=q.length;const o=new Uint8Array(n);let i=0;for(const q of a){o.set(q,i);i+=q.length}return o};
    const sha=async u=>new Uint8Array(await crypto.subtle.digest('SHA-256',u)),tag=async(t,...m)=>{const h=await sha(TE.encode(t));return sha(cat(h,h,...m))};
    async function sign(msg,sk,aux){let d=md(big(sk),N);const Pp=mul(d);if(Pp[1]&1n)d=N-d;const px=b(Pp[0]),t=b(d),a=await tag('BIP0340/aux',aux);for(let i=0;i<32;i++)t[i]^=a[i];let k=md(big(await tag('BIP0340/nonce',t,px,msg)),N);const R=mul(k);if(R[1]&1n)k=N-k;const rx=b(R[0]),e=md(big(await tag('BIP0340/challenge',rx,px,msg)),N);return cat(rx,b(md(k+e*d,N)))}
    return{sign,pub:sk=>b(mul(md(big(sk),N))[0]),sha}})();
  let NK=null;function chNostr(nm,url,K,me,onRaw,onState){let ws=null,to=0,dead=false,n=0,ka=0;const KIND=29871,C={n:nm,s:'cx',data:1,slow:1};const st=s=>{if(C.s!==s){C.s=s;onState()}};if(!NK){const sk=crypto.getRandomValues(new Uint8Array(32));NK={sk,pk:hex(NS.pub(sk))}}
    const open=()=>{if(dead)return;st('cx');try{ws=new WebSocket(url)}catch(e){return again()}const w=ws;to=setTimeout(()=>{try{w.close()}catch(e){}if(w===ws)again()},12000);
      w.onopen=()=>{w.send(JSON.stringify(['REQ','t'+me,{kinds:[KIND],'#x':[K.topic+':'+me],limit:1}]));clearInterval(ka);ka=setInterval(()=>{try{w.readyState===1&&w.send(JSON.stringify(['REQ','k',{kinds:[KIND],'#x':['-'],limit:1}]))}catch(e){}},45000)};
      w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(m[0]==='EOSE'&&m[1]!=='k'){clearTimeout(to);n=0;st('ok')}else if(m[0]==='EVENT'&&m[2]){try{unseal(K,ub64(m[2].content)).then(o=>{if(o&&o.s&&o.m)onRaw(o.s,o.m,C)})}catch(x){}}else if(m[0]==='CLOSED'&&m[1]!=='k'){st('ko')}};
      w.onclose=()=>{clearTimeout(to);clearInterval(ka);if(w===ws)again()};w.onerror=()=>{}};
    const again=()=>{ws=null;if(dead)return;st('ko');setTimeout(open,wait(n++))};
    C.send=async(dst,msg)=>{const w=ws;if(!w||w.readyState!==1||C.s!=='ok')return;try{const content=b64(await seal(K,{s:me,m:msg})),created_at=Math.floor(Date.now()/1000),tags=[['x',K.topic+':'+dst]],ser=JSON.stringify([0,NK.pk,created_at,KIND,tags,content]),id=await NS.sha(TE.encode(ser)),sig=await NS.sign(id,NK.sk,crypto.getRandomValues(new Uint8Array(32)));w.send(JSON.stringify(['EVENT',{id:hex(id),pubkey:NK.pk,created_at,kind:KIND,tags,content,sig:hex(sig)}]))}catch(e){}};
    C.close=()=>{dead=true;clearInterval(ka);clearTimeout(to);try{ws&&ws.close()}catch(e){}};C.kick=()=>{if(!ws){n=0;open()}};open();return C}
  // 4) même ordinateur : deux fenêtres du jeu se trouvent par un canal du navigateur (sans Internet)
  function chLocal(code,me,onRaw,onState){let bc;try{bc=new BroadcastChannel('tgvm-salon-'+code)}catch(e){return null}const C={n:'Même ordinateur',s:'ok',data:1,loc:1};bc.onmessage=e=>{const m=e.data;if(m&&m.d===me)onRaw(m.s,m.m,C)};C.send=(d,m)=>{try{bc.postMessage({s:me,d,m})}catch(e){}};C.close=()=>{setTimeout(()=>{try{bc.close()}catch(e){}},200)};C.kick=()=>{};return C}
  /* tous les relais ensemble : on envoie partout, on garde un seul exemplaire à l'arrivée */
  function signal(me,code,onMsg,onUp){const ch=[],seen=new Set();let up=false,dead=false,t2=0;const G={ch};
    const raw=(src,m,C)=>{if(dead||!m||!src)return;if(m.mid){if(seen.has(m.mid))return;seen.add(m.mid);if(seen.size>4000){let i=0;for(const x of seen){seen.delete(x);if(++i>2000)break}}}C.rx=performance.now();onMsg(src,m,C)};
    const state=()=>{if(dead)return;if(!up&&ch.some(c=>c.s==='ok'&&!c.loc)){up=true;onUp()}ui()};
    const l=chLocal(code,me,raw,state);if(l)ch.push(l);ch.push(chPeer(me,code,raw,state));
    roomKey(code).then(K=>{if(dead)return;for(const[n,u]of MQ)ch.push(chMqtt(n,u,K,me,raw,state));t2=setTimeout(()=>{if(!dead)for(const[n,u]of NO)ch.push(chNostr(n,u,K,me,raw,state))},S.host?2500:3500);ui()});
    G.send=(dst,msg)=>{if(!msg.mid)msg.mid=rnd(8);for(const c of ch)if(c.s==='ok')c.send(dst,msg)};
    // données de jeu relayées : par le meilleur relais (celui d'où viennent les messages), sinon par tous
    G.data=(dst,msg,via)=>{msg.mid=rnd(8);const c=via&&via.s==='ok'&&via.data?via:ch.find(c=>c.s==='ok'&&c.data&&!c.slow&&!c.loc)||ch.find(c=>c.s==='ok'&&c.data&&!c.loc)||ch.find(c=>c.s==='ok'&&!c.loc);if(c)c.send(dst,msg)};
    G.close=()=>{dead=true;clearTimeout(t2);for(const c of ch)c.close()};G.kick=()=>{for(const c of ch)c.kick()};G.n=()=>ch.filter(c=>c.s==='ok'&&!c.loc).length;return G}
  /* =====================================================================
     LIAISON AVEC UN JOUEUR : directe (WebRTC), sinon relayée
     ===================================================================== */
  function link(pid,initiator){let P=S.peers.get(pid);if(P)return P;P={pid,pc:null,dc:null,ok:false,relay:false,q:[],cq:[],seen:performance.now(),lat:null,via:null};S.peers.set(pid,P);rtc(P,initiator);return P}
  function rtc(P,initiator){const pid=P.pid;if(!window.RTCPeerConnection)return;let pc;try{pc=new RTCPeerConnection({iceServers:ICE})}catch(e){return}P.pc=pc;P.cq=[];
    pc.onicecandidate=e=>{if(e.candidate&&S.sig)S.sig.send(pid,{k:'cand',c:e.candidate.toJSON()})};
    pc.onconnectionstatechange=()=>{if(P.pc!==pc)return;if(pc.connectionState==='failed'){P.dc=null;if(P.ok&&!P.relay||!P.ok)relay(P)}};
    const wire=dc=>{dc.onopen=()=>{if(P.pc!==pc)return;P.dc=dc;P.relay=false;up(P)};dc.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}P.seen=performance.now();recv(pid,m)};dc.onclose=()=>{if(P.dc===dc){P.dc=null;if(S.peers.get(pid)===P)relay(P)}}};
    if(initiator){wire(pc.createDataChannel('tgvm',{ordered:true}));pc.createOffer().then(o=>pc.setLocalDescription(o)).then(()=>S.sig&&S.sig.send(pid,{k:'offer',sdp:pc.localDescription.toJSON()})).catch(()=>relay(P))}
    else pc.ondatachannel=e=>wire(e.channel)}
  function up(P){const first=!P.ok;P.ok=true;const q=P.q;P.q=[];if(first&&!S.host)send(P.pid,{k:'hi',name:myName(),look:myLook(),v:VER});for(const m of q)send(P.pid,m);ui()}
  // le réseau ne permet pas la liaison directe : on passe par les relais
  function relay(P){if(S.peers.get(P.pid)!==P||P.relay)return;P.relay=true;up(P)}
  async function onSig(src,m,C){const P0=S.peers.get(src);if(P0){P0.seen=performance.now();if(C&&C.data&&!C.slow)P0.via=C;else if(!P0.via&&C&&C.data)P0.via=C}
    try{
      if(m.k==='hello'){if(!S.host)return;if(!P0&&S.pl.size>=S.max-1){S.sig.send(src,{k:'full'});return}S.sig.send(src,{k:'yo',n:myName(),v:VER,max:S.max,c:S.pl.size+1});return}
      if(m.k==='yo'){if(!S.host&&!S.on&&!S.peers.has('h'))dial(m,C);return}
      if(m.k==='full'&&!S.host&&!S.on){fail('Ce salon est complet');return}
      if(m.k==='dat'){let P=P0;if(!P){if(!S.host)return;if(S.pl.size>=S.max-1){S.sig.send(src,{k:'full'});return}P=link(src,false);if(C&&C.data)P.via=C}P.seen=performance.now();if(!P.dc)relay(P);recv(src,m.d);return}
      if(m.k==='offer'){if(S.host&&S.pl.size>=S.max-1&&!P0){S.sig.send(src,{k:'full'});return}let P=P0;if(P&&P.pc&&P.pc.remoteDescription){try{P.pc.close()}catch(e){}P.dc=null;const cq=P.cq;rtc(P,false);P.cq=cq}else if(!P)P=link(src,false);
        await P.pc.setRemoteDescription(m.sdp);const a=await P.pc.createAnswer();await P.pc.setLocalDescription(a);S.sig.send(src,{k:'answer',sdp:P.pc.localDescription.toJSON()});for(const c of P.cq)P.pc.addIceCandidate(c).catch(()=>{});P.cq=[]}
      else if(m.k==='answer'){if(P0&&P0.pc&&P0.pc.signalingState==='have-local-offer'){await P0.pc.setRemoteDescription(m.sdp);for(const c of P0.cq)P0.pc.addIceCandidate(c).catch(()=>{});P0.cq=[]}}
      else if(m.k==='cand'){const P=P0||(S.host?link(src,false):null);if(!P||!P.pc)return;if(P.pc.remoteDescription)P.pc.addIceCandidate(m.c).catch(()=>{});else P.cq.push(m.c)}
      else if(m.k==='bye'){if(!S.host&&src==='h'){if(P0||S.on)fail('L’hôte a fermé son salon');return}drop(src,'')}
    }catch(e){if(typeof XERR==='function')XERR('en ligne signal',e)}}
  function send(pid,m){const P=S.peers.get(pid);if(!P)return;if(P.dc&&P.dc.readyState==='open'){try{P.dc.send(JSON.stringify(m))}catch(e){}}else if(P.relay&&S.sig){if(m.k==='st'||m.k==='pg'||m.k==='po')S.sig.data(pid,{k:'dat',d:m},P.via);else S.sig.send(pid,{k:'dat',d:m})}else if(m.k!=='st'&&m.k!=='pg')P.q.push(m)}
  const bcast=(m,except)=>{for(const pid of [...S.peers.keys()])if(pid!==except)send(pid,m)};
  // entretien : ping, détection des absents, réveil des relais
  setInterval(()=>{if(!S.sig)return;const now=performance.now();for(const P of [...S.peers.values()]){if(P.ok)send(P.pid,{k:'pg',t:Math.round(now)});if(now-P.seen>(document.hidden?90000:35000))drop(P.pid,'plus de réponse')}},4000);
  const wake=()=>{if(document.visibilityState==='visible'&&S.sig)S.sig.kick()};document.addEventListener('visibilitychange',wake);addEventListener('online',()=>{if(S.sig)S.sig.kick()});
  /* =====================================================================
     MESSAGES DE JEU
     ===================================================================== */
  function recv(pid,m){if(!m)return;const k=m.k;if(k==='pg'){send(pid,{k:'po',t:m.t});return}if(k==='po'){const P=S.peers.get(pid);if(P)P.lat=Math.max(1,Math.round(performance.now()-m.t));return}
    if(S.host){// l'hôte accueille, relaie, et tient la liste
      if(k==='hi'){if(S.pl.size>=S.max-1&&!S.pl.has(pid)){send(pid,{k:'full'});return}const p=player(pid,m.name,m.look);
        send(pid,{k:'welcome',you:pid,host:{id:S.id,name:myName(),look:myLook()},list:[...S.pl.values()].filter(q=>q.id!==pid).map(q=>({id:q.id,name:q.name,look:q.look})),world:world()});
        bcast({k:'join',id:pid,name:p.name,look:p.look},pid);DD.toast('🌐 '+p.name+' a rejoint ton salon');sys(p.name+' a rejoint le salon');ui();return}
      if(k==='st'||k==='chat'||k==='em'||k==='gift'||k==='gest'||(XT.netHooks&&XT.netHooks[k])){m.id=pid;bcast(m,pid)}}
    else{if(k==='welcome'){const re=S.on;S.on=true;S.re=0;S.me=m.you;S.st='connecté';player(m.host.id,m.host.name,m.host.look).host=true;for(const q of m.list)player(q.id,q.name,q.look);applyWorld(m.world);if(!re){DD.toast('🌐 Connecté au salon '+S.code+' de '+m.host.name);sys('Tu as rejoint le salon de '+m.host.name)}else sys('Reconnecté au salon');ui();return}
      if(k==='full'){fail('Ce salon est complet');return}
      if(k==='join'){player(m.id,m.name,m.look);DD.toast('🌐 '+m.name+' a rejoint le salon');sys(m.name+' a rejoint le salon');ui();return}
      if(k==='left'){const p=S.pl.get(m.id);if(p&&p.host){fail('L’hôte a fermé son salon');return}gone(m.id);return}if(k==='world'){applyWorld(m);return}}
    const id=m.id||pid;
    if(k==='st'){const p=S.pl.get(id);if(p){const n=performance.now();p.rl=!!p.t&&n-p.t>170;p.st=m;p.t=n}}
    else if(k==='chat'){const p=S.pl.get(id);const n=p?p.name:(m.name||'?');S.chat.push({n,t:String(m.t).slice(0,240),me:false});if(S.chat.length>80)S.chat.shift();if(p)bubble(p,m.t);S.unread++;try{XSND.ding()}catch(e){}DD.toast('💬 '+n+' : '+String(m.t).slice(0,80));ui()}
    else if(k==='em'){const p=S.pl.get(id);if(p)bubble(p,m.e)}
    else if(k==='gest'){const p=S.pl.get(id),g=GEST.find(q=>q[0]===m.g);if(p&&g){bubble(p,g[1]+' '+g[2]);sys(p.name+' : '+g[1]+' '+g[2])}ui()}
    else if(k==='gift'){if(m.to!==myId())return;const p=S.pl.get(id),n=p?p.name:'un ami',a=Math.max(0,Math.min(GMAX,Math.round(+m.a||0)));if(!a)return;
      try{DD.earn(a,'Cadeau de '+n)}catch(e){PL.money+=a}DD.toast('🎁 '+n+' t’envoie '+DD.fmtE(a)+' !');sys(n+' t’a envoyé '+DD.fmtE(a));try{XSND.ding()}catch(e){}ui()}
    else if(XT.netHooks&&XT.netHooks[k]){try{XT.netHooks[k](m,S.pl.get(id),id)}catch(e){XERR('en ligne '+k,e)}}}
  /* ---------- argent et gestes entre joueurs ---------- */
  const GEST=[['salut','👋','salue'],['bravo','👏','applaudit'],['danse','💃','danse'],['check','🤝','te check'],['top','👍','dit top'],['rire','😂','rigole']],GMAX=1e7;
  const myId=()=>S.host?S.id:S.me;
  function gesture(g){if(!S.on)return;const G=GEST.find(q=>q[0]===g);if(!G)return;bcast({k:'gest',g});DD.toast(G[1]+' Geste envoyé');try{const E={salut:'salut',bravo:'bravo',danse:'danse',check:'pouce',top:'pouce',rire:'rire'}[g];if(E&&PL.mode==='walk')PLUS.emote(E)}catch(e){}sys('Toi : '+G[1]+' '+G[2])}
  function gift(to,a){a=Math.round(+a||0);const p=S.pl.get(to);if(!S.on||!p||a<=0)return;if(a>GMAX){DD.toast('Maximum '+DD.fmtE(GMAX)+' par envoi');return}
    if(!DD.pay(a,'Cadeau à '+p.name))return;const m={k:'gift',to,a};if(S.host)send(to,m);else bcast(m);DD.toast('🎁 Tu envoies '+DD.fmtE(a)+' à '+p.name);sys('Tu as envoyé '+DD.fmtE(a)+' à '+p.name);ui()}
  const lien=()=>{try{return S.code?(/^https:$/.test(location.protocol)&&location.hostname.endsWith('github.io')?location.origin+location.pathname.replace(/\/(ultime|ultra|mac|gamer-pro|chromebook|v15)\//,'/gratuite/'):SITE+'gratuite/')+'?salon='+S.code:''}catch(e){return''}};
  const sys=t=>{S.chat.push({n:'',t,me:false,sys:1});if(S.chat.length>80)S.chat.shift()};
  const world=()=>({t:typeof DAY!=='undefined'?DAY.t:12,w:(()=>{try{return XFUS.curW()}catch(e){return null}})()});
  function applyWorld(w){if(!S.sync||!w)return;try{if(typeof DAY!=='undefined'&&w.t!=null&&Math.abs(((DAY.t-w.t+36)%24)-12)<11.5)DAY.t=w.t}catch(e){}try{if(w.w&&typeof XFUS!=='undefined')XFUS.setW(w.w)}catch(e){}}
  function drop(pid,why){const P=S.peers.get(pid);if(!P)return;S.peers.delete(pid);try{P.dc&&P.dc.close()}catch(e){}try{P.pc&&P.pc.close()}catch(e){}
    if(S.host){const p=S.pl.get(pid);if(p){bcast({k:'left',id:pid});gone(pid)}return}
    // client : on ne ferme pas la partie, on cherche à revenir pendant une minute
    if(S.on||S.re){if(!S.re){S.re=performance.now();S.st='connexion perdue, je me reconnecte…';DD.toast('🌐 Connexion perdue : reconnexion en cours…');sys('Connexion perdue'+(why?' ('+why+')':'')+', reconnexion…')}S.on=false;S.sig&&S.sig.kick();hello();ui()}else if(why)fail(why)}
  function gone(id){const p=S.pl.get(id);if(!p)return;S.pl.delete(id);if(p.root)scene.remove(p.root);DD.toast('🌐 '+p.name+' a quitté le salon');sys(p.name+' a quitté le salon');ui()}
  /* =====================================================================
     LES AUTRES JOUEURS DANS TON MONDE
     ===================================================================== */
  function tagTex(name,txt){const c=document.createElement('canvas');c.width=512;c.height=txt?192:72;const g=c.getContext('2d');
    if(txt){g.fillStyle='rgba(255,255,255,.95)';const w=Math.min(500,40+g.measureText(txt).width);g.beginPath();g.roundRect?g.roundRect(6,6,500,108,22):g.rect(6,6,500,108);g.fill();g.fillStyle='#10141a';g.font='600 30px Arial';
      const words=String(txt).split(' ');let line='',y=46;for(const w0 of words){if(g.measureText(line+w0).width>470){g.fillText(line,22,y);line='';y+=36;if(y>110)break}line+=w0+' '}g.fillText(line,22,y)}
    const y0=txt?120:0;g.fillStyle='rgba(4,10,16,.78)';g.fillRect(56,y0+4,400,60);g.fillStyle='#4fe3ff';g.font='700 36px "Barlow Condensed",Arial,sans-serif';g.textAlign='center';g.fillText('🌐 '+name,256,y0+46);
    const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
  function player(id,name,look){let p=S.pl.get(id);if(p){p.name=name;return p}
    p={id,name:String(name||'Joueur').slice(0,24),look:clean(look),st:null,x:null,y:null,z:0,hd:0,root:new THREE.Group(),h:null,car:null,carK:'',bub:0};
    try{p.h=ME.buildHuman(Object.assign({face:1,joints:1},p.look));const ix=DD.HUMANS?DD.HUMANS.indexOf(p.h):-1;if(ix>=0)DD.HUMANS.splice(ix,1);p.h.userData.keep=1;p.root.add(p.h)}catch(e){if(typeof XERR==='function')XERR('en ligne corps',e)}
    p.tag=new THREE.Sprite(new THREE.SpriteMaterial({map:tagTex(p.name),depthTest:false,transparent:true}));p.tag.scale.set(6,.85,1);p.tag.position.y=7.4;p.tag.renderOrder=9;p.root.add(p.tag);
    p.root.visible=false;scene.add(p.root);S.pl.set(id,p);return p}
  function bubble(p,txt){p.tag.material.map.dispose();p.tag.material.map=tagTex(p.name,txt);p.tag.material.needsUpdate=true;p.tag.scale.set(6,2.25,1);p.tag.position.y=8.2;p.bub=7}
  const HIDE=['inside','bizIn','pubIn','metro','roof','train','ko'];
  function tick(dt){if(!S.on&&!S.host&&!S.re)return;const now=performance.now();
    // ce que tu envoies : 10 fois par seconde
    let slow=false;for(const P of S.peers.values())if(P.relay&&!(P.via&&P.via.loc)){slow=true;break}if(now-S.lastSend>(slow?230:100)&&S.peers.size){S.lastSend=now;const c=PL.car,m={k:'st',x:+PL.x.toFixed(2),y:+PL.y.toFixed(2),z:+((PL.h!=null?PL.h:0)||0).toFixed(2),hd:+(PL.mode==='car'&&c?c.hd:PL.hd||0).toFixed(3),m:PL.mode,sp:+(PL.mode==='car'&&c?Math.abs(c.v||0):Math.hypot(PL.vx||0,PL.vy||0)||0).toFixed(2)};
      if(PL.mode==='car'&&c&&c.g&&c.g.userData.auto){const A=c.g.userData.auto;m.c=A.id;m.cc=A.o.col||'#b3121c'}
      if(PL.mode==='car'&&c){m.x=+c.x.toFixed(2);m.y=+c.y.toFixed(2)}
      if(S.host)bcast(Object.assign({id:S.id},m));else bcast(m)}
    if(S.host&&now-S.lastWorld>15000&&S.peers.size){S.lastWorld=now;bcast(Object.assign({k:'world'},world()))}
    // les autres : on glisse doucement vers leur dernière position connue
    for(const p of S.pl.values()){const s=p.st;if(!s){p.root.visible=false;continue}const hid=HIDE.includes(s.m)||now-p.t>8000;p.root.visible=!hid;if(hid)continue;
      if(p.x==null||Math.hypot(s.x-p.x,s.y-p.y)>60){p.x=s.x;p.y=s.y;p.hd=s.hd}const k=Math.min(1,dt*(p.rl?5:9));p.x+=(s.x-p.x)*k;p.y+=(s.y-p.y)*k;let dh=s.hd-p.hd;dh=Math.atan2(Math.sin(dh),Math.cos(dh));p.hd+=dh*k;
      const inCar=s.m==='car'&&s.c;
      if(inCar&&(p.carK!==s.c+'|'+s.cc)){if(p.car)p.root.remove(p.car);try{p.car=XAUTO.build(s.c,{col:s.cc});p.car.scale.setScalar(1.3);p.root.add(p.car);p.carK=s.c+'|'+s.cc}catch(e){p.car=null;p.carK=s.c+'|'+s.cc}}
      if(p.car)p.car.visible=!!inCar;if(p.h)p.h.visible=!inCar;
      let gy;try{gy=s.m==='plane'||s.m==='fly'?s.z:DD.floorH?DD.floorH(p.x,p.y,gH(p.x,p.y)):gH(p.x,p.y)}catch(e){gy=gH(p.x,p.y)}
      p.root.position.set(p.x,gy,p.y);
      if(inCar){p.root.rotation.y=0;p.car.rotation.y=-p.hd;try{XAUTO.spin(p.car,s.sp||0,0,dt)}catch(e){}}else{p.root.rotation.y=-p.hd;try{DD.animHuman(p.h,dt,s.sp||0)}catch(e){}}
      p.tag.position.y=inCar?(p.bub>0?6.8:5.6):(p.bub>0?8.2:7.4);
      if(p.bub>0){p.bub-=dt;if(p.bub<=0){p.tag.material.map.dispose();p.tag.material.map=tagTex(p.name);p.tag.material.needsUpdate=true;p.tag.scale.set(6,.85,1)}}}
    chip()}
  /* =====================================================================
     OUVRIR / REJOINDRE / QUITTER
     ===================================================================== */
  function host(){if(XT.can&&!XT.can('hoteHost')){XT.lock('hoteHost');return}
    leave(true);S.host=true;S.max=[2,4,8,16,20][Math.max(0,Math.min(4,XT.rank?XT.rank():0))];/* gratuit 2 · essentielle 4 · premium 8 · collector 16 · créateur 20 */S.code=rnd(6);S.id='h';S.cid='h';S.st='ouverture du salon…';S.err='';
    S.sig=signal('h',S.code,onSig,()=>{if(S.on)return;S.on=true;S.st='salon ouvert';sys('Salon '+S.code+' ouvert · '+S.max+' joueurs au maximum');DD.toast('🌐 Salon ouvert · code '+S.code);ui()});ui();
    const c=S.code;setTimeout(()=>{if(S.host&&S.code===c&&!S.on){S.on=true;S.st='aucun relais Internet ne répond';S.err='Aucun relais ne répond : tes amis ne pourront te rejoindre que sur ce même ordinateur. Touche « 🩺 Tester ma connexion ».';sys('Salon ouvert sans Internet');ui()}},14000)}
  let ht=0;function hello(){clearInterval(ht);const go=()=>{if(S.host||S.on||!S.sig){clearInterval(ht);return}if(!S.peers.has('h'))S.sig.send('h',{k:'hello',n:myName(),v:VER});
      if(S.re&&performance.now()-S.re>60000){clearInterval(ht);fail('Connexion perdue avec l’hôte')}};go();ht=setInterval(go,1300)}
  // l'hôte a répondu : liaison directe, et passage par les relais si elle tarde
  function dial(yo,C){S.st=S.re?'reconnexion…':'salon trouvé, connexion…';const P=link('h',true);if(C&&C.data)P.via=C;setTimeout(()=>{if(S.peers.get('h')===P&&!P.ok)relay(P)},window.RTCPeerConnection?6500:50);ui()}
  function join(code){if(XT.can&&!XT.can('enligne')){XT.lock('enligne');return}code=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(code.length!==6){S.err='Le code d’un salon a 6 lettres ou chiffres.';ui();return}
    leave(true);S.host=false;S.code=code;S.cid=rnd(8);S.id=S.cid;S.re=0;S.st='recherche du salon '+code+'…';S.err='';S.sig=signal(S.cid,code,onSig,()=>{});hello();ui();const t0=S.sig;
    // ancien hôte (version 3.2) : il ne répond pas à « hello » mais accepte une offre directe par PeerJS
    setTimeout(()=>{if(S.sig===t0&&!S.on&&!S.peers.has('h')&&t0.ch.some(c=>c.n==='PeerJS'&&c.s==='ok'))link('h',true)},9000);
    setTimeout(()=>{if(S.sig===t0&&!S.on&&!S.re)fail(t0.n()?'Salon introuvable : vérifie le code, et que ton ami a bien son salon ouvert à l’écran':'Aucun relais ne répond : vérifie ta connexion Internet, puis « 🩺 Tester ma connexion »')},32000)}
  function leave(quiet){clearInterval(ht);if(S.host)bcast({k:'left',id:S.id});if(S.sig)for(const pid of S.peers.keys())S.sig.send(pid,{k:'bye'});for(const P of S.peers.values()){const d=P.dc,c=P.pc;P.dc=null;setTimeout(()=>{try{d&&d.close()}catch(e){}try{c&&c.close()}catch(e){}},120)}S.peers.clear();
    for(const p of S.pl.values())scene.remove(p.root);S.pl.clear();try{S.sig&&S.sig.close()}catch(e){}S.sig=null;const was=S.on;S.on=false;S.host=false;S.st='';S.re=0;if(!quiet&&was){DD.toast('🌐 Tu as quitté le salon');ui()}chip()}
  function fail(m){S.err=m;leave(true);S.st='';ui();if(m)DD.toast('🌐 '+m)}
  /* ---------- 🩺 test de connexion, en clair ---------- */
  const T={on:false,ch:[],stun:null,turn:null,t:0,g:null};
  function test(){T.on=true;T.t=performance.now();T.stun=T.turn=null;if(T.g)T.g.close();const c='TEST'+rnd(4);T.g=signal('t',c,()=>{},()=>{});if(window.RTCPeerConnection){try{const pc=new RTCPeerConnection({iceServers:ICE});pc.createDataChannel('t');pc.onicecandidate=e=>{const s=e.candidate&&e.candidate.candidate||'';if(/ srflx /.test(s))T.stun=true;if(/ relay /.test(s))T.turn=true;ui()};pc.createOffer().then(o=>pc.setLocalDescription(o));setTimeout(()=>{if(!T.stun)T.stun=false;if(!T.turn)T.turn=false;try{pc.close()}catch(e){}ui()},11000)}catch(e){T.stun=T.turn=false}}else T.stun=T.turn=false;
    setTimeout(()=>{T.ch=T.g?T.g.ch.map(c=>[c.n,c.s]):[];T.done=true;if(T.g){T.g.close();T.g=null}ui()},14000);T.done=false;ui()}
  const chLine=ch=>ch.filter(c=>!c.loc).map(c=>(c.s==='ok'?'✅':c.s==='cx'?'⏳':'❌')+' '+esc(c.n)).join(' · ');
  function testHtml(){if(!T.on)return'';const L=T.done?T.ch.map(c=>({n:c[0],s:c[1],loc:c[0]==='Même ordinateur'})):T.g?T.g.ch:[],ok=L.filter(c=>c.s==='ok'&&!c.loc).length,v=T.done?(ok?(T.stun?'✅ Tout est bon : tu peux créer ou rejoindre un salon.':'🟡 Tu peux jouer en ligne ; la liaison passera par les relais (un peu moins fluide), ton réseau bloque la liaison directe.'):'❌ Aucun relais ne répond : Internet est coupé, ou ce réseau (école, travail) bloque le jeu en ligne. Essaie avec le partage de connexion de ton téléphone.'):'⏳ Test en cours…';
    return`<div style="border:1px solid var(--line);border-radius:12px;padding:8px 10px;margin:6px 0;font-size:13px"><b>🩺 Test de connexion</b><br>${v}<br><small>${chLine(L)}<br>${T.stun==null?'⏳':T.stun?'✅':'❌'} liaison directe · ${T.turn==null?'⏳':T.turn?'✅':'❌'} secours TURN</small></div>`}
  function say(t){t=String(t||'').trim().slice(0,240);if(!t||!S.on)return;S.chat.push({n:myName(),t,me:true});if(S.chat.length>80)S.chat.shift();bcast(S.host?{k:'chat',id:S.id,t}:{k:'chat',t,name:myName()});ui()}
  function goTo(id){const p=S.pl.get(id);if(!p||!p.st)return;if(HIDE.includes(p.st.m)){DD.toast('🏠 '+p.name+' est à l’intérieur ou dans un train');return}if(PL.mode!=='walk')DD.setMode('walk');PL.x=p.st.x+3;PL.y=p.st.y+3;PL.h=null;DD.closeDlgIf&&DD.closeDlgIf();DD.toast('📍 Te voilà à côté de '+p.name)}
  /* ---------- fenêtre « En ligne » ---------- */
  let open=false;
  let uT=0;function ui(){if(!open||!DD.dlgOn||!DD.dlgOn())return;clearTimeout(uT);uT=setTimeout(()=>{if(!open||!DD.dlgOn())return;// on garde ce que le joueur est en train de taper
      const dl=document.getElementById('dlg'),kp={};let foc=null,sel=0;for(const id of['netCode','netMsg','netName']){const i=dl&&dl.querySelector('#'+id);if(i){kp[id]=i.value;if(document.activeElement===i){foc=id;sel=i.selectionStart}}}
      win();for(const id in kp){const i=dl.querySelector('#'+id);if(i&&kp[id])i.value=kp[id];if(i&&foc===id)try{i.focus();i.setSelectionRange(sel,sel)}catch(e){}}},120)}
  function win(){open=true;const on=S.on||S.st,L=[...S.pl.values()];S.unread=0;
    const invite='Rejoins-moi dans TGV M — Le Monde ! Ouvre le jeu › téléphone › 🌐 En ligne › Rejoindre, et tape le code : '+S.code+(lien()?' — ou clique : '+lien():'');
    DD.openDlg('🌐 Jouer en ligne',S.on?(S.host?'Ton salon · code '+S.code+' · '+(L.length+1)+'/'+S.max+' joueurs':'Salon '+S.code+' · '+(L.length+1)+' joueurs'):'Joue avec tes amis dans le même monde',`<div style="max-height:min(60vh,520px);overflow:auto">
      ${S.err?`<p style="color:#ff8f8f">${esc(S.err)}</p>`:''}${S.st&&!S.on?`<p>⏳ ${esc(S.st)}</p>`:''}
      ${!on?`<p><label style="font-size:13px;color:var(--muted)">Ton nom en ligne</label><br><input id="netName" maxlength="24" value="${esc(myName())}" style="width:100%;box-sizing:border-box;padding:7px;border-radius:8px;border:1px solid var(--line);background:rgba(0,0,0,.25);color:inherit"></p>
        <div style="border:1px solid var(--line);border-radius:12px;padding:8px 10px;margin:6px 0"><b>🏠 Créer un salon</b><br><small style="color:var(--muted)">Tes amis entrent dans TON monde. Jusqu’à 2 joueurs en gratuit, 4 en ⭐ Essentielle, 8 en 💎 Premium, 16 en 👑 Collector, 20 en 🛠 Créateur.</small><br><button class="mebtn pri" data-n="host" style="margin-top:6px">🏠 Créer mon salon</button></div>
        <div style="border:1px solid var(--line);border-radius:12px;padding:8px 10px;margin:6px 0"><b>🔗 Rejoindre un ami</b> <small style="color:#7ee08f">gratuit</small><br><input id="netCode" maxlength="9" placeholder="Code à 6 lettres" style="width:60%;padding:7px;border-radius:8px;border:1px solid var(--line);background:rgba(0,0,0,.25);color:inherit;font:700 18px monospace;letter-spacing:.2em;text-transform:uppercase"> <button class="mebtn pri" data-n="join">Rejoindre</button></div>
        <p><button class="mebtn" data-n="test">🩺 Tester ma connexion</button></p>${testHtml()}
        <p style="font-size:12px;color:var(--muted)">Il faut Internet. Les jeux se connectent directement entre vous ; si ton réseau l’empêche, la partie passe par des relais publics, chiffrée avec le code du salon. Chacun garde sa partie, son argent et ses biens. Toutes les éditions jouent ensemble.</p>`
      :`${S.sig?`<p style="font-size:12px;color:var(--muted);text-align:center">${S.sig.n()?'Relais : '+chLine(S.sig.ch):'⏳ Connexion aux relais… '+chLine(S.sig.ch)}</p>`:''}${S.host?`<p style="text-align:center"><span style="font:700 34px monospace;letter-spacing:.25em;color:#4fe3ff">${S.code}</span><br><button class="mebtn" data-n="copy">📋 Copier l’invitation</button>${navigator.share?' <button class="mebtn" data-n="share">📤 Partager</button>':''}</p>${lien()?`<p style="text-align:center;font-size:13px">Lien direct : <a href="${esc(lien())}" target="_blank" rel="noopener" style="color:#4fe3ff;word-break:break-all">${esc(lien())}</a></p>`:''}`:''}
        <p><b>Joueurs</b></p><div>${[{name:myName()+' (toi)',me:1},...L].map(p=>`<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--line);padding:3px 0"><span>${p.me?'🧍':p.host?'👑':'🧍'} ${esc(p.name)}${!p.me&&p.st?' <small style="color:var(--muted)">· '+(p.st.m==='car'?'🚗 en voiture':HIDE.includes(p.st.m)?'🏠 à l’intérieur':'🚶 à pied')+' · '+Math.round(Math.hypot(p.st.x-PL.x,p.st.y-PL.y)/480*10)/10+' km'+(()=>{const P=S.peers.get(p.id)||(p.host?S.peers.get('h'):null);return P?' · '+(P.relay?'relayé':'direct')+(P.lat?' '+P.lat+' ms':''):''})()+'</small>':''}</span>${p.me?'':`<button class="mebtn" data-go="${esc(p.id)}">📍 Aller vers</button>`}</div>`).join('')}</div>
        <p style="margin-top:8px"><b>💬 Discussion</b></p><div id="netChat" style="max-height:170px;overflow:auto;background:rgba(0,0,0,.2);border-radius:10px;padding:6px;font-size:13px">${S.chat.slice(-40).map(c=>c.sys?`<div style="color:var(--muted)"><i>${esc(c.t)}</i></div>`:`<div><b style="color:${c.me?'#7ee08f':'#4fe3ff'}">${esc(c.n)}</b> ${esc(c.t)}</div>`).join('')||'<small style="color:var(--muted)">Écris le premier message !</small>'}</div>
        <p><input id="netMsg" maxlength="240" placeholder="Écris un message…" style="width:72%;padding:7px;border-radius:8px;border:1px solid var(--line);background:rgba(0,0,0,.25);color:inherit"> <button class="mebtn pri" data-n="say">Envoyer</button></p>
        ${(XT.netUI||[]).map(f=>{try{return f()}catch(e){return''}}).join('')}
        <p style="margin-top:8px"><b>🙌 Gestes</b></p><p style="font-size:13px">${GEST.map(g=>`<button class="mebtn" data-ge="${g[0]}" style="margin:2px">${g[1]} ${g[0]==='check'?'Check':g[2][0].toUpperCase()+g[2].slice(1)}</button>`).join('')}</p>
        ${L.length?`<p style="margin-top:8px"><b>🎁 Envoyer de l’argent</b> <small style="color:var(--muted)">(tu as ${DD.fmtE(PL.money)})</small></p><p style="font-size:13px"><select id="netGiftTo" style="padding:6px;border-radius:8px;background:rgba(0,0,0,.25);color:inherit;border:1px solid var(--line)">${L.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}</select>
          ${[1e3,1e4,1e5,1e6].map(a=>`<button class="mebtn" data-gi="${a}" style="margin:2px">${DD.fmtE(a)}</button>`).join('')}</p>`:''}
        <p style="font-size:13px">${['👋 Salut !','😂','🚄 On prend le train ?','🏎 Course ?','📍 Viens !'].map(t=>`<button class="mebtn" data-q="${esc(t)}" style="margin:2px">${t}</button>`).join('')}</p>
        ${S.host?'':`<p style="font-size:13px"><button class="mebtn${S.sync?' pri':''}" data-n="sync">${S.sync?'✅':'⬜'} Heure et météo de l’hôte</button></p>`}`}</div>`,
      on?[{t:'🚪 Quitter le salon',keep:true,fn:()=>{leave();win();return false}},{t:'✅ Fermer',fn:()=>{open=false}}]:[{t:'✅ Fermer',fn:()=>{open=false}}]);
    const dl=document.getElementById('dlg'),q=s=>dl.querySelector(s),nm=()=>{const i=q('#netName');if(i&&i.value.trim())S.name=i.value.trim().slice(0,24)};
    dl.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const k=b.dataset.n;
      if(k==='test')test();else if(k==='host'){nm();host()}else if(k==='join'){nm();join((q('#netCode')||{}).value)}
      else if(k==='share'){try{navigator.share({title:'TGV M — Le Monde',text:invite,url:lien()||undefined}).catch(()=>{})}catch(e){}}
      else if(k==='copy'){try{navigator.clipboard.writeText(invite);DD.toast('📋 Invitation copiée : envoie-la à tes amis')}catch(e){DD.toast(invite)}}
      else if(k==='say'){const i=q('#netMsg');say(i&&i.value)}else if(k==='sync'){S.sync=!S.sync;win()}});
    dl.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>say(b.dataset.q));dl.querySelectorAll('[data-ge]').forEach(b=>b.onclick=()=>gesture(b.dataset.ge));(XT.netBind||[]).forEach(f=>{try{f(dl)}catch(e){XERR('en ligne',e)}});
    dl.querySelectorAll('[data-gi]').forEach(b=>b.onclick=()=>{const t=q('#netGiftTo');if(t)gift(t.value,+b.dataset.gi)});dl.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>goTo(b.dataset.go));
    for(const id of['netMsg','netCode','netName']){const i=q('#'+id);if(i)i.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){if(id==='netMsg')say(i.value);else if(id==='netCode'){nm();join(i.value)}}})}
    const ch=q('#netChat');if(ch)ch.scrollTop=ch.scrollHeight;const mi=q('#netMsg');if(mi&&S.on)setTimeout(()=>{try{mi.focus()}catch(e){}},30)}
  /* ---------- pastille « en ligne » ---------- */
  function chip(){let c=document.getElementById('netChip');const on=S.on||S.re;if(!on){if(c)c.remove();return}
    if(!c){c=document.createElement('div');c.id='netChip';c.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:40px;z-index:30;font:700 12px "Barlow Condensed",Arial,sans-serif;padding:3px 10px;border-radius:10px;background:rgba(4,10,16,.78);color:#4fe3ff;border:1px solid #4fe3ff;cursor:pointer;pointer-events:auto';c.onclick=()=>win();document.body.appendChild(c)}
    const t=S.re?'🌐 Reconnexion au salon '+S.code+'…':'🌐 '+(S.pl.size+1)+' en ligne · '+S.code+(S.unread?' · 💬 '+S.unread:'');if(c.textContent!==t)c.textContent=t}
  /* ---------- branchements ---------- */
  XT.phoneExtra=(XT.phoneExtra||[]).concat([['🌐','En ligne','enligne']]);XT.phoneRender=XT.phoneRender||{};XT.phoneBind=XT.phoneBind||{};
  XT.phoneRender.enligne=back=>back('🌐 En ligne')+`<div class="it"><span style="font-size:22px">🌐</span><span class="g"><b>${S.on?'Salon '+S.code:'Jouer avec tes amis'}</b><small>${S.on?(S.pl.size+1)+' joueurs':'créer ou rejoindre un salon'}</small></span><button class="b" data-net="1">Ouvrir</button></div>`;
  XT.phoneBind.enligne=el=>el.querySelectorAll('[data-net]').forEach(b=>b.onclick=()=>win());
  XT.frame.push(dt=>tick(dt||.016));
  addEventListener('beforeunload',()=>{try{leave(true)}catch(e){}});
  // lien d'invitation : la page ouverte avec ?salon=CODE propose de rejoindre
  XT.ready.push(()=>{const m=/[?&]salon=([A-Za-z0-9]{6})/.exec(location.search);if(m)setTimeout(()=>{win();const i=document.getElementById('netCode');if(i)i.value=m[1].toUpperCase()},4000)});
  return{S,T,win,host,join,leave,say,tick,goTo,player,send,recv,gift,gesture,GEST,bcast,myId,sys,myName,test,NS,roomKey,seal,unseal,ui:()=>ui()}})();
