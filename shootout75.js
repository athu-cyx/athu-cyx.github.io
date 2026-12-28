function startShootout75(){
 const field = document.querySelector('#field');
 const ctx = field.getContext('2d');
 const arena = field.closest('.arena');
 const shots = [...arena.querySelectorAll('#goal button')];
 const status = arena.querySelector('#call');
 const scout = arena.querySelector('#scout');
 const score = arena.querySelector('#score');
 const turn = arena.querySelector('#turn');
 const dots = arena.querySelector('#dots');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const lanes = [234,540,846];
 const history = [];
 const replay=document.createElement('button');replay.textContent='Replay kick';replay.disabled=true;
 arena.querySelector('#again').after(replay);let savedShot;
 replay.onclick=()=>{if(!savedShot||shot)return;shot={...savedShot,start:performance.now(),replay:true};updateBoard();schedule()};
 let goals = 0, next, shot = null, arrival = 1, frameId = 0;
 const clamp = n => Math.min(1,Math.max(0,n));
 const random = list => list[Math.floor(Math.random()*list.length)];

 const mode=document.querySelector('#mode'),odds=document.querySelector('#odds');
 let adaptive,baseline,hits=0,lucky=0;
 mode.onchange=restart;
 function predict(){
  let counts=[0,0,0],depth=Math.min(history.length,3);
  for(;depth>=0;depth--){
   const pattern=history.slice(history.length-depth);
   for(let i=depth;i<history.length;i++)if(pattern.every((v,j)=>history[i-depth+j]===v))counts[history[i]]++;
   if(counts.some(Boolean))break;
  }
  const lanes=['Left','Centre','Right'],n=counts.reduce((a,b)=>a+b,0);
  adaptive=random([0,1,2].filter(i=>counts[i]===Math.max(...counts)));baseline=random([0,1,2]);
  odds.innerHTML='<b>Keeper intelligence</b><p>'+ (history.map(i=>lanes[i]).join(' · ')||'No shots yet.')+'</p>'+
   (history.length===7?(hits>lucky?'Your pattern helped the keeper.':'No adaptive advantage this time.'):'Most frequent next lane after '+(depth>0?'a repeated sequence of '+depth:'all shots')+'. Ties are random. Forecast adds one count per lane.')+
   lanes.map((l,i)=>'<div>'+l+' · '+history.filter(x=>x===i).length+' shots <meter aria-label="'+l+'" value="'+(counts[i]+1)+'" max="'+(n+3)+'"></meter> '+Math.round(100*(counts[i]+1)/(n+3))+'%</div>').join('')+
   '<p>Saves · Adaptive '+hits+' / Random '+lucky+'</p>';
  return mode.selectedIndex?baseline:adaptive;
 }
 function circle(x,y,r,color){
  ctx.fillStyle=color;
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
 }
 function line(x,y,a,b,width,color){
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke();
 }
 function gradient(y,end,a,b){
  const g=ctx.createLinearGradient(0,y,0,end);
  g.addColorStop(0,a);g.addColorStop(1,b);return g;
 }
 function stadium(){
  ctx.fillStyle=gradient(0,320,'#091335','#274fff');
  ctx.fillRect(0,0,1080,630);
  for(const x of [95,985]){
   const glow=ctx.createRadialGradient(x,65,8,x,65,220);
   glow.addColorStop(0,'#d5fdffce');glow.addColorStop(1,'#588cff00');
   circle(x,65,220,glow);
   for(let i=0;i<12;i++)circle(x-43+i%6*17,48+Math.floor(i/6)*16,6,'white');
  }
  ctx.fillStyle='#102567';
  ctx.fillRect(0,115,1080,263);
  for(let i=0;i<1100;i++){
   const x=(i*659)%1080,y=127+(i*131%219);
   circle(x,y,2+i%3,['#556ad4','#274398','#97c5ff','#1c328e','#7590ed'][i%5]);
  }
  ctx.fillStyle=gradient(360,630,'#138760','#005647');
  ctx.fillRect(0,360,1080,270);
  for(let i=0;i<6;i++){
   ctx.fillStyle='#9affbe14';ctx.beginPath();
   ctx.moveTo(i*180,360);ctx.lineTo(i*180+90,360);
   ctx.lineTo(i*270-135,630);ctx.lineTo(i*270-270,630);ctx.fill();
  }
  line(0,404,1080,404,5,'#f2fffdab');
  line(96,404,0,526,4,'#eefffe9e');line(984,404,1080,526,4,'#eefffe9e');
  ctx.fillStyle='#061b44b5';ctx.fillRect(108,145,864,258);
  for(let x=112;x<=968;x+=24)line(x,146,x,401,1.6,'#b3ecff52');
  for(let y=146;y<404;y+=22)line(108,y,972,y,1.6,'#b3ecff52');
  line(108,404,108,145,14,'white');line(108,145,972,145,14,'white');line(972,145,972,404,14,'white');
  ctx.fillStyle='#b3ff75';ctx.textAlign='center';ctx.font='bold 26px monospace';
  ctx.fillText('A S    /    P E N A L T Y   C L U B',540,80);
 }
 stadium();
 const background=document.createElement('canvas');
 background.width=1080;background.height=630;
 background.getContext('2d').drawImage(field,0,0);
 function keeper(x,y,lean,reach){
  ctx.save();ctx.translate(x,y);ctx.rotate(lean);
  for(const side of [-1,1]){
   line(side*14,24,side*36,61,24,'#0c1438');
   line(side*36,61,side*48,99,17,'#80c0ff');
   line(side*44,99,side*61,99,16,'#071636');
   const hand=side*(76+reach*19);
   line(side*25,-27,side*54,-16-reach*28,20,'#b7ff75');
   line(side*54,-16-reach*28,hand,-44-reach*34,16,'#7ad844');
   circle(hand,-44-reach*34,14,'white');
  }
  ctx.fillStyle='#b7ff75';ctx.beginPath();ctx.roundRect(-35,-45,70,80,14);ctx.fill();
  ctx.fillStyle='#102143';ctx.font='900 42px Arial';ctx.fillText('1',0,13);
  circle(0,-65,25,'#bc7240');line(-16,-80,17,-80,18,'#11152b');
  circle(-9,-65,3,'#162047');circle(9,-65,3,'#162047');
  ctx.restore();
 }
 function football(x,y,r,angle){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(r,r);
  circle(0,0,1,gradient(-1,1,'#ffffff','#b4c8f5'));
  for(let i=0;i<5;i++){
   ctx.rotate(2*Math.PI/5);
   line(0,-.3,0,-.78,.032,'#344063');
   circle(0,-.91,.19,'#111c47');
  }
  ctx.beginPath();
  for(let i=0;i<5;i++)ctx.lineTo(.38*Math.sin(i*2*Math.PI/5),-.38*Math.cos(i*2*Math.PI/5));
  ctx.closePath();ctx.fillStyle='#111c47';ctx.fill();
  ctx.restore();
 }
 function updateBoard(){
  replay.disabled=!!shot||!savedShot;score.textContent=goals+(goals===1?' goal':' goals');
  turn.textContent=history.length===7?'Full time':'Kick '+(history.length+1)+' / 7';
  shots.forEach(b=>b.disabled=!!shot||history.length===7);
  arena.classList.toggle('shooting',!!shot);
  arena.classList.toggle('complete',history.length===7);
  scout.disabled=scout.dataset.used==='yes'||!!shot||history.length===7;
 }
 function render(now){
  frameId=0;
  const t=shot?(reduced.matches||document.body.classList.contains("still"))?1:clamp((now-shot.start)/670):0;
  const progress=clamp((t-.1)/.9),dive=progress*progress*(3-2*progress);
  const bend=shot?Math.sin(Math.min(1,t*4)*Math.PI)*12:0;
  const direction=shot?shot.keeper-1:0;
  ctx.drawImage(background,0,0);
  keeper(540+direction*272*dive,294+bend-76*Math.sin(dive*Math.PI)+29*dive,direction*1.18*dive,dive);
  const end=shot?lanes[shot.target]:540;
  const x=540+(end-540)*t*(.74+.26*t)+Math.sin(t*Math.PI)*Math.sign(end-540)*44;
  const y=548+62*(1-arrival)-t*278-110*Math.sin(Math.PI*t);
  const r=45/(1+t*1.25);
  if(shot&&t===1&&shot.target!==shot.keeper){
   const force=clamp(1-(now-shot.start-670)/420);
   for(let j=-3;j<=3;j++){
    ctx.beginPath();ctx.moveTo(x+j*23,146);ctx.quadraticCurveTo(x+j*25+force*28,215-force*40,x+j*23,402);
    ctx.strokeStyle='#bceaff99';ctx.lineWidth=2;ctx.stroke()
   }
  }
  ctx.save();ctx.translate(x,593-184*t);ctx.scale(1,.2);circle(0,0,r*1.35,'#00193373');ctx.restore();
  football(x,y,r,t*11+arrival*5);
  if(!shot)return;
  if(t===1 && !shot.resolved){
   shot.resolved=true;
   if(!shot.replay){
   savedShot={target:shot.target,keeper:shot.keeper};
   if(!reduced.matches&&!document.body.classList.contains('still'))score.animate([{scale:1.14},{scale:1}],{duration:400});
   const hit=shot.target!==shot.keeper;
   dots.children[history.length].className=hit?'hit':'miss';
   hits+=+(adaptive===shot.target);lucky+=+(baseline===shot.target);history.push(shot.target);
   goals+=Number(hit);
   status.textContent=history.length===7?(goals>=5?'You win! ':'Keeper wins. ')+goals+' goals from 7 shots.':(hit?'Goal! ':'Saved! ')+'Keeper covered '+shots[shot.keeper].textContent.toLowerCase()+'.';
   updateBoard();}
  }
  if(shot.resolved){
   ctx.fillStyle='#071333cc';ctx.fillRect(0,167,1080,230);
   ctx.fillStyle=shot.keeper===shot.target?'#ffaaa5':'#b7ff75';
   ctx.font='900 108px Arial';
   ctx.fillText(shot.keeper===shot.target?'SAVED!':'GOAL!',540,320);
   if((reduced.matches||document.body.classList.contains("still"))||now-shot.start>1330){
    if(!shot.replay)next=predict();shot=null;updateBoard();schedule();return;
   }
  }
  schedule();
 }
 function schedule(){if(!frameId)frameId=requestAnimationFrame(render)}
 function onScroll(){
  const top=arena.getBoundingClientRect().top;
  const value=(reduced.matches||document.body.classList.contains("still"))?1:clamp((innerHeight-top)/(innerHeight*.54));
  if(value===arrival)return;
  arrival=value;
  arena.style.setProperty('--arrival',value);
  schedule();
 }
 function restart(){savedShot=null;
  lucky=hits=history.length=0;goals=0;shot=null;next=predict();
  dots.replaceChildren(...Array.from({length:7},()=>document.createElement('i')));
  scout.dataset.used='no';
  status.textContent='Pick a corner or go straight down the middle.';
  updateBoard();schedule();
 }
 shots.forEach((button,target)=>button.onclick=()=>{
  if(shot||history.length===7)return;
  shot={target,keeper:next,start:performance.now()};
  status.textContent='Taking the shot…';
  updateBoard();schedule();
 });
 scout.onclick=()=>{
  scout.dataset.used='yes';
  status.textContent='Keeper is covering '+shots[next].textContent.toLowerCase()+'.';
  updateBoard();
 };
 arena.querySelector('#again').onclick=restart;
 addEventListener('scroll',onScroll,{passive:true});
 addEventListener('resize',onScroll);
 reduced.addEventListener('change',onScroll);
 restart();onScroll();
}
// Prepaint the pitch just before it comes into view. Keep keyboard and hash navigation instant.
(()=>{
 const arena=document.querySelector('.arena');
 let ready=false,observer;
 function start(){
  if(ready)return;
  ready=true;observer?.disconnect();
  arena.removeEventListener('focusin',start,true);
  arena.removeEventListener('click',start,true);
  startShootout75()
 }
 if(!arena)return;
 if(location.hash==='#activity'||!('IntersectionObserver' in window))return start();
 observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))start()},{rootMargin:'1000px 0px'});
 observer.observe(arena);
 arena.addEventListener('focusin',start,true);
 arena.addEventListener('click',start,true)
})();
