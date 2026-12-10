/* Library: kitob qo'shish, ko'rish, tahrirlash (IndexedDB, internetsiz ishlaydi) */
(()=>{
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const CATS=['Speaking','Writing','Vocabulary','Grammar','Boshqa'],GR=['#6d4aff,#a04df0','#0ea5e9,#6366f1','#f97316,#ec4899','#10b981,#0ea5e9','#f59e0b,#ef4444','#8b5cf6,#14b8a6'];
let db;const open=new Promise((ok,no)=>{const r=indexedDB.open('vm-lib',1);r.onupgradeneeded=()=>r.result.createObjectStore('books',{keyPath:'id'});r.onsuccess=()=>{db=r.result;ok()};r.onerror=no});
const tx=async(m,f)=>{await open;return new Promise((ok,no)=>{const t=db.transaction('books',m),r=f(t.objectStore('books'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})};
const all=()=>tx('readonly',s=>s.getAll()),save=b=>tx('readwrite',s=>s.put(b)),del=id=>tx('readwrite',s=>s.delete(id));
const css=document.createElement('style');
css.textContent=`#lb{position:fixed;inset:0;z-index:10000;background:#17132f;color:#fff;overflow:auto;padding:16px 16px 70px;font:16px/1.5 system-ui,sans-serif;display:none}#lb>div{max-width:620px;margin:auto}
#lb button,#lb .bt{font:inherit;border:0;border-radius:12px;padding:10px 14px;margin:3px 2px;background:#6d4aff;color:#fff;cursor:pointer;display:inline-block}#lb .g{background:#2f2a57}#lb .d{background:#7f1d1d}
#lb input,#lb select,#lb textarea{width:100%;box-sizing:border-box;margin:5px 0;padding:11px;border-radius:12px;border:0;font:16px system-ui;background:#fff;color:#111}
#lb .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:14px 0}#lb .bk{padding:0;margin:0;background:none;text-align:left;border-radius:0}
#lb .cv{aspect-ratio:2/3;border-radius:6px 14px 14px 6px;display:flex;align-items:flex-end;padding:8px;font-weight:800;font-size:13px;line-height:1.2;box-shadow:inset 6px 0 0 rgba(0,0,0,.25),0 8px 18px rgba(0,0,0,.4);background-size:cover!important;background-position:center!important;overflow:hidden;word-break:break-word}
#lb .bk small{display:block;color:#a29dcc;margin-top:5px;font-size:12px}#lb .ch{display:flex;gap:6px;overflow:auto;padding:4px 0}#lb .ch button{white-space:nowrap;margin:0;padding:7px 13px;background:#2f2a57}#lb .ch .on{background:#6d4aff}#lb .mut{color:#a29dcc}`;
document.head.append(css);
const root=document.createElement('div');root.id='lb';document.body.append(root);const $=s=>root.querySelector(s);
const view=h=>{root.style.display='block';root.innerHTML='<div>'+h+'</div>';root.scrollTop=0};
let cat='Hammasi',q='';
const cover=(b,i)=>'<div class="cv" style="background:'+(b.cover?'url('+b.cover+')':'linear-gradient(160deg,'+GR[i%GR.length]+')')+'">'+(b.cover?'':esc(b.title))+'</div>';
const shrink=f=>new Promise(ok=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=240;c.height=360;const x=c.getContext('2d'),r=Math.max(240/im.width,360/im.height),w=im.width*r,h=im.height*r;x.drawImage(im,(240-w)/2,(360-h)/2,w,h);ok(c.toDataURL('image/jpeg',.8))};im.onerror=()=>ok(null);im.src=URL.createObjectURL(f)});
async function home(){const bs=(await all()).sort((a,b)=>b.added-a.added),n=bs.length;
 const sh=bs.filter(b=>(cat==='Hammasi'||b.cat===cat)&&(!q||(b.title+' '+b.author).toLowerCase().includes(q)));
 view('<button id="x" class="g">✕ Yopish</button><h2 style="margin:10px 0 2px">📚 Library</h2><p class="mut" style="margin:0">'+n+' ta kitob · telefoningiz xotirasida</p>'
  +'<button id="add" style="width:100%;padding:13px;margin:12px 0 4px;font-weight:700">＋ Kitob qo‘shish</button><input id="s" placeholder="🔍 Qidirish" value="'+esc(q)+'">'
  +'<div class="ch">'+['Hammasi',...CATS].map(c=>'<button class="'+(c===cat?'on':'')+'" data-c="'+c+'">'+c+'</button>').join('')+'</div>'
  +(sh.length?'<div class="gr">'+sh.map((b,i)=>'<button class="bk" data-id="'+b.id+'">'+cover(b,i)+'<small><b style="color:#fff">'+esc(b.title)+'</b><br>'+esc(b.cat)+'</small></button>').join('')+'</div>':'<p class="mut" style="text-align:center;margin:40px 0">Hali kitob yo‘q.<br>“＋ Kitob qo‘shish” ni bosing.</p>'));
 $('#x').onclick=()=>root.style.display='none';$('#add').onclick=()=>form({id:crypto.randomUUID(),added:Date.now(),cat:'Speaking'});
 $('#s').oninput=e=>{q=e.target.value.toLowerCase();clearTimeout(home.t);home.t=setTimeout(async()=>{await home();const s=$('#s');s.focus();s.setSelectionRange(99,99)},250)};
 root.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cat=b.dataset.c;home()});
 root.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>detail(bs.find(x=>x.id===b.dataset.id)))}
function detail(b){view('<button id="b" class="g">←</button><div style="display:flex;gap:14px;margin:14px 0"><div style="width:110px;flex:none">'+cover(b,0)+'</div><div><h2 style="margin:0">'+esc(b.title)+'</h2><p class="mut" style="margin:4px 0">'+esc(b.author||'Muallif ko‘rsatilmagan')+' · '+esc(b.cat)+'</p>'+(b.name?'<small class="mut">📄 '+esc(b.name)+'</small>':'')+'</div></div>'
 +(b.file?'<button id="op" style="width:100%;padding:13px;font-weight:700">📖 Kitobni ochish</button>':'<p class="mut">Fayl biriktirilmagan.</p>')+(b.note?'<div style="background:#241f45;border-radius:14px;padding:12px;margin:10px 0;white-space:pre-wrap">'+esc(b.note)+'</div>':'')
 +'<button id="ed" class="g">✏️ Tahrirlash</button><button id="rm" class="d">🗑 O‘chirish</button>');
 $('#b').onclick=home;$('#ed').onclick=()=>form(b);$('#rm').onclick=async()=>{if(confirm('“'+b.title+'” o‘chirilsinmi?')){await del(b.id);home()}};
 const op=$('#op');if(op)op.onclick=()=>{const u=URL.createObjectURL(b.file);if(/pdf|image|text/.test(b.file.type))window.open(u,'_blank');else{const a=document.createElement('a');a.href=u;a.download=b.name||b.title;a.click()}}}
function form(b){const isNew=!b.title;view('<button id="b" class="g">←</button><h2>'+(isNew?'Yangi kitob':'Kitobni tahrirlash')+'</h2>'
 +'<input id="t" placeholder="Kitob nomi *" value="'+esc(b.title)+'"><input id="a" placeholder="Muallif" value="'+esc(b.author)+'"><select id="c">'+CATS.map(c=>'<option'+(c===b.cat?' selected':'')+'>'+c+'</option>').join('')+'</select>'
 +'<textarea id="n" rows="3" placeholder="Izoh (ixtiyoriy)">'+esc(b.note)+'</textarea><p class="mut" style="margin:8px 0 0">Kitob fayli (PDF, TXT, EPUB, rasm):</p><input id="f" type="file" accept=".pdf,.txt,.epub,image/*">'
 +'<p class="mut" style="margin:8px 0 0">Muqova rasmi (ixtiyoriy):</p><input id="v" type="file" accept="image/*"><button id="sv" style="width:100%;padding:13px;font-weight:700;margin-top:10px">💾 Saqlash</button>');
 $('#b').onclick=()=>isNew?home():detail(b);
 $('#sv').onclick=async()=>{const t=$('#t').value.trim();if(!t)return alert('Kitob nomini kiriting');Object.assign(b,{title:t,author:$('#a').value.trim(),cat:$('#c').value,note:$('#n').value.trim()});
  const f=$('#f').files[0],v=$('#v').files[0];if(f){b.file=f;b.name=f.name}if(v)b.cover=await shrink(v);
  try{await save(b);navigator.storage&&navigator.storage.persist&&navigator.storage.persist();detail(b)}catch(e){alert('Saqlanmadi: xotira yetarli emas bo‘lishi mumkin')}}}
window.openLibrary=home;window.getLibraryBooks=all;
})();
