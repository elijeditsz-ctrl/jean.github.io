window.carCam=(m,k,ax,ay,az,bx,by,bz)=>{const c=m.cars[k],r=c.rotation.y,C=Math.cos(r),S=Math.sin(r),f=(x,y,z)=>[c.position.x+C*x+S*z,c.position.y+y,c.position.z-S*x+C*z];window.__camOv=[...f(ax,ay,az),...f(bx,by,bz)]};
window.gelM=(v)=>{window.__pauseM=v};1
