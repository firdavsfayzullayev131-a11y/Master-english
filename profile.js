/* Profil: umumiy progress (%), faollik, zaif so'zlar va egasi uchun to'liq boshqaruv paneli */
(()=>{
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const today=()=>new Date().toISOString().slice(0,10);
window.pfLog=()=>{const a=get('pf_act',{});a[today()]=(a[today()]||0)+1;put('pf_act',a)};
const css=document.createElement('style');
css.textContent=`#pf{position:fixed;inset:0;z-index:10000;background:#17132f;color:#fff;overflow:auto;padding:16px 16px 60px;font:16px/1.5 system-ui,sans-serif;display:none}
#pf>div{max-width:620px;margin:auto}#pf h3{margin:20px 0 6px;font-size:16px;color:#c9c0ff}
#pf button{font:inherit;border:0;border-radius:12px;padding:10px 14px;margin:3px 2px;background:#6d4aff;color:#fff;cursor:pointer}#pf button.g{background:#2f2a57}#pf button.d{background:#7f1d1d}
#pf .mut,#pf small{color:#a29dcc}#pf .c{background:#241f45;border-radius:14px;padding:12px 14px;margin:8px 0}
#pf .hero{display:flex;align-items:center;gap:14px;background:linear-gradient(120deg,#3a2bc0,#7b3fe4 60%,#a04df0);border-radius:20px;padding:16px;margin:10px 0}
#pf .av{flex:none;width:62px;height:62px;border-radius:50%;background:#fff;color:#5b3fe0;display:grid;place-items:center;font-size:28px;font-weight:800}
#pf .ring{margin-left:auto;text-align:center}#pf .ring b{font-size:30px;display:block;line-height:1}
#pf .kp{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#pf .kp div{background:#241f45;border-radius:14px;padding:10px 4px;text-align:center}#pf .kp b{display:block;font-size:20px}
#pf .bar{height:10px;background:#2f2a57;border-radius:6px;overflow:hidden;margin:5px 0}#pf .bar i{display:block;height:100%;border-radius:6px}
#pf .md{margin:10px 0}#pf .md .t{display:flex;justify-content:space-between;font-weight:600}
#pf .wk{display:flex;gap:6px;align-items:flex-end;height:80px}#pf .wk div{flex:1;text-align:center;font-size:11px;color:#a29dcc}#pf .wk i{display:block;background:#8b5cf6;border-radius:5px 5px 0 0;min-height:3px;margin-bottom:3px}
#pf .gd{display:grid;grid-template-columns:1fr 1fr;gap:6px}#pf .gd button{margin:0}#pf input{box-sizing:border-box;padding:9px;border-radius:10px;border:0;font:16px system-ui;width:70px;background:#fff;color:#111}`;
document.head.append(css);
const css2=document.createElement('style');css2.textContent=`@keyframes pfg{0%{background-position:0 50%}50%{background-position:100% 50%}100%{background-position:0 50%}}@keyframes pff{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
#pf{background:radial-gradient(circle at 20% -10%,#3b2a9c 0,#17132f 45%),#17132f}
#pf .hero2{position:relative;overflow:hidden;border-radius:26px;padding:22px 16px 18px;margin:10px 0;text-align:center;background:linear-gradient(120deg,#4f2bd8,#9b3fe8,#ec4899,#4f2bd8);background-size:300% 300%;animation:pfg 9s ease infinite;box-shadow:0 14px 40px rgba(124,58,237,.45)}
#pf .hero2 .orb{position:absolute;width:150px;height:150px;border-radius:50%;background:rgba(255,255,255,.14);right:-40px;top:-50px;animation:pff 5s ease-in-out infinite}
#pf .avw{position:relative;display:inline-block;cursor:pointer}#pf .av2{width:104px;height:104px;border-radius:50%;background:#fff;color:#5b3fe0;display:grid;place-items:center;font-size:46px;font-weight:800;border:4px solid rgba(255,255,255,.85);box-shadow:0 0 0 6px rgba(255,255,255,.2),0 10px 24px rgba(0,0,0,.35)}
#pf .cam{position:absolute;right:-2px;bottom:2px;background:#17132f;border-radius:50%;width:32px;height:32px;display:grid;place-items:center;font-size:16px;border:2px solid #fff}
#pf .nm2{margin:10px 0 2px}#pf .nm2 b{font-size:24px;cursor:pointer;display:block}#pf .nm2 small{color:#f3eaff}
#pf .lv{margin:12px auto 0;max-width:300px;background:rgba(0,0,0,.25);backdrop-filter:blur(8px);border-radius:16px;padding:8px 12px}#pf .lv span{font-weight:800;color:#fcd34d;letter-spacing:1px}#pf .lv small{color:#f3eaff}
#pf .ring2{position:absolute;left:14px;top:14px;width:62px;height:62px;border-radius:50%;background:conic-gradient(#fcd34d var(--p),rgba(255,255,255,.25) 0);display:grid;place-items:center}#pf .ring2 i{width:50px;height:50px;border-radius:50%;background:#3a22a8;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:15px}
#pf .bdg{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}#pf .bdg div{text-align:center;background:#241f45;border-radius:14px;padding:9px 2px;font-size:10px;color:#a29dcc;line-height:1.2}#pf .bdg div b{display:block;font-size:26px;filter:grayscale(1);opacity:.35}#pf .bdg .on{background:linear-gradient(160deg,#3a2bc0,#7b3fe4);color:#fff}#pf .bdg .on b{filter:none;opacity:1}
#pf .kp div{background:linear-gradient(160deg,#2c2559,#241f45);border:1px solid rgba(255,255,255,.07)}#pf .c{border:1px solid rgba(255,255,255,.06)}`;document.head.append(css2);
const root=document.createElement('div');root.id='pf';document.body.append(root);
const $=s=>root.querySelector(s);
const say=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.8;speechSynthesis.speak(u)}catch(e){}};
const API=()=>window.StudioAPI||{};
const pct=(a,b)=>b?Math.min(100,Math.round(a/b*100)):0;
const col=p=>p>=80?'#16a34a':p>=40?'#f59e0b':'#8b5cf6';

function collect(){const m=[];let writingDone=0,writingTot=30,known=0,wordTot=0,xp=0,streak=0;
  try{writingTot=DAYS.length;writingDone=DAYS.filter(d=>S.days[d.n]&&S.days[d.n].done).length;known=Object.values(S.known).filter(Boolean).length;wordTot=totalWords;xp=S.xp;streak=typeof streakNow==='function'?streakNow():S.streak}catch(e){}
  m.push({k:'Writing · 30 kun',e:'✍️',d:writingDone,t:writingTot,note:writingDone+' / '+writingTot+' kun · '+known+' / '+wordTot+' so‘z yodlangan'});
  const sd=Object.keys(get('spk_done',{})).length,st=window.SPK?SPK.length:6;
  m.push({k:'Speaking Club',e:'🎤',d:sd,t:st,note:sd+' / '+st+' kun bajarilgan (to‘ldirilgan kunlar)'});
  const dp=get('dx_prog',{}),dv=Object.values(dp),dd=dv.filter(v=>v>=80).length;
  m.push({k:'Dictation',e:'🎧',d:dd,t:150,note:dd+' / 150 mashq (80%+) · o‘rtacha '+(dv.length?Math.round(dv.reduce((a,b)=>a+b,0)/dv.length):0)+'%'});
  const sh=Object.keys(get('dx_shadow',{})).length;m.push({k:'Shadowing',e:'🗣️',d:sh,t:150,note:sh+' / 150 mashq'});
  const ph=get('pr_hist',{}),pk=Object.keys(ph).filter(k=>k!=='free'),pt=window.SPK?SPK.reduce((a,d)=>a+d.q.length,0):48,pv=Object.values(ph).map(x=>x.best);
  m.push({k:'Pronunciation',e:'🎙️',d:pk.length,t:pt,note:pk.length+' / '+pt+' javob aytilgan · eng yaxshi o‘rtacha '+(pv.length?Math.round(pv.reduce((a,b)=>a+b,0)/pv.length):0)+'%'});
  const es=get('eb_seen',[]).length;m.push({k:'Essay Bank',e:'📝',d:es,t:24,note:es+' / 24 mavzu ochilgan · '+get('eb_star',[]).length+' ta g‘oya saqlangan'});
  return{m,xp,streak,known,overall:Math.round(m.reduce((a,x)=>a+pct(x.d,x.t),0)/m.length)}}

function open(){const me=API().me&&API().me();if(!me)return;const owner=me.role==='owner',edit=me.role!=='viewer',c=collect();
  const TH=['#4f2bd8,#9b3fe8,#ec4899','#0ea5e9,#6366f1,#8b5cf6','#059669,#10b981,#0ea5e9','#f97316,#ef4444,#ec4899','#1f2937,#4338ca,#6d4aff'],pbio=get('pf_bio',''),pth=Math.min(+get('pf_theme',0)||0,4),pname=get('pf_name',me.u),pav=get('pf_avatar',null),lvl=Math.floor(c.xp/100)+1,lp=c.xp%100,BD=[['🔥','3 kun',c.streak>=3],['⚡','7 kun',c.streak>=7],['👑','30 kun',c.streak>=30],['💎','100 XP',c.xp>=100],['🚀','500 XP',c.xp>=500],['🧠','50 so‘z',c.known>=50],['📚','200 so‘z',c.known>=200],['🎧','10 dictation',c.m[2].d>=10],['🎙️','5 talaffuz',c.m[4].d>=5],['✍️','1 Writing',c.m[0].d>=1]];const act=get('pf_act',{}),goal=get('pf_goal',3),td=act[today()]||0;
  const days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5),k=d.toISOString().slice(0,10);return{k,l:['Ya','Du','Se','Ch','Pa','Ju','Sh'][d.getDay()],v:act[k]||0}}),mx=Math.max(3,...days.map(x=>x.v));
  const miss=Object.entries(get('pr_miss',{})).sort((a,b)=>b[1]-a[1]).slice(0,8),sw=get('dx_words',[]);
  const roleName={owner:'Ega (to‘liq boshqaruv)',editor:'Tahrirlovchi',viewer:'O‘quvchi'}[me.role]||me.role;
  root.style.display='block';root.scrollTop=0;
  root.innerHTML='<div><button id="x" class="g">✕ Yopish</button>'
   +'<div class="hero2" style="background:linear-gradient(120deg,'+TH[pth]+','+TH[pth].split(',')[0]+');background-size:300% 300%"><div class="orb"></div><div class="ring2" style="--p:'+c.overall+'%"><i>'+c.overall+'%</i></div><label class="avw"><div class="av2" style="'+(pav?'background:url('+pav+') center/cover':'')+'">'+(pav?'':esc(pname[0].toUpperCase()))+'</div><span class="cam">📷</span><input id="pav" type="file" accept="image/*" hidden></label><div class="nm2"><b id="pnm">'+esc(pname)+' ✏️</b><small>'+roleName+'</small></div><div class="lv"><span>LEVEL '+lvl+'</span><div class="bar"><i style="width:'+lp+'%;background:#fcd34d"></i></div><small>'+lp+' / 100 XP · keyingi darajagacha '+(100-lp)+'</small></div></div>'
   +'<div class="c" id="pe" style="display:none"><b>✏️ Profilni tahrirlash</b><div class="mut" style="margin-top:8px">Ism</div><input id="en" maxlength="30" value="'+esc(pname)+'" style="width:100%"><div class="mut" style="margin-top:8px">Shior / maqsad</div><input id="eb" maxlength="60" value="'+esc(pbio)+'" placeholder="Masalan: IELTS 7.0 ga tayyorlanyapman" style="width:100%"><div class="mut" style="margin:10px 0 4px">Rang</div><div>'+TH.map((t,i)=>'<button class="th" data-t="'+i+'" style="background:linear-gradient(120deg,'+t+');width:36px;height:36px;padding:0;border-radius:50%;'+(i===pth?'outline:3px solid #fff':'')+'"></button>').join('')+'</div><div class="mut" style="margin:10px 0 4px">Urg‘u</div><div><button class="g ac" data-ac="en-GB" style="'+(get('pr_lang','en-GB')==='en-GB'?'background:#6d4aff':'')+'">🇬🇧 British</button><button class="g ac" data-ac="en-US" style="'+(get('pr_lang','en-GB')==='en-US'?'background:#6d4aff':'')+'">🇺🇸 American</button></div>'+(pav?'<button class="d" id="rav">🗑 Rasmni olib tashlash</button>':'')+'<button id="esv" style="width:100%;margin-top:10px">💾 Saqlash</button></div>'
   +'<div class="gd" style="margin:10px 0"><button class="g" data-q="mine">📚 Mashqlarim</button><button class="g" data-q="mv">🎬 Movie Clips</button><button class="g" data-q="lib">📖 Library</button><button class="g" data-q="fs">🎤 Free Speaking</button></div>'
   +'<div class="kp"><div><b>🔥 '+c.streak+'</b><small>Streak</small></div><div><b>💎 '+c.xp+'</b><small>XP</small></div><div><b>🧠 '+c.known+'</b><small>Yodlangan so‘z</small></div></div>'
   +'<h3>🏅 Yutuqlar ('+BD.filter(x=>x[2]).length+'/'+BD.length+')</h3><div class="bdg">'+BD.map(x=>'<div class="'+(x[2]?'on':'')+'"><b>'+x[0]+'</b>'+x[1]+'</div>').join('')+'</div>'
   +'<h3>📈 Bajarilgan ishlar</h3><div class="c">'+c.m.map(x=>{const p=pct(x.d,x.t);return '<div class="md"><div class="t"><span>'+x.e+' '+x.k+'</span><span style="color:'+col(p)+'">'+p+'%</span></div><div class="bar"><i style="width:'+p+'%;background:'+col(p)+'"></i></div><small>'+x.note+'</small></div>'}).join('')+'</div>'
   +'<h3>🎯 Kunlik maqsad</h3><div class="c"><div class="t" style="display:flex;justify-content:space-between"><span>Bugun: <b>'+td+' / '+goal+'</b> mashq</span><span>'+(td>=goal?'✅ bajarildi':'')+'</span></div><div class="bar"><i style="width:'+pct(td,goal)+'%;background:'+(td>=goal?'#16a34a':'#8b5cf6')+'"></i></div>'
   +(edit?'<small>Maqsad: <input id="goal" type="number" min="1" max="50" value="'+goal+'"> <button id="sg" class="g">Saqlash</button></small>':'')+'</div>'
   +'<h3>📅 So‘nggi 7 kun faolligi</h3><div class="c"><div class="wk">'+days.map(d=>'<div><i style="height:'+Math.round(d.v/mx*60)+'px"></i>'+d.v+'<br>'+d.l+'</div>').join('')+'</div></div>'
   +'<h3>🔁 Ko‘p xato qilingan so‘zlar (talaffuz)</h3>'+(miss.length?miss.map(([w,n])=>'<div class="c" style="display:flex;justify-content:space-between;align-items:center"><span><b>'+esc(w)+'</b> <small>'+n+' marta</small></span><button class="g" data-s="'+esc(w)+'">🔊</button></div>').join('')+'<button id="gp" class="g">🎙️ Pronunciation Lab’ga o‘tish</button>':'<div class="c mut">Hali yo‘q. Pronunciation Lab’da mashq qiling.</div>')
   +'<h3>⭐ Saqlangan so‘zlar ('+sw.length+')</h3>'+(sw.length?'<div class="c">'+sw.slice(-30).reverse().map(w=>'<span style="display:inline-block;margin:3px"><button class="g" data-s="'+esc(w)+'" style="padding:4px 10px">🔊 '+esc(w)+'</button></span>').join('')+'</div>':'<div class="c mut">Dictation tahlilida ⭐ bosilgan so‘zlar shu yerda chiqadi.</div>')
   +'<h3>⚙️ Boshqaruv</h3><div class="gd">'
   +(owner?'<button id="pp" class="g">👥 Odamlar</button><button id="ai" class="g">🤖 AI va zaxira</button>':'')
   +'<button id="st" class="g">🎓 Studio</button><button id="bk" class="g">💾 Progress zaxirasi</button>'+(edit?'<label class="g" style="display:block;text-align:center;background:#2f2a57;border-radius:12px;padding:10px 14px;margin:3px 2px;cursor:pointer">📥 Tiklash<input id="rs" type="file" accept=".json" hidden></label>':'')+'<button id="lo" class="g">🚪 Chiqish</button></div>'
   +(edit?'<h3>🗑 Progressni nolga tushirish</h3><div class="gd">'+[['dx_prog','Dictation'],['dx_shadow','Shadowing'],['spk_done','Speaking Club'],['pr_hist,pr_miss','Pronunciation'],['eb_seen,eb_star','Essay Bank'],['dx_words','Saqlangan so‘zlar'],['pf_act','Faollik'],['vocabMaster.v1','Writing (XP, streak, so‘zlar)']].map(([k,n])=>'<button class="d" data-r="'+k+'">'+n+'</button>').join('')+'</div><small>Faqat shu telefondagi ma’lumot o‘chadi.</small>':'')
   +'</div>';
  $('#x').onclick=()=>{root.style.display='none'};
  const ref=()=>{window.refreshStats&&refreshStats();open()};
  $('#pav').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),m=Math.min(im.width,im.height);x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,256,256);put('pf_avatar',c.toDataURL('image/jpeg',.85));ref()};im.onerror=()=>alert('Rasm o‘qilmadi');im.src=URL.createObjectURL(f)};
  let sel=pth;const tg=()=>{const e=$('#pe');e.style.display=e.style.display==='none'?'block':'none'};$('#pnm').onclick=$('#pedit').onclick=tg;
  root.querySelectorAll('.th').forEach(b=>b.onclick=()=>{sel=+b.dataset.t;root.querySelectorAll('.th').forEach(x=>x.style.outline=x===b?'3px solid #fff':'none')});
  root.querySelectorAll('.ac').forEach(b=>b.onclick=()=>{put('pr_lang',b.dataset.ac);root.querySelectorAll('.ac').forEach(x=>x.style.background=x===b?'#6d4aff':'')});
  $('#esv').onclick=()=>{const n=$('#en').value.trim();if(n)put('pf_name',n.slice(0,30));put('pf_bio',$('#eb').value.trim().slice(0,60));put('pf_theme',sel);ref()};
  const rv=$('#rav');if(rv)rv.onclick=()=>{localStorage.removeItem('pf_avatar');ref()};
  const Q={mine:()=>window.openMine('article'),mv:()=>window.openMovies(),lib:()=>window.openLibrary(),fs:()=>window.openFree()};
  root.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{root.style.display='none';Q[b.dataset.q]()});
  root.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>say(b.dataset.s));
  const sg=$('#sg');if(sg)sg.onclick=()=>{put('pf_goal',Math.max(1,Math.min(50,+$('#goal').value||3)));open()};
  const to=f=>()=>{root.style.display='none';f&&f()};
  if($('#gp'))$('#gp').onclick=to(()=>window.openPron&&openPron());
  if($('#pp'))$('#pp').onclick=to(API().people);if($('#ai'))$('#ai').onclick=to(API().settings);
  $('#st').onclick=to(API().menu);$('#lo').onclick=to(API().logout);
  $('#bk').onclick=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^(vocabMaster|dx_|spk_|pr_|eb_|pf_)/.test(k))o[k]=localStorage.getItem(k)}
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download='progress-zaxira-'+today()+'.json';a.click()};
  const rs=$('#rs');if(rs)rs.onchange=async e=>{try{const o=JSON.parse(await e.target.files[0].text());let n=0;for(const k in o)if(/^(vocabMaster|dx_|spk_|pr_|eb_|pf_)/.test(k)&&typeof o[k]==='string'){localStorage.setItem(k,o[k]);n++}alert('Tiklandi ('+n+'). Sahifa yangilanadi.');location.reload()}catch(x){alert('Fayl o‘qilmadi')}};
  root.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{if(!confirm('“'+b.textContent+'” progressi o‘chirilsinmi? Bu ortga qaytmaydi.'))return;b.dataset.r.split(',').forEach(k=>localStorage.removeItem(k));alert('O‘chirildi'+(b.dataset.r==='vocabMaster.v1'?'. Sahifa yangilanadi.':''));b.dataset.r==='vocabMaster.v1'?location.reload():open()})}
window.openProfile=open;
})();
