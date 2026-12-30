(function(){
'use strict';
var THEMES=[{id:'naranja',n:'Naranja',c:['#FFF3EA','#F97316','#FFFBF7']},{id:'gris',n:'Blanco y gris',c:['#F4F4F6','#9CA3AF','#FFFFFF']},{id:'rosa',n:'Rosa y blanco',c:['#FFF5F9','#F9A8D4','#FFFFFF']},{id:'azul',n:'Azul y blanco',c:['#F2F8FF','#93C5FD','#FFFFFF']},{id:'oscuro',n:'Modo oscuro',c:['#17120F','#F97316','#211B17']}];
// Legacy IDs stay stable so already unlocked banners and frames are retained.
var BANNERS=[
  {id:'atardecer',n:'Cobre',background:'linear-gradient(125deg,#9b3915,#ed8748)'},
  {id:'citrus',n:'Mandarina',background:'linear-gradient(125deg,#f97316,#f9c49a)'},
  {id:'luna',n:'Grafito',background:'linear-gradient(130deg,#232326,#424144)'},
  {id:'nubes',n:'Arena',price:40,background:'linear-gradient(130deg,#e3c7ac,#f6e8db)'},
  {id:'estrellas',n:'Pizarra',price:40,background:'linear-gradient(130deg,#454b57,#8c94a4)'},
  {id:'primavera',n:'Salvia',price:50,background:'linear-gradient(130deg,#829a87,#c9d6bb)'},
  {id:'esquinas',n:'Azul humo',price:50,background:'linear-gradient(130deg,#75899b,#bfcdd6)'},
  {id:'alas',n:'Marfil',price:60,background:'linear-gradient(130deg,#e9e1d6,#fbf7ef)'},
  {id:'imagen',n:'Mi imagen',background:'var(--surface2)'}
];
var PRESETS=[
  {n:'Mandarina',tag:'cálido',b:'citrus',f:'ninguno',font:'Plus Jakarta Sans'},
  {n:'Grafito',tag:'neutro',b:'luna',f:'estrellas',font:'Plus Jakarta Sans'},
  {n:'Salvia',tag:'suave',b:'primavera',f:'ninguno',font:'Plus Jakarta Sans'},
  {n:'Pizarra',tag:'neutro',b:'estrellas',f:'estrellas',font:'Space Grotesk'},
  {n:'Arena',tag:'cálido',b:'nubes',f:'ninguno',font:'Plus Jakarta Sans'},
  {n:'Marfil',tag:'suave',b:'alas',f:'alas',font:'Playfair'},
  {n:'Azul humo',tag:'suave',b:'esquinas',f:'mariposas',font:'Plus Jakarta Sans'}
];
var FRAMES=[
  {id:'ninguno',n:'Sin marco',ring:'transparent'},
  {id:'naranja',n:'Naranja',ring:'#F97316'},
  {id:'estrellas',n:'Grafito',ring:'#77767d'},
  {id:'flores',n:'Rosa',price:40,ring:'#D7A2B4'},
  {id:'mariposas',n:'Azul',price:40,ring:'#87A6C5'},
  {id:'alas',n:'Marfil',price:80,ring:'#E5DCCF'}
];
var FONTS=[{id:'Plus Jakarta Sans',n:'Clásica',css:"'Plus Jakarta Sans',sans-serif"},{id:'Pacifico',n:'Pacifico',css:"'Pacifico',cursive"},{id:'Fredoka',n:'Fredoka',css:"'Fredoka',sans-serif"},{id:'Caveat',n:'Caveat',css:"'Caveat',cursive"},{id:'Playfair',n:'Elegante',css:"'Playfair Display',serif"},{id:'Space Grotesk',n:'Space',css:"'Space Grotesk',sans-serif"}];
var STATUS={online:{n:'En línea',c:'#22C55E'},away:{n:'Ausente',c:'#F59E0B'},busy:{n:'Ocupado',c:'#EF4444'},invisible:{n:'Invisible',c:'#9CA3AF'}};

window.OrangeCatalog={THEMES,BANNERS,PRESETS,FRAMES,FONTS,STATUS};
})();
