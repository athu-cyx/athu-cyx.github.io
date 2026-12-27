const modal=document.querySelector('dialog'),panel=modal.querySelector('form'),out=modal.querySelector('output');
const range=(name,v,max,step=1)=>'<label>'+name+' <span></span><input type="range" min="0" max="'+max+'" step="'+step+'" value="'+v+'"></label>';
const checks=names=>names.map((n,i)=>'<label><input type="checkbox" '+(i<2?'checked':'')+'>'+n+'</label>').join('');
const demos=[
 ['Plan an exam','<p>Build a sample exam using 1, 3 and 5 mark questions.</p>'+range('Multiple choice',10,30)+range('Short answers',5,15)+range('Long answers',3,10),([a,b,c])=>[a+3*b+5*c+' marks',(a+b+c)+' questions total\n'+a+' × 1 + '+b+' × 3 + '+c+' × 5']],
 ['Check a question','<p>What is 3²? Edit the repeated option and the key to clear both warnings.</p>'+['6','9','9'].map((n,i)=>'<label>Option '+ 'ABC'[i]+'<input type="text" maxlength="90" value="'+n+'"></label>').join('')+'<label>Answer key<input type="text" maxlength="2" value="D"></label>',values=>{
 const names=['A','B','C'],choices=values.slice(0,3).map(v=>v.normalize().trim().replace(/\\s+/g,' ')),errors=[];
 choices.forEach((v,i)=>{if(!v)errors.push('Option '+names[i]+' is empty.');else if(choices.indexOf(v)!==i)errors.push(names[i]+' duplicates '+names[choices.indexOf(v)]+'.')});
 if(!/^[a-c]$/i.test(values[3].trim()))errors.push('Choose A, B or C for the key.');
 return [errors.length?errors.length+' issue'+(errors.length===1?'':'s'):'Structure OK',errors.join('\n')||'Check the math separately. This demo validates the format.']
 }],
 ['Score an event','<p>Illustrative rules using synthetic signals. The project’s trained model is not running here.</p>'+checks(['New device (+15)','Repeated failed logins (+35)','Unusual location (+20)','Unexpected privilege change (+30)']),v=>{
 let n=v.reduce((s,b,i)=>s+(b?[15,35,20,30][i]:0),0);return [n+' / 100',n>=70?'High risk · Investigate the session':n>=35?'Moderate risk · Review activity':'Low risk · Monitor activity']}],
 ['Find a course','<p>Choose your interests for a sample course match based on shared topics.</p>'+checks(['Python','Data analysis','Mobile apps','Machine learning']),v=>{
 let options=[['Data analysis with pandas',[0,1]],['Flutter foundations',[2]],['Classification with Python',[0,3]],['Applied ML for analysts',[1,3]]].map(([name,tags])=>[name,tags.filter(i=>v[i]).length]).sort((a,b)=>b[1]-a[1]);
 return options[0][1]?[options.filter(o=>o[1]===options[0][1]).map(o=>o[0]).join(' · '),options[0][1]+' matching topic(s) per course']:['Select a topic','Choose at least one interest.']}],
 ['Explore margins','<p>Adjust the selling price and cost of one sample product. Values in INR.</p>'+range('Sale price',500,1000,10)+range('Unit cost',320,1000,10),([price,cost])=>[price?((price-cost)/price*100).toFixed(1)+'% margin':'Margin undefined','Gross profit per unit ₹'+(price-cost)+(price?'':'\nSet a price above zero.')]]
];
function render(){
 const inputs=[...panel.querySelectorAll('input')];
 const values=inputs.map(el=>{if(el.type==='range'){el.previousElementSibling.textContent=' · '+el.value;return +el.value}return el.type==='checkbox'?el.checked:el.value});
 let [title,detail]=demos[+modal.dataset.index][2](values);
 let line=document.createElement('strong');line.textContent=title;out.replaceChildren(line,document.createTextNode(detail))
}
panel.oninput=render;panel.onsubmit=e=>e.preventDefault();
modal.querySelector('button').onclick=()=>modal.close();
cards.forEach((el,i)=>{
 const b=document.createElement('button');b.className='try';b.textContent=demos[i][0];el.querySelector('a').before(b);
 b.onclick=()=>{modal.dataset.index=i;modal.querySelector('h3').textContent=el.querySelector('b').textContent;panel.innerHTML=demos[i][1];render();modal.showModal();modal.scrollTop=0}
});
