/* SH('fac2') : état de compilation des programmes dont la clé contient le texte */
window.SH=q=>{const gl=renderer.getContext();return JSON.stringify(renderer.info.programs.filter(p=>p.cacheKey.includes(q)).map(p=>{const ok=gl.getProgramParameter(p.program,gl.LINK_STATUS);return[p.cacheKey.slice(-60).replace(/\s+/g,' '),ok,ok?'':gl.getProgramInfoLog(p.program).slice(0,300)+gl.getShaderInfoLog(p.fragmentShader).slice(0,600)]}))};
SH('fac2')
