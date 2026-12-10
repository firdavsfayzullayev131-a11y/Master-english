/* Movie Clips: YouTube havola yoki o'z video fayli, British/American filtri, subtitr (SRT/VTT) */
(()=>{
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
let db;const open=new Promise((ok,no)=>{const r=indexedDB.open('vm-movies',1);r.onupgradeneeded=()=>r.result.createObjectStore('c',{keyPath:'id'});r.onsuccess=()=>{db=r.result;ok()};r.onerror=no});
const tx=async(m,f)=>{await open;return new Promise((ok,no)=>{const t=db.transaction('c',m),r=f(t.objectStore('c'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})};
const all=()=>tx('readonly',s=>s.getAll()),save=c=>tx('readwrite',s=>s.put(c)),del=id=>tx('readwrite',s=>s.delete(id));
const REC=[['Friends','🇺🇸','Sitcom · kundalik suhbat'],['The Office (US)','🇺🇸','Ish joyi iboralari'],['Modern Family','🇺🇸','Oila, tez nutq'],['Brooklyn Nine-Nine','🇺🇸','Hazil, oson til'],['Sherlock','🇬🇧','BBC · aniq British talaffuz'],['Downton Abbey','🇬🇧','Rasmiy British nutqi'],['Doctor Who','🇬🇧','Turli British urg‘ulari'],['The Crown','🇬🇧','Sekin va aniq nutq']];
const css=document.createElement('style');css.textContent=`#mv{position:fixed;inset:0;z-index:10000;background:#17132f;color:#fff;overflow:auto;padding:16px 16px 70px;font:16px/1.5 system-ui,sans-serif;display:none}#mv>div{max-width:620px;margin:auto}
#mv button{font:inherit;border:0;border-radius:12px;padding:10px 14px;margin:3px 2px;background:#6d4aff;color:#fff;cursor:pointer}#mv .g{background:#2f2a57}#mv .d{background:#7f1d1d}#mv .on{background:#6d4aff}
#mv input,#mv select,#mv textarea{width:100%;box-sizing:border-box;margin:5px 0;padding:11px;border-radius:12px;border:0;font:16px system-ui;background:#fff;color:#111}#mv .mut{color:#a29dcc}#mv small{color:#a29dcc}
#mv .cd{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#241f45;border-radius:16px;padding:12px;margin:7px 0}#mv .cd .n{flex:none;width:46px;height:46px;border-radius:12px;background:linear-gradient(135deg,#6d4aff,#ec4899);display:grid;place-items:center;font-size:22px}
#mv .sl{display:flex;gap:8px;padding:9px 10px;border-radius:12px;margin:4px 0;background:#241f45}#mv .sl.cur{background:#4c3bd0}#mv .sl i{flex:none;font-style:normal;cursor:pointer}#mv .wd{cursor:pointer;padding:0 1px;border-radius:4px}#mv .wd:active{background:#fcd34d;color:#111}`;
document.head.append(css);const root=document.createElement('div');root.id='mv';document.body.append(root);const $=s=>root.querySelector(s);
const view=h=>{root.style.display='block';root.innerHTML='<div>'+h+'</div>';root.scrollTop=0};
let flt='Hammasi',tick=null,url=null;const stopAll=()=>{clearInterval(tick);tick=null;if(url){URL.revokeObjectURL(url);url=null}try{speechSynthesis.cancel()}catch(e){}};
const FL={'🇬🇧':'British','🇺🇸':'American'};
async function home(){stopAll();const cs=(await all()).sort((a,b)=>b.added-a.added),sh=cs.filter(c=>flt==='Hammasi'||c.acc===flt);
 view('<button id="x" class="g">✕ Yopish</button><h2 style="margin:10px 0 2px">🎬 Movie Clips</h2><p class="mut" style="margin:0">Kino va seriallar orqali tinglab o‘rganing</p>'
  +'<button id="add" style="width:100%;padding:13px;margin:12px 0 6px;font-weight:700">＋ Video qo‘shish</button><div>'+['Hammasi','🇬🇧','🇺🇸'].map(f=>'<button class="'+(f===flt?'on':'g')+'" data-f="'+f+'">'+(f==='Hammasi'?'Hammasi':f+' '+FL[f])+'</button>').join('')+'</div>'
  +(sh.length?sh.map(c=>'<button class="cd" data-id="'+c.id+'"><span class="n">'+c.acc+'</span><span><b>'+esc(c.title)+'</b><br><small>'+(c.yt?'YouTube':'Video fayl')+(c.subs?' · subtitr bor':'')+'</small></span></button>').join(''):'<p class="mut" style="text-align:center;margin:26px 0">Hali video yo‘q.<br>YouTube havolasi yoki o‘z faylingizni qo‘shing.</p>')
  +'<h3 style="color:#c9c0ff;font-size:16px;margin:22px 0 4px">⭐ Tavsiya etilgan seriallar</h3><small>O‘rganish uchun yaxshi tanlov. Rasmiy manbadan ko‘ring, so‘ng 3–5 daqiqalik lavhasini “Video qo‘shish” orqali qo‘shing.</small>'
  +REC.filter(r=>flt==='Hammasi'||r[1]===flt).map(r=>'<div class="cd"><span class="n">'+r[1]+'</span><span><b>'+r[0]+'</b><br><small>'+r[2]+'</small></span></div>').join(''));
 $('#x').onclick=()=>root.style.display='none';$('#add').onclick=()=>form({id:crypto.randomUUID(),added:Date.now(),acc:'🇬🇧'});
 root.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{flt=b.dataset.f;home()});root.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>play(cs.find(c=>c.id===b.dataset.id)))}
function form(c){const nw=!c.title;view('<button id="b" class="g">←</button><h2>'+(nw?'Yangi video':'Tahrirlash')+'</h2><input id="t" placeholder="Nomi *" value="'+esc(c.title)+'"><select id="a"><option value="🇬🇧"'+(c.acc==='🇬🇧'?' selected':'')+'>🇬🇧 British</option><option value="🇺🇸"'+(c.acc==='🇺🇸'?' selected':'')+'>🇺🇸 American</option></select>'
 +'<input id="u" placeholder="YouTube havolasi" value="'+esc(c.yt?'https://youtu.be/'+c.yt:'')+'"><p class="mut" style="margin:6px 0 0">yoki video fayl (mp4, webm):</p><input id="f" type="file" accept="video/*">'
 +'<p class="mut" style="margin:6px 0 0">Subtitr (.srt / .vtt fayl yoki matn):</p><input id="sf" type="file" accept=".srt,.vtt,text/*"><textarea id="s" rows="6" placeholder="Yoki subtitr matnini shu yerga qo‘ying">'+esc(c.subs)+'</textarea><button id="sv" style="width:100%;padding:13px;font-weight:700">💾 Saqlash</button>');
 $('#b').onclick=()=>nw?home():play(c);
 $('#sf').onchange=async e=>{const f=e.target.files[0];if(f)$('#s').value=await f.text()};
 $('#sv').onclick=async()=>{const t=$('#t').value.trim(),u=$('#u').value.trim(),f=$('#f').files[0],m=u.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);if(!t)return alert('Nomini kiriting');if(u&&!m)return alert('YouTube havolasi noto‘g‘ri');if(!m&&!f&&!c.file)return alert('Havola yoki video fayl kerak');
  Object.assign(c,{title:t,acc:$('#a').value,subs:$('#s').value.trim()});if(m){c.yt=m[1];delete c.file}if(f){c.file=f;delete c.yt}
  try{await save(c);navigator.storage&&navigator.storage.persist&&navigator.storage.persist();play(c)}catch(e){alert('Saqlanmadi: xotira yetarli emas')}}}
const sec=t=>{const p=t.replace(',','.').split(':').map(parseFloat);return p.reduce((a,x)=>a*60+x,0)};
function parse(txt){const o=[];(txt||'').replace(/\r/g,'').split(/\n\n+/).forEach(b=>{const m=b.match(/((?:\d+:)?\d+:\d+[.,]\d+)\s*-->\s*((?:\d+:)?\d+:\d+[.,]\d+)[^\n]*\n([\s\S]+)/);if(m)o.push({s:sec(m[1]),e:sec(m[2]),t:m[3].replace(/<[^>]+>/g,'').replace(/\n/g,' ').trim()})});return o}
const ytApi=()=>new Promise((ok,no)=>{if(window.YT&&YT.Player)return ok();const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>no(new Error('YouTube yuklanmadi (internet kerak)'));window.onYouTubeIframeAPIReady=ok;document.head.append(s)});
async function play(c){stopAll();const L=parse(c.subs);let loop=false,rate=1,ctl;
 view('<button id="b" class="g">←</button><button id="ed" class="g">✏️</button><button id="rm" class="d">🗑</button><h3 style="margin:8px 0">'+c.acc+' '+esc(c.title)+'</h3><div id="pl">'+(c.yt?'<div style="aspect-ratio:16/9"><div id="yt"></div></div>':'<video id="vd" controls playsinline style="width:100%;border-radius:14px;background:#000"></video>')+'</div>'
  +'<div style="margin:6px 0">'+[.5,.75,1,1.25].map(r=>'<button class="'+(r===1?'on':'g')+'" data-r="'+r+'">'+r+'x</button>').join('')+'<button id="lp" class="g">🔁 Qatorni takrorlash</button></div>'
  +(L.length?'<div id="sb">'+L.map((l,i)=>'<div class="sl" data-i="'+i+'"><i>▶</i><span>'+l.t.split(/\s+/).map(w=>'<span class="wd">'+esc(w)+'</span>').join(' ')+'</span></div>').join('')+'</div>':'<p class="mut">Subtitr qo‘shilmagan. ✏️ orqali .srt/.vtt qo‘shsangiz, qatorma-qator o‘rganasiz.</p>')+'<small>So‘zni bossangiz talaffuzi eshitiladi.</small>');
 $('#b').onclick=home;$('#ed').onclick=()=>{stopAll();form(c)};$('#rm').onclick=async()=>{if(confirm('O‘chirilsinmi?')){await del(c.id);home()}};
 try{if(c.yt){await ytApi();await new Promise(ok=>{const p=new YT.Player('yt',{videoId:c.yt,width:'100%',height:'100%',playerVars:{playsinline:1,cc_load_policy:0},events:{onReady:ok}});ctl={t:()=>p.getCurrentTime(),seek:t=>{p.seekTo(t,true);p.playVideo()},rate:r=>p.setPlaybackRate(r)}})}
  else{const v=$('#vd');url=URL.createObjectURL(c.file);v.src=url;ctl={t:()=>v.currentTime,seek:t=>{v.currentTime=t;v.play()},rate:r=>v.playbackRate=r}}}catch(e){return $('#pl').innerHTML='<div style="background:#7f1d1d;border-radius:12px;padding:12px">'+esc(e.message)+'</div>'}
 root.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{rate=+b.dataset.r;ctl.rate(rate);root.querySelectorAll('[data-r]').forEach(x=>x.className=x===b?'on':'g')});
 $('#lp').onclick=e=>{loop=!loop;e.target.className=loop?'on':'g'};
 root.querySelectorAll('.sl i').forEach(i=>i.onclick=()=>ctl.seek(L[+i.parentNode.dataset.i].s));
 root.querySelectorAll('.wd').forEach(w=>w.onclick=()=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(w.textContent.replace(/[^\w']/g,''));u.lang=c.acc==='🇺🇸'?'en-US':'en-GB';u.rate=.7;speechSynthesis.speak(u)}catch(e){}});
 let ci=-1;tick=setInterval(()=>{if(!L.length)return;const t=ctl.t();let i=L.findIndex(l=>t>=l.s&&t<l.e);if(loop&&ci>=0&&(i!==ci)&&t>=L[ci].e-.05){ctl.seek(L[ci].s);return}
  if(i>=0&&i!==ci){ci=i;root.querySelectorAll('.sl').forEach((d,k)=>d.classList.toggle('cur',k===i));const d=root.querySelectorAll('.sl')[i];d&&d.scrollIntoView({block:'nearest',behavior:'smooth'})}},250)}
window.openMovies=home;
})();
