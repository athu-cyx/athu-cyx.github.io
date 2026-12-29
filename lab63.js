(()=>{
const q=s=>document.querySelector(s),quiet=()=>document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches;
if(q('#engineering')){
 const steps=[...document.querySelectorAll('[data-info]')];
 steps.forEach(b=>b.onclick=()=>{steps.forEach(x=>x.setAttribute('aria-pressed',x===b));q('#engineering output').textContent=b.dataset.info});steps[0].click();
 if(q('#risk')){let input=q('#risk');input.oninput=()=>q('#why').textContent=input.value+' attempts · '+(input.value>=5?'Review needed. At least five failures.':'Below the review threshold.')+' Illustrative rule only, no live model.';input.oninput()}
 q('#switch').onclick=()=>{let dark=document.documentElement.classList.toggle('dark');try{localStorage.setItem('atharva-mode',dark?'dark':'light')}catch{}};
 return
}
if(!q('#exam'))return;
q('#copyEmail').onclick=async()=>{let address=q('#contact a[href^="mailto"]').textContent;try{await navigator.clipboard.writeText(address);q('#copied').textContent='Email copied ✓'}catch{q('#copied').textContent='Copy unavailable — select email';const range=document.createRange();range.selectNodeContents(q('#contact a[href^="mailto"]'));getSelection().removeAllRanges();getSelection().addRange(range)}};
let photo=q('.portrait');
const stats=new IntersectionObserver(entries=>entries.forEach(({target:b,isIntersecting})=>{
 if(!isIntersecting)return;stats.unobserve(b);const n=+b.textContent.replace(',',''),start=performance.now();
 function step(t){let p=quiet()?1:Math.min(1,Math.max(0,t-start)/900);b.textContent=Math.round(n*(1-(1-p)**3)).toLocaleString('en-US');if(p<1)requestAnimationFrame(step)}
 requestAnimationFrame(step)
}));document.querySelectorAll('.stats b').forEach(b=>stats.observe(b));
const eq='<math aria-label="x to the twelfth plus four, all divided by the square root of sixteen"><mfrac><mrow><msup><mi>x</mi><mn>12</mn></msup><mo>+</mo><mn>4</mn></mrow><msqrt><mn>16</mn></msqrt></mfrac></math>';
q('#format').innerHTML=['Raw','Broken','Typeset','Print'].map(n=>'<button>'+n+'</button>').join('')+'<output></output>';
const buttons=[...document.querySelectorAll('#format button')];
buttons.forEach((b,i)=>b.onclick=()=>{
 buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));let o=q('#format output');o.classList.toggle('printed',i===3);
 o.innerHTML=['(x^12 + 4)/sqrt(16)','(x<sup>1</sup><mark>2</mark> + 4) ÷ √16',eq,'Question 1 · Evaluate '+eq+' at x = 1.'][i];
 o.insertAdjacentHTML('beforeend','<small style="display:block;font:14px/1.5 Arial;margin-top:14px">'+['Both digits belong to the exponent.','The 2 has slipped down to the baseline.','Both digits are raised together.','Check the full exponent before printing.'][i]+'</small>');
 if(!quiet())o.animate([{opacity:.2},{opacity:1}],{duration:340})
});buttons[2].click();
const sheet=q('#paper'),subject=q('#subject'),tier=q('#tier63'),gen=q('#generate');
const rnd=n=>Math.floor(Math.random()*n);
function mix(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const frac=(a,b)=>'<math><mfrac><mn>'+a+'</mn><mn>'+b+'</mn></mfrac></math>';
const topics=['Powers','Roots','Sequences','Fractions','Mean','Range','Percentages','Median'];
const history63=topics.map(()=>[1,1]);
const estimate=i=>history63[i][0]/(history63[i][0]+history63[i][1]);
let round=0,clock,previous=[];
function question(i){
 const hard=tier.selectedIndex,n=3+rnd(7)+hard*8,m=2+rnd(6),d=hard?3:2,a=n*n,b=2*m+1;
 const [prompt,key,why]=[
 [n+'<sup>'+d+'</sup> + '+m,n**d+m,Array(d).fill(n).join(' × ')+' = '+n**d+'. Then add '+m+'.'],
 ['√'+a+' + '+m+'<sup>2</sup>',n+m*m,'The positive square root is '+n+'. Add '+m*m+' after squaring '+m+'.'],
 ['a<sub>k</sub> = '+m+'k + '+b+'. Find a<sub>'+n+'</sub>.',m*n+b,'Substitute k = '+n+'. Multiply '+m+' by '+n+', then add '+b+'.'],
 [frac(1,2)+' + '+frac(1,2*n)+' = '+frac('?',2*n)+'. Find the missing numerator.',n+1,'One half is '+frac(n,2*n)+'. Add the numerators and keep the denominator.'],
 ['Mean of '+[n-m,n+1,n+m+2].join(', ')+'?',n+1,'Add the three values to get '+(3*n+3)+'. Divide by 3.'],
 ['Range of '+mix([n,n+m,n+b]).join(', ')+'?',b,'Subtract the minimum '+n+' from the maximum '+(n+b)+'.'],
 [m*n+' out of '+20*n+'. What percentage?',m*5,'Divide both counts by '+n+' to get '+m+' out of 20. Multiply both by 5 to get a percentage.'],
 ['Median of '+mix([n-2,n-1,n,n+m,n+b]).join(', ')+'?',n,'Sort the values. '+[n-2,n-1,n,n+m,n+b].join(', ')+'. The third value is in the middle.']
 ][i];
 return {i,prompt,key,why,options:mix([key,key+1,key-1,key+m])}
}
function generate(adapt=false){
 clearTimeout(clock);round++;gen.disabled=subject.disabled=tier.disabled=false;
 const pool=[0,1,2,3].map(i=>i+4*subject.selectedIndex);
 if(adapt)pool.sort((a,b)=>estimate(a)-estimate(b));
 const seen=new Set(previous),questions=(adapt?[pool[0],pool[1],pool[0],pool[2]]:mix(pool)).map(i=>{
 let x=question(i);for(let j=0;j<30&&seen.has(x.prompt);j++)x=question(i);seen.add(x.prompt);return x});
 previous=questions.map(x=>x.prompt);
 sheet.innerHTML='<div class="slip63"><div class="stamp63">PAPER '+String(round).padStart(2,'0')+' · '+(adapt?'FOCUS / '+topics[pool[0]]:subject.value)+'<span id="filled63">0 / 4 marked</span></div>'+questions.map((x,i)=>'<fieldset><legend><small>0'+(i+1)+' / '+topics[x.i]+'</small>'+x.prompt+'</legend>'+x.options.map((o,j)=>'<label><input type="radio" name="answer'+i+'" value="'+j+'"><span>'+o+'</span></label>').join('')+'<div class="answer63"></div></fieldset>').join('')+'</div><button id="gradeSheet">Scan sheet</button><button id="clear63">Clear answers</button><div id="result" role="status"></div>';
 const rows=[...sheet.querySelectorAll('fieldset')],result=q('#result'),scan=q('#gradeSheet');
 scan.insertAdjacentHTML('afterend','<button id="skip71" hidden>Skip animation</button>');
 const fast=q('#skip71');
 const update=()=>q('#filled63').textContent=sheet.querySelectorAll(':checked').length+' / 4 marked';
 sheet.onchange=update;
 q('#clear63').onclick=()=>{sheet.querySelectorAll(':checked').forEach(el=>el.checked=false);update()};
 scan.onclick=()=>{
 gen.disabled=subject.disabled=tier.disabled=scan.disabled=q('#clear63').disabled=true;
 rows.forEach(r=>r.disabled=true);
 let i=0,c=0,skip=0,instant=quiet();
 fast.hidden=instant;fast.onclick=()=>{clearTimeout(clock);instant=true;read()};
 if(!instant)sheet.querySelector('.slip63').animate([{rotate:'-.55deg'},{rotate:'0deg'}],{duration:300});
 function read(){
 if(i<4){
 const r=rows[i],x=questions[i],choice=r.querySelector(':checked'),value=choice?x.options[+choice.value]:null,hit=value===x.key;
 if(hit)c++;if(!choice)skip++;
 if(choice)history63[x.i][hit?0:1]++;
 if(!instant)r.animate([{boxShadow:'inset 0 3px #815cff'},{boxShadow:'inset 0 -3px #49cde4'}],{duration:360});
 r.className=hit?'right63':choice?'wrong63':'skip63';
 r.querySelector('.answer63').innerHTML='<b>'+(hit?'Correct · '+x.key:choice?'Incorrect · You chose '+value+' · Answer '+x.key:'Skipped · Answer '+x.key)+'</b><br>'+x.why;
 result.textContent='Scanning '+(++i)+' / 4';if(instant)read();else clock=setTimeout(read,360);return
 }
 fast.hidden=true;gen.disabled=subject.disabled=tier.disabled=false;
 const next=pool.slice().sort((a,b)=>estimate(a)-estimate(b))[0];
 result.innerHTML='<div class="report63"><div class="dial63" style="--p:'+25*c+'%"><strong>'+25*c+'%</strong></div><div><h3>'+c+' / 4 · '+(c===4?'Perfect round':'Review your paper')+'</h3><p>'+c+' correct · '+(4-c-skip)+' incorrect · '+skip+' skipped</p></div></div>'+questions.map((x,i)=>'<details><summary>'+topics[x.i]+' · '+rows[i].querySelector('b').textContent+'</summary>'+x.why+'</details>').join('')+'<p><b>Next focus · '+topics[next]+'</b><br>Practice the lowest estimated topic twice. Tied topics share priority.</p><details><summary>How the coach learns</summary>A small Bayesian model starts each topic with one virtual right and one wrong answer. It updates after each marked response. Skips do not change the estimate. Questions use local maths templates. These practice estimates reset on reload.'+pool.map(j=>'<div>'+topics[j]+' · '+Math.round(100*estimate(j))+'%</div>').join('')+'</details><blockquote>Parent preview · Synthetic learner scored '+c+'/4. Next practice: '+topics[next]+'. No message sent.</blockquote><button id="adaptive63">Play adaptive round →</button><a href="esccholar.html">Explore Esccholar</a>';
 result.insertAdjacentHTML('beforeend','<button id="review71">Replay scan</button><button id="reset71">New paper</button>');
 q('#review71').onclick=()=>{sheet.scrollIntoView({block:'start'});if(!quiet())rows.forEach((r,n)=>r.animate([{opacity:.6,boxShadow:'inset 0 3px #835eff'},{opacity:1,boxShadow:'inset 0 -3px #61e9db'}],{delay:n*300,duration:340}))};
 q('#reset71').onclick=()=>generate();
 q('#adaptive63').onclick=()=>generate(true);
 if(!quiet())result.querySelector('.report63').animate([{opacity:.7,translate:'0 9px'},{opacity:1,translate:'0 0'}],{duration:540,easing:'ease-out'});
 result.tabIndex=-1;result.focus({preventScroll:true});result.scrollIntoView({block:'start',behavior:quiet()?'instant':'smooth'})
 }read()
 };
 sheet.tabIndex=-1;sheet.focus({preventScroll:true});sheet.scrollIntoView({block:'start'})
}
gen.onclick=()=>generate();subject.onchange=tier.onchange=()=>{sheet.replaceChildren()};
})();
