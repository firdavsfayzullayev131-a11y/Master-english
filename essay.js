/* Essay Bank: Simon Corcoran "Ideas for IELTS Topics" — 24 mavzu, g'oya + o'zbekcha tarjima. Ma'lumot: essay-data.js */
(()=>{
const $=s=>root.querySelector(s),esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const css=document.createElement('style');
css.textContent=`#eb{position:fixed;inset:0;z-index:10000;background:#17132f;color:#fff;overflow:auto;padding:16px 16px 60px;font:16px/1.5 system-ui,sans-serif;display:none}
#eb>div{max-width:620px;margin:auto}#eb h2{margin:10px 0 4px;font-size:22px}#eb h3{margin:18px 0 6px;font-size:16px;color:#c9c0ff}
#eb button{font:inherit;border:0;border-radius:12px;padding:9px 13px;margin:3px 2px;background:#6d4aff;color:#fff;cursor:pointer}#eb button.g{background:#2f2a57}
#eb .mut,#eb small{color:#a29dcc}#eb input{width:100%;box-sizing:border-box;padding:11px;border-radius:12px;border:0;font:16px system-ui;background:#fff;color:#111;margin:8px 0}
#eb .tc{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#241f45;padding:12px 14px;border-radius:16px;margin:7px 0}
#eb .tc .n{flex:none;width:40px;height:40px;border-radius:12px;background:#6d4aff;display:grid;place-items:center;font-weight:800}
#eb .id{background:#241f45;border-radius:14px;padding:11px 14px;margin:7px 0}#eb .id b{font-weight:600;display:block}#eb .id .u{color:#c9c0ff;margin-top:4px;display:block}
#eb .id .ac{float:right;margin-left:8px}#eb .id .ac button{padding:3px 8px;margin:0 0 0 3px}#eb .hid .u{filter:blur(7px);cursor:pointer;user-select:none}`;
document.head.append(css);
const root=document.createElement('div');root.id='eb';document.body.append(root);
let hide=get('eb_hide',false);
const view=h=>{root.style.display='block';root.innerHTML='<div>'+h+'</div>';root.scrollTop=0;try{speechSynthesis.cancel()}catch(e){}};
const say=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.9;speechSynthesis.speak(u)}catch(e){}};
const star=get('eb_star',[]);
const item=(e,u,k)=>'<div class="id'+(hide?' hid':'')+'"><span class="ac"><button class="g" data-s="'+k+'">🔊</button><button class="g" data-f="'+k+'">'+(star.includes(e)?'⭐':'☆')+'</button></span><b>'+esc(e)+'</b><span class="u">'+esc(u)+'</span></div>';
function bind(list){root.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>say(list[+b.dataset.s][0]));
  root.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const e=list[+b.dataset.f][0],i=star.indexOf(e);i<0?star.push(e):star.splice(i,1);put('eb_star',star);b.textContent=i<0?'⭐':'☆'});
  root.querySelectorAll('.hid .u').forEach(u=>u.onclick=()=>u.parentNode.classList.remove('hid'))}
function home(q){q=(q||'').trim().toLowerCase();
  const res=q.length>1?ESSAY.flatMap(t=>t.s.flatMap(s=>s.i.filter(p=>(p[0]+' '+p[1]).toLowerCase().includes(q)).map(p=>p))):[];
  view('<div style="display:flex;gap:6px"><button id="x" class="g">✕ Yopish</button><button id="sv" class="g">⭐ Saqlanganlar ('+star.length+')</button></div><h2>📝 Essay Bank</h2><p class="mut">IELTS Writing Task 2 — 24 mavzu bo‘yicha g‘oyalar va o‘zbekcha tarjimasi. Muallif: Simon Corcoran.</p><input id="q" placeholder="🔍 Qidirish (inglizcha yoki o‘zbekcha)" value="'+esc(q)+'">'
   +(q.length>1?'<div id="rs">'+(res.length?res.slice(0,60).map((p,k)=>item(p[0],p[1],k)).join(''):'<p class="mut">Topilmadi.</p>')+'</div>':ESSAY.map(t=>'<button class="tc" data-t="'+t.n+'"><span class="n">'+t.n+'</span><span><b>'+esc(t.t)+'</b><br><small>'+esc(t.tu)+' · '+t.s.reduce((a,s)=>a+s.i.length,0)+' ta g‘oya</small></span></button>').join('')));
  $('#x').onclick=()=>{root.style.display='none'};$('#sv').onclick=saved;
  const qi=$('#q');qi.oninput=()=>{clearTimeout(qi._t);qi._t=setTimeout(()=>{home(qi.value);const n=$('#q');n.focus();n.setSelectionRange(n.value.length,n.value.length)},350)};
  if(q.length>1)bind(res.slice(0,60));
  root.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>topic(+b.dataset.t))}
function saved(){const all=ESSAY.flatMap(t=>t.s.flatMap(s=>s.i)),l=star.map(e=>all.find(p=>p[0]===e)).filter(Boolean);
  view('<button id="b" class="g">←</button><h2>⭐ Saqlanganlar</h2>'+(l.map((p,k)=>item(p[0],p[1],k)).join('')||'<p class="mut">Hali bo‘sh. G‘oyadagi ☆ tugmasini bosing.</p>'));$('#b').onclick=()=>home();bind(l)}
function topic(n){const t=ESSAY.find(x=>x.n===n),list=[];{const sn=get('eb_seen',[]);if(!sn.includes(n)){sn.push(n);put('eb_seen',sn);window.pfLog&&window.pfLog('essay')}}
  view('<button id="b" class="g">←</button><button id="hd" class="g">'+(hide?'👁 Tarjimani ko‘rsatish':'🙈 Tarjimani yashirish')+'</button><h2>'+t.n+'. '+esc(t.t)+'</h2><p class="mut">'+esc(t.tu)+'</p>'
   +t.s.map(s=>'<h3>'+esc(s.h)+'<br><small>'+esc(s.hu)+'</small></h3>'+s.i.map(p=>{list.push(p);return item(p[0],p[1],list.length-1)}).join('')).join(''));
  $('#b').onclick=()=>home();$('#hd').onclick=()=>{hide=!hide;put('eb_hide',hide);topic(n)};bind(list)}
window.openEssay=()=>window.ESSAY?home():alert('Ma’lumot yuklanmadi');
})();
