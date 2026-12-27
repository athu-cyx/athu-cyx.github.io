(()=>{
const opening=$('#opening');
let fallback;
function dismiss(){clearTimeout(fallback);opening.hidden=true}
function begin(){
  clearTimeout(fallback);
  opening.hidden=false;
  fallback=setTimeout(dismiss,3200);
}
opening.onclick=dismiss;
opening.onanimationend=e=>{if(e.target===opening)dismiss()};
if(paused|| (location.hash && location.hash!=='#intro' && sectionsAtStart()))dismiss();else begin();
function sectionsAtStart(){return !!document.getElementById(location.hash.slice(1))}
addEventListener('scroll',()=>{if(scrollY>8)dismiss()},{passive:true});
$('#replay').onclick=()=>{if(!paused)begin()};
const sections=[...document.querySelectorAll('main>section,#intro')].filter(el=>el.id);
const rail=$('#rail');
const glyphs={
 activity:['AI Playground','M10 3Q10 12 2 12Q10 12 10 21Q10 12 18 12Q10 12 10 3Z M19 2V8M16 5H22 M19 16V22M16 19H22'],
 intro:['Home','M3 11 12 3l9 8v10h-6v-7H9v7H3Z'],
 about:['About','M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21a8 7 0 0 1 16 0'],
 work:['Work','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'],
 skills:['Skills','m7 6-5 6 5 6m10-12 5 6-5 6M14 3l-4 18'],
 experience:['Experience','M3 7h18v13H3z M8 7V4h8v3 M3 12q9 4 18 0 M12 12v4'],
 notes:['Notes','M4 3h16v12l-6 6H4z M14 21v-6h6 M8 8h8M8 12h4'],
 feedback:['Comments','M3 4h18v13H9l-6 4z M7 9h10M7 13h6'],
 contact:['Contact','M2 11 22 2l-8 20-3-8z M11 14 22 2']
};
const links=sections.map((el,i)=>{
 const a=document.createElement('a'),[label,path]=glyphs[el.id];
 a.href='#'+el.id;
 a.setAttribute('aria-label',label);
 a.innerHTML='<span><b>0'+(i+1)+'</b>'+label+'</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
 rail.append(a);
 return a;
});
let selected=-1;
function track(){
 let i=0;
 sections.forEach((s,n)=>{if(s.getBoundingClientRect().top<=innerHeight*.42)i=n});
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)i=sections.length-1;
 if(i===selected)return;
 selected=i;
 rail.style.setProperty('--slot',i);
 links.forEach((a,n)=>{
  if(i===n)a.setAttribute('aria-current','location');
  else a.removeAttribute('aria-current');
 });
}
addEventListener('scroll',track,{passive:true});
addEventListener('resize',track);
new ResizeObserver(track).observe(document.querySelector('main'));
track();
const note=$('#note'),reply=$('#reply');
note.oninput=()=>note.setCustomValidity('');
$('#comment').onsubmit=e=>{
 e.preventDefault();
 if(!note.value.trim()){note.setCustomValidity('Write a note first.');note.reportValidity();return}
 location.href=$('#contact a[href^="mailto:"]').href+'?subject=Portfolio%20feedback&body='+encodeURIComponent(note.value.trim());
 reply.textContent='If no email app opens, copy your note and use the address below.'
};
$('#copyNote').onclick=async()=>{
 if(!note.value.trim()){note.focus();return}
 try{await navigator.clipboard.writeText(note.value);reply.textContent='Note copied.'}
 catch{note.select();reply.textContent='Select Copy to save the highlighted text.'}
};
})();
