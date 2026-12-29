(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],quiet=()=>document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches;
const menu=q('#menu'),nav=menu.querySelector('nav'),roles=[['Portfolio','intro about work experience contact'],['Interactive','orbit exam activity ask notes omr'],['Professional','skills courses recruiter resume feedback']];
const anchors=[...nav.children],cv=menu.querySelector('a[href^="resume"]').cloneNode(true);
anchors.push(cv);
const peek=document.createElement('div');peek.className='peek71';peek.setAttribute('aria-hidden','true');nav.after(peek);
roles.forEach(([title,keys],j)=>{
 const group=document.createElement('div');group.style.setProperty('--delay',j*50+'ms');
 group.innerHTML='<small>'+title.toUpperCase()+'</small>';
 for(const key of keys.split(' ')){
  const a=anchors.find(n=>n.hash==='#'+key||n.getAttribute('href').startsWith(key+'.'));
  if(!a)continue;
  const preview=()=>{peek.textContent=a.textContent;menu.style.setProperty('--hotspot',20+j*30+'%');if(!quiet())peek.animate([{opacity:0,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:270})};
  a.onfocus=preview;a.onpointerenter=preview;group.append(a);
 }
 nav.append(group)
});
menu.insertAdjacentHTML('afterbegin','<time></time>');
q('#opener').addEventListener('click',()=>{menu.querySelector('time').textContent=q('#clock').textContent;peek.textContent=nav.querySelector('[aria-current]')?.textContent||'Atharva Sawarkar';menu.scrollTop=0});
const portrait=q('.portrait'),hero=q('#hero'),id=q('.identity');
function place(){
 if(!matchMedia('(max-width:760px) and (orientation:portrait)').matches||quiet()){window.heroStart71=73;return}
 const y=id.offsetTop+id.offsetHeight+39+portrait.offsetHeight/2;
 window.heroStart71=Math.min(98-portrait.offsetHeight/hero.offsetHeight*50,100*y/hero.offsetHeight);arrange()
}
new ResizeObserver(place).observe(id);addEventListener('resize',place);
function depth(el,limit,portraitMode){
 let box,raf=0,x,y;
 el.addEventListener('pointerenter',()=>box=el.getBoundingClientRect());
 el.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||quiet())return;
 box??=el.getBoundingClientRect();x=Math.max(-1,Math.min(1,(e.clientX-box.left)*2/box.width-1));y=Math.max(-1,Math.min(1,(e.clientY-box.top)*2/box.height-1));
 if(!raf)raf=requestAnimationFrame(()=>{raf=0;const s=el.style;
 if(portraitMode){s.setProperty('--rim4',(50+x*43)+'% '+(50+y*43)+'%');s.rotate='y '+x*limit+'deg';s.translate=x*3+'px '+y*3+'px';s.setProperty('--glint',x*9+'px '+y*9+'px 28px #966aff4a')}
 else{s.setProperty('--rx',x*limit+'deg');s.setProperty('--ry',-y*limit+'deg');s.setProperty('--light',(x+1)*50+'% '+(y+1)*50+'%')}
 })
 });
 el.addEventListener('pointerleave',()=>{cancelAnimationFrame(raf);raf=0;for(const p of ['--rim4','--light','--glint','--rx','--ry','rotate','translate','scale'])el.style.removeProperty(p)})
}
depth(portrait,1.8,true);
all('.gallery article').forEach((card,i)=>{card.style.setProperty('--tint',['#438bff','#e58c56','#d953ee','#32d2ac','#a286ff'][i]||'#9990ff');depth(card.querySelector('.stage'),2.6,false)});
const contact=q('#contact');
const trace='<svg class="trace71" aria-hidden="true" viewBox="0 0 900 75" preserveAspectRatio="none"><path d="M0 36 Q230 -22 450 36T900 36" pathLength="1"/></svg>';
q('#about').insertAdjacentHTML('afterbegin',trace);
contact.querySelector('h2').insertAdjacentHTML('afterend',trace);
let dust=document.createElement('div');dust.className='dust71';dust.ariaHidden='true';contact.prepend(dust);
['01110011110','10001010000','11111001110','10001000001','10001011110'].forEach((r,j)=>[...r].forEach((v,i)=>{if(v==='1')dust.insertAdjacentHTML('beforeend','<b style="left:'+i*9+'%;top:'+j*20+'%;--drift:'+Math.sin(i*3+j)*220+'px;--rise:'+Math.cos(j+i)*185+'px"></b>')}));
const watch=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('seen71',e.isIntersecting)));
[contact,q('#about')].forEach(e=>watch.observe(e));
})();
(()=>{
const q=s=>document.querySelector(s),xr=document.createElement('button');
xr.id='xr71';xr.textContent='Developer X-Ray';q('#menu .preferences').append(xr);
document.body.insertAdjacentHTML('beforeend','<aside id="xray71"><span></span><button>Exit X-Ray</button></aside>');
let target;
function inspect(el){
 if(!document.body.classList.contains('inspect71')||el.closest('#xray71'))return;
 target?.classList.remove('probe71');target=el;el.classList.add('probe71');
 const css=getComputedStyle(el);
 q('#xray71 span').textContent=[innerWidth+' × '+innerHeight,el.closest('[id]')?.id,el.tagName,css.fontSize,css.fontFamily.split(',')[0],css.display,'Padding '+css.padding,'Gap '+css.gap,el.tagName==='CANVAS'?'Canvas':el.ownerSVGElement?'SVG':'DOM',css.color,'Accent '+css.getPropertyValue('--a'),el.getAnimations().length+' animations'].join(' · ');
}
xr.onclick=()=>{q('#menu').close();document.body.classList.add('inspect71');inspect(q('main'));q('#xray71 button').focus({preventScroll:true})};
q('#xray71 button').onclick=()=>{document.body.classList.remove('inspect71');target?.classList.remove('probe71');q('#opener').focus({preventScroll:true})};
addEventListener('pointerover',e=>inspect(e.target));addEventListener('focusin',e=>inspect(e.target));
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('inspect71')&&!q('dialog[open]'))q('#xray71 button').click()});
const entry=q('#exam');entry.insertAdjacentHTML('beforebegin','<div class="skip71"><a href="#work">Skip experiments ↓</a></div>');
q('#activity').insertAdjacentHTML('afterbegin','<div class="skip71"><a href="#skills">Skip to skills ↓</a></div>');
})();
(()=>{
 const watcher=new IntersectionObserver(entries=>entries.forEach(e=>e.target.toggleAttribute('data-sleep71',!e.isIntersecting)),{rootMargin:'80px'});
 document.querySelectorAll('#hero,.ticker,#notes,#activity,#contact,#about,#exam').forEach(el=>watcher.observe(el));
 const calm=()=>document.body.classList.toggle('rest71',document.hidden||!!document.querySelector('dialog[open]'));
 document.addEventListener('visibilitychange',calm);
 const modals=new MutationObserver(calm);document.querySelectorAll('dialog').forEach(el=>modals.observe(el,{attributeFilter:['open']}));
 document.querySelector('#player').insertAdjacentHTML('beforeend','<button id="themeMovie71" aria-label="Switch theme during playback">Theme</button>');
 document.querySelector('#themeMovie71').onclick=()=>document.querySelector('#theme').click();
})();
