(()=>{const out=$('#out'),input=$('#in');
const say=t=>{const p=document.createElement('p');p.textContent=t;out.append(p);out.scrollTop=out.scrollHeight};
const INFO={about:'.NET developer focused on backend engineering and modern web development.',experience:'Irancell (MTN Irancell), 9 Esfand 1404 to present.',skills:Object.entries(SKILLS).map(([k,v])=>`${k}: ${v.split(',').join(', ')}`).join('\n'),projects:PROJECTS.map(p=>'• '+p.name).join('\n'),contact:'mahdimohammadimolahajiloo@gmail.com'};
const run=c=>{c=c.trim().toLowerCase();if(!c)return;say('$ '+c);
if(c==='clear')return out.textContent='';if(c==='theme'){$('#theme').click();return say('Theme switched.')}
if(c==='help')return say('about, experience, skills, projects, contact, open <name>, theme, clear');
if(c.startsWith('open ')){const s=document.getElementById(c.slice(5));return s?.matches('section')?s.scrollIntoView():say('No such section.')}
say(Object.hasOwn(INFO,c)?INFO[c]+`\n(type "open ${c}" to view)`:'Command not found. Try help.')};
$('#cmd').onsubmit=e=>{e.preventDefault();run(input.value);input.value=''};
document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>run(b.textContent));
$('#run').onclick=()=>{say('$ dotnet run\nBuilding meaningful software...\nHello from Mehdi!')}})();
