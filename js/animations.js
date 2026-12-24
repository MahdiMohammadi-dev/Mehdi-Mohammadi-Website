(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -60px'});
document.querySelectorAll('.reveal').forEach(x=>io.observe(x));
const el=$('#typed'),roles=['.NET Developer','Full-Stack Engineer','Software Engineer'];let r=0,n=0,d=1;
if(calm){el.textContent=roles[0];return}
(function type(){el.textContent=roles[r].slice(0,n+=d);let wait=d>0?80:40;if(n===roles[r].length){d=-1;wait=1500}else if(!n){d=1;r=(r+1)%roles.length}setTimeout(type,wait)})();
if(!matchMedia('(hover:hover)').matches)return;
let cur;const reset=()=>{cur?.style.removeProperty('--rx');cur?.style.removeProperty('--ry');cur=null};
document.addEventListener('pointermove',e=>{const t=e.target.closest('[data-tilt],.grid>*');if(t!==cur)reset();if(!t)return;cur=t;const q=t.getBoundingClientRect(),max=t.dataset.tilt!==undefined?14:7;
t.style.setProperty('--ry',((e.clientX-q.left)/q.width-.5)*max+'deg');t.style.setProperty('--rx',(.5-(e.clientY-q.top)/q.height)*max+'deg')});
document.documentElement.addEventListener('pointerleave',reset)})();
