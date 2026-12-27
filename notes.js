(()=>{
const pages=[
 ['Model evaluation','#ffeb89','My favourite<br>AI prompt?<br><em>Prove it.</em>','M17 18Q13 8 30 10L67 9Q79 9 77 23L76 41Q76 49 65 49L33 50Q17 51 17 40ZM46 10V3M30 27V32M60 26V31M37 39Q46 44 55 38M9 21L9 35M84 22L84 35'],
 ['Project COUNCIL','#ffaeca','Three AIs walk<br>into a debate.<br><em>I interrupt.</em>','M10 30V36M21 18V47M32 25V40M43 4V57M54 15V50M65 24V39M76 12V46M87 28V35'],
 ['E-Sccholar','#a0f2cf','AI can grade<br>the paper.<br><em>Who grades AI?</em>','M15 12L61 5L69 49L24 56ZM28 23L47 19M30 32L43 29M48 36L57 42L82 13'],
 ['Data science','#bbc8ff','A clean chart<br>can tell a<br><em>dirty lie.</em>','M12 5L10 49L86 52M17 38L34 24L45 33L78 8M62 9L78 8L77 23'],
 ['SentinelX','#ffc699','An alert is<br>a question,<br><em>not a verdict.</em>','M5 31Q42 -13 88 29Q45 74 5 31ZM59 30A14 14 0 1 1 31 30A14 14 0 1 1 59 30M45 27V33'],
 ['Human input','#f0baff','Let AI finish<br>the sentence.<br><em>Keep the pen.</em>','M12 52L18 34L62 4L75 18L30 48ZM18 34L30 48M54 10L67 23M40 51Q61 42 87 48']
];
const deck=document.querySelector('#deck'), live=deck.querySelector('span'), count=document.querySelector('#index');
const fmt=n=>String(n).padStart(2,'0'),size=pages.length;
let queued=0,pos=0,drag=null,busy=false;
const svg=(d,c='')=>'<svg aria-hidden="true" class="'+c+'" viewBox="0 0 94 60" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path d="'+d+'"/></svg>';
function render(dir=1){
 deck.querySelectorAll('.memoLeaf').forEach(n=>n.remove());
 for(let i=2;i>=0;i--){
  const j=(pos+dir*i+size)%size,[tag,tint,line,path]=pages[j],card=document.createElement('div');
  card.className='memoLeaf';card.setAttribute('aria-hidden','true');card.style.cssText='--ink:'+tint+';--fold:12cqw';
  card.innerHTML='<div class="paper"><b>'+fmt(j+1)+' / '+tag+'</b>'+svg(path)+'<p>'+line+'</p><span>Swipe to turn</span>'+svg('M8 32Q49 9 54 31C56 51 14 24 85 29M72 16L86 29L70 42','swoop')+'</div>';
  deck.append(card)
 }
 count.textContent=fmt(pos+1)+' / '+fmt(size);
 live.textContent=count.textContent+' '+pages[pos][0]+'. '+deck.lastChild.querySelector('p').innerText.replaceAll('\n',' ');
}
function pose(x){
 const n=x/deck.offsetWidth,card=deck.lastChild;
 card.style.transform='translate('+x+'px,'+(-Math.abs(n)*12)+'%) rotate('+(-3+n*18)+'deg) rotateY('+(-n*32)+'deg)';
 card.style.setProperty('--fold',12+Math.abs(n)*32+'cqw');
}
async function turn(dir){
 if(busy)return;
 busy=true;
 const top=deck.lastChild,under=top.previousElementSibling;
 if(!still.matches){
  const timing={duration:dir?320:160,easing:'cubic-bezier(.2,.72,.22,1)',fill:'forwards'};
  under.animate([{transform:'rotate(6deg)'},{transform:dir?'rotate(-3deg)':'rotate(6deg)'}],timing);
  await top.animate([{transform: getComputedStyle(top).transform,opacity:1},{transform:dir?'translate('+(-dir*102)+'%,-18%) rotate('+(-dir*28)+'deg) rotateY('+(dir*64)+'deg)':'rotate(-3deg)',opacity:dir?0:1}],timing).finished.catch(()=>{});
 }
 pos=(pos+dir+size)%size;render();busy=false;
 if(queued){const next=queued;queued=0;go(next)}
}
function go(d){if(drag)return;if(busy){queued=d;return}render(d);turn(d)}
document.querySelectorAll('#notes button').forEach((b,i)=>b.onclick=()=>go(i?1:-1));
deck.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Enter',' '].includes(e.key)){e.preventDefault();go(e.key==='ArrowLeft'?-1:1)}};
deck.onpointerdown=e=>{
 if(drag||!e.isPrimary||e.button!==0)return;
 if(e.isTrusted)deck.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,dir:0,started:e.timeStamp};
};
deck.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return;
 const x=e.clientX-drag.x,y=e.clientY-drag.y;
 if(!drag.dir&&Math.abs(y)>Math.abs(x)&&Math.abs(y)>7){drag=null;return}
 if(busy)return;
 if(Math.abs(x)>6){
  const d=x<0?1:-1;
  if(d!==drag.dir){drag.dir=d;render(d)}
 }
 if(drag.dir)pose(Math.sign(x)*Math.min(Math.abs(x),deck.offsetWidth*.8));
};
deck.onpointerup=e=>{
 if(drag?.id!==e.pointerId)return;
 const x=e.clientX-drag.x,d=drag.dir;
 const vertical=Math.abs(e.clientY-drag.y);
 const elapsed=e.timeStamp-drag.started;
 drag=null;
 if(vertical>Math.abs(x) && vertical>8){turn(0);return}
 if(!d&&Math.abs(x)<7){go(1);return}
 const threshold = Math.min(48,deck.offsetWidth*.115);
 const flick = elapsed < 260 && Math.abs(x) >= 18;
 const step = Math.abs(x)>=threshold || flick ? Math.sign(-x) : 0;
 if(busy){if(step)queued=step;return}
 if(step&&step!==d)render(step);
 turn(step);
};
deck.onpointercancel=deck.onlostpointercapture=e=>{if(drag?.id===e.pointerId){drag=null;turn(0)}};
render()
})();
