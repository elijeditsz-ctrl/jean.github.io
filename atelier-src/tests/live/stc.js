window.staCam=(S,ax,ay,az,bx,by,bz)=>{const C=Math.cos(S.a),N=Math.sin(S.a),f=(x,y,z)=>[S.x+C*x-N*z,S.fy+y,S.y+N*x+C*z];window.__camOv=[...f(ax,ay,az),...f(bx,by,bz)]};
window.S0=METRO_TRAINS[0].line.st[2];staCam(S0,-40,7,14,-60,5.4,-21);S0.name
