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
 root.innerHTML=`
 <div class="dayIntro"><small>Esccholar &nbsp; / &nbsp; An illustrative student journey</small>
 <h2>A day at <em>the academy.</em></h2>
 <p>Follow Mira from the admissions desk to her first results. Scroll through the day or jump to a moment.</p>
 <a href="#engineering">Try the interactive exam walkthrough ↓</a></div>
 <div class="dayTrack">
 <div class="dayRail">
 <div class="dayDial" aria-hidden="true"><svg viewBox="0 0 100 100" fill="none" stroke="currentColor">
 <circle cx="50" cy="50" r="47" stroke-dasharray="1 3.92" stroke-width="4" opacity=".5"/>
 <circle class="elapsed" cx="50" cy="50" r="41" pathLength="1" stroke-dasharray="1" stroke-width="2" transform="rotate(-90 50 50)"/>
 <path class="hours" d="M50 50V28" stroke-width="4"/><path class="minutes" d="M50 54V16" stroke-width="2"/><circle cx="50" cy="50" r="3" fill="white"/></svg>
 <time>08:00</time></div>
 <nav aria-label="Moments in the academy day">${stages.map(([t,name],i)=>`<a href="#moment-${i+1}">${name}</a>`).join('')}</nav>
 <select aria-label="Jump to a moment">${stages.map(([t,name],i)=>`<option value="${i}">${t} · ${name}</option>`).join('')}</select>
 <div class="dayBtns"><button aria-label="Previous moment">←</button><button aria-label="Next moment">→</button></div>
 </div>
 <div class="dayRoute">${stages.map(([time,name,title,text,a,b,c,label,n],i)=>`
 <div id="moment-${i+1}" class="moment" tabindex="-1">
 <small>${time} &nbsp; / &nbsp; ${name}</small><h3>${title}</h3><p>${text}</p>
 <div class="daySteps">${[a,b,c].map(x=>`<span>${x}</span>`).join('')}</div>
 <a href="#section-${n}">${label} ↓</a>${i===5?' <a href="#section-6">Hall tickets ↓</a>':''}
 </div>`).join('')}</div></div>
 <a href="#academy-day">↑ Back to morning</a> · <a href="#engineering">Exam walkthrough ↓</a>`;
 root.hidden=false;
 const find=s=>root.querySelector(s),rail=find('.dayRail'),select=find('select'),items=[...root.querySelectorAll('.moment')],anchors=[...rail.querySelectorAll('a')];
 let current=-1,queued=false;
 function go(i){items[(i+items.length)%items.length].scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}
 select.onchange=()=>go(+select.value);
 rail.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>go(current+(i?1:-1)));
 function draw(){
 queued=false;
 const h=innerHeight,rect=root.getBoundingClientRect();
 if(rect.top>h||rect.bottom<0)return;
 const pos=items.map(x=>x.getBoundingClientRect().top);
 const threshold=Math.min(h*.5,Math.max(205,h*.35));
 let i=0;while(i<6&&pos[i+1]<=threshold)i++;
 const f=i===6?0:Math.max(0,(threshold-pos[i])/(pos[i+1]-pos[i]));
 const minutes=[480,540,630,720,840,960,1080,1080],m=minutes[i]+f*(minutes[i+1]-minutes[i]);
 find('.hours').style.transform='rotate('+m/2+'deg)';
 find('.minutes').style.transform='rotate('+m*6+'deg)';
 find('.elapsed').style.strokeDashoffset=1-(m-480)/600;
 find('.dayRoute').style.setProperty('--travel',Math.max(0,threshold-pos[0])+'px');
 if(i===current)return;
 current=i;
 items.forEach((x,j)=>{x.classList.toggle('now',i===j);anchors[j].setAttribute('aria-current',i===j?'step':'false')});
 select.selectedIndex=i;
 find('time').textContent=stages[i][0];
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(draw)}}
 for(const e of ['scroll','resize','pageshow'])addEventListener(e,schedule,{passive:true});
 new ResizeObserver(schedule).observe(root);
 draw();
})();
