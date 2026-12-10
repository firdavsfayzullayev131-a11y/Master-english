/* Dictation + Shadowing (Part 1–6, har birida 25 mashq). Ma'lumot: dictation-data.js (window.DICT) */
(()=>{
const PARTS={1:['Qisqa gaplar','8 ta gap'],2:['Monolog','e’lon, ma’lumot'],3:['4 ta so‘zlovchi','fikrlar'],4:['Joy tavsifi','yo‘nalish, xarita'],5:['Dialoglar','3 ta suhbat'],6:['Ma’ruza','uzun monolog']};
const $=s=>root.querySelector(s), esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}}, put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const css=document.createElement('style');
css.textContent=`#dx{position:fixed;inset:0;z-index:10000;background:#17132f;color:#fff;overflow:auto;padding:16px 16px 60px;font:16px/1.5 system-ui,sans-serif;display:none;-webkit-overflow-scrolling:touch}
#dx>div{max-width:620px;margin:auto}#dx h2{margin:10px 0 4px;font-size:22px}#dx h3{margin:16px 0 6px;font-size:16px;color:#c9c0ff}
#dx button{font:inherit;border:0;border-radius:12px;padding:10px 14px;margin:3px 2px;background:#6d4aff;color:#fff;cursor:pointer}
#dx button.g{background:#2f2a57}#dx button.big{display:block;width:100%;padding:14px;font-weight:700}#dx button.ok{background:#16a34a}#dx button.bad{background:#dc2626}
#dx button:disabled{opacity:.45}
#dx .c{background:#241f45;border-radius:14px;padding:12px 14px;margin:8px 0}#dx small,#dx .mut{color:#a29dcc}
#dx .pc{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#241f45;padding:14px;border-radius:16px;margin:8px 0}
#dx .pc b{font-size:17px}#dx .pc .n{flex:none;width:44px;height:44px;border-radius:12px;background:#6d4aff;display:grid;place-items:center;font-weight:800;font-size:18px}
#dx .gr{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:10px 0}#dx .gr button{margin:0;padding:12px 0;background:#2f2a57;font-weight:700;position:relative}
#dx .gr button.done{background:#16a34a}#dx .gr button i{position:absolute;bottom:1px;left:0;right:0;font:10px system-ui;opacity:.9;font-style:normal}
#dx textarea{width:100%;box-sizing:border-box;min-height:96px;padding:12px;border-radius:12px;border:2px solid #3a3470;background:#fff;color:#111;font:17px/1.4 system-ui;margin:8px 0;resize:vertical}
#dx .bar{height:8px;background:#2f2a57;border-radius:6px;overflow:hidden;margin:8px 0}#dx .bar i{display:block;height:100%;background:#8b5cf6}
#dx .w{display:inline-block;margin:2px 3px;padding:1px 6px;border-radius:7px;font-weight:600}
#dx .w.ok{background:#14532d;color:#86efac}#dx .w.no{background:#7f1d1d;color:#fca5a5}#dx .w.x{text-decoration:line-through}#dx .w.m{background:#7f1d1d;color:#fca5a5;letter-spacing:1px}
#dx .sg{margin:6px 0;padding:8px 10px;border-radius:10px;line-height:1.9;cursor:pointer;border:2px solid transparent}
#dx .sg.cur{border-color:#8b5cf6;background:#2a2452}#dx .sg.you{border-color:#f59e0b;background:#3a2c10}
#dx .sg span{padding:1px 2px;border-radius:5px;transition:background .1s}#dx .sg span.on{background:#facc15;color:#111}#dx .sg span.dn{color:#a29dcc}
#dx .sg .gl{display:block;font-size:12px;color:#a29dcc;text-transform:uppercase;letter-spacing:.5px}
#dx .tag{display:inline-block;font-size:12px;padding:2px 8px;border-radius:20px;background:#3a3470;margin-left:6px}
#dx .row{display:flex;gap:6px;flex-wrap:wrap;align-items:center}#dx .row>*{flex:none}
#dx .rs{display:flex;align-items:center;gap:10px;margin:6px 0}#dx .rs .bar{flex:1;margin:0}`;
document.head.append(css);
const root=document.createElement('div');root.id='dx';document.body.append(root);

/* ---------- ovoz ---------- */
let voices=[];const lv=()=>{try{voices=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang))}catch(e){}};
try{lv();speechSynthesis.onvoiceschanged=lv}catch(e){}
let token=0,timers=[];
const clr=()=>{timers.forEach(clearInterval);timers.forEach(clearTimeout);timers=[]};
function stop(){token++;clr();try{speechSynthesis.cancel()}catch(e){}root&&root.querySelectorAll('.sg span.on,.sg span.dn').forEach(s=>s.className='');root&&root.querySelectorAll('.sg.cur,.sg.you').forEach(s=>s.classList.remove('cur','you'))}
function pick(sp){const gb=voices.filter(v=>/en-GB/i.test(v.lang)),pool=gb.length>1?gb:voices;return pool.length?pool[sp%pool.length]:null}
const estDur=(t,rate)=>Math.max(1.2,t.length*0.068/rate);
function utter(t,rate,sp){const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=rate;const v=pick(sp||0);if(v){u.voice=v;u.lang=v.lang}if(voices.length<2&&sp)u.pitch=.8;return u}
function say(t,rate,sp){if(!window.speechSynthesis)return alert('Bu brauzer ovozni qo‘llamaydi (Chrome’da sinang)');stop();speechSynthesis.speak(utter(t,rate||.9,sp))}
/* bitta bo'lakni o'qish + so'zlarni ketma-ket belgilash (karaoke) */
function speakSeg(seg,rate,p,done){
  if(!window.speechSynthesis){alert('Bu brauzer ovozni qo‘llamaydi (Chrome’da sinang)');return}
  const my=token,spans=p?[...p.querySelectorAll('span')]:[],offs=spans.map(s=>+s.dataset.o);
  const mark=k=>spans.forEach((s,j)=>s.className=j<k?'dn':j===k?'on':'');
  const u=utter(seg.t,rate,seg.s);let got=false,fin=false;
  const end=()=>{if(fin||my!==token)return;fin=true;clr();spans.forEach(s=>s.className='');done&&done()};
  u.onboundary=e=>{if(my!==token||(e.name&&e.name!=='word'))return;got=true;let k=0;for(let j=0;j<offs.length;j++)if(offs[j]<=e.charIndex)k=j;mark(k)};
  u.onend=end;u.onerror=e=>{if(e&&(e.error==='canceled'||e.error==='interrupted'))return;end()};
  u.onstart=()=>{if(!spans.length)return;mark(0);const t0=Date.now(),total=estDur(seg.t,rate)*1000;timers.push(setTimeout(()=>{if(got||my!==token)return;const iv=setInterval(()=>{if(my!==token||fin)return clearInterval(iv);const f=Math.min(.999,(Date.now()-t0)/total),ch=f*seg.t.length;let k=0;for(let j=0;j<offs.length;j++)if(offs[j]<=ch)k=j;mark(k)},90);timers.push(iv)},700))};
  speechSynthesis.speak(u);
}
const segHTML=(s,i,mic)=>{const w=[];s.t.replace(/\S+/g,(x,o)=>{w.push('<span data-o="'+o+'">'+esc(x)+'</span>');return x});return '<p class="sg" data-i="'+i+'">'+(s.g?'<span class="gl" style="padding:0">'+esc(s.g)+'</span>':'')+w.join(' ')+(mic?' <button class="g mic" data-m="'+i+'" style="padding:2px 8px">🎙</button><span class="mr" style="display:block"></span>':'')+'</p>'};
/* ketma-ket o'qish: gap>0 bo'lsa har bo'lakdan keyin takrorlash uchun pauza */
function playSegs(box,segs,from,o){
  stop();const my=token;let i=from;
  const next=()=>{if(my!==token)return;if(i>=segs.length){if(o.loop){i=0}else{o.onend&&o.onend();return}}
    const p=box.querySelector('[data-i="'+i+'"]');box.querySelectorAll('.sg.cur,.sg.you').forEach(x=>x.classList.remove('cur','you'));
    if(p){p.classList.add('cur');p.scrollIntoView({block:'center',behavior:'smooth'})}
    const sg=segs[i];
    speakSeg(sg,o.rate,p,()=>{if(my!==token)return;const k=i;i++;
      if(o.gap){if(p){p.classList.remove('cur');p.classList.add('you')}timers.push(setTimeout(()=>{if(my===token)next()},estDur(sg.t,o.rate)*1000*o.gap+400))}else next()})};
  next();
}

/* ---------- matn solishtirish ---------- */
const W2N={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,hundred:100};
const norm=t=>t.toLowerCase().replace(/[’‘`´]/g,"'").replace(/(\d)[,.](\d)/g,'$1$2').replace(/[-–—\/]/g,' ').replace(/[^a-z0-9' ]/g,' ').split(/\s+/).map(w=>w.replace(/^'+|'+$/g,'')).filter(Boolean);
const canon=w=>w in W2N?String(W2N[w]):w.replace(/'/g,'');
function align(E,T){const n=E.length,m=T.length,L=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=canon(E[i])===canon(T[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const ops=[];let i=0,j=0,me=[],mt=[];
  const flush=()=>{const k=Math.min(me.length,mt.length);for(let q=0;q<k;q++)ops.push({k:'sub',e:me[q],t:mt[q]});for(let q=k;q<me.length;q++)ops.push({k:'miss',e:me[q]});for(let q=k;q<mt.length;q++)ops.push({k:'extra',t:mt[q]});me=[];mt=[]};
  while(i<n&&j<m){if(canon(E[i])===canon(T[j])){flush();ops.push({k:'ok',e:E[i],t:T[j]});i++;j++}else if(L[i+1][j]>=L[i][j+1]){me.push(E[i]);i++}else{mt.push(T[j]);j++}}
  while(i<n)me.push(E[i++]);while(j<m)mt.push(T[j++]);flush();return ops}
const lev=(a,b)=>{const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]};
const phon=w=>w.replace(/ph/g,'f').replace(/ck|c(?=[aou])|q/g,'k').replace(/c/g,'s').replace(/wh/g,'w').replace(/kn/g,'n').replace(/(.)\1+/g,'$1').replace(/(?!^)[aeiouyh]/g,'').replace(/e$/,'');
const FUNC=new Set('a an the to of in on at and or but is are was were be been am for from that this it its he she you i we they me him her us them my your his our their with as by do does did have has had can could will would shall should may might not no so if than then there here what who which when where how too very just also'.split(' '));
const SUF=['s','es','d','ed','ing','ly','er','est','y'];
function why(e,t,k){
  if(k==='extra')return 'extra';
  if(k==='miss')return /^\d+$/.test(canon(e))||e.length===1?'num':FUNC.has(e)?'func':'miss';
  if(/^\d+$/.test(canon(e))||/^\d+$/.test(canon(t)))return 'num';
  if(e.includes("'")||t.includes("'")){if(e.replace(/'/g,'')===t.replace(/'/g,''))return 'contr';if(e.includes("'")&&lev(e,t)>2)return 'contr'}
  const c=[...e].findIndex((ch,i)=>ch!==t[i]),pre=c<0?Math.min(e.length,t.length):c;
  if(pre>=3&&(SUF.includes(e.slice(pre))||SUF.includes(t.slice(pre))||e.slice(pre).length<=1||t.slice(pre).length<=1)&&Math.abs(e.length-t.length)<=3)return 'suffix';
  if(lev(e,t)<=(e.length<=4?1:2))return 'spell';
  if(phon(e)===phon(t)&&phon(e).length>1)return 'sound';
  return 'diff'}
const WHY={spell:['✏️','Imlo xatosi','so‘zni eshitgansiz, lekin yozilishi noto‘g‘ri'],suffix:['🔚','So‘z oxiri','-s, -ed, -ing kabi oxirgi tovush eshitilmagan'],sound:['👂','O‘xshash tovush','boshqa so‘z bilan adashtirgansiz'],func:['⚡','Qisqa so‘zlar','a, the, to, of… tez aytilganda yutilib ketadi'],contr:['✂️','Qisqartma','I’m, don’t, we’ve — qisqartma shakliga e’tibor bering'],num:['🔢','Raqam / harf','raqam yoki harflab aytilgan so‘z'],miss:['❓','Eshitilmagan so‘z','umuman yozilmagan'],diff:['🔄','Boshqa so‘z','butunlay boshqacha so‘z yozilgan'],extra:['➕','Ortiqcha so‘z','eshitilmagan so‘z qo‘shilgan']};
const evalSeg=(seg,typed)=>{const E=norm(seg.t),ops=align(E,norm(typed||''));return{ops,ok:ops.filter(o=>o.k==='ok').length,total:E.length}};
const opsHTML=ops=>ops.map(o=>o.k==='ok'?'<span class="w ok">'+esc(o.t)+'</span>':o.k==='sub'?'<span class="w no">'+esc(o.t)+'</span>':o.k==='extra'?'<span class="w no x">'+esc(o.t)+'</span>':'<span class="w m">···</span>').join(' ');

/* ---------- saqlash ---------- */
const pk=(p,n)=>p+'-'+n;
const prog=kind=>get(kind==='dict'?'dx_prog':'dx_shadow',{});
const saveWord=w=>{const a=get('dx_words',[]);if(!a.includes(w)){a.push(w);put('dx_words',a)}};

/* ---------- ekranlar ---------- */
let KIND='dict',PART=1,EX=1;
const view=h=>{stop();root.style.display='block';root.innerHTML='<div>'+h+'</div>';root.scrollTop=0};
const on=(s,f)=>{const el=$(s);if(el)el.onclick=f};
const title=()=>KIND==='dict'?'🎧 Dictation':'🗣️ Shadowing';
function top(){view('<div class="row"><button id="x" class="g">✕ Yopish</button></div><h2>'+title()+'</h2><p class="mut">'+(KIND==='dict'?'Audioni tinglang, eshitganingizni yozing. To‘g‘ri so‘z yashil, xato qizil bo‘ladi.':'Audioni tinglab, matnga qarab ortidan takrorlang. O‘qilayotgan so‘z ajralib turadi.')+'</p>'
  +[1,2,3,4,5,6].map(p=>{const d=Object.keys(prog(KIND)).filter(k=>k.startsWith(p+'-')&&(KIND==='shadow'||prog(KIND)[k]>=80)).length;return '<button class="pc" data-p="'+p+'"><span class="n">'+p+'</span><span><b>Part '+p+'</b> · '+PARTS[p][0]+'<br><small>'+PARTS[p][1]+' · 25 mashq · '+d+'/25 bajarildi</small></span></button>'}).join(''));
  on('#x',()=>{stop();root.style.display='none'});root.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>grid(+b.dataset.p))}
function grid(p){PART=p;const pr=prog(KIND);
  view('<div class="row"><button id="b" class="g">←</button></div><h2>'+title()+' · Part '+p+'</h2><p class="mut">'+PARTS[p][0]+' — mashqni tanlang</p><div class="gr">'+DICT[p].map(e=>{const v=pr[pk(p,e.n)];const dn=v!=null&&(KIND==='shadow'||v>=80);return '<button data-n="'+e.n+'" class="'+(dn?'done':'')+'">'+e.n+(KIND==='dict'&&v!=null?'<i>'+v+'%</i>':dn?'<i>✓</i>':'')+'</button>'}).join('')+'</div>'+(KIND==='dict'?'<p class="mut">80% va undan yuqori — mashq bajarilgan (yashil).</p>':''));
  on('#b',top);root.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>start(+b.dataset.n))}
const exo=()=>DICT[PART][EX-1];
function start(n){EX=n;KIND==='dict'?dictate({i:0,res:[]}):shadow()}

/* --- Dictation --- */
function dictate(S){const e=exo(),segs=e.seg,i=S.i;
  if(i>=segs.length)return finish(S);
  const sg=segs[i],r=S.res[i];
  view('<div class="row"><button id="b" class="g">←</button><button id="fin" class="g">🏁 Testni yakunlash</button></div><h2>Part '+PART+' · Mashq '+EX+'</h2><small>'+(sg.g?esc(sg.g)+' · ':'')+(i+1)+' / '+segs.length+'</small><div class="bar"><i style="width:'+(i/segs.length*100)+'%"></i></div>'
   +'<div class="row"><button id="pl" class="big" style="flex:1">▶️ Tinglash</button><button id="sl" class="g">🐢 Sekin</button></div>'
   +'<textarea id="ta" placeholder="Eshitganingizni shu yerga yozing…" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false"></textarea>'
   +'<div class="row"><button id="ck">✅ Tekshirish</button><button id="nx" class="g">Keyingi ›</button></div><div id="out"></div>');
  const ta=$('#ta');if(r)ta.value=r.typed;
  const show=()=>{const q=S.res[i];if(!q)return;$('#out').innerHTML='<div class="c"><b>'+q.ok+' / '+q.total+'</b> so‘z to‘g‘ri<div style="margin-top:6px">'+opsHTML(q.ops)+'</div>'+(q.ok===q.total?'<p style="color:#86efac">🎉 Hammasi to‘g‘ri!</p>':'<small>Qizil <b>···</b> — tushib qolgan so‘z. Tuzatib, yana tekshirib ko‘ring yoki “Keyingi”ni bosing.</small>')+'</div>';
    if(q.ok===q.total){$('#nx').className='ok';$('#nx').textContent='Keyingi ›'}};
  show();
  on('#pl',()=>say(sg.t,.9,sg.s));on('#sl',()=>say(sg.t,.62,sg.s));
  on('#ck',()=>{const q=evalSeg(sg,ta.value);q.typed=ta.value;S.res[i]=q;show()});
  on('#nx',()=>{if(!S.res[i]){const q=evalSeg(sg,ta.value);q.typed=ta.value;S.res[i]=q}S.i=i+1;dictate(S)});
  on('#fin',()=>{if(ta.value&&!S.res[i]){const q=evalSeg(sg,ta.value);q.typed=ta.value;S.res[i]=q}finish(S)});
  on('#b',()=>{if(confirm('Mashqdan chiqasizmi? Natija saqlanmaydi.'))grid(PART)});
  setTimeout(()=>say(sg.t,.9,sg.s),350)}
function finish(S){stop();const e=exo(),segs=e.seg;let ok=0,total=0;const reasons={},words=new Map();
  segs.forEach((sg,i)=>{const q=S.res[i]||evalSeg(sg,'');total+=q.total;ok+=q.ok;
    q.ops.forEach(o=>{if(o.k==='ok')return;const k=why(o.e,o.t,o.k);reasons[k]=(reasons[k]||0)+1;if(o.e&&!words.has(o.e))words.set(o.e,{t:o.t,k})})});
  const pc=Math.round(ok/Math.max(1,total)*100),pr=prog('dict'),key=pk(PART,EX);
  if(pr[key]==null||pc>pr[key]){pr[key]=pc;put('dx_prog',pr)}window.pfLog&&window.pfLog('dict');
  const rs=Object.entries(reasons).sort((a,b)=>b[1]-a[1]),mx=rs.length?rs[0][1]:1;
  view('<div class="row"><button id="b" class="g">←</button></div><h2>'+(pc>=80?'🎉':'📊')+' Natija: '+pc+'%</h2><p class="mut">Part '+PART+' · Mashq '+EX+' — '+ok+' / '+total+' so‘z to‘g‘ri'+(pc>=80?' · mashq bajarildi ✅':' · 80% kerak')+'</p><div class="bar"><i style="width:'+pc+'%;background:'+(pc>=80?'#16a34a':'#f59e0b')+'"></i></div>'
   +(rs.length?'<h3>Nega topilmadi? (tahlil)</h3><div class="c">'+rs.map(([k,n])=>'<div class="rs"><span style="width:150px;flex:none">'+WHY[k][0]+' '+WHY[k][1]+'</span><div class="bar"><i style="width:'+n/mx*100+'%"></i></div><b>'+n+'</b></div><small style="display:block;margin:-4px 0 6px">'+WHY[k][2]+'</small>').join('')+'</div>':'<div class="c">Xato yo‘q — ajoyib! 👏</div>')
   +(words.size?'<h3>Topilmagan so‘zlar ('+words.size+')</h3>'+[...words].slice(0,80).map(([w,v])=>'<div class="c row" style="justify-content:space-between"><span><b>'+esc(w)+'</b>'+(v.t?' <small>← '+esc(v.t)+'</small>':'')+'<span class="tag">'+WHY[v.k][0]+' '+WHY[v.k][1]+'</span></span><span><button class="g" data-s="'+esc(w)+'">🔊</button><button class="g" data-v="'+esc(w)+'">⭐</button></span></div>').join(''):'')
   +'<h3>📝 Matn va audio</h3><div class="row"><button id="pa">▶️ Hammasini tinglash</button><button id="st" class="g">⏹</button></div><div id="tx">'+segs.map((s,i)=>segHTML(s,i)).join('')+'</div><small>Gapni bosing — shu joydan o‘qiladi.</small>'
   +'<h3>Keyingi qadam</h3><button id="sh" class="big">🎯 Shadowing qilish (shu matn)</button><button id="re" class="big g">🔁 Qayta urinish</button>'+(EX<25?'<button id="ne" class="big g">Keyingi mashq ›</button>':''));
  on('#b',()=>grid(PART));const tx=$('#tx');
  on('#pa',()=>playSegs(tx,segs,0,{rate:.9}));on('#st',stop);
  tx.querySelectorAll('.sg').forEach(p=>p.onclick=()=>playSegs(tx,segs,+p.dataset.i,{rate:.9}));
  root.querySelectorAll('[data-s]').forEach(b=>b.onclick=e=>{e.stopPropagation();say(b.dataset.s,.7)});
  root.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{saveWord(b.dataset.v);b.textContent='✅'});
  on('#sh',()=>{KIND='shadow';shadow()});on('#re',()=>dictate({i:0,res:[]}));on('#ne',()=>{EX++;dictate({i:0,res:[]})})}

/* --- Shadowing --- */
function shadow(){const e=exo(),segs=e.seg;let rate=.85,gap=0,loop=false;
  view('<div class="row"><button id="b" class="g">←</button></div><h2>🗣️ Part '+PART+' · Mashq '+EX+'</h2><p class="mut">▶️ ni bosing va audio ortidan matnga qarab takrorlang.</p>'
   +'<div class="c"><div class="row"><small>Tezlik:</small>'+[.6,.75,.9,1].map(r=>'<button class="g sp'+(r===rate?' on':'')+'" data-r="'+r+'">'+r+'×</button>').join('')+'</div>'
   +'<div class="row"><small>Rejim:</small><button class="g md" data-g="0" style="background:#6d4aff">Uzluksiz</button><button class="g md" data-g="1">Pauza bilan (takrorlash)</button></div>'
   +'<label class="row"><input type="checkbox" id="lp"> <small>Takrorlash (loop)</small></label></div>'
   +'<div class="row"><button id="pa" style="flex:1" class="big">▶️ Boshlash</button><button id="st" class="g">⏹</button></div><div id="tx" style="margin-top:8px">'+segs.map((s,i)=>segHTML(s,i,true)).join('')+'</div>'
   +'<small>Gapni bosing — shu joydan o‘qiladi. 🎙 — o‘zingiz aytib tekshiring (Chrome).</small>'
   +'<div class="row" style="margin-top:12px"><button id="dn" class="ok">✓ Bajardim</button>'+(EX<25?'<button id="ne" class="g">Keyingi mashq ›</button>':'')+'</div>');
  const tx=$('#tx');const mark=()=>{window.pfLog&&window.pfLog('shadow');const pr=prog('shadow');pr[pk(PART,EX)]=1;put('dx_shadow',pr)};
  const run=from=>playSegs(tx,segs,from,{rate,gap:gap?1.15:0,loop,onend:mark});
  on('#b',()=>{stop();grid(PART)});on('#pa',()=>run(0));on('#st',stop);on('#dn',()=>{mark();$('#dn').textContent='✅ Saqlandi'});on('#ne',()=>{EX++;shadow()});
  $('#lp').onchange=e=>loop=e.target.checked;
  root.querySelectorAll('.sp').forEach(b=>b.onclick=()=>{rate=+b.dataset.r;root.querySelectorAll('.sp').forEach(x=>x.style.background=x===b?'#6d4aff':'')});
  root.querySelectorAll('.md').forEach(b=>b.onclick=()=>{gap=+b.dataset.g;root.querySelectorAll('.md').forEach(x=>x.style.background=x===b?'#6d4aff':'')});
  tx.querySelectorAll('.sg').forEach(p=>p.onclick=ev=>{if(ev.target.closest('.mic'))return;run(+p.dataset.i)});
  tx.querySelectorAll('.mic').forEach(b=>b.onclick=ev=>{ev.stopPropagation();stop();const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return alert('Bu brauzer qo‘llamaydi (Chrome’da sinang)');
    const i=+b.dataset.m,out=b.parentNode.querySelector('.mr');const r=new R();r.lang='en-GB';r.onresult=ev=>{const q=evalSeg(segs[i],ev.results[0][0].transcript);out.innerHTML=opsHTML(q.ops)+' <small>'+q.ok+'/'+q.total+'</small>'};r.onerror=()=>out.textContent='Eshitilmadi, qayta urinib ko‘ring';out.textContent='🎙 Tinglayapman…';r.start()})}

window.DX={norm,align,why,WHY,lev};
window.openDict=k=>{if(!window.DICT)return alert('Ma’lumot yuklanmadi');KIND=k||'dict';top()};
})();
