(()=>{const m=$('#menu'),b=$('#burger');const set=o=>{m.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
b.onclick=()=>set(!m.classList.contains('open'));m.onclick=e=>e.target.matches('a')&&set(false);addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)[...m.children].forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55%'});
document.querySelectorAll('section[id]').forEach(s=>io.observe(s))})();
