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
q('#copyEmail').onclick=async()=>{let address=q('#contact a[href^="mailto"]').textContent;try{await navigator.clipboard.writeText(address);q('#copied').textContent='Email copied'}catch{q('#copied').textContent=address}};
let photo=q('.portrait');
photo.onpointermove=e=>{if(!quiet()&&e.pointerType==='mouse'){let r=photo.getBoundingClientRect();photo.style.rotate='y '+((e.clientX-r.left)/r.width-.5)*4+'deg'}};
photo.onpointerleave=()=>photo.style.rotate='';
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
 o.innerHTML=['(x^12 + 4)/sqrt(16)','(x<sup>1</sup>2 + 4) ÷ √16',eq,'Question 1 · Evaluate '+eq+' at x = 1.'][i];
 if(!quiet())o.animate([{opacity:.2},{opacity:1}],{duration:340})
});buttons[2].click();
const sets=[
 [['Powers',eq+' at x = 1',['1','1¼','2','4'],1],['Roots','√81 + 2²',[11,12,13,14],2],['Sequences','a<sub>n</sub> = 3n + 1. Find a<sub>4</sub>.',[13,12,10,16],0],['Fractions','¼ + ½',['¼','½','1','¾'],3]],
 [['Mean','Mean of 3, 6, 9?',[3,6,7,9],1],['Spread','Range of 4, 6, 12?',[6,8,10,12],1],['Proportion','Three of twelve as a percentage?',['30%','12%','25%','75%'],2],['Median','Median of 1, 4, 20?',[4,8,10,20],0]]
];
const paper=q('#paper'),set=q('#subject'),gen=q('#generate');
let timer;
function generate(){
 clearTimeout(timer);set.disabled=gen.disabled=false;const questions=sets[set.selectedIndex];
 paper.innerHTML='<div class="printed">DEMO PAPER · 4 MARKS'+questions.map(([topic,question,answers],i)=>'<fieldset><legend>'+(i+1)+'. '+question+'</legend>'+answers.map((a,j)=>'<label><input type="radio" name="answer'+i+'" value="'+j+'">'+a+'</label>').join('')+'</fieldset>').join('')+'</div><button id="gradeSheet">Scan sheet</button><button id="retry">Try again</button><div role="status" id="result"></div>';
 q('#retry').onclick=generate;
 const fields=[...paper.querySelectorAll('fieldset')],report=q('#result');
 q('#gradeSheet').onclick=()=>{
 gen.disabled=set.disabled=q('#gradeSheet').disabled=true;
 const answers=fields.map(f=>Number(f.querySelector('input:checked')?.value??-1));
 fields.forEach(f=>f.disabled=true);
 let i=0,c=0,u=0;
 function scan(){
 if(i<4){
 const hit=answers[i]===questions[i][3];c+=+hit;u+=+(answers[i]<0);
 fields[i].className=hit?'correct':'wrong';report.textContent='Reading row '+(++i)+' of 4';
 timer=setTimeout(scan,quiet()?0:410);return
 }
 gen.disabled=set.disabled=false;
 report.innerHTML='<h3>'+c+' / 4 · '+c*25+'%</h3><progress aria-label="Correct answers" max="4" value="'+c+'"></progress><p>'+c+' correct · '+(4-c-u)+' incorrect · '+u+' unanswered</p>'+questions.map(([topic,,opts,key],j)=>topic+' · '+(answers[j]===key?'1/1':'0/1 · key '+opts[key])).join('<br>')+'<blockquote>Parent preview · Demo learner scored '+c+'/4. Review the topics together.</blockquote><p>This simulation reads selected bubbles directly. Esccholar checks OMR answers against a key and connects results to student reports.</p><button>Replay</button> <a href="esccholar.html">Explore Esccholar ↗</a>';
 report.querySelector('button').onclick=gen.onclick;report.tabIndex=-1;report.focus()
 }scan()
 };
}
gen.onclick=()=>{generate();q('#paper input').focus()};set.onchange=generate;
})();
