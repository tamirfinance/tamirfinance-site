/* Google reviews block: [data-rvw] on the site and the card. Loads /api/reviews when the block comes near the screen. */
(function(){const B=document.querySelectorAll('[data-rvw]');if(!B.length)return;
const STAR='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z"/></svg>';
const stars=n=>{let s='';for(let i=1;i<=5;i++)s+='<i class="'+(n>=i-.25?'on':n>=i-.75?'hf':'')+'">'+STAR+'</i>';return '<span class="rvst" role="img" aria-label="'+(Math.round(n*10)/10)+' מתוך 5 כוכבים">'+s+'</span>'};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
function fill(b,d){const max=+b.dataset.max||6;b.classList.add('has');
 const sc=b.querySelector('[data-r=score]'),cn=b.querySelector('[data-r=count]'),st=b.querySelector('[data-r=stars]'),all=b.querySelector('[data-r=all]'),L=b.querySelector('[data-r=list]');
 if(sc)sc.textContent=d.rating.toFixed(1);if(st)st.innerHTML=stars(d.rating);if(cn)cn.textContent=d.count===1?'ביקורת אחת':d.count+' ביקורות';
 if(all&&d.uri){all.href=d.uri;all.hidden=false}
 if(d.demo){const p=el('p','rdemo','תצוגה מקדימה: הביקורות של היום מ-Google. באתר החי הן ייטענו מ-Google בכל כניסה.');b.querySelector('.rvn').before(p)}
 d.reviews.slice(0,max).forEach(v=>{const li=el('li','rc');const top=el('div','rh');
  let av;if(v.photo){av=el('img','av');av.src=v.photo;av.alt='';av.loading='lazy';av.referrerPolicy='no-referrer';av.width=40;av.height=40;av.onerror=()=>{const f=el('span','av',(v.name||'?').trim().charAt(0).toUpperCase());av.replaceWith(f)}}else av=el('span','av',(v.name||'?').trim().charAt(0).toUpperCase());av.setAttribute('aria-hidden','true');
  const who=el('div','rw');const nm=v.author?el('a','rn',v.name):el('b','rn',v.name);if(v.author){nm.href=v.author;nm.target='_blank';nm.rel='noopener'}who.append(nm);const meta=el('span','rm');meta.innerHTML=stars(v.stars);meta.append(el('small',null,v.when));who.append(meta);
  top.append(av,who);const tx=el('p','rvtx',v.text);li.append(top,tx);
  if(v.uri){const a=el('a','rl','לביקורת ב-Google');a.href=v.uri;a.target='_blank';a.rel='noopener';li.append(a)}
  L.append(li)});
 requestAnimationFrame(()=>L.querySelectorAll('.rvtx').forEach(p=>{if(p.scrollHeight>p.clientHeight+2){const m=el('button','rmore','להמשך קריאה');m.type='button';m.addEventListener('click',()=>{p.classList.add('open');m.remove()});p.after(m)}}))}
function load(b){fetch('/api/reviews',{headers:{accept:'application/json'}}).then(r=>r.ok?r.json():null).then(d=>{if(d&&d.ok&&d.reviews&&d.reviews.length)fill(b,d);else b.classList.add('none')}).catch(()=>b.classList.add('none'))}
B.forEach(b=>{if(!('IntersectionObserver' in window)){load(b);return}const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){o.disconnect();load(b)}},{rootMargin:'500px 0px'});o.observe(b)})})();
