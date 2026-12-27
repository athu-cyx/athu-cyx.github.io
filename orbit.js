(()=>{
 const sky=$('#orbit'), field=$('#spaceField'), canvas=$('#stars'), ctx=canvas.getContext('2d');
 const landing=$('#landing'), movie=$('#showreel'),sun=$('#sun');
 const cards=[...document.querySelectorAll('.gallery article')];
 const data=[
  ['E-Sccholar','Education','#95caff',[64,118,249],[177,252,255]],
  ['COUNCIL','Voice AI','#ffb0dc',[201,55,173],[255,204,172]],
  ['Nassau','Analytics','#77ffda',[20,161,163],[136,255,191]],
  ['EduPro','Machine learning','#ffc58d',[222,101,49],[255,232,177]]
 ];
 const TAU=Math.PI*2;
 let drawnAngle;
 let width,height,cx,cy,rx,ry,theta=0,target=0,frame,last=0,drag,selection=-1,burst=-1,origin,ownsHash=false;
 const visited=new Set();
 try{for(const i of JSON.parse(sessionStorage.getItem('as-worlds')||'[]'))if(data[i])visited.add(+i)}catch{}
 function random(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
 const rand=random(410);
 const dust=Array.from({length:850},()=>[rand(),rand(),rand(),rand()*TAU]);
 // Sample fractal noise on the surface of a sphere. Light and rim use the surface normal.
 const grid=Float32Array.from({length:65536},()=>rand());
 function noise(x,y){
   const i=Math.floor(x),j=Math.floor(y),k=i+256*j;
   let a=x-i,b=y-j;a*=a*(3-2*a);b*=b*(3-2*b);
   return (1-b)*((1-a)*grid[k&65535]+a*grid[k+1&65535])+b*((1-a)*grid[k+256&65535]+a*grid[k+257&65535])
 }
 function planet(el,id){
   const n=288,r=n/2;el.width=el.height=n;
   const pen=el.getContext('2d'),img=pen.createImageData(n,n),p=img.data;
   const [,,,low,high]=data[id];
   for(let row=0;row<n;row++)for(let col=0;col<n;col++){
     const x=(col-r+.5)/r,y=(row-r+.5)/r,z2=1-x*x-y*y;
     if(z2<0)continue;
     const z=Math.sqrt(z2),v=y*.88+x*.28+z*.26,u=x+z*.38+id*13;
     let f=0,s=3,amp=.52;
     for(let i=0;i<6;i++){f+=amp*noise(u*s,v*s);s*=2.12;amp*=.5}
     let mix=id===3?.49+.27*Math.sin(52*v+5*f)+.21*Math.sin(125*v+3*f):id===0?clamp((f-.43)*5)+.07*Math.sin(32*v):.5+.34*Math.sin(15*f+v*10)+.16*Math.sin(38*f+v*27);
     const light=Math.max(0,-.68*x-.58*y+.43*z),edge=Math.pow(1-z,3),spec=Math.pow(Math.max(0,-.38*x-.37*y+.847*z),18);
     const k=(row*n+col)*4;
     for(let c=0;c<3;c++)p[k+c]=8+c*6+(low[c]*(1-mix)+high[c]*mix)*(.095+.99*light)+high[c]*edge*.85+spec*46;
     p[k+3]=255;
   }
   pen.putImageData(img,0,0)
 }
 const worlds=data.map(([name,kind,hue],i)=>{
   const b=document.createElement('button');
   b.className='world'+(i===3?' rings':'');
   b.style.setProperty('--hue',hue);b.style.setProperty('--fog',hue+'35');
   b.setAttribute('aria-label','Open '+name);
   b.innerHTML='<canvas aria-hidden="true"></canvas><span class="label"><small>0'+(i+1)+' / '+kind+'</small>'+name+'</span>';
   b.onclick=()=>land(i);field.append(b);return b
 });
 function tally(){
   worlds.forEach((b,i)=>b.classList.toggle('seen',visited.has(i)));
   $('#found').textContent=visited.size+' / 4 explored';
   $('#warp').hidden=visited.size<4;
 }
 function layout(){
   drawnAngle=undefined;
   width=field.clientWidth;height=field.clientHeight;
   const scale=Math.min(window.devicePixelRatio||1,1.7);
   canvas.width=width*scale;canvas.height=height*scale;
   ctx.setTransform(scale,0,0,scale,0,0);
   cx=width*.5;cy=height*.49;
   rx=width*(width<650?.32:.355);ry=Math.min(height*.32,(height-210)*.5);
   if(height<550)ry=height*.275;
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
     const stretch=1+warp*m*3;
     ctx.fillStyle='rgba(213,220,255,'+(.15+m*.48+.12*Math.sin(t+phase))+')';
     if(warp>0&&!reduced){
       ctx.strokeStyle=ctx.fillStyle;ctx.beginPath();ctx.moveTo(dx*stretch,dy*stretch);ctx.lineTo(dx*(stretch+warp*.36),dy*(stretch+warp*.36));ctx.stroke()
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
   if(drawnAngle===theta)return;
   drawnAngle=theta;
   worlds.forEach((b,i)=>{
     const angle=theta+Math.PI*(1.25+i*.5),z=Math.sin(angle);
     const radius=Math.min(width*.089,height*.094,93)*(1+.13*z)*(i===3?.86:1);
     const x=cx+rx*Math.cos(angle), y=cy+ry*z;
     Object.assign(b.style,{width:2*radius+'px',height:2*radius+'px',left:x+'px',top:y+'px',zIndex:z>0?2:1});
   })
 }
 function animate(now){
   if(!sky.open||selection!==-1||document.hidden)return;
   if(now-last>32){
     last=now;
     theta+=(target-theta)*((paused||gentle)?1:.18);
     if(Math.abs(target-theta)<.0008)theta=target;
     paint(now)
   }
   if(!(paused||gentle)||theta!==target)frame=requestAnimationFrame(animate)
 }
 function run(){cancelAnimationFrame(frame);frame=requestAnimationFrame(animate)}
 function turn(delta){target+=delta*Math.PI/2;run()}
 $('#spinL').onclick=()=>turn(-1);$('#spinR').onclick=()=>turn(1);
 field.onpointerdown=e=>{
   if(e.button||e.target.closest('button'))return;
   drag={x:e.clientX,angle:theta};field.setPointerCapture(e.pointerId)
 };
 field.onpointermove=e=>{
   if(!drag)return;
   theta=target=drag.angle+(e.clientX-drag.x)/width*TAU;paint(performance.now())
 };
 field.onlostpointercapture=()=>{if(drag){drag=null;target=Math.round(theta*2/Math.PI)*Math.PI/2;run()}};
 function land(i){
   if(i<0||i>=cards.length)return;
   cancelAnimationFrame(frame);
   selection=i;visited.add(i);tally();
   try{sessionStorage.setItem('as-worlds',JSON.stringify([...visited]))}catch{}
   const card=cards[i],v=card.querySelector('video');
   $('#kind').textContent=data[i][1];
   $('#loc').textContent='0'+(i+1)+' / 04';
   $('#planetName').textContent=card.querySelector('h3').textContent;
   $('#landNote').textContent=card.querySelector('p').textContent;
   $('#sites').replaceChildren(...[...card.querySelectorAll('.out a')].map(a=>a.cloneNode(true)));
   landing.style.setProperty('--hue',data[i][2]);landing.style.setProperty('--fog',data[i][2]+'40');
   movie.poster=v.poster;movie.src=v.src;movie.muted=true;
   landing.hidden=false;landing.scrollTop=0;
   field.inert=$('.spaceBar').inert=$('#warp').inert=true;
   $('#planetName').focus({preventScroll:true});
   if(!paused&&!gentle)movie.play().catch(()=>{})
 }
 function map(focus=true){
   const old=selection;selection=-1;
   movie.pause();movie.removeAttribute('src');movie.load();
   landing.hidden=true;
   field.inert=$('.spaceBar').inert=$('#warp').inert=false;
   if(focus&&old>=0)worlds[old].focus({preventScroll:true});
   tally();layout();run()
 }
 function show(){
   if(sky.open)return;
   if($('#menu').open)$('#menu').close();
   $('#opening').hidden=true;
   document.querySelectorAll('video').forEach(v=>v.pause());
   sky.dispatchEvent(new Event('explore'));sky.showModal();map(false);
   worlds.forEach((b,i)=>{const el=b.querySelector('canvas');if(!el.dataset.ready){planet(el,i);el.dataset.ready='1'}});
   $('#how').textContent=innerWidth<700?'Swipe space · Tap a planet':'Drag to rotate · Press 1–4 or pick a planet';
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
 sky.onclose=()=>{
   ownsHash=false;selection=-1;cancelAnimationFrame(frame);movie.pause();movie.removeAttribute('src');movie.load();origin?.focus({preventScroll:true})
 };
 sky.oncancel=e=>{e.preventDefault();selection>=0?map():close()};
 $('#returnSite').onclick=close;$('#backMap').onclick=()=>map();$('#nextWorld').onclick=()=>land((selection+1)%4);
 $('#warp').onclick=()=>{
   burst=performance.now();$('#found').textContent='✧ Orbit complete!';
   if(!paused&&!gentle){target+=TAU;run()}
   else sun.style.filter='hue-rotate(115deg)';
 };
 const finder=$('#finder'),query=$('#query'),matches=$('#matches');
 const links=[
   ['Project Orbit','Interactive map','space planets projects',()=>launch()],
   ['Résumé','PDF + web','download cv education resume',()=>location.assign('resume.html?v=17')],
   ...cards.map((el,i)=>[el.querySelector('h3').textContent,data[i][1],
     ['flutter omr attendance test paper generator school academy','ai debate microphone agents voices llm','python pandas streamlit finance revenue dashboard data','python machine learning data recommendation courses'][i],
     ()=>{launch();land(i)}]),
   ['Beat the keeper','AI Playground','game shootout football penalty',()=>jump('activity')],
   ['About Atharva','Story','founder pune story flutter',()=>jump('about')],
   ['Experience & training','Career','internships aws unified mentor skillected certifications',()=>jump('experience')],
   ['Contact','Get in touch','email linkedin github phone hire',()=>jump('contact')],
   ...options.map((b,i)=>[b.textContent,'Skills',examples[i].join(' ')+(i===3?' SentinelX':''),()=>{choose(i);jump('details')}])
 ];
 let index=0,results=[];
 function jump(id){document.getElementById(id).scrollIntoView({block:id==='details'?'center':'start'})}
 function pick(i){
   if(!results[i])return;
   finder.close();results[i][3]()
 }
 function highlight(i){
   if(!results.length)return;
   index=(i+results.length)%results.length;
   Array.from(matches.children).forEach((b,k)=>b.classList.toggle('lit',index===k));
   matches.children[index].scrollIntoView({block:'nearest'})
 }
 function render(){
   const words=query.value.toLowerCase().trim().split(/ +/);
   results=links.filter(row=>words.every(w=>row.slice(0,3).join(' ').toLowerCase().includes(w)));
   matches.replaceChildren();
   results.forEach(([title,category],i)=>{
     const b=document.createElement('button'),label=document.createElement('span'),tag=document.createElement('small');
     label.textContent=title;tag.textContent=category;b.append(label,tag);
     b.onclick=()=>pick(i);matches.append(b)
   });
   if(!results.length)matches.textContent='No match. Try “AI”, “OMR” or “security”.';
   highlight(0)
 }
 function search(){
   if(document.querySelector('dialog[open]'))return;
   $('#opening').hidden=true;query.value='';finder.showModal();render();query.focus()
 }
 $('#searchKey').onclick=search;
 $('#hideFinder').onclick=()=>finder.close();
 query.oninput=render;
 query.onkeydown=e=>{
   if(['ArrowDown','ArrowUp','Enter'].includes(e.key)){
     e.preventDefault();
     if(e.key==='Enter')pick(index);else highlight(index+(e.key==='ArrowDown'?1:-1))
   }
 };
 document.addEventListener('keydown',e=>{
   if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
     e.preventDefault();if(finder.open)finder.close();else search()
   }
 });
 document.querySelectorAll('a[href="#orbit"]').forEach(a=>a.addEventListener('click',launch));
 addEventListener('keydown',e=>{
   if(finder.open||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('textarea,input,video,[contenteditable]'))return;
   if(!sky.open){if(e.key.toLowerCase()==='o'&&!e.repeat)launch(e);return}
   if(/^[1-4]$/.test(e.key))land(Number(e.key)-1);
   if(['ArrowLeft','ArrowRight'].includes(e.key)){
     e.preventDefault();const d=e.key==='ArrowLeft'?-1:1;
     selection<0?turn(d):land((selection+d+4)%4)
   }
 });
 addEventListener('hashchange',()=>{if(location.hash==='#orbit')show();else if(sky.open)sky.close()});
 addEventListener('resize',()=>{if(sky.open)layout()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&sky.open&&selection<0)run()});
 if(location.hash==='#orbit')show()
})();
