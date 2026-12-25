(()=>{
const h=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
document.head.insertAdjacentHTML('beforeend','<style>#show{display:none}#cuenta,#espect{text-align:center}#cuenta{--fondo:var(--noche);background:var(--fondo);color:#fff}#espect{--fondo:#fff;background:#fff}.reloj{display:flex;justify-content:center;gap:8px}.reloj div{flex:1;max-width:90px;background:#ffffff22;border:2px solid #ffffff44;border-radius:16px;padding:10px 0}.reloj b{display:block;font:2.2rem "Lilita One",sans-serif;color:var(--sol)}.chips span{display:inline-block;background:var(--crema);color:var(--noche);font-weight:900;border-radius:30px;padding:9px 16px;margin:4px}</style>');
const gira=document.getElementById('gira');
gira.insertAdjacentHTML('beforebegin','<section id="cuenta" hidden></section><section id="espect"><h2 id="et">Un Mundo Infantil, El Musical</h2><p id="ed">Una aventura que recordarán: un musical para cantar, bailar y jugar en familia, lleno de color, música y personajes divertidos. Pensado para que pequeños y mayores disfruten juntos.</p><p class="chips"><span>★ Canta y baila</span><span>★ Personajes divertidos</span><span>★ Para toda la familia</span></p><a class="btn" href="#gira">📅 Ver próximas fechas</a></section>');
fetch('/api/data').then(r=>r.ok?r.json():{}).then(S=>{
const c=S.cfg||{};if(c.titulo)et.textContent=c.titulo;if(c.descripcion)ed.textContent=c.descripcion;
const f=g=>new Date(g.fecha+'T'+(g.hora||'00:00'));
const g=(S.gira||[]).filter(x=>x.fecha&&f(x)>Date.now()).sort((a,b)=>f(a)-f(b))[0];
if(!g)return;const s=document.getElementById('cuenta'),url=/^https:\/\//.test(g.entradas||'')?g.entradas:c.entradas;
s.innerHTML='<h2>✨ Próximo show</h2><div class="reloj">'+['Días','Horas','Min','Seg'].map(t=>'<div><b></b>'+t+'</div>').join('')+'</div><h3>'+f(g).toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'</h3><p>📍 '+h(g.ciudad)+' — '+h(g.lugar)+(g.hora?'<br>🕔 '+h(g.hora)+' h':'')+'</p>'+(/^https:\/\//.test(url||'')?'<a class="btn sec comprar" href="'+h(url)+'">🎟 Comprar entradas</a>':'');
s.hidden=false;const b=s.querySelectorAll('.reloj b');
const tic=()=>{let t=Math.max(0,(f(g)-Date.now())/1000|0);[t/86400,t/3600%24,t/60%60,t%60].forEach((n,i)=>b[i].textContent=String(n|0).padStart(2,'0'))};tic();setInterval(tic,1000)}).catch(()=>{});
})();
