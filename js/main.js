const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
document.documentElement.classList.add('js');
// setTimeout(()=>$('#loader').classList.add('done'),rm?0:1500);
function count(el){const n=+el.dataset.n,t0=performance.now();if(rm){el.textContent=n;return}(function s(t){const k=Math.min((t-t0)/1500,1);el.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(s)})(t0)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');if(t.dataset.n)count(t);io.unobserve(t)}),{threshold:.15});
$$('.rv,[data-n]').forEach((el,i)=>{el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)});
const nav=$('#nav'),bar=$('#bar'),tl=$('#tl');
function onScroll(){nav.classList.toggle('stuck',scrollY>10);bar.style.setProperty('--p',scrollY/(document.documentElement.scrollHeight-innerHeight||1));
 const r=tl.getBoundingClientRect();tl.style.setProperty('--tp',Math.max(0,Math.min(1,(innerHeight*.75-r.top)/r.height)))}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const links=$$('#links a'),so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>so.observe(s));
const burger=$('#burger'),menu=$('#links');burger.onclick=()=>burger.setAttribute('aria-expanded',menu.classList.toggle('open'));
menu.onclick=e=>{if(e.target.tagName==='A'){menu.classList.remove('open');burger.setAttribute('aria-expanded','false')}};
$('#form').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);location.href='mailto:kumaranrengith@gmail.com?subject='+encodeURIComponent(d.get('subject')+' (from '+d.get('name')+')')+'&body='+encodeURIComponent(d.get('message')+'\n\n'+d.get('name')+'\n'+d.get('email'))};
// typed roles
const roles=['Machine Learning Engineer','Artificial Intelligence','Deep Learning','Python Developer','AI/ML Trainee'],ty=$('#typed');
(async()=>{if(rm){ty.textContent=roles[0];return}const w=ms=>new Promise(r=>setTimeout(r,ms));for(let i=0;;i=(i+1)%roles.length){for(const c of roles[i]){ty.textContent+=c;await w(70)}await w(1400);while(ty.textContent){ty.textContent=ty.textContent.slice(0,-1);await w(35)}await w(250)}})();
if(fine&&!rm){
 addEventListener('mousemove',e=>{const g=$('#glow').style;g.setProperty('--x',e.clientX+'px');g.setProperty('--y',e.clientY+'px');
  const p=$('#photo');p.style.setProperty('--mx',(e.clientX/innerWidth-.5)*-18+'px');p.style.setProperty('--my',(e.clientY/innerHeight-.5)*-18+'px')});
 $$('.tilt').forEach(c=>{c.addEventListener('mousemove',e=>{const b=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*7+'deg');c.style.setProperty('--rx',((e.clientY-b.top)/b.height-.5)*-7+'deg')});
  c.addEventListener('mouseleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})})}
// neural network canvas
(()=>{const cv=$('#net'),x=cv.getContext('2d');let W,H,n=[],m={x:-999,y:-999},on=true;
 const fit=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;n=Array.from({length:Math.min(220,(W*H/16000)|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5}))};
 fit();addEventListener('resize',fit);new ResizeObserver(fit).observe(cv);cv.parentNode.addEventListener('mousemove',e=>{const b=cv.getBoundingClientRect();m.x=e.clientX-b.left;m.y=e.clientY-b.top});
 new IntersectionObserver(e=>on=e[0].isIntersecting).observe(cv);
 function draw(){if(on){x.clearRect(0,0,W,H);for(const a of n){if(!rm){a.x+=a.vx;a.y+=a.vy}if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
  const dm=Math.hypot(a.x-m.x,a.y-m.y);if(dm<140&&!rm){a.x+=(m.x-a.x)*.01;a.y+=(m.y-a.y)*.01}
  x.beginPath();x.arc(a.x,a.y,2,0,7);x.fillStyle='rgba(76,201,240,.8)';x.fill();
  for(const b of n){const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){x.strokeStyle='rgba(124,108,255,'+(.35*(1-d/130))+')';x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}}}
  if(!rm)requestAnimationFrame(draw)}draw()})();

  // neural network canvas: medium in the hero, calm below it
// (()=>{const cv=$('#net'),x=cv.getContext('2d'),hero=$('#home');let W,H,HH,top=0,n=[],pk=[],m={x:-999,y:-999},on=true;
//  const LINK=120,MAX_LINKS=3;
//  const mk=(y0,y1,s)=>({x:Math.random()*W,y:y0+Math.random()*(y1-y0),y0,y1,vx:(Math.random()-.5)*s,vy:(Math.random()-.5)*s,r:1.5+Math.random()*1.4,c:Math.random()<.15?'255,181,71':'76,201,240',k:y0?.5:1});
//  const fit=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;HH=hero.offsetHeight;pk=[];top=Math.min(70,(W*HH/13000)|0);
//   n=[...Array.from({length:top},()=>mk(0,HH,.45)),...Array.from({length:Math.min(45,(W*(H-HH)/40000)|0)},()=>mk(HH,H,.25))]};
//  fit();addEventListener('resize',fit);new ResizeObserver(fit).observe(cv);
//  cv.parentNode.addEventListener('mousemove',e=>{const b=cv.getBoundingClientRect();m.x=e.clientX-b.left;m.y=e.clientY-b.top});
//  cv.parentNode.addEventListener('mouseleave',()=>{m.x=m.y=-999});
//  new IntersectionObserver(e=>on=e[0].isIntersecting).observe(cv);
//  function draw(){if(on){x.clearRect(0,0,W,H);
//   n.forEach((a,i)=>{if(!rm){a.x+=a.vx;a.y+=a.vy}
//    if(a.x<0)a.vx=Math.abs(a.vx);if(a.x>W)a.vx=-Math.abs(a.vx);if(a.y<a.y0)a.vy=Math.abs(a.vy);if(a.y>a.y1)a.vy=-Math.abs(a.vy);
//    const dm=Math.hypot(a.x-m.x,a.y-m.y);
//    if(a.k===1&&dm<130&&!rm){x.strokeStyle='rgba(255,181,71,'+(.4*(1-dm/130))+')';x.beginPath();x.moveTo(a.x,a.y);x.lineTo(m.x,m.y);x.stroke()}
//    x.beginPath();x.arc(a.x,a.y,a.r,0,7);x.fillStyle='rgba('+a.c+','+(.8*a.k)+')';x.fill();
//    for(let j=i+1,l=0;j<n.length&&l<MAX_LINKS;j++){const b=n[j],d=Math.hypot(a.x-b.x,a.y-b.y);
//     if(d<LINK){l++;x.strokeStyle='rgba(124,108,255,'+(.35*a.k*(1-d/LINK))+')';x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}});
//   if(!rm&&top){
//    if(pk.length<10&&Math.random()<.12){const a=n[Math.random()*top|0],b=n.find(q=>q!==a&&Math.hypot(a.x-q.x,a.y-q.y)<LINK);if(b)pk.push({a,b,p:0})}
//    pk=pk.filter(k=>(k.p+=.02)<1);
//    for(const k of pk){const px=k.a.x+(k.b.x-k.a.x)*k.p,py=k.a.y+(k.b.y-k.a.y)*k.p,g=x.createRadialGradient(px,py,0,px,py,8);g.addColorStop(0,'rgba(255,255,255,.85)');g.addColorStop(1,'rgba(76,201,240,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,8,0,7);x.fill()}}}
//   if(!rm)requestAnimationFrame(draw)}draw()})();
// quotes
const qs=$$('#qs blockquote');let qi=0;if(!rm)setInterval(()=>{qs[qi].classList.remove('on');qi=(qi+1)%qs.length;qs[qi].classList.add('on')},4500);