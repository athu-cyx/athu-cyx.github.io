(()=>{
 const lanes=[...document.querySelectorAll('.lanes button')], names=lanes.map(b=>b.textContent);
 const ball=$('#ball'), keeper=$('#keeper'), scout=$('#scout'), restart=$('#newGame'), verdict=$('#verdict');
 let kick,busy,timer,combo,best,spent;
 const marks=Array.from({length:7},()=>$('.rounds').appendChild(document.createElement('span')));
 function start(){
   clearTimeout(timer);
   [ball,keeper].forEach(el=>el.getAnimations?.().forEach(a=>a.cancel()));
   kick=createMatch();busy=spent=false;combo=best=0;
   $('.arena').removeAttribute('data-result');
   marks.forEach(m=>{m.textContent='·';m.className=''});
   lanes.forEach(b=>{b.disabled=false;b.className=''});
   $('#turn').textContent='Shot 1 / 7';
   $('#human').textContent=$('#cpu').textContent=0;
   verdict.textContent='Pick your lane to kick off.';
   $('#streak').textContent='Target 5';
   scout.disabled=false;scout.textContent='◎ Scout ×1';restart.textContent='Restart';
 }
 scout.onclick=()=>{
   if(spent||busy)return;
   spent=scout.disabled=true;scout.textContent='Used';
   lanes[kick.scout()].className='guarded';
   verdict.textContent='Keeper going '+names[kick.scout()].toLowerCase()+'! Aim elsewhere.';
 };
 function shoot(i){
   if(busy)return;
   const result=kick(i);if(!result)return;
   const {guess,points,count,hit}=result;
   busy=true;scout.disabled=true;
   const done=count===7;
   lanes.forEach(b=>b.className='');
   verdict.textContent='Taking the shot…';
   function settle(){
     busy=false;
     combo=hit?0:combo+1;best=Math.max(best,combo);
     $('.arena').dataset.result=hit?'ai':'you';
     marks[count-1].textContent=hit?'×':'✓';marks[count-1].className=hit?'save':'goal';
     $('#human').textContent=points;$('#cpu').textContent=count-points;
     $('#turn').textContent=done?'Full time':'Shot '+(count+1)+' / 7';
     $('#streak').textContent=done?'Best ×'+best:'Streak ×'+combo;
     verdict.textContent=done?(points===7?'Perfect game!':points>=5?'You win!':'Keeper wins!')+' '+points+' goals from 7.':
       (hit?'Saved!':'GOAL!')+' Keeper went '+names[guess].toLowerCase()+'.';
     scout.disabled=spent||done;
     if(done){lanes.forEach(b=>b.disabled=true);restart.textContent='Rematch';restart.focus({preventScroll:true})}
   }
   if(paused||!ball.animate){settle();return}
   const dive='translate('+(guess-1)*145+'px,-29px) rotate('+(guess-1)*54+'deg)';
   const target='translate('+(i-1)*145+'px,-161px) scale(.53) rotate(300deg)';
   keeper.animate([{transform:'none'}, {transform:dive,offset:.53},{transform:dive,offset:.76},{transform:'none'}],{duration:760,easing:'ease-in-out'});
   ball.animate([{transform:'none'}, {transform:'translate('+(i-1)*93+'px,-127px) scale(.8) rotate(180deg)',offset:.32},{transform:target,offset:.56},{transform:hit?'translate('+(i-1)*110+'px,-32px) scale(.9)':target,opacity:0}],{duration:750});
   timer=setTimeout(settle,770);
 }
 lanes.forEach((b,i)=>b.onclick=()=>shoot(i));
 restart.onclick=()=>{start();lanes[0].focus({preventScroll:true})};
 start();
})();
