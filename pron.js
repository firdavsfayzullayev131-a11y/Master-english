/* Pronunciation Lab: mikrofon orqali speaking javobini tekshirish. Ma'lumot: pron-data.js (window.SPK). Dictation.js ichidagi window.DX yordamchilari kerak. */
(()=>{
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const css=document.createElement('style');
css.textContent=`#pn{position:fixed;inset:0;z-index:10000;background:#17132f;color:#fff;overflow:auto;padding:16px 16px 60px;font:16px/1.5 system-ui,sans-serif;display:none}
#pn>div{max-width:620px;margin:auto}#pn h2{margin:10px 0 4px;font-size:22px}#pn h3{margin:18px 0 6px;font-size:16px;color:#c9c0ff}
#pn button{font:inherit;border:0;border-radius:12px;padding:10px 14px;margin:3px 2px;background:#6d4aff;color:#fff;cursor:pointer}#pn button.g{background:#2f2a57}#pn button.big{display:block;width:100%;padding:14px;font-weight:700}#pn button.rec{background:#dc2626}
#pn .mut,#pn small{color:#a29dcc}#pn .c{background:#241f45;border-radius:14px;padding:12px 14px;margin:8px 0}#pn textarea{width:100%;box-sizing:border-box;min-height:110px;padding:12px;border-radius:12px;border:0;font:16px system-ui;background:#fff;color:#111;margin:8px 0}
#pn .pc{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#241f45;padding:13px 14px;border-radius:16px;margin:7px 0}#pn .pc .n{flex:none;width:40px;height:40px;border-radius:12px;background:#6d4aff;display:grid;place-items:center;font-weight:800}
#pn .w{display:inline-block;margin:2px 2px;padding:1px 6px;border-radius:7px;font-weight:600}#pn .w.ok{background:#14532d;color:#86efac}#pn .w.no{background:#7f1d1d;color:#fca5a5}#pn .w.no small{display:block;font-weight:400;font-size:11px;color:#fecaca;line-height:1.1}
#pn .bar{height:10px;background:#2f2a57;border-radius:6px;overflow:hidden;margin:8px 0}#pn .bar i{display:block;height:100%}#pn .row{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
#pn .tg{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}#pn .tg button{margin:0;padding:12px 0;font-weight:700;background:#2f2a57}#pn .tg .dn{background:#16a34a}#pn pre{white-space:pre-wrap;font:15px/1.6 system-ui;margin:0}#pn .tip{margin:4px 0 0;padding-left:18px;color:#d8d2ff;font-size:14px}#pn .ipa{color:#fcd34d;font-family:"Noto Sans","DejaVu Sans",system-ui}`;
document.head.append(css);
const root=document.createElement('div');root.id='pn';document.body.append(root);
const $=s=>root.querySelector(s);
const view=h=>{root.style.display='block';root.innerHTML='<div>'+h+'</div>';root.scrollTop=0};
const R=()=>window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null,voices=[];try{const lv=()=>voices=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));lv();speechSynthesis.onvoiceschanged=lv}catch(e){}
const say=(t,rate)=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=lang();u.rate=rate||.9;const v=voices.find(v=>v.lang.replace('_','-').toLowerCase()===lang().toLowerCase());if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}};
const lang=()=>get('pr_lang','en-GB');
const stopRec=()=>{try{rec&&rec.stop()}catch(e){}rec=null};
/* mikrofon: onLive(matn) tinglash paytida, onDone(matn) tugagach */
function listen(cont,onLive,onDone){const Rc=R();if(!Rc){alert('Bu brauzer mikrofon orqali tekshirishni qo‘llamaydi. Android’da Chrome’dan foydalaning.');return null}
  const r=new Rc();r.lang=lang();r.continuous=!!cont;r.interimResults=true;r.maxAlternatives=1;let fin='',live='',done=false;
  r.onresult=e=>{live='';for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)fin+=t+' ';else live+=t}onLive&&onLive((fin+live).trim())};
  const end=err=>{if(done)return;done=true;rec=null;onDone((fin+live).trim(),err)};
  r.onend=()=>end();r.onerror=e=>{if(e.error==='no-speech'||e.error==='aborted')return end();if(e.error==='not-allowed'||e.error==='service-not-allowed')alert('Mikrofonga ruxsat bering (brauzer sozlamalari).');end(e.error)};
  try{r.start()}catch(e){return null}rec=r;return r}
/* IPA (internet bo'lsa) */
async function ipa(w){const c=get('pr_ipa',{});if(w in c)return c[w];try{const r=await fetch('https://api.dictionaryapi.dev/v2/entries/en/'+encodeURIComponent(w));if(!r.ok)throw 0;const j=await r.json();let p='';for(const e of j){p=e.phonetic||((e.phonetics||[]).find(x=>x.text)||{}).text||'';if(p)break}c[w]=p;put('pr_ipa',c);return p}catch(e){return ''}}
const syl=w=>(w.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy]+$|[^aeiouy](?=[^aeiouy]))?/gi)||[w]).join('·');
function tips(w){const t=[];
  if(/th/.test(w))t.push('<b>th</b> — til uchini tishlar orasiga qo‘ying: <i>think</i> /θ/ (jarangsiz), <i>this</i> /ð/ (jarangli). “t”, “s” yoki “z” demang.');
  if(/^wh?[aeiouy]/.test(w)||/[aeiou]w[aeiou]/.test(w))t.push('<b>w</b> — lablarni yumaloqlab ayting, pastki lab tishga tegmasin (“v” emas).');
  if(/v/.test(w))t.push('<b>v</b> — pastki labni yuqori tishlarga yengil tekkizing (“w” emas).');
  if(/ng\b|ngs?$/.test(w))t.push('<b>-ng</b> — burun tovushi /ŋ/; oxirida “g” ni alohida aytmang.');
  if(/ed$/.test(w)&&w.length>3)t.push('<b>-ed</b> — /t/ (worked), /d/ (played) yoki /ɪd/ (wanted, needed). Oxirini yutib yubormang.');
  if(/[^s]s$/.test(w)&&w.length>3)t.push('<b>-s</b> oxiri — /s/, /z/ yoki /ɪz/; oxirgi tovushni aniq ayting.');
  if(/tion|sion/.test(w))t.push('<b>-tion/-sion</b> — “shn” (/ʃn/) deb o‘qiladi.');
  if(/^h/.test(w))t.push('<b>h</b> — nafasni yengil chiqaring /h/, “x” kabi qattiq emas.');
  if(/r/.test(w))t.push('<b>r</b> — til uchi tanglayga tegmaydi, tilni biroz orqaga tortib ayting.');
  if(/ough|augh/.test(w))t.push('<b>ough/augh</b> — har xil o‘qiladi (though, through, enough) — lug‘atdan tekshiring.');
  if(/^(kn|wr|gn|ps)/.test(w))t.push('Boshidagi birinchi harf aytilmaydi (<i>know, write</i>).');
  if(w.length>=7)t.push('Uzun so‘z — bo‘g‘inlarga bo‘lib ayting: <b>'+esc(syl(w))+'</b>, urg‘uni toping.');
  if(!t.length)t.push('So‘zni sekin, bo‘g‘inlab (<b>'+esc(syl(w))+'</b>) ayting, so‘ng tezlating.');return t}
const hist=()=>get('pr_hist',{});
function saveRes(id,score,miss){const h=hist(),o=h[id]||{best:0,n:0};o.best=Math.max(o.best,score);o.last=score;o.n++;o.d=new Date().toISOString().slice(0,10);h[id]=o;put('pr_hist',h);
  const m=get('pr_miss',{});miss.forEach(w=>m[w]=(m[w]||0)+1);put('pr_miss',m);window.pfLog&&window.pfLog('pron')}

/* ---------- ekranlar ---------- */
function home(){stopRec();const h=hist();
  view('<button id="x" class="g">✕ Yopish</button><h2>🎙️ Pronunciation Lab</h2><p class="mut">Speaking javobini mikrofonga ayting — qaysi so‘z noto‘g‘ri chiqqanini va qanday aytilishini ko‘rsatamiz.</p>'
   +'<div class="row"><small>Urg‘u:</small><button class="g" data-l="en-GB" style="'+(lang()==='en-GB'?'background:#6d4aff':'')+'">🇬🇧 British</button><button class="g" data-l="en-US" style="'+(lang()==='en-US'?'background:#6d4aff':'')+'">🇺🇸 American</button></div>'
   +'<h3>🗣️ Speaking Club javoblari</h3>'+SPK.map(d=>{const dn=d.q.filter((_,i)=>h['s'+d.n+'-'+i]).length;return '<button class="pc" data-d="'+d.n+'"><span class="n">'+d.n+'</span><span><b>Day '+d.n+'</b> · '+esc(d.t)+'<br><small>'+dn+' / '+d.q.length+' mashq qilingan</small></span></button>'}).join('')
   +'<h3>🎤 Erkin gapirish</h3><button class="pc" id="fs"><span class="n">🎤</span><span><b>Istalgan mavzuda gapiring</b><br><small>Audio yozib olinadi va talaffuz, grammatika tahlil qilinadi</small></span></button>'
   +'<h3>📘 Speaking kitobi · 30 ta test</h3><div class="tg">'+(window.SPK_BOOK||[]).map(d=>{const dn=d.q.every((_,i)=>h['b'+d.n+'-'+i]);return '<button class="'+(dn?'dn':'')+'" data-b="'+d.n+'">'+d.n+'</button>'}).join('')+'</div>'
   +'<h3>✍️ O‘z matningiz</h3><button class="pc" id="fr"><span class="n">✎</span><span><b>Erkin matn</b><br><small>Istalgan inglizcha matnni kiriting va ayting</small></span></button>'
   +'<h3>🔁 Ko‘p xato qilingan so‘zlar</h3><div id="ms"></div>');
  $('#x').onclick=()=>{root.style.display='none'};
  root.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{put('pr_lang',b.dataset.l);home()});
  root.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>day(+b.dataset.d));$('#fr').onclick=free;$('#fs').onclick=freeSpeak;root.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>wDay(+b.dataset.w));root.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>bookTest(+b.dataset.b));
  const m=Object.entries(get('pr_miss',{})).sort((a,b)=>b[1]-a[1]).slice(0,10);
  $('#ms').innerHTML=m.length?m.map(([w,n])=>'<div class="c row" style="justify-content:space-between"><span><b>'+esc(w)+'</b> <small>'+n+' marta xato</small></span><button class="g" data-w="'+esc(w)+'">🔊</button></div>').join(''):'<p class="mut">Hali yo‘q.</p>';
  root.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>say(b.dataset.w,.7))}
function day(n){const d=SPK[n-1],h=hist();
  view('<button id="b" class="g">←</button><h2>Day '+n+' · '+esc(d.t)+'</h2>'+d.q.map((q,i)=>{const r=h['s'+n+'-'+i];return '<button class="pc" data-i="'+i+'"><span class="n" style="'+(r&&r.best>=80?'background:#16a34a':'')+'">'+(r?r.best+'%':q.p)+'</span><span>'+esc(q.q)+'<br><small>Part '+q.p+(r?' · '+r.n+' urinish':'')+'</small></span></button>'}).join(''));
  $('#b').onclick=home;root.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>practice('s'+n+'-'+b.dataset.i,d.q[+b.dataset.i].q,d.q[+b.dataset.i].a,()=>day(n)))}
function free(){view('<button id="b" class="g">←</button><h2>✎ Erkin matn</h2><textarea id="t" placeholder="Inglizcha matn…"></textarea><button id="go" class="big">Boshlash</button>');
  $('#b').onclick=home;$('#go').onclick=()=>{const t=$('#t').value.trim();if(t.split(/\s+/).length<2)return alert('Kamida 2 ta so‘z yozing');practice(null,'Erkin matn',t,free)}}
function practice(id,q,text,back){stopRec();
  view('<button id="b" class="g">←</button><h2>'+esc(q)+'</h2><div class="c" style="font-size:18px;line-height:1.7">'+esc(text)+'</div>'
   +'<div class="row"><button id="pl" class="g">🔊 Namuna</button><button id="sl" class="g">🐢 Sekin</button></div>'
   +'<button id="mic" class="big">🎙️ Yozib olishni boshlash</button><div class="c" id="live" style="display:none"></div><div id="res"></div>');
  $('#b').onclick=()=>{stopRec();back()};$('#pl').onclick=()=>say(text,.9);$('#sl').onclick=()=>say(text,.6);
  const mic=$('#mic');let on=false;
  mic.onclick=()=>{if(on){stopRec();return}
    on=true;mic.textContent='⏹ To‘xtatish va tekshirish';mic.className='big rec';$('#res').innerHTML='';const lv=$('#live');lv.style.display='block';lv.textContent='🎙 Tinglayapman… gapiring';
    const r=listen(true,t=>{lv.textContent='🎙 '+(t||'…')},(t,err)=>{on=false;mic.textContent='🎙️ Qayta yozib olish';mic.className='big';lv.style.display='none';
      if(!t)return $('#res').innerHTML='<div class="c">Ovoz eshitilmadi. Mikrofonga yaqinroq va aniqroq ayting.</div>';result(id,text,t)});
    if(!r){on=false;mic.textContent='🎙️ Yozib olishni boshlash';mic.className='big'}}}
async function result(id,text,heard){const E=DX.norm(text),T=DX.norm(heard),ops=DX.align(E,T);
  const ok=ops.filter(o=>o.k==='ok').length,score=Math.round(ok/E.length*100);
  const bad=ops.filter(o=>o.k==='sub'||o.k==='miss');const uniq=[...new Map(bad.map(o=>[o.e,o])).values()];
  if(id)saveRes(id,score,uniq.map(o=>o.e));else saveRes('free',score,uniq.map(o=>o.e));
  const col=score>=85?'#16a34a':score>=60?'#f59e0b':'#dc2626',verdict=score>=85?'Ajoyib! Talaffuzingiz aniq 👏':score>=60?'Yomon emas, lekin ba’zi so‘zlar noaniq chiqdi.':'Ko‘proq mashq kerak — sekinroq va aniqroq ayting.';
  $('#res').innerHTML='<h3>📊 Natija: '+score+'%</h3><div class="bar"><i style="width:'+score+'%;background:'+col+'"></i></div><p>'+verdict+' <small>('+ok+'/'+E.length+' so‘z aniq tushunildi)</small></p>'
   +'<div class="c" style="line-height:2">'+ops.filter(o=>o.k!=='extra').map(o=>o.k==='ok'?'<span class="w ok">'+esc(o.e)+'</span>':'<span class="w no">'+esc(o.e)+'<small>'+(o.k==='sub'?'eshitildi: '+esc(o.t):'aytilmadi')+'</small></span>').join(' ')+'</div>'
   +'<small>Siz aytgan matn: “'+esc(heard)+'”</small>'
   +(uniq.length?'<h3>🔍 Xatolar tahlili ('+uniq.length+' ta so‘z)</h3>'+uniq.map((o,i)=>'<div class="c" data-u="'+i+'"><div class="row" style="justify-content:space-between"><span style="font-size:18px"><b>'+esc(o.e)+'</b> <span class="ipa" data-ipa="'+esc(o.e)+'"></span></span><span><button class="g" data-s="'+esc(o.e)+'">🔊</button><button class="g" data-t="'+esc(o.e)+'">🎯 Aytib ko‘rish</button></span></div>'
     +'<div>'+(o.k==='sub'?'❌ Tizim buni “<b>'+esc(o.t)+'</b>” deb eshitdi — so‘z boshqa so‘zga o‘xshab ketgan.':'❌ Bu so‘z eshitilmadi — juda tez, past yoki aniq aytilmagan.')+'</div>'
     +'<div style="margin-top:4px">✅ To‘g‘ri aytilishi: <b>'+esc(o.e)+'</b> · bo‘g‘inlar: <b>'+esc(syl(o.e))+'</b></div><ul class="tip">'+tips(o.e).map(x=>'<li>'+x+'</li>').join('')+'</ul><div class="dr"></div></div>').join(''):'<div class="c">Barcha so‘zlar aniq chiqdi! 🎉</div>')
   +'<button id="again" class="big g" style="margin-top:12px">🔁 Qayta aytish</button>';
  $('#again').onclick=()=>{$('#mic').scrollIntoView();$('#mic').click()};
  root.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>say(b.dataset.s,.65));
  root.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>drill(b));
  root.querySelectorAll('[data-ipa]').forEach(async s=>{const p=await ipa(s.dataset.ipa);if(p)s.textContent=p});
  window.scrollTo&&0;$('#res').scrollIntoView({behavior:'smooth'})}
function drill(btn){stopRec();const w=btn.dataset.t,box=btn.closest('.c').querySelector('.dr');box.textContent='🎙 Faqat shu so‘zni ayting…';
  listen(false,null,(t)=>{const T=DX.norm(t);const okk=T.includes(DX.norm(w)[0]);box.innerHTML=t?(okk?'<span class="w ok">✅ To‘g‘ri! Eshitildi: '+esc(t)+'</span>':'<span class="w no">❌ Eshitildi: “'+esc(t)+'”. Namunani tinglab yana urinib ko‘ring.</span>'):'<span class="mut">Eshitilmadi, qayta urinib ko‘ring.</span>';if(okk){const m=get('pr_miss',{});if(m[w]>1)m[w]--;put('pr_miss',m)}})}


const plain=h=>{const e=document.createElement('div');e.innerHTML=h;return e.textContent.replace(/\s+/g,' ').trim()};
function wItems(d){return d.tasks.filter(t=>t.ans&&t.ans.length).map(t=>({l:t.label,q:(t.q||t.task||t.label),a:plain(t.ans.join(' '))}))}
function wDay(n){const d=DAYS[n-1],it=wItems(d),h=hist();view('<button id="b" class="g">←</button><h2>Writing · Day '+n+'</h2><p class="mut">'+esc(d.title)+'</p>'+it.map((x,i)=>{const r=h['w'+n+'-'+i];return '<button class="pc" data-i="'+i+'"><span class="n" style="'+(r&&r.best>=80?'background:#16a34a':'')+'">'+(r?r.best+'%':i+1)+'</span><span>'+esc(x.q.length>95?x.q.slice(0,95)+'…':x.q)+'<br><small>'+esc(x.l)+(r?' · '+r.n+' urinish':'')+'</small></span></button>'}).join(''));
  $('#b').onclick=home;root.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>practice('w'+n+'-'+b.dataset.i,it[+b.dataset.i].l+' · '+it[+b.dataset.i].q,it[+b.dataset.i].a,()=>wDay(n)))}
function offline(mic){const Rc=R();if(!Rc)return alert('Bu brauzer qo‘llamaydi. Android’da Chrome ishlating.');
  const r=new Rc();r.lang=lang();r.continuous=true;r.interimResults=true;r.maxAlternatives=1;const segs=[],t0=Date.now();let stop=false,live='';rec=r;
  const lv=$('#live');lv.style.display='block';mic.textContent='⏹ To‘xtatish va tekshirish';mic.className='big rec';
  r.onresult=e=>{live='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];if(x.isFinal)segs.push({t:x[0].transcript.trim(),c:x[0].confidence||0});else live+=x[0].transcript}lv.textContent='🎙 '+(segs.map(s=>s.t).join(' ')+' '+live).trim()};
  r.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'){stop=true;alert('Mikrofonga ruxsat bering')}};
  r.onend=()=>{if(!stop&&Date.now()-t0<240000){try{r.start();return}catch(e){}}if(live&&!segs.length)segs.push({t:live.trim(),c:0});rec=null;lv.style.display='none';mic.textContent='🎙️ Qayta boshlash';mic.className='big';mic.onclick=()=>freeSpeak();report(segs.filter(s=>s.t),(Date.now()-t0)/60000)};
  mic.onclick=()=>{stop=true;try{r.stop()}catch(e){}};try{r.start()}catch(e){}}
function report(segs,min){const el=$('#res');if(!segs.length)return el.innerHTML='<div class="c">Ovoz eshitilmadi. Mikrofonga yaqinroq va aniqroq gapiring.</div>';
  const txt=segs.map(s=>s.t).join(' '),w=txt.toLowerCase().match(/[a-z']+/g)||[],fill=w.filter(x=>/^(um|uh|er|erm)$/.test(x)).length,wpm=Math.round(w.length/Math.max(min,.1)),uq=new Set(w).size;
  const cs=segs.filter(s=>s.c>0),avg=cs.length?Math.round(cs.reduce((a,s)=>a+s.c*s.t.split(' ').length,0)/cs.reduce((a,s)=>a+s.t.split(' ').length,0)*100):0,col=c=>c>=.85?'#14532d;color:#86efac':c>=.7?'#78350f;color:#fcd34d':'#7f1d1d;color:#fca5a5';
  window.pfLog&&window.pfLog('pron');window.__seg=segs;
  el.innerHTML='<h3>📊 Aniqlik: '+avg+'%</h3><div class="bar"><i style="width:'+avg+'%;background:'+(avg>=85?'#16a34a':avg>=70?'#f59e0b':'#dc2626')+'"></i></div><p class="mut">Bu ball tizim sizni qanchalik aniq tushunganini ko‘rsatadi: aniq talaffuz yuqori ball beradi.</p>'
   +'<div class="c" style="line-height:2.1">'+segs.map(s=>'<span class="w" style="background:'+col(s.c||0)+'">'+esc(s.t)+(s.c?' <small style="display:inline;color:inherit">'+Math.round(s.c*100)+'%</small>':'')+'</span>').join(' ')+'</div>'
   +'<div class="row"><div class="c">So‘zlar: <b>'+w.length+'</b></div><div class="c">Tezlik: <b>'+wpm+'</b>/daq</div><div class="c">Turli so‘z: <b>'+uq+'</b></div><div class="c">Filler: <b>'+fill+'</b></div></div>'
   +(segs.some(s=>s.c&&s.c<.85)?'<h3>🎯 Qayta aytib ko‘ring</h3>'+segs.map((s,i)=>s.c&&s.c<.85?'<div class="c"><b>'+esc(s.t)+'</b><div class="row"><button class="g" data-ps="'+i+'">🔊 Namuna</button><button class="g" data-pr="'+i+'">🎯 Aytib ko‘r</button></div><div class="dr"></div></div>':'').join(''):'<div class="c">🎉 Hamma jumlalar aniq chiqdi!</div>')
   +'<small>Ravon nutq ≈ 110–150 so‘z/daq. Grammatika va chuqur talaffuz tahlili uchun egasi Boshqaruv markazida AI kalitini kiritsin.</small>';
  root.querySelectorAll('[data-ps]').forEach(b=>b.onclick=()=>say(segs[+b.dataset.ps].t,.8));
  root.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>{const x=segs[+b.dataset.pr],box=b.closest('.c').querySelector('.dr');box.textContent='🎙 Ayting…';listen(false,null,t=>{if(!t)return box.textContent='Eshitilmadi';const ops=DX.align(DX.norm(x.t),DX.norm(t)),ok=ops.filter(o=>o.k==='ok').length;box.innerHTML=ops.filter(o=>o.k!=='extra').map(o=>'<span class="w '+(o.k==='ok'?'ok':'no')+'">'+esc(o.e)+'</span>').join(' ')+' <small>'+Math.round(ok/DX.norm(x.t).length*100)+'%</small>'})})}
function bookTest(n){const d=SPK_BOOK[n-1],h=hist();
  view('<button id="b" class="g">←</button><h2>Test '+n+'</h2><p class="mut">'+esc(d.t)+'</p>'+d.q.map((q,i)=>{const r=h['b'+n+'-'+i];return '<button class="pc" data-i="'+i+'"><span class="n" style="'+(r&&r.best>=80?'background:#16a34a':'')+'">'+(r?r.best+'%':q.p)+'</span><span>'+esc(q.q.length>95?q.q.slice(0,95)+'…':q.q)+'<br><small>Part '+q.p+(r?' · '+r.n+' urinish':'')+'</small></span></button>'}).join('')+(window.spkExtra?spkExtra(n):''));
  $('#b').onclick=home;root.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>practice('b'+n+'-'+b.dataset.i,d.q[+b.dataset.i].q,d.q[+b.dataset.i].a,()=>bookTest(n)))}
const MODEL=()=>localStorage.st_gmodel||'gemini-3.8-flash';
function freeSpeak(){stopRec();const key=localStorage.st_gkey,ai=!!key&&!!window.MediaRecorder;
  view('<button id="b" class="g">←</button><h2>🎤 Erkin gapirish</h2><p class="mut">'+(ai?'Audio yozib olinadi va AI (Gemini) talaffuz, ravonlik va grammatikani tahlil qiladi. Internet kerak.':'Gapingiz jumlama-jumla tekshiriladi: qaysi jumla aniq, qaysi biri noaniq chiqqanini ko‘rasiz va noaniqlarini qayta aytib mashq qilasiz.')+'</p>'
   +'<input id="tp" placeholder="Mavzu (ixtiyoriy), masalan: My hometown" style="width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:0;font:16px system-ui;margin:8px 0"><button id="mic" class="big">🎙️ Gapirishni boshlash</button><div class="c" id="live" style="display:none"></div><div id="res"></div>');
  $('#b').onclick=()=>{stopRec();home()};const mic=$('#mic');let on=false,mr=null,ch=[],t0=0,tm;
  const stop=()=>{if(mr&&mr.state!=='inactive')mr.stop();else stopRec()};
  mic.onclick=async()=>{if(on)return stop();$('#res').innerHTML='';
    if(ai){try{const st=await navigator.mediaDevices.getUserMedia({audio:true});ch=[];mr=new MediaRecorder(st);mr.ondataavailable=e=>e.data.size&&ch.push(e.data);
      mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());clearTimeout(tm);on=false;mic.textContent='🎙️ Qayta yozish';mic.className='big';$('#live').style.display='none';analyse(new Blob(ch,{type:mr.mimeType||'audio/webm'}),$('#tp').value.trim())};
      mr.start();t0=Date.now();on=true;mic.textContent='⏹ To‘xtatish va tekshirish';mic.className='big rec';const lv=$('#live');lv.style.display='block';lv.textContent='🔴 Yozilmoqda… (eng ko‘pi 3 daqiqa)';tm=setTimeout(stop,180000)}catch(e){alert('Mikrofonga ruxsat bering')}return}
    offline(mic)}}
function simple(t,min){const el=$('#res');if(!t)return el.innerHTML='<div class="c">Ovoz eshitilmadi. Mikrofonga yaqinroq gapiring.</div>';
  const w=t.toLowerCase().match(/[a-z']+/g)||[],fill=w.filter(x=>/^(um|uh|er|erm|like)$/.test(x)).length,wpm=Math.round(w.length/Math.max(min,.1)),uq=new Set(w).size;
  el.innerHTML='<h3>📝 Siz aytgan matn</h3><div class="c">'+esc(t)+'</div><div class="row"><div class="c">So‘zlar: <b>'+w.length+'</b></div><div class="c">Tezlik: <b>'+wpm+'</b> so‘z/daq</div><div class="c">Turli so‘zlar: <b>'+uq+'</b></div><div class="c">Filler: <b>'+fill+'</b></div></div><small>Ravon nutq taxminan 110–150 so‘z/daqiqa. Eshitilmagan yoki boshqa so‘zga o‘xshab chiqqan joylar talaffuzi noaniq bo‘lishi mumkin.</small>'}
async function analyse(blob,topic){const el=$('#res');el.innerHTML='<div class="c">⏳ AI tinglayapti…</div>';
  try{const b64=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(blob)});
   const acc=lang()==='en-US'?'American':'British',prompt='You are a strict but kind English speaking examiner and pronunciation coach. The learner (native Uzbek speaker) recorded the audio'+(topic?' on the topic: '+topic:'')+'. Target accent: '+acc+'. Reply in UZBEK (Latin script), English words stay in English. Sections: 1) "Matn" – transcript of what was said. 2) "Talaffuz" – list only the words truly mispronounced: word, how it was said, correct pronunciation with IPA, short tip. 3) "Ravonlik" – pace, pauses, fillers. 4) "Grammatika" – each mistake with correction. 5) "Daraja" – estimated CEFR level and one-sentence reason. 6) "Yaxshilangan variant" – the same answer rewritten better. Be concise; do not invent mistakes.';
   const res=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+MODEL()+':generateContent',{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':localStorage.st_gkey},body:JSON.stringify({contents:[{parts:[{inline_data:{mime_type:(blob.type||'audio/webm').split(';')[0],data:b64}},{text:prompt}]}]})});
   const j=await res.json();if(!res.ok)throw new Error(res.status===429?'Bepul limit tugadi, keyinroq urinib ko‘ring':(j.error&&j.error.message)||'Xato '+res.status);
   const out=((j.candidates||[{}])[0].content||{parts:[]}).parts.map(p=>p.text||'').join('');if(!out)throw new Error('AI javob bermadi');
   window.pfLog&&window.pfLog('pron');el.innerHTML='<h3>📊 AI tahlili</h3><div class="c"><pre>'+esc(out)+'</pre></div>'}
  catch(e){el.innerHTML='<div class="c">❌ '+esc(e.message||e)+'<br><small>Internet va Gemini kalitini tekshiring.</small></div>'}}
window.openFree=freeSpeak;
window.openPron=()=>{if(!window.SPK||!window.DX)return alert('Ma’lumot yuklanmadi');home()};
})();
