(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],D=document;D.documentElement.classList.add('js');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=t=>t*t*(3-2*t);
let L=null;if(!RM&&fine&&window.Lenis){L=new Lenis({lerp:.1,prevent:n=>!!n.closest('dialog')});const r=t=>{L.raf(t);requestAnimationFrame(r)};requestAnimationFrame(r)}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.hash);if(!t)return;e.preventDefault();L?L.scrollTo(t,{offset:-70,duration:1.3}):t.scrollIntoView({behavior:RM?'auto':'smooth'})}));
// scroll story
const film=$('.film'),cv=$('#cv'),cx=cv.getContext('2d'),N=+film.dataset.n,F=[],S=$$('.st'),dots=$$('.dots i'),B='#f9e7e8';let W,H,cur=0,last=-1,box;
const load=i=>new Promise(r=>{if(F[i])return r();const m=new Image;m.onload=()=>{F[i]=m;paint(true);r()};m.onerror=r;m.src=`film/${String(i).padStart(2,'0')}.webp`});
const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);cx.imageSmoothingQuality='high';paint(true)};
const key=(t,p)=>{for(let i=1;i<p.length;i++)if(t<=p[i][0]){const[a,x]=p[i-1],[b,y]=p[i];return x+(y-x)*ss((t-a)/(b-a))}return p.at(-1)[1]};
function paint(f){const i=Math.round(cur);if(!f&&i===last)return;let k=i;while(k>0&&!F[k])k--;const m=F[k];if(!m)return;last=F[i]?i:-1;const t=i/(N-1),tall=W/H<1||W<=900;let w,h,x,y;
 if(tall){w=W*key(t,[[0,2.05],[.4,1.75],[.66,1.6],[1,1.42]]);h=w/1.6;x=W/2-.67*w;y=H*.71-h*.53}else{w=Math.max(W,H*1.6);h=w/1.6;x=W-w;y=(H-h)/2}
 cx.fillStyle=B;cx.fillRect(0,0,W,H);cx.drawImage(m,x,y,w,h);
 const g=(a,b)=>{const q=cx.createLinearGradient(0,a,0,b);q.addColorStop(0,'rgba(249,231,232,0)');q.addColorStop(1,B);cx.fillStyle=q;cx.fillRect(0,Math.min(a,b),W,Math.abs(b-a)+1)};if(y>0)g(y+60,y);if(y+h<H+1){g(y+h-70,y+h)}}
if(RM)load(0);else load(0).then(async()=>{for(const s of[6,3,1])await Promise.all([...Array(N).keys()].filter(i=>i%s===0||i===N-1).map(load))});
new ResizeObserver(size).observe(cv);size();
const n=S.length,nav=$('.nav'),steps=$$('.night .t li');
const tick=()=>{nav.classList.toggle('on',scrollY>12);
 if(!RM){const r=film.getBoundingClientRect(),p=cl(-r.top/(r.height-H));const g=cl((p-.02)/.9)*(N-1);cur+=(g-cur)*.16;if(Math.abs(g-cur)<.02)cur=g;
  if(r.bottom>0){paint();S.forEach((s,i)=>{const a=i/n,b=(i+1)/n,o=(i?cl((p-a-.015)/.05):1)*(i<n-1?1-cl((p-b+.05)/.05):1);s.style.opacity=o;s.style.visibility=o<.02?'hidden':'visible';s.style.transform=`translateY(${p<a+.07&&i?26*(1-o):-26*(1-o)}px)`;dots[i].style.setProperty('--p',cl((p-a)*n))})}
  const c=innerHeight*.6;let at=-1;steps.forEach((s,i)=>{if(s.getBoundingClientRect().top<c)at=i});steps.forEach((s,i)=>s.classList.toggle('at',i<=at))}
 requestAnimationFrame(tick)};tick();
// slider
$$('.sl').forEach(s=>{const t=$('.trk',s),[p,q]=$$('.ar button',s),st=()=>{p.disabled=t.scrollLeft<8;q.disabled=t.scrollLeft>t.scrollWidth-t.clientWidth-8};t.addEventListener('scroll',st,{passive:true});new ResizeObserver(st).observe(t);const go=d=>t.scrollBy({left:d*460,behavior:RM?'auto':'smooth'});p.onclick=()=>go(-1);q.onclick=()=>go(1);
 if(!fine)return;let dn=0,x0,s0,mv=0,v=0,lx;t.addEventListener('pointerdown',e=>{if(e.button)return;dn=1;mv=0;x0=lx=e.clientX;s0=t.scrollLeft;v=0});addEventListener('pointermove',e=>{if(!dn)return;const d=e.clientX-x0;if(Math.abs(d)>5){mv=1;t.classList.add('dr')}if(mv){t.scrollLeft=s0-d;v=e.clientX-lx;lx=e.clientX}});addEventListener('pointerup',()=>{if(!dn)return;dn=0;if(!mv)return;const g=()=>{if(dn||Math.abs(v)<.5){t.classList.remove('dr');return}t.scrollLeft-=v;v*=.93;requestAnimationFrame(g)};g()});t.addEventListener('dragstart',e=>e.preventDefault())});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.up').forEach(e=>io.observe(e));
new IntersectionObserver(e=>D.body.classList.toggle('atbuy',e[0].isIntersecting)).observe($('#order'));
// order
const P=799,dg=$('dialog');let k=1;const sync=()=>{$$('.qt output').forEach(o=>o.textContent=k);$$('.tot').forEach(o=>o.textContent='₹'+(k*P).toLocaleString('en-IN'));$$('[data-q="-1"]').forEach(b=>b.disabled=k<2)};
$$('[data-q]').forEach(b=>b.onclick=()=>{k=cl(k+ +b.dataset.q,1,20);sync()});sync();
$$('.go').forEach(b=>b.onclick=()=>{dg.showModal();dg.scrollTop=0;L&&L.stop();D.body.style.overflow='hidden'});dg.addEventListener('close',()=>{L&&L.start();D.body.style.overflow=''});dg.addEventListener('click',e=>{if(e.target===dg||e.target.closest('.x'))dg.close()});
$('#of').onsubmit=e=>{e.preventDefault();const f=e.target.elements,o=$('#on'),v=q=>f[q].value.trim(),bad=(q,m)=>{o.textContent=m;o.classList.add('er');f[q].focus();return true};
 for(const[q,m]of[['name','Add your full name.'],['phone','Add your phone number.'],['street','Add your house and street.'],['city','Add your city.'],['district','Add your district.'],['state','Add your state.'],['pin','Add your PIN code.']])if(!v(q))return bad(q,m);
 if(v('phone').replace(/\D/g,'').length<10)return bad('phone','Check the phone number. It needs at least 10 digits.');if(!/^\d{6}$/.test(v('pin').replace(/\s/g,'')))return bad('pin','Check the PIN code. It needs 6 digits.');
 const t=`*Luvaa order request*\nLuvaa Mixing Whitening Cream, 30 g\nQuantity: ${k}\n*Total: ₹${k*P}*\n\nName: ${v('name')}\nPhone: ${v('phone')}\nAddress: ${v('street')}\n${v('post')?'Post: '+v('post')+'\n':''}City: ${v('city')}\nDistrict: ${v('district')}\nState: ${v('state')}\nPIN: ${v('pin')}\nCountry: India${v('note')?'\nNote: '+v('note'):''}`;
 window.open('https://wa.me/917892782154?text='+encodeURIComponent(t),'_blank','noopener');o.classList.remove('er');o.textContent='Opening WhatsApp. Press send there to finish.'};
})();
