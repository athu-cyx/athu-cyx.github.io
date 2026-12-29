const $=s=>document.querySelector(s),motion=$('#motion'),cards=[...document.querySelectorAll('.gallery article[data-world]')];
window.portfolioCards71=cards;
const gentle=matchMedia('(prefers-reduced-motion: reduce)').matches;
let paused=gentle;
const clamp=n=>Math.max(0,Math.min(1,n));
window.eco71=!!(navigator.connection?.saveData||navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2);
// Keep posters off the critical network path, including on data-saving connections.
function poster73(v){
 if(!v.poster && v.dataset.poster)v.poster=v.dataset.poster;
 return v.poster
}
const words=$('#about p').textContent.split(' ').map(t=>{let w=document.createElement('span');w.className='word';w.textContent=t+' ';return w});
$('#about p').replaceChildren(...words);
// Each frame reads the live geometry first. Commit all style changes together.
const measures79=new Set();
let request79=0;
function queue79(read){
 measures79.add(read);
 if(request79)return;
 request79=requestAnimationFrame(()=>{
  request79=0;
  const reads=[...measures79];measures79.clear();
  const writes=reads.map(fn=>fn());
  for(const apply of writes)if(apply)apply();
 })
}
function proximity79(el,read,margin='200px 0px'){
 let active=false;
 const queue=()=>{if(active)queue79(read)};
 new IntersectionObserver(entries=>{
  const was=active;active=entries[entries.length-1].isIntersecting;
  if(!active&&!was&&!paused)return;
  queue79(read)
 },{rootMargin:margin}).observe(el);
 addEventListener('scroll',queue,{passive:true});
 addEventListener('resize',queue);
 motion.addEventListener('click',()=>queue79(read))
}
const ticker79=$('.ticker');
proximity79(ticker79,()=>{
 const angle=paused?0:scrollY*.3;
 return ()=>ticker79.style.setProperty('--angle',angle+'deg')
});
for(const h2 of [$('#work h2'),$('#contact h2')]){
 let previous;
 proximity79(h2,()=>{
  const v=paused?1:clamp((innerHeight-h2.getBoundingClientRect().top)/(.35*innerHeight));
  const offset=(v-1)*Math.min(65,innerWidth*.04);
  if(previous===offset)return;
  previous=offset;
  return ()=>{
   h2.style.setProperty('--offset',offset+'px');
   h2.style.setProperty('--opacity',.92+.08*v)
  }
 })
}
const paragraph79=$('#about p');
let lastTone71;
proximity79(paragraph79,()=>{
 const v=paused?1:clamp((.95*innerHeight-paragraph79.getBoundingClientRect().top)/(.56*innerHeight));
 if(lastTone71===v)return;
 lastTone71=v;
 return ()=>words.forEach((w,i)=>w.style.setProperty('--tone',.8+.2*clamp(v*(words.length+4)-i)))
});
function sync(){document.body.classList.toggle('still',paused);motion.textContent=paused?'Play motion':'Pause motion';document.documentElement.style.scrollBehavior='auto'}
motion.onclick=()=>{paused=!paused;sync()};
sync();
const still=matchMedia("(prefers-reduced-motion:reduce)");
const root=document.documentElement,theme=$('#theme'),intro=$('#intro'),hero=$('#hero'),photo=$('.portrait'),bio=$('.story'),nameBlock=$('.identity');
function setTheme(dark){
 root.classList.toggle('dark',dark);
 theme.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
 try{localStorage.setItem('atharva-mode',dark?'dark':'light')}catch{}
}
try{setTheme(root.classList.contains('dark'))}catch{}
theme.onclick=()=>{setTheme(!root.classList.contains('dark'))};$('#palette').onclick=()=>theme.click();
// Pune uses IST all year. Keep the seconds ticker outside the page's startup layout.
const clock={format(date){return new Date(date.getTime()+330*60000).toISOString().slice(11,19)}};
function tick(){$('#clock').textContent='PUNE  /  '+clock.format(new Date())+' IST'}
tick();setInterval(tick,1000);
const smooth=n=>{let v=clamp(n);return v*v*(3-2*v)};
let scrollPhase=0,focusX=.5,aim=.5;
function menuVisible(){return document.getElementById('menu').open}
let lastPose71;
function arrange(){queue79(measurePose79)}
function measurePose79(){
 const distance=scrollY?Math.max(1,intro.offsetHeight-hero.offsetHeight):1;
 const p=paused||!scrollY?0:smooth((hero.getBoundingClientRect().top-intro.getBoundingClientRect().top)/(distance*.92));
 const travel=innerWidth<=950?4:9;
 const pose=[p,travel,window.heroStart71,paused].join('/');
 if(pose===lastPose71&&!menuVisible())return;
 return ()=>{
 lastPose71=pose;
 const flipped=(scrollPhase>.5)!==(p>.5);
 scrollPhase=p;
 if(flipped)hero.dispatchEvent(new Event('flip79'));
 // Fade the links before the portrait crosses them, in either scroll direction.
 const glide=smooth((p-.23)/.54);
 photo.style.setProperty('--left',(74-49*glide)+'%');
 photo.style.setProperty('--top',((window.heroStart71||73)*(1-glide)+20*glide)+'%');
 photo.style.setProperty('--size',gentle?1:1-Math.sin(p*Math.PI)*.23-.1*p);
 photo.style.setProperty('--zoom',1.08+.09*p);
 const v=smooth(p/.31),w=smooth((p-.69)/.31);

 if(gentle){
   photo.style.opacity=String(.4+.6*Math.abs(1-2*p));
   photo.style.setProperty('--left',p<.5?'74%':'25%');
   photo.style.setProperty('--top',p<.5?'70%':'20%');
   photo.style.setProperty('--zoom','1.08');
 }
 nameBlock.style.setProperty('--alpha',1-v);nameBlock.style.setProperty('--shift',(gentle?0:-v*travel)+'%');
 bio.style.setProperty('--alpha',w);bio.style.setProperty('--shift',(gentle?0:(1-w)*travel)+'%');
 bio.inert=!paused&&w<.25;nameBlock.inert=v>.75;
 if(menuVisible())document.querySelectorAll('#menu nav a[href^="#"]').forEach(a=>{
 const box=$(a.hash).getBoundingClientRect();
 if(box.top<innerHeight*.42&&box.bottom>innerHeight*.42)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
 });
}
}
proximity79(intro,measurePose79);
motion.addEventListener('click',arrange);
arrange();
const examples=[
 ['Python · scikit-learn','Machine learning','I compare recommendation models against a simple popularity ranking and use Random Forest to score unusual activity.'],
 ['Flutter · React · TypeScript · Git','App development','I build mobile and web workflows for teachers to assemble exams and manage courses.'],
 ['Python · pandas · NumPy · EDA · Matplotlib · Seaborn · Plotly · Streamlit','Data analytics','I build interactive dashboards to show where sales volume and profit margins tell different stories.'],
 ['Kali Linux · Wireshark · Nmap · Burp Suite · OWASP','Cybersecurity','My cybersecurity training covers network and information security, SOC operations, incident response, vulnerability assessment, ethical hacking and penetration testing. I use SentinelX to rank events in synthetic logs.'],
 ['AWS · CloudFormation · IAM · Networking','Cloud computing','I’ve studied AWS global infrastructure, core cloud services and cloud security. For an academy app, one practical question is which student records each staff role should be able to access.'],
 ['LLMs · Claude · Prompt engineering · AI-assisted coding','Generative AI','In COUNCIL, I use distinct roles to give each AI voice a reason to challenge the others. I also use AI tools while developing software.'],
 ['Product strategy · Innovation management · Business communication · Presentation skills','Product leadership','As a co-founder, I turn conversations with academy staff into priorities for our SaaS product and explain those decisions to the team.']
];
const options=[...document.querySelectorAll('#choices button')];
function choose(i){
 const [tools,title,summary]=examples[i];
 options.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 $('#details').innerHTML='<div><small>'+tools+'</small><h3>'+title+'</h3><p>'+summary+'</p></div>';
 for(const n of cards.flatMap((c,n)=>c.dataset.skills?.split(' ').includes(String(i))?[n]:[])){let a=cards[n].querySelector('h3 a').cloneNode(true);a.textContent+=' ↗ ';$('#details div').append(a)}
 if(i===3)$('#details div').insertAdjacentHTML('beforeend','<a href="https://github.com/athu-cyx/sentinelx" target="_blank" rel="noopener">SentinelX on GitHub ↗</a>');
}
options.forEach((b,i)=>b.onclick=()=>choose(i));choose(0);
;
(()=>{
const menu=$('#menu'),open=$('#opener'),player=$('#player'),full=player.querySelector('video');
open.onclick=()=>{menu.showModal();menu.scrollTop=0;arrange();open.setAttribute('aria-expanded','true')};
$('#closer').onclick=()=>menu.close();
menu.onclose=()=>open.setAttribute('aria-expanded','false');
menu.querySelectorAll('a').forEach((a,i)=>{
 a.style.animationDelay=(i*.04)+'s';
 a.onclick=()=>{menu.close()}
});
[menu,player].forEach(d=>d.addEventListener('click',e=>{
 if(e.target===d&&e.clientX<d.getBoundingClientRect().left)d.close()
}));
const items=cards;
let featured=null;
function feature(card){
 if(featured===card)return;
 featured=card;
 items.forEach(c=>c.classList.toggle('featured71',card===c));
 if(card)$('#work').style.setProperty('--aura',card.style.getPropertyValue('--tint'));
 refresh()
}
const near73=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){
   poster73(e.target);near73.unobserve(e.target)
 }
},{rootMargin:'600px 0px'});
items.forEach(card=>near73.observe(card.querySelector('video')));
const visibleCards=new Set();
let preferred=null,pendingPick=0;
function pickPreview(){
 pendingPick=0;
 const candidates=[...visibleCards].filter(c=>!c.hidden);
 const dist=c=>{const r=c.querySelector('.stage').getBoundingClientRect();return Math.abs(r.top+r.height/2-innerHeight/2)};
 const best=candidates.sort((a,b)=>dist(a)-dist(b))[0];
 feature(preferred&&!preferred.hidden&&visibleCards.has(preferred)?preferred:best||null);
}
function queuePreview(){if(!pendingPick)pendingPick=requestAnimationFrame(pickPreview)}
addEventListener('scroll',()=>{if(visibleCards.size>1)queuePreview()},{passive:true});
const previews=items.map(card=>{
 const stage=card.querySelector('.stage'),v=stage.querySelector('video'),button=card.querySelector('.preview');
 let visible=false,hover=false,manual=null,wanted=false;
 function paint(){
  const running=!v.paused;
  card.classList.toggle('running',running);
  button.setAttribute('aria-pressed',String(running));
  button.textContent=running?'Pause':'Play';
 }
 function syncPreview(){
  const auto=!paused&&!gentle&&(hover||(!navigator.connection?.saveData&&visible));
  const next=card===featured&&!document.hidden&&!card.hidden&&!document.querySelector('dialog[open]')&&(manual??auto);
  if(wanted===next&&(!next||!v.paused))return;
  wanted=next;
  if(!next){v.pause();paint();return}
  if(v.error&&manual!==true)return;if(v.error)v.load();
  v.muted=true;
  v.play().catch(()=>{if(v.paused){wanted=false;paint()}});
 }
 v.addEventListener('playing',paint);
 v.addEventListener('pause',paint);
 v.addEventListener('error',()=>{wanted=false;paint()});
 const watcher=new IntersectionObserver(entries=>{
  const entry=entries[entries.length-1];
  visible=entry.intersectionRatio>=.15;
  if(visible)visibleCards.add(card);else visibleCards.delete(card);
  if(!entry.isIntersecting){if(preferred===card)preferred=null;hover=false;if(manual===true)manual=null}
  queuePreview();syncPreview();
 },{threshold:[0,.15]});
 watcher.observe(stage);
 card.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=true;preferred=card;feature(card);syncPreview()}};
 card.onpointerleave=()=>{hover=false;if(preferred===card)preferred=null;queuePreview();syncPreview()};
 card.addEventListener('focusin',()=>{if(card.matches(':focus-within')&&document.activeElement.matches(':focus-visible')){hover=true;preferred=card;feature(card);syncPreview()}});
 card.addEventListener('focusout',e=>{if(!card.contains(e.relatedTarget)){hover=false;if(preferred===card)preferred=null;queuePreview();syncPreview()}});
 button.onclick=()=>{
  manual=v.paused;if(manual){preferred=card;feature(card)}
  if(manual&&!visible)stage.scrollIntoView({block:'center',behavior:gentle||paused?'instant':'smooth'});
  syncPreview();
 };
 card.addEventListener('click',e=>{
  if(e.target.closest('a,button')||window.getSelection()?.toString()||e.ctrlKey||e.metaKey||e.shiftKey)return;
  stage.click();
 });
 card.querySelector('.expand').onclick=()=>{
  full.src=v.src;full.poster=poster73(v);full.currentTime=v.currentTime;
  player.setAttribute('aria-label',card.querySelector('h3').textContent+' recording');
  player.showModal();full.play().catch(()=>{})
 };
 motion.addEventListener('click',()=>{manual=null;syncPreview()});
 return syncPreview;
});
function refresh(){previews.forEach(fn=>fn())}
const dialogs=new MutationObserver(refresh);
document.querySelectorAll('dialog').forEach(d=>dialogs.observe(d,{attributes:true,attributeFilter:['open']}));
player.querySelector('button').onclick=()=>player.close();
player.onclose=()=>{full.pause();full.removeAttribute('src');full.load()};
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
 for(const el of b.parentElement.children)el.setAttribute('aria-pressed',el===b);
 items.forEach(card=>card.hidden=b.textContent!=='All'&&!card.dataset.topics.split(' ').includes(b.textContent));
 if(!paused&&!gentle)items.filter(c=>!c.hidden).forEach((c,i)=>{
  const detail=c.querySelector('h3');detail._filter4?.cancel();
  detail._filter4=detail.animate([{opacity:.67,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:320,delay:Math.min(120,i*30),easing:'cubic-bezier(.22,.73,.21,1)'})
 });
 $('#count').textContent=items.filter(a=>!a.hidden).length+' / '+items.length+' projects';preferred=null;queuePreview();refresh();window.dispatchEvent(new Event('resize'))
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)full.pause();refresh()});
window.addEventListener('pageshow',refresh);
})();
;
(()=>{
 const canvas=$('#silk'),ctx=canvas.getContext('2d');
 let width,height,frame,x=.65,y=.5,tx=x,ty=y;
 function resize(entry){
   const ratio=Math.min(window.eco71?.85:1.1,devicePixelRatio);
   if(entry?.borderBoxSize?.length){
     width=entry.borderBoxSize[0].inlineSize;height=entry.borderBoxSize[0].blockSize;
   }else{width=hero.clientWidth;height=hero.clientHeight;}
   canvas.width=width*ratio;canvas.height=height*ratio;
   ctx.setTransform(ratio*width/1200,0,0,ratio*height/800,0,0);
   draw(performance.now());
 }
 function draw(now){
   x+=(tx-x)*.19;y+=(ty-y)*.19;
   const t=now*.0007+scrollPhase*4;
   ctx.clearRect(0,0,1200,800);
   ctx.save();
   if(scrollPhase>.5){ctx.translate(1200,0);ctx.scale(-1,1)}
   const mobile=width<=760;
   ctx.globalAlpha=1-.8*Math.sin(scrollPhase*Math.PI);
   if(mobile){ctx.translate(0,scrollPhase>.5?-170:320);ctx.scale(1,.58)}
   const grad=ctx.createLinearGradient(0,0,1200,0);
   ['#7866ff00','#5941ff44','#7260ffbb','#bbbaff','#673bff','#9deaff'].forEach((c,i)=>grad.addColorStop(i/5,c));
   ctx.strokeStyle=grad;ctx.lineWidth=mobile?1.8:1;
   const lines=window.eco71?14:mobile?21:32;
   for(let i=0;i<lines;i++){
     const f=i/(lines-1),pull=Math.exp(-6*(f-y)**2),amp=Math.sin(f*3+t)*67+(y-.5)*pull*29,drift=(x-.5)*(155+24*pull);
     ctx.beginPath();ctx.moveTo(-5,710+f*80);
     ctx.bezierCurveTo(410,755-150*f,470+drift,765+amp,760,469+f*193+amp);
     ctx.bezierCurveTo(905-drift*.5,321+amp+f*289.5,1020,130+f*120+(y-.5)*195,1240,95+amp+f*320);
     ctx.stroke();
   }
   ctx.restore();
   for(let i=1;i<=(window.eco71?32:85);i++){
     const u=(i*79.21%100)/100,v=i*47.73%100/100;
     const r=1.1+Math.sin(i+t*2);
     ctx.fillStyle='rgba(150,147,244,'+(.13+.23*r)+')';
     ctx.beginPath();ctx.arc(1200*u+12*x,800*v+7*Math.sin(t+i),r,0,7);ctx.fill()
   }
 }
 let pendingInk=0,last=0,inView=true;
 new IntersectionObserver(es=>{inView=es.at(-1).isIntersecting;if(inView&&scrollY)ink()}).observe(intro);
 function ink(){
   if(!inView||paused||gentle||document.hidden||pendingInk||document.querySelector('dialog[open]'))return;
   pendingInk=requestAnimationFrame(t=>{
     pendingInk=0;
     if(t-last<(window.eco71?62:32)){ink();return}
     if(inView){last=t;draw(t);if(Math.abs(x-tx)+Math.abs(y-ty)>.01)ink()}
   })
 }
 hero.addEventListener('pointerleave',()=>{tx=.65;ty=.5;ink()});
 hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;tx=e.clientX/innerWidth;ty=e.clientY/innerHeight;ink()});
 addEventListener('scroll',ink,{passive:true});
 function start(){cancelAnimationFrame(frame);frame=requestAnimationFrame(resize)}
 hero.addEventListener('flip79',()=>{if(width)draw(performance.now())});
 if(window.ResizeObserver)new ResizeObserver(entries=>resize(entries[0])).observe(hero);
 else{addEventListener('resize',start);start()}
 motion.addEventListener('click',start);
})();
;
(()=>{
const opening=$('#opening');
let fallback;
function dismiss(){clearTimeout(fallback);opening.hidden=true;document.body.classList.remove('arrival71')}
function begin(){
  clearTimeout(fallback);
  opening.hidden=false;document.body.classList.add('arrival71');
  fallback=setTimeout(dismiss,2220);
}
opening.onclick=dismiss;
opening.onanimationend=e=>{if(e.target===opening)dismiss()};
addEventListener('scroll',()=>{if(!opening.hidden&&scrollY>8)dismiss()},{passive:true});
$('#replay').onclick=()=>{$('#menu').close();scrollTo(0,0);if(!paused&&!gentle)begin()};
const sections=[...document.querySelectorAll('main>section,#intro,#ask')].filter(el=>['intro','about','work','activity','experience','ask','contact'].includes(el.id));
const rail=$('#rail');
const glyphs={ask:['Ask Atharva','M3 6h18v12H9l-6 4z M8 12h1m3 0h1m3 0h1'],omr:['OMR scan','M4 4H20V20H4Z M2 12H22 M8 8H16 M8 16H16'],
 activity:['AI Playground','M10 3Q10 12 2 12Q10 12 10 21Q10 12 18 12Q10 12 10 3Z M19 2V8M16 5H22 M19 16V22M16 19H22'],
 intro:['Home','M3 11 12 3l9 8v10h-6v-7H9v7H3Z'],
 about:['About','M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21a8 7 0 0 1 16 0'],
 work:['Work','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'],
 skills:['Skills','m7 6-5 6 5 6m10-12 5 6-5 6M14 3l-4 18'],
 experience:['Experience','M3 7h18v13H3z M8 7V4h8v3 M3 12q9 4 18 0 M12 12v4'],
 notes:['Notes','M4 3h16v12l-6 6H4z M14 21v-6h6 M8 8h8M8 12h4'],
 feedback:['Comments','M3 4h18v13H9l-6 4z M7 9h10M7 13h6'],
 contact:['Contact','M2 11 22 2l-8 20-3-8z M11 14 22 2']
};
const links=sections.map((el,i)=>{
 const a=document.createElement('a'),[label,path]=glyphs[el.id];
 a.href='#'+el.id;
 a.setAttribute('aria-label',label);
 a.innerHTML='<span><b>0'+(i+1)+'</b>'+label+'</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
 rail.append(a);
 return a;
});
let selected=-1;
function track(){queue79(measureRail79)}
function measureRail79(){
 let i=0;
 if(scrollY)sections.forEach((s,n)=>{if(s.getBoundingClientRect().top<=innerHeight*.42)i=n});
 if(scrollY&&innerHeight+scrollY>=document.documentElement.scrollHeight-3)i=sections.length-1;
 if(i===selected)return;
 return ()=>{
 selected=i;
 rail.style.setProperty('--slot',i);
 links.forEach((a,n)=>{
  if(i===n)a.setAttribute('aria-current','location');
  else a.removeAttribute('aria-current');
 });
}
}
addEventListener('scroll',track,{passive:true});
addEventListener('resize',track);
new ResizeObserver(track).observe(document.querySelector('main'));
track();
const note=$('#note'),reply=$('#reply');
note.oninput=()=>note.setCustomValidity('');
$('#comment').onsubmit=e=>{
 e.preventDefault();
 if(!note.value.trim()){note.setCustomValidity('Write a note first.');note.reportValidity();return}
 location.href=$('#contact a[href^="mailto:"]').href+'?subject='+encodeURIComponent($('#topic').value)+'&body='+encodeURIComponent(note.value.trim());
 reply.textContent='If no email app opens, copy your note and use the address below.'
};
$('#gmailDraft').onclick=()=>{
 if(!note.value.trim()){note.setCustomValidity('Write a note first.');note.reportValidity();return}
 if(!$('#comment').reportValidity())return;
 const params=new URLSearchParams({view:'cm',fs:'1',to:$('#contact a[href^="mailto:"]').getAttribute('href').slice(7),su:$('#topic').value,body:note.value.trim()});
 window.open('https://mail.google.com/mail/?'+params,'_blank','noopener,noreferrer');
 reply.textContent='Review your draft in Gmail. If the tab did not open, use Copy note.';
};
$('#copyPhone').onclick=async()=>{
 const phone=$('#contact a[href^="tel:"]').getAttribute('href').slice(4);
 try{await navigator.clipboard.writeText(phone);$('#copied').textContent='Phone number copied.'}
 catch{$('#copied').textContent='Copy this number: '+phone}
};
$('#copyNote').onclick=async()=>{
 if(!note.value.trim()){reply.textContent='Write a note before copying it.';note.focus();return}
 try{await navigator.clipboard.writeText(note.value);reply.textContent='Note copied.'}
 catch{note.select();reply.textContent='Select Copy to save the highlighted text.'}
};
})();
;
(()=>{
 const about=$('#about'), title=$('.bioTitle');
 const art=document.createElementNS('http://www.w3.org/2000/svg','svg');
 art.setAttribute('viewBox','-160 -125 320 250');
 art.setAttribute('aria-hidden','true');
 art.classList.add('bioArt');
 art.innerHTML='<g>'+Array.from({length:29},(_,i)=>'<ellipse rx="136" ry="'+(46+i*.9)+'" transform="rotate('+(i-14)*2.8+')" opacity="'+(.25+i*.018)+'"/>').join('')+'<circle cx="136" r="6"/></g><text y="20">AS.</text>';
 title.append(art);
 const ring=art.querySelector('g');
 const list=[...document.querySelectorAll('.bioTitle h2,.bioMeta,.bioBody>*,#work .tools,.gallery article,.challenge,#skills h2,#choices button,#details,#experience h2,#experience details,.training h3,.training li,#notes>div,#feedback>div,#comment,.contacts a,footer')];
 const offsets=new Map();
 const nearby=new Set();
 const proximity=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(e.isIntersecting)nearby.add(e.target);else nearby.delete(e.target);
   schedule()
 }),{rootMargin:'240px'});
 // Observe sections first so hidden content can skip descendant layout.
 const bySection=new Map();
 for(const el of list){
   const section=el.closest('main>section')||el;
   if(!bySection.has(section))bySection.set(section,[]);
   bySection.get(section).push(el);
 }
 const prepareSections=new IntersectionObserver((entries,io)=>{
   for(const e of entries)if(e.isIntersecting){
     io.unobserve(e.target);
     bySection.get(e.target).forEach(el=>proximity.observe(el));
   }
 },{rootMargin:'850px 0px'});
 bySection.forEach((_,section)=>prepareSections.observe(section));
 const read=$('header');
 let prevProgress=-1;
 function draw(){
   if(!scrollY&&!nearby.size&&prevProgress===-1)return;
   const h=innerHeight, narrow=innerWidth<900, box=about.getBoundingClientRect(),end=document.documentElement.scrollHeight-h;
   const progress=clamp((h*.75-box.top)/(box.height+h*.2));
   const atBottom=scrollY>=end-5;
   const focused=document.activeElement;
   const bounds=list.map(el=>paused||nearby.has(el)||el.contains(focused)?el.getBoundingClientRect():null);
   const current=scrollY, fixed=paused||gentle;
   return ()=>{
   read.style.setProperty('--read',paused?0:clamp(current/Math.max(1,end)));
   if(prevProgress!==(fixed?-1:progress)){prevProgress=fixed?-1:progress;ring.setAttribute('transform','rotate('+(paused||gentle?-22:progress*285-60)+') scale(1 '+(paused||gentle?.85:.65+.35*Math.sin(progress*Math.PI))+')');
   }
   list.forEach((el,i)=>{
     if(!bounds[i])return;
     const rect=bounds[i],prev=offsets.get(el)||0;
     const top=rect.top-prev;
     const bottom=rect.bottom-prev;
     const fromBelow=clamp((h-top)/(h*.31));
     const fromAbove=clamp((bottom-45)/(h*.23));
     const t=paused||gentle||el.matches(':focus-within')?1:Math.min(atBottom?1:fromBelow,fromAbove);
     const d=(1-t)**2, y=(fromAbove<fromBelow?-1:1)*d*(narrow&&el.closest('#about')?18:Math.min(85,h*.1));
     if(offsets.get(el)===y)return;
     offsets.set(el,y);
     el.style.translate=d&&!gentle?((i%2?1:-1)*d*2.3)+'vw '+y+'px':'none';
     el.style.opacity=String(1-.16*d);
     if(el.matches('h3'))el.style.setProperty('--draw',t);
     if(!gentle&&el.matches('article,.arena,#deck,.bioTitle h2')){
       el.style.scale=1-d*.105;
       el.style.rotate=(i%2?1:-1)*d*4+'deg';
     }
   });
 }
 }
 function schedule(){queue79(draw)}
 for(const e of ['scroll','resize','pageshow','load','focusin'])addEventListener(e,schedule,{passive:true});
 motion.addEventListener('click',schedule);
 if(window.ResizeObserver)new ResizeObserver(schedule).observe(document.body);
 schedule();
})();
;
(()=>{
 const sky=$('#orbit'), field=$('#spaceField'), canvas=$('#stars'), ctx=canvas.getContext('2d');
 const landing=$('#landing'), movie=$('#showreel'),sun=$('#sun');
 const cards=window.portfolioCards71;
 const palette71=[
  ['Esccholar','Education','#95caff',[64,118,249],[177,252,255]],
  ['SentinelX','Security','#ffc090',[95,47,33],[255,169,92]],['COUNCIL','Voice AI','#ffb0dc',[201,55,173],[255,204,172]],
  ['Nassau','Analytics','#77ffda',[20,161,163],[136,255,191]],
  ['EduPro','Machine learning','#ceacff',[112,63,194],[217,192,255]],
  ['CloudShift','Cloud reliability','#68e6bf',[8,123,107],[255,159,80]]
 ];
 const data=cards.map(card=>{
   const i=Number(card.dataset.world);return [card.dataset.short||card.querySelector('h3').textContent,...(palette71[i]?.slice(1)||[card.dataset.topics.split(' ')[0],'#ad93ff',[94,75,170],[200,190,255]])]
 });
 const N=data.length;
 const TAU=Math.PI*2;
 let held4=null;
 let drawnAngle, renderer,flight,flightTimer,version=0;
 function clean(){abortFlight();finishBurst();version++;flight?.cancel();flight=null;renderer?.dispose();renderer=null;drawnAngle=undefined}
 function abortFlight(){clearTimeout(flightTimer);if(held4){theta=target=held4.angle;held4=null}
   if(flight){flight.onfinish=null;flight.cancel();flight=null}
   field.classList.remove('warp71');worlds.forEach(el=>el.classList.remove('target71'));
 }
 function travel(i){
   if(!sky.open||!worlds[i]||flight)return;
   if(selection>=0||paused||gentle||window.eco71){land(i);return}
   held4={angle:theta};target=theta;field.style.transformOrigin=worlds[i].style.left+' '+worlds[i].style.top;
   field.classList.add('warp71');worlds[i].classList.add('target71');
   flight=field.animate([{transform:'scale(1)'},{transform:'scale(1.06)',offset:.28},{transform:'scale(2.75)',opacity:.48}],{duration:845,easing:'cubic-bezier(.41,.04,.24,1)'});
   const current=flight;const finish=()=>{if(current!==flight)return;abortFlight();if(sky.open)land(i)};flight.onfinish=finish;flightTimer=setTimeout(finish,930)
 }
 field.addEventListener('pointermove',e=>{if(!paused&&!gentle)renderer?.tilt(e.clientY/Math.max(height,1)*2-1)});
 
 let width,height,cx,cy,rx,ry,theta=0,target=0,frame,last=0,drag,selection=-1,burst=-1,origin,ownsHash=false;
 const visited=new Set();
 try{for(const i of JSON.parse(sessionStorage.getItem('as-five')||'[]'))if(data[i])visited.add(+i)}catch{}
 function random(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
 const rand=random(410);
 let dust;
 function makeDust(){dust??=Array.from({length:window.eco71?96:innerWidth<700?220:550},()=>[rand(),rand(),rand(),rand()*TAU]);}
 // Sample fractal noise on the surface of a sphere. Light and rim use the surface normal.
 let grid;
 function noise(x,y){
   const i=Math.floor(x),j=Math.floor(y),k=i+256*j;
   let a=x-i,b=y-j;a*=a*(3-2*a);b*=b*(3-2*b);
   return (1-b)*((1-a)*grid[k&65535]+a*grid[k+1&65535])+b*((1-a)*grid[k+256&65535]+a*grid[k+257&65535])
 }
 function planet(el,id){
   const n=128,r=n/2;el.width=el.height=n;
   const pen=el.getContext('2d'),img=pen.createImageData(n,n),p=img.data;
   const [,,,low,high]=data[id];
   for(let row=0;row<n;row++)for(let col=0;col<n;col++){
     const x=(col-r+.5)/r,y=(row-r+.5)/r,z2=1-x*x-y*y;
     if(z2<0)continue;
     const z=Math.sqrt(z2),v=y*.88+x*.28+z*.26,u=x+z*.38+id*13;
     let f=0,s=3,amp=.52;
     for(let i=0;i<6;i++){f+=amp*noise(u*s,v*s);s*=2.12;amp*=.5}
     let mix=id===1?.49+.27*Math.sin(52*v+5*f)+.21*Math.sin(125*v+3*f):id===0?clamp((f-.43)*5)+.07*Math.sin(32*v):.5+.34*Math.sin(15*f+v*10)+.16*Math.sin(38*f+v*27);
     const light=Math.max(0,-.68*x-.58*y+.43*z),edge=Math.pow(1-z,3),spec=Math.pow(Math.max(0,-.38*x-.37*y+.847*z),18);
     const k=(row*n+col)*4;
     for(let c=0;c<3;c++)p[k+c]=8+c*6+(low[c]*(1-mix)+high[c]*mix)*(.095+.99*light)+high[c]*edge*.85+spec*46;
     p[k+3]=255;
   }
   pen.putImageData(img,0,0)
 }
 let worlds=[];function buildWorlds(){if(worlds.length)return;worlds=data.map(([name,kind,hue],i)=>{
   const b=document.createElement('button');
   b.className='world'+(i===4?' rings':'');
   b.style.setProperty('--hue',hue);b.style.setProperty('--fog',hue+'35');
   b.setAttribute('aria-label','Open '+name);
   b.innerHTML='<canvas aria-hidden="true"></canvas><span class="label"><small>0'+(i+1)+' / '+kind+'</small>'+name+'</span>';
   b.onclick=()=>travel(i);field.append(b);return b
 });
}
 function tally(){
   worlds.forEach((b,i)=>{b.classList.toggle('seen',visited.has(i));b.setAttribute('aria-label','Open '+data[i][0]+(visited.has(i)?', explored':''))});
   $('#found').textContent=visited.size+' / '+N+' explored';
   $('#warp').hidden=visited.size<N;
 }
 function layout(){
   drawnAngle=undefined;
   width=field.clientWidth;height=field.clientHeight;
   const scale=Math.min(window.devicePixelRatio||1,window.eco71?1:1.35);
   canvas.width=width*scale;canvas.height=height*scale;
   ctx.setTransform(scale,0,0,scale,0,0);
   cx=width*.5;cy=height*.49;
   rx=width*(width<650?.32:.355);ry=Math.min(height*.245,(height-300)*.5);
   if(height<550)ry=height*.17;
   if(width<650)ry=Math.min(ry,height*.29);
   paint(performance.now())
 }
 function paint(now){
   const reduced=paused||gentle, t=reduced?0:now*.001;
   const age=burst<0?-1:(now-burst)/2400;
   const warp=age>=0&&age<1?Math.sin(Math.PI*age):0;
   ctx.clearRect(0,0,width,height);
   ctx.save();ctx.translate(cx,cy);
   for(const [x,y,m,phase] of dust){
     let dx=(x-.5)*width,dy=(y-.49)*height;
     const stretch=1+(age<.36?-.45:3*m)*warp;
     ctx.fillStyle='rgba(213,220,255,'+(.15+m*.48+.12*Math.sin(t+phase))+')';
     if((warp>0||flight)&&!reduced){
       ctx.strokeStyle=ctx.fillStyle;ctx.beginPath();ctx.moveTo(dx*stretch,dy*stretch);ctx.lineTo(dx*(stretch+(flight?.18:warp*.36)),dy*(stretch+(flight?.18:warp*.36)));ctx.stroke()
     }else ctx.fillRect(dx,dy,m*m*1.6+.45,m*m*1.6+.45)
   }
   for(let i=0;i<4;i++){
     ctx.beginPath();ctx.ellipse(0,0,rx*(1-i*.115),ry*(1-i*.115),0,0,TAU);
     ctx.strokeStyle=i?'#bcaaff21':'#bcabff66';ctx.lineWidth=i?.7:1.1;ctx.stroke()
   }
   for(let i=0;i<85;i++){
     const a=i*2.4+t*.065,r=1-(i%4)*.115;
     ctx.fillStyle=i%4?'#c7bfff70':'#d8faff';ctx.beginPath();ctx.arc(rx*r*Math.cos(a),ry*r*Math.sin(a),i%5?.9:1.75,0,TAU);ctx.fill()
   }
   if(warp){
     for(let i=0;i<6;i++){
       ctx.beginPath();ctx.arc(0,0,(age*1.5+i*.045)*Math.max(rx,ry),0,TAU);
       ctx.strokeStyle='hsla('+(i*24+170)+',90%,75%,'+warp*.7+')';ctx.stroke()
     }
   }
   ctx.restore();
   sun.style.scale=1+warp*.75;
   field.classList.toggle('flying',!!drag||Math.abs(target-theta)>.03);
   if(renderer){renderer.draw(t,width,height,theta,warp);return}
   if(drawnAngle===theta)return;
   drawnAngle=theta;
   worlds.forEach((b,i)=>{
     const angle=theta+Math.PI*(1.25+i*2/N),z=Math.sin(angle);
     const radius=Math.min(width*.089,height*.094,93)*(1+.13*z)*(i===4?.86:1);
     const x=cx+rx*Math.cos(angle), y=cy+ry*z;
     Object.assign(b.style,{width:2*radius+'px',height:2*radius+'px',left:x+'px',top:y+'px',zIndex:z>0?2:1});
   })
 }
 function animate(now){
   if(!sky.open||selection!==-1||document.hidden||(!reward.hidden&&reward.classList.contains('final')))return;
   if(paused||gentle||now-last>(window.eco71?68:40)){
     const dt=Math.min(85,now-last);last=now;
     theta+=(target-theta)*((paused||gentle)?1:1-Math.exp(-dt/190));
     if(Math.abs(target-theta)<.0008)theta=target;
     paint(now)
   }
   if(!(paused||gentle)||theta!==target)frame=requestAnimationFrame(animate)
 }
 function run(){cancelAnimationFrame(frame);frame=requestAnimationFrame(animate)}
 function turn(delta){if(flight)return;target+=delta*TAU/N;run()}
 $('#prev').onclick=()=>land((selection+N-1)%N);$('#resetCam').onclick=()=>{abortFlight();theta=target=0;layout();run()};$('#stopCam').onclick=()=>{motion.click();drawIcon('stopCam',paused?'Play motion':'Pause motion',paused?'M7 4v16l13-8z':'M8 5v14M16 5v14');run()};
 $('#spinL').onclick=()=>turn(-1);$('#spinR').onclick=()=>turn(1);
 field.onpointerdown=e=>{
   if(flight||e.button||e.target.closest('button'))return;
   drag={x:e.clientX,angle:theta};field.setPointerCapture(e.pointerId)
 };
 field.onpointermove=e=>{
   if(!drag)return;
   theta=target=drag.angle+(e.clientX-drag.x)/width*TAU;paint(performance.now())
 };
 field.onlostpointercapture=()=>{if(drag){drag=null;target=Math.round(theta*N/TAU)*TAU/N;run()}};
 function land(i){
   if(i<0||i>=cards.length)return;abortFlight();
   cancelAnimationFrame(frame);
   selection=i;visited.add(i);tally();
   try{sessionStorage.setItem('as-five',JSON.stringify([...visited]))}catch{}
   const card=cards[i],v=card.querySelector('video');
   $('#kind').textContent=data[i][1];
   $('#loc').textContent='0'+(i+1)+' / '+String(N).padStart(2,'0');
   $('#planetName').textContent=card.querySelector('h3').textContent;
   $('#landNote').textContent=card.querySelector('p').textContent;
   $('#sites').replaceChildren(...[...card.querySelectorAll('.out a')].map(a=>a.cloneNode(true)));
   landing.style.setProperty('--hue',data[i][2]);landing.style.setProperty('--fog',data[i][2]+'40');
   movie.poster=poster73(v);movie.src=v.src;movie.muted=true;
   landing.hidden=false;landing.scrollTop=0;
   if(!gentle&&!paused)landing.animate([{opacity:.25,transform:'scale(.94)'},{opacity:1,transform:'none'}],{duration:350,easing:'cubic-bezier(.22,.73,.21,1)'});
   if(!landing.querySelector('.read71')){
    const a=document.createElement('a');a.className='read71';$('#sites').before(a)
   }
   const a=landing.querySelector('.read71');a.href=card.querySelector('.stage').href;a.textContent='Read the '+card.querySelector('h3').textContent+' case study →';
   field.inert=$('.spaceBar').inert=$('#warp').inert=true;
   $('#planetName').focus({preventScroll:true});
   if(!paused&&!gentle)movie.play().catch(()=>{})
 }
 function map(focus=true){
   const old=selection;selection=-1;
   movie.pause();movie.removeAttribute('src');movie.load();
   landing.hidden=true;
   field.inert=$('.spaceBar').inert=$('#warp').inert=false;
   if(focus&&old>=0){worlds[old].focus({preventScroll:true});if(!paused&&!gentle)field.animate([{transform:'scale(2)',opacity:.3},{transform:'none',opacity:1}],{duration:430,easing:'ease-out'})}
   tally();layout();run()
 }
 function show(){
   if(sky.open)return;
   makeDust();buildWorlds();
   if($('#menu').open)$('#menu').close();
   $('#opening').click();
   document.querySelectorAll('video').forEach(v=>v.pause());
   sky.dispatchEvent(new Event('explore'));sky.showModal();map(false);
   const session=++version;
   if(!window.eco71)import('./space65.js').then(m=>{if(sky.open&&session===version){renderer=m.create(field,worlds);if(selection<0)layout()}}).catch(err=>{console.warn(err);field.classList.remove('rendered')});
   grid??=Float32Array.from({length:65536},()=>rand());worlds.forEach((b,i)=>{const el=b.querySelector('canvas');if(!el.dataset.ready){planet(el,i);el.dataset.ready='1'}});
   $('#how').textContent=innerWidth<700?'Swipe space · Tap a planet':'Drag to rotate · Press 1–6 or pick a planet';
 }
 function close(){
   if(ownsHash&&location.hash==='#orbit')history.back();
   else{
     if(location.hash==='#orbit')history.replaceState(null,'',location.pathname+location.search);
     sky.close()
   }
 }
 function launch(e){
   e?.preventDefault();
   if(sky.open||$('#player').open)return;
   origin=document.activeElement;
   history.pushState(null,'','#orbit');ownsHash=true;show()
 }
 sky.onclose=()=>{clean();
   ownsHash=false;selection=-1;cancelAnimationFrame(frame);movie.pause();movie.removeAttribute('src');movie.load();origin?.focus({preventScroll:true})
 };
 sky.oncancel=e=>{e.preventDefault();if(flight){abortFlight();run();return}if(!reward.hidden){finishBurst();return}selection>=0?map():close()};
 $('#returnSite').onclick=close;
 const finale4=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting&&!paused&&!gentle){
   const footer=$('#contact footer');footer.arrival4?.cancel();
   footer.arrival4=footer.animate([{opacity:.65,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:540,easing:'cubic-bezier(.22,.73,.21,1)'})
  }
 });finale4.observe($('#contact footer'));$('#backMap').onclick=()=>map();$('#nextWorld').onclick=()=>land((selection+1)%N);
 function drawIcon(id,label,path){
  const b=document.getElementById(id);b.title=label;b.setAttribute('aria-label',label);
  b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+path+'"/></svg>';
 }
 drawIcon('resetCam','Reset camera','M4 11a8 8 0 1 1 2 7M4 4v7h7');
 drawIcon('spinL','Rotate left','M20 12H4m7-7-7 7 7 7');drawIcon('spinR','Rotate right','M4 12h16m-7-7 7 7-7 7');
 function showState(){drawIcon('stopCam',paused?'Play motion':'Pause motion',paused?'M7 4v16l13-8z':'M8 5v14M16 5v14')}
 showState();motion.addEventListener('click',showState);
 const reward=document.createElement('div');reward.hidden=true;reward.className='reward71';
 reward.innerHTML='<button>Skip</button><strong>AS.</strong><div><h3>You’ve explored my universe.</h3><p>'+N+' projects. Six different problems. One curious developer.</p><a href="#contact">Contact Atharva</a><button>Replay supernova</button><button>Return to projects</button></div>';
 sky.append(reward);const [skip,replay,back]=reward.querySelectorAll('button');let timer;
 function finishBurst(){
  clearTimeout(timer);burst=-1;reward.hidden=true;sky.classList.remove('burst');field.inert=false;$('.spaceBar').inert=false;$('#warp').inert=false;
  if(sky.open&&selection<0){tally();$('#warp').focus({preventScroll:true});run()}
 }
 function celebrate(){
  if(visited.size<N)return;
  clearTimeout(timer);reward.hidden=false;field.inert=$('.spaceBar').inert=$('#warp').inert=true;
  skip.textContent='Skip';skip.focus();reward.classList.remove('final');reward.getBoundingClientRect();
  const settle=()=>{reward.classList.add('final');sky.classList.remove('burst');skip.textContent='Close';burst=-1};
  if(gentle||paused){settle();return}
  burst=performance.now();target+=TAU;run();sky.classList.add('burst');timer=setTimeout(settle,2400)
 }
 skip.onclick=()=>{if(reward.classList.contains('final'))finishBurst();else{clearTimeout(timer);burst=-1;reward.classList.add('final');sky.classList.remove('burst');skip.textContent='Close'}};
 function leave(id){finishBurst();ownsHash=false;sky.close();history.replaceState(null,'','#'+id);requestAnimationFrame(()=>document.getElementById(id).scrollIntoView())}
 back.onclick=()=>leave('work');reward.querySelector('a').onclick=e=>{e.preventDefault();leave('contact')};
 $('#warp').onclick=replay.onclick=celebrate;
 const finder=$('#finder'),query=$('#query'),matches=$('#matches');
 const links=[
   ['Developer X-Ray','Inspect layout','grid tokens viewport',()=>document.getElementById('xr71').click()],
   ['Project Orbit','Interactive map','launch space planets projects',()=>launch()],
   ['Résumé','PDF + web','download cv education resume',()=>location.assign('resume.html?v=17')],
   ...cards.map((el,i)=>[el.querySelector('h3').textContent,data[i][1],
     ['flutter omr attendance test paper generator school academy','security risk python random forest','ai debate microphone agents voices llm','python pandas streamlit finance revenue dashboard data','python machine learning data recommendation courses','cloud reliability simulation incident node pytorch budget capacity'][i],
     ()=>location.assign(el.querySelector(".stage").href)]),
   ['Recruiter mode','Profile','education print',()=>location.assign('recruiter.html')],
 ...Object.entries({ask:'Ask Atharva',intro:'Home',work:'Projects',exam:'Exam lab',courses:'Certifications',notes:'AI notebook',feedback:'Feedback',skills:'Skills',omr:'OMR'}).map(([id,n])=>[n,'Section',id,()=>jump(id)]),
 ...Array.from($('#contact .contacts').querySelectorAll('a')).map(a=>[a.textContent,'Connect','email',()=>location.assign(a.href)]),
 ...['dark','light'].map(n=>['Theme '+n,'Display','appearance',()=>setTheme(n==='dark')]),
 ...['on','off'].map(n=>['Motion '+n,'Display','animation',()=>{if(paused===(n==='on'))motion.click()}]),
 ['Help','Shortcuts','keyboard',()=>alert('Ctrl / Cmd + K · Search, O · Orbit, 1–6 · Planet, Escape · Close')],

   ['Beat the keeper','AI Playground','play game shootout football penalty',()=>jump('activity')],
   ['About Atharva','Story','founder pune story flutter',()=>jump('about')],
   ['Experience & training','Career','internships aws unified mentor skillected certifications',()=>jump('experience')],
   ['Contact','Get in touch','email linkedin github phone hire',()=>jump('contact')],
   ...options.map((b,i)=>[b.textContent,'Skills',examples[i].join(' ')+(i===3?' SentinelX':''),()=>{choose(i);jump('details')}])
 ];
 let index=0,results=[],lastQuery=null;
 function jump(id){document.querySelectorAll('main>*:not(.paint90)').forEach(el=>el.classList.add('paint90'));document.getElementById(id).scrollIntoView({block:id==='details'?'center':'start'})}
 function pick(i){
   if(!results[i])return;
   finder.close();results[i][3]()
 }
 function highlight(i){
   if(!results.length)return;
   index=(i+results.length)%results.length;
   Array.from(matches.children).forEach((b,k)=>b.classList.toggle('lit',index===k));
   if(index===0){if(finder.open)matches.scrollTop=0}else matches.children[index].scrollIntoView({block:'nearest'})
 }
 function render(){
   const key=query.value.toLowerCase().trim();
   if(key===lastQuery){highlight(0);return}
   lastQuery=key;
   const words=key.split(/ +/);
   const fuzzy=(str,w)=>{let i=0;for(const c of str.toLowerCase())if(c===w[i])i++;return i===w.length};
   results=links.filter(row=>words.every(w=>row.slice(0,3).join(' ').toLowerCase().includes(w)||fuzzy(row[0],w)));
   const fragment=document.createDocumentFragment();
   results.forEach(([title,category],i)=>{
     const b=document.createElement('button'),label=document.createElement('span'),tag=document.createElement('small');
     let j=0;for(const c of title){if(c.toLowerCase()===words[0][j]){const m=document.createElement('mark');m.textContent=c;label.append(m);j++}else label.append(c)}tag.textContent=category;b.append(label,tag);
     b.onclick=()=>pick(i);fragment.append(b)
   });
   matches.replaceChildren(fragment);
   if(!results.length)matches.textContent='No match. Try “AI”, “OMR” or “security”.';
   highlight(0)
 }
 function search(){
   if(document.querySelector('dialog[open]'))return;
   $('#opening').click();query.value='';render();finder.showModal();matches.scrollTop=0;query.focus({preventScroll:true})
 }
 $('#searchKey').onclick=()=>{$('#menu').close();search()};
 $('#hideFinder').onclick=()=>finder.close();
 query.oninput=render;
 query.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();finder.close();return}
   if(['ArrowDown','ArrowUp','Enter'].includes(e.key)){
     e.preventDefault();
     if(e.key==='Enter')pick(index);else highlight(index+(e.key==='ArrowDown'?1:-1))
   }
 };
 document.addEventListener('keydown',e=>{
   if(!e.target.closest('textarea,input:not(#query),select')&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
     e.preventDefault();if(finder.open)finder.close();else search()
   }
 });
 document.querySelectorAll('a[href="#orbit"]').forEach(a=>a.addEventListener('click',launch));
 addEventListener('keydown',e=>{
   if(finder.open||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('textarea,input,select,video,[contenteditable]'))return;
   if(!sky.open){if(document.querySelector('dialog[open]'))return;if(e.key.toLowerCase()==='o'&&!e.repeat)launch(e);return}
   if(flight||!reward.hidden)return;
   if(/^[1-9]$/.test(e.key)&&Number(e.key)<=N)travel(Number(e.key)-1);
   if(['ArrowLeft','ArrowRight'].includes(e.key)){
     e.preventDefault();const d=e.key==='ArrowLeft'?-1:1;
     selection<0?turn(d):land((selection+d+N)%N)
   }
 });
 addEventListener('hashchange',()=>{if(location.hash==='#orbit')show();else if(sky.open)sky.close()});
 addEventListener('resize',()=>{if(sky.open)layout()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&sky.open&&selection<0)run()});
 if(location.hash==='#orbit')show()
})();
;
(()=>{const c=clamp;
for(let q=0;q<8;q++)$('#sheet').insertAdjacentHTML('beforeend','<div class="q"><b>'+(q+1)+'</b><i></i><i></i><i></i><i></i></div>');
const rows=[...document.querySelectorAll('.q')],ans=[1,3,0,2,2,1,3,0];
const steps = [
 'A teacher picks the questions. Esccholar generates the test paper and its answer sheet.',
 'Students fill one bubble for each answer.',
 'The OMR scanner reads each row and checks the marks against the answer key.',
 'Teachers can review the results and share them with parents.'
];
let last = -1, previousScan;
function scanPaper(){
 if(!scrollY&&last<0&&!paused&&!location.hash)return;
 const panel = $('#omr').getBoundingClientRect();
 const p = (still.matches||paused) ? 1 : c(-panel.top / Math.max(1,panel.height-$('#omr .stick').offsetHeight));
 const stage = p < .14 ? 0 : p < .57 ? 1 : p < .88 ? 2 : 3;
 const scan=c((p-.57)/.31);
 const sheet=$('#sheet');
 const fixed=still.matches||paused;
 const state=p+'-'+fixed+'-'+sheet.offsetHeight;
 if(previousScan===state)return;
 previousScan=state;
 const scanY=scan*sheet.offsetHeight;
 const centres=rows.map(row=>row.offsetTop+row.offsetHeight/2);
 return ()=>{
 if(stage !== last) {
  $('#step').textContent=steps[stage];
  if(!(still.matches||paused)) $('#step').animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:320});
  last=stage;
 }
 rows.forEach((row,i)=>{
  row.querySelectorAll('i')[ans[i]].classList.toggle('on',p>.14+i*.052);
  row.classList.toggle('read', scanY >= centres[i]);
 });
 $('#scan').style.top=scan*100+'%';
 $('#scan').style.opacity=scan>0&&scan<1?1:0;
 const total=stage===3?'8 answers read':'OMR';
 if($('#total').textContent!==total)$('#total').textContent=total;
 $('#sheet').style.transform=(still.matches||paused)?'none':'rotate('+(5-5*c(p*2))+'deg)';
}

}
proximity79($('#omr'),scanPaper);
})();