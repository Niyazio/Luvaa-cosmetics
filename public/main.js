(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],D=document;D.documentElement.classList.add('js');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=t=>t*t*(3-2*t);
let L=null;if(!RM&&fine&&window.Lenis){L=new Lenis({lerp:.1,prevent:n=>!!n.closest('dialog')});const r=t=>{L.raf(t);requestAnimationFrame(r)};requestAnimationFrame(r)}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.hash);if(!t)return;e.preventDefault();L?L.scrollTo(t,{offset:-70,duration:1.3}):t.scrollIntoView({behavior:RM?'auto':'smooth'})}));
// scroll story
const film=$('.film'),cv=$('#cv'),cx=cv.getContext('2d',{alpha:false}),N=+film.dataset.n,F=[],S=$$('.st'),dots=$$('.dots i'),B='#f9e7e8';let W,H,cur=0,last=-1,box;
const load=i=>new Promise(r=>{if(F[i])return r();const m=new Image;m.onload=()=>{const k=()=>{F[i]=m;paint(true);r()};m.decode?m.decode().then(k,k):k()};m.onerror=r;m.src=`film/${String(i).padStart(2,'0')}.webp`});
const size=()=>{const d=Math.min(devicePixelRatio||1,innerWidth<900?1.75:1.5);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);cx.imageSmoothingQuality='high';paint(true)};
const key=(t,p)=>{for(let i=1;i<p.length;i++)if(t<=p[i][0]){const[a,x]=p[i-1],[b,y]=p[i];return x+(y-x)*ss((t-a)/(b-a))}return p.at(-1)[1]};
function paint(f){const i=Math.round(cur);if(!f&&i===last)return;let k=i;while(k>0&&!F[k])k--;const m=F[k];if(!m)return;last=F[i]?i:-1;const t=i/(N-1),tall=W/H<1||W<=900;let w,h,x,y;
 if(tall){w=W*key(t,[[0,2.05],[.4,1.75],[.66,1.6],[1,1.42]]);h=w/1.6;x=W/2-.67*w;y=H*.71-h*.53}else{w=Math.max(W,H*1.6);h=w/1.6;x=W-w;y=(H-h)/2}
 cx.fillStyle=B;cx.fillRect(0,0,W,H);cx.drawImage(m,x,y,w,h);
 const g=(a,b)=>{const q=cx.createLinearGradient(0,a,0,b);q.addColorStop(0,'rgba(249,231,232,0)');q.addColorStop(1,B);cx.fillStyle=q;cx.fillRect(0,Math.min(a,b),W,Math.abs(b-a)+1)};if(y>0)g(y+60,y);if(y+h<H+1){g(y+h-70,y+h)}}
let near=0;new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting||near)return;near=1;o.disconnect();load(0).then(async()=>{if(!RM)for(const s of[6,3,1])await Promise.all([...Array(N).keys()].filter(i=>i%s===0||i===N-1).map(load))})},{rootMargin:'1800px'}).observe(film);
new ResizeObserver(size).observe(cv);size();
const n=S.length,nav=$('.nav');
const pars=$$('[data-par]').map(e=>({e,k:+e.dataset.par}));let run=0;
const tick=()=>{let live=0;const V=innerHeight,r=film.getBoundingClientRect(),pr=pars.map(p=>p.e.parentNode.getBoundingClientRect());
 D.body.classList.toggle('past',scrollY>V*.8);nav.classList.toggle('on',scrollY>44);
 if(!RM){if(r.bottom>-V&&r.top<V){const p=cl(-r.top/(r.height-H)),g=cl((p-.02)/.9)*(N-1);cur+=(g-cur)*.18;if(Math.abs(g-cur)<.02)cur=g;else live=1;paint();
   S.forEach((s,i)=>{const a=i/n,b=(i+1)/n,o=(i?cl((p-a-.015)/.05):1)*(i<n-1?1-cl((p-b+.05)/.05):1);s.style.opacity=o;s.style.visibility=o<.02?'hidden':'visible';s.style.transform=`translateY(${p<a+.07&&i?26*(1-o):-26*(1-o)}px)`;dots[i].style.setProperty('--p',cl((p-a)*n))})}
  pars.forEach((p,i)=>{const q=pr[i];if(q.bottom>0&&q.top<V)p.e.style.transform=`translate3d(0,${(cl((q.top+q.height/2)/V,-.2,1.2)-.5)*p.k*2}px,0)`})}
 if(live)requestAnimationFrame(tick);else run=0};
const kick=()=>{if(!run){run=1;requestAnimationFrame(tick)}};addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);kick();
// pill switch with a sliding thumb
const pill=(el,cb)=>{const b=$$('button',el),m=$('i',el);let k=0;const mv=()=>{m.style.width=b[k].offsetWidth+'px';m.style.transform=`translateX(${b[k].offsetLeft}px)`};
 const set=i=>{k=i;b.forEach((x,n)=>x.setAttribute('aria-pressed',n===i));mv()};b.forEach((x,i)=>x.onclick=()=>cb(i));new ResizeObserver(mv).observe(el);D.fonts&&D.fonts.ready.then(mv);mv();return set};
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
// hero: the jar lid rolls across and leaves the next slide behind a cream edge
{const h=$('.hero'),A=$$('.hs article'),P=$('.hero .hpz'),sv=$('.crm'),c1=$('.c1'),c2=$('.c2'),ld=$('.ld'),li=$('img',ld),th=$('.hero .pill i'),n=A.length;
 let k=0,w=null,t0=performance.now(),ac=0,vis=1,hov=0,off=RM,raf=0,HW,HH,R,T=6500;
 const ms=()=>{HW=h.clientWidth;HH=h.clientHeight;R=ld.offsetWidth/2;sv.setAttribute('viewBox',`0 0 ${HW} ${HH}`)};new ResizeObserver(ms).observe(h);ms();
 const set=pill($('.hero .pill'),i=>{if(i===(w?w.to:k))return;const s=i>k?-1:1;start(i,s);});
 const bar=()=>th.style.setProperty('--p',off?0:cl(ac/T));
 const end=ok=>{const a=A[w.to],o=A[w.from];a.style.clipPath='';a.classList.remove('nx');if(ok){k=w.to;o.classList.remove('on');o.inert=true;a.classList.add('on');a.inert=false}else set(k);h.classList.remove('wip');w=null;ac=0;bar()};
 const start=(to,s,drag)=>{to=(to+n)%n;if(w)end(w.p>.5);if(to===k)return;h.classList.remove('boot');set(to);if(RM){w={from:k,to};return end(true)}
  A[to].classList.add('nx');h.classList.add('wip');w={from:k,to,s,p:0,a:0,b:1,t:0,d:1700,lag:0,drag,px:null,rot:0};draw(0);go()};
 // edge of the wipe: bends back with speed, with a soft cream ripple
 const draw=dt=>{const M=R+HH*.42,x0=w.s<0?HW+M:-M,x1=w.s<0?-M:HW+M;let X=x0+(x1-x0)*w.p;const y=HH*(.5+.12*Math.sin(w.p*Math.PI));
  if(w.px===null)w.px=X;const v=dt?(X-w.px)/dt:0;w.rot+=(X-w.px)/R*57.3;w.px=X;w.lag+=(cl(v*.16,-.34,.34)*HH-w.lag)*Math.min(1,dt/90||0);
  const E=(q)=>{const u=(q-y)/HH;return X-w.lag*u*u*3.2+w.s*-HH*.05*u*u+Math.sin(q*.011+X*.006)*9+Math.sin(q*.027-X*.009)*4};
  const N=26,e=[];for(let i=0;i<=N;i++){const q=-10+(HH+20)*i/N;e.push([E(q),q])}
  const f=p=>p[0].toFixed(1)+' '+p[1].toFixed(1),side=w.s<0?HW+2000:-2000;
  A[w.to].style.clipPath=`polygon(${[...e,[side,HH+10],[side,-10]].map(p=>p[0].toFixed(1)+'px '+p[1].toFixed(1)+'px').join()})`;
  const tk=q=>{const u=Math.abs(q-y)/HH;return Math.max(5,R*.34*(1-u*1.15))+Math.sin(q*.019+X*.011)*5},l=e.map(([x,q])=>[x-tk(q),q]),r=e.map(([x,q])=>[x+tk(q)*.8,q]).reverse();
  c1.setAttribute('d','M'+l.concat(r).map(f).join('L')+'Z');c2.setAttribute('d','M'+e.map(([x,q])=>f([x-tk(q)*.35,q])).join('L'));
  ld.style.transform=`translate3d(${X-R}px,${y-R}px,0)`;li.style.transform=`rotate(${w.rot}deg)`};
 const loop=t=>{raf=0;const d=Math.min(50,t-t0);t0=t;if(D.hidden)return;
  if(w){if(w.drag){w.p+=(w.g-w.p)*Math.min(1,d/70)}else{w.t+=d;const q=cl(w.t/w.d);w.p=w.a+(w.b-w.a)*(w.rel?1-Math.pow(1-q,3):ease(q));if(q>=1){end(w.b===1);raf=requestAnimationFrame(loop);return}}draw(d)}
  else{if(!vis||off)return;if(!hov&&!$('dialog').open){ac+=d;if(ac>=T)start(k+1,-1);else bar()}}
  if(!raf)raf=requestAnimationFrame(loop)};
 function go(){if(!raf){t0=performance.now();raf=requestAnimationFrame(loop)}}
 P.classList.toggle('off',off);P.setAttribute('aria-label',off?'Play slides':'Pause slides');P.onclick=()=>{off=!off;P.classList.toggle('off',off);P.setAttribute('aria-label',off?'Play slides':'Pause slides');bar();go()};
 if(fine)$$('.ht .bs',h).forEach(e=>{e.onmouseenter=()=>hov=1;e.onmouseleave=()=>hov=0});h.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))hov=1});h.addEventListener('focusout',()=>hov=0);
 // drag or swipe rolls the lid by hand
 let x0=null,y0,dr=0;h.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('button,a')||w)return;x0=e.clientX;y0=e.clientY;dr=0});
 addEventListener('pointermove',e=>{if(x0===null)return;const d=e.clientX-x0;if(!dr){if(Math.abs(d)<12||Math.abs(d)<Math.abs(e.clientY-y0))return;dr=d<0?-1:1;if(RM){start(k-dr,dr);x0=null;return}start(k-dr,dr,1);w.g=0}
  if(w&&w.drag){const M=R+HH*.42,L=HW+2*M,bx=h.getBoundingClientRect().left,f=cl(Math.abs(d)/170),x=e.clientX-bx,tp=dr<0?(HW+M-x)/L:(x+M)/L;w.g=d*dr<0?0:cl(tp*f,0,1)}});
 const up=c=>{if(x0===null)return;x0=null;if(w&&w.drag){const ok=!c&&w.g>.34;Object.assign(w,{drag:0,rel:1,a:w.p,b:ok?1:0,t:0,d:900})}};addEventListener('pointerup',()=>up(0));addEventListener('pointercancel',()=>up(1));h.addEventListener('dragstart',e=>e.preventDefault());
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)go()}).observe(h);D.addEventListener('visibilitychange',go);bar();go()}
// photo ring
{const s=$('.closer'),r=$('.ring'),C=$$('figure',r),T=$$('.rt>div',s),[p,q,z]=$$('.ar button',s),n=C.length,G=4200;let pos=0,to=0,raf=0,t0=0,ac=0,vis=0,hov=0,off=RM,x0=null,s0,lx,v=0,cur=-1;
 const wrap=d=>((d+n/2)%n+n)%n-n/2;
 const draw=()=>{const W=C[0].offsetWidth;C.forEach((c,i)=>{const d=wrap(i-pos),a=Math.abs(d),g=Math.sign(d);c.style.transform=`translate3d(${g*(Math.min(a,1)*.78+Math.max(0,a-1)*.42)*W}px,0,${-Math.min(a,2)*W*.42}px) rotateY(${-g*Math.min(a,1)*38}deg)`;c.style.opacity=cl((1.85-a)/.5);c.style.zIndex=10-Math.round(a*3);c.style.setProperty('--d',cl(a*.34,0,.5))});
  const k=((Math.round(pos)%n)+n)%n;if(k!==cur){cur=k;T.forEach((t,i)=>t.classList.toggle('on',i===k));C.forEach((c,i)=>c.setAttribute('aria-hidden',i!==k))}};
 const loop=t=>{raf=0;const d=Math.min(50,t-t0);t0=t;if(x0===null){pos+=(to-pos)*(1-Math.exp(-d/150));if(Math.abs(to-pos)<.0008)pos=to}draw();const idle=!vis||off||hov||$('dialog').open;if(!idle&&x0===null&&pos===to){ac+=d;if(ac>G){ac=0;to++}}if(vis&&(!off||pos!==to||x0!==null))raf=requestAnimationFrame(loop)};
 const go=()=>{if(!raf){t0=performance.now();raf=requestAnimationFrame(loop)}},mv=d=>{to=Math.round(to)+d;if(RM)pos=to;ac=0;go()};
 p.onclick=()=>mv(-1);q.onclick=()=>mv(1);const lab=()=>{z.classList.toggle('off',off);z.setAttribute('aria-label',off?'Play photos':'Pause photos')};lab();z.onclick=()=>{off=!off;lab();go()};
 r.addEventListener('pointerdown',e=>{if(e.button)return;x0=lx=e.clientX;s0=pos;v=0;go()});addEventListener('pointermove',e=>{if(x0===null)return;v=e.clientX-lx;lx=e.clientX;pos=s0-(e.clientX-x0)/(C[0].offsetWidth*.78)});
 const up=e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)<6&&e.type==='pointerup'){const b=r.getBoundingClientRect(),m=(e.clientX-b.left)/b.width;to=Math.round(pos)+(m<.28?-1:m>.72?1:0)}else to=Math.round(pos-v*.03);ac=0;go()};addEventListener('pointerup',up);addEventListener('pointercancel',up);r.addEventListener('dragstart',e=>e.preventDefault());
 if(fine){r.onmouseenter=()=>hov=1;r.onmouseleave=()=>hov=0}new ResizeObserver(draw).observe(r);new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)go()}).observe(r);draw()}
// routine plays through step by step
{const s=$('.night'),O=$$('.run',s);let k=0;const play=()=>{O.forEach((o,i)=>{o.hidden=i!==k;o.classList.remove('play')});void O[k].offsetWidth;O[k].classList.add('play')};const set=pill($('.pill',s),i=>{k=i;set(i);play()});$('.again',s).onclick=play;
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();play()}},{threshold:.35}).observe(O[0])}
{const o=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('hold',!e.isIntersecting)));$$('.fl').forEach(f=>o.observe(f.parentNode))}
// reviews
{const R=window.REVIEWS||[],box=$('#rl'),sv=$('.stars svg').outerHTML;if(R.length){const t=$('.trk',box);R.forEach(r=>{const c=D.createElement('article');c.className='rc';const s=D.createElement('div');s.className='sr';s.setAttribute('role','img');s.setAttribute('aria-label',r.stars+' out of 5 stars');s.innerHTML=sv.repeat(cl(r.stars,1,5));c.append(s);if(r.photo){const m=new Image;m.src=r.photo;m.alt='Photo from '+r.name;m.loading='lazy';c.append(m)}const p=D.createElement('p');p.textContent=r.text;const b=D.createElement('b');b.textContent=r.name+(r.city?', '+r.city:'');c.append(p,b);t.append(c)});box.hidden=false}
 const f=$('#rf'),L5=$$('.stars label');f.addEventListener('change',()=>{const v=+(f.elements.stars.value||0);L5.forEach((l,i)=>l.classList.toggle('l',i<v))});
 f.onsubmit=e=>{e.preventDefault();const o=$('#rn'),q=f.elements,v=q.stars.value,bad=(m,x)=>{o.textContent=m;o.classList.add('er');x.focus()};if(!v)return bad('Choose a star rating.',$('.stars input'));if(!q.rname.value.trim())return bad('Add your name.',q.rname);if(!q.rtext.value.trim())return bad('Write a few words about the cream.',q.rtext);
  window.open('https://wa.me/917892782154?text='+encodeURIComponent(`*Luvaa review*\nRating: ${v} out of 5\nName: ${q.rname.value.trim()}${q.rcity.value.trim()?'\nCity: '+q.rcity.value.trim():''}\n\n${q.rtext.value.trim()}`),'_blank','noopener');o.classList.remove('er');o.textContent='Opening WhatsApp. Press send there to finish.'}}
// slider
$$('.sl').forEach(s=>{const t=$('.trk',s),[p,q]=$$('.ar button',s),st=()=>{p.disabled=t.scrollLeft<8;q.disabled=t.scrollLeft>t.scrollWidth-t.clientWidth-8};t.addEventListener('scroll',st,{passive:true});new ResizeObserver(st).observe(t);const go=d=>t.scrollBy({left:d*460,behavior:RM?'auto':'smooth'});p.onclick=()=>go(-1);q.onclick=()=>go(1);
 if(!fine)return;let dn=0,x0,s0,mv=0,v=0,lx;t.addEventListener('pointerdown',e=>{if(e.button)return;dn=1;mv=0;x0=lx=e.clientX;s0=t.scrollLeft;v=0});addEventListener('pointermove',e=>{if(!dn)return;const d=e.clientX-x0;if(Math.abs(d)>5){mv=1;t.classList.add('dr')}if(mv){t.scrollLeft=s0-d;v=e.clientX-lx;lx=e.clientX}});addEventListener('pointerup',()=>{if(!dn)return;dn=0;if(!mv)return;const g=()=>{if(dn||Math.abs(v)<.5){t.classList.remove('dr');return}t.scrollLeft-=v;v*=.93;requestAnimationFrame(g)};g()});t.addEventListener('dragstart',e=>e.preventDefault())});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.up').forEach(e=>io.observe(e));
new IntersectionObserver(e=>D.body.classList.toggle('atbuy',e[0].isIntersecting)).observe($('#order'));
// order
const P=799,OFF=200,dg=$('dialog'),inr=v=>'₹'+v.toLocaleString('en-IN'),rng=$('#jr'),num=$('.num span'),JR=$$('.jars img');let k=1,sh=OFF,nr=0;
const roll=g=>{cancelAnimationFrame(nr);if(RM){sh=g;num.textContent=g.toLocaleString('en-IN');return}const a=sh,t0=performance.now(),f=t=>{const q=cl((t-t0)/550);sh=Math.round(a+(g-a)*(1-Math.pow(1-q,3)));num.textContent=sh.toLocaleString('en-IN');if(q<1)nr=requestAnimationFrame(f)};nr=requestAnimationFrame(f)};
const msg=()=>{const f=$('#of').elements,v=q=>f[q].value.trim();return{v,t:(g='')=>`*Luvaa order request*\nLuvaa Mixing Whitening Cream, 30 g\nQuantity: ${k}\n*Total: ₹${k*P}*\n\nName: ${v('name')||g}\nPhone: ${v('phone')||g}\nAddress: ${v('street')||g}\n${v('post')?'Post: '+v('post')+'\n':''}City: ${v('city')||g}\nDistrict: ${v('district')||g}\nState: ${v('state')||g}\nPIN: ${v('pin')||g}\nCountry: India${v('note')?'\nNote: '+v('note'):''}`}};
const prev=()=>{const b=$('#pv');b.replaceChildren(...msg().t('…').split('\n').flatMap(l=>{const m=l.match(/^\*(.*)\*$/);if(m){const s=D.createElement('strong');s.textContent=m[1];return[s,'\n']}return[l+'\n']}))};$('#of').addEventListener('input',prev);
const sync=()=>{$$('.qt output').forEach(o=>o.textContent=k);$$('.tot').forEach(o=>o.textContent=inr(k*P));$$('.was').forEach(o=>o.textContent=inr(k*(P+OFF)));$$('[data-q="-1"]').forEach(b=>b.disabled=k<2);rng.value=k;rng.style.setProperty('--v',(cl(k,1,10)-1)/9);const w=k+(k>1?' jars':' jar');$('.jn').textContent=w;rng.setAttribute('aria-valuetext',w);$('#sv').textContent=`You save ${inr(k*OFF)} on ${w}`;JR.forEach((j,i)=>j.classList.toggle('in',i<k));roll(k*OFF);prev()};rng.oninput=()=>{k=+rng.value;sync()};
$$('[data-q]').forEach(b=>b.onclick=()=>{k=cl(k+ +b.dataset.q,1,20);sync()});sync();
$$('.go').forEach(b=>b.onclick=()=>{dg.showModal();dg.scrollTop=0;L&&L.stop();D.body.style.overflow='hidden'});dg.addEventListener('close',()=>{L&&L.start();D.body.style.overflow=''});dg.addEventListener('click',e=>{if(e.target===dg||e.target.closest('.x'))dg.close()});
$('#of').onsubmit=e=>{e.preventDefault();const f=e.target.elements,o=$('#on'),v=q=>f[q].value.trim(),bad=(q,m)=>{o.textContent=m;o.classList.add('er');f[q].focus();return true};
 for(const[q,m]of[['name','Add your full name.'],['phone','Add your phone number.'],['street','Add your house and street.'],['city','Add your city.'],['district','Add your district.'],['state','Add your state.'],['pin','Add your PIN code.']])if(!v(q))return bad(q,m);
 if(v('phone').replace(/\D/g,'').length<10)return bad('phone','Check the phone number. It needs at least 10 digits.');if(!/^\d{6}$/.test(v('pin').replace(/\s/g,'')))return bad('pin','Check the PIN code. It needs 6 digits.');
 const t=msg().t();
 window.open('https://wa.me/917892782154?text='+encodeURIComponent(t),'_blank','noopener');o.classList.remove('er');o.textContent='Opening WhatsApp. Press send there to finish.'};
})();
