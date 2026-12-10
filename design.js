/* Yangi dizayn qatlami + British videolar */
(()=>{
const S=a=>a.split(',').map(s=>'html #'+s),all=['pn','lb','dx','eb','pf','mx','mv','st'];
const q=sel=>all.map(i=>'html #'+i+' '+sel).join(',');
const c=document.createElement('style');c.textContent=`
${all.map(i=>'html #'+i).join(',')}{background:radial-gradient(700px 340px at 50% -80px,#5b3fe0 0,transparent 70%),#120f2b}
${q('h2')}{font:800 28px/1.2 system-ui;letter-spacing:-.02em;margin:18px 0 6px}
${q('h3')}{font:700 18px system-ui;margin:24px 0 10px}
${q('button')}{border-radius:14px;min-height:44px;transition:transform .12s}
${q('button:active')}{transform:scale(.96)}
${q('button:focus-visible')}{outline:3px solid #ffd666}
${q('.c')},${q('.pc')},${q('.cd')},${q('.bk')},${q('.it')},${q('.tc')}{border:1px solid #ffffff1f;border-radius:20px;background:#ffffff0f;box-shadow:inset 0 1px #ffffff14}
${q('.pc')}{display:flex;gap:14px;align-items:center;padding:14px;text-align:left;width:100%}
${q('.pc .n')}{flex:none;width:48px;height:48px;border-radius:16px;display:grid;place-items:center;background:linear-gradient(145deg,#8b6cff,#4f35d9);font-weight:800}
${q('.tg')}{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
${q('.tg button')}{margin:0;aspect-ratio:1;font-weight:800}
${q('input')},${q('textarea')},${q('select')}{border-radius:14px}
html #pf .hero{border-radius:28px;padding:26px 18px;text-align:center;background:linear-gradient(160deg,#6d4aff,#b04ad8 60%,#f26a8d);box-shadow:0 18px 40px -18px #8b5cf6}
html #pf .av{border:4px solid #fff;box-shadow:0 0 0 6px #ffffff33}
html #pf .nm{font-size:24px;font-weight:800}
html #pf .kp,html #pf .mc,html #pf .wk,html #pf .md{border-radius:20px;border:1px solid #ffffff1f;background:#ffffff12}
html #pf .bar{height:10px;border-radius:99px;overflow:hidden}
#bv{display:grid;gap:12px}#bv a{display:block;border-radius:20px;overflow:hidden;background:#ffffff12;color:#fff;text-decoration:none}#bv img,#bv iframe{display:block;width:100%;aspect-ratio:16/9;border:0;object-fit:cover}#bv b{display:block;padding:10px 14px}`;
document.head.append(c);
const V=[['aZJ51TVW7SA','Space'],['-p1gn1lMVqw','Sport'],['VxQNOXpoLC8','Conflict'],['CYcYeTaBRvE','The Future'],['72Jatay2T6g','Language 3'],['gP2HftJJwSE','Language 2'],['WMokf0EgTcA','Wellbeing'],['bKfFvme1b8I','Food'],['Xz0zvScgW48','Women'],['0EPYNMJv-oQ','Artificial intelligence']];
function add(){const w=document.querySelector('#mv>div');if(!w||!w.querySelector('#x')||w.querySelector('#bv'))return;
w.insertAdjacentHTML('beforeend','<h3>🇬🇧 BBC Learning English · 30 daqiqalik darslar</h3><div id="bv">'+V.map(v=>'<a href="https://youtu.be/'+v[0]+'" data-v="'+v[0]+'"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/'+v[0]+'/hqdefault.jpg"><b>▶ '+v[1]+'</b></a>').join('')+'</div>')}
document.addEventListener('click',e=>{const a=e.target.closest('#bv a');if(!a||!navigator.onLine)return;e.preventDefault();a.querySelector('img')?.replaceWith(Object.assign(document.createElement('iframe'),{src:'https://www.youtube.com/embed/'+a.dataset.v+'?autoplay=1&cc_load_policy=1',allow:'autoplay; fullscreen; encrypted-media',allowFullscreen:true}))});
new MutationObserver(add).observe(document.body,{childList:true,subtree:true});
})();
