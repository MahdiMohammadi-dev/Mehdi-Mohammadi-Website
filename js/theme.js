(()=>{const b=$('#theme'),r=document.documentElement,label=()=>b.textContent=r.dataset.theme==='dark'?'Light':'Dark';
b.setAttribute('aria-label','Toggle color theme');label();b.onclick=()=>{r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';try{localStorage.theme=r.dataset.theme}catch(e){}label()}})();
