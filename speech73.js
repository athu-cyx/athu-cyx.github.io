// On-device fallback. Pinned eSpeak NG CLI (GPL-3.0-or-later).
// Source and license: https://github.com/ianmarmour/espeak-ng.js
// CDN requests contain no question or answer. Only voice assets are downloaded.
const base='https://cdn.jsdelivr.net/npm/espeak-ng@1.0.2/dist/espeak-ng.';
let engine;
async function get(ext,sum){
 const response=await fetch(base+ext,{credentials:'omit',referrerPolicy:'no-referrer',integrity:'sha384-'+sum,cache:'force-cache'});
 if(!response.ok)throw Error('Engine unavailable');
 return response.arrayBuffer();
}
async function load(){
 const [js,wasm]=await Promise.all([
  get('js','dM5tEwze4p7FNEsUVKxU/jbgYfSOJzQbULFy0DNJ/ZgJzHalEmJ1AoM1gN3RVmC+'),
  get('wasm','ePbpwItK5posIt54NMzMt7Hs6NLAssDoGLIPKibBi3nJrlwJTzJgXHQkwQQcfT9k')
 ]);
 const url=URL.createObjectURL(new Blob([js],{type:'text/javascript'}));
 try{return [(await import(url)).default,wasm]}finally{URL.revokeObjectURL(url)}
}
self.onmessage=async({data:{text,language,id}})=>{
 try{
  const [run,wasmBinary]=await(engine??=load());
  const instance=await run({wasmBinary,locateFile:()=>base+'wasm',arguments:['-w','voice.wav','-v',language,'-s','163','--',text]});
  const wave=instance.FS.readFile('voice.wav');
  if(wave.length<=44)throw Error('Empty audio');
  postMessage({id,wave},[wave.buffer])
 }catch(e){engine=null;postMessage({id,error:String(e.message)})}
};
