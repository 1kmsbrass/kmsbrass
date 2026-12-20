(function(){
var $=function(s){return document.querySelector(s)},wa=document.body.dataset.wa;
function send(text){window.open('https://wa.me/'+wa+'?text='+encodeURIComponent(text),'_blank')}
// drawer
var d=$('#drawer'),sc=$('#scrim'),m=$('#menu');
function tog(o){d.classList.toggle('open',o);sc.classList.toggle('open',o);m.setAttribute('aria-expanded',o)}
m.onclick=function(){tog(!d.classList.contains('open'))};sc.onclick=function(){tog(false)};
d.querySelectorAll('a').forEach(function(a){a.onclick=function(){tog(false)}});
// search (home)
var q=$('#q'),res=$('#results'),idx=null;
if(q){q.addEventListener('input',function(){
 var v=q.value.trim().toLowerCase();
 function show(){var r=idx.filter(function(p){return (p.title+' '+(p.ta||'')+' '+p.code).toLowerCase().indexOf(v)>-1}).slice(0,8);
  res.innerHTML='';r.forEach(function(p){var li=document.createElement('li'),a=document.createElement('a');a.href=p.url;a.textContent=(p.code?p.code+' · ':'')+p.title;li.appendChild(a);res.appendChild(li)});if(v&&!r.length){var li=document.createElement("li"),a=document.createElement("a");a.href="https://wa.me/"+wa;a.textContent="Not found? Message us on WhatsApp and we will find it for you.";li.appendChild(a);res.appendChild(li)}res.hidden=!v}
 if(!v){res.hidden=true;return}
 if(window.INDEX&&!idx)idx=window.INDEX;if(idx)show();else fetch('/index.json').then(function(r){return r.json()}).then(function(j){idx=j;show()})});
 $('#search').onsubmit=function(e){e.preventDefault();var a=res.querySelector('a');if(a)location.href=a.href}}
// filters
var f=$('#filters');
if(f)f.addEventListener('input',function(){var v={};f.querySelectorAll('[data-f]').forEach(function(e){v[e.dataset.f]=e.value.trim().toLowerCase()});
 document.querySelectorAll('#items li').forEach(function(li){li.hidden=!((!v.metal||li.dataset.metal.toLowerCase()===v.metal)&&(!v.uses||li.dataset.uses.toLowerCase().split(' ').indexOf(v.uses)>-1)&&(!v.sizes||li.dataset.sizes.indexOf(v.sizes)>-1))})});
// product enquiry + delivery
var s=$('#state'),eta=$('#eta');
if(s)s.onchange=function(){eta.textContent=s.value?s.value+' days after dispatch. We will tell you if it changes.':''};
var enq=$('#enq');
if(enq)enq.onclick=function(){var box=$('#enquiry'),L=[];
 document.querySelectorAll('#sizes tr').forEach(function(r){var n=parseInt(r.querySelector('input').value,10);if(n>0)L.push(n+' x '+r.dataset.size)});
 if(!L.length){$('#msg').textContent='Please add a quantity for at least one size.';return}
 $('#msg').textContent='';
 var st=s&&s.value?'\nDelivery state: '+s.options[s.selectedIndex].text:'';
 send('Enquiry: '+box.dataset.title+' ('+box.dataset.code+')\n'+L.join('\n')+st)};
// quick order
var rows=$('#rows'),tpl=$('#rowtpl');
if(rows){
 function add(){var n=rows.children.length+1,r=tpl.content.firstElementChild.cloneNode(true);
  r.children[0].setAttribute('aria-label','Item '+n);r.children[1].setAttribute('aria-label','Quantity '+n);rows.appendChild(r);return r}
 for(var i=0;i<5;i++)add();
 $('#add').onclick=function(){add().children[0].focus()};
 $('#send').onclick=function(){var L=[],bad=0,msg=$('#qmsg');
  Array.prototype.forEach.call(rows.children,function(r){var it=r.children[0].value,n=parseInt(r.children[1].value,10)||0;r.classList.remove('bad');
   if(it&&n>0)L.push((L.length+1)+'. '+it+' x '+n);else if(it||n){r.classList.add('bad');bad++}});
  if(bad){msg.textContent='Please fill both item and quantity in the red rows.';return}
  if(!L.length){msg.textContent='Please add one item and its quantity.';return}
  msg.textContent='';send('Hello, I would like to enquire about:\n'+L.join('\n'))}}
})();
(function(){if(!document.getElementById('qs'))return;var tpl=document.getElementById('rowtpl'),items=[].map.call(tpl.content.querySelectorAll('option'),function(o){return o.textContent}).filter(Boolean);
function pick(t){var rows=document.getElementById('rows'),r=[].find.call(rows.children,function(r){return !r.children[0].value});if(!r){document.getElementById('add').click();r=rows.lastElementChild}
r.children[0].value=t;r.children[1].focus();r.scrollIntoView({block:'center'})}
var qs=document.getElementById('qs'),qr=document.getElementById('qres');
qs.addEventListener('input',function(){var v=qs.value.trim().toLowerCase();qr.innerHTML='';if(!v){qr.hidden=true;return}
var m=items.filter(function(i){return i.toLowerCase().indexOf(v)>-1}).slice(0,8);
if(!m.length){var li=document.createElement('li');li.textContent='No match. Message us on WhatsApp and we will find it.';qr.appendChild(li)}
m.forEach(function(t){var li=document.createElement('li'),b=document.createElement('button');b.type='button';b.className='pick';b.textContent=t;b.onclick=function(){pick(t);qs.value='';qr.hidden=true;qr.innerHTML=''};li.appendChild(b);qr.appendChild(li)});qr.hidden=false});
document.querySelectorAll('.pick[data-i]').forEach(function(b){b.onclick=function(){pick(b.dataset.i)}})})();