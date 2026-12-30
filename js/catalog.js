(function(){
'use strict';
var THEMES=[{id:'naranja',n:'Naranja',c:['#FFF3EA','#F97316','#FFFBF7']},{id:'gris',n:'Blanco y gris',c:['#F4F4F6','#9CA3AF','#FFFFFF']},{id:'rosa',n:'Rosa y blanco',c:['#FFF5F9','#F9A8D4','#FFFFFF']},{id:'azul',n:'Azul y blanco',c:['#F2F8FF','#93C5FD','#FFFFFF']},{id:'oscuro',n:'Modo oscuro',c:['#17120F','#F97316','#211B17']}];
var BANNERS=[{id:'atardecer',n:'Atardecer'},{id:'citrus',n:'Cítricos'},{id:'luna',n:'Luna'},{id:'nubes',n:'Nubes',price:40},{id:'estrellas',n:'Estrellas',price:40},{id:'primavera',n:'Primavera',price:50},{id:'esquinas',n:'Esquinas',price:50},{id:'alas',n:'Alas',price:60},{id:'imagen',n:'Mi imagen'}];
var PRESETS=[
{n:'Cítricos',tag:'aesthetic',b:'citrus',f:'naranja',d:['sparkles','butterflies'],font:'Pacifico'},
{n:'Ángel',tag:'minimalista',b:'alas',f:'alas',d:['sparkles'],font:'Playfair'},
{n:'Primavera',tag:'aesthetic',b:'primavera',f:'flores',d:['flowers','sparkles'],font:'Caveat'},
{n:'Noche de estrellas',tag:'aesthetic',b:'estrellas',f:'estrellas',d:['sparkles'],font:'Space Grotesk'},
{n:'Nubes',tag:'cute',b:'nubes',f:'mariposas',d:['hearts','butterflies'],font:'Fredoka'},
{n:'Luna',tag:'cute',b:'luna',f:'estrellas',d:['sparkles','butterflies'],font:'Plus Jakarta Sans'},
{n:'Esquinas',tag:'minimalista',b:'esquinas',f:'naranja',d:['sparkles'],font:'Plus Jakarta Sans'}
];
var FRAMES=[{id:'ninguno',n:'Sin marco'},{id:'naranja',n:'Naranja'},{id:'estrellas',n:'Estrellas'},{id:'flores',n:'Flores',price:40},{id:'mariposas',n:'Mariposas',price:40},{id:'alas',n:'Alas',price:80}];
var DECOS=[{id:'sparkles',n:'Destellos'},{id:'butterflies',n:'Mariposas'},{id:'hearts',n:'Corazones',price:30},{id:'flowers',n:'Flores',price:30}];
var FONTS=[{id:'Plus Jakarta Sans',n:'Clásica',css:"'Plus Jakarta Sans',sans-serif"},{id:'Pacifico',n:'Pacifico',css:"'Pacifico',cursive"},{id:'Fredoka',n:'Fredoka',css:"'Fredoka',sans-serif"},{id:'Caveat',n:'Caveat',css:"'Caveat',cursive"},{id:'Playfair',n:'Elegante',css:"'Playfair Display',serif"},{id:'Space Grotesk',n:'Space',css:"'Space Grotesk',sans-serif"}];
var STATUS={online:{n:'En línea',c:'#22C55E'},away:{n:'Ausente',c:'#F59E0B'},busy:{n:'Ocupado',c:'#EF4444'},invisible:{n:'Invisible',c:'#9CA3AF'}};

window.OrangeCatalog={THEMES,BANNERS,PRESETS,FRAMES,DECOS,FONTS,STATUS};
})();
