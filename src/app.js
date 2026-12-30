const $=i=>document.getElementById(i);
const OFFICE_WA='972508883320';/* office WhatsApp, digits only with 972, e.g. 9725XXXXXXXX */
if(OFFICE_WA)document.querySelectorAll('.owa').forEach(a=>a.href='https://wa.me/'+OFFICE_WA+'?text='+encodeURIComponent('שלום תמיר, הגעתי מהאתר ואשמח לפרטים'));
const R=document.documentElement;
try{(JSON.parse(localStorage.getItem('a11y')||'[]')).forEach(c=>R.classList.add('a11y-'+c))}catch(e){}
const still=()=>R.classList.contains('a11y-still');
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches||still();
document.documentElement.classList.remove('nojs');
/* animated backgrounds: silk lines, arcs from the logo, rising particles */
function fx(cv){if(!cv||!cv.getContext)return;const soft=!!cv.dataset.soft;const cx=cv.getContext('2d');let W=0,H=0,t=Math.random()*20,run=false,vis=false;
const P=Array.from({length:soft?22:40},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.6+.6,s:Math.random()*.0004+.00015,a:Math.random()*.5+.25}));
function size(){const d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
function ribbon(n,yb,amp,sp,rgb,a0,a1,lw,glow){for(let i=0;i<n;i++){const f=i/(n-1);cx.beginPath();
 for(let x=-20;x<=W+20;x+=12){const k=x/W;const y=H*yb+Math.sin(k*4.2+t*sp+f*1.2)*H*amp*(.6+f*.5)+Math.sin(k*9.5-t*sp*1.3+f*2)*H*amp*.22-k*H*.18+f*H*.05;x>-20?cx.lineTo(x,y):cx.moveTo(x,y)}
 cx.strokeStyle=`rgba(${rgb},${(a0+(a1-a0)*Math.sin(f*Math.PI))*(soft?.7:1)})`;cx.lineWidth=lw;if(glow&&i===((n/2)|0)){cx.shadowColor=`rgba(${rgb},.9)`;cx.shadowBlur=14}cx.stroke();cx.shadowBlur=0}}
function frame(){cx.clearRect(0,0,W,H);
 const gx=W*(.75+.06*Math.sin(t*.2)),gy=H*(.25+.05*Math.cos(t*.17));let g=cx.createRadialGradient(gx,gy,0,gx,gy,Math.max(W,H)*.55);g.addColorStop(0,`rgba(45,111,183,${soft?.28:.45})`);g.addColorStop(1,'rgba(45,111,183,0)');cx.fillStyle=g;cx.fillRect(0,0,W,H);
 const hx=W*(.15+.05*Math.cos(t*.15)),hy=H*.85;g=cx.createRadialGradient(hx,hy,0,hx,hy,Math.max(W,H)*.4);g.addColorStop(0,'rgba(240,138,7,.2)');g.addColorStop(1,'rgba(240,138,7,0)');cx.fillStyle=g;cx.fillRect(0,0,W,H);
 ribbon(soft?12:18,soft?.72:.56,soft?.1:.12,.35,'150,195,245',.05,.3,1,false);
 ribbon(soft?8:11,soft?.8:.66,soft?.08:.09,.5,'255,160,60',.08,.65,1.1,true);
 const R=Math.min(W,H);cx.lineCap='round';
 if(!soft){[[.40,.9,'rgba(240,138,7,.85)',9],[.55,-.6,'rgba(240,138,7,.30)',3],[.70,.4,'rgba(150,195,245,.25)',1.5]].forEach(([rr,sp,col,lw],i)=>{cx.beginPath();const a=t*sp*.3+i*1.3;cx.arc(W*.1,H*.16,R*rr,a,a+Math.PI*(1-i*.2));cx.strokeStyle=col;cx.lineWidth=lw;cx.stroke()})}
 [[.26,-.5,'rgba(240,138,7,.6)',6],[.38,.3,'rgba(150,195,245,.22)',1.5]].forEach(([rr,sp,col,lw],i)=>{cx.beginPath();const a=t*sp*.3+2+i;cx.arc(W*.92,H*.88,R*rr,a,a+Math.PI*.85);cx.strokeStyle=col;cx.lineWidth=lw;cx.stroke()});
 for(const p of P){p.y-=p.s*16;if(p.y<-.02){p.y=1.02;p.x=Math.random()}const x=p.x*W+Math.sin(t*.6+p.x*9)*8,y=p.y*H;cx.beginPath();cx.arc(x,y,p.r,0,6.283);cx.fillStyle=`rgba(255,${185+((p.x*60)|0)},110,${p.a*(1-Math.abs(p.y-.5)*1.4)})`;cx.fill()}}
function loop(){if(!run)return;if(still()){run=false;return}t+=.016;frame();requestAnimationFrame(loop)}
function go(){if(!run&&vis&&!document.hidden&&!still()){run=true;requestAnimationFrame(loop)}}
cv._go=()=>{if(still()){frame()}else go()};
size();addEventListener('resize',()=>{size();if(rm)frame()},{passive:true});
if(rm){t=4;frame();return}
new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis)go();else run=false}).observe(cv);
document.addEventListener('visibilitychange',()=>{if(document.hidden)run=false;else go()})}
document.querySelectorAll('canvas.fx').forEach(fx);

/* rotating word in the hero */
(()=>{const el=$('wd');if(!el||rm)return;const W=['פנסיוני','פרישה','פיננסי','ביטוחי'];let i=0;
setInterval(()=>{if(still())return;el.classList.add('out');setTimeout(()=>{i=(i+1)%W.length;el.textContent=W[i];el.classList.remove('out')},350)},2600)})();

/* header shrink */
const hd=$('hd');const onS=()=>hd.classList.toggle('sc2',scrollY>40||hd.hasAttribute('data-solid'));addEventListener('scroll',onS,{passive:true});onS();
const bgr=$('burger'),mnv=$('mnav');if(bgr&&mnv){const setM=o=>{bgr.setAttribute('aria-expanded',o?'true':'false');bgr.setAttribute('aria-label',o?'סגירת תפריט':'פתיחת תפריט');mnv.hidden=!o;hd.classList.toggle('mopen',o)};bgr.addEventListener('click',e=>{e.stopPropagation();setM(mnv.hidden)});mnv.addEventListener('click',e=>{if(e.target.closest('a'))setM(false)});document.addEventListener('click',e=>{if(!mnv.hidden&&!hd.contains(e.target))setM(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&!mnv.hidden){setM(false);bgr.focus()}});addEventListener('resize',()=>{if(innerWidth>1120&&!mnv.hidden)setM(false)})}
{let ly=scrollY;addEventListener('scroll',()=>{const y=scrollY,dy=y-ly;if(innerWidth>1120||y<120||(mnv&&!mnv.hidden)){hd.classList.remove('hid');ly=y;return}if(dy>8){hd.classList.add('hid');ly=y}else if(dy<-8){hd.classList.remove('hid');ly=y}},{passive:true})}

/* reveal, count-up, bars */
const bars=[...document.querySelectorAll('.fl')];if(!rm)bars.forEach(b=>b.style.width='0');
function count(el){const to=+el.dataset.to;if(rm||still()){el.textContent=to;return}const t0=performance.now(),D=+(el.dataset.d||1600);(function s(n){const k=Math.min(1,(n-t0)/D);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(s)})(t0)}
document.querySelectorAll('.cnt').forEach(c=>{if(!rm)c.textContent='0'});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add('in');
 el.querySelectorAll&&el.querySelectorAll('.cnt').forEach(count);
 if(el.classList.contains('chart'))el.querySelectorAll('.fl').forEach(b=>b.style.width=b.dataset.w+'%');
 io.unobserve(el)}),{threshold:.18,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
(()=>{const h=$('hst');if(!h)return;const t0=performance.now();let done=false;
 function run(){if(done)return;done=true;const wait=Math.max(0,(rm?0:1700)-(performance.now()-t0));setTimeout(()=>{document.querySelectorAll('.hcnt').forEach(count);const g=document.querySelector('.hs.g');if(g)g.classList.add('go')},wait)}
 new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();run()}},{threshold:.35}).observe(h)})();

/* article reader (hash routing #a-id); articles with their own page redirect there */
const PAGES=%PAGES%;
const rd=$('rd'),rb=$('rbody');let lastFocus=null;
if(rd){
const rd=$('rd'),rb=$('rbody');let lastFocus=null;
function openA(id){const a=document.getElementById('art-'+id);if(!a)return false;rb.innerHTML=a.innerHTML;const h=rb.querySelector('h1');if(h)h.id='rdt';rd.classList.add('open');document.body.classList.add('lock');
 requestAnimationFrame(()=>rd.classList.add('vis'));rd.querySelector('.pn').scrollTop=0;setTimeout(()=>rd.querySelector('.xb').focus(),60);return true}
function closeA(){rd.classList.remove('vis');document.body.classList.remove('lock');setTimeout(()=>rd.classList.remove('open'),400);if(lastFocus)lastFocus.focus()}
function route(){const h=location.hash;if(h.startsWith('#a-')&&PAGES.includes(h.slice(3))){location.replace('/'+h.slice(3)+'/');return}if(h.startsWith('#a-')){if(!rd.classList.contains('open'))lastFocus=document.activeElement;openA(h.slice(3))}else if(rd.classList.contains('open'))closeA()}
addEventListener('hashchange',route);route();
rd.addEventListener('click',e=>{if(e.target.closest('[data-x]')){e.preventDefault();history.replaceState(null,'',location.pathname+location.search);closeA()}
 const l=e.target.closest('a[href^="#"]');if(l&&!l.getAttribute('href').startsWith('#a-')){history.replaceState(null,'',location.pathname+location.search);closeA()}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&rd.classList.contains('open')){history.replaceState(null,'',location.pathname+location.search);closeA()}});

}
/* self-check */
(()=>{const Q=%QDATA%;const qz=$('qz');if(!qz)return;const ans=new Array(Q.length).fill(null);let i=0;const opts=[...qz.querySelectorAll('.opt')];
let dir=0;const qqEl=qz.querySelector('.qq');
function show(){const q=Q[i];if(dir){qqEl.classList.remove('sw','swb');void qqEl.offsetWidth;qqEl.classList.add(dir>0?'sw':'swb');dir=0}$('qc').textContent=q.c;$('qt').textContent=q.q;$('qn').textContent=`שאלה ${i+1} מתוך ${Q.length}`;const p=Math.round(i/Q.length*100);$('qp').textContent=p+'%';$('qb').style.width=p+'%';
 opts.forEach(o=>{const on=ans[i]!==null&&+o.dataset.v===ans[i];o.classList.toggle('on',on);o.setAttribute('aria-checked',on)});$('qback').disabled=i===0}
opts.forEach(o=>o.addEventListener('click',()=>{ans[i]=+o.dataset.v;show();setTimeout(()=>{if(i<Q.length-1){i++;dir=1;show()}else result()},rm?0:320)}));
$('qback').addEventListener('click',()=>{if(i>0){i--;dir=-1;show()}});
function result(){const tot=ans.reduce((a,b)=>a+b,0),sc=Math.round(tot/(Q.length*2)*100);qz.classList.add('done');
 $('gs').textContent=sc;const fg=$('gf');fg.style.strokeDashoffset=339.3;requestAnimationFrame(()=>requestAnimationFrame(()=>fg.style.strokeDashoffset=339.3*(1-sc/100)));
 const [t,l]=sc>=80?['התמונה שלכם מסודרת','רוב הנושאים מטופלים. כדי לשמור על כך, מומלצת סקירה שנתית קבועה.']:sc>=50?['יש נושאים שכדאי לבדוק','חלק מהתמונה ברור, וחלק דורש בדיקה. אלה הנושאים שעלו:']:['מומלצת בדיקה מקיפה','עלו כמה נושאים חשובים שלא נבדקו לאחרונה. אלה הנושאים שכדאי לטפל בהם:'];
 $('rt').textContent=t;$('rl').textContent=l;const rf=$('rf');rf.innerHTML='';const list=[];
 Q.forEach((q,k)=>{if(ans[k]===2)return;list.push(q);const li=document.createElement('li');if(ans[k]===1)li.className='u';li.style.animationDelay=(.25+list.length*.12)+'s';li.innerHTML=`<b>${q.t}</b><span>${q.r} <a href="/${q.a}/">להסבר המלא</a></span>`;rf.appendChild(li)});
 const body=`שלום,\nביצעתי את הבדיקה הפיננסית באתר. הציון שלי: ${sc}.\n\nנושאים לבדיקה:\n${list.map(q=>'- '+q.t).join('\n')||'- סקירה שנתית'}\n\nשם:\nטלפון:\n`;
 $('rscore').value=sc;$('rtopics').value=list.map(q=>q.t).join(', ')||'סקירה שנתית';
 qz.scrollIntoView({behavior:rm?'auto':'smooth',block:'start'})}
$('rre').addEventListener('click',()=>{ans.fill(null);i=0;qz.classList.remove('done');const rf=$('rform');rf.classList.remove('sent');const b=rf.querySelector('button[type=submit]');b.disabled=false;b.textContent='שליחת הסיכום לסוכנות';$('rmsg').textContent='';tsReset(rf);show()});show()})();

/* forms: sent to the office (Google Sheet + mail), protected by honeypot + Cloudflare Turnstile */
const TF_FORM='%TF_FORM%',TF_TS='%TF_TS%';
let tsP=null;const tsW=new Map();
function tsLoad(){if(!TF_TS)return Promise.resolve(null);if(!tsP)tsP=new Promise(r=>{window.tfTsReady=()=>r(window.turnstile);const sc=document.createElement('script');sc.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=tfTsReady';sc.async=true;sc.onerror=()=>r(null);document.head.appendChild(sc)});return tsP}
function tsPrep(f){if(!TF_TS||tsW.has(f))return;tsW.set(f,null);tsLoad().then(t=>{if(!t)return;let box=f.querySelector('.tfts');if(!box){box=document.createElement('div');box.className='tfts';const b=f.querySelector('button[type=submit]');b.parentNode.insertBefore(box,b.closest('.ract')||b)}tsW.set(f,t.render(box,{sitekey:TF_TS,language:'he',appearance:'interaction-only',action:f.name}))})}
async function tsToken(f){if(!TF_TS)return'';tsPrep(f);const t=await tsLoad();if(!t)return'';for(let i=0;i<40;i++){const id=tsW.get(f);if(id!=null){const v=t.getResponse(id);if(v)return v}await new Promise(r=>setTimeout(r,250))}return''}
function tsReset(f){const id=tsW.get(f);if(id!=null&&window.turnstile)try{turnstile.reset(id)}catch(e){}}
document.querySelectorAll('form#fm,form#rform').forEach(f=>{['focusin','pointerdown'].forEach(ev=>f.addEventListener(ev,()=>tsPrep(f),{once:true}))});
async function postForm(f){const g=k=>f.elements[k]?String(f.elements[k].value||''):'';
 const body={form:f.name,n:g('n').trim(),p:g('p').trim(),s:g('s'),m:g('m'),score:g('score'),topics:g('topics'),hp:g('bot-field'),page:location.pathname,token:await tsToken(f)};
 const r=await fetch(TF_FORM,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)});
 const j=await r.json();if(!j.ok)throw j;return j}
function sendForm(f,msg,okText){const n=f.elements.n.value.trim(),p=f.elements.p.value.trim();
 if(!n||!p){msg.textContent='נא למלא שם וטלפון.';(n?f.elements.p:f.elements.n).focus();return}
 if(!/^[0-9+\-\s()]{9,15}$/.test(p)){msg.textContent='נא לבדוק את מספר הטלפון.';f.elements.p.focus();return}
 const btn=f.querySelector('button[type=submit]');btn.disabled=true;const bt=btn.textContent;btn.textContent='שולח…';msg.textContent='';
 postForm(f).then(()=>{f.classList.add('sent');msg.textContent=okText;f.querySelectorAll('input:not([type=hidden]),select,textarea').forEach(x=>{if(x.name==='bot-field')return;x.tagName==='SELECT'?x.selectedIndex=0:x.value=''});btn.textContent='נשלח ✓';})
 .catch(()=>{btn.disabled=false;btn.textContent=bt;tsReset(f);msg.innerHTML='השליחה לא הצליחה. אפשר לנסות שוב, להתקשר ל-<a href="tel:0733348804">073-3348804</a> או לכתוב ל-<a href="mailto:office@tamirfinance.co.il">office@tamirfinance.co.il</a>.'})}
/* meeting buttons go to the in-page form and put the cursor in the name field */
document.querySelectorAll('a[href="#fm"]').forEach(l=>l.addEventListener('click',()=>{if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;setTimeout(()=>{const n=$('fm').elements.n;if(n)n.focus({preventScroll:true})},rm?0:700)}));
$('fm').addEventListener('submit',e=>{e.preventDefault();const f=e.target;f.elements.subject.value='פגישת היכרות מהאתר: '+f.elements.n.value.trim()+' ('+f.elements.s.value+')';sendForm(f,$('fmsg'),'תודה! הפנייה התקבלה במשרד, ונחזור אליכם בהקדם.')});
$('rform')&&$('rform').addEventListener('submit',e=>{e.preventDefault();const f=e.target,nm=f.querySelector('#r1');if(nm&&nm.value.trim())f.elements.subject.value='בדיקה פיננסית אישית מהאתר: '+nm.value.trim();sendForm(e.target,$('rmsg'),'תודה! הסיכום התקבל במשרד, ונחזור אליכם בהקדם.')});

/* focus trap in article reader */
rd&&rd.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=[...rd.querySelectorAll('a[href],button')].filter(x=>x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];
 if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
/* accessibility menu */
(()=>{const b=$('a11yb'),p=$('a11yp');if(!b)return;
 const sync=()=>p.querySelectorAll('[data-a]').forEach(x=>{if(x.dataset.a!=='reset')x.setAttribute('aria-pressed',R.classList.contains('a11y-'+x.dataset.a))});
 const save=()=>{try{localStorage.setItem('a11y',JSON.stringify(['still','big','hc','links'].filter(c=>R.classList.contains('a11y-'+c))))}catch(e){}};
 b.addEventListener('click',()=>{const o=p.hidden;p.hidden=!o;b.setAttribute('aria-expanded',o);if(o)p.querySelector('button').focus()});
 p.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(!x)return;const a=x.dataset.a;
  if(a==='reset')['still','big','hc','links'].forEach(c=>R.classList.remove('a11y-'+c));else R.classList.toggle('a11y-'+a);
  if(a==='still'||a==='reset'){document.querySelectorAll('canvas.fx').forEach(c=>c._go&&c._go());if(still())document.querySelectorAll('.cnt').forEach(c=>c.textContent=c.dataset.to)}
  sync();save()});
 p.addEventListener('keydown',e=>{if(e.key==='Escape'){p.hidden=true;b.setAttribute('aria-expanded','false');b.focus()}});
 sync()})();

(()=>{const t=$('totop');if(!t)return;let on=false;
 const f=()=>{const v=scrollY>innerHeight*.8;if(v===on)return;on=v;if(v){t.hidden=false;requestAnimationFrame(()=>t.classList.add('on'))}else{t.classList.remove('on');setTimeout(()=>{if(!on)t.hidden=true},260)}};
 addEventListener('scroll',f,{passive:true});f();
 t.addEventListener('click',()=>{const r=matchMedia('(prefers-reduced-motion: reduce)').matches||still();scrollTo({top:0,behavior:r?'auto':'smooth'});const tgt=document.getElementById('top')||document.querySelector('h1');if(tgt){if(!tgt.hasAttribute('tabindex'))tgt.setAttribute('tabindex','-1');tgt.focus({preventScroll:true})}})})();

/* reviews strip: runs by itself, stops while touched or hovered, can be swiped by hand, resumes 2.5s after */
addEventListener('keydown',e=>{if(e.key==='Tab')window.__rvKb=true},true);addEventListener('pointerdown',()=>{window.__rvKb=false},true);addEventListener('touchstart',()=>{window.__rvKb=false},{capture:true,passive:true});
document.querySelectorAll('.rvt-m').forEach(m=>{const SPD=+(m.dataset.spd||28);let x=0,last=0,hold=0,t=null,auto=true;
const stillNow=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('a11y-still')||document.documentElement.classList.contains('still');
const half=()=>m.scrollWidth/2;
const stop=()=>{hold++;clearTimeout(t)};
const go=(ms)=>{clearTimeout(t);t=setTimeout(()=>{hold=0;x=m.scrollLeft;last=0},ms)};
function step(ts){if(!last)last=ts;const dt=Math.min(64,ts-last);last=ts;
 if(!hold&&!stillNow()&&vis){x+=SPD*dt/1000;const h=half();if(h>0&&x>=h)x-=h;m.scrollLeft=x}
 requestAnimationFrame(step)}
let vis=false;new IntersectionObserver(es=>{vis=es[0].isIntersecting;last=0}).observe(m);
m.addEventListener('touchstart',stop,{passive:true});
m.addEventListener('touchend',()=>go(2500),{passive:true});m.addEventListener('touchcancel',()=>go(2500),{passive:true});
m.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')stop()});m.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')go(400)});
m.addEventListener('wheel',()=>{stop();go(2500)},{passive:true});
m.addEventListener('focusin',()=>{if(window.__rvKb)stop()});m.addEventListener('focusout',()=>go(400));
m.addEventListener('scroll',()=>{if(hold&&!stillNow()){const h=half();if(h>0){if(m.scrollLeft>=h)m.scrollLeft-=h;else if(m.scrollLeft<=0)m.scrollLeft+=h}}},{passive:true});
requestAnimationFrame(step)});

/* floating WhatsApp steps aside while the contact section or footer is on screen (they carry the same link) */
(()=>{const w=$('fwa');if(!w||!('IntersectionObserver' in window))return;const seen=new Set();
 const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));w.classList.toggle('off',seen.size>0)},{threshold:0.05});
 ['contact'].forEach(id=>{const el=$(id);if(el)io.observe(el)});const ft=document.querySelector('footer');if(ft)io.observe(ft);})();
