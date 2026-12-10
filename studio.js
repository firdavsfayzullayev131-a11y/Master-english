(()=>{
const OWNER={u:'firdavs',h:'0c3257c34fe6e18b097ec1df507aa5e8083634479b0c2c3cd720a53fad4e9cc0',role:'owner'};
const SEC={speaking:'🎤 Speaking kunlari',dictation:'🎧 Dictation',pron:'🎙️ Pronunciation',articles:'📖 Articles',tests:'📝 Testlar',words:'🔤 So‘z ro‘yxatlari',library:'📚 Library'};
const $=s=>box.querySelector(s), esc=s=>String(s||'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}}, put=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
let me=null,db;
const users=()=>[OWNER,...get('st_users',[])], can=()=>me&&me.role!=='viewer';
const open=new Promise((ok,no)=>{const r=indexedDB.open('studio',1);r.onupgradeneeded=()=>r.result.createObjectStore('items',{keyPath:'id'});r.onsuccess=()=>{db=r.result;ok()};r.onerror=no});
const tx=async(mode,fn)=>{await open;return new Promise((ok,no)=>{const t=db.transaction('items',mode),r=fn(t.objectStore('items'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})};
const all=()=>tx('readonly',s=>s.getAll()), save=i=>tx('readwrite',s=>s.put(i)), del=id=>tx('readwrite',s=>s.delete(id));
const css=document.createElement('style');
css.textContent='#st{position:fixed;inset:0;z-index:9999;background:#17132f;color:#fff;overflow:auto;padding:20px;font:16px system-ui;display:none}#st>div{max-width:600px;margin:auto}#st input,#st textarea,#st select{width:100%;box-sizing:border-box;margin:6px 0;padding:10px;border-radius:10px;border:0;font:16px system-ui;background:#fff;color:#111}#st button,#stb{padding:10px 14px;margin:4px 2px;border:0;border-radius:10px;background:#6d4aff;color:#fff;font:inherit;cursor:pointer}#st .c{background:#241f45;border-radius:12px;padding:12px;margin:8px 0;white-space:pre-wrap}#stb{position:fixed;right:12px;bottom:90px;z-index:9998}';
const box=document.createElement('div');box.id='st';
const fab=document.createElement('button');fab.id='stb';fab.textContent='⚙️ Studio';fab.onclick=()=>menu();
document.head.append(css);document.body.append(box,fab);
const view=h=>{box.style.display='block';box.innerHTML='<div>'+h+'</div>';box.scrollTop=0};
const on=(s,f)=>$(s)&&($(s).onclick=()=>Promise.resolve(f()).catch(e=>alert('Xato: '+(e&&e.message||e))));
function login(){fab.hidden=true;view('<h2>🎓 Kirish</h2><input id="u" placeholder="Login"><input id="p" type="password" placeholder="Parol"><button id="in">Kirish</button>');
on('#in',async()=>{const u=$('#u').value.trim().toLowerCase(),h=await hash(u+':'+$('#p').value),f=users().find(x=>x.u===u&&x.h===h);if(!f)return alert('Login yoki parol xato');me=f;sessionStorage.st_u=u;box.style.display='none';fab.hidden=false})}
function menu(){view('<button id="x">✕ Yopish</button><h2>Studio · '+esc(me.u)+'</h2>'+Object.entries(SEC).map(([k,v])=>'<button data-s="'+k+'">'+v+'</button>').join('')+'<hr><a href="speaking.html" style="color:#fff">🎤 Speaking Club (1–6 kun)</a><hr>'+(me.role==='owner'?'<button id="us">👥 Odamlar</button><button id="set">🤖 AI va zaxira</button>':'')+'<button id="out">Chiqish</button>');
box.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>list(b.dataset.s));
on('#x',()=>box.style.display='none');on('#us',people);on('#set',settings);on('#out',()=>{delete sessionStorage.st_u;me=null;login()})}
async function list(s){const a=(await all()).filter(i=>i.s===s).sort((a,b)=>a.title.localeCompare(b.title,undefined,{numeric:true}));
view('<button id="b">←</button><h2>'+SEC[s]+'</h2>'+(can()?'<button id="n">+ Qo‘shish</button>':'')+(a.map(i=>'<div class="c" data-id="'+i.id+'">'+esc(i.title)+' ›</div>').join('')||'<p>Hali bo‘sh.</p>'));
on('#b',menu);on('#n',()=>edit({id:crypto.randomUUID(),s,title:'',text:''}));box.querySelectorAll('[data-id]').forEach(d=>d.onclick=()=>show(a.find(i=>i.id===d.dataset.id)))}
const say=t=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.85;speechSynthesis.speak(u)};
const pairs=t=>t.split('\n').map(l=>l.split('=').map(x=>x.trim())).filter(p=>p[0]&&p[1]);
function show(i){const d=i.s==='dictation';
view('<button id="b">←</button>'+(can()?'<button id="e">✏️ Tahrirlash</button><button id="d">🗑</button>':'')+'<h2>'+esc(i.title)+'</h2>'+(i.file?'<button id="f">📄 Faylni ochish</button>':'')+(d?'<button id="l">▶️ Tinglash</button><textarea id="a" rows="5" placeholder="Eshitganingizni yozing"></textarea><button id="c">Tekshirish</button><div id="r"></div>':'<div class="c">'+esc(i.text)+'</div><button id="l">🔊 O‘qib berish</button>')+(i.s==='pron'?'<button id="m">🎙️ Men aytaman</button><div id="r"></div>':'')+(pairs(i.text).length>3?'<button id="q">📝 Test</button>':''));
on('#b',()=>list(i.s));on('#e',()=>edit(i));on('#d',async()=>{if(confirm('O‘chirilsinmi?')){await del(i.id);list(i.s)}});
on('#f',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(i.file);if(/pdf|^image\/(png|jpe?g|webp)/.test(i.file.type))a.target='_blank';else a.download=i.name;a.click()});
on('#l',()=>say(i.text));on('#q',()=>quiz(i,pairs(i.text).sort(()=>Math.random()-.5),0,0));
const norm=t=>t.toLowerCase().replace(/[^a-z0-9' ]/g,' ').split(/\s+/).filter(Boolean);
on('#c',()=>{const a=norm($('#a').value),w=norm(i.text),n=w.filter((x,k)=>a[k]===x).length;$('#r').innerHTML='<div class="c">'+n+'/'+w.length+' so‘z to‘g‘ri\n'+esc(i.text)+'</div>'});
on('#m',()=>{const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return alert('Bu brauzer qo‘llamaydi (Chrome’da sinang)');const r=new R();r.lang='en-GB';r.onresult=e=>$('#r').textContent='Eshitildi: '+e.results[0][0].transcript;r.start()})}
function quiz(i,q,n,ok){if(n===q.length){view('<h2>Natija: '+ok+'/'+q.length+'</h2><button id="b">Qaytish</button>');return on('#b',()=>show(i))}
const o=[q[n][1],...q.filter((_,k)=>k!==n).sort(()=>Math.random()-.5).slice(0,3).map(p=>p[1])].sort(()=>Math.random()-.5);
view('<h2>'+esc(q[n][0])+'</h2>'+o.map(x=>'<button style="display:block;width:100%">'+esc(x)+'</button>').join(''));
box.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{const t=o[k]===q[n][1];if(!t)alert('To‘g‘risi: '+q[n][1]);quiz(i,q,n+1,ok+t)})}
function edit(i){view('<button id="b">←</button><input id="t" placeholder="Nomi (masalan: Day 07)"><textarea id="x" rows="10" placeholder="Matn. Test uchun har qatorda: word = tarjima"></textarea>PDF yoki rasm:<input id="f" type="file" accept=".pdf,image/*"><button id="ai">🤖 Gemini: fayldan ajratib ol</button><button id="sv">💾 Saqlash</button><p id="msg"></p>');
$('#t').value=i.title;$('#x').value=i.text;
const keep=async()=>{i.title=$('#t').value.trim()||'Nomsiz';i.text=$('#x').value;const f=$('#f').files[0];if(f){i.file=f;i.name=f.name}await save(i);$('#msg').textContent='✅ Saqlandi'};
let timer;box.querySelectorAll('#t,#x,#f').forEach(el=>el.oninput=el.onchange=()=>{clearTimeout(timer);timer=setTimeout(keep,400)});
on('#b',async()=>{clearTimeout(timer);if($('#t').value||$('#x').value||$('#f').files[0])await keep();list(i.s)});on('#sv',keep);
on('#ai',async()=>{const f=$('#f').files[0]||i.file,key=localStorage.st_gkey;if(!key)return alert('Avval egasi “AI va zaxira” bo‘limiga API kalit kiritsin');if(!f)return alert('Fayl tanlang');
$('#msg').textContent='Gemini o‘qiyapti…';const data=await toURL(f);
const res=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent',{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':key},body:JSON.stringify({contents:[{parts:[{inline_data:{mime_type:f.type,data:data.split(',')[1]}},{text:'Extract the useful English words and phrases for learners. Output only lines: word = Uzbek translation'}]}]})});
const j=await res.json();if(!res.ok){$('#msg').textContent='';throw new Error(res.status===429?'Bepul limit tugadi, keyinroq urinib ko‘ring':j.error?.message)}
const out=(j.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('');if(!out){$('#msg').textContent='';throw new Error('AI javob bermadi')}
$('#x').value+=($('#x').value?'\n':'')+out;await keep()})}
const toURL=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)});
function people(){const u=get('st_users',[]);view('<button id="b">←</button><h2>👥 Odamlar</h2><input id="u" placeholder="Yangi login"><input id="p" placeholder="Parol"><select id="r"><option value="viewer">Faqat o‘qiydi</option><option value="editor">Tahrirlaydi</option></select><button id="add">Qo‘shish</button>'+u.map((x,k)=>'<div class="c">'+esc(x.u)+' · '+(x.role==='editor'?'tahrirlovchi':'o‘quvchi')+' <button data-k="'+k+'">O‘chirish</button></div>').join(''));
on('#b',menu);on('#add',async()=>{const n=$('#u').value.trim().toLowerCase(),p=$('#p').value;if(!n||!p||users().some(x=>x.u===n))return alert('Login bo‘sh yoki band');put('st_users',[...u,{u:n,h:await hash(n+':'+p),role:$('#r').value}]);people()});
box.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{u.splice(b.dataset.k,1);put('st_users',u);people()})}
function settings(){view('<button id="b">←</button><h2>🤖 Gemini API kalit (bepul)</h2><input id="k" type="password" placeholder="Google AI Studio kaliti"><button id="sk">Saqlash</button><h2>💾 Zaxira</h2><button id="ex">Yuklab olish</button><p>Zaxirani tiklash:</p><input id="im" type="file" accept=".json">');
on('#b',menu);on('#sk',()=>{localStorage.st_gkey=$('#k').value.trim();alert('Saqlandi')});
on('#ex',async()=>{const items=await all();for(const i of items)if(i.file)i.file=await toURL(i.file);const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({items,users:get('st_users',[])})]));a.download='studio-zaxira.json';a.click()});
$('#im').onchange=async e=>{try{const d=JSON.parse(await e.target.files[0].text());for(const i of d.items){if(!SEC[i.s]||!/^[\w-]+$/.test(i.id))continue;if(i.file)i.file=await(await fetch(i.file)).blob();await save(i)}put('st_users',d.users.filter(x=>x.role!=='owner'&&x.u!==OWNER.u));alert('Tiklandi')}catch(x){alert('Fayl o‘qilmadi')}}}
function profile(){if(window.openProfile)return window.openProfile();const done=Object.values(S.days).filter(d=>d&&(d.done||d===true)).length,kn=Object.values(S.known).filter(Boolean).length;
view('<button id="x">✕ Yopish</button><h2>👤 '+esc(me.u)+'</h2>'+[['🔥 Streak',streakNow()],['💎 XP',S.xp],['🧠 Yodlangan so‘zlar',kn],['✅ Bajarilgan kunlar',done+' / '+DAYS.length]].map(r=>'<div class="c">'+r[0]+': '+r[1]+'</div>').join(''));on('#x',()=>box.style.display='none')}
function battle(){view('<button id="x">✕ Yopish</button><h2>⚔️ Battle · 2 o‘yinchi</h2><input id="a" placeholder="1-o‘yinchi" maxlength="20"><input id="z" placeholder="2-o‘yinchi" maxlength="20"><button id="go">Boshlash</button>');
on('#x',()=>box.style.display='none');on('#go',()=>{const q=DAYS.flatMap(d=>d.words).sort(()=>Math.random()-.5).slice(0,10);round([$('#a').value||'1-o‘yinchi',$('#z').value||'2-o‘yinchi'],q,0,[0,0])})}
function round(names,q,n,sc){if(n===q.length){view('<h2>'+(sc[0]===sc[1]?'🤝 Durang':'🏆 '+esc(names[sc[0]>sc[1]?0:1])+' yutdi')+'</h2><div class="c">'+esc(names[0])+': '+sc[0]+'\n'+esc(names[1])+': '+sc[1]+'</div><button id="b">Yana</button>');return on('#b',battle)}
const p=n%2,w=q[n],o=[w.uz];for(const d of DAYS.flatMap(d=>d.words).sort(()=>Math.random()-.5)){if(o.length===4)break;if(!o.includes(d.uz))o.push(d.uz)}o.sort(()=>Math.random()-.5);
view('<button id="x">✕</button><p>'+(n+1)+'/'+q.length+' · Navbat: <b>'+esc(names[p])+'</b></p><h2>'+esc(w.en)+'</h2>'+o.map(t=>'<button class="o" style="display:block;width:100%">'+esc(t)+'</button>').join(''));on('#x',()=>box.style.display='none');
box.querySelectorAll('.o').forEach((b,k)=>b.onclick=()=>{if(o[k]===w.uz)sc[p]++;else alert('To‘g‘risi: '+w.uz);round(names,q,n+1,sc)})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go="soon"]');if(!b||!me)return;const t=b.textContent;const page=typeof DAYS==='undefined'?null:b.classList.contains('profile')||/Profile/.test(t)?profile:/Battle/.test(t)?battle:null;if(page){e.preventDefault();e.stopPropagation();return page()}if(window.openPron&&/Pronunciation/.test(t)){e.preventDefault();e.stopPropagation();return window.openPron()}if(window.openEssay&&/Essay Bank/.test(t)){e.preventDefault();e.stopPropagation();return window.openEssay()}if(window.openDict&&/Dictation|Shadowing/.test(t)){e.preventDefault();e.stopPropagation();return window.openDict(/Shadowing/.test(t)?'shadow':'dict')}const s=/Dictation/.test(t)?'dictation':/Pronunciation/.test(t)?'pron':/Articles/.test(t)?'articles':null;if(s){e.preventDefault();e.stopPropagation();list(s)}},true);
window.StudioAPI={me:()=>me,menu,people,settings,logout:()=>{delete sessionStorage.st_u;me=null;login()}};
navigator.storage?.persist?.();
me=users().find(x=>x.u===sessionStorage.st_u)||null;if(!me)login();
})();
