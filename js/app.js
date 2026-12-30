(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var phone=$('#phone');

/* ---------- storage (per viewer, optional) ---------- */
var KEY='orangechat.v1';
function load(){return window.OrangeStorage.read(KEY,null)}
function save(){return window.OrangeStorage.write(KEY,{p:P,r:R,coins:coins,owned:owned,claimed:claimed})}

/* ---------- icons ---------- */
var {ic,SPARK,HEART,STAR,WING,logo,robot,wrap,PACKS,ST}=window.OrangeVisuals;
function fillIcons(root){$$('[data-ic]',root).forEach(function(e){e.innerHTML=ic(e.getAttribute('data-ic'),+e.getAttribute('data-s')||22);e.removeAttribute('data-ic')});$$('[data-logo]',root).forEach(function(e){e.innerHTML=logo(+e.getAttribute('data-logo'));e.removeAttribute('data-logo')});$$('[data-robot]',root).forEach(function(e){e.innerHTML=robot(+e.getAttribute('data-robot'));e.removeAttribute('data-robot')})}

/* ---------- art ---------- */
/* ---------- catalog ---------- */
var {THEMES,BANNERS,PRESETS,FRAMES,DECOS,FONTS,STATUS}=window.OrangeCatalog;
var presetF='todos';
function find(arr,id){for(var i=0;i<arr.length;i++)if(arr[i].id===id)return arr[i];return arr[0]}

/* ---------- state ---------- */
var saved=load()||{};
var P=Object.assign({name:'Naranjita',handle:'naranjita',status:'online',activity:'',bio:'✧ Mi mundo, mi estilo ♡',bioFont:'Pacifico',theme:'naranja',banner:'luna',frame:'estrellas',decos:{sparkles:true,butterflies:true,hearts:false,flowers:false},showSong:true,song:'Tu canción favorita',artist:'Tu artista',games:'Minecraft, Roblox, osu!',bannerImg:null,avatarImg:null},saved.p||{});
P.decos=Object.assign({sparkles:true,butterflies:true,hearts:false,flowers:false},P.decos||{});
var coins=saved.coins!=null?saved.coins:150;
var owned=saved.owned||{};
var claimed=saved.claimed||{};
var R=Object.assign({days:27,best:41,week:[true,true,true,true,true,true,false]},saved.r||{});
if(P.theme==='menta')P.theme='azul';
if(find(THEMES,P.theme).id!==P.theme)P.theme='naranja';
if(P.pron==null)P.pron='She / Her';
if(P.tags==null)P.tags='Música, Gatos, Naranjas';
if(!P.blocked)P.blocked=['usuario_spam','troll_77'];
if(!P.callPerm)P.callPerm='amigos';
phone.setAttribute('data-app-theme',P.theme);
function isOwned(kind,it){return !it.price||owned[kind+':'+it.id]}

/* ---------- data ---------- */
var COL=[['#FFD9B0','#7C2D12'],['#FFE7A8','#5B3A00'],['#FFC9A3','#7C2D12'],['#FBCFE8','#831843'],['#BFE9D6','#064E3B'],['#C7D8F5','#1E3A8A']];
function now(){return new Date().toLocaleTimeString('es',{hour:'numeric',minute:'2-digit'})}
var CHATS=[];
var STORIES=[];
var GROUPS=[];
var MOM=[];
var FRIENDS_S=[];

/* ---------- helpers ---------- */
function ini(n){var t=String(n).replace(/[^\p{L}\p{N} ]/gu,'').trim().split(/\s+/).slice(0,2).map(function(w){return w[0]||''}).join('').toUpperCase();return t||'?'}
function stDot(s,sz){var c=STATUS[s]||STATUS.online;var inner='';if(s==='busy')inner='<span style="width:8px;height:2.5px;background:#fff;border-radius:2px"></span>';if(s==='away')inner='<svg width="9" height="9" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" fill="#fff"/></svg>';if(s==='invisible')inner='<span style="width:7px;height:7px;border-radius:50%;border:2px solid #fff"></span>';return '<span class="sd" style="background:'+c.c+';width:'+(sz||16)+'px;height:'+(sz||16)+'px" title="'+c.n+'">'+inner+'</span>'}
function av(c,size,st){var co=COL[c.c%COL.length];var fs=Math.round(size*.34);return '<span class="avw"><span class="av" style="width:'+size+'px;height:'+size+'px;background:'+co[0]+';color:'+co[1]+';font-size:'+fs+'px">'+esc(ini(c.name||c.n))+'</span>'+(st?stDot(st,Math.max(12,size*.3)):'')+'</span>'}
var tt;function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},2400)}
function copy(txt,msg){var done=function(){toast(msg||'Copiado')};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done).catch(function(){toast('Cópialo a mano: '+txt)})}else toast('Cópialo a mano: '+txt)}
function readImg(file,maxW,cb){if(!file)return;var fr=new FileReader();fr.onload=function(){if(file.type==='image/gif'&&file.size<1500000){cb(fr.result);return}var im=new Image();im.onload=function(){var s=Math.min(1,maxW/im.width);var c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);try{cb(c.toDataURL('image/jpeg',.82))}catch(e){toast('No pude leer esa imagen')}};im.onerror=function(){toast('No pude leer esa imagen')};im.src=fr.result};fr.readAsDataURL(file)}
function money(){return '<span class="coins">'+ic('star',14,1.5)+coins+' naranjas</span>'}

/* ---------- navigation ---------- */
var TABS=[['chats','Chats','chat'],['grupos','Grupos','users'],['momentos','Momentos','camera'],['rachas','Rachas','flame'],['perfil','Perfil','user']];
var cur='chats',prevTab='chats',curChat=null,curGroup=null;
function buildTabs(){$('#tabbar').innerHTML=TABS.map(function(t){return '<button class="tab" data-tab="'+t[0]+'">'+ic(t[2],24)+'<span>'+t[1]+'</span></button>'}).join('')}
function go(v){
  if(v!=='chats'){sel=[];showArch=false}
  cur=v;
  $$('.view').forEach(function(e){e.hidden=e.id!=='v-'+v});
  var main=TABS.some(function(t){return t[0]===v});
  $('#tabbar').hidden=!main;
  if(main)prevTab=v;
  $$('.tab').forEach(function(b){if(b.getAttribute('data-tab')===v)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  var el=$('#v-'+v);if(el&&!el.classList.contains('col'))el.scrollTop=0;
  if(v==='chats')renderChats();
  if(v==='grupos')renderGroups();
  if(v==='momentos')renderMoments();
  if(v==='rachas')renderRachas();
  if(v==='perfil')renderProfile();
  if(v==='editor')renderEditor();
  if(v==='ajustes')renderSettings();
  if(v==='contacto')renderContact();
  if(v==='conv')updateBlocked();
  songTick();
}

/* ---------- chats ---------- */
var filter='todos',query='';
function renderStories(){
  $('#stories').innerHTML='<button class="story" data-act="new-moment"><span class="ring add">'+'<span class="av" style="width:56px;height:56px;background:var(--surface2);color:var(--strong)">'+ic('plus',24,2.4)+'</span></span>Tu historia</button>'+
  STORIES.map(function(s,i){return '<button class="story" data-act="story" data-i="'+i+'"><span class="ring'+(s.seen?' seen':'')+'">'+av({name:s.n,c:s.c},56)+'</span>'+esc(s.n)+'</button>'}).join('');
}
function renderChatsOld(){
  renderStories();
  var f=[['todos','Todos'],['amigo','Amigos'],['grupo','Grupos'],['canal','Canales']];
  $('#chips').innerHTML=f.map(function(x){return '<button class="chip" data-act="filter" data-f="'+x[0]+'" aria-pressed="'+(filter===x[0])+'">'+x[1]+'</button>'}).join('');
  var list=CHATS.filter(function(c){return (filter==='todos'||c.kind===filter)&&(!query||c.name.toLowerCase().indexOf(query)>-1)});
  $('#chatlist').innerHTML=list.length?list.map(function(c){return '<button class="chat" data-act="open-chat" data-id="'+c.id+'">'+av(c,52,c.kind==='amigo'&&!c.nost?c.st:null)+'<span class="t"><span class="n"><span>'+esc(c.name)+'</span><time>'+esc(c.time)+'</time></span><span class="l"><span>'+esc(c.last)+'</span>'+(c.unread?'<span class="badge">'+c.unread+'</span>':'')+'</span></span></button>'}).join(''):'<div class="empty">No hay chats que coincidan.</div>';
}
var BGS={liso:'',estrellas:'S',mariposas:'B',corazones:'H'};
var bgOrder=['liso','estrellas','mariposas','corazones'];
function bgImg(kind,col){
  if(!kind||kind==='liso')return 'none';
  var g=kind==='estrellas'?'<path transform="translate(14 16) scale(1)" d="'+SPARK+'"/><path transform="translate(80 60) scale(.7)" d="'+SPARK+'"/><path transform="translate(40 90) scale(.5)" d="'+SPARK+'"/>':
        kind==='corazones'?'<path transform="translate(14 14)" d="'+HEART+'"/><path transform="translate(78 56) scale(.8)" d="'+HEART+'"/><path transform="translate(36 88) scale(.6)" d="'+HEART+'"/>':
        '<g transform="translate(10 12)"><path d="'+WING+'"/><g transform="translate(24 0) scale(-1 1)"><path d="'+WING+'"/></g></g><g transform="translate(70 62) scale(.8)"><path d="'+WING+'"/><g transform="translate(24 0) scale(-1 1)"><path d="'+WING+'"/></g></g>';
  var svg='<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120" fill="'+col+'" fill-opacity=".22">'+g+'</svg>';
  return 'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
}
function msgHTML(m,mineLabel){
  var me=m.f==='me';
  var tm='<span class="tm">'+(m.star?'★ ':'')+esc(m.t)+(me?ic('check',12,2.6):'')+'</span>';
  if(m.ty==='st')return '<div class="m '+(me?'me':'them')+' st">'+(m.u?'<img src="'+m.u+'" alt="Sticker">':ST[m.s%ST.length].s)+tm+'</div>';
  if(m.ty==='img')return '<div class="m media '+(me?'me':'them')+'"><button type="button" data-act="viewer" style="border:0;padding:0;background:none;display:block;width:100%" aria-label="Ver foto"><img src="'+m.u+'" alt="'+esc(m.nm||'Foto')+'"></button>'+tm+'</div>';
  if(m.ty==='video')return '<div class="m media '+(me?'me':'them')+'"><button type="button" class="vthumb" data-act="viewer" aria-label="Ver video"><video src="'+m.u+'" preload="metadata" muted playsinline></video><span class="vplay">'+ic('play',24)+'</span></button>'+tm+'</div>';
  if(m.ty==='audio')return '<div class="m au '+(me?'me':'them')+'"><b style="font-size:13px;word-break:break-all">'+esc(m.nm||'Audio')+'</b><audio src="'+m.u+'" controls preload="metadata"></audio>'+tm+'</div>';
  if(m.ty==='file')return '<div class="m fl '+(me?'me':'them')+'" data-act="viewer"><span class="fi">'+ic('file',22)+'</span><span style="flex:1;min-width:0"><b>'+esc(m.nm)+'</b><small>'+esc(fileExt(m.nm))+' · '+fmtSize(m.sz)+'</small></span>'+tm+'</div>';
  if(m.ty==='voice'){var h=[8,14,22,12,26,18,10,24,16,28,12,20,8,18,10];return '<div class="m voice '+(me?'me':'them')+'"><button class="pl" data-act="play" data-u="'+(m.u||'')+'" aria-label="Reproducir nota de voz">'+ic('play',16)+'</button><span class="vb">'+h.map(function(x){return '<i style="height:'+x+'px"></i>'}).join('')+'</span><span style="font-size:12px;font-weight:700">'+fmtDur(m.d)+'</span>'+tm+'</div>'}
  if(m.ty==='song')return '<div class="m '+(me?'me':'them')+'" style="flex-direction:row;align-items:center;gap:10px;min-width:220px"><span class="av" style="width:44px;height:44px;border-radius:12px;background:#2B1A0F;color:#F97316">'+ic('note',22)+'</span><span style="flex:1;min-width:0"><b style="display:block;font-size:14px">'+esc(m.x)+'</b><small style="font-size:12px;opacity:.8">'+esc(m.y)+'</small><small style="display:block;font-size:11px;opacity:.8;margin-top:2px">Reproduciendo en Spotify</small></span></div>';
  return '<div class="m '+(me?'me':'them')+'"><span>'+esc(m.x)+'</span>'+tm+'</div>';
}
function openChat(id){
  curChat=CHATS.filter(function(c){return c.id===id})[0];if(!curChat)return;
  curChat.unread=0;curChat.bg=curChat.bg||'liso';
  $('#c-av').innerHTML=av(curChat,42,curChat.kind==='amigo'&&!curChat.nost?curChat.st:null);
  $('#c-name').textContent=curChat.name;
  $('#c-sub').textContent=curChat.kind==='amigo'?(curChat.nost?'Usuario de Orange Chat':STATUS[curChat.st].n):(curChat.kind==='grupo'?'Grupo':'Canal');
  $('#tray').hidden=true;$('#amenu').hidden=true;
  go('conv');renderMsgs();
  setTimeout(function(){$('#cin').focus({preventScroll:true})},50);
}
var MIDN=0;
function fileExt(n){var m=/\.([a-z0-9]+)$/i.exec(n||'');return m?m[1].toUpperCase():'Archivo'}
function msgLabel(m){return m.ty==='st'?'Sticker':m.ty==='img'?'Foto':m.ty==='video'?'Video':m.ty==='audio'?'Audio: '+(m.nm||''):m.ty==='voice'?'Nota de voz':m.ty==='file'?(m.nm||'Archivo'):(m.x||'')}
function msgNode(m){
  var sig=[m.rx||'',m.star?1:0,m.q?m.q.t:'',m.fw?1:0].join('|');
  if(m._el&&m._sig===sig)return m._el;
  var h=msgHTML(m);
  if(m.fw)h=h.replace(/^(<div[^>]*>)/,'$1<span class="fwl">Reenviado</span>');
  if(m.q)h=h.replace(/^(<div[^>]*>)/,'$1<div class="qt"><b>'+esc(m.q.w)+'</b>'+esc(m.q.t)+'</div>');
  if(m.rx){h=h.replace('<div class="m ','<div class="m hasrx ').replace(/<\/div>$/,'<span class="rx">'+m.rx+'</span></div>')}
  var d=document.createElement('div');d.innerHTML=h;var n=d.firstChild;m._el=n;m._sig=sig;return n;
}
function renderMsgs(typing){
  var box=$('#msgs');
  var wp=curChat.bgImg||P.bgAll;
  if(wp){box.style.backgroundImage='url("'+wp+'")';box.style.backgroundSize='cover';box.style.backgroundPosition='center'}
  else{box.style.backgroundImage=bgImg(curChat.bg,getComputedStyle(phone).getPropertyValue('--accent').trim()||'#F97316');box.style.backgroundSize='';box.style.backgroundPosition=''}
  var day=box.querySelector('.day');if(!day){box.innerHTML='';day=document.createElement('span');day.className='day';day.textContent='Hoy';box.appendChild(day)}
  var cur=day.nextSibling;
  curChat.msgs.forEach(function(m,i){
    if(!m.id)m.id='m'+(++MIDN)+Date.now().toString(36);
    var n=msgNode(m);n.setAttribute('data-mi',i);
    if(n===cur)cur=cur.nextSibling;else box.insertBefore(n,cur);
  });
  while(cur){var nx=cur.nextSibling;box.removeChild(cur);cur=nx}
  if(typing){var t=document.createElement('div');t.className='typing';t.setAttribute('aria-label','Escribiendo');t.innerHTML='<i></i><i></i><i></i>';box.appendChild(t)}
  var pm=null;curChat.msgs.forEach(function(m){if(m.pin)pm=m});
  var pb=$('#pinbar');if(pm){pb.hidden=false;pb.innerHTML=ic('pin',16)+'<span>'+esc(msgLabel(pm))+'</span>'}else pb.hidden=true;
  box.scrollTop=box.scrollHeight;
}
var REPL=['Jajaja ♡','Qué lindo ♡','Mira mi perfil jaja','Ahora te llamo','Te mando la playlist','Estoy de camino','Eso me encantó','Dime más'];
function fmtSize(b){b=b||0;return b>1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB'}
function fmtDur(d){d=Math.round(+d||0);return Math.floor(d/60)+':'+('0'+d%60).slice(-2)}
function toData(f,cb){var fr=new FileReader();fr.onload=function(){cb(fr.result)};fr.onerror=function(){toast('No pude leer el archivo')};fr.readAsDataURL(f)}
function attachFile(f){
  if(!f||!curChat)return;
  var t=f.type||'',ty=t.indexOf('image/')===0?'img':t.indexOf('video/')===0?'video':t.indexOf('audio/')===0?'audio':'file';
  var lim=ty==='img'?30:25;
  if(f.size>lim*1048576){toast('Máximo '+lim+' MB para este tipo de archivo en el prototipo');return}
  var chat=curChat;
  var go2=function(u){var keep=curChat;curChat=chat;send({ty:ty,u:u,nm:f.name,sz:f.size,mime:t});curChat=keep||chat};
  if(ty==='img')readImg(f,1280,go2);else toData(f,go2);
}
var rec=null,vAud=null;
function startRec(){
  $('#amenu').hidden=true;
  if(!navigator.mediaDevices||!window.MediaRecorder){toast('Tu navegador no permite grabar audio');return}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
    var mr=new MediaRecorder(stream),chunks=[];
    rec={mr:mr,stream:stream,t0:Date.now(),send:false,timer:null};
    mr.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};
    mr.onstop=function(){stream.getTracks().forEach(function(t){t.stop()});clearInterval(rec.timer);var r=rec;rec=null;$('#recbar').hidden=true;$('#cform').hidden=false;
      if(r.send&&chunks.length&&curChat){var b=new Blob(chunks,{type:mr.mimeType||'audio/webm'});var dur=(Date.now()-r.t0)/1000;toData(b,function(u){send({ty:'voice',u:u,d:dur})})}};
    mr.start();$('#cform').hidden=true;$('#recbar').hidden=false;$('#rt').textContent='0:00';
    rec.timer=setInterval(function(){$('#rt').textContent=fmtDur((Date.now()-rec.t0)/1000)},250);
  }).catch(function(){toast('Permite el micrófono para grabar notas de voz')});
}
function stopRec(sendIt){if(!rec)return;rec.send=sendIt;try{rec.mr.stop()}catch(e){}}
var sk=null;
function skSource(){ // quita fondo liso: flood desde las esquinas
  var im=sk.img,S=256,sc=Math.min(S/im.width,S/im.height),w=Math.max(1,Math.round(im.width*sc)),h=Math.max(1,Math.round(im.height*sc));
  var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');x.drawImage(im,0,0,w,h);
  if(!sk.rm)return c;
  var d=x.getImageData(0,0,w,h),a=d.data,seen=new Uint8Array(w*h),q=[];
  var cs=[[0,0],[w-1,0],[0,h-1],[w-1,h-1]],r0=0,g0=0,b0=0;cs.forEach(function(p){var k=(p[1]*w+p[0])*4;r0+=a[k];g0+=a[k+1];b0+=a[k+2]});r0/=4;g0/=4;b0/=4;
  var tol=48;function near(k){return Math.abs(a[k]-r0)+Math.abs(a[k+1]-g0)+Math.abs(a[k+2]-b0)<tol*3/1.5}
  cs.forEach(function(p){q.push(p[1]*w+p[0])});
  while(q.length){var n=q.pop();if(seen[n])continue;var k=n*4;if(!near(k))continue;seen[n]=1;a[k+3]=0;var px=n%w,py=(n-px)/w;if(px>0)q.push(n-1);if(px<w-1)q.push(n+1);if(py>0)q.push(n-w);if(py<h-1)q.push(n+w)}
  x.putImageData(d,0,0);return c;
}
function skDraw(){
  var cv=$('#sk-cv');if(!cv||!sk)return;var W=320,x=cv.getContext('2d');x.clearRect(0,0,W,W);
  var src=skSource(),box=sk.text?232:262,top=sk.text?14:29;
  var con=document.createElement('canvas');con.width=W;con.height=W;var c=con.getContext('2d');
  if(sk.shape==='orig'){var sc=Math.min(box/src.width,box/src.height),w=src.width*sc,h=src.height*sc;c.drawImage(src,(W-w)/2,top+(box-h)/2,w,h)}
  else{c.save();c.beginPath();if(sk.shape==='circle')c.arc(W/2,top+box/2,box/2,0,7);else if(c.roundRect)c.roundRect((W-box)/2,top,box,box,46);else c.rect((W-box)/2,top,box,box);c.clip();
    var sc2=Math.max(box/src.width,box/src.height),w2=src.width*sc2,h2=src.height*sc2;c.drawImage(src,(W-w2)/2,top+(box-h2)/2,w2,h2);c.restore()}
  if(sk.text){c.font="700 36px Fredoka,Nunito,sans-serif";c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=9;c.strokeStyle='#fff';c.strokeText(sk.text,W/2,292,300);c.fillStyle='#3A200F';c.fillText(sk.text,W/2,292,300)}
  if(sk.border){var sil=document.createElement('canvas');sil.width=W;sil.height=W;var s2=sil.getContext('2d');
    for(var i=0;i<24;i++){var an=i*Math.PI/12;s2.drawImage(con,Math.cos(an)*7,Math.sin(an)*7)}
    s2.globalCompositeOperation='source-in';s2.fillStyle='#fff';s2.fillRect(0,0,W,W);x.shadowColor='rgba(0,0,0,.18)';x.shadowBlur=6;x.drawImage(sil,0,0);x.shadowBlur=0}
  x.drawImage(con,0,0);
}
function skSheet(){
  sheet('<h3><span>Crear sticker</span><button class="ib" data-act="close" aria-label="Cerrar">'+ic('x')+'</button></h3><canvas id="sk-cv" class="skcv" width="320" height="320"></canvas>'+
  '<div class="chips" style="margin:0 0 10px;flex-wrap:wrap;overflow:visible">'+[['orig','Original'],['circle','Círculo'],['square','Cuadrado']].map(function(x){return '<button class="chip" data-act="sk-shape" data-id="'+x[0]+'" aria-pressed="'+(sk.shape===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'+
  '<button class="tg" data-act="sk-border" aria-pressed="'+sk.border+'" style="margin-bottom:8px"><span>Borde blanco de sticker</span><i class="sw2"></i></button>'+
  '<button class="tg" data-act="sk-rm" aria-pressed="'+sk.rm+'" style="margin-bottom:8px"><span>Quitar fondo liso<small class="muted" style="display:block;font-size:12px;font-weight:600">Funciona mejor con fondos de un solo color</small></span><i class="sw2"></i></button>'+
  '<div class="field"><label for="sk-tx">Texto (opcional)</label><input id="sk-tx" maxlength="14" placeholder="Ej: Hola!" value="'+esc(sk.text)+'"></div>'+
  '<div class="row" style="gap:8px;margin-top:14px"><button class="btn soft" data-act="sticker-new" style="flex:1">Otra foto</button><button class="btn" data-act="sk-save" style="flex:1">Guardar</button></div>');
  skDraw();
}
function blockKey(c){return String(c.name).replace(/^@/,'')}
function isBlocked(c){return !!c&&(P.blocked||[]).indexOf(blockKey(c))>-1}
function updateBlocked(){var b=isBlocked(curChat);$('#cform').hidden=b||!!rec;$('#blkbar').hidden=!b;if(b){$('#tray').hidden=true;$('#amenu').hidden=true}}
function otherProf(c){
  if(c.prof)return c.prof;var h=0,nm=blockKey(c);for(var i=0;i<nm.length;i++)h=(h*31+nm.charCodeAt(i))>>>0;
  var fb=BANNERS.filter(function(b){return !b.price&&b.id!=='imagen'}),ff=FRAMES.filter(function(f){return !f.price&&f.id!=='ninguno'});
  c.prof={other:true,name:nm,handle:nm.toLowerCase().replace(/\s+/g,''),status:c.st||'online',banner:fb[h%fb.length].id,frame:ff[(h>>3)%ff.length].id,decos:{sparkles:true,butterflies:h%3===0,hearts:false,flowers:false},bioFont:FONTS[h%FONTS.length].id,bio:'✧ Hola, estoy en Orange Chat ♡',showSong:false,showGames:false,showAct:false,pron:'',tags:'',games:'',activity:'',song:'',artist:'',avatarImg:null,bannerImg:null};
  return c.prof;
}
function renderContact(){
  var c=curChat;if(!c)return;var el=$('#v-contacto'),amigo=c.kind==='amigo';
  var media=c.msgs.filter(function(m){return m.ty==='img'||m.ty==='video'||m.ty==='file'||m.ty==='audio'});
  var imgs=media.filter(function(m){return m.ty==='img'});
  var head;
  if(amigo){var keep=P;P=otherProf(c);try{head=profileCard()}finally{P=keep}}
  else head='<div style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:26px 16px 6px">'+av(c,96)+'<h2 style="margin:6px 0 0;font-family:Fredoka,sans-serif">'+esc(c.name)+'</h2><span class="pill">'+(c.kind==='grupo'?'Grupo':'Canal')+'</span></div>';
  var row=function(act,ic_,t,sub,dng,extra){return '<button class="crow'+(dng?' dng':'')+'" data-act="'+act+'"'+(extra||'')+'><span class="ci">'+ic(ic_,20)+'</span><span style="flex:1;min-width:0">'+t+(sub?'<small>'+sub+'</small>':'')+'</span></button>'};
  var blk=isBlocked(c);
  el.innerHTML='<div class="top"><button class="ib" data-act="back" aria-label="Volver">'+ic('back',24)+'</button><h2 class="title">'+(amigo?'Info del contacto':'Info del chat')+'</h2></div>'+head+
  '<div class="cact"><button data-act="c-msg">'+ic('chat',22)+'Mensaje</button><button data-act="c-call">'+ic('phone',22)+'Llamar</button><button data-act="c-video">'+ic('video',22)+'Video</button></div>'+
  '<div style="margin:16px 16px 0" class="card"><div class="label" style="margin-bottom:4px">Fotos, videos y archivos · '+media.length+'</div>'+(imgs.length?'<div class="mthumbs">'+imgs.slice(-10).map(function(m){return '<img src="'+m.u+'" alt="Foto compartida">'}).join('')+'</div>':'<div class="muted" style="font-size:13px;padding:4px 0 6px">Todavía no hay archivos compartidos.</div>')+'</div>'+
  '<div style="margin:12px 16px 0" class="card" style="padding:4px 14px">'+
  '<button class="tg" data-act="c-mute" aria-pressed="'+!!c.muted+'" style="margin-bottom:4px"><span>Silenciar notificaciones</span><i class="sw2"></i></button>'+
  row('c-style','image','Estilo del chat','Fondo, imagen y colores')+
  row('c-clear','x','Vaciar chat','Borra los mensajes de este chat')+
  (amigo?row('c-block','shield',blk?'Desbloquear usuario':'Bloquear usuario',blk?'Podrá volver a escribirte':'Ya no podrá escribirte ni llamarte',true):'')+
  row('c-report','sparkle','Reportar','Avisa si hay algo que incumple las normas',true)+
  row('c-delete','x',amigo?'Eliminar chat':'Salir y eliminar','Se quitará de tu lista',true)+'</div>'+
  '<div style="height:24px"></div>';
}
var curReply=null;
function updateReplyBar(){var b=$('#replybar');if(!curReply){b.hidden=true;b.innerHTML='';return}b.hidden=false;b.innerHTML='<div class="qt"><b>'+esc(curReply.w)+'</b>'+esc(curReply.t)+'</div><button type="button" class="ib" data-act="rp-cancel" aria-label="Cancelar respuesta">'+ic('x',18)+'</button>';$('#cin').focus()}
function startReply(m){curReply={w:m.f==='me'?'Tú':curChat.name,t:msgLabel(m)};updateReplyBar()}
var menuIdx=-1,vwIdx=-1,fwdIdx=-1,ed=null,csHits=[],csPos=-1;
function chatMenu(){
  var c=curChat,am=c.kind==='amigo',bl=isBlocked(c);
  var it=function(a,t,x){return '<button type="button" data-act="'+a+'"'+(x||'')+'>'+t+'</button>'};
  $('#layers').innerHTML='<div class="layer" data-act="close" style="background:none"><div class="cdrop">'+it('cm-contact',am?'Ver contacto':'Ver información')+it('cm-search','Buscar')+it('c-report','Reportar')+(am?it('cm-block',bl?'Desbloquear':'Bloquear'):'')+it('cm-mute',c.muted?'Activar notificaciones':'Silenciar notificaciones')+it('cm-style','Estilo del chat')+'<button type="button" data-act="cm-more">Más'+'<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button><div id="cm-sub" hidden>'+it('c-clear','Vaciar chat',' class="sub"')+it('cm-arch','Archivar chat',' class="sub"')+it('c-delete','Eliminar chat',' class="sub" style="color:#E11D48"')+'</div></div></div>';
}
function csClose(){$('#csearch').hidden=true;$('#msgs').querySelectorAll('.hit').forEach(function(n){n.classList.remove('hit')});csHits=[];csPos=-1}
function csRun(q){q=q.trim().toLowerCase();$('#msgs').querySelectorAll('.hit').forEach(function(n){n.classList.remove('hit')});csHits=[];csPos=-1;
  if(q)curChat.msgs.forEach(function(m,i){var t=((m.x||'')+' '+(m.nm||'')).toLowerCase();if(t.indexOf(q)>-1)csHits.push(i)});
  $('#cs-n').textContent=q?(csHits.length?'1/'+csHits.length:'0'):'';if(csHits.length)csStep(1)}
function csStep(d){if(!csHits.length)return;csPos=(csPos+d+csHits.length)%csHits.length;$('#msgs').querySelectorAll('.hit').forEach(function(n){n.classList.remove('hit')});var n=$('#msgs').querySelector('[data-mi="'+csHits[csPos]+'"]');if(n){n.classList.add('hit');n.scrollIntoView({block:'center'})}$('#cs-n').textContent=(csPos+1)+'/'+csHits.length}
function styleSheet(){
  var c=curChat,wp=c.bgImg||P.bgAll;
  sheet('<h3><span>Estilo del chat</span><button class="ib" data-act="close" aria-label="Cerrar">'+ic('x')+'</button></h3><div class="label" style="margin-bottom:8px">Fondo</div>'+(wp?'<div class="wpv" style="background-image:url(\''+wp+'\')"></div>':'')+
  '<div class="chips" style="margin:0 0 10px;flex-wrap:wrap;overflow:visible">'+[['liso','Liso'],['estrellas','Estrellas'],['mariposas','Mariposas'],['corazones','Corazones']].map(function(x){return '<button class="chip" data-act="st-pat" data-id="'+x[0]+'" aria-pressed="'+(!wp&&c.bg===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'+
  '<div class="row" style="gap:8px;margin-bottom:10px"><button class="btn" data-act="st-img" style="flex:1">'+ic('image',18)+'Elegir imagen</button>'+(c.bgImg?'<button class="btn soft" data-act="st-rm" style="flex:1">Quitar imagen</button>':'')+'</div>'+
  '<button class="tg" data-act="st-all" aria-pressed="'+!!P.bgAllOn+'" style="margin-bottom:10px"><span>Usar esta imagen en todos los chats</span><i class="sw2"></i></button>'+
  '<button class="btn soft" data-act="st-bub" style="width:100%">Color de las burbujas</button>');
}
function showInChat(i){if(i<0)return;var n=$('#msgs').querySelector('[data-mi="'+i+'"]');if(!n)return;go('conv');n.scrollIntoView({block:'center'});n.classList.remove('flash');void n.offsetWidth;n.classList.add('flash')}
function askDel(i,fromViewer){sheet('<h3><span>¿Eliminar mensaje?</span><button class="ib" data-act="close" aria-label="Cerrar">'+ic('x')+'</button></h3><p class="muted" style="line-height:1.45">Se quitará de este chat en tu dispositivo.</p><div class="row" style="gap:8px;margin-top:14px"><button class="btn soft" data-act="close" style="flex:1">Cancelar</button><button class="btn" data-act="del-ok" data-i="'+i+'" style="flex:1;background:#E11D48;color:#fff">Eliminar</button></div>');$('#layers').classList.add('top')}
function fwdSheet(m){fwdIdx=curChat.msgs.indexOf(m);var others=CHATS.filter(function(c){return c!==curChat});
  sheet('<h3><span>Reenviar a</span><button class="ib" data-act="close" aria-label="Cerrar">'+ic('x')+'</button></h3>'+(others.length?others.map(function(c){return '<button class="item" data-act="fwd-to" data-id="'+c.id+'" style="width:100%;border:0;background:none;text-align:left">'+av(c,42)+'<span class="t"><b>'+esc(c.name)+'</b></span>'+ic('send',18)+'</button>'}).join(''):'<div class="empty">Crea otro chat para poder reenviar mensajes.</div>'));$('#layers').classList.add('top')}
function dataToFile(u,name,mime){var p=u.split(','),bin=atob(p[1]),a=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new File([a],name||'archivo',{type:mime||'application/octet-stream'})}
function shareMsg(m){try{var f=dataToFile(m.u,m.nm,m.mime);if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]}).catch(function(){})}else toast('Compartir no está disponible en este navegador')}catch(e){toast('No se pudo compartir')}}
function saveMsg(m){try{var a=document.createElement('a');a.href=m.u;a.download=m.nm||'archivo';document.body.appendChild(a);a.click();a.remove();toast('Descargando '+(m.nm||'archivo'))}catch(e){toast('No se pudo guardar')}}
function allFiles(){var items=[];curChat.msgs.forEach(function(m,i){if(m.ty==='img'||m.ty==='video'||m.ty==='file')items.push([m,i])});$('#vmenu')&&($('#vmenu').hidden=true);
  sheet('<h3><span>Todos los archivos</span><button class="ib" data-act="close" aria-label="Cerrar">'+ic('x')+'</button></h3>'+(items.length?'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">'+items.map(function(p){var m=p[0];return '<button data-act="open-all" data-i="'+p[1]+'" style="border:0;padding:0;border-radius:14px;overflow:hidden;aspect-ratio:1;background:var(--surface2);display:grid;place-items:center;color:var(--strong);font-size:11px;font-weight:700">'+(m.ty==='img'?'<img src="'+m.u+'" alt="" style="width:100%;height:100%;object-fit:cover">':m.ty==='video'?'<video src="'+m.u+'" muted preload="metadata" style="width:100%;height:100%;object-fit:cover"></video>':ic('file',28)+'<span style="display:block;max-width:90%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(m.nm)+'</span>')+'</button>'}).join('')+'</div>':'<div class="empty">Todavía no hay archivos.</div>'));$('#layers').classList.add('top')}
function makeStickerFrom(m){var im=new Image();im.onload=function(){closeViewer();sk={img:im,shape:'orig',border:true,rm:false,text:''};skSheet()};im.src=m.u}
function editImg(m){var im=new Image();im.onload=function(){closeViewer();ed={img:im,rot:0,flip:false,bw:false};
  sheet('<h3><span>Editar foto</span><button class="ib" data-act="close" aria-label="Cerrar">'+ic('x')+'</button></h3><canvas id="ed-cv" style="display:block;max-width:100%;max-height:300px;margin:0 auto 12px;border-radius:16px"></canvas><div class="row" style="gap:8px"><button class="btn soft" data-act="ed-rot" style="flex:1">Rotar</button><button class="btn soft" data-act="ed-flip" style="flex:1">Espejo</button><button class="btn soft" data-act="ed-bw" style="flex:1">B/N</button></div><button class="btn" data-act="ed-send" style="width:100%;margin-top:12px">Enviar editada</button>');edDraw()};im.src=m.u}
function edDraw(){var cv=$('#ed-cv');if(!cv||!ed)return;var im=ed.img,sc=Math.min(1,1024/Math.max(im.width,im.height)),w=Math.round(im.width*sc),h=Math.round(im.height*sc),sw=ed.rot%180!==0;
  cv.width=sw?h:w;cv.height=sw?w:h;var c=cv.getContext('2d');c.save();c.translate(cv.width/2,cv.height/2);c.rotate(ed.rot*Math.PI/180);if(ed.flip)c.scale(-1,1);c.filter=ed.bw?'grayscale(1)':'none';c.drawImage(im,-w/2,-h/2,w,h);c.restore()}
function closeViewer(){$('#vwrap').innerHTML='';$('#layers').classList.remove('top')}
function openViewer(i){vwIdx=i;renderViewer()}
function renderViewer(){
  var m=curChat.msgs[vwIdx];if(!m)return closeViewer();
  var who=m.f==='me'?'Tú':curChat.name,body='';
  if(m.ty==='img')body='<img src="'+m.u+'" alt="'+esc(m.nm||'Foto')+'">';
  else if(m.ty==='video')body='<video src="'+m.u+'" controls autoplay playsinline></video>';
  else{
    var mime=m.mime||'',txt=/^text\//.test(mime)||/\.(txt|csv|md|json|log|js|css|html)$/i.test(m.nm||''),pdf=/pdf/.test(mime)||/\.pdf$/i.test(m.nm||'');
    if(txt){var tx='';try{tx=decodeURIComponent(escape(atob(m.u.split(',')[1])))}catch(e){tx='No se pudo leer el texto.'}body='<pre>'+esc(tx.slice(0,8000))+(tx.length>8000?'\n…':'')+'</pre>'}
    else if(pdf)body='<iframe src="'+m.u+'" title="'+esc(m.nm)+'"></iframe>';
    else body='<div class="vfile"><span class="fi2">'+ic('file',44)+'</span><b>'+esc(m.nm)+'</b><small style="opacity:.75">'+esc(fileExt(m.nm))+' · '+fmtSize(m.sz)+'</small><small style="opacity:.75;max-width:240px">No hay vista previa para este tipo de archivo. Usa Guardar para abrirlo en tu dispositivo.</small></div>';
  }
  var opt=function(a,t){return '<button data-act="'+a+'">'+t+'</button>'};
  $('#vwrap').innerHTML='<div class="vw"><div class="vh"><button class="ib" data-act="vw-close" aria-label="Volver">'+ic('back',24)+'</button><span class="t"><b>'+esc(who)+'</b><small>Hoy, '+esc(m.t)+'</small></span><button class="ib" data-act="vw-star" aria-label="Destacar" style="'+(m.star?'color:#FACC15':'')+'">'+ic('star',22)+'</button><button class="ib" data-act="vw-fwd" aria-label="Reenviar">'+ic('fwd',22)+'</button><button class="ib" data-act="vw-menu" aria-label="Más opciones">'+ic('dots',22)+'</button></div>'+
  '<div class="vmenu" id="vmenu" hidden>'+(m.ty==='img'?opt('vw-edit','Editar'):'')+opt('vw-all','Todos los archivos')+opt('vw-show','Mostrar en el chat')+opt('vw-share','Compartir')+opt('vw-save','Guardar')+(m.ty==='img'?opt('vw-sticker','Crear sticker'):'')+opt('vw-del','Eliminar')+'</div>'+
  '<div class="vb">'+body+'</div><div class="vf"><button class="rp" data-act="vw-reply">Responder</button></div></div>';
}
function openMsgMenu(i){
  var m=curChat.msgs[i];if(!m)return;menuIdx=i;var me=m.f==='me',al=me?'flex-end':'flex-start';
  var em=['\ud83d\udc4d','\u2764\ufe0f','\ud83d\ude02','\ud83d\ude2e','\ud83d\ude22','\ud83d\ude4f'],em2=['\ud83d\udd25','\ud83c\udf89','\ud83d\ude0d','\ud83e\udd7a','\ud83d\udc4f','\ud83d\ude21','\ud83e\udd14','\ud83d\udcaf'];
  var rb=function(arr){return arr.map(function(e){return '<button type="button" data-act="mm-react" data-e="'+e+'"'+(m.rx===e?' class="on"':'')+' aria-label="Reaccionar '+e+'">'+e+'</button>'}).join('')};
  var it=function(a,t,ico,d){return '<button type="button" data-act="'+a+'"'+(d?' class="dng"':'')+'>'+t+ic(ico,20)+'</button>'};
  $('#layers').innerHTML='<div class="layer mm" data-act="close"><div class="rbar" style="align-self:'+al+'">'+rb(em)+'<button type="button" class="more" data-act="mm-more" aria-label="Más reacciones">+</button></div><div class="rbar" id="rbar2" hidden style="align-self:'+al+'">'+rb(em2)+'</div><div class="mcl">'+(function(){var h=msgHTML(m);return h})()+'</div><div class="mcard" style="align-self:'+al+'">'+it('mm-reply','Responder','reply')+it('mm-fwd','Reenviar','fwd')+it('mm-copy','Copiar','copy')+it('mm-star',m.star?'No destacar':'Destacar','star')+it('mm-pin',m.pin?'Desfijar':'Fijar','pin')+(me?'':it('mm-report','Reportar','warn'))+it('mm-del','Eliminar','trash',true)+'</div></div>';
  $('#layers').classList.remove('top');
}
(function(){var box=$('#msgs'),tmr=null,sx=0,sy=0,fired=false;
  function start(e){var n=e.target.closest&&e.target.closest('.m[data-mi]');if(!n)return;if(e.target.closest('audio,video[controls]'))return;fired=false;sx=e.clientX;sy=e.clientY;clearTimeout(tmr);tmr=setTimeout(function(){fired=true;openMsgMenu(+n.getAttribute('data-mi'))},430)}
  function stop(){clearTimeout(tmr)}
  box.addEventListener('pointerdown',start);box.addEventListener('pointerup',stop);box.addEventListener('pointercancel',stop);box.addEventListener('pointerleave',stop);
  box.addEventListener('pointermove',function(e){if(Math.abs(e.clientX-sx)>10||Math.abs(e.clientY-sy)>10)stop()});
  box.addEventListener('contextmenu',function(e){var n=e.target.closest&&e.target.closest('.m[data-mi]');if(!n)return;e.preventDefault();stop();if(!fired){fired=true;openMsgMenu(+n.getAttribute('data-mi'))}});
  box.addEventListener('click',function(e){if(fired){e.stopPropagation();e.preventDefault();fired=false}},true);
})();
function send(m){
  if(isBlocked(curChat)){toast('Desbloquea a este usuario para escribirle');return}
  m.f='me';m.t=now();if(curReply){m.q=curReply;curReply=null;updateReplyBar()}curChat.msgs.push(m);
  curChat.last={st:'Enviaste un sticker',voice:'Nota de voz',img:'Foto',video:'Video',audio:'Audio',file:'Archivo: '+(m.nm||'')}[m.ty]||m.x;curChat.time=m.t;
  var c=curChat;renderMsgs();

}
var trayPack='orange-bot';
var MYST=[];try{MYST=JSON.parse(localStorage.getItem('orangechat.mystickers')||'[]')}catch(e){}
function saveMyst(){try{localStorage.setItem('orangechat.mystickers',JSON.stringify(MYST));return true}catch(e){return false}}
function setTray(){var t=$('#tray');var tabs=PACKS.concat([{id:'mine',n:'Míos'}]);
  var body=trayPack==='mine'?'<button type="button" class="addst" data-act="sticker-new" aria-label="Crear sticker">'+ic('plus',26,2.4)+'Crear</button>'+MYST.map(function(u,i){return '<span class="mine"><button type="button" data-act="sticker-my" data-i="'+i+'" aria-label="Enviar mi sticker" style="width:100%;border:0;background:var(--surface2);border-radius:16px;padding:6px;display:grid;place-items:center"><img src="'+u+'" alt="Mi sticker"></button><button type="button" class="xx" data-act="sticker-del" data-i="'+i+'" aria-label="Borrar sticker">'+ic('x',12,3)+'</button></span>'}).join(''):ST.map(function(s,i){return s.pk===trayPack?'<button type="button" data-act="sticker" data-i="'+i+'" aria-label="Enviar sticker '+esc(s.n)+'">'+s.s+'</button>':''}).join('');
  t.innerHTML='<div class="ptab">'+tabs.map(function(p){return '<button type="button" class="chip" data-act="tray-pack" data-id="'+p.id+'" aria-pressed="'+(trayPack===p.id)+'" style="padding:6px 12px">'+p.n+'</button>'}).join('')+'</div>'+body}

/* ---------- call & story ---------- */
var callT;
function openCall(video){
  var c=curChat;var L=$('#layers');
  var sec=0;
  L.innerHTML='<div class="call" id="call"><span class="c1"></span><span class="c2"></span><div style="font-size:13px;font-weight:700;letter-spacing:.08em;color:#FFD9B0">'+(video?'VIDEOLLAMADA · DEMO':'LLAMADA DE VOZ · DEMO')+'</div><div style="margin-top:92px;position:relative"><span class="ring" style="display:block;border-color:#F97316;border-width:6px;padding:7px">'+av({name:c.name,c:c.c},150)+'</span></div><h2 style="margin:28px 0 4px;font-size:28px;font-weight:800">'+esc(c.name)+'</h2><div id="ctime" style="font-weight:600;color:#FFD9B0">Llamando…</div><div class="cb"><div><button data-act="ctoggle" aria-pressed="false" aria-label="Silenciar micrófono">'+ic('mic',26)+'</button><small>Micrófono</small></div><div><button data-act="ctoggle" aria-pressed="'+(!!video)+'" aria-label="Cámara">'+ic('video',26)+'</button><small>Cámara</small></div><div><button data-act="ctoggle" aria-pressed="true" aria-label="Altavoz">'+ic('speaker',26)+'</button><small>Altavoz</small></div></div><button class="end" data-act="hang" aria-label="Colgar"><span style="transform:rotate(135deg);display:block">'+ic('phone',32)+'</span></button></div>';
  clearInterval(callT);
  setTimeout(function(){var t=$('#ctime');if(t)t.textContent='00:00'},900);
  callT=setInterval(function(){var t=$('#ctime');if(!t){clearInterval(callT);return}sec++;var m=('0'+Math.floor(sec/60)).slice(-2),s=('0'+sec%60).slice(-2);if(sec>0&&t.textContent!=='Llamando…')t.textContent=m+':'+s},1000);
}
var stT;
function openStory(i){
  var s=STORIES[i];if(!s)return;s.seen=true;
  var L=$('#layers');
  L.innerHTML='<button class="sv" data-act="story-next" data-i="'+i+'" style="background:'+s.bg+';color:'+s.ink+'" aria-label="Siguiente historia"><div class="pg"><i><b id="spb"></b></i></div><div class="row" style="gap:10px">'+av({name:s.n,c:s.c},40)+'<span style="font-weight:800">'+esc(s.n)+'</span><span style="font-size:12px;opacity:.8">hace 2 h</span></div><div style="flex:1;display:grid;place-items:center;padding:20px"><p style="font-size:30px;font-weight:800;line-height:1.15;text-align:center;margin:0">'+esc(s.txt)+'</p></div><div style="font-size:12px;font-weight:600;opacity:.85;text-align:center">Toca para continuar</div></button>';
  var b=$('#spb');if(b){b.style.transition=reduce?'none':'width 4s linear';requestAnimationFrame(function(){requestAnimationFrame(function(){b.style.width='100%'})})}
  clearTimeout(stT);stT=setTimeout(function(){storyNext(i)},4000);
}
function storyNext(i){clearTimeout(stT);if(i+1<STORIES.length)openStory(i+1);else{$('#layers').innerHTML='';renderStories()}}
function closeLayer(){$('#layers').classList.remove('top');clearTimeout(stT);clearInterval(callT);$('#layers').innerHTML=''}
function sheet(html){$('#layers').innerHTML='<div class="layer"><div class="bd" data-act="close"></div><div class="sheet" role="dialog" aria-modal="true">'+html+'</div></div>'}

/* ---------- groups ---------- */
function emptyBox(ic_,t,sub,btn){return '<div class="empty" style="display:flex;flex-direction:column;align-items:center;gap:8px">'+'<span class="av" style="width:64px;height:64px;background:var(--surface2);color:var(--strong)">'+ic(ic_,30)+'</span><b style="color:var(--ink);font-size:16px">'+t+'</b><span style="max-width:260px;line-height:1.45;font-size:13.5px">'+sub+'</span>'+(btn?btn:'')+'</div>'}
var sel=[],showArch=false;
function selChats(){return sel.map(function(id){return CHATS.filter(function(c){return c.id===id})[0]}).filter(Boolean)}
function clearSel(r){sel=[];if(r!==false&&cur==='chats')renderChats()}
function toggleSel(id){var i=sel.indexOf(id);if(i>-1)sel.splice(i,1);else sel.push(id);renderChats()}
function chatRow(c){
  var on=sel.indexOf(c.id)>-1;
  var mi=(c.muted?'<span class="mi">'+ic('bellOff',14)+'</span>':'')+(c.pinned?'<span class="mi">'+ic('pin',14)+'</span>':'');
  var av_=av(c,52,c.kind==='amigo'&&!c.nost?c.st:null);
  if(on)av_=av_.replace(/<\/span>$/,'<span class="ck">'+ic('check',14,3)+'</span></span>');
  return '<button class="chat'+(on?' sel':'')+'" data-act="open-chat" data-id="'+c.id+'">'+av_+'<span class="t"><span class="n"><span>'+esc(c.name)+'</span><time>'+esc(c.time)+'</time></span><span class="l"><span>'+esc(c.last)+'</span><span class="mi">'+mi+(c.unread?'<span class="badge">'+c.unread+'</span>':'')+'</span></span></span></button>';
}
function renderChats(){
  renderStories();
  var f=[['todos','Todos'],['amigo','Amigos'],['grupo','Grupos'],['canal','Canales']];
  $('#chips').innerHTML=f.map(function(x){return '<button class="chip" data-act="filter" data-f="'+x[0]+'" aria-pressed="'+(filter===x[0])+'">'+x[1]+'</button>'}).join('');
  var inSel=sel.length>0;$('#selbar').hidden=!inSel;$('#v-chats .top').hidden=inSel;$('#selc').textContent=sel.length;
  var arch=CHATS.filter(function(c){return c.archived}),act=CHATS.filter(function(c){return !c.archived});
  var base=showArch?arch:act;
  var list=base.filter(function(c){return (filter==='todos'||c.kind===filter)&&(!query||c.name.toLowerCase().indexOf(query)>-1)});
  list=list.filter(function(c){return c.pinned}).concat(list.filter(function(c){return !c.pinned}));
  var h='';
  if(showArch)h+='<button class="chat" data-act="close-archived"><span class="av" style="width:52px;height:52px;background:var(--surface2);color:var(--strong)">'+ic('back',22)+'</span><span class="t"><span class="n"><span>Archivados</span></span><span class="l"><span>Volver a tus chats</span></span></span></button>';
  else if(arch.length&&filter==='todos'&&!query)h+='<button class="chat" data-act="open-archived"><span class="av" style="width:52px;height:52px;background:var(--surface2);color:var(--strong)">'+ic('archive',24)+'</span><span class="t"><span class="n"><span>Archivados</span><time style="font-size:13px">'+arch.length+'</time></span></span></button>';
  if(list.length)h+=list.map(chatRow).join('');
  else if(!CHATS.length)h+=emptyBox('chat','Aún no tienes chats','Crea una conversación de prueba con un @usuario.','<button class="btn" data-act="new-chat" style="margin-top:6px">Nuevo chat</button>');
  else h+='<div class="empty">'+(showArch?'No tienes chats archivados.':'No hay chats que coincidan.')+'</div>';
  $('#chatlist').innerHTML=h;
}
(function(){var box=$('#chatlist'),tmr=null,fired=false,sx=0,sy=0;
  box.addEventListener('pointerdown',function(e){var n=e.target.closest&&e.target.closest('.chat[data-id]');if(!n)return;fired=false;sx=e.clientX;sy=e.clientY;clearTimeout(tmr);tmr=setTimeout(function(){fired=true;var id=n.getAttribute('data-id');if(sel.indexOf(id)<0)sel.push(id);renderChats();if(navigator.vibrate)try{navigator.vibrate(15)}catch(x){}},450)});
  ['pointerup','pointercancel','pointerleave'].forEach(function(ev){box.addEventListener(ev,function(){clearTimeout(tmr)})});
  box.addEventListener('pointermove',function(e){if(Math.abs(e.clientX-sx)>10||Math.abs(e.clientY-sy)>10)clearTimeout(tmr)});
  box.addEventListener('contextmenu',function(e){var n=e.target.closest&&e.target.closest('.chat[data-id]');if(!n)return;e.preventDefault();if(!fired){fired=true;var id=n.getAttribute('data-id');if(sel.indexOf(id)<0)sel.push(id);renderChats()}});
  box.addEventListener('click',function(e){if(fired){e.stopPropagation();e.preventDefault();fired=false}},true);
})();
function renderGroupsOld(){
  $('#gcards').innerHTML=GROUPS.map(function(g){return '<button class="gcard" data-act="open-group" data-id="'+g.id+'" style="background:'+g.bg+';color:'+g.ink+'"><span class="gi" style="color:'+g.ink+'">'+ic(g.ic,20)+'</span><span><b>'+esc(g.n)+'</b><small>'+g.m.toLocaleString('es')+' miembros</small></span></button>'}).join('');
  $('#glist').innerHTML=CHATS.filter(function(c){return c.kind!=='amigo'}).map(function(c){return '<button class="chat" data-act="open-chat" data-id="'+c.id+'">'+av(c,48)+'<span class="t"><span class="n"><span>'+esc(c.name)+'</span></span><span class="l"><span>'+esc(c.last)+'</span>'+(c.unread?'<span class="badge">'+c.unread+'</span>':'')+'</span></span></button>'}).join('');
}
function renderGroups(){renderGroupsOld();
  if(!GROUPS.length)$('#gcards').innerHTML='<div style="width:100%">'+emptyBox('users','Sin comunidades todavía','Crea la primera o únete con un código de invitación.','<button class="btn" data-act="new-group" style="margin-top:6px">Crear comunidad</button>')+'</div>';
  if(!$('#glist').innerHTML.trim())$('#glist').innerHTML='<div class="empty">Aquí aparecerán tus grupos y canales.</div>'}
function openGroup(id){
  curGroup=GROUPS.filter(function(g){return g.id===id})[0];if(!curGroup)return;
  go('grupo');renderGroup();
}
function renderGroup(){
  var g=curGroup;
  $('#g-name').textContent=g.n;$('#g-sub').textContent=g.m.toLocaleString('es')+' miembros';
  $('#g-body').innerHTML='<div><div class="label" style="margin-bottom:8px">Invitación</div><div class="code"><span>'+esc(g.code)+'</span><button class="btn sm" data-act="copy" data-t="'+esc(g.code)+'">'+ic('copy',16)+'Copiar</button></div></div>'+
  '<div><div class="label" style="margin-bottom:4px">Canales</div>'+g.ch.map(function(c){return '<button class="item" data-act="channel" data-n="'+esc(c)+'"><span class="av" style="width:38px;height:38px;background:var(--surface2);color:var(--strong)">'+ic('hash',18)+'</span><span class="t"><b>'+esc(c)+'</b><small>Toca para entrar</small></span></button>'}).join('')+'</div>'+
  '<div><div class="label" style="margin-bottom:4px">Miembros y roles</div>'+g.mem.map(function(m,i){return '<div class="item">'+av({name:m[0],c:i+1},40)+'<span class="t"><b>'+esc(m[0])+'</b></span><button class="role '+m[1]+'" data-act="role" data-i="'+i+'" aria-label="Cambiar rol de '+esc(m[0])+'">'+m[1]+'</button></div>'}).join('')+'</div>';
}

/* ---------- moments ---------- */
function renderMomentsOld(){
  $('#mfeed').innerHTML=MOM.map(function(m){
    var bg=m.img?'background-image:url('+m.img+')':'background:'+m.bg;
    return '<article><div class="moment" style="'+bg+';color:'+m.ink+'"><span class="who">'+av({name:m.who,c:m.c},38)+'<span>'+esc(m.who)+'<small>hace '+(24-m.h)+' h</small></span></span><p style="'+(m.img?'background:rgba(0,0,0,.45);color:#fff;padding:8px 12px;border-radius:14px;align-self:flex-start':'')+'">'+esc(m.txt)+'</p></div>'+
    '<div class="reacts">'+[['heart','heart'],['fire','flame'],['laugh','smile']].map(function(r){return '<button data-act="react" data-id="'+m.id+'" data-k="'+r[0]+'" aria-pressed="'+!!m.mine[r[0]]+'" aria-label="Reaccionar">'+ic(r[1],18)+(m.r[r[0]])+'</button>'}).join('')+'<span class="muted" style="margin-left:auto;font-size:12px;font-weight:600">Desaparece en '+m.h+' h</span></div></article>'}).join('');
}
function renderMoments(){renderMomentsOld();
  if(!MOM.length)$('#mfeed').innerHTML=emptyBox('camera','Aún no hay momentos','Comparte una foto o una frase que dure 24 horas.','<button class="btn" data-act="new-moment" style="margin-top:6px">Crear momento</button>')}
var pend={bg:'#F97316',ink:'#2B1204',img:null};
var SW=[['#F97316','#2B1204'],['#2B1A0F','#FFEFE0'],['#FFD9B0','#5B2007'],['#34D399','#04271C'],['#F472B6','#3B0A25'],['#FFE7A8','#4A2B00']];
function composer(){
  pend={bg:'#F97316',ink:'#2B1204',img:null};
  sheet('<h3><span>Nuevo momento</span><button class="ib" data-act="close" aria-label="Cerrar">'+ic('x')+'</button></h3><div class="field"><label for="mtx">¿Qué quieres contar?</label><textarea id="mtx" rows="3" maxlength="90" placeholder="Escribe algo corto"></textarea></div><div style="margin:14px 0 6px" class="label">Color</div><div class="colorsw" id="msw">'+SW.map(function(s,i){return '<button data-act="msw" data-i="'+i+'" aria-pressed="'+(i===0)+'" aria-label="Color '+(i+1)+'" style="background:'+s[0]+'"></button>'}).join('')+'</div><div class="row" style="margin-top:16px"><button class="btn soft" data-act="pick-moment">'+ic('image',18)+'Agregar foto</button><span id="mimg" class="muted" style="font-size:12px"></span></div><button class="btn" data-act="post-moment" style="width:100%;margin-top:16px">Publicar momento</button>');
}

/* ---------- rachas ---------- */
var REW=[{d:7,t:'Marco de flores',item:'frame:flores'},{d:14,t:'50 naranjas',coins:50},{d:30,t:'Banner de alas',item:'banner:alas'},{d:50,t:'Marco de alas',item:'frame:alas'}];
function renderRachas(){
  $('#coinsR').innerHTML=ic('star',14,1.5)+coins+' naranjas';
  var days=['L','M','X','J','V','S','D'];var w=R.week;
  var done=w[6];
  $('#rbody').innerHTML='<div class="hero-r"><div class="row" style="gap:14px"><span class="av" style="width:64px;height:64px;border-radius:22px;background:#2B1A0F;color:#F97316">'+ic('flame',34,2.2)+'</span><div><div class="big">'+R.days+' días</div><div style="font-weight:700;font-size:14px">Tu racha más larga: '+R.best+'</div></div></div><div class="week">'+w.map(function(x,i){var t=i===6;return '<div><span>'+days[(i+1)%7]+'</span><i class="'+(x?'d':(t?'t':''))+'">'+(x?ic('check',16,3):'')+'</i></div>'}).join('')+'</div><button class="btn" data-act="keep" '+(done?'disabled':'')+' style="background:#2B1A0F;color:#FFEFE0">'+(done?'Racha de hoy mantenida':'Mantener la racha hoy')+'</button></div>'+
  '<div><div class="label" style="margin-bottom:6px">Rachas con amigos</div><div class="card" style="padding:4px 14px">'+FRIENDS_S.map(function(f,i){return '<div class="item">'+av({name:f[0],c:f[2]},46)+'<span class="t"><b>'+esc(f[0])+'</b><small>'+(i===1?'Se acaba en 3 h':'Hoy ya se escribieron')+'</small></span><span class="pill" style="background:var(--soft)">'+ic('flame',14,2.2)+f[1]+'</span></div>'}).join('')+'<div style="padding:10px 0"><button class="btn soft" data-act="invite-friend" style="width:100%">'+ic('userplus',18)+'Invitar a una racha</button></div></div></div>'+
  '<div><div class="label" style="margin-bottom:6px">Recompensas</div><div class="card" style="padding:4px 14px">'+REW.map(function(r,i){var ok=R.days>=r.d,cl=claimed[i];return '<div class="item"><span class="av" style="width:42px;height:42px;background:var(--soft);color:var(--strong)">'+ic(r.coins?'star':'gift',20)+'</span><span class="t"><b>'+r.t+'</b><small>Racha de '+r.d+' días</small><div class="prog"><i style="width:'+Math.min(100,Math.round(R.days/r.d*100))+'%"></i></div></span><button class="btn sm '+(ok&&!cl?'':'soft')+'" data-act="claim" data-i="'+i+'" '+((!ok||cl)?'disabled':'')+'>'+(cl?'Reclamada':(ok?'Reclamar':'Bloqueada'))+'</button></div>'}).join('')+'</div></div>'+
  '<button class="btn soft" data-act="next-day" style="align-self:center">Avanzar un día (demo)</button>';
}

/* ---------- profile ---------- */
function bannerOld(){
  if(P.banner==='imagen'&&P.bannerImg)return '<div class="pf-banner" style="background-image:url('+P.bannerImg+')"></div>';
  var s='';
  if(P.banner==='atardecer'||(P.banner==='imagen')){s='<rect width="390" height="170" fill="#F97316"/><circle cx="30" cy="10" r="90" fill="#FFB066"/><circle cx="350" cy="190" r="90" fill="#C2410C"/><circle cx="260" cy="40" r="26" fill="#FFD9B0"/>'}
  if(P.banner==='luna'){s='<rect width="390" height="170" fill="#2A1B2E"/><circle cx="280" cy="64" r="52" fill="#FFE2B8" opacity=".2"/><circle cx="280" cy="64" r="38" fill="#FFD9A8"/><circle cx="268" cy="54" r="7" fill="#F1BF86"/><circle cx="294" cy="78" r="5" fill="#F1BF86"/><path d="M0 150c60-20 110 10 200-4s140-24 190-8v32H0z" fill="#1A1020"/>'+
    [[40,30,10],[110,70,7],[170,24,12],[220,100,8],[340,20,9],[70,110,6]].map(function(p){return '<path transform="translate('+p[0]+' '+p[1]+') scale('+p[2]/24+')" d="'+SPARK+'" fill="#FFE2B8"/>'}).join('')+
    '<g transform="translate(120 50) scale(2)" fill="none" stroke="#F97316" stroke-width=".9" stroke-linejoin="round"><path d="'+WING+'"/><g transform="translate(24 0) scale(-1 1)"><path d="'+WING+'"/></g></g>'}
  if(P.banner==='alas'){var wing=function(rot,x,y,sx){return '<g transform="translate('+x+' '+y+') scale('+sx+' 1) rotate('+rot+')">'+[0,1,2,3,4].map(function(i){return '<ellipse cx="0" cy="'+(-i*3)+'" rx="'+(70-i*8)+'" ry="9" transform="rotate('+(-8+i*9)+')" fill="#DDD6D0" stroke="#fff" stroke-width="1.5"/>'}).join('')+'</g>'};
    s='<rect width="390" height="170" fill="#F4F0EC"/>'+wing(-14,115,80,-1)+wing(-14,275,80,1)}
  if(P.banner==='esquinas'){s='<rect width="390" height="170" fill="#F4F0E6"/><g fill="#7A9BA8" opacity=".35">'+[0,1,2,3,4,5].map(function(i){return [0,1,2,3,4,5].map(function(j){return '<circle cx="'+(300+i*8)+'" cy="'+(100+j*8)+'" r="1.6"/>'}).join('')}).join('')+'</g><path d="M-10 60C20 20 60-4 110 -6" fill="none" stroke="#7A9BA8" stroke-width="16" stroke-linecap="round"/><path d="M-10 60C20 20 60-4 110 -6" fill="none" stroke="#EDE6D0" stroke-width="11" stroke-linecap="round"/><path d="M400 120C360 150 320 170 270 176" fill="none" stroke="#7A9BA8" stroke-width="16" stroke-linecap="round"/><path d="M400 120C360 150 320 170 270 176" fill="none" stroke="#EDE6D0" stroke-width="11" stroke-linecap="round"/>'+
    [[330,34,28],[120,100,14],[220,30,18],[40,120,12]].map(function(p){return '<path transform="translate('+p[0]+' '+p[1]+') scale('+p[2]/24+')" d="'+SPARK+'" fill="#7A9BA8"/>'}).join('')}
  return '<div class="pf-banner"><svg viewBox="0 0 390 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+s+'</svg></div>';
}
var EDGE='<svg class="cedge" viewBox="0 0 390 40" preserveAspectRatio="none" aria-hidden="true"><rect y="30" width="390" height="12"/>'+[0,1,2,3,4,5,6,7,8].map(function(i){return '<circle cx="'+(i*50-6)+'" cy="40" r="'+(24+(i%3)*5)+'"/>'}).join('')+'</svg>';
function citrusSlice(x,y,r){var l='';for(var i=0;i<6;i++){l+='<line x1="0" y1="0" x2="'+((r-5)*Math.cos(i*Math.PI/3)).toFixed(1)+'" y2="'+((r-5)*Math.sin(i*Math.PI/3)).toFixed(1)+'" stroke="#FFF1DC" stroke-width="2"/>'}return '<g transform="translate('+x+' '+y+')"><circle r="'+r+'" fill="#FB923C"/><circle r="'+(r-4)+'" fill="#FFD08A"/>'+l+'<circle r="3" fill="#FFF1DC"/></g>'}
function cloudG(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')" fill="#FFF8F2"><circle r="24"/><circle cx="26" cy="6" r="18"/><circle cx="-26" cy="8" r="16"/><rect x="-42" y="8" width="88" height="16" rx="8"/></g>'}
function blossom(x,y,r){var p='';for(var i=0;i<5;i++){var a=i*Math.PI*2/5;p+='<circle cx="'+(Math.cos(a)*r).toFixed(1)+'" cy="'+(Math.sin(a)*r).toFixed(1)+'" r="'+(r*.8).toFixed(1)+'" fill="#F8DDE6"/>'}return '<g transform="translate('+x+' '+y+')">'+p+'<circle r="'+(r*.45).toFixed(1)+'" fill="#F2A7BC"/></g>'}
function sparks(a,c){return a.map(function(p){return '<path transform="translate('+p[0]+' '+p[1]+') scale('+p[2]/24+')" d="'+SPARK+'" fill="'+c+'"/>'}).join('')}
function newBannerSVG(k){
  if(k==='citrus')return '<rect width="390" height="170" fill="#FFC890"/><path d="M0 60c60-20 90 20 160 0s120-30 230 0v30c-110-30-170 0-230 20S60 70 0 100z" fill="#FFD9B0" opacity=".7"/>'+citrusSlice(70,98,34)+citrusSlice(305,62,40)+citrusSlice(200,150,30)+citrusSlice(14,16,22)+sparks([[150,34,16],[250,120,12],[360,130,18]],'#FFF1DC');
  if(k==='nubes')return '<rect width="390" height="170" fill="#FFE2CE"/>'+cloudG(80,84,1.1)+cloudG(255,58,1)+cloudG(345,124,.9)+cloudG(165,150,.8)+'<circle cx="330" cy="34" r="12" fill="#FDBA74"/><path d="M330 22c0-5 2-7 6-9 0 5 3 6 6 6-3 2-6 3-12 3z" fill="#65A30D"/>'+sparks([[30,30,14],[200,24,10],[280,110,12]],'#fff');
  if(k==='primavera')return '<rect width="390" height="170" fill="#EAD9C6"/><g fill="none" stroke="#8B6B52" stroke-width="3" stroke-linecap="round"><path d="M390 8C340 22 300 50 250 104"/><path d="M345 22C342 48 332 62 318 76"/><path d="M300 50C300 30 288 20 268 14"/><path d="M0 18C40 28 70 58 96 112"/><path d="M40 32C60 28 70 20 84 8"/></g>'+[[345,22,7],[318,76,7],[268,14,6],[372,14,6],[300,50,7],[258,92,6],[352,60,5],[40,32,6],[84,8,6],[70,64,7],[96,112,6],[14,22,5]].map(function(p){return blossom(p[0],p[1],p[2])}).join('');
  if(k==='estrellas')return '<rect width="390" height="170" fill="#6E6973"/>'+[[40,40,46,'#3F3B44'],[150,92,34,'#CFC9D3'],[270,30,58,'#2F2B33'],[335,104,40,'#B9B4BD'],[205,22,24,'#CFC9D3'],[90,126,28,'#3F3B44']].map(function(p){return '<path transform="translate('+(p[0]-p[2]/2)+' '+(p[1]-p[2]/2)+') scale('+p[2]/24+')" d="'+STAR+'" fill="'+p[3]+'"/>'}).join('')+sparks([[110,40,12],[230,80,10],[360,40,12]],'#fff');
  return null;
}
function bannerHTML(){
  var s=newBannerSVG(P.banner);
  if(s)return '<div class="pf-banner"><svg viewBox="0 0 390 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+s+'</svg>'+EDGE+'</div>';
  var h=bannerOld();return h.slice(0,-6)+EDGE+'</div>';
}
function previewBanner(kind){var k=P.banner,im=P.bannerImg;P.banner=kind;P.bannerImg=null;var h=bannerHTML();P.banner=k;P.bannerImg=im;return h}
function presetCost(p){var c=0,a=find(BANNERS,p.b),f=find(FRAMES,p.f);if(!isOwned('banner',a))c+=a.price;if(!isOwned('frame',f))c+=f.price;p.d.forEach(function(id){var d=find(DECOS,id);if(!isOwned('deco',d))c+=d.price});return c}
function applyPreset(p){var cost=presetCost(p);if(cost>coins){toast('Te faltan '+(cost-coins)+' naranjas. Reclama recompensas en Rachas.');return}if(cost){coins-=cost;owned['banner:'+p.b]=true;owned['frame:'+p.f]=true;p.d.forEach(function(id){owned['deco:'+id]=true})}P.banner=p.b;P.frame=p.f;P.bioFont=p.font;P.decos={sparkles:false,butterflies:false,hearts:false,flowers:false};p.d.forEach(function(id){P.decos[id]=true});save();renderEditor();toast('Aplicaste '+p.n)}
function frameBack(k){if(k!=='alas')return '';
  var w=function(sx){return '<g transform="translate('+(sx>0?66:66)+' 66) scale('+sx+' 1)">'+[0,1,2,3].map(function(i){return '<ellipse cx="46" cy="'+(-14+i*8)+'" rx="'+(40-i*4)+'" ry="8" transform="rotate('+(-24+i*12)+' 46 '+(-14+i*8)+')" fill="#F4EFEA" stroke="#CFC6BE" stroke-width="1.2"/>'}).join('')+'</g>'};
  return '<svg style="position:absolute;left:-30px;top:-14px;width:192px;height:132px" viewBox="-30 -14 192 132" aria-hidden="true">'+w(1)+w(-1)+'</svg>'}
function flower(x,y,r,c){return '<g transform="translate('+x+' '+y+')"><circle cx="0" cy="-'+r+'" r="'+r*.8+'" fill="'+c+'"/><circle cx="'+r+'" cy="0" r="'+r*.8+'" fill="'+c+'"/><circle cx="0" cy="'+r+'" r="'+r*.8+'" fill="'+c+'"/><circle cx="-'+r+'" cy="0" r="'+r*.8+'" fill="'+c+'"/><circle r="'+r*.7+'" fill="#FACC15"/></g>'}
function frameFront(k){
  if(k==='ninguno')return '';
  var ring='<circle cx="66" cy="66" r="52" fill="none" stroke="'+(k==='alas'?'#fff':'var(--accent)')+'" stroke-width="5"/>';
  var ex='';
  if(k==='estrellas')ex=[[18,24,22],[112,22,16],[116,100,20]].map(function(p){return '<path transform="translate('+(p[0]-p[2]/2)+' '+(p[1]-p[2]/2)+') scale('+p[2]/24+')" d="'+STAR+'" fill="#FACC15" stroke="#B45309" stroke-width="1.2"/>'}).join('');
  if(k==='flores'){for(var i=0;i<10;i++){var a=i/10*Math.PI*2;ex+=flower((66+Math.cos(a)*52).toFixed(1),(66+Math.sin(a)*52).toFixed(1),4,i%2?'#F472B6':'#fff')}}
  if(k==='mariposas')ex=[[104,14,1.1],[8,92,.9]].map(function(p){return '<g transform="translate('+p[0]+' '+p[1]+') scale('+p[2]+')"><path d="'+WING+'" fill="#FDBA74" stroke="#C2410C" stroke-width=".8"/><g transform="translate(24 0) scale(-1 1)"><path d="'+WING+'" fill="#FDBA74" stroke="#C2410C" stroke-width=".8"/></g></g>'}).join('');
  return '<svg style="position:absolute;left:-14px;top:-14px;width:132px;height:132px;pointer-events:none" viewBox="0 0 132 132" aria-hidden="true">'+ring+ex+'</svg>';
}
function decoHTML(){
  var out='',c='var(--accent)';
  function one(path,x,y,s,rot,col,o){return '<svg class="dc" style="left:'+x+'%;top:'+y+'px;width:'+s+'px;height:'+s+'px;transform:rotate('+rot+'deg);opacity:'+(o||.9)+'" viewBox="0 0 24 24" aria-hidden="true">'+path+'</svg>'}
  var sp=function(col){return '<path d="'+SPARK+'" fill="'+col+'"/>'},ht=function(col){return '<path d="'+HEART+'" fill="'+col+'"/>'};
  var bf='<g fill="#FDBA74" stroke="#C2410C" stroke-width=".7"><path d="'+WING+'"/><g transform="translate(24 0) scale(-1 1)"><path d="'+WING+'"/></g></g>';
  var fl='<g transform="translate(12 12)"><circle cy="-5" r="4" fill="#F472B6"/><circle cx="5" r="4" fill="#F472B6"/><circle cy="5" r="4" fill="#F472B6"/><circle cx="-5" r="4" fill="#F472B6"/><circle r="3.2" fill="#FACC15"/></g>';
  if(P.decos.sparkles)out+=one(sp(c),82,210,24,0)+one(sp(c),4,330,16,0)+one(sp(c),70,470,28,10)+one(sp(c),10,600,14,0)+one(sp(c),88,720,18,0);
  if(P.decos.butterflies)out+=one(bf,76,280,34,14)+one(bf,2,520,30,-12)+one(bf,80,640,28,20);
  if(P.decos.hearts)out+=one(ht('#F472B6'),90,300,18,10)+one(ht('#F472B6'),6,420,16,-10)+one(ht('#F97316'),84,560,20,0)+one(ht('#F472B6'),8,700,14,10);
  if(P.decos.flowers)out+=one(fl,3,250,30,0)+one(fl,86,420,28,0)+one(fl,6,640,26,0);
  return out;
}
function profileCardOld(){
  var f=find(FONTS,P.bioFont);var s=STATUS[P.status]||STATUS.online;
  var avatar=P.avatarImg?'<span class="av" style="width:92px;height:92px;background-image:url('+P.avatarImg+')"></span>':'<span class="av" style="width:92px;height:92px;background:#FFD9B0;color:#7C2D12;font-size:30px">'+esc(ini(P.name))+'</span>';
  var games=String(P.games||'').split(',').map(function(x){return x.trim()}).filter(Boolean).slice(0,5);
  return '<div class="pf">'+decoHTML()+bannerHTML()+
  '<div class="pf-head"><div class="avw" style="width:92px;height:92px;margin:0 7px 0 7px">'+frameBack(P.frame)+'<span style="position:relative;display:block;border-radius:50%;box-shadow:0 0 0 4px var(--bg)">'+avatar+'</span>'+frameFront(P.frame)+stDot(P.status,22)+'</div>'+
  '<div class="pf-name"><h2>'+esc(P.name)+'</h2><span class="h">@'+esc(P.handle)+'</span><span class="pill"><i style="width:9px;height:9px;border-radius:50%;background:'+s.c+';display:block"></i>'+s.n+'</span></div></div>'+
  '<p class="bio" style="font-family:'+f.css+'">'+esc(P.bio)+'</p>'+
  (P.activity?'<div class="muted" style="margin:6px 16px 0;font-size:13px;font-weight:600">'+ic('game',14)+'</div>':'')+
  (P.showSong?'<div class="song"><span class="art">'+ic('note',26)+'</span><span class="tx"><span class="k">Escuchando en Spotify</span><b>'+esc(P.song)+'</b><small>'+esc(P.artist)+'</small><div class="bar"><i id="sbar"></i></div></span></div>':'')+
  '<div class="tiles"><div class="tile"><span class="ic">'+ic('star',22)+'</span><span style="flex:1"><b>Nivel 24</b><small>12.5k XP</small><div class="xp"><i></i></div></span></div><div class="tile"><span class="ic">'+ic('flame',22)+'</span><span><b>Racha</b><small>'+R.days+' días</small></span></div></div>'+
  '<div class="sub"><div class="card"><b style="font-size:13px">Juegos favoritos</b><div class="gm">'+(games.length?games.map(function(g){return '<span>'+esc(g)+'</span>'}).join(''):'<span>Sin juegos</span>')+'</div></div><div class="card"><b style="font-size:13px">Sobre mí</b><div class="muted" style="font-size:12.5px;margin-top:6px;line-height:1.4">'+(P.activity?esc(P.activity):'Música, juegos, café y gatitos ♡')+'</div></div></div>'+
  '</div>';
}
function profileCard(){
  var f=find(FONTS,P.bioFont),s=STATUS[P.status]||STATUS.online;
  var avatar=P.avatarImg?'<span class="av" style="width:92px;height:92px;background-image:url('+P.avatarImg+')"></span>':'<span class="av" style="width:92px;height:92px;background:#FFD9B0;color:#7C2D12;font-size:30px">'+esc(ini(P.name))+'</span>';
  var games=String(P.games||'').split(',').map(function(x){return x.trim()}).filter(Boolean);
  var tags=String(P.tags||'').split(',').map(function(x){return x.trim()}).filter(Boolean).slice(0,4);
  var inf=[];
  if(P.showGames!==false&&games.length)inf.push('<span class="inf">'+ic('game',18)+esc(games.slice(0,2).join(', '))+'</span>');
  if(P.pron)inf.push('<span class="inf">'+ic('heart',18)+esc(P.pron)+'</span>');
  if(!P.other){inf.push('<span class="inf">'+ic('star',18)+'Nivel 24</span>');
  inf.push('<span class="inf">'+ic('flame',18)+R.days+'</span>')}
  return '<div class="pf">'+decoHTML()+bannerHTML()+
  '<div class="pf-head"><div class="avw" style="width:92px;height:92px;margin:0 7px 0 7px">'+frameBack(P.frame)+'<span style="position:relative;display:block;border-radius:50%;box-shadow:0 0 0 4px var(--bg)">'+avatar+'</span>'+frameFront(P.frame)+stDot(P.status,22)+'</div>'+
  '<div class="pf-name"><h2>'+esc(P.name)+' <span class="hr">'+ic('heart',20,2)+'</span> <span class="crown">'+ic('crown',14,2.2)+'</span></h2><span class="h">@'+esc(P.handle)+'</span><span class="pill"><i style="width:9px;height:9px;border-radius:50%;background:'+s.c+';display:block"></i>'+s.n+'</span></div></div>'+
  '<p class="bio" style="font-family:'+f.css+'">'+esc(P.bio)+'</p>'+
  (P.showAct!==false&&P.activity?'<div class="act">'+ic('game',14)+esc(P.activity)+'</div>':'')+
  (P.showSong!==false?'<div class="song"><span class="art">'+ic('note',26)+'</span><span class="tx"><span class="k">Escuchando en Spotify</span><b>'+esc(P.song)+'</b><small>'+esc(P.artist)+'</small><div class="bar"><i id="sbar"></i></div></span><button class="pbtn" data-act="song-play" aria-label="Reproducir">'+ic('play',16)+'</button></div>':'')+
  '<div class="orn"><i></i><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="'+SPARK+'"/></svg><i></i></div>'+
  '<div class="info">'+inf.join('')+'</div>'+
  (tags.length?'<div class="tags">'+tags.map(function(t){return '<span class="tag">'+esc(t)+ic('heart',12,2.4)+'</span>'}).join('')+'</div>':'')+
  '</div>';
}
var pfTab='pub';
function renderProfile(){
  var el=$('#v-perfil');
  var tabs=[['pub','Publicaciones'],['log','Logros'],['ami','Amigos ('+CHATS.filter(function(c){return c.kind==='amigo'}).length+')']];
  var body='';
  if(pfTab==='pub')body='<div class="card"><div class="row" style="gap:10px;margin-bottom:8px"><span class="label">Fijada</span></div><p style="margin:0 0 10px;line-height:1.4">¡Hola! Estrenando mi perfil de Orange Chat ♡</p><div class="reacts" style="margin:0"><button data-act="like-post" aria-pressed="'+!!P._liked+'">'+ic('heart',18)+(86+(P._liked?1:0))+'</button></div></div>';
  if(pfTab==='log')body='<div class="card"><div class="badges">'+[['flame','Racha'],['star','Nivel 24'],['heart','Querido'],['game','Gamer'],['note','Melómano'],['camera','Fotógrafo'],['users','Social'],['sparkle','Pionero']].map(function(b){return '<div><span class="b">'+ic(b[0],24)+'</span>'+b[1]+'</div>'}).join('')+'</div></div>';
  if(pfTab==='ami'&&!CHATS.some(function(c){return c.kind==='amigo'}))body='<div class="card">'+emptyBox('users','Sin amigos todavía','Inicia un chat con alguien y aparecerá aquí.','<button class="btn" data-act="new-chat" style="margin-top:6px">Nuevo chat</button>')+'</div>';
  else if(pfTab==='ami')body='<div class="card" style="padding:4px 14px">'+CHATS.filter(function(c){return c.kind==='amigo'}).map(function(c){return '<button class="item" data-act="open-chat" data-id="'+c.id+'">'+av(c,42,c.nost?null:c.st)+'<span class="t"><b>'+esc(c.name)+'</b></span>'+ic('chat',18)+'</button>'}).join('')+'</div>';
  el.innerHTML='<button class="ib" data-act="settings" aria-label="Ajustes" style="position:absolute;top:14px;right:14px;z-index:3;background:var(--surface)">'+ic('gear',22)+'</button>'+profileCard()+'<div class="ptabs" role="tablist">'+tabs.map(function(t){return '<button role="tab" data-act="ptab" data-t="'+t[0]+'" aria-selected="'+(pfTab===t[0])+'">'+t[1]+'</button>'}).join('')+'</div><div class="pbody">'+body+'<div class="row" style="gap:10px"><button class="btn" data-act="edit" style="flex:1">'+ic('pencil',18)+'Editor visual</button><button class="btn soft" data-act="share" style="flex:1">Compartir</button></div></div>';
  songTick();
}
function tgl(label,k,sub){var on=P[k]!==false;return '<button class="tg" data-act="set-toggle" data-k="'+k+'" aria-pressed="'+on+'"><span>'+label+(sub?'<small class="muted" style="display:block;font-weight:600;font-size:12px">'+sub+'</small>':'')+'</span><i class="sw2"></i></button>'}
function renderSettings(){
  var el=$('#v-ajustes');
  var sec=function(t,body){return '<section><div class="label" style="margin-bottom:8px">'+t+'</div>'+body+'</section>'};
  el.innerHTML='<div class="top"><button class="ib" data-act="back" aria-label="Volver">'+ic('back',24)+'</button><h2 class="title">Ajustes</h2></div><div style="display:flex;flex-direction:column;gap:20px">'+
  sec('Tema de la app','<div class="opts th">'+THEMES.map(function(t){return '<button class="opt" data-act="theme-set" data-id="'+t.id+'" aria-pressed="'+(P.theme===t.id)+'"><span class="mini" style="background:'+t.c[0]+'"><i style="background:'+t.c[1]+'"></i><i class="b2" style="background:'+t.c[2]+'"></i></span><span>'+esc(t.n)+'</span></button>'}).join('')+'</div>')+
  sec('Burbujas del chat',bubbleUI())+
  sec('Privacidad del perfil','<div style="display:flex;flex-direction:column;gap:8px">'+tgl('Mostrar mi música de Spotify','showSong')+tgl('Mostrar mis juegos','showGames')+tgl('Mostrar mi estado de actividad','showAct')+'</div>')+
  sec('Quién puede invitarme a llamadas','<div class="chips" style="margin:0">'+[['todos','Todos'],['amigos','Solo amigos'],['nadie','Nadie']].map(function(x){return '<button class="chip" data-act="call-perm" data-id="'+x[0]+'" aria-pressed="'+(P.callPerm===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>')+
  sec('Notificaciones','<div style="display:flex;flex-direction:column;gap:8px">'+tgl('Mensajes','nMsg')+tgl('Reacciones y momentos','nReact')+tgl('Llamadas e invitaciones','nCall')+'</div>')+
  sec('Seguridad','<div class="card" style="padding:4px 14px">'+(P.blocked.length?P.blocked.map(function(u,i){return '<div class="item"><span class="av" style="width:38px;height:38px;background:var(--surface2);color:var(--strong)">'+ic('shield',18)+'</span><span class="t"><b>@'+esc(u)+'</b><small>Bloqueado</small></span><button class="btn sm soft" data-act="unblock" data-i="'+i+'">Desbloquear</button></div>'}).join(''):'<div class="empty">No has bloqueado a nadie.</div>')+'</div><p class="muted" style="margin:8px 4px 0;font-size:12.5px;line-height:1.45">Puedes reportar cuentas y mensajes desde el menú de cada chat.</p>')+
  '<button class="btn soft" data-act="logout" style="width:100%">Cerrar sesión</button></div>';
}
var songStart=Date.now(),songInt;
function songTick(){
  clearInterval(songInt);
  var upd=function(){var b=$('#sbar');if(!b){return}var el=(Date.now()-songStart)/1000%197;b.style.width=(el/197*100).toFixed(1)+'%'};
  upd();
  if(!reduce&&(cur==='perfil'))songInt=setInterval(upd,1000);
}

/* ---------- editor ---------- */
var edTab='plantillas';
var ETABS=[['plantillas','Plantillas'],['banner','Banner'],['marco','Marco'],['deco','Decoración'],['texto','Texto'],['musica','Música'],['estado','Estado'],['tema','Tema']];
function renderEditor(){
  $('#coinsE').innerHTML=ic('star',14,1.5)+coins;
  $('#ed-prev').innerHTML=profileCard();
  $('#ed-tabs').innerHTML=ETABS.map(function(t){return '<button class="chip" role="tab" data-act="etab" data-t="'+t[0]+'" aria-pressed="'+(edTab===t[0])+'">'+t[1]+'</button>'}).join('');
  var b='';
  function opt(kind,arr,sel,sw){return '<div class="opts">'+arr.map(function(it){var lock=!isOwned(kind,it);return '<button class="opt" data-act="pick" data-k="'+kind+'" data-id="'+it.id+'" aria-pressed="'+(sel===it.id)+'">'+(sw?sw(it):'')+'<span>'+esc(it.n)+'</span>'+(lock?'<span class="pr">'+ic('lock',12,2.4)+it.price+'</span>':'')+'</button>'}).join('')+'</div>'}
  if(edTab==='tema')b=opt('theme',THEMES,P.theme,function(t){return '<span class="sw" style="background:'+t.c[0]+';box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)"><span style="position:absolute;left:8px;top:8px;width:50%;height:9px;border-radius:5px;background:'+t.c[1]+'"></span><span style="position:absolute;right:8px;bottom:8px;width:35%;height:9px;border-radius:5px;background:'+t.c[1]+';opacity:.5"></span></span>'});
  if(edTab==='banner')b=opt('banner',BANNERS,P.banner,function(t){return '<span class="sw" style="background:'+({atardecer:'#F97316',citrus:'#FFC890',luna:'#2A1B2E',nubes:'#FFE2CE',estrellas:'#6E6973',primavera:'#EAD9C6',alas:'#F4F0EC',esquinas:'#F4F0E6',imagen:'var(--surface2)'}[t.id])+'"></span>'})+'<button class="btn soft" data-act="pick-banner" style="width:100%">'+ic('image',18)+'Subir imagen o GIF de banner</button>';
  if(edTab==='marco')b=opt('frame',FRAMES,P.frame,function(t){return '<span class="sw" style="display:grid;place-items:center;background:none"><span class="av" style="width:34px;height:34px;background:var(--soft);box-shadow:0 0 0 3px '+(t.id==='ninguno'?'transparent':'var(--accent)')+'"></span></span>'})+'<button class="btn soft" data-act="pick-avatar" style="width:100%">'+ic('camera',18)+'Cambiar foto de perfil</button>'+(P.avatarImg?'<button class="btn soft" data-act="clear-avatar" style="width:100%">Quitar foto</button>':'');
  if(edTab==='deco')b=DECOS.map(function(d){var lock=!isOwned('deco',d);return '<button class="tg" data-act="deco" data-id="'+d.id+'" aria-pressed="'+!!P.decos[d.id]+'"><span>'+esc(d.n)+(lock?' · '+d.price+' naranjas':'')+'</span>'+(lock?ic('lock',16):'<i class="sw2"></i>')+'</button>'}).join('');
  if(edTab==='texto')b='<div class="field"><label for="e-name">Nombre</label><input id="e-name" data-bind="name" value="'+esc(P.name)+'" maxlength="24"></div><div class="field"><label for="e-handle">Usuario</label><input id="e-handle" data-bind="handle" value="'+esc(P.handle)+'" maxlength="20"></div><div class="field"><label for="e-bio">Biografía</label><textarea id="e-bio" data-bind="bio" rows="3" maxlength="120">'+esc(P.bio)+'</textarea></div><div><div class="label" style="margin-bottom:6px">Símbolos</div><div class="symb">'+['✧','♡','⋆','˚','❀','☾','꒰','꒱','♪','ʚ','ɞ'].map(function(s){return '<button type="button" data-act="sym" data-s="'+s+'" aria-label="Insertar '+s+'">'+s+'</button>'}).join('')+'</div></div><div><div class="label" style="margin-bottom:6px">Fuente de la bio</div><div class="opts">'+FONTS.map(function(f){return '<button class="opt" data-act="font" data-id="'+f.id+'" aria-pressed="'+(P.bioFont===f.id)+'" style="font-family:'+f.css+';font-size:16px;font-weight:600">'+f.n+'</button>'}).join('')+'</div></div>';
  if(edTab==='musica')b='<button class="tg" data-act="song-toggle" aria-pressed="'+P.showSong+'"><span>Mostrar música de Spotify</span><i class="sw2"></i></button><div class="field"><label for="e-song">Canción</label><input id="e-song" data-bind="song" value="'+esc(P.song)+'" maxlength="50"></div><div class="field"><label for="e-art">Artista</label><input id="e-art" data-bind="artist" value="'+esc(P.artist)+'" maxlength="40"></div><p class="muted" style="margin:0;font-size:12.5px;line-height:1.45">En la app real esto se conecta a tu cuenta de Spotify. Aquí lo escribes tú.</p>';
  if(edTab==='estado')b='<div class="opts" style="grid-template-columns:1fr 1fr">'+Object.keys(STATUS).map(function(k){return '<button class="opt" data-act="status" data-id="'+k+'" aria-pressed="'+(P.status===k)+'" style="flex-direction:row;gap:8px;min-height:52px"><i style="width:12px;height:12px;border-radius:50%;background:'+STATUS[k].c+';display:block"></i>'+STATUS[k].n+'</button>'}).join('')+'</div><div class="field"><label for="e-act">Estado de actividad</label><input id="e-act" data-bind="activity" value="'+esc(P.activity)+'" maxlength="40" placeholder="Jugando, escuchando, estudiando…"></div><div class="field"><label for="e-games">Juegos que juegas (separados por coma)</label><input id="e-games" data-bind="games" value="'+esc(P.games)+'" maxlength="60"></div>';
  if(edTab==='plantillas')b='<div class="chips" style="margin:0 0 12px;flex-wrap:wrap;overflow:visible">'+[['todos','Todos'],['minimalista','Minimalistas'],['aesthetic','Aesthetic'],['cute','Cute']].map(function(x){return '<button class="chip" data-act="pfilter" data-f="'+x[0]+'" aria-pressed="'+(presetF===x[0])+'">'+x[1]+'</button>'}).join('')+'</div><div class="opts th">'+PRESETS.filter(function(p){return presetF==='todos'||p.tag===presetF}).map(function(p){var cost=presetCost(p);return '<div class="pcard"><div class="pb">'+previewBanner(p.b)+'</div><div class="in"><b style="font-size:15px">'+esc(p.n)+'</b><span class="tg2">'+p.tag+'</span><button class="btn sm" data-act="preset" data-n="'+esc(p.n)+'">'+(cost?ic('lock',14)+cost+' naranjas':'Seleccionar')+'</button></div></div>'}).join('')+'</div>';
  if(edTab==='texto')b+='<div class="field"><label for="e-pron">Pronombres</label><input id="e-pron" data-bind="pron" value="'+esc(P.pron)+'" maxlength="16"></div><div class="field"><label for="e-tags">Gustos (separados por coma)</label><input id="e-tags" data-bind="tags" value="'+esc(P.tags)+'" maxlength="60"></div>';
  b+='<button class="btn" data-act="ai-style" style="width:100%">'+ic('sparkle',18)+'Sugerir estilo con Orange AI</button>';
  $('#ed-body').innerHTML=b;
}
function refreshPrev(){$('#ed-prev').innerHTML=profileCard();songTick();save()}
function buyOrSelect(kind,arr,id){
  var it=find(arr,id);
  if(!isOwned(kind,it)){
    if(coins<it.price){toast('Te faltan '+(it.price-coins)+' naranjas. Reclama recompensas en Rachas.');return false}
    coins-=it.price;owned[kind+':'+id]=true;toast('Desbloqueaste '+it.n);
  }
  return true;
}
var BPAL=['#22A559','#DCF8C6','#2563EB','#DBEAFE','#5B47DB','#E6E0FF','#0C4A7A','#D3E3EF','#C050DC','#F3D9F6','#363636','#D9D9D9','#F97316','#FFD9B0','#EC4899','#FBCFE8'];
function inkFor(hex){var n=parseInt(hex.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255;return (0.299*r+0.587*g+0.114*b)>150?'#2B1204':'#FFFFFF'}
function applyBubbles(){
  [['bubOut','--bout'],['bubIn','--bin']].forEach(function(x){var c=P[x[0]];
    if(c){phone.style.setProperty(x[1],c);phone.style.setProperty(x[1]+'-ink',inkFor(c))}else{phone.style.removeProperty(x[1]);phone.style.removeProperty(x[1]+'-ink')}});
}
function bubbleUI(){
  var sw=function(act,cur){return '<div class="bswa">'+BPAL.map(function(c){return '<button type="button" data-act="'+act+'" data-c="'+c+'" aria-pressed="'+(cur===c)+'" aria-label="Color '+c+'" style="background:'+c+'">'+(cur===c?ic('check',20,3):'')+'</button>'}).join('')+'</div>'};
  return '<div class="card" style="display:flex;flex-direction:column;gap:6px;padding:14px"><div class="m them" style="align-self:flex-start">Hola, ¿cómo estás? <span class="tm">9:41</span></div><div class="m me" style="align-self:flex-end">¡Muy bien! <span class="tm">9:42</span></div></div>'+
  '<div class="label" style="margin:14px 0 8px">Mis mensajes</div>'+sw('bub-out',P.bubOut)+
  '<div class="label" style="margin:14px 0 8px">Mensajes recibidos</div>'+sw('bub-in',P.bubIn)+
  '<button class="btn soft" data-act="bub-auto" style="width:100%;margin-top:12px">Usar colores del tema</button>';
}
function applyTheme(){phone.setAttribute('data-app-theme',P.theme);applyBubbles()}
function rand(a){return a[Math.floor(Math.random()*a.length)]}
function aiStyle(){
  var pool=function(kind,arr){return arr.filter(function(x){return isOwned(kind,x)&&!(kind==='banner'&&x.id==='imagen')})};
  P.banner=rand(pool('banner',BANNERS)).id;P.frame=rand(pool('frame',FRAMES).filter(function(f){return f.id!=='ninguno'})).id;
  var d=pool('deco',DECOS);P.decos={sparkles:false,butterflies:false,hearts:false,flowers:false};d.forEach(function(x){P.decos[x.id]=Math.random()>.35});P.decos.sparkles=true;
  P.bioFont=rand(FONTS).id;applyTheme();
}

/* ---------- Orange AI ---------- */
var AI={uses:6,max:20,msgs:[{f:'them',x:'Hola, soy Orange AI. Puedo crear stickers, fondos de chat, ayudarte a redactar mensajes y diseñar tu perfil.'}]};
function aiRender(){
  $('#ai-uses').textContent='Demo · '+AI.uses+' de '+AI.max+' usos';
  $('#ai-msgs').innerHTML=AI.msgs.map(function(m){return m.html?'<div class="m them" style="max-width:92%">'+m.html+'</div>':'<div class="m '+(m.f==='me'?'me':'them')+'"><span>'+esc(m.x)+'</span></div>'}).join('')+(AI.typing?'<div class="typing"><i></i><i></i><i></i></div>':'');
  var b=$('#ai-msgs');b.scrollTop=b.scrollHeight;
  $('#ai-chips').innerHTML=[['Crear sticker','Hazme un sticker'],['Fondo de chat','Crea un fondo para mi chat'],['Redactar mensaje','Ayúdame a redactar un mensaje'],['Diseñar mi perfil','Diseña mi perfil']].map(function(c){return '<button class="chip" data-act="ai-q" data-q="'+esc(c[1])+'">'+c[0]+'</button>'}).join('');
}
function aiAsk(q){
  q=q.trim();if(!q)return;
  AI.msgs.push({f:'me',x:q});
  if(AI.uses>=AI.max){AI.msgs.push({f:'them',x:'Llegaste al límite de hoy. Vuelve mañana o consigue más usos con tu racha.'});aiRender();return}
  AI.uses++;AI.typing=true;aiRender();
  var l=q.toLowerCase();
  setTimeout(function(){
    AI.typing=false;
    if(/sticker/.test(l)){var a=Math.floor(Math.random()*ST.length),b=(a+1+Math.floor(Math.random()*(ST.length-1)))%ST.length;AI.msgs.push({f:'them',x:'Listo, aquí tienes dos opciones. Toca una para mandarla en tu último chat.'});AI.msgs.push({html:'<div class="row" style="gap:10px">'+[a,b].map(function(i){return '<button data-act="ai-st" data-i="'+i+'" aria-label="Usar sticker '+esc(ST[i].n)+'" style="border:0;background:var(--surface2);border-radius:18px;padding:8px;width:112px">'+ST[i].s.replace('<img ','<img style="width:96px;height:96px;object-fit:contain" ')+'</button>'}).join('')+'</div>'})}
    else if(/fondo/.test(l)){var k=rand(['estrellas','mariposas','corazones']);if(curChat)curChat.bg=k;else if(CHATS[0])CHATS[0].bg=k;AI.msgs.push({f:'them',x:'Puse el fondo de '+k+' en tu chat. Puedes cambiarlo con el botón de imagen dentro de la conversación.'})}
    else if(/perfil|estilo|dise/.test(l)){aiStyle();save();AI.msgs.push({f:'them',x:'Te armé un estilo nuevo: banner '+find(BANNERS,P.banner).n.toLowerCase()+' y marco '+find(FRAMES,P.frame).n.toLowerCase()+'. Míralo en Perfil.'})}
    else if(/redact|mensaje|escrib/.test(l)){AI.msgs.push({f:'them',x:'Borrador: "Hola ♡ pensé en ti hoy y quise saludarte. ¿Nos vemos este viernes?" Si me dices para quién es, lo ajusto.'})}
    else{AI.msgs.push({f:'them',x:'Puedo crear un sticker, un fondo de chat, redactar un mensaje o diseñar tu perfil. ¿Cuál quieres?'})}
    aiRender();
  },reduce?200:900);
}

/* ---------- events ---------- */
$('#msgs').addEventListener('error',function(e){var el=e.target;if(!el||!/^(IMG|VIDEO|AUDIO)$/.test(el.tagName)||el.classList.contains('failed'))return;el.classList.add('failed');var n=document.createElement('div');n.className='mfail';n.textContent='No se pudo mostrar este archivo aquí';el.replaceWith(n)},true);
phone.addEventListener('click',function(e){
  var t=e.target.closest('[data-act],[data-tab]');if(!t)return;
  if(t.hasAttribute('data-tab')){go(t.getAttribute('data-tab'));return}
  var a=t.getAttribute('data-act'),id=t.getAttribute('data-id');
  switch(a){
  case 'start':enterApp('guest-demo');break;
  case 'google':loginWithGoogle();break;
  case 'back':closeLayer();if(cur==='contacto'){go('conv');break}go(cur==='grupo'?'grupos':prevTab);break;
  case 'filter':filter=t.getAttribute('data-f');renderChats();break;
  case 'open-chat':if(sel.length){toggleSel(id);break}openChat(id);break;
  case 'open-archived':showArch=true;renderChats();break;
  case 'close-archived':showArch=false;renderChats();break;
  case 'sel-clear':clearSel();break;
  case 'sel-pin':var sc=selChats(),allp=sc.every(function(c){return c.pinned});if(!allp&&CHATS.filter(function(c){return c.pinned}).length+sc.filter(function(c){return !c.pinned}).length>3){toast('Solo puedes fijar 3 chats');break}sc.forEach(function(c){c.pinned=!allp});toast(allp?'Chat desfijado':'Chat fijado');clearSel();break;
  case 'sel-mute':var sm2=selChats(),allm=sm2.every(function(c){return c.muted});sm2.forEach(function(c){c.muted=!allm});toast(allm?'Notificaciones activadas':'Chat silenciado');clearSel();break;
  case 'sel-arch':var sa=selChats(),alla=sa.every(function(c){return c.archived});sa.forEach(function(c){c.archived=!alla;if(!alla)c.pinned=false});toast(alla?'Chat desarchivado':'Chat archivado');if(showArch&&!CHATS.some(function(c){return c.archived}))showArch=false;clearSel();break;
  case 'sel-del':sheet('<h3><span>¿Eliminar '+(sel.length>1?sel.length+' chats':'chat')+'?</span><button class="ib" data-act="close" aria-label="Cerrar">'+ic('x')+'</button></h3><p class="muted" style="line-height:1.45">Se quitarán de tu lista junto con sus mensajes.</p><div class="row" style="gap:8px;margin-top:14px"><button class="btn soft" data-act="close" style="flex:1">Cancelar</button><button class="btn" data-act="sel-del-ok" style="flex:1;background:#E11D48;color:#fff">Eliminar</button></div>');break;
  case 'sel-del-ok':var ids=sel.slice();CHATS=CHATS.filter(function(c){return ids.indexOf(c.id)<0});closeLayer();toast('Chats eliminados');clearSel();break;
  case 'sel-more':sheet('<h3><span>Más</span><button class="ib" data-act="close" aria-label="Cerrar">'+ic('x')+'</button></h3><button class="crow" data-act="sel-unread">Marcar como no leído</button><button class="crow" data-act="sel-read">Marcar como leído</button><button class="crow" data-act="sel-all">Seleccionar todos</button>');break;
  case 'sel-unread':selChats().forEach(function(c){if(!c.unread)c.unread=1});closeLayer();clearSel();break;
  case 'sel-read':selChats().forEach(function(c){c.unread=0});closeLayer();clearSel();break;
  case 'sel-all':sel=CHATS.filter(function(c){return !!c.archived===showArch}).map(function(c){return c.id});closeLayer();renderChats();break;
  case 'chat-menu':chatMenu();break;
  case 'cm-contact':closeLayer();go('contacto');break;
  case 'cm-search':closeLayer();$('#csearch').hidden=false;$('#cs-q').value='';csHits=[];csPos=-1;$('#cs-n').textContent='';$('#cs-q').focus();break;
  case 'cs-close':csClose();break;
  case 'cs-next':csStep(1);break;
  case 'cs-prev':csStep(-1);break;
  case 'cm-block':closeLayer();var bk2=blockKey(curChat),bi2=P.blocked.indexOf(bk2);if(bi2>-1)P.blocked.splice(bi2,1);else P.blocked.push(bk2);save();updateBlocked();toast(bi2>-1?'Usuario desbloqueado':'Usuario bloqueado');break;
  case 'cm-mute':closeLayer();curChat.muted=!curChat.muted;toast(curChat.muted?'Chat silenciado':'Notificaciones activadas');break;
  case 'cm-more':var cmm=$('#cm-sub');cmm.hidden=!cmm.hidden;break;
  case 'cm-arch':closeLayer();curChat.archived=true;curChat.pinned=false;go('chats');toast('Chat archivado');break;
  case 'c-style':case 'cm-style':styleSheet();break;
  case 'st-pat':curChat.bg=id;curChat.bgImg=null;if(P.bgAllOn){P.bgAll=null;P.bgAllOn=false}save();renderMsgs();styleSheet();break;
  case 'st-img':$('#f-wall').click();break;
  case 'st-rm':curChat.bgImg=null;if(P.bgAllOn){P.bgAll=null;P.bgAllOn=false}save();renderMsgs();styleSheet();break;
  case 'st-all':P.bgAllOn=!P.bgAllOn;P.bgAll=P.bgAllOn?(curChat.bgImg||P.bgAll||null):null;if(P.bgAllOn&&!P.bgAll){P.bgAllOn=false;toast('Primero elige una imagen');}save();renderMsgs();styleSheet();break;
  case 'st-bub':closeLayer();go('ajustes');break;
  case 'story':openStory(+t.getAttribute('data-i'));break;
  case 'story-next':storyNext(+t.getAttribute('data-i'));break;
  case 'close':closeLayer();break;
  case 'notifs':sheet('<h3><span>Notificaciones</span><button class="ib" data-act="close" aria-label="Cerrar">'+ic('x')+'</button></h3>'+emptyBox('bell','Todo al día','No tienes notificaciones nuevas.'));break;
  case 'open-ai':go('ai');aiRender();break;
  case 'tray':var tr=$('#tray');tr.hidden=!tr.hidden;$('#amenu').hidden=true;break;
  case 'new-chat':sheet('<h3><span>Nuevo chat</span><button class="ib" data-act="close" aria-label="Cerrar">'+ic('x')+'</button></h3><form data-form="nchat"><div class="field"><label for="nc-u">Usuario o nombre</label><input id="nc-u" maxlength="30" placeholder="@usuario" autocomplete="off"></div><p class="muted" style="margin:8px 2px 0;font-size:12.5px;line-height:1.45">Puedes hablar con cualquier persona de Orange Chat si conoces su @usuario. La búsqueda real llegará al conectar Supabase.</p><button class="btn" type="submit" style="width:100%;margin-top:16px">Empezar chat</button></form>');setTimeout(function(){var i=$('#nc-u');if(i)i.focus()},50);break;
  case 'sticker-new':$('#f-stk').click();break;
  case 'sk-shape':sk.shape=id;skSheet();break;
  case 'sk-border':sk.border=!sk.border;skSheet();break;
  case 'sk-rm':sk.rm=!sk.rm;skSheet();break;
  case 'sk-save':if(!sk)break;var png=$('#sk-cv').toDataURL('image/png');if(MYST.length>=40){toast('Máximo 40 stickers propios');break}MYST.unshift(png);if(!saveMyst()){MYST.shift();toast('No hay espacio para guardar más stickers');break}closeLayer();trayPack='mine';setTray();$('#tray').hidden=false;toast('Sticker creado');break;
  case 'sticker-my':$('#tray').hidden=true;send({ty:'st',u:MYST[+t.getAttribute('data-i')]});break;
  case 'sticker-del':MYST.splice(+t.getAttribute('data-i'),1);saveMyst();setTray();break;
  case 'contact':go('contacto');break;
  case 'c-msg':go('conv');break;
  case 'c-call':go('conv');openCall(false);break;
  case 'c-video':go('conv');openCall(true);break;
  case 'c-mute':curChat.muted=!curChat.muted;renderContact();toast(curChat.muted?'Chat silenciado':'Notificaciones activadas');break;
  case 'c-bg':curChat.bg=bgOrder[(bgOrder.indexOf(curChat.bg)+1)%bgOrder.length];toast('Fondo: '+curChat.bg);break;
  case 'c-clear':sheet('<h3><span>¿Vaciar chat?</span><button class="ib" data-act="close" aria-label="Cerrar">'+ic('x')+'</button></h3><p class="muted" style="line-height:1.45">Se borrarán todos los mensajes de este chat en tu dispositivo.</p><div class="row" style="gap:8px;margin-top:14px"><button class="btn soft" data-act="close" style="flex:1">Cancelar</button><button class="btn" data-act="c-clear-ok" style="flex:1">Vaciar</button></div>');break;
  case 'c-clear-ok':curChat.msgs=[];curChat.last='';closeLayer();renderContact();renderMsgs();toast('Chat vaciado');break;
  case 'c-block':var bk=blockKey(curChat),bi=P.blocked.indexOf(bk);if(bi>-1){P.blocked.splice(bi,1);toast('Usuario desbloqueado')}else{P.blocked.push(bk);toast('Usuario bloqueado')}save();renderContact();break;
  case 'unblock-chat':var ub=P.blocked.indexOf(blockKey(curChat));if(ub>-1)P.blocked.splice(ub,1);save();updateBlocked();toast('Usuario desbloqueado');break;
  case 'c-report':sheet('<h3><span>Reportar</span><button class="ib" data-act="close" aria-label="Cerrar">'+ic('x')+'</button></h3><div>'+['Spam','Acoso o insultos','Contenido inapropiado','Suplantación de identidad'].map(function(x){return '<button class="crow" data-act="c-report-ok">'+x+'</button>'}).join('')+'</div>');break;
  case 'c-report-ok':closeLayer();toast('Demo: no se ha enviado el reporte');break;
  case 'c-delete':sheet('<h3><span>¿Eliminar chat?</span><button class="ib" data-act="close" aria-label="Cerrar">'+ic('x')+'</button></h3><p class="muted" style="line-height:1.45">Se quitará "'+esc(curChat.name)+'" de tu lista y se borrarán sus mensajes.</p><div class="row" style="gap:8px;margin-top:14px"><button class="btn soft" data-act="close" style="flex:1">Cancelar</button><button class="btn" data-act="c-delete-ok" style="flex:1;background:#DC2626;color:#fff">Eliminar</button></div>');break;
  case 'c-delete-ok':CHATS.splice(CHATS.indexOf(curChat),1);curChat=null;closeLayer();go('chats');toast('Chat eliminado');break;
  case 'bub-out':P.bubOut=t.getAttribute('data-c');applyBubbles();save();renderSettings();break;
  case 'bub-in':P.bubIn=t.getAttribute('data-c');applyBubbles();save();renderSettings();break;
  case 'bub-auto':P.bubOut=null;P.bubIn=null;applyBubbles();save();renderSettings();break;
  case 'rp-cancel':curReply=null;updateReplyBar();break;
  case 'pin-go':var pi=-1;curChat.msgs.forEach(function(m,i){if(m.pin)pi=i});showInChat(pi);break;
  case 'viewer':var vn=t.closest('[data-mi]');if(vn)openViewer(+vn.getAttribute('data-mi'));break;
  case 'vw-close':closeViewer();break;
  case 'vw-menu':var vm=$('#vmenu');if(vm)vm.hidden=!vm.hidden;break;
  case 'vw-star':var sm=curChat.msgs[vwIdx];sm.star=!sm.star;renderMsgs();renderViewer();toast(sm.star?'Mensaje destacado':'Ya no está destacado');break;
  case 'vw-fwd':fwdSheet(curChat.msgs[vwIdx]);break;
  case 'vw-reply':var rmm=curChat.msgs[vwIdx];closeViewer();startReply(rmm);break;
  case 'vw-show':var si=vwIdx;closeViewer();showInChat(si);break;
  case 'vw-all':var ai=vwIdx;allFiles();break;
  case 'vw-share':shareMsg(curChat.msgs[vwIdx]);break;
  case 'vw-save':saveMsg(curChat.msgs[vwIdx]);break;
  case 'vw-sticker':makeStickerFrom(curChat.msgs[vwIdx]);break;
  case 'vw-edit':editImg(curChat.msgs[vwIdx]);break;
  case 'vw-del':askDel(vwIdx,true);break;
  case 'open-all':closeLayer();openViewer(+t.getAttribute('data-i'));break;
  case 'mm-react':var rm=curChat.msgs[menuIdx],em=t.getAttribute('data-e');rm.rx=rm.rx===em?null:em;closeLayer();renderMsgs();break;
  case 'mm-more':var xb=$('#rbar2');xb.hidden=!xb.hidden;break;
  case 'mm-reply':var m1=curChat.msgs[menuIdx];closeLayer();startReply(m1);break;
  case 'mm-fwd':fwdSheet(curChat.msgs[menuIdx]);break;
  case 'mm-copy':var m2=curChat.msgs[menuIdx];closeLayer();if(m2.x)copy(m2.x,'Mensaje copiado');else toast('Solo se pueden copiar mensajes de texto');break;
  case 'mm-star':var m3=curChat.msgs[menuIdx];m3.star=!m3.star;closeLayer();renderMsgs();toast(m3.star?'Mensaje destacado':'Ya no está destacado');break;
  case 'mm-pin':var m4=curChat.msgs[menuIdx],was=m4.pin;curChat.msgs.forEach(function(x){x.pin=false});m4.pin=!was;closeLayer();renderMsgs();toast(was?'Mensaje desfijado':'Mensaje fijado');break;
  case 'mm-report':closeLayer();toast('Demo: no se ha enviado el reporte');break;
  case 'mm-del':askDel(menuIdx,false);break;
  case 'del-ok':var di=+t.getAttribute('data-i');curChat.msgs.splice(di,1);closeLayer();closeViewer();renderMsgs();toast('Mensaje eliminado');break;
  case 'fwd-to':var tg=CHATS.filter(function(c){return c.id===id})[0],fm=curChat.msgs[fwdIdx];if(tg&&fm){var cp=Object.assign({},fm);['id','_el','_sig','q','rx','star','pin'].forEach(function(k){delete cp[k]});cp.f='me';cp.t=now();cp.fw=true;tg.msgs.push(cp);tg.last=msgLabel(cp);tg.time=cp.t;toast('Reenviado a '+tg.name)}closeLayer();break;
  case 'ed-rot':ed.rot=(ed.rot+90)%360;edDraw();break;
  case 'ed-flip':ed.flip=!ed.flip;edDraw();break;
  case 'ed-bw':ed.bw=!ed.bw;edDraw();break;
  case 'ed-send':var eu=$('#ed-cv').toDataURL('image/jpeg',.88);closeLayer();send({ty:'img',u:eu,nm:'editada.jpg',sz:Math.round(eu.length*.75),mime:'image/jpeg'});break;
  case 'tray-pack':trayPack=id;setTray();break;
  case 'sticker':$('#tray').hidden=true;send({ty:'st',s:+t.getAttribute('data-i')});break;
  case 'voice':case 'rec-start':startRec();break;
  case 'rec-cancel':stopRec(false);break;
  case 'rec-send':stopRec(true);break;
  case 'attach':var am=$('#amenu');am.hidden=!am.hidden;$('#tray').hidden=true;break;
  case 'pick-att':$('#amenu').hidden=true;$('#'+t.getAttribute('data-i')).click();break;
  case 'view':$('#layers').innerHTML='<div class="layer"><div class="bd" data-act="close"></div><img class="lb" src="'+t.getAttribute('data-u')+'" alt="Foto"></div>';break;
  case 'play':var pu=t.getAttribute('data-u');if(!pu){toast('Reproduciendo nota de voz');break}if(vAud&&vAud.src===pu&&!vAud.paused){vAud.pause();break}if(vAud)vAud.pause();vAud=new Audio(pu);vAud.play();break;
  case 'bg':curChat.bg=bgOrder[(bgOrder.indexOf(curChat.bg)+1)%bgOrder.length];renderMsgs();toast('Fondo: '+curChat.bg);break;
  case 'call-voice':openCall(false);break;
  case 'call-video':openCall(true);break;
  case 'ctoggle':t.setAttribute('aria-pressed',t.getAttribute('aria-pressed')==='true'?'false':'true');break;
  case 'hang':closeLayer();toast('Llamada finalizada');break;
  case 'open-group':openGroup(id);break;
  case 'join-room':toast('Entraste a la sala de música');break;
  case 'copy':copy(t.getAttribute('data-t'),'Código copiado');break;
  case 'channel':toast('Entrando a #'+t.getAttribute('data-n'));break;
  case 'role':var m=curGroup.mem[+t.getAttribute('data-i')];var rs=['Miembro','Mod','Admin'];m[1]=rs[(rs.indexOf(m[1])+1)%3];renderGroup();break;
  case 'new-group':sheet('<h3><span>Nueva comunidad</span><button class="ib" data-act="close" aria-label="Cerrar">'+ic('x')+'</button></h3><div class="field"><label for="gn">Nombre</label><input id="gn" maxlength="28" placeholder="Mi comunidad"></div><button class="btn" data-act="make-group" style="width:100%;margin-top:16px">Crear comunidad</button>');break;
  case 'make-group':var nm=($('#gn').value||'').trim();if(!nm){toast('Ponle un nombre');break}var cc=rand(SW);GROUPS.push({id:'g'+Date.now(),n:nm,m:1,bg:cc[0],ink:cc[1],ic:'users',code:(nm.slice(0,4).toUpperCase().replace(/[^A-Z0-9]/g,'X')+'-'+Math.random().toString(36).slice(2,6).toUpperCase()),ch:['general'],mem:[['Tú','Admin']]});closeLayer();renderGroups();toast('Comunidad creada');break;
  case 'new-moment':composer();break;
  case 'msw':pend.bg=SW[+t.getAttribute('data-i')][0];pend.ink=SW[+t.getAttribute('data-i')][1];$$('#msw button').forEach(function(b){b.setAttribute('aria-pressed',b===t)});break;
  case 'pick-moment':$('#f-moment').click();break;
  case 'post-moment':var tx=($('#mtx').value||'').trim();if(!tx&&!pend.img){toast('Escribe algo o agrega una foto');break}MOM.unshift({id:Date.now(),who:'Tú',c:0,txt:tx||'Mi momento',bg:pend.bg,ink:pend.ink,img:pend.img,h:24,r:{heart:0,fire:0,laugh:0},mine:{}});closeLayer();go('momentos');toast('Momento publicado');break;
  case 'react':var mo=MOM.filter(function(x){return String(x.id)===id})[0],k=t.getAttribute('data-k');mo.mine[k]=!mo.mine[k];mo.r[k]+=mo.mine[k]?1:-1;renderMoments();break;
  case 'keep':R.week[6]=true;R.days++;if(R.days>R.best)R.best=R.days;save();renderRachas();toast('Racha mantenida');break;
  case 'next-day':if(!R.week[6]){toast('Primero mantén la racha de hoy');break}R.week=R.week.slice(1).concat([false]);save();renderRachas();toast('Pasó un día (demo)');break;
  case 'claim':var rw=REW[+t.getAttribute('data-i')];claimed[+t.getAttribute('data-i')]=true;if(rw.coins)coins+=rw.coins;if(rw.item)owned[rw.item]=true;save();renderRachas();toast('Ganaste: '+rw.t);break;
  case 'invite-friend':copy('ORANGE-RACHA-'+Math.random().toString(36).slice(2,6).toUpperCase(),'Código de invitación copiado');break;
  case 'ptab':pfTab=t.getAttribute('data-t');renderProfile();break;
  case 'like-post':P._liked=!P._liked;renderProfile();break;
  case 'share':copy('orangechat.app/@'+P.handle,'Enlace de tu perfil copiado');break;
  case 'edit':go('editor');break;
  case 'ed-done':save();go('perfil');break;
  case 'etab':edTab=t.getAttribute('data-t');renderEditor();break;
  case 'pick':var kd=t.getAttribute('data-k');var map={theme:[THEMES,'theme'],banner:[BANNERS,'banner'],frame:[FRAMES,'frame']}[kd];if(buyOrSelect(kd,map[0],id)){P[map[1]]=id;if(kd==='theme')applyTheme();if(kd==='banner'&&id==='imagen'&&!P.bannerImg){$('#f-banner').click()}}save();renderEditor();break;
  case 'deco':var d=find(DECOS,id);if(buyOrSelect('deco',DECOS,id)){P.decos[id]=!P.decos[id]}save();renderEditor();break;
  case 'font':P.bioFont=id;save();renderEditor();break;
  case 'sym':var ta=$('#e-bio');if(ta){var s0=ta.selectionStart==null?ta.value.length:ta.selectionStart;ta.value=ta.value.slice(0,s0)+t.getAttribute('data-s')+ta.value.slice(ta.selectionEnd==null?s0:ta.selectionEnd);P.bio=ta.value;ta.focus();var pos=s0+t.getAttribute('data-s').length;ta.setSelectionRange(pos,pos);refreshPrev()}break;
  case 'song-toggle':P.showSong=!P.showSong;save();renderEditor();break;
  case 'status':P.status=id;save();renderEditor();break;
  case 'pick-banner':$('#f-banner').click();break;
  case 'pick-avatar':$('#f-avatar').click();break;
  case 'clear-avatar':P.avatarImg=null;save();renderEditor();break;
  case 'settings':go('ajustes');break;
  case 'theme-set':P.theme=id;applyTheme();save();renderSettings();break;
  case 'set-toggle':var kk=t.getAttribute('data-k');P[kk]=!(P[kk]!==false);save();renderSettings();break;
  case 'call-perm':P.callPerm=id;save();renderSettings();break;
  case 'unblock':P.blocked.splice(+t.getAttribute('data-i'),1);save();renderSettings();toast('Usuario desbloqueado');break;
  case 'logout':try{localStorage.removeItem('orangechat.session')}catch(e){}$('#splash').hidden=false;break;
  case 'song-play':toast('Reproduciendo en Spotify');break;
  case 'pfilter':presetF=t.getAttribute('data-f');renderEditor();break;
  case 'preset':applyPreset(PRESETS.filter(function(p){return p.n===t.getAttribute('data-n')})[0]);break;
  case 'ai-style':aiStyle();save();renderEditor();toast('Orange AI armó un estilo nuevo');break;
  case 'ai-q':aiAsk(t.getAttribute('data-q'));break;
  case 'ai-st':var chat=curChat||CHATS[0];if(!chat){toast('Abre un chat para enviar el sticker');break}chat.msgs.push({f:'me',ty:'st',s:+t.getAttribute('data-i'),t:now()});chat.last='Enviaste un sticker';toast('Sticker enviado a '+chat.name);break;
  }
});
phone.addEventListener('input',function(e){if(e.target.id==='cs-q'){csRun(e.target.value);return}if(e.target.id==='sk-tx'&&sk){sk.text=e.target.value;skDraw();return}
  var t=e.target;
  if(t.id==='q'){query=t.value.trim().toLowerCase();renderChats();return}
  var b=t.getAttribute&&t.getAttribute('data-bind');
  if(b){P[b]=t.value;if(b==='handle')P.handle=t.value.replace(/\s/g,'');refreshPrev()}
});
$('#cform').addEventListener('submit',function(e){e.preventDefault();var i=$('#cin'),v=i.value.trim();if(!v)return;i.value='';send({x:v})});
$('#aform').addEventListener('submit',function(e){e.preventDefault();var i=$('#ain'),v=i.value;i.value='';aiAsk(v)});
['f-gal','f-cam','f-vid','f-aud','f-doc'].forEach(function(id){$('#'+id).addEventListener('change',function(e){Array.prototype.forEach.call(e.target.files,attachFile);e.target.value=''})});
$('#f-wall').addEventListener('change',function(e){var f=e.target.files[0];e.target.value='';if(!f||!curChat)return;readImg(f,1000,function(u){curChat.bgImg=u;if(P.bgAllOn)P.bgAll=u;save();renderMsgs();styleSheet();toast('Fondo actualizado')})});
$('#f-stk').addEventListener('change',function(e){var f=e.target.files[0];e.target.value='';if(!f)return;var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){sk={img:im,shape:'orig',border:true,rm:false,text:''};skSheet()};im.onerror=function(){toast('No pude leer esa imagen')};im.src=fr.result};fr.readAsDataURL(f)});
$('#f-banner').addEventListener('change',function(e){readImg(e.target.files[0],900,function(u){P.bannerImg=u;P.banner='imagen';save();if(cur==='editor')renderEditor();toast('Banner actualizado')});e.target.value=''});
$('#f-avatar').addEventListener('change',function(e){readImg(e.target.files[0],320,function(u){P.avatarImg=u;save();if(cur==='editor')renderEditor();toast('Foto actualizada')});e.target.value=''});
$('#f-moment').addEventListener('change',function(e){readImg(e.target.files[0],700,function(u){pend.img=u;var m=$('#mimg');if(m)m.textContent='Foto lista'});e.target.value=''});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if($('#layers').innerHTML){closeLayer()}}});

/* ---------- boot ---------- */
document.addEventListener('submit',function(e){var nf=e.target.closest&&e.target.closest('[data-form=nchat]');if(nf){e.preventDefault();var raw=($('#nc-u').value||'').trim().replace(/^@+/,'');if(!raw){toast('Escribe un usuario');return}var nm='@'+raw,ex=CHATS.filter(function(c){return c.name.toLowerCase()===nm.toLowerCase()})[0];if(ex)ex.archived=false;if(!ex){ex={id:'u'+Date.now(),name:nm,kind:'amigo',st:'online',nost:true,last:'Chat nuevo',time:now(),unread:0,c:CHATS.length%6,msgs:[]};CHATS.unshift(ex)}closeLayer();go('chats');openChat(ex.id);return}var f=e.target.closest&&e.target.closest('[data-form=mail]');if(!f)return;e.preventDefault();var v=$('#lg-mail').value.trim();if(!/^\S+@\S+\.\S+$/.test(v)){toast('Escribe un correo válido');return}enterApp('email-demo')});
/* ---------- auth (Supabase, listo para conectar) ---------- */
var SUPABASE_URL=window.OrangeConfig.supabaseUrl,SUPABASE_ANON_KEY=window.OrangeConfig.supabaseAnonKey;
function enterApp(who){try{localStorage.setItem('orangechat.session',who||'demo')}catch(e){}$('#splash').hidden=true;go('chats');toast('Bienvenida a Orange Chat')}
function loginWithGoogle(){
  if(!SUPABASE_URL||!window.supabase){toast('Modo demo: conecta Supabase para usar Google de verdad');enterApp('google-demo');return}
  var sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
  sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:new URL('.',window.location.href).href}}).then(function(r){if(r.error)toast('No se pudo iniciar sesión')});
}
try{if(localStorage.getItem('orangechat.session'))$('#splash').hidden=true}catch(e){}
fillIcons(document);buildTabs();setTray();
applyTheme();
go('chats');
applyBubbles();
})();
