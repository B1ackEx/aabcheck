const T=[
["Incremental innovation","Small improvements to something that already exists, such as a faster process or a better feature.","AabCheck could improve over time in that way, but its core idea is larger than a single upgrade, so this is not its main category.",0],
["Radical innovation","A major breakthrough or a fundamentally new technology or way of doing something.","AabCheck relies on laboratories, filtration stations, QR codes and web pages that already exist. It does not introduce a new technology, so radical does not fit.",0],
["Disruptive innovation","A simpler or cheaper alternative that reaches people a market has under-served and gradually changes that market.","AabCheck may widen access to water information, but it is too early to claim it would disrupt the water sector. We make no such claim.",0],
["Architectural innovation","Existing components combined in a new way, so that the links between them create the value.","AabCheck joins water-testing laboratories, filtration stations, a digital directory, QR codes and public feedback into one connected service. None of the parts is new. The change is in how they work together to make trusted information easy to reach.",1]];
const tabs=[...document.querySelectorAll(".tab")],pn=document.getElementById("pn");
function show(i,focus){tabs.forEach((t,k)=>{t.setAttribute("aria-selected",k==i);t.tabIndex=k==i?0:-1});
const d=T[i];pn.setAttribute("aria-labelledby","t"+i);
pn.innerHTML=(d[3]?'<span class="fit">AabCheck\'s category</span>':"")+"<h3>"+d[0]+"</h3><p>"+d[1]+"</p><p>"+d[2]+"</p>";
if(focus)tabs[i].focus()}
tabs.forEach((t,i)=>{t.onclick=()=>show(i);t.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();show((i+k+4)%4,true)}if(e.key=="Home"){e.preventDefault();show(0,true)}if(e.key=="End"){e.preventDefault();show(3,true)}}});
show(3);
const f=document.getElementById("wf"),m=document.getElementById("m");
const chk=[["n",v=>v.trim().length>=2,"Enter your name (at least 2 characters).","en"],["e",v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),"Enter a valid email address, like name@example.com.","ee"],["r",v=>v!=="","Choose the option that describes you.","er"]];
function run(){let ok=true,first;chk.forEach(([id,t,msg,eid])=>{const el=document.getElementById(id),bad=!t(el.value);el.setAttribute("aria-invalid",bad);document.getElementById(eid).textContent=bad?msg:"";if(bad){ok=false;first=first||el}});return[ok,first]}
f.addEventListener("submit",e=>{e.preventDefault();const[ok,first]=run();
if(!ok){m.className="msg bad";m.textContent="Fix the highlighted fields and try again.";first.focus();return}
m.className="msg ok";m.textContent="Your entry is valid. This prototype has no backend, so nothing was sent or saved.";f.reset();chk.forEach(([id])=>document.getElementById(id).removeAttribute("aria-invalid"))});
f.addEventListener("input",e=>{if(e.target.getAttribute("aria-invalid")=="true")run()});
document.getElementById("y").textContent=new Date().getFullYear();
