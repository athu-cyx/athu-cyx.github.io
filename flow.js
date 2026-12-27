(()=>{
 const about=$('#about'), title=$('.bioTitle');
 const art=document.createElementNS('http://www.w3.org/2000/svg','svg');
 art.setAttribute('viewBox','-160 -125 320 250');
 art.setAttribute('aria-hidden','true');
 art.classList.add('bioArt');
 art.innerHTML='<g>'+Array.from({length:29},(_,i)=>'<ellipse rx="136" ry="'+(46+i*.9)+'" transform="rotate('+(i-14)*2.8+')" opacity="'+(.25+i*.018)+'"/>').join('')+'<circle cx="136" r="6"/></g><text y="20">AS.</text>';
 title.append(art);
 const ring=art.querySelector('g');
 const list=[...document.querySelectorAll('.bioTitle h2,.bioMeta,.bioBody>*,#work .tools,.gallery article,.challenge,.arena,#skills h2,#choices button,#details,#experience h2,#experience details,.training h3,.training li,#notes>div,#feedback>div,#comment,.contacts a,footer')];
 const offsets=new Map();
 const read=$('header');
 function draw(){
   const h=innerHeight, box=about.getBoundingClientRect(),end=document.documentElement.scrollHeight-h;
   const progress=clamp((h*.75-box.top)/(box.height+h*.2));
   const atBottom=scrollY>=end-5;
   const bounds=list.map(el=>el.getBoundingClientRect());
   read.style.setProperty('--read',paused?0:clamp(scrollY/Math.max(1,end)));
   ring.setAttribute('transform','rotate('+(paused||gentle?-22:progress*285-60)+') scale(1 '+(paused||gentle?.85:.65+.35*Math.sin(progress*Math.PI))+')');
   list.forEach((el,i)=>{
     const rect=bounds[i],prev=offsets.get(el)||0;
     const top=rect.top-prev;
     const t=paused||atBottom||el.matches(':focus-within')?1:clamp((h-top)/(h*.31));
     const d=(1-t)**2, y=gentle?0:d*Math.min(85,h*.1);
     if(offsets.get(el)===y)return;
     offsets.set(el,y);
     el.style.translate=d&&!gentle?((i%2?1:-1)*d*2.3)+'vw '+y+'px':'none';
     el.style.opacity=String(1-.76*d);
     if(el.matches('h3'))el.style.setProperty('--draw',t);
     if(!gentle&&el.matches('article,.arena,#deck,.bioTitle h2')){
       el.style.scale=1-d*.105;
       el.style.rotate=(i%2?1:-1)*d*4+'deg';
     }
   });
 }
 let next=0;
 function schedule(){if(!next)next=requestAnimationFrame(()=>{next=0;draw()})}
 for(const e of ['scroll','resize','pageshow','load','focusin'])addEventListener(e,schedule,{passive:true});
 motion.addEventListener('click',schedule);
 if(window.ResizeObserver)new ResizeObserver(schedule).observe(document.body);
 draw();
})();
