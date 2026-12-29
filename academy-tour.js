(()=>{
 const root=document.querySelector('#academy-day');
 const stages=[
 ['08:00','Admissions','A new enquiry','The office reviews a pending application, then registers Mira in the student directory and places her in the morning batch.','CRM lead','Admission form','Morning batch','How admissions work',1],
 ['09:00','Attendance','Who made it to class?','Mira appears in the machine attendance report. The teacher checks the manual register for anyone missed. Staff have a separate attendance view.','Machine log','Manual check','Student report','Explore daily operations',2],
 ['10:30','Hostel','A room for Mira','The warden selects the residential batch and assigns a bed. A leave request can then be checked alongside room entry and exit logs.','Hostel A','Room 12','Bed 04','Explore hostel operations',2],
 ['12:00','Finance','Check before linking','The office previews the matches for a hostel fee group. A separate expense report tracks the cost of room repairs by date and category.','Fee group','Match preview','Linked student','See office tools',3],
 ['14:00','Learning','After the lesson','The teacher assigns homework and publishes tomorrow’s schedule. The academy can also offer a free demo test and sell a course in its mobile app.','Class schedule','Homework','Practice test','Explore the apps',4],
 ['16:00','Exam desk','One test, two sets','The teacher picks chapters, checks the difficulty and prints shuffled sets. The office previews the batch hall ticket with its reporting time and centre.','Chapter mix','Paper sets','Hall ticket','See the print workflow',5],
 ['18:00','Results','Two bubbles, one question','A scan shows two marks in one row. The reviewer inspects the original sheet before releasing scores. Mira and her parents can follow her progress.','Scan batch','Flag review','Publication','See the OMR review',7]
 ];
 const jump=document.querySelector('.cover .links a[href="#engineering"]');
 if(jump){jump.href='#academy-day';jump.textContent='Explore the academy ↓'}
 root.innerHTML='<div class="dayLabel">Esccholar &nbsp; / &nbsp; Product walkthrough</div><h2>A day at <em>the academy.</em></h2><p class="dayHint">Follow Mira through seven workflows. This is a fictional student and schedule.</p><div class="dayChoices" role="group" aria-label="Academy workflows"></div><div class="dayScene" aria-live="polite" aria-atomic="true"><div class="dayClock"><time></time><span></span></div><div><h3></h3><p></p><ol></ol><a></a></div></div><div class="dayEnd"><span></span><button type="button">Next chapter →</button></div>';
 const q=s=>root.querySelector(s),scene=q('.dayScene'),choices=q('.dayChoices'),next=q('.dayEnd button');
 let index=0;
 const buttons=stages.map((row,i)=>{
   const b=document.createElement('button');b.type='button';b.textContent=row[1];b.onclick=()=>{
     select(i);
     if(innerWidth<741&&scene.getBoundingClientRect().bottom>innerHeight+80)
       scene.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
   };choices.append(b);return b
 });
 function select(i){
   index=i;
   const [time,team,title,story,a,b,c,label,chapter]=stages[i];
   buttons.forEach((button,j)=>button.setAttribute('aria-pressed',String(i===j)));
   q('time').textContent=time;q('.dayClock span').textContent=team;
   q('h3').textContent=title;q('.dayScene p').textContent=story;
   q('ol').replaceChildren(...[a,b,c].map(s=>{const item=document.createElement('li');item.textContent=s;return item}));
   q('a').textContent=label+' ↓';q('a').href='#section-'+chapter;
   q('.dayEnd span').textContent='0'+(i+1)+' / 07';next.textContent=i===6?'Start again ↺':'Next · '+stages[i+1][1]+' →';
   root.style.setProperty('--day',((i+8)*30-90)+'deg');
   if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&scene.animate){
     scene.getAnimations().forEach(a=>a.cancel());
     scene.animate([{opacity:.65,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:360,easing:'ease-out'})
   }
 }
 next.onclick=()=>{select((index+1)%stages.length);if(scene.getBoundingClientRect().top<65)scene.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})};
 select(0);root.hidden=false;
})();
