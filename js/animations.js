(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -60px'});
document.querySelectorAll('.reveal').forEach(x=>io.observe(x));
const el=$('#typed'),roles=['.NET Developer','Full-Stack Engineer','Software Engineer'];let r=0;const next=()=>el.textContent=roles[r++%roles.length];next();
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(next,2200)})();
