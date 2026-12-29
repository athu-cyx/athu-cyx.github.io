(()=>{
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 if(!reduced.matches){
  for(const el of document.querySelectorAll('#work .out a,#work .out button,.filters button,.case .links a,.case .controls button')){
   el.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    el.style.setProperty('--spot',100*x+'% '+100*y+'%');
    el.style.setProperty('--pull',(x-.5)*9+'px');
   });
  }
 }
 if(!document.body.classList.contains('case'))return;
 const links=[...document.querySelectorAll('aside nav a')];

 const sections=[...document.querySelectorAll('article section')];
 const film=document.querySelector('.film figure');
 const nav=document.querySelector('aside nav');
 const jump=document.createElement('details');
 jump.className='jump';jump.innerHTML='<summary>Explore chapters</summary>';
 jump.append(nav.cloneNode(true));nav.after(jump);
 jump.querySelectorAll('a').forEach(a=>a.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
  const target=document.getElementById(a.hash.slice(1));
  if(!target)return;
  e.preventDefault();
  jump.open=false;
  if(location.hash!==a.hash)location.hash=a.hash;
  target.setAttribute('tabindex','-1');
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'start',behavior:'instant'});
 });
 const clamp=x=>Math.max(0,Math.min(1,x));
 const parts=sections.map((section,i)=>{
  const title=section.querySelector('h2');
  const words=[];
  const mark=document.createElement('div');
  mark.className='cue';mark.setAttribute('aria-hidden','true');
  mark.innerHTML='<b>'+String(i+1).padStart(2,'0')+'</b><span><i></i></span>';
  section.prepend(mark);
  const tail=document.createElement('em');
  const label=title.textContent.split(' ');
  tail.textContent=label.pop();
  title.replaceChildren(label.join(' ')+' ',tail);
  const paragraphs=[...section.querySelectorAll('p')];
  for(const p of paragraphs){
   const fragment=document.createDocumentFragment();
   for(const token of p.textContent.split(/(\s+)/)){
    if(!token.trim()){fragment.append(token);continue}
    const word=document.createElement('span');
    word.textContent=token;
    words.push(word);fragment.append(word);
   }
   p.replaceChildren(fragment);
  }
  section.classList.add('chapter');
  return {mark,words,first:paragraphs[0],last:paragraphs.at(-1),lit:-1};
 });
 function animateChapter(section,part,box,done){
  const y=box.top+part.mark.offsetTop;
  const start=box.top+part.first.offsetTop;
  const bottom=box.top+part.last.offsetTop+part.last.offsetHeight;
  // Rearm only after the text has left the screen. Ignore minor scroll reversals.
  if(bottom < -8 || y>innerHeight+12){
   section.classList.remove('onscreen');
   part.above=bottom<0;
  }else if((part.above ? bottom>Math.min(90,innerHeight*.15) : y<innerHeight*.86)||done){
   section.classList.add('onscreen');
  }
  if(reduced.matches)return;
  const fill=done?1:clamp((innerHeight*.87-start)/(bottom-start+innerHeight*.24));

  section.style.setProperty('--ink',fill);
  const lit=Math.floor(fill*part.words.length);
  if(part.lit===lit)return;
  const a=Math.max(0,Math.min(part.lit,lit)-3);
  const b=Math.min(part.words.length,Math.max(part.lit,lit)+1);
  for(let k=a;k<b;k++){
   part.words[k].className=k>=lit?'':k>=lit-3&&fill<1?'spark':'lit';
  }
  part.lit=lit;
 }
 let raf=0;
 function render(){
  raf=0;
  const end=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  const percent=Math.min(1,Math.max(0,scrollY/end));
  document.body.style.setProperty("--progress",percent);const positions=sections.map(s=>s.getBoundingClientRect());
  const done=scrollY>=end-2;
  if(film&&!reduced.matches)film.style.setProperty('--travel',Math.min(1,percent*3));
  let current=0;
  positions.forEach((box,i)=>{
   const top=box.top;
   animateChapter(sections[i],parts[i],box,done);
   if(top<innerHeight*.4||done)current=i;
   if(top<innerHeight*.96||done)sections[i].classList.add('arrive');
  });
  links.forEach((a,i)=>a.classList.toggle('active',i===current));
  document.querySelector('footer').classList.toggle('seen',percent>.89);
 }
 function queue(){if(!raf)raf=requestAnimationFrame(render)}
 for(const name of ['scroll','resize','pageshow','load'])addEventListener(name,queue,{passive:true});
 render();
 const footer=document.querySelector('footer a');
 const target=footer.getAttribute('href').split('.')[0];
 const posters={sentinelx:'sentinel',esccholar:'academy',council:'chamber',nassau:'nassau',edupro:'edupro',cloudshift:'cloudshift'};
 if(posters[target]){
  const img=document.createElement('img');img.src=new URL(posters[target]+'.jpg',document.currentScript.src);img.alt='';img.loading='lazy';footer.append(img)
 }else footer.classList.add('shield');
 const v=document.querySelector('video');if(!v)return;
 const play=document.querySelector('.toggle'),full=document.querySelector('.full');
 v.controls=false;
 function start(){if(v.error)v.load();v.play().catch(()=>{play.textContent='Play'})}
 v.onplay=()=>{play.textContent='Pause';play.classList.add('playing')};
 v.onpause=()=>{play.textContent='Play';play.classList.remove('playing')};
 full.onclick=async()=>{
  v.controls=true;
  try{if(v.requestFullscreen)await v.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();else throw Error()}
  catch{v.controls=false;window.open(v.src,'_blank','noopener')}
 };
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)v.controls=false});
 v.addEventListener('webkitendfullscreen',()=>v.controls=false);
 let manual=false;
 play.onclick=()=>{manual=!v.paused;if(manual)v.pause();else start()};
 function playback(){
  if(document.hidden)v.pause();
  else if(!manual&&!reduced.matches)start();
 }
 document.addEventListener('visibilitychange',playback);
 window.addEventListener('pageshow',playback);
 playback();queue();
})();
