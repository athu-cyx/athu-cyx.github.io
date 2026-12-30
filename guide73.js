(()=>{
const $=id=>document.getElementById(id+'65'),thread=$('thread'),q=$('question'),gen=$('gen'),status=$('engine');
const facts=[
['atharva sawarkar who introduction about yourself kaun bio profile pune education college studies diploma rit qualification','Atharva Vijay Sawarkar is an AI/ML diploma student at RIT Polytechnic in Lohagaon, Pune. He co-founded Esccholar and builds Flutter software for academies.','#about'],
['hiring summary hire recruiter strengths role developer why resume career','Atharva combines Flutter product development at Esccholar with Python analytics and ML evaluation. Ask him how teacher feedback shaped the exam workflow or why EduPro’s simpler baseline won.','recruiter.html'],
['esccholar escholar academy built founder company flutter attendance paper generator omr scanning teachers exam kya banaya','Atharva co-founded Esccholar. His team builds academy software for CRM, admissions, batches, attendance, hostel allocation, fees, expenses and exams. Teachers share homework and schedules. Students and parents follow progress, and academies can sell courses through a separate mobile app.','esccholar.html'],
['sentinelx sentinel security detection threats rules forest fastapi','SentinelX compares rules with a Random Forest on synthetic security events. Explore 48 synthetic events and four critical alerts in a read-only guest dashboard. Try the replay and change the rule threshold.','sentinel-demo.html'],
['council voice debate speakers interruption','Project COUNCIL lets you follow three speakers and interrupt an AI debate by voice. Custom debates require an AI connection.','council.html'],
['nassau candy finance analytics dashboard profit margin sales','Nassau compares sales, costs and profit across 10,194 order lines using Python, pandas, Plotly and Streamlit. The dashboard helps distinguish high revenue from high margins.','nassau.html'],
['edupro learners recommendation courses model won winner results precision accuracy baseline','EduPro tested recommendations for 791 learners. The five most popular courses scored 4.30% precision@5 versus 4.25% for personalised picks. Popularity won by 0.05 percentage points.','edupro.html'],
['experience internships intern unified mentor skillected job work history','Atharva worked on data science and cybersecurity at SkillEcted. At Unified Mentor he analysed product margins and course recommendations. He also co-founded Esccholar.','#experience'],
['skills technology tech stack tools programming languages python machine learning','Atharva uses Flutter for app development, Python and pandas for analysis, scikit-learn for ML, FastAPI for APIs and Plotly with Streamlit for dashboards.','#skills'],
['certifications certificates aws credentials workshops training courses','His learning record includes AWS Academy Cloud Foundations, Cloud Practitioner Essentials, SkillEcted Data Science with AIML and TCS iON Communication Skills. Check the dates in his learning record.','#courses'],
['contact email mail reach phone mobile number connect baat','Email atharvasawarkar15@gmail.com or call +91 8080425402. For project enquiries, include your goal and timeline.','#contact'],
['projects portfolio show list work demos','Explore Esccholar for education software, SentinelX for security analytics, COUNCIL for conversational AI, Nassau for financial analytics and EduPro for recommendations.','#work'],
['github code repositories','Browse Atharva’s public repositories on GitHub.','https://github.com/athu-cyx'],
['linkedin social','See Atharva’s LinkedIn profile for his professional background.','https://www.linkedin.com/in/atharva-sawarkar-b94129424/']
];
const words=s=>s.toLowerCase().match(/[a-z0-9]+/g)||[];
const features=w=>new Set([w,w,w,...Array.from({length:w.length-2},(_,i)=>':'+w.slice(i,i+3))]);
const docs=facts.map(([s])=>words(s).map(features));
function match(s){
 let scores=docs.map(row=>words(s).filter(w=>w.length>2).reduce((sum,w)=>{
 const x=features(w);return sum+Math.max(...row.map(y=>{const sim=[...x].filter(z=>y.has(z)).length/Math.sqrt(x.size*y.size);return y.has(w)?1:sim>.57?sim:0}))
 },0));return Math.max(...scores)?scores.indexOf(Math.max(...scores)):-1
}
const endpoint='https://ask-atharva.atharvasawarkar15.workers.dev/';
const extra=[
['Atharva develops in Flutter and works with academy teams on day-to-day operations and assessment.','The office follows a lead through admission and batch placement. Staff manage attendance, rooms, leave and fees. Teachers assign work and publish reviewed exam results.','The team built exam tools alongside attendance and scheduling. Public performance figures aren’t listed.'],
['Random Forest and FastAPI.','SentinelX compares explicit rules and learned patterns on synthetic events. A rule gives a traceable reason for a flag. The model offers a second perspective.','The dataset is synthetic. It cannot establish real-world attack detection rates.'],
['Voice input and a three-speaker AI debate interface. The public case study does not name the model provider.','Start with a question, follow the speakers, then interrupt by voice to redirect the debate.','A custom debate requires an AI connection.'],
['Python, pandas, NumPy, Plotly and Streamlit.','The dashboard compares sales with costs across product lines, so a high-selling item with low margins is easier to spot.','The dataset contains 10,194 order lines.'],
['Python, pandas, scikit-learn, Plotly and Streamlit.','EduPro uses course information and learner activity to rank courses, then checks its top five against a popularity baseline.','Across 791 learners, popularity led 4.30% to 4.25% on precision@5. Next step: test each ranking signal separately.']
];
const box=$('ask'),voice=document.createElement('div');
voice.className='voiceLine';
voice.innerHTML='<button type="button" id="mic65">◉ Speak</button><select aria-label="Voice language" id="lang65"><option value="en-IN">English</option><option value="hi-IN">हिन्दी</option><option value="mr-IN">मराठी</option></select><button type="button" id="auto65" aria-pressed="false">Read aloud · off</button><button type="button" id="stop65" hidden>Stop</button>';
const info=document.createElement('div');info.className='notice66';info.setAttribute('role','status');box.after(voice,info);
const mic=$('mic'),lang=$('lang'),auto=$('auto'),stop=$('stop'),tts=window.speechSynthesis,SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec,read=false,last=-1,history=[],model,job,serial=0;
const LM=window.LanguageModel;
status.textContent='Local search · public facts';
async function enable(){try{gen.disabled=true;model=await LM.create();gen.hidden=true;status.textContent='On-device AI'}catch{info.textContent='Model unavailable. Local answers still work.'}finally{gen.disabled=false}}
gen.onclick=enable;
if(!endpoint&&LM)LM.availability().then(a=>{if(a==='available')enable();if(a==='downloadable'){gen.hidden=false;gen.textContent='Download browser AI (several GB possible)'}}).catch(()=>{});
if(endpoint)status.textContent='Cloudflare AI · recent messages sent for each reply';
let spoken=null,completed;
function phase(name){
 clearTimeout(completed);$('ask').closest('#ask').dataset.phase=name;if(name!=='speaking')document.querySelector('#ask').style.removeProperty('--sound');
 thread.setAttribute('aria-busy',String(name==='thinking'));
 if(name==='done')completed=setTimeout(()=>phase('idle'),1200)
}
phase('idle');

const Audio73=window.AudioContext||window.webkitAudioContext;
let audio73,source73,worker73,watch73,idle73,token73=0;
function unlock73(){
 if(!Audio73)return;
 try{
  audio73??=new Audio73();
  if(audio73.state==='suspended')audio73.resume().catch(()=>{});
 }catch{}
}
function release73(){
 clearTimeout(idle73);
 idle73=setTimeout(()=>{worker73?.terminate();worker73=null},90000)
}
function silence(){
 token73++;clearTimeout(watch73);
 if(spoken)phase('idle');
 spoken=null;tts?.cancel();
 if(source73){source73.onended=null;source73.stop();source73.disconnect();source73=null}
 if(worker73){worker73.onmessage=null;worker73.onerror=null;release73()}
 if(!job)stop.hidden=true;
 if(info.dataset.audio){info.textContent='';delete info.dataset.audio}
}
function speak(text){
 if(job||rec||!text.trim())return;
 silence();unlock73();
 const id=token73,active=()=>id===token73;
 const locale=/[\u0900-\u097f]/.test(text)?(lang.value==='mr-IN'?'mr-IN':'hi-IN'):'en-IN';
 text=text.replace(/https?:\/\/\S+/g,'link').replace(/[*#`]/g,' ').trim();
 const finish=()=>{
  if(!active())return;
  clearTimeout(watch73);spoken=null;source73?.disconnect();source73=null;stop.hidden=true;phase('done');release73();
  if(info.dataset.audio){info.textContent='';delete info.dataset.audio}
 };
 const fail=()=>{
  if(!active())return;
  silence();phase('error');info.textContent='Audio could not start. Tap Listen to retry or read the reply.';info.dataset.audio='1';
 };
 stop.hidden=false;spoken={};phase('thinking');
 let fallbackStarted=false;
 function fallback(){
  if(!active()||fallbackStarted)return;
  fallbackStarted=true;clearTimeout(watch73);tts?.cancel();
  if(!audio73)return fail();
  info.textContent='Preparing on-device voice…';info.dataset.audio='1';
  clearTimeout(idle73);
  try{
   worker73??=new Worker('speech73.js',{type:'module'});
   worker73.onerror=()=>{worker73?.terminate();worker73=null;fail()};
   worker73.onmessage=async({data})=>{
    if(data.id!==id||!active())return;
    if(data.error)return fail();
    try{
     const buf=await audio73.decodeAudioData(data.wave.buffer);
     if(!active())return;
     if(audio73.state!=='running')await audio73.resume();
     if(!active())return;
     clearTimeout(watch73);source73=audio73.createBufferSource();
     source73.buffer=buf;const meter=audio73.createAnalyser();meter.fftSize=256;source73.connect(meter);meter.connect(audio73.destination);
 const bins=new Uint8Array(meter.frequencyBinCount);
 function level(){if(!active()||!source73)return;meter.getByteFrequencyData(bins);document.querySelector('#ask').style.setProperty('--sound',Math.max(...bins)/255);requestAnimationFrame(level)}level();source73.onended=finish;
     source73.start();phase('speaking');info.textContent='Playing on-device voice';
    }catch{fail()}
   };
   watch73=setTimeout(fail,60000);
   worker73.postMessage({id,language:locale==='en-IN'?'en-us':locale.slice(0,2),text});
  }catch{fail()}
 }
 if(!tts||!window.SpeechSynthesisUtterance)return fallback();
 const voices=tts.getVoices?.()||[];
 const voice=voices.find(v=>v.lang===locale)||voices.find(v=>v.lang.slice(0,2)===locale.slice(0,2));
 if(voices.length&&!voice)return fallback();
 const parts=text.match(/[\s\S]{1,170}(?:\s+|$)|[\s\S]{1,170}/g)||[text];
 function next(){
  if(!active()||fallbackStarted)return;
  if(!parts.length)return finish();
  try{
   const u=new SpeechSynthesisUtterance(parts.shift());spoken=u;u.lang=voice?.lang||locale;if(voice)u.voice=voice;
   u.onstart=()=>{if(active()&&!fallbackStarted&&spoken===u){clearTimeout(watch73);phase('speaking')}};
   u.onend=()=>{if(active()&&!fallbackStarted&&spoken===u){clearTimeout(watch73);next()}};
   u.onerror=()=>{if(spoken===u)fallback()};
   watch73=setTimeout(fallback,3500);tts.speak(u)
  }catch{fallback()}
 }
 next()
}
function alignReply(p){
 requestAnimationFrame(()=>{
  if(!p.isConnected||!thread.contains(p))return;
  const rect=thread.getBoundingClientRect(),h=window.visualViewport?.height||innerHeight;
  const top=window.visualViewport?.offsetTop||0;
  if(rect.bottom<top||rect.top>top+h)return;
  thread.scrollTop+=p.getBoundingClientRect().top-rect.top;
  const bottom=box.getBoundingClientRect().bottom;
  const bar=$('clear').parentElement.getBoundingClientRect();
  const inset=(document.querySelector('header')?.offsetHeight||64)+12;
  const target=bottom-bar.top+inset+10<h||h>610?Math.min(bar.top,rect.top):rect.top;
  const delta=target-top-inset;
  if(delta<0||bottom>top+h-48)window.scrollBy({top:delta,behavior:'instant'});
 });
}
auto.hidden=!(tts||Audio73);auto.onclick=()=>{read=!read;if(read)unlock73();auto.setAttribute('aria-pressed',read);auto.textContent='Read aloud · '+(read?'on':'off');if(!read&&spoken)silence()};
if(!SR){mic.hidden=true;info.textContent='Use your keyboard microphone for dictation.'}
let analyserSession=0,stream3,context3;
function releaseMic3(){
 analyserSession++;stream3?.getTracks().forEach(t=>t.stop());stream3=null;
 context3?.close().catch(()=>{});context3=null;
 document.querySelector('#ask').style.removeProperty('--mic3')
}
async function showLevel3(current){
 if(!navigator.mediaDevices?.getUserMedia||!window.AudioContext||!meter3.checked)return;
 const token=++analyserSession;
 try{
 const capture=await navigator.mediaDevices.getUserMedia({audio:true});
 if(token!==analyserSession||rec!==current){capture.getTracks().forEach(t=>t.stop());return}
 stream3=capture;context3=new AudioContext();
 const node=context3.createAnalyser(),bins=new Uint8Array(128);node.fftSize=256;
 context3.createMediaStreamSource(capture).connect(node);
 function paint(){
 if(token!==analyserSession)return;
 node.getByteTimeDomainData(bins);
 const amplitude=Math.min(1,Math.max(...bins.map(x=>Math.abs(x-128)))/70);
 document.querySelector('#ask').style.setProperty('--mic3',amplitude);
 requestAnimationFrame(paint)
 }paint()
 }catch{if(token===analyserSession)releaseMic3()}
}
const meter3=document.createElement('input');meter3.type='checkbox';
if(SR&&navigator.mediaDevices?.getUserMedia&&window.AudioContext){
 const lab=document.createElement('label');lab.className='meter3';lab.append(meter3,' Visualise mic level locally while speaking');info.after(lab);
 meter3.onchange=()=>{if(!meter3.checked)releaseMic3()}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){releaseMic3();if(rec)try{rec.abort()}catch{}}});
mic.onclick=()=>{
 if(job)return;
 if(rec){releaseMic3();try{rec.stop()}catch{rec?.onend()}return}
 silence();let r;try{r=new SR()}catch{info.textContent='Use keyboard dictation.';return}rec=r;r.lang=lang.value;r.interimResults=false;
 let failed=false;
 r.onaudiostart=()=>{if(rec===r)phase('listening')};
 r.onspeechstart=()=>{if(rec===r)phase('speech')};
 r.onspeechend=()=>{if(rec===r)phase('listening')};
 r.onresult=e=>{if(rec===r){q.value=e.results[0][0].transcript.slice(0,260);info.textContent='Review your question and tap ↑ to send.';q.focus()}};
 r.onerror=()=>{if(rec!==r)return;releaseMic3();failed=true;phase('error');info.textContent='Check microphone permission or use keyboard dictation.'};
 r.onend=()=>{if(rec===r){releaseMic3();if(!failed)phase('idle');rec=null;mic.textContent='◉ Speak';mic.setAttribute('aria-pressed',false);if(info.textContent==='Listening…')info.textContent=''}};
 try{r.start();showLevel3(r);mic.textContent='Finish';mic.setAttribute('aria-pressed',true);info.textContent='Listening…'}catch{r.onerror();r.onend()}
};
function say(text,mine=false){const p=document.createElement('p');if(mine)p.className='mine';p.textContent=text;thread.append(p);thread.scrollTop=thread.scrollHeight;return p}
function cancel(){releaseMic3();phase('idle');serial++;job?.abort();job=null;silence();mic.disabled=box.querySelector('button').disabled=false;thread.querySelector('[data-wait]')?.remove();if(rec){const current=rec;current.onend();try{current.abort()}catch{}}}
stop.onclick=()=>{const waiting=!!job;cancel();if(waiting)status.textContent='Request stopped'};
const names=['Esccholar','SentinelX','COUNCIL','Nassau','EduPro'];
// Answer specific product questions from the public case study, even offline.
const academyFacts=[
 [/hostel|room|bed allocation|warden|leave approval/i,'Residential batches have a hostel and room hierarchy. Staff allocate beds, review room entry and exit logs, handle leave requests and check hostel reports.',2],
 [/fee[s]?\b|expense|finance|payment/i,'Staff can preview student matches before linking a fee group. They can also manage local fees, record expenses by category and date, and download expense reports.',3],
 [/attendance|biometric|face recognition/i,'There are separate student and staff attendance views, each with machine and manual records. Staff can review individual student and hostel reports separately.',2],
 [/crm|admission|enrol|register student|leads?\b/i,'The CRM tracks enquiries by status. Staff review pending admission forms, register students, update the directory by CSV and organise batches.',1],
 [/hall ticket|exam cent|exam entry/i,'Each batch can have a hall ticket template with a centre, address, reporting time and entry deadline. Staff preview the ticket and can export exam attendance.',6],
 [/omr|scan|double mark/i,'A generated paper has an A4 OMR template. Staff create a linked exam batch and upload PNG, JPEG or PDF scans. Uncertain rolls and multiple marks go to review before results are published.',7],
 [/paper generator|question paper|shuffle/i,'Teachers can select a full exam, subjects or chapters, set question counts and difficulty, shuffle sets and options, and review one or two column layouts before printing.',5],
 [/homework|announcement|schedule|timetable|notification/i,'Teachers publish the daily schedule, assign homework and share announcements. The platform also includes notifications and free demo tests.',2],
 [/course|parent|student app|leaderboard/i,'A separate mobile app lets academies sell courses. Students and parents can follow attendance and test progress. Staff can review leaderboard rankings and export them as CSV.',4]
];
async function ask(text){
 const s=text.trim();if(!s||job)return;cancel();q.value='';info.textContent='';say(s,true);
 if(/cloud\s*shift/i.test(s)){last=-1;const reply=say('CloudShift replays cloud incidents in your browser. The Results day simulation improved from 79.06% to 96.92% completed at a modelled $302 per month. ');const a=document.createElement('a');a.href='cloudshift.html';a.textContent='Explore CloudShift ↗';reply.append(a);alignReply(reply);return}
 const ix=[/esc+h?olar|escholar|paper generator|omr|स्कॉलर/i,/sentinel|सेंटिनेल/i,/council|काउंसिल/i,/nassau|candy|नासाउ/i,/edupro|edu pro|एडुप्रो/i].findIndex(re=>re.test(s));
 let i=ix>=0?ix+2:match(s);
 const type=/stack|tech|tools|built with|language|framework|use ki|टेक|तकनीक/i.test(s)?0:/result|metric|accuracy|score|won|limitations|कितने|रिजल्ट/i.test(s)?2:/how|work|more|explain|detail|flow|kaise|aur bata|कैसे|अधिक/i.test(s)?1:-1;
 if(ix<0&&last>=2&&last<=6&&(type>=0||/^(it|link|source|isme|iska|usme|उस|इस)/i.test(s))&&!/intern|contact|all projects|education|experience|skills|certificat/i.test(s))i=last;
 if(ix<0&&last>=2&&last<=6&&/^(why\b|what about (it|that)|and (why|then)|tell me more|क्यों|और बताओ|kyu\b|kyun\b)/i.test(s)&&!/(contact|education|hire|atharva|resume|skills|intern|other projects)/i.test(s))i=last;
 const topicFact=academyFacts.find(row=>row[0].test(s));
 if(ix<0&&topicFact&&(last===2||/hostel|hall ticket|academy|admissions?|fee management/i.test(s)))i=2;
 const productFact=i===2&&topicFact&&!/compare|versus|why|tech stack|framework|how many|pricing|price|cost|who|when did/i.test(s);
 if(i>=0)last=i;
 const project=i>=2&&i<=6;
 let reply=project&&type>=0?(extra[i-2][type].startsWith(names[i-2])?'':names[i-2]+' · ')+extra[i-2][type]:facts[i]?.[1]||'Try a question about Atharva’s projects, internships, skills or education.';
 const p=say('Thinking…');phase('thinking');p.dataset.wait='';alignReply(p);const id=serial;job=new AbortController();status.textContent='Contacting Cloudflare AI…';const signal=job.signal;stop.hidden=false;mic.disabled=box.querySelector('button').disabled=true;
 const timer=setTimeout(()=>{if(id===serial)job?.abort()},32000);
 try{
 if(i===2&&/^(what did you build at esccholar|what is esccholar|tell me about esccholar|esccholar)[?.!]*$/i.test(s)){reply=facts[2][1];status.textContent='Esccholar · Product notes'}
 else if(productFact){reply='Esccholar · '+topicFact[1];status.textContent='Esccholar · Product notes'}
 else if(endpoint){
 const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:(s.length<212 && !/[\u0900-\u097f]|\b(kya|kaise|bata|hai|ka|mein|usme|iska|aur|bhai|kis|kya|ki|karo|hinglish|hindi|marathi)\b/i.test(s) ? 'Answer in English. '+s : s),history:history.slice(-6),topic:project?names[i-2]:''}),signal});
 if(!res.ok)throw Error();const data=await res.json();if(serial!==id)return;if(!data.answer)throw Error();reply=data.answer;status.textContent='Cloudflare AI · recent messages sent for each reply'
 }else if(model){const session=await model.clone();try{reply=await session.prompt('Answer only about Atharva from this evidence. Avoid invented details. Evidence: '+JSON.stringify([facts[i],extra[i-2]])+' Recent conversation: '+JSON.stringify(history.slice(-4))+' Question: '+s,{signal})}finally{session.destroy()}}
 }catch{if(id===serial){status.textContent='Local profile facts';info.textContent='AI unavailable · showing local profile facts.'}}finally{clearTimeout(timer)}
 if(id!==serial)return;job=null;stop.hidden=true;mic.disabled=box.querySelector('button').disabled=false;phase(status.textContent==='Local profile facts'?'error':'done');delete p.dataset.wait;p.textContent=reply+'\n';
 if(status.textContent!=='Local profile facts')history.push({role:'user',content:s},{role:'assistant',content:reply});history=history.slice(-6);
 if(facts[i]){const a=document.createElement('a');a.href=facts[i][2]+(productFact?'#section-'+topicFact[2]:'');a.textContent='Related page ↗︎';p.append(a)}
 if(tts||Audio73){const b=document.createElement('button');b.className='listen';b.textContent='▶︎ Listen';b.onclick=()=>speak(reply);p.append(b)}
 if(i===2)$('prompts').innerHTML='<button>Hostel operations?</button><button>Fees and expenses?</button><button>OMR workflow?</button><button>All projects</button>';
 else if(!project)$('prompts').innerHTML=initial;else $('prompts').innerHTML='<button>Tech stack?</button><button>How does it work?</button><button>Results?</button><button>All projects</button>';
 const copy=document.createElement('button');copy.textContent='Copy answer';copy.className='listen';
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(reply);copy.textContent='Copied';setTimeout(()=>copy.textContent='Copy answer',1800)}
 catch{const range=document.createRange();range.selectNodeContents(p.firstChild);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);info.textContent='Answer selected. Use Copy on your device.'}};
 p.append(copy);
 if(status.textContent==='Local profile facts'){
 const retry=document.createElement('button');retry.className='listen';retry.textContent='Retry AI';
 retry.onclick=()=>{if(!job)ask(s)};p.append(retry)}
 if(i===6||i===3){const proof=document.createElement('a');proof.textContent='Evidence ↗';proof.href='https://github.com/athu-cyx/'+(i===6?'EduPro-Intelligence/blob/main/reports/evaluation/evaluation_metrics.json':'sentinelx/blob/main/docs/SentinelX-Release.md');p.append(proof)}
 alignReply(p);if(read)speak(reply)
}
const initial=$('prompts').innerHTML;
box.onsubmit=e=>{e.preventDefault();ask(q.value)};
$('prompts').onclick=e=>{if(e.target.matches('button'))ask(e.target.textContent)};
$('clear').onclick=()=>{cancel();history=[];last=-1;thread.replaceChildren();$('prompts').innerHTML=initial;info.textContent='';q.value='';q.focus()};
window.addEventListener('pagehide',cancel);
})();

// Ask Atharva • visual layer
(()=>{
 const root=document.getElementById('ask'), get=s=>root.querySelector(s);
 const head=get('h2'),thread=get('#thread65'),prompts=get('#prompts65'),mic=get('#mic65');
 thread.replaceChildren();
 get('#question65').placeholder='Ask about Atharva…';
 get('small').innerHTML='<span class="bars" aria-hidden="true">'+[7,15,22,12,18,8].map((h,i)=>'<b style="--h:'+h+'px;--d:-'+i*.32+'s"></b>').join('')+'</span> PORTFOLIO AI';
 head.insertAdjacentHTML('afterend','<p class="lead">Curious about a project? Ask how I built it, what worked, or what I’d change.</p>');
 get('details').insertAdjacentHTML('beforebegin','<p class="privacy">Cloudflare AI receives your question and up to three recent exchanges. Keep personal details private.</p>');
 const modelQuestion='Which EduPro model won?';
 function decorate(){
  [...prompts.children].forEach((b,i)=>{
   if(b.querySelector('svg'))return;
   if(b.textContent==='Which model won?')b.textContent=modelQuestion;
   b.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" style="pointer-events:none"><path d="M5 19 19 5M5 5h14v14"/></svg>');
  });
 }
 decorate(); new MutationObserver(decorate).observe(prompts,{childList:true});
 function activity(){
  root.classList.toggle('talking',!!thread.children.length);
  root.classList.toggle('busy',!!get('[data-wait]')||mic.getAttribute('aria-pressed')==='true');
 }
 const state=new MutationObserver(activity);
 state.observe(thread,{subtree:true,childList:true,attributeFilter:['data-wait']});
 state.observe(mic,{attributeFilter:['aria-pressed']});
 // Build decorative artwork once, just before the assistant enters the viewport.
 const prepare=new IntersectionObserver((entries,io)=>{
 if(!entries.some(e=>e.isIntersecting))return;
 io.disconnect();
 const signal=document.createElement('div');signal.className='signal';signal.ariaHidden='true';
 signal.innerHTML='<svg viewBox="0 0 1400 400" preserveAspectRatio="none"><defs><linearGradient id="aurA"><stop stop-color="#6cbbff"/><stop offset=".19" stop-color="#965dfa"/><stop offset=".73" stop-color="#7251fa"/><stop offset="1" stop-color="#e480fa"/></linearGradient></defs><g stroke="url(#aurA)">'+Array.from({length:34},(_,i)=>'<path opacity="'+(i%8?.33:.88)+'"/>').join('')+'</g></svg>';
 root.prepend(signal);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'), group=signal.querySelector('svg');
 // Fixed vector geometry. Only the composited layer moves.
 [...signal.querySelectorAll('path')].forEach((line,i)=>{
 const v=i-16;
 line.setAttribute('d','M-5 '+(170+v*5)+' C 155 '+(448-v*9)+' 224 '+(-130+v*12)+' 463 '+(190+v*3)+' S 895 '+(400-v*8)+' 1010 '+(171+v*4)+' S 1260 '+(401-v*13)+' 1410 '+(127+v*4))
 });
 get('small').insertAdjacentHTML('afterbegin','<span aria-hidden="true" class="orb71"></span>');
 let on=false,scheduled=0,x=0,y=0;
 function quiet(){return reduce.matches||document.body.classList.contains('still')}
 function update(){
  scheduled=0;
  if(!on||document.hidden||quiet())return;
  const p=Math.max(-1,Math.min(1,root.getBoundingClientRect().top/innerHeight));
  group.style.translate=x*16+'px '+(y*10+p*34)+'px';
  head.style.setProperty('--flare',50+x*43+p*30+'%');
 }
 function queue(){if(!scheduled&&on&&!quiet())scheduled=requestAnimationFrame(update)}
 root.addEventListener('pointermove',e=>{if(e.pointerType!=='touch'){x=e.clientX/innerWidth*2-1;y=e.clientY/innerHeight*2-1;queue()}},{passive:true});
 root.addEventListener('pointerleave',()=>{x=y=0;queue()});
 addEventListener('scroll',queue,{passive:true});
 new IntersectionObserver(es=>{on=es.at(-1).isIntersecting;root.classList.toggle('live71',on);queue()}).observe(root);
 // Each element reveals on arrival in either direction. Returning to an active chat never hides text.
 const visible=new Set(),anim=new WeakMap();
 const reveal=new IntersectionObserver(entries=>{
  let i=0;
  for(const e of entries){
   const el=e.target;
   if(!e.isIntersecting){visible.delete(el);continue}
   if(visible.has(el))continue;visible.add(el);
   if(quiet()||el.contains(document.activeElement)||!el.animate)continue;
   anim.get(el)?.cancel();
   const from=e.boundingClientRect.top<innerHeight*.25?-18:24;
   anim.set(el,el.animate([{opacity:.16,translate:'0 '+from+'px'},{opacity:1,translate:'0 0'}],{duration:580,delay:i++*42,easing:'cubic-bezier(.19,1,.33,1)',fill:'backwards'}))
  }
 },{rootMargin:'-64px 0px -6% 0px'});
 [get('small'),head,get('.lead'),prompts,get('#ask65'),get('.voiceLine'),get('.privacy')].forEach(el=>reveal.observe(el));
 document.addEventListener('visibilitychange',queue);
 },{rootMargin:'850px 0px'});
 prepare.observe(root);
 window.visualViewport?.addEventListener('resize',()=>{if(document.activeElement===get('#question65')&&window.visualViewport.height<innerHeight*.8)get('#ask65').scrollIntoView({block:'nearest'})});
})();
