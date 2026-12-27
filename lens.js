(()=>{
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 function lens(box,limit){
  let x=50,y=50,a=50,b=50,id=0,last=0;
  function draw(now){
   const k=reduced.matches?1:1-Math.exp(-Math.min(64,now-last)/95);last=now;
   x+=(a-x)*k;y+=(b-y)*k;
   box.style.setProperty('--focus',x+'% '+y+'%');
   id=Math.abs(a-x)+Math.abs(b-y)>.08?requestAnimationFrame(draw):0
  }
  function move(u,v){a=u;b=v;if(!id){last=performance.now();id=requestAnimationFrame(draw)}}
  function point(e){
   const r=box.getBoundingClientRect();
   const bound=t=>Math.min(100-limit,Math.max(limit,t*100));
   move(bound((e.clientX-r.left)/r.width),bound((e.clientY-r.top)/r.height))
  }
  box.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!reduced.matches)point(e)});
  box.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')move(50,50)});
  return point
 }
 document.querySelectorAll('.gallery .stage').forEach(el=>lens(el,15));
 if(!document.body.classList.contains('case'))return;
 const links=[...document.querySelectorAll('aside nav a')];
 if('IntersectionObserver' in window){
  const spy=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){
    e.target.classList.add('arrive');
    links.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))
   }
  },{rootMargin:'0px 0px -10% 0px'});
  document.querySelectorAll('article section').forEach(e=>spy.observe(e))
 }
 const v=document.querySelector('video');if(!v)return;
 const frame=v.parentElement,box=document.createElement('div'),bar=document.createElement('div');
 box.className='viewport';frame.append(box);box.append(v);
 bar.className='bar';
 bar.innerHTML='<button>Play</button><input type="range" aria-label="Recording position" value="0" min="0" max="1000"><button aria-pressed="false">Zoom</button><button>Full screen</button>';
 frame.after(bar);
 const [play,zoom,full]=bar.querySelectorAll('button'),seek=bar.querySelector('input'),point=lens(box,0);
 v.controls=false;
 function start(){if(v.error)v.load();v.play().catch(()=>{play.textContent='Play'})}
 play.onclick=()=>v.paused?start():v.pause();
 v.onplay=()=>play.textContent='Pause';v.onpause=()=>play.textContent='Play';
 v.ontimeupdate=()=>{if(v.duration)seek.value=1000*v.currentTime/v.duration};
 seek.oninput=()=>{if(v.duration)v.currentTime=v.duration*seek.value/1000};
 function magnify(on){box.classList.toggle('magnify',on);zoom.setAttribute('aria-pressed',String(on));box.style.cursor=on?'zoom-out':'zoom-in'}
 let pinned=false;
 box.onpointerenter=e=>{if(e.pointerType==='mouse'&&!reduced.matches&&!pinned){point(e);magnify(true)}};
 box.onpointerleave=e=>{if(e.pointerType==='mouse'&&!pinned)magnify(false)};
 box.onclick=e=>{point(e);pinned=e.pointerType==='mouse'?false:!box.classList.contains('magnify');magnify(!box.classList.contains('magnify'))};
 zoom.onclick=()=>{pinned=!box.classList.contains('magnify');magnify(pinned)};
 full.onclick=async()=>{
  magnify(false);pinned=false;v.controls=true;
  try{if(v.requestFullscreen)await v.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();else throw Error()}
  catch{v.controls=false;window.open(v.src,'_blank','noopener')}
 };
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)v.controls=false});
 v.addEventListener('webkitendfullscreen',()=>v.controls=false);
 if(!reduced.matches)start()
})();
