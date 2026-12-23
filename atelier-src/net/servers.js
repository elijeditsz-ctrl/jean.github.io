// relais locaux pour le banc : PeerServer officiel, broker MQTT aedes, relais Nostr strict (vérifie les signatures)
const http=require('http'),{WebSocketServer,createWebSocketStream}=require('ws');
const mode=JSON.parse(process.argv[2]||'{}');// {peer:'ok'|'hang'|'off', mqtt:n, nostr:'ok'|'off'}
const ST={peer:0,mqtt:0,mqttMsg:0,nostr:0,nostrBad:0};
if((mode.peer||'ok')==='ok'){const{PeerServer}=require('peer');PeerServer({port:9101,host:'127.0.0.1',path:'/',key:'peerjs',alive_timeout:60000,expire_timeout:5000,concurrent_limit:5000}).on('connection',()=>ST.peer++)}
else if(mode.peer==='hang'){require('net').createServer(()=>{}).listen(9101)}
const {Aedes}=require('aedes');
(async()=>{const mk=async p=>{const a=Aedes.createBroker?await Aedes.createBroker():new Aedes();const s=http.createServer(),w=new WebSocketServer({server:s,handleProtocols:(ps)=>ps.has('mqtt')?'mqtt':false});w.on('connection',(c,rq)=>{a.handle(createWebSocketStream(c),rq)});a.on('clientReady',()=>ST.mqtt++);a.on('publish',(pk,cl)=>{if(cl){ST.mqttMsg++;ST.last=pk.topic+' '+pk.payload.length}});a.on('clientError',(c,e)=>ST.mqttErr=String(e));a.on('connectionError',(c,e)=>ST.mqttErr=String(e));s.listen(p)};
 for(let i=0;i<(mode.mqtt==null?4:mode.mqtt);i++)await mk(9111+i);
 if((mode.nostr||'ok')==='ok'){const{schnorr}=await import('@noble/curves/secp256k1.js'),{sha256}=await import('@noble/hashes/sha2.js'),{bytesToHex,hexToBytes}=await import('@noble/hashes/utils.js');
  for(let i=0;i<3;i++){const w=new WebSocketServer({port:9121+i});const subs=new Map();w.on('connection',c=>{ST.nostr++;c.on('message',d=>{let m;try{m=JSON.parse(d)}catch(e){return}
    if(m[0]==='REQ'){let o=subs.get(c);if(!o)subs.set(c,o={});o[m[1]]=m[2];c.send(JSON.stringify(['EOSE',m[1]]))}
    else if(m[0]==='EVENT'){const e=m[1],id=bytesToHex(sha256(new TextEncoder().encode(JSON.stringify([0,e.pubkey,e.created_at,e.kind,e.tags,e.content]))));let ok=id===e.id;try{ok=ok&&schnorr.verify(hexToBytes(e.sig),hexToBytes(e.id),hexToBytes(e.pubkey))}catch(x){ok=false}if(!ok){ST.nostrBad++;c.send(JSON.stringify(['OK',e.id,false,'invalid: bad signature']));return}
      c.send(JSON.stringify(['OK',e.id,true,'']));for(const[c2,o]of subs)for(const s in o){const f=o[s];if(f.kinds&&!f.kinds.includes(e.kind))continue;if(f['#x']&&!e.tags.some(t=>t[0]==='x'&&f['#x'].includes(t[1])))continue;if(c2.readyState===1)c2.send(JSON.stringify(['EVENT',s,e]))}}});c.on('close',()=>subs.delete(c))})}}
 http.createServer((q,r)=>{r.setHeader('Access-Control-Allow-Origin','*');r.end(JSON.stringify(ST))}).listen(9190);console.log('pret')})();
process.on('uncaughtException',e=>{console.log('ERR',e.message)});
