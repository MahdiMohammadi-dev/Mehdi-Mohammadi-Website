const CONFIG={linkedin:'https://www.linkedin.com/in/mehdi-mohammadi-molahajiloo-a5149a365'};
document.querySelectorAll('.linkedin').forEach(a=>{a.href=CONFIG.linkedin;a.target='_blank';a.rel='noopener'});
$('#year').textContent=new Date().getFullYear();
const onScroll=()=>{const h=document.documentElement.scrollHeight-innerHeight;$('#progress').style.transform=`scaleX(${h?scrollY/h:0})`;$('#pos').textContent=Math.round(h?scrollY/h*100:0)+'%';$('#top').classList.toggle('show',scrollY>600)};
addEventListener('scroll',onScroll,{passive:true});onScroll();$('#top').onclick=()=>scrollTo({top:0});
