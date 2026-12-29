(()=>{
'use strict';
const q=(s,e=document)=>e.querySelector(s),all=(s,e=document)=>[...e.querySelectorAll(s)],id=document.body.dataset.case,
low=()=>document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches;
const projects=['esccholar','sentinelx','council','nassau','edupro','cloudshift'];
const studio=q('#engineering');
function block(parent,markup,cls='demo3'){
 const el=document.createElement('div');el.className=cls;el.innerHTML=markup;parent.append(el);return el
}
function selectGroup(el,fn){
 const buttons=all('button[data-step]',el);
 buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(a=>a.setAttribute('aria-pressed',a===b));fn(i)});
 buttons[0].click();buttons.forEach(b=>b.addEventListener('click',()=>{const out=q('output',el);if(out)reveal(out)}))
}
function steps(labels){return labels.map((t,i)=>'<button data-step="'+i+'">'+t+'</button>').join('')}
function reveal(el){
 if(!low()&&el.animate){el._rise?.cancel();el._rise=el.animate([{opacity:.72,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.72,.22,1)'})}
}
function tour(el,items){
 const hiring=id==='recruiter';
 el.innerHTML='<button class="start3">Start 30s tour</button><button class="skip3" hidden>Skip</button><progress aria-label="Tour seconds" value="0" max="30" hidden></progress><output role="status"></output><a hidden class="end4" href="'+(hiring?'mailto:atharvasawarkar15@gmail.com':'./#exam')+'">'+(hiring?'Email Atharva ↗':'Try the exam lab →')+'</a>';
 const start=q('.start3',el),skip=q('.skip3',el),out=q('output',el),bar=q('progress',el),end=q('.end4',el);
 let timer,sec=0,current=-1,lit=[];
 function clear(){lit.forEach(x=>x.classList.remove('spot4'));lit=[]}
 function pause(){clearInterval(timer);timer=null;start.textContent='Resume'}
 function reset(done=false){
  pause();clear();current=-1;sec=0;bar.hidden=skip.hidden=true;end.hidden=!done;
  start.textContent=done?'Replay tour':'Start 30s tour';el.classList.remove('active');out.textContent=done?'Tour complete.':''
 }
 function tick(){
  if(sec>=30){reset(true);el.scrollIntoView({block:'nearest',behavior:low()?'instant':'smooth'});return}
  const i=[5,12,20,25,30].findIndex(v=>v>sec);bar.value=++sec;
  if(current===i)return;current=i;clear();
  out.textContent=(i+1)+' / 5   ·   '+items[i];reveal(out);end.hidden=i!==4;
  if(hiring){
   const projects=all('main>ul:first-of-type>li');
   lit=[[q('main>p')],[projects[0]],projects.slice(1,3),projects.slice(3,6),[q('.quick')]][i].filter(Boolean)
  }else{
   const stage=all('.flow3 button')[[0,1,2,3,4][i]];stage.click();lit=[stage,q('.flow3 output')];
  }
  lit.forEach(x=>x.classList.add('spot4'));
  if(lit.length)lit[0].scrollIntoView({block:'center',behavior:low()?'instant':'smooth'})
 }
 start.onclick=()=>{if(timer)return pause();el.classList.add('active');start.textContent='Pause';bar.hidden=skip.hidden=false;if(!sec)tick();timer=setInterval(tick,1000)};
 skip.onclick=()=>{reset();start.focus()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer)pause()});
 addEventListener('pagehide',()=>reset())
}
if(id==='recruiter'){
 const el=block(q('main'),'','demo3');el.id='tour3';q('.quick').after(el);
 el.insertAdjacentHTML('beforebegin','<p><a href="esccholar.html">Flagship · Esccholar ↗</a> · Python, Flutter, React and applied machine learning</p>');
 tour(el,['Atharva Sawarkar · Pune. AI and ML student, developer and co-founder.','At Esccholar we connect admissions, attendance, hostel operations, fees and exams.','SentinelX compares event signals. COUNCIL gives one question three perspectives.','Nassau covers 10,194 order lines. On EduPro, popularity led Precision@5 by 0.05 percentage points. CloudShift tests 288 recovery plans.','Download my résumé or email me using the links above.']);
 q('main ul').insertAdjacentHTML('afterend','<h2>Results</h2><p>65.91% gross margin across the Nassau dataset. In EduPro, popularity scored 4.30% Precision@5 versus 4.25% for personalised ranking across 791 eligible learners.</p>');
 return
}
if(!studio){
 const cards=all('.gallery article');
 const still=()=>document.documentElement.classList.toggle('pause3',low());
 new MutationObserver(still).observe(document.body,{attributes:true,attributeFilter:['class']});still();
 cards.forEach((c,i)=>{
 const v=q('video',c);v.style.setProperty('--film3','film-'+projects[i]);
 v.setAttribute('aria-label',c.dataset.short+' walkthrough');
 const msg=block(c,'','media3');msg.setAttribute('role','status');
 let timer;
 v.addEventListener('waiting',()=>{clearTimeout(timer);timer=setTimeout(()=>{if(!v.paused&&v.readyState<3)msg.textContent='Preparing preview…'},800)});
 for(const name of ['pause','playing'])v.addEventListener(name,()=>{clearTimeout(timer);if(!v.error)msg.textContent=''});
 v.addEventListener('error',()=>{clearTimeout(timer);msg.textContent='Preview unavailable. Open the project for the full story.'});
 c.addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a||a.origin!==location.origin||e.ctrlKey||e.metaKey||e.shiftKey)return;
 try{sessionStorage.setItem('v3work',JSON.stringify({i,from:location.href,filter:q('.filters [aria-pressed=true]').textContent,top:c.getBoundingClientRect().top}))}catch{}
 });
 });
 addEventListener('pageshow',e=>{
 try{
 const data=JSON.parse(sessionStorage.getItem('v3work'));
 sessionStorage.removeItem('v3work');
 if(!data||!cards[data.i])return;
 const back=(e.persisted||performance.getEntriesByType('navigation')[0]?.type==='back_forward')&&data.from===location.href;
 if(!back&&location.hash!=='#work')return;
 if(!e.persisted)all('.filters button').find(b=>b.textContent===data.filter)?.click();
 if(!back)return;
 const card=cards[data.i];
 requestAnimationFrame(()=>{if(location.href===data.from){
 window.scrollBy({top:card.getBoundingClientRect().top-data.top,behavior:'instant'});
 q('a.stage',card).focus({preventScroll:true})
 }});
 }catch{}
 });
 const lab=q('#exam'),enrol=block(lab,'<b>Practice academy · fictional records</b><br><button id="setup3">Create demo academy</button><output role="status"></output>');q('#subject').before(enrol);
 let step=0;
 const setup=q('#setup3'),out=q('output',enrol);
 setup.onclick=()=>{
 step=(step+1)%3;
 setup.textContent=['Create demo academy','Add demo learner','Clear demo'][step];
 out.textContent=['','Orbit Academy · Ready to enrol','Orbit Academy · Mira Patil · Roll 07. Generate a paper to issue a ticket.'][step];
 q('#ticket3')?.remove();if(step===2&&q('#paper fieldset'))ticket()
 };
 function ticket(){
 if(step!==2||!q('#paper fieldset')||q('#ticket3'))return;
 const t=document.createElement('details');t.id='ticket3';t.innerHTML='<summary>Preview hall ticket · Fictional</summary><section class="pass4"><header><b>Orbit Academy</b><span>Practice examination</span></header><p>FICTIONAL DEMO · NOT VALID FOR ENTRY</p><dl>'+[['Candidate','Mira Patil'],['Roll number','07'],['Subject',q('#subject').value],['Level',q('#tier63').value],['Room','02'],['Seat','B07'],['Start time','10:00 AM'],['Duration','30 minutes']].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl><footer>Arrive 10 minutes early. Check your seat and mark one answer per row. Leave skipped questions blank.</footer></section><button type="button">Print preview</button>';
 q('button',t).onclick=()=>{document.body.classList.add('print4');try{window.print()}finally{document.body.classList.remove('print4')}};q('#paper').prepend(t)
 }
 new MutationObserver(()=>{
  ticket();const slip=q('#paper .slip63');
  if(!slip||slip.dataset.ready)return;
  slip.dataset.ready='true';
  const phases=block(slip,'','phases4');slip.prepend(phases);
  const labels=['Questions selected','Paper assembled',q('#subject').selectedIndex?'Data formatted':'Maths typeset','Preview ready'];
  if(q('#ticket3'))labels.push('Ticket issued');
  labels.forEach((name,i)=>{const tag=block(phases,name,'phase4');tag.style.setProperty('--i',i)});
  reveal(slip)
 }).observe(q('#paper'),{childList:true});
 q('#engine65').setAttribute('role','status');
 return
}
const theme=q('#switch');
if(theme){
 const label=()=>{const dark=document.documentElement.classList.contains('dark');theme.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');theme.title=theme.getAttribute('aria-label');theme.style.fontSize='18px'};
 theme.addEventListener('click',label);label();
}
const video=q('figure video');
 const error=document.createElement('p');error.setAttribute('role','status');error.hidden=true;q('.cover .copy').append(error);
 video.addEventListener('error',()=>{error.hidden=false;error.textContent='Recording unavailable. Explore the build below.'});
 video.addEventListener('playing',()=>error.hidden=true);video.style.setProperty('--film3','film-'+id);
const links=q('.cover .links');links.insertAdjacentHTML('beforeend','<a href="#engineering">Explore the build ↓</a><a href="./#contact">Contact Atharva</a>');
const old=q('h3',studio);while(old.nextElementSibling&&!old.nextElementSibling.matches('h3'))old.nextElementSibling.remove();old.remove();
const intro=block(studio,'');q('h2',studio).after(intro);
const flows={
cloudshift:['Trace|CSV → arrivals per second|Hold the traffic constant across replays.','Capacity|Replicas and cache → database demand|Extra app capacity can expose a bottleneck in storage.','Queue|FIFO → served or expired|A request can wait two additional ticks.','Control|Same trace → fault removed|Subtract control losses to isolate the extra impact.','Search|288 plans → best completion under budget|Lower cost resolves a tie. Replay the winner with a second fault.'],
esccholar:['Enrol|Admission → batch and roll number|A reliable identifier connects the learner to the right exam.','Paper|Questions → paper and A4 template|Check the answer key, shuffled order and maths layout.','Entry|Batch → hall ticket and attendance|Check centre, room and reporting time before issuing tickets.','Review|Scanned sheets → flagged responses|Resolve uncertain rolls and multiple marks before publication.','Results|Reviewed scores → progress history|Students and parents can follow individual progress.'],
sentinelx:['Events|Synthetic login → record|No customer telemetry is needed.','Storage|FastAPI → PostgreSQL|Access boundaries matter when reviewing events.','Features|Record → six numeric inputs|A new device alone can be legitimate.','Scoring|Inputs → Random Forest prediction|Training labels come from generated examples.','Explanation|Rules and prediction → review cues|A rule can disagree with the classifier.','Review|Cues → analyst decision|Human confirmation is required.'],
council:['Prompt|Question → shared context|An ambiguous question can bias all speakers.','Panel|Context → three perspectives|Different roles can still share blind spots.','Interrupt|New constraint → updated prompt|Keep earlier claims separate from the correction.','Summary|Turns → decision and uncertainty|A consensus still needs external evidence.'],
nassau:['Orders|Order lines → grouped totals|Use the same date window for both measures.','Costs|Costs and sales → profit|Missing costs can overstate profit.','Margin|Profit / sales → percentage|Zero sales make margin undefined.','Review|Product filters → comparisons|Margin alone cannot explain the cause.'],
edupro:['Activity|Dated transactions → history|Keep future enrolments out of training.','Features|History → profile|Sparse activity gives weak preference signals.','Ranking|Profiles and ratings → shortlist|A popular topic may dominate.','Test|Top five → holdout metrics|One relevant result and five relevant results have equal hit rate.','Recommend|Ranked items → five courses|A new learner may need a popularity fallback.']
}[id].map(s=>s.split('|'));
const flow=block(studio,'<h3>Follow the data</h3><p>Conceptual workflow · Select a stage to inspect the handoff.</p>'+steps(flows.map((r,i)=>(i+1)+' · '+r[0]))+'<svg aria-hidden="true" viewBox="0 0 300 20"><path d="M8 10H292l-7 -5m7 5-7 5" fill="none" stroke="currentColor"/>'+flows.map((_,i)=>'<circle cx="'+(10+265*i/(flows.length-1))+'" cy="10" r="4" fill="currentColor"/>').join('')+'</svg><output role="status"></output>','flow3');intro.after(flow);
selectGroup(flow,i=>{q('output',flow).innerHTML='<b>'+flows[i][1]+'</b><br>'+flows[i][2];all('circle',flow).forEach((x,j)=>{x.style.opacity=i===j?1:.35;x.setAttribute('r',i===j?8:4)})});
const repo={cloudshift:"CloudShift",sentinelx:'sentinelx',edupro:'EduPro-Intelligence',nassau:'Nassau-Intelligence'}[id];
const base='https://github.com/athu-cyx/'+repo;
const evidence={cloudshift:["engine.js","Replay engine","test.mjs","Tests"],sentinelx:['docs/SentinelX-Release.md','Setup & smoke tests','ml/train_model.py','Training code'],edupro:['reports/evaluation/evaluation_metrics.json','Evaluation JSON','data/processed/course_recommendations.csv','Recommendations'],nassau:['scripts/prepare_data.py','Data preparation','src/data/validation.py','Validation']}[id];
const repoEl=block(studio,'<b>Walkthrough</b> · <a href="'+video.getAttribute('src')+'">Open recording ↗</a><button id="replay3">Replay from start</button>','repo3');
if(repo)repoEl.insertAdjacentHTML('beforeend','<p>athu-cyx / '+repo+'</p><a href="'+base+'">Explore source</a><a href="'+base+'#readme">README</a>'+[0,2].map(j=>'<a href="'+base+'/blob/main/'+evidence[j]+'">'+evidence[j+1]+'</a>').join(''));
q('#replay3').onclick=()=>{video.currentTime=0;scrollTo({top:0,behavior:low()?'instant':'smooth'});if(video.paused)q('.toggle').click()};
if(id==='cloudshift'){
 // Results from search(scenario('db'), ceiling, 'education').best in CloudShift/engine.js
 const plans=[[150,134,1,2,76924],[220,198,2,3,47419],[310,302,3,5,12481],[450,342,3,6,7833]];
 intro.innerHTML='<h3>What does another $90 buy?</h3><p>Choose a monthly ceiling. Each result comes from a saved Results day search with the same 404,615 arrivals.</p>'+steps(plans.map(p=>'$'+p[0]))+'<output id="decision" aria-live="polite"></output><meter style="width:100%" aria-label="Completed requests" max="404615"></meter>';
 selectGroup(intro,i=>{const [,cost,r,s,d]=plans[i],n=404615-d;
 q('meter',intro).value=n;
 q('output',intro).innerHTML='<strong>'+(100*n/404615).toFixed(2)+'% completed</strong> · '+d.toLocaleString('en-US')+' expired<br>$'+cost+' per month · '+r+' fixed replica'+(r>1?'s':'')+' · '+s+' shards · cache on'});
 q('[data-step="2"]',intro).click()
}
if(id==='nassau'){
 const live=q('a',links);live.textContent='Open Streamlit ↗';
 links.insertAdjacentHTML('afterend','<p>Streamlit may need time to wake. <a href="#engineering"><u>View saved dashboards below.</u></a></p>');
 intro.innerHTML='<h3>Dashboard archive</h3><p>10,194 order lines · 15 products · 3 divisions · Jan 2024–Dec 2025. Overall gross margin was 65.91%. The source does not identify a currency.</p>'+steps(['Overview','Profitability','Factories'])+'<a id="still3" target="_blank" rel="noopener"><img loading="lazy" alt=""></a><p>Open an image at full size. These are saved views from the project repository.</p>';
 selectGroup(intro,i=>{let img=q('img',intro);img.src=q('#still3').href='ns-'+['overview','after','factory'][i]+'.webp';img.alt=['Sales and profit overview','Profitability trends by period','Factory and product map'][i]});
 const calc=block(intro,'<h3>What changes the margin?</h3><p>Hypothetical product · baseline price 100, unit cost 60, quantity 100.</p>'+['Selling price','Unit cost','Quantity'].map((s,i)=>'<label>'+s+' <b></b><input type="range" min="0" max="'+[200,200,500][i]+'" value="'+[100,60,100][i]+'"></label>').join('')+'<output role="status"></output><button>Restore baseline</button>');
 const plot=block(calc,'<p>Revenue, cost and profit · same scale</p>'+['Revenue','Cost','Gross profit'].map(k=>'<div class="bar4"><span>'+k+'</span><b></b><div><i></i></div></div>').join('')+'<p class="break4"></p><label>Gross margin · −100% to 100%<meter min="-100" max="100" low="0" high="40" optimum="70"></meter></label><small></small>','plot4');
 q('output',calc).before(plot);
 const sliders=all('input',calc);calc.oninput=()=>{let [price,cost,n]=sliders.map(s=>{s.previousElementSibling.textContent=s.value;return +s.value}),sales=price*n,profit=sales-cost*n;
 const max=Math.max(sales,cost*n,1),margin=sales?profit*100/sales:null;
 all('.bar4',plot).forEach((row,i)=>{
 const value=[sales,cost*n,profit][i];q('b',row).textContent=value.toLocaleString('en-US');
 row.classList.toggle('loss4',value<0);const bar=q('i',row);bar.style.width=Math.abs(value)*50/max+'%';
 bar.style.left=(value<0?50+value*50/max:50)+'%'});
 q('.break4',plot).textContent=n?'Break-even price '+cost+' · '+(price===cost?'At cost':Math.abs(price-cost)+(price>cost?' above':' below')+' cost per unit'):'No units sold. Break-even price is unavailable.';
 const gauge=q('meter',plot);gauge.parentElement.hidden=margin===null;
 gauge.value=Math.max(-100,margin??0);q('small',plot).textContent=margin===null?'No margin at zero revenue.':margin.toFixed(2)+'% · '+(margin<-100?'Meter stops at −100%. ':'')+'Baseline 40%.';
 q('output',calc).innerHTML='Revenue <strong>'+sales+'</strong> · Gross profit <strong>'+profit+'</strong><br>Margin '+(sales?(profit/sales*100).toFixed(2)+'% · Δ '+(profit/sales*100-40).toFixed(2)+' pp':'undefined (zero sales)')+'<br>Change in profit from baseline '+(profit-4000)};
 q('button',calc).onclick=()=>{sliders.forEach(s=>s.value=s.defaultValue);calc.oninput()};calc.oninput()
}
if(id==='sentinelx'){
 const input=q('#risk'),label=input.closest('label');
 intro.innerHTML='<h3>Analyst desk · read-only</h3><p>The hosted dashboard requires sign-in. Compare three synthetic records from the training CSV. These are dataset labels, not live predictions.</p>'+steps(['Routine','New device','Burst'])+'<output role="status"></output><a href="'+base+'/blob/main/ml/data/security_events.csv">Inspect dataset ↗</a>';
 const records=[[0,8,0,0,1,3,0],[2,18,1,0,1,10,0],[21,4,0,0,5,48,1]];
 input.max=25;
 const strip=block(intro,'<b>Event timeline · independent examples</b><ol>'+[0,2,1].map(j=>'<li>'+String(records[j][1]).padStart(2,'0')+':00<br>'+['Routine','New device','Burst'][j]+'</li>').join('')+'</ol>','timeline4');
 q('output',intro).before(strip);
 intro.append(label,q('#why'));
 const rule=block(intro,'<strong></strong><meter min="0" max="25" low="5" high="5" optimum="0" aria-label="Failures, review threshold five"></meter><p>Illustrative rule only. The six recorded features stay fixed when you move this slider. Only the failure count in the example rule changes.</p>','rule4');
 label.before(rule);
 function updateRule(){q('strong',rule).textContent=(+input.value>=5?'Review threshold met':'Below threshold')+' · '+input.value+' failures';q('meter',rule).value=input.value;rule.classList.toggle('alert4',+input.value>=5)}
 input.addEventListener('input',updateRule);
 selectGroup(intro,i=>{const [f,h,d,ip,n,r,y]=records[i];input.value=f;input.oninput();updateRule();all('li',strip).forEach((el,k)=>el.setAttribute('aria-current',[0,2,1][k]===i?'true':'false'));q('output',intro).innerHTML='<b class="factor4">'+['Single location','Unfamiliar device','High frequency · Five locations'][i]+'</b><strong>CSV · '+ (y?'Anomaly label · review':'Normal label')+'</strong><br>'+h+':00 · '+f+' failed attempts · '+n+' location(s) · request frequency '+r+'<br>New device '+(d?'yes':'no')+' · New IP '+(ip?'yes':'no')+'<p>'+['Few signals here call for review. A normal label is not proof of safety.','A new device without repeated failures may be an ordinary change.','High frequency and several locations warrant a closer look. Check context before acting.'][i]+'</p>Move the slider to test a separate five-failure rule. It does not rerun the forest.'})
}
if(id==='edupro'){
 intro.innerHTML='<h3>Did personalisation help?</h3><p>3,000 learners · 60 courses. Train on 7,992 transactions through 17 Oct 2025. Hold back 2,008 later transactions. Of 1,141 test learners, 350 lacked prior history, leaving 791 for comparison.</p>'+[['Precision@5 · popular',4.30],['Precision@5 · personalised',4.25],['HitRate@5 · popular',19.85],['HitRate@5 · personalised',20.10]].map(([t,v])=>'<label>'+t+' · '+v.toFixed(2)+'%<progress max="100" value="'+v+'"></progress></label>').join('')+'<p>Scale 0–100%.</p><p class="delta4"><strong>Popularity leads by 0.05 percentage points on Precision@5.</strong></p><p>Precision@5 is the average share of the five suggestions that were relevant. HitRate@5 is the share of learners with at least one relevant suggestion. The test excludes learners without earlier history.</p><p> Personalisation reached slightly more learners with at least one relevant course. Neither difference establishes statistical significance.</p><h3>Change the learner</h3><p>Illustrated examples, independent of the trained model.</p>'+steps(['New student','Python learner','Visual thinker'])+'<output role="status"></output>';
 selectGroup(intro,i=>q('output',intro).innerHTML='Popular · Python, Excel, SQL<br><strong>Personalised · '+['Python, Excel, SQL','Pandas, Python, SQL','Plotly, Design, Excel'][i]+'</strong><br>'+['No history yet. Use the general list.','Previously completed programming courses increase the weight of data tools.','Recent visualisation courses favour charts and design.'][i])
}
if(id==='esccholar'){
 intro.innerHTML='<h3>Try the exam workflow</h3><p>Follow one assessment from enrolment to a parent report. For the wider product, <a href="#academy-day">explore the academy day</a>.</p><p>The practice lab uses fictional records. The tour highlights the exam stages below.</p><a href="./#exam">Create a practice academy →</a>';
 const tourEl=block(intro,'');tourEl.id='tour3';tour(tourEl,['Start a fictional academy and enrol a demo learner.','Choose the subject and level. Check the paper against its answer sheet.','Check the hall ticket and match the candidate to the exam session.','Scan the sheet. Review ambiguous rolls and multiple marks.','Check the result and parent view. This tour sends no messages.'])
}
if(id==='council'){
 q('details',studio)?.remove();
 intro.innerHTML='<h3>Take the floor</h3><p>Scripted demonstration · no microphone or live model. Open the original app above to use its question editor.</p><label>Debate topic<select><option>Ship an exam update today?</option><option>Personalise a course shortlist?</option></select></label><div class="voice3">'+['Atlas','Ember','Nova'].map((n,i)=>'<span style="--c:'+['#2b52a5','#993529','#662b91'][i]+'">'+n+'</span>').join('')+'</div><button id="speak3">Start discussion</button><button id="cut3" disabled>Interrupt</button><button id="clear3">Restart</button><div role="log"></div>';
 const start=q('#speak3'),cut=q('#cut3'),topic=q('select',intro),log=q('[role=log]',intro);let turn=0,timer,cutIn=false;
 function stop(){clearTimeout(timer);timer=null;intro.classList.remove('playing4')}
 function reset(){stop();log.replaceChildren();turn=0;cutIn=false;cut.disabled=true;start.textContent='Start discussion';all('span',intro).forEach(s=>s.classList.remove('talk3'))}
 function next(){
 intro.classList.toggle('playing4',turn<3);
 const a=topic.selectedIndex,lines=a?['Try a small ranking experiment.','What if popular courses already perform better?',cutIn?'For new users, start with popularity and ask for interests.':'Compare both methods on later enrolments.','Keep the baseline until the ranking earns its place.']:['Release to one small class first.','What happens if the printed key changes?',cutIn?'With an exam tomorrow, freeze this version and test a copy.':'Print a proof and verify the key before enabling it.','Keep a rollback copy and review the proof with a teacher.'];
 all('span',intro).forEach((s,i)=>s.classList.toggle('talk3',i===turn));
 block(log,'<strong>'+['Atlas · Builder','Ember · Skeptic','Nova · Tutor','Summary'][turn]+'</strong> — '+lines[turn],'line3');
 all('.line3',log).forEach(x=>x.removeAttribute('aria-current'));log.lastChild.setAttribute('aria-current','true');
 log.lastChild.style.setProperty('--speaker',all('.voice3 span',intro)[turn]?.style.getPropertyValue('--c')||'var(--accent3)');reveal(log.lastChild);
 turn++;cut.disabled=cutIn||turn>2;start.textContent=turn===4?'Replay':'Pause';if(turn<4)timer=setTimeout(next,4000);else stop()
 }
 start.onclick=()=>{if(timer){stop();start.textContent='Resume';return}if(turn===4)reset();if(turn){intro.classList.add('playing4');timer=setTimeout(next,2200);start.textContent='Pause'}else next()};
 cut.onclick=()=>{stop();cutIn=true;turn=2;block(log,topic.selectedIndex?'You · What about new users?':'You · The exam is tomorrow.','line3 interrupt4');next()};
 q('#clear3').onclick=topic.onchange=reset;addEventListener('pagehide',reset);document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer)start.click()})
}
})();
