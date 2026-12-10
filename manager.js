/* Mashqlarim: Articles, Dictation, Writing uchun o'z mashqlaringizni qo'shish, tahrirlash va bajarish */
(()=>{
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){alert('Xotira to‘ldi')}};
const TY={article:['📖','Articles','Maqola matni'],dictation:['🎧','Dictation','Diktant matni (inglizcha)'],writing:['✍️','Writing','Namunaviy javob (ixtiyoriy)']};
const css=document.createElement('style');css.textContent=`#mx{position:fixed;inset:0;z-index:10000;background:#17132f;color:#fff;overflow:auto;padding:16px 16px 70px;font:16px/1.5 system-ui,sans-serif;display:none}#mx>div{max-width:620px;margin:auto}
#mx button{font:inherit;border:0;border-radius:12px;padding:10px 14px;margin:3px 2px;background:#6d4aff;color:#fff;cursor:pointer}#mx .g{background:#2f2a57}#mx .d{background:#7f1d1d}
#mx input,#mx textarea{width:100%;box-sizing:border-box;margin:5px 0;padding:11px;border-radius:12px;border:0;font:16px system-ui;background:#fff;color:#111}#mx .mut,#mx small{color:#a29dcc}
#mx .it{display:flex;align-items:center;gap:8px;background:#241f45;border-radius:14px;padding:10px 12px;margin:7px 0}#mx .it b{flex:1;cursor:pointer}#mx .it button{margin:0;padding:7px 10px}
#mx .w{display:inline-block;margin:2px;padding:1px 6px;border-radius:7px;font-weight:600}#mx .ok{background:#14532d;color:#86efac}#mx .no{background:#7f1d1d;color:#fca5a5}#mx .wd{cursor:pointer}#mx .c{background:#241f45;border-radius:14px;padding:12px 14px;margin:8px 0}`;
document.head.append(css);const root=document.createElement('div');root.id='mx';document.body.append(root);const $=s=>root.querySelector(s);
const view=h=>{root.style.display='block';root.innerHTML='<div>'+h+'</div>';root.scrollTop=0};
const items=()=>get('mx_items',[]),setItems=a=>put('mx_items',a);
const say=(t,r)=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=get('pr_lang','en-GB');u.rate=r||.85;speechSynthesis.speak(u)}catch(e){}};
function home(tab){tab=tab||home.tab||'article';home.tab=tab;speechSynthesis&&speechSynthesis.cancel();const l=items().filter(i=>i.ty===tab);
 view('<button id="x" class="g">✕ Yopish</button><h2 style="margin:10px 0">📚 Mening mashqlarim</h2><div>'+Object.entries(TY).map(([k,v])=>'<button class="'+(k===tab?'':'g')+'" data-t="'+k+'">'+v[0]+' '+v[1]+'</button>').join('')+'</div>'
  +'<button id="add" style="width:100%;padding:13px;margin:10px 0;font-weight:700">＋ Yangi '+TY[tab][1]+' mashqi</button>'
  +(l.length?l.map(i=>'<div class="it"><b data-o="'+i.id+'">'+TY[tab][0]+' '+esc(i.title)+'</b><button class="g" data-e="'+i.id+'">✏️</button><button class="d" data-d="'+i.id+'">🗑</button></div>').join(''):'<p class="mut" style="text-align:center;margin:30px 0">Hali mashq yo‘q.</p>'));
 $('#x').onclick=()=>root.style.display='none';$('#add').onclick=()=>form({id:crypto.randomUUID(),ty:tab,title:'',q:'',text:''});
 root.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>home(b.dataset.t));
 root.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>run(items().find(i=>i.id===b.dataset.o)));
 root.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>form(items().find(i=>i.id===b.dataset.e)));
 root.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{if(confirm('O‘chirilsinmi?')){setItems(items().filter(i=>i.id!==b.dataset.d));home(tab)}})}
function form(it){const t=TY[it.ty];view('<button id="b" class="g">←</button><h2>'+(it.title?'Tahrirlash':'Yangi mashq')+' · '+t[1]+'</h2><input id="t" placeholder="Nomi *" value="'+esc(it.title)+'">'
 +(it.ty==='writing'?'<textarea id="q" rows="4" placeholder="Savol / topshiriq *">'+esc(it.q)+'</textarea>':'')+'<textarea id="x" rows="10" placeholder="'+t[2]+'">'+esc(it.text)+'</textarea><button id="sv" style="width:100%;padding:13px;font-weight:700">💾 Saqlash</button>');
 $('#b').onclick=()=>home(it.ty);
 $('#sv').onclick=()=>{it.title=$('#t').value.trim();it.text=$('#x').value.trim();if(it.ty==='writing')it.q=$('#q').value.trim();
  if(!it.title||(it.ty==='writing'?!it.q:!it.text))return alert(it.ty==='writing'?'Nom va savolni kiriting':'Nom va matnni kiriting');
  const a=items(),k=a.findIndex(x=>x.id===it.id);k<0?a.push(it):a[k]=it;setItems(a);home(it.ty)}}
function run(it){const back=()=>home(it.ty);
 if(it.ty==='article'){view('<button id="b" class="g">←</button><h2>'+esc(it.title)+'</h2><button id="pl" class="g">🔊 Hammasini tinglash</button><div class="c" style="font-size:18px;line-height:1.8">'+it.text.split(/\n+/).map(p=>'<p>'+p.split(/\s+/).map(w=>'<span class="wd">'+esc(w)+'</span>').join(' ')+'</p>').join('')+'</div><small>So‘zni bossangiz talaffuzi eshitiladi.</small>');
  $('#b').onclick=back;$('#pl').onclick=()=>say(it.text);root.querySelectorAll('.wd').forEach(w=>w.onclick=()=>say(w.textContent.replace(/[^\w']/g,''),.7));window.pfLog&&pfLog('mx')}
 else if(it.ty==='dictation'){view('<button id="b" class="g">←</button><h2>'+esc(it.title)+'</h2><div><button id="p1">🔊 Tinglash</button><button id="p2" class="g">🐢 Sekin</button></div><textarea id="a" rows="6" placeholder="Eshitganingizni yozing"></textarea><button id="ck" style="width:100%;padding:13px;font-weight:700">Tekshirish</button><div id="r"></div>');
  $('#b').onclick=back;$('#p1').onclick=()=>say(it.text,.9);$('#p2').onclick=()=>say(it.text,.6);
  $('#ck').onclick=()=>{if(!window.DX)return alert('Modul yuklanmadi');const E=DX.norm(it.text),T=DX.norm($('#a').value),ops=DX.align(E,T),ok=ops.filter(o=>o.k==='ok').length,sc=Math.round(ok/E.length*100);window.pfLog&&pfLog('mx');
   $('#r').innerHTML='<h3>Natija: '+sc+'%</h3><div class="c" style="line-height:2">'+ops.filter(o=>o.k!=='extra').map(o=>o.k==='ok'?'<span class="w ok">'+esc(o.e)+'</span>':'<span class="w no">'+esc(o.e)+'</span>').join(' ')+'</div><small>To‘g‘ri matn: '+esc(it.text)+'</small>'}}
 else{const dk='mx_d_'+it.id;view('<button id="b" class="g">←</button><h2>'+esc(it.title)+'</h2><div class="c">'+esc(it.q).replace(/\n/g,'<br>')+'</div><textarea id="a" rows="10" placeholder="Javobingizni yozing…">'+esc(get(dk,''))+'</textarea><small id="wc"></small><div>'+(it.text?'<button id="sa" class="g">👁 Namunaviy javob</button>':'')+'</div><div id="r"></div>');
  const wc=()=>$('#wc').textContent=($('#a').value.trim().split(/\s+/).filter(Boolean).length)+' so‘z · avtomatik saqlanadi';wc();
  $('#a').oninput=()=>{put(dk,$('#a').value);wc();window.pfLog&&pfLog('mx')};$('#b').onclick=back;
  const sa=$('#sa');if(sa)sa.onclick=()=>$('#r').innerHTML='<div class="c" style="white-space:pre-wrap">'+esc(it.text)+'</div>'}}
window.openMine=home;
})();
