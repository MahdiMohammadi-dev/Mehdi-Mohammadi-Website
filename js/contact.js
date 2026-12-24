(()=>{const EMAIL='mahdimohammadimolahajiloo@gmail.com',f=$('#form'),out=$('#feedback');
$('#copy').onclick=async e=>{try{await navigator.clipboard.writeText(EMAIL);e.target.textContent='Email copied'}catch(x){out.textContent='Copy failed. Select the email address above.'}};
f.onsubmit=e=>{e.preventDefault();const fields=[...f.querySelectorAll('input,textarea')];fields.forEach(i=>i.setAttribute('aria-invalid',!i.value.trim()||!i.checkValidity()));
const bad=fields.find(i=>i.getAttribute('aria-invalid')==='true');if(bad){out.textContent=`Enter a valid ${bad.name}.`;return bad.focus()}
const d=Object.fromEntries(new FormData(f));location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(`${d.message}\n\n${d.name}\n${d.email}`)}`;
out.textContent='Your email app should open with a draft. Send it there, or copy the address above.'}})();
