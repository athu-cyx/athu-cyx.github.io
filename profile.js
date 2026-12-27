(()=>{
 const canvas=$('#silk'),ctx=canvas.getContext('2d');
 let width,height,frame,last=0,x=.65,y=.5,tx=x,ty=y;
 function resize(){
   const ratio=Math.min(1.6,devicePixelRatio);
   width=hero.clientWidth;height=hero.clientHeight;
   canvas.width=width*ratio;canvas.height=height*ratio;
   ctx.setTransform(ratio*width/1200,0,0,ratio*height/800,0,0);
   draw(0,true);
 }
 function draw(now,once=false){
   if(!once){
     frame=requestAnimationFrame(draw);
     if(now-last<33||hero.getBoundingClientRect().bottom<0||document.hidden||document.querySelector("dialog[open]"))return;
     last=now;
   }
   x+=(tx-x)*.06;y+=(ty-y)*.06;
   const t=now*.0007+scrollPhase*4;
   ctx.clearRect(0,0,1200,800);
   ctx.save();
   if(scrollPhase>.5){ctx.translate(1200,0);ctx.scale(-1,1)}
   const mobile=width<=760;
   ctx.globalAlpha=1-.8*Math.sin(scrollPhase*Math.PI);
   if(mobile){ctx.translate(0,scrollPhase>.5?-170:320);ctx.scale(1,.58)}
   const grad=ctx.createLinearGradient(0,0,1200,0);
   ['#7866ff00','#5941ff44','#7260ffbb','#bbbaff','#673bff','#9deaff'].forEach((c,i)=>grad.addColorStop(i/5,c));
   ctx.strokeStyle=grad;ctx.lineWidth=mobile?1.8:1;
   for(let i=0;i<86;i++){
     const f=i/85,amp=Math.sin(f*3+t)*67,drift=(x-.5)*165;
     ctx.beginPath();ctx.moveTo(-5,710+f*80);
     ctx.bezierCurveTo(410,755-150*f,470+drift,765+amp,760,469+f*193+amp);
     ctx.bezierCurveTo(905-drift*.5,321+amp+f*289.5,1020,130+f*120+(y-.5)*195,1240,95+amp+f*320);
     ctx.stroke();
   }
   ctx.restore();
   for(let i=1;i<=85;i++){
     const u=(i*79.21%100)/100,v=i*47.73%100/100;
     const r=1.1+Math.sin(i+t*2);
     ctx.fillStyle='rgba(150,147,244,'+(.13+.23*r)+')';
     ctx.beginPath();ctx.arc(1200*u+12*x,800*v+7*Math.sin(t+i),r,0,7);ctx.fill()
   }
 }
 hero.addEventListener('pointermove',e=>{tx=e.clientX/innerWidth;ty=e.clientY/innerHeight});
 function start(){cancelAnimationFrame(frame);resize();if(!paused&&!gentle)frame=requestAnimationFrame(draw)}
 addEventListener('resize',resize);motion.addEventListener('click',start);start();
})();
