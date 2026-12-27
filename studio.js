const root=document.documentElement,theme=$('#theme'),intro=$('#intro'),hero=$('#hero'),photo=$('.portrait'),bio=$('.story'),nameBlock=$('.identity');
function setTheme(dark){
 root.classList.toggle('dark',dark);
 theme.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
 try{localStorage.setItem('atharva-mode',dark?'dark':'light')}catch{}
}
try{setTheme(localStorage.getItem('atharva-mode')!=='light')}catch{}
theme.onclick=()=>setTheme(!root.classList.contains('dark'));
const clock=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'Asia/Kolkata'});
function tick(){$('#clock').textContent='PUNE  /  '+clock.format(new Date())+' IST'}
tick();setInterval(tick,1000);
const smooth=n=>{let v=clamp(n);return v*v*(3-2*v)};
let scrollPhase=0,focusX=.5,aim=.5;
function arrange(){
 const distance=Math.max(1,intro.offsetHeight-hero.offsetHeight);
 const p=paused?0:smooth((hero.getBoundingClientRect().top-intro.getBoundingClientRect().top)/(distance*.92));
 scrollPhase=p;
 photo.style.setProperty('--left',(74-49*p)+'%');
 photo.style.setProperty('--top',(70-50*p)+'%');
 photo.style.setProperty('--size',gentle?1:1-Math.sin(p*Math.PI)*.23-.1*p);
 photo.style.setProperty('--zoom',1.08+.09*p);
 const v=smooth(p/.39),w=smooth((p-.6)/.4);
 if(gentle){
   photo.style.opacity=String(.4+.6*Math.abs(1-2*p));
   photo.style.setProperty('--left',p<.5?'74%':'25%');
   photo.style.setProperty('--top',p<.5?'70%':'20%');
   photo.style.setProperty('--zoom','1.08');
 }
 nameBlock.style.setProperty('--alpha',1-v);nameBlock.style.setProperty('--shift',(gentle?0:-v*48)+'%');
 bio.style.setProperty('--alpha',w);bio.style.setProperty('--shift',(gentle?0:(1-w)*48)+'%');
 bio.inert=!paused&&w<.25;nameBlock.inert=v>.75;
 document.querySelectorAll('nav a').forEach(a=>{
 const box=$(a.hash).getBoundingClientRect();
 if(box.top<innerHeight*.42&&box.bottom>innerHeight*.42)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
 });
}
addEventListener('scroll',arrange,{passive:true});addEventListener('resize',arrange);
motion.addEventListener('click',arrange);
arrange();
const examples=[
 ['Python · scikit-learn','Machine learning','I compare recommendation models against a simple popularity ranking and use Random Forest to score unusual activity.'],
 ['Flutter · React · TypeScript · Git','App development','I build mobile and web workflows for teachers to assemble exams and manage courses.'],
 ['Python · pandas · NumPy · EDA · Matplotlib · Seaborn · Plotly · Streamlit','Data analytics','I build interactive dashboards to show where sales volume and profit margins tell different stories.'],
 ['Kali Linux · Wireshark · Nmap · Burp Suite · OWASP','Cybersecurity','My cybersecurity training covers network and information security, SOC operations, incident response, vulnerability assessment, ethical hacking and penetration testing. I run SentinelX locally to rank events in synthetic logs.'],
 ['AWS · CloudFormation · IAM · Networking','Cloud computing','I’ve studied AWS global infrastructure, core cloud services and cloud security. For an academy app, one practical question is which student records each staff role should be able to access.'],
 ['LLMs · Claude · Prompt engineering · AI-assisted coding','Generative AI','In COUNCIL, I use distinct roles to give each AI voice a reason to challenge the others. I also use AI tools while developing software.'],
 ['Product strategy · Innovation management · Business communication · Presentation skills','Product leadership','As a co-founder, I turn conversations with academy staff into priorities for our SaaS product and explain those decisions to the team.']
];
const options=[...document.querySelectorAll('#choices button')];
function choose(i){
 const [tools,title,summary]=examples[i];
 options.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 $('#details').innerHTML='<div><small>'+tools+'</small><h3>'+title+'</h3><p>'+summary+'</p></div>';
 if(i===3)$('#details div').insertAdjacentHTML('beforeend','<a href="https://github.com/athu-cyx/sentinelx" target="_blank" rel="noopener">SentinelX on GitHub ↗</a>');
}
options.forEach((b,i)=>b.onclick=()=>choose(i));choose(0);
