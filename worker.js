importScripts('engine.js?v=2');
onmessage=e=>{try{const {masks,n,smooth}=e.data;const t=Engine.mesh(Engine.hull(masks,n),n,smooth);if(!t.length)throw Error('Sem volume comum. Revise as máscaras.');const a=new Float32Array(t.length*9);let i=0;for(const tri of t)for(const v of tri)for(const x of v)a[i++]=x;postMessage({a},[a.buffer]);}catch(e){postMessage({error:e.message})}};
