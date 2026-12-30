(function(){
'use strict';
var IC={
chat:'<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z"/>',
users:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 2.7-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.2c2.7.2 4.5 2 4.5 4.8"/>',
camera:'<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/>',
flame:'<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.3 2-4.3 0 1.8.8 2.6 1.6 2.6C10.5 8 11 5.5 12 3z"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
back:'<path d="M15 5l-7 7 7 7"/>',
phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
video:'<rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10l5-3v10l-5-3"/>',
send:'<path d="M4 12l16-8-6 16-2.5-6.5z"/>',
smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14c1 1.5 2.3 2 4 2s3-.5 4-2M9 9.5h.01M15 9.5h.01"/>',
sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
bell:'<path d="M6 17v-6a6 6 0 0 1 12 0v6l2 2H4z"/><path d="M10 21h4"/>',
pencil:'<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 7l3 3"/>',
copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',
check:'<path d="M5 12l5 5 9-10"/>',
lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',
hash:'<path d="M5 9h14M5 15h14M10 4L8 20M16 4l-2 16"/>',
image:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="11" r="2"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
heart:'<path d="M12 21s-8-5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6-8 11-8 11z"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
speaker:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/>',
userplus:'<circle cx="9" cy="8" r="4"/><path d="M2 20c0-4 3-6 7-6M18 8v6M15 11h6"/>',
note:'<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
game:'<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 11v4M6 13h4M16 12h.01M18 14h.01"/>',
palette:'<path d="M12 3a9 9 0 1 0 0 18c1.7 0 2-1.2 1.4-2.2-.6-1 .1-2.3 1.3-2.3H17a4 4 0 0 0 4-4c0-5-4-9.5-9-9.5z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/>',
gift:'<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M12 9v11M3 13h18M12 9c-2-4-6-4-6-1.5S9 9 12 9zm0 0c2-4 6-4 6-1.5S15 9 12 9z"/>',
play:'<path d="M8 5v14l11-7z" fill="currentColor"/>',
star:'<path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/>'
};
IC.gear='<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>';
IC.clip='<path d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l9-9a3.7 3.7 0 0 1 5.2 5.2l-9 9a1.8 1.8 0 0 1-2.6-2.6l8.2-8.2"/>';
IC.file='<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>';
IC.download='<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>';
IC.headphones='<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/>';
IC.reply='<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 6 6v3"/>';
IC.fwd='<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0-6 6v3"/>';
IC.pin='<path d="M12 17v5M8 3h8l-1 7 3 3v2H6v-2l3-3z"/>';
IC.dots='<circle cx="12" cy="5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/>';
IC.trash='<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>';
IC.warn='<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>';
IC.starO='<path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/>';
IC.archive='<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M12 12v5M9.5 14.5L12 17l2.5-2.5"/>';
IC.bellOff='<path d="M6 8a6 6 0 0 1 9.5-4.9M18 8c0 5 2 6 2 7H8M10 20a2 2 0 0 0 4 0M3 3l18 18"/>';
IC.shield='<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/>';
IC.crown='<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>';
function ic(n,s,sw){s=s||22;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[n]+'</svg>'}
var SPARK='M12 1c.9 6.4 3.6 9.1 11 11-7.4 1.9-10.1 4.6-11 11-.9-6.4-3.6-9.1-11-11 7.4-1.9 10.1-4.6 11-11z';
var HEART='M12 21s-8-5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6-8 11-8 11z';
var STAR='M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z';
var WING='M12 12C9 4 3 3 2 6c-1 3 2 6 6 6-3 0-6 2-5 5 1 3 7 2 9-5z';
function logoOld(s){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 64 64" role="img" aria-label="Orange Chat"><ellipse cx="32" cy="38" rx="24" ry="21.5" fill="#F97316"/><path d="M31 16c0-6 2-9 6-12 0 6 3 8 8 8-4 2-8 3-14 4z" fill="#4D7C0F"/><path d="M15 31c2-6 7-10 13-11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="25" cy="39" r="2.8" fill="#2B1204"/><circle cx="39" cy="39" r="2.8" fill="#2B1204"/><circle cx="20" cy="45" r="3.2" fill="#FFB4B4"/><circle cx="44" cy="45" r="3.2" fill="#FFB4B4"/><path d="M28 46q4 4 8 0" fill="none" stroke="#2B1204" stroke-width="2.2" stroke-linecap="round"/></svg>'}
function robotOld(s){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 64 64" role="img" aria-label="Orange AI"><rect width="64" height="64" rx="18" fill="#FFF4CC"/><line x1="32" y1="9" x2="32" y2="17" stroke="#D9694F" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="8" r="3.5" fill="#D9694F"/><rect x="11" y="16" width="42" height="34" rx="12" fill="#E8836B"/><rect x="17" y="22" width="30" height="19" rx="7" fill="#fff"/><circle cx="26" cy="30" r="2.4" fill="#2B1204"/><circle cx="38" cy="30" r="2.4" fill="#2B1204"/><path d="M28 35q4 3 8 0" fill="none" stroke="#2B1204" stroke-width="2" stroke-linecap="round"/><rect x="19" y="47" width="8" height="10" rx="4" fill="#D9694F"/><rect x="37" y="47" width="8" height="10" rx="4" fill="#D9694F"/></svg>'}
function logo(s){return '<img src="app-icon.png" alt="Orange Chat" width="'+s+'" height="'+s+'" style="display:block;border-radius:24%;box-shadow:0 4px 14px rgba(194,65,12,.25)">'}
function robot(s){return '<img src="ai-icon.png" alt="Orange AI" width="'+s+'" height="'+s+'" style="display:block;border-radius:30%;background:#fff;object-fit:cover">'}
function wrap(inner){return '<svg viewBox="0 0 64 64" role="img" aria-label="Sticker">'+inner+'</svg>'}
var PACKS=[{id:'orange-bot',n:'Orange Bot'},{id:'mewrange',n:'Mewrange'}];
var SFILES=['01-hola.png', '02-que-dices.png', '03-gracias.png', '04-amor.png', '05-triste.png', '06-buenas-noches.png', '07-sorpresa.png', '08-genial.png', '09-enojo.png', '10-llorando.png', '11-celular.png', '12-escondido.png', '13-te-quiero.png', '14-cansado.png', '15-vamos.png', '16-silencio.png'];
var SNAMES=['Hola', '¿Qué dices?', 'Gracias', 'Amor', 'Triste', 'Buenas noches', 'Sorpresa', 'Genial', 'Enojo', 'Llorando', 'Celular', 'Escondido', 'Te quiero', 'Cansado', 'Vamos', 'Silencio'];
var ST=[];PACKS.forEach(function(pk){SFILES.forEach(function(f,i){ST.push({pk:pk.id,n:pk.n+' · '+SNAMES[i],s:'<img src="stickers/'+pk.id+'/'+f+'" alt="'+SNAMES[i]+'" loading="lazy">'})})});


window.OrangeVisuals={ic,SPARK,HEART,STAR,WING,logo,robot,wrap,PACKS,ST};
})();
