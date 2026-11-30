// @ts-check
// NutriTrack – Einkaufszettel (v0.233)
// Klassisches Script, kein Modul. Exportiert window.NTShop und greift direkt auf
// die globalen Helfer aus index.html zu (S, saveS, openOv, closeOv, esc,
// showToast, PROJECT_WORKER_BASE, recipes, customFoods).
//
// Zwei Geräte einer Familie halten den Zettel synchron – gleiche Mechanik wie
// das Baby-Tagebuch (js/baby.js), aber mit EIGENEM Raum und EIGENEM Schlüssel:
// Wer den Einkaufszettel teilt, gibt damit nicht das Baby-Tagebuch frei.
//
// Daten liegen in S.shopList (eigener Schlüssel, NICHT in S.days) – sonst würde
// compressOldDays() sie mit den Mahlzeiten wegräumen. S wird komplett gesichert
// (backupState), der Zettel ist damit automatisch Teil jedes Backups.
(function(){
'use strict';

// ── Kategorien = Gänge im Laden. Reihenfolge bestimmt die Sortierung. ──
var BUILTIN=[
  {id:'obst',     ic:'🥦', label:'Obst & Gemüse'},
  {id:'brot',     ic:'🥖', label:'Brot & Backwaren'},
  {id:'milch',    ic:'🧀', label:'Milch, Käse & Eier'},
  {id:'fleisch',  ic:'🥩', label:'Fleisch & Fisch'},
  {id:'vorrat',   ic:'🥫', label:'Vorrat & Trockenes'},
  {id:'tk',       ic:'🧊', label:'Tiefkühl'},
  {id:'suess',    ic:'🍫', label:'Süßes & Snacks'},
  {id:'getraenke',ic:'🥤', label:'Getränke'},
  {id:'haushalt', ic:'🧻', label:'Haushalt & Drogerie'},
  {id:'baby',     ic:'🍼', label:'Baby'},
  {id:'sonst',    ic:'🛒', label:'Sonstiges'}
];
var SONST={id:'sonst',ic:'🛒',label:'Sonstiges'};

// ── Eigene Kategorien (v0.245) ────────────────────────────────────────────
// Liegen in S.shopCats und laufen ueber denselben verschluesselten Kanal wie
// die Artikel (Record-ID mit Praefix `cat:`), damit ein zweites Geraet nicht
// Artikel in einer Kategorie sieht, die es nicht kennt.
//   {id:'u…', ic:'🍺', label:'Getränkemarkt', pos:<n>, rev:<n>, _sy:<n>}
// Die ID bekommt das Praefix `u`, damit sie nie mit einer eingebauten kollidiert
// — auch dann nicht, wenn spaeter eine eingebaute dazukommt.
var CAT_PREFIX='cat:';
function customCats(){
  if(!Array.isArray(S.shopCats))S.shopCats=[];
  return S.shopCats;
}
function sortedCustom(){
  return customCats().slice().sort(function(a,b){return (a.pos||0)-(b.pos||0);});
}
// Reihenfolge = Gaenge im Laden. Die eingebauten zuerst, dann die eigenen,
// „Sonstiges" bleibt der Auffangkorb ganz am Ende — dorthin faellt auch alles,
// dessen Kategorie geloescht wurde oder (bei zwei Geraeten) noch nicht
// angekommen ist.
function allCats(){
  var fixed=BUILTIN.filter(function(c){return c.id!=='sonst';});
  return fixed.concat(sortedCustom(),[SONST]);
}
function cat(id){
  var a=allCats();
  for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];
  return SONST;
}
function catOrder(id){
  var a=allCats();
  for(var i=0;i<a.length;i++)if(a[i].id===id)return i;
  return a.length;
}
function catById(id){
  var a=customCats();
  for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];
  return null;
}

// ── Artikel-Katalog für die Kachel-Auswahl (ein Tipp = auf dem Zettel) ──
// Bewusst als kompakte Liste `[Name, Symbol, Kategorie]` gehalten: Der Katalog
// dient nur der schnellen Auswahl und der Kategorie-Erkennung bei Freitext.
var CATALOG=[
  ['Äpfel','🍎','obst'],['Bananen','🍌','obst'],['Birnen','🍐','obst'],['Orangen','🍊','obst'],
  ['Zitronen','🍋','obst'],['Trauben','🍇','obst'],['Erdbeeren','🍓','obst'],['Heidelbeeren','🫐','obst'],
  ['Melone','🍉','obst'],['Avocado','🥑','obst'],['Tomaten','🍅','obst'],['Gurke','🥒','obst'],
  ['Paprika','🫑','obst'],['Salat','🥬','obst'],['Spinat','🥬','obst'],['Möhren','🥕','obst'],
  ['Kartoffeln','🥔','obst'],['Zwiebeln','🧅','obst'],['Knoblauch','🧄','obst'],['Brokkoli','🥦','obst'],
  ['Blumenkohl','🥦','obst'],['Zucchini','🥒','obst'],['Champignons','🍄','obst'],['Lauch','🥬','obst'],
  ['Ingwer','🫚','obst'],['Kräuter','🌿','obst'],['Mais','🌽','obst'],['Kürbis','🎃','obst'],

  ['Brot','🍞','brot'],['Brötchen','🥐','brot'],['Toast','🍞','brot'],['Vollkornbrot','🍞','brot'],
  ['Baguette','🥖','brot'],['Croissants','🥐','brot'],['Knäckebrot','🍘','brot'],['Wraps','🌯','brot'],

  ['Milch','🥛','milch'],['Butter','🧈','milch'],['Käse','🧀','milch'],['Frischkäse','🧀','milch'],
  ['Joghurt','🥣','milch'],['Quark','🥣','milch'],['Sahne','🥛','milch'],['Schmand','🥣','milch'],
  ['Eier','🥚','milch'],['Mozzarella','🧀','milch'],['Parmesan','🧀','milch'],['Feta','🧀','milch'],
  ['Hafermilch','🥛','milch'],['Skyr','🥣','milch'],

  ['Hähnchen','🍗','fleisch'],['Hackfleisch','🥩','fleisch'],['Rindfleisch','🥩','fleisch'],
  ['Schweinefleisch','🥩','fleisch'],['Aufschnitt','🥓','fleisch'],['Schinken','🥓','fleisch'],
  ['Speck','🥓','fleisch'],['Würstchen','🌭','fleisch'],['Lachs','🐟','fleisch'],['Thunfisch','🐟','fleisch'],
  ['Fischstäbchen','🐟','fleisch'],['Garnelen','🦐','fleisch'],['Tofu','🧊','fleisch'],

  ['Nudeln','🍝','vorrat'],['Reis','🍚','vorrat'],['Mehl','🌾','vorrat'],['Zucker','🍬','vorrat'],
  ['Salz','🧂','vorrat'],['Pfeffer','🧂','vorrat'],['Gewürze','🧂','vorrat'],['Öl','🫒','vorrat'],
  ['Essig','🍶','vorrat'],['Tomatensoße','🥫','vorrat'],['Passierte Tomaten','🥫','vorrat'],
  ['Mais (Dose)','🥫','vorrat'],['Bohnen','🥫','vorrat'],['Linsen','🫘','vorrat'],['Kichererbsen','🫘','vorrat'],
  ['Haferflocken','🥣','vorrat'],['Müsli','🥣','vorrat'],['Cornflakes','🥣','vorrat'],['Honig','🍯','vorrat'],
  ['Marmelade','🍓','vorrat'],['Nussaufstrich','🥜','vorrat'],['Senf','🌭','vorrat'],['Ketchup','🍅','vorrat'],
  ['Mayonnaise','🥚','vorrat'],['Brühe','🍲','vorrat'],['Backpulver','🧁','vorrat'],['Couscous','🍚','vorrat'],

  ['TK-Gemüse','🧊','tk'],['TK-Beeren','🧊','tk'],['Pizza','🍕','tk'],['Eis','🍨','tk'],
  ['TK-Pommes','🍟','tk'],['TK-Kräuter','🌿','tk'],

  ['Schokolade','🍫','suess'],['Kekse','🍪','suess'],['Chips','🥔','suess'],['Nüsse','🥜','suess'],
  ['Gummibärchen','🍬','suess'],['Riegel','🍫','suess'],['Salzstangen','🥨','suess'],['Popcorn','🍿','suess'],

  ['Wasser','💧','getraenke'],['Sprudel','🫧','getraenke'],['Saft','🧃','getraenke'],['Zitronensaft','🍋','vorrat'],['Cola','🥤','getraenke'],
  ['Kaffee','☕','getraenke'],['Tee','🍵','getraenke'],['Bier','🍺','getraenke'],['Wein','🍷','getraenke'],
  ['Milchkaffee','☕','getraenke'],['Limonade','🥤','getraenke'],

  ['Spülmittel','🧼','haushalt'],['Waschmittel','🧺','haushalt'],['Klopapier','🧻','haushalt'],
  ['Küchenrolle','🧻','haushalt'],['Müllbeutel','🗑️','haushalt'],['Zahnpasta','🪥','haushalt'],
  ['Shampoo','🧴','haushalt'],['Duschgel','🧴','haushalt'],['Seife','🧼','haushalt'],
  ['Taschentücher','🤧','haushalt'],['Alufolie','🌀','haushalt'],['Frischhaltefolie','🌀','haushalt'],
  ['Schwämme','🧽','haushalt'],['Batterien','🔋','haushalt'],['Blumen','💐','haushalt'],

  ['Windeln','🧷','baby'],['Feuchttücher','🧻','baby'],['Pre-Nahrung','🍼','baby'],
  ['Babybrei','🥣','baby'],['Wundcreme','🧴','baby'],['Stilleinlagen','🤱','baby']
];

var QUICK_MAX_RECENT=12;
var _editId=null;
var _catQuery='';
var _showDone=false;

// encodeURIComponent lässt `'` stehen – in einem einfach gequoteten JS-String
// im onclick-Attribut würde das den Aufruf sprengen. Deshalb mit-kodieren.
function enc(s){return encodeURIComponent(String(s==null?'':s)).replace(/'/g,'%27');}
function uid(){return 's'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);}

// Revisionsnummer für den Sync: streng monoton, auch wenn die Geräteuhr
// zurückspringt (Zeitzone, manuelle Korrektur) – sonst „gewinnt" beim Merge
// eine ältere Änderung.
var _lastRev=0;
function nextRev(){
  var r=Math.max(Date.now(),_lastRev+1);
  _lastRev=r;
  return r;
}

function list(){
  if(!Array.isArray(S.shopList))S.shopList=[];
  return S.shopList;
}
function byId(id){
  var a=list();
  for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];
  return null;
}
function norm(s){
  return String(s||'').toLowerCase().trim()
    .replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss')
    .replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ');
}
function findByName(name){
  var n=norm(name);
  if(!n)return null;
  var a=list();
  for(var i=0;i<a.length;i++)if(norm(a[i].n)===n)return a[i];
  return null;
}
function openItems(){return list().filter(function(i){return !i.d;});}
function doneItems(){return list().filter(function(i){return !!i.d;});}

// ── Kategorie-Gedächtnis (v0.246): rein lokal, nicht Teil des Syncs ──
// Gemerkt wird NUR, was ein Mensch im Artikel-Editor selbst eingestellt hat.
// Würde hier auch jede geratene Zuordnung landen, bestätigte sich `guess()`
// nur noch selbst — eine einmal falsche Vermutung wäre für immer festgeschrieben.
var CATMEM_MAX=300;
function catMem(){
  if(!S.shopCatMem||typeof S.shopCatMem!=='object')S.shopCatMem={};
  return S.shopCatMem;
}
function rememberCat(name,c,ic){
  var n=norm(name);
  if(!n||!c)return;
  var m=catMem();
  m[n]={c:c,ic:ic||'',ts:Date.now()};
  // Deckel gegen unbegrenztes Wachsen im localStorage: die ältesten fliegen raus.
  var keys=Object.keys(m);
  if(keys.length>CATMEM_MAX){
    keys.sort(function(a,b){return (m[a].ts||0)-(m[b].ts||0);})
        .slice(0,keys.length-CATMEM_MAX)
        .forEach(function(k){delete m[k];});
  }
}
// Eine gelöschte Kategorie darf nicht weiter vorgeschlagen werden — der
// Eintrag fällt raus, und `guess()` greift wieder auf den Katalog zurück.
function forgetCat(catId){
  var m=catMem();
  Object.keys(m).forEach(function(k){if(m[k]&&m[k].c===catId)delete m[k];});
}

// Kategorie und Symbol raten. Drei Stufen — exakt, ganzes Wort, Wortteil —,
// und auf JEDER Stufe zählt zuerst das Gedächtnis und dann der Katalog.
// Bewusst stufenweise verschränkt: Ein exakter Katalogtreffer soll nicht von
// einer schwachen Wortteil-Erinnerung geschlagen werden.
// „2 Liter Milch" soll bei „Milch" landen, „Milchreis" aber nicht.
function guess(name){
  var n=norm(name);
  if(!n)return {c:'sonst',ic:'🛒'};
  var words=n.split(' ');
  var m=catMem();
  // Eine Erinnerung zählt nur, solange es die Kategorie noch gibt.
  function fromMem(key){
    var e=m[key];
    if(!e||!e.c)return null;
    if(cat(e.c).id!==e.c)return null;
    return {c:e.c,ic:e.ic||guessIcon(key)};
  }
  function fromCat(test){
    for(var i=0;i<CATALOG.length;i++){
      var e=CATALOG[i];
      if(test(norm(e[0])))return {c:e[2],ic:e[1]};
    }
    return null;
  }
  var hit=fromMem(n)||fromCat(function(cn){return cn===n;});
  if(hit)return hit;

  var k,mk=Object.keys(m);
  for(k=0;k<mk.length;k++)if(words.indexOf(mk[k])>=0){var w=fromMem(mk[k]);if(w)return w;}
  hit=fromCat(function(cn){return words.indexOf(cn)>=0;});
  if(hit)return hit;

  for(k=0;k<mk.length;k++)if(mk[k].length>=5&&n.indexOf(mk[k])>=0){var t=fromMem(mk[k]);if(t)return t;}
  hit=fromCat(function(cn){return cn.length>=5&&n.indexOf(cn)>=0;});
  if(hit)return hit;

  return {c:'sonst',ic:'🛒'};
}
// Nur das Symbol aus dem Katalog — für den Fall, dass das Gedächtnis eine
// Kategorie kennt, aber kein eigenes Symbol gespeichert hat.
function guessIcon(n){
  for(var i=0;i<CATALOG.length;i++)if(norm(CATALOG[i][0])===n)return CATALOG[i][1];
  return '🛒';
}

// ── Zuletzt benutzt: rein lokal, nicht Teil des Syncs ──
function recent(){
  if(!Array.isArray(S.shopRecent))S.shopRecent=[];
  return S.shopRecent;
}
function noteRecent(item){
  var r=recent();
  var n=norm(item.n);
  for(var i=r.length-1;i>=0;i--)if(norm(r[i].n)===n)r.splice(i,1);
  r.unshift({n:item.n,ic:item.ic||'🛒',c:item.c||'sonst'});
  if(r.length>40)r.length=40;
}

// ── Herkunft eines Artikels ──
// `rc` = Rezepte, die diesen Artikel angefordert haben; `pre` = der Artikel
// stand schon auf dem Zettel, bevor das erste Rezept ihn brauchte. Beides zählt
// im Laden: „Zwiebeln wollte ich sowieso — und brauche sie jetzt auch für die
// Lasagne" ist eine andere Information als „steht nur wegen der Lasagne drauf".
function tagSource(it,recipe,existed){
  recipe=String(recipe||'').trim();
  if(!recipe)return;
  if(!Array.isArray(it.rc))it.rc=[];
  if(existed&&!it.rc.length&&!it.pre)it.pre=1;
  var n=norm(recipe);
  for(var i=0;i<it.rc.length;i++)if(norm(it.rc[i])===n)return;
  it.rc.push(recipe);
  if(it.rc.length>8)it.rc.shift();
}
// `pv` = vom Vorrat automatisch gesetzt (NTPantry), mit Grund („reicht noch ca.
// 2 Tage“). Dann erklärt der Grund, warum er schon draufstand — „war vorher
// schon da“ entfällt.
function srcLine(it){
  var parts=[];
  if(it.pv)parts.push('aus dem Vorrat'+(typeof it.pv==='string'?' · '+it.pv:''));
  else if(it.pre)parts.push('war vorher schon da');
  if(it.rc&&it.rc.length)parts.push('für '+it.rc.join(', '));
  return parts.join(' · ');
}

// Menge aus zwei Quellen zusammenführen. Gleiche Einheit → addieren, sonst
// nebeneinander stehen lassen: lieber sichtbar doppelt („1 Packung + 200 g")
// als eine stillschweigend überschriebene Menge, mit der zu wenig im Wagen
// landet.
function parseQty(s){
  var m=String(s||'').match(/^\s*(\d+(?:[.,]\d+)?)\s*([a-zA-ZäöüÄÖÜß]*)\.?\s*$/);
  if(!m)return null;
  // `u` vergleicht (klein), `raw` schreibt zurück – sonst würde aus „2 EL"
  // beim Addieren „4 el".
  return {v:parseFloat(m[1].replace(',','.')),u:(m[2]||'').toLowerCase(),raw:m[2]||''};
}
// Mengen vergleichen OHNE norm(): norm() wirft Komma und Punkt weg, dann
// waeren „1,5 kg" und „15 kg" gleich (#243).
function qtyKey(s){return String(s||'').toLowerCase().trim().replace(/\s+/g,' ');}
function mergeQty(a,b){
  a=String(a||'').trim();b=String(b||'').trim();
  if(!a)return b;
  if(!b)return a;
  // Kein Sonderfall fuer gleiche Mengen: zwei Rezepte mit je „200 g" brauchen
  // 400 g (#243). Nur Angaben ohne Zahl („etwas") bleiben unten einmal stehen.
  var rb=parseQty(b);
  // Die vorhandene Menge kann selbst schon zusammengesetzt sein („2 Stück + 150 g").
  // Deshalb teilweise addieren: den Teil mit gleicher Einheit erhöhen, den Rest
  // stehen lassen.
  var parts=a.split(' + ');
  if(rb){
    for(var i=0;i<parts.length;i++){
      var ra=parseQty(parts[i]);
      if(ra&&ra.u===rb.u){
        parts[i]=String(Math.round((ra.v+rb.v)*100)/100).replace('.',',')+(ra.raw?' '+ra.raw:'');
        return parts.join(' + ');
      }
    }
  }
  for(var j=0;j<parts.length;j++)if(qtyKey(parts[j])===qtyKey(b))return a;
  return a+' + '+b;
}

// ════════ Schreiben ════════
// opts: {recipe:'Rezeptname', mergeQty:true} — beides nur beim Rezept-Import;
// {pantry:'Grund'} — vom Vorrat gesetzt (Herkunft `pv`, siehe srcLine).
function add(name,qty,c,ic,opts){
  name=String(name||'').trim();
  if(!name)return null;
  opts=opts||{};
  // `opts.id` kommt vom Alexa-Einwurf: beide Telefone holen denselben Einwurf
  // ab und sollen daraus EINEN Artikel machen. Ist er schon da — per Sync vom
  // anderen Gerät oder aus einem früheren Lauf — wird nichts angelegt.
  var ex=(opts.id&&byId(opts.id))||findByName(name);
  if(ex){
    // Schon auf dem Zettel: abgehakt → wieder aktiv, sonst nur Menge ergänzen.
    // Abgehakt heisst gekauft: der alte Bedarf ist erledigt, es gilt nur die
    // neue Menge — sonst stuenden gekaufte 500 g + neue 400 g als 900 g da (#243).
    var bought=!!ex.d;
    if(bought){ex.d=0;delete ex.da;delete ex.rc;delete ex.pre;delete ex.stock;delete ex.pv;}
    if(qty)ex.q=(opts.mergeQty&&!bought)?mergeQty(ex.q,qty):qty;
    if(opts.recipe)tagSource(ex,opts.recipe,!bought);
    if(opts.pantry&&(bought||ex.pv))ex.pv=opts.pantry;
    ex.rev=nextRev();
    saveS();Sync.schedule();render();
    return ex;
  }
  var g=guess(name);
  var it={id:opts.id||uid(),n:name,q:qty||'',c:c||g.c,ic:ic||g.ic,d:0,ts:Date.now(),rev:nextRev()};
  if(opts.recipe)tagSource(it,opts.recipe,false);
  if(opts.pantry)it.pv=opts.pantry;
  list().push(it);
  noteRecent(it);
  saveS();Sync.schedule();render();
  return it;
}
function toggle(id){
  var it=byId(id);
  if(!it)return;
  it.d=it.d?0:1;
  if(it.d)it.da=Date.now();else delete it.da;
  it.rev=nextRev();
  // Vorrat und Einkaufsstatus mit derselben Bestandsbuchung speichern.
  if(window.NTPantry)NTPantry.onBought(it,!!it.d);
  saveS();Sync.schedule();render();
}
function remove(id){
  var a=list();
  for(var i=0;i<a.length;i++){
    if(a[i].id===id){
      a.splice(i,1);
      // Grabstein, damit die Löschung auch auf dem anderen Gerät ankommt
      S.shopTomb=S.shopTomb||{};
      S.shopTomb[id]={rev:nextRev()};
      saveS();Sync.schedule();render();
      return;
    }
  }
}
function clearDone(){
  var d=doneItems();
  if(!d.length){showToast('Nichts abgehakt');return;}
  if(!confirm('Alle '+d.length+' abgehakten Artikel vom Zettel entfernen?'))return;
  d.forEach(function(it){remove(it.id);});
  showToast('Erledigte entfernt ✓');
}
// Mehrere Artikel auf einmal (z. B. Zutaten eines Rezepts)
function addMany(items){
  var n=0;
  (items||[]).forEach(function(it){
    if(!it||!it.n)return;
    if(add(it.n,it.q||'',it.c||'',it.ic||''))n++;
  });
  return n;
}

// ════════════════════════════════════════
// SYNC – Einkaufszettel zwischen zwei Geräten
// ════════════════════════════════════════
// Übertragen werden ausschließlich die Artikel dieses Zettels und Löschmarken –
// keine Mahlzeiten, keine Kalorien, kein Gewicht, kein Profil, kein Tagebuch.
//
// Der Kopplungs-Code besteht aus zwei Teilen: `raum.schluessel`. Der Raum
// adressiert den Briefkasten beim Worker, der Schlüssel entschlüsselt die
// Inhalte und wird NIE gesendet. Wer nur den Raum kennt, sieht Chiffrat.
// ── Sync: Artikel und eigene Kategorien ───────────────────────────────────
// Transport, Verschlüsselung, Personen und Quittungen liegen seit v0.247 in
// js/sync-core.js. Hier bleibt nur, was die Form DIESES Topfes kennt: welche
// Records es gibt und wie ein empfangener Record eingemischt wird.
function stripSy(o){
  // `_sy` ist eine rein lokale Buchhaltung und gehört nicht ins Chiffrat.
  var c={};
  Object.keys(o).forEach(function(k){if(k!=='_sy')c[k]=o[k];});
  return c;
}
function records(){
  var out=[];
  list().forEach(function(it){
    out.push({id:it.id,rev:it.rev||0,holder:it,payload:{i:stripSy(it)}});
  });
  customCats().forEach(function(c){
    out.push({id:CAT_PREFIX+c.id,rev:c.rev||0,holder:c,payload:{k:stripSy(c)}});
  });
  S.shopTomb=S.shopTomb||{};
  Object.keys(S.shopTomb).forEach(function(id){
    var t=S.shopTomb[id];if(!t)return;
    out.push({id:id,rev:t.rev||0,holder:t,
              payload:(id.indexOf(CAT_PREFIX)===0)?{k:null}:{i:null}});
  });
  return out;
}

// Merge: höhere rev gewinnt. Gilt für Artikel und Löschmarken gleichermaßen.
function applyRec(id,rev,payload,room){
  if(String(id).indexOf(CAT_PREFIX)===0)return applyCat(id,rev,payload,room);
  S.shopTomb=S.shopTomb||{};
  var tomb=S.shopTomb[id];
  if(tomb&&(tomb.rev||0)>=rev)return false;// lokal später gelöscht
  var a=list();
  var idx=-1;
  for(var i=0;i<a.length;i++)if(a[i].id===id){idx=i;break;}
  if(idx>=0&&(a[idx].rev||0)>=rev)return false;// lokal neuer
  if(idx>=0)a.splice(idx,1);
  if(payload.i===null||payload.i===undefined){
    var t={rev:rev};NTSync.ack(t,room,rev);// quittiert gegenüber DIESER Person
    S.shopTomb[id]=t;
    if(rev>_lastRev)_lastRev=rev;
    return true;
  }
  if(tomb)delete S.shopTomb[id];
  var it=payload.i;
  it.id=id;it.rev=rev;
  NTSync.ack(it,room,rev);
  a.push(it);
  if(rev>_lastRev)_lastRev=rev;
  return true;
}

// Gleiche Regel für eigene Kategorien. Verschwindet eine, wandern die Artikel,
// die noch auf sie zeigen, nach „Sonstiges" — sonst hängen sie an einer ID, die
// es auf diesem Gerät nicht mehr gibt.
function applyCat(recId,rev,payload,room){
  var id=recId.slice(CAT_PREFIX.length);
  S.shopTomb=S.shopTomb||{};
  var tomb=S.shopTomb[recId];
  if(tomb&&(tomb.rev||0)>=rev)return false;
  var own=customCats();
  var idx=-1;
  for(var i=0;i<own.length;i++)if(own[i].id===id){idx=i;break;}
  if(idx>=0&&(own[idx].rev||0)>=rev)return false;
  if(idx>=0)own.splice(idx,1);
  if(payload.k===null||payload.k===undefined){
    var t={rev:rev};NTSync.ack(t,room,rev);
    S.shopTomb[recId]=t;
    forgetCat(id);
    list().forEach(function(it){
      if((it.c||'sonst')===id){it.c='sonst';it.rev=nextRev();}
    });
    if(rev>_lastRev)_lastRev=rev;
    return true;
  }
  if(tomb)delete S.shopTomb[recId];
  var c=payload.k;
  c.id=id;c.rev=rev;
  NTSync.ack(c,room,rev);
  own.push(c);
  if(rev>_lastRev)_lastRev=rev;
  return true;
}

var Sync=NTSync.engine({
  topic:'shop',path:'/shop/sync',header:'X-Shop-Room',salt:'nutritrack-shop',
  pollMs:30000,      // solange der Zettel offen ist – im Laden zählt Aktualität
  debounceMs:1200,   // Änderungen sammeln statt pro Tipp zu senden
  records:records,
  apply:applyRec,
  onApplied:function(){render();if(isOpen('shopCatsOv'))renderCats();},
  onStatus:function(){renderSyncUI();}
});

function isOpen(id){
  var el=document.getElementById(id);
  return !!(el&&el.classList.contains('open'));
}

// ── Sync-Oberfläche ──
// Seit v0.247 gibt es KEINEN eigenen Zettel-Code mehr: Codes gehören zu einer
// Person, nicht zu einem Topf. Der Dialog sagt nur noch, mit wem der Zettel
// geteilt wird, und führt zur Verbindungsliste.
function openSync(){renderSyncUI();openOv('shopSyncOv');}
function renderSyncUI(){
  var on=Sync.active();
  var stat=document.getElementById('shopSyncStatus');
  if(stat)stat.textContent=Sync.statusText();
  var badge=document.getElementById('shopSyncBadge');
  if(badge)badge.style.display=on?'':'none';
  var who=document.getElementById('shopSyncWho');
  if(who){
    var ls=NTSync.forTopic('shop');
    who.innerHTML=ls.length
      ?ls.map(function(l){return '<span class="lnk-chip">👤 '+esc(l.name)+'</span>';}).join('')
      :'<span style="font-size:12px;color:var(--mu);">Noch mit niemandem geteilt.</span>';
  }
}
function openLinks(){closeOv('shopSyncOv');setTimeout(function(){NTSync.open();},200);}
function syncNow(){
  if(!Sync.active()){showToast('Erst jemanden verbinden');return;}
  showToast('Wird abgeglichen …');
  Sync.run(true).then(function(){render();renderSyncUI();});
}

// ════════ Heute-Kachel ════════
function renderCard(){
  var card=document.getElementById('shopCard');
  if(!card)return;
  var op=openItems();
  // Seit v0.254 blendet sich die Kachel NICHT mehr selbst aus. Vorher tat sie
  // es bei leerem Zettel — und der Schalter im Funktions-Katalog stand trotzdem
  // auf „an". Zwei Stellen sagten Verschiedenes ueber dieselbe Sache, und die
  // sichtbare (der Bildschirm) gewann gegen die, die der Nutzer eingestellt hat.
  // Sichtbarkeit haengt seither allein am Schalter (`NTDash` / `.dash-off`);
  // leer heisst leer und sieht aus wie Wochenplan, Sport und Fasten es immer
  // schon taten.
  card.style.display='';
  var v=document.getElementById('shopCardVal');
  // Auf einer leeren Kachel ist „0 Artikel" keine Auskunft, sondern eine
  // Sackgasse — der Knopf sagt, was der Tipp tut (wie „+ Eintragen" beim Sport).
  if(v)v.textContent=op.length?(op.length+' Artikel'):(list().length?'alles erledigt ✓':'＋ Eintragen');
  var body=document.getElementById('shopCardBody');
  if(body){
    if(!list().length){
      body.innerHTML='<div style="font-size:12px;color:var(--mu);">Noch nichts drauf.</div>';
    }else if(!op.length){
      body.innerHTML='<div style="font-size:12px;color:var(--mu);">Nichts mehr offen.</div>';
    }else{
      var shown=op.slice(0,6).map(function(it){
        return '<span style="display:inline-block;background:var(--gl);border:1px solid var(--br);border-radius:999px;padding:3px 9px;font-size:11px;font-weight:700;margin:0 4px 4px 0;">'+esc((it.ic||'🛒')+' '+it.n)+'</span>';
      }).join('');
      body.innerHTML=shown+(op.length>6?'<span style="font-size:11px;color:var(--mu);font-weight:700;">+'+(op.length-6)+' weitere</span>':'');
    }
  }
}
function renderHubRow(){
  var sub=document.getElementById('shopHubSub');
  if(!sub)return;
  var op=openItems().length;
  sub.textContent=op?(op+' offen'+(Sync.active()?' · geteilt':'')):('Leer'+(Sync.active()?' · geteilt':''));
}

// ════════ Zettel-Overlay ════════
function openList(){
  // Reihenfolge ist entscheidend: render() zeichnet die Liste nur, wenn shopOv
  // schon die Klasse .open trägt (isOpen-Wächter in render()). Wurde vorher
  // gerendert, lief renderList() ins Leere — der Zettel blieb blank und der
  // Untertitel stand auf dem statischen „Noch nichts drauf" aus index.html,
  // obwohl Artikel drauf waren. Erst öffnen, dann rendern.
  openOv('shopOv');
  render();
  Sync.run();
  Sync.startPoll(function(){return isOpen('shopOv')||isOpen('shopAddOv')||isOpen('shopCatsOv');});
}
function closeList(){Sync.stopPoll();closeOv('shopOv');}

function render(){
  renderCard();
  renderHubRow();
  if(isOpen('shopOv'))renderList();
  if(isOpen('shopAddOv'))renderCatalog();
}

function itemRow(it,done){
  var box=done
    ?'<div style="width:22px;height:22px;border-radius:7px;background:var(--g2);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0;">✓</div>'
    :'<div style="width:22px;height:22px;border-radius:7px;border:2px solid var(--br);flex-shrink:0;"></div>';
  var nameStyle=done?'font-weight:700;font-size:13px;text-decoration:line-through;color:var(--mu);':'font-weight:700;font-size:14px;';
  var src=srcLine(it);
  // Plastik (#386) und, abgehakt, wohin der Vorrat gebucht hat — mit Korrektur.
  var pl=window.NTPantry&&NTPantry.plasticOf(it)===1;
  var inv=done&&window.NTPantry?NTPantry.shopInfo(it):null;
  var fix=done&&window.NTPantry&&window.NTFeat&&!NTFeat.isOff(NTFeat.byId('pantry'))
    ?'<button type="button" data-act="NTPantry.shopAskOpen" data-args="'+esc(JSON.stringify([it.id]))+'" style="display:block;background:none;border:none;padding:2px 0 0;font-size:11px;font-weight:700;color:var(--g1);cursor:pointer;text-align:left;font-family:inherit;">'
      +(inv?'→ Vorrat: '+esc(inv.n)+' · ändern':'→ In den Vorrat buchen')+'</button>':'';
  return '<div style="display:flex;align-items:center;gap:10px;padding:10px 4px;border-bottom:1px solid var(--br);">'
    +'<div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0;cursor:pointer;" data-act="NTShop.toggle" data-args="'+esc(JSON.stringify([it.id]))+'">'
      +box
      +'<div style="font-size:19px;flex-shrink:0;">'+esc(it.ic||'🛒')+'</div>'
      +'<div style="flex:1;min-width:0;">'
        +'<div style="'+nameStyle+'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">'+esc(it.n)+(pl?' <span title="in Plastik verpackt" aria-label="in Plastik verpackt">🧴</span>':'')+'</div>'
        +(it.q?'<div style="font-size:11px;color:var(--mu);margin-top:1px;">'+esc(it.q)+'</div>':'')
        +(src?'<div style="font-size:10px;color:var(--mu);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-style:italic;">'+esc(src)+'</div>':'')
      +'</div>'
    +'</div>'
    +(fix?'<div style="flex-shrink:0;max-width:45%;">'+fix+'</div>':'')
    +'<button type="button" data-act="NTShop.openItem" data-args="'+esc(JSON.stringify([it.id]))+'" style="background:none;border:none;font-size:15px;color:var(--mu);padding:4px 2px;cursor:pointer;flex-shrink:0;">✏️</button>'
    +'</div>';
}

function renderList(){
  renderSyncUI();
  var el=document.getElementById('shopList');
  if(!el)return;
  var op=openItems();
  var dn=doneItems();
  var sub=document.getElementById('shopOvSub');
  if(sub)sub.textContent=op.length?(op.length+' offen'+(dn.length?' · '+dn.length+' erledigt':'')):(dn.length?'Alles erledigt ✓':'Noch nichts drauf');

  // 🧴 Erinnerung beim Einkauf (#386, Option im Vorrat → ⋯ Mehr).
  var ph=document.getElementById('shopPlHint');
  if(ph){
    var pls=window.NTPantry&&NTPantry.plRemind()?op.filter(function(it){return NTPantry.plasticOf(it)===1;}):[];
    ph.innerHTML=pls.length?'<div class="shop-pl-hint">🧴 <b>'+pls.length+(pls.length===1?' Artikel ist':' Artikel sind')+' meist in Plastik verpackt:</b> '
      +esc(pls.slice(0,5).map(function(it){return it.n;}).join(', '))+(pls.length>5?' …':'')+' — vielleicht gibt es sie lose, im Glas oder im Karton.</div>':'';
  }
  var html='';
  if(!op.length){
    html+='<div style="font-size:13px;color:var(--mu);font-style:italic;padding:14px 2px;">'
      +(dn.length?'Alles abgehakt – schöner Einkauf! 🎉':'Der Zettel ist leer. Tippe oben etwas ein oder wähle unten aus den Artikeln.')
      +'</div>';
  }else{
    var groups={};
    op.forEach(function(it){
      var c=it.c||'sonst';
      (groups[c]=groups[c]||[]).push(it);
    });
    Object.keys(groups).sort(function(a,b){return catOrder(a)-catOrder(b);}).forEach(function(cid){
      var c=cat(cid);
      html+='<div style="font-size:11px;font-weight:800;color:var(--mu);text-transform:uppercase;letter-spacing:.08em;margin:14px 2px 2px;">'+esc(c.ic+' '+c.label)+'</div>';
      groups[cid].sort(function(a,b){return (a.ts||0)-(b.ts||0);}).forEach(function(it){html+=itemRow(it,false);});
    });
  }

  if(dn.length){
    html+='<button type="button" onclick="NTShop.toggleDone()" style="width:100%;text-align:left;background:none;border:none;font-size:11px;font-weight:800;color:var(--mu);text-transform:uppercase;letter-spacing:.08em;margin:18px 0 2px;padding:6px 2px;cursor:pointer;">'
      +(_showDone?'▾':'▸')+' Erledigt ('+dn.length+')</button>';
    if(_showDone){
      dn.sort(function(a,b){return (b.da||0)-(a.da||0);}).forEach(function(it){html+=itemRow(it,true);});
      html+='<button type="button" class="seb" onclick="NTShop.clearDone()" style="color:#c62828;">🗑 Erledigte entfernen</button>';
    }
  }
  el.innerHTML=html;
}
function toggleDone(){_showDone=!_showDone;renderList();}

// ── Eingabefeld oben: Freitext + Vorschläge ──
function submitInput(){
  var inp=document.getElementById('shopInput');
  if(!inp)return;
  var raw=inp.value.trim();
  if(!raw)return;
  // „2 Liter Milch" / „Milch 2 Liter" → Name und Menge trennen, damit die
  // Kategorie-Erkennung auf dem reinen Namen arbeitet.
  var parsed=splitQty(raw);
  add(parsed.n,parsed.q);
  inp.value='';
  suggest();
  inp.focus();
}
function splitQty(raw){
  var m=raw.match(/^\s*(\d+[\d.,]*\s*(?:x|St(?:ü|ue)ck|Stk|g|kg|ml|l|Liter|Pack(?:ung)?|Dose|Dosen|Glas|Gl(?:ä|ae)ser|Becher|Flasche[n]?|Beutel|Bund|EL|TL)?)\s+(.+)$/i);
  if(m&&m[2])return {q:m[1].trim(),n:m[2].trim()};
  var m2=raw.match(/^(.+?)\s+(\d+[\d.,]*\s*(?:x|St(?:ü|ue)ck|Stk|g|kg|ml|l|Liter|Pack(?:ung)?|Dose|Dosen|Glas|Becher|Flasche[n]?|Beutel|Bund|EL|TL))\s*$/i);
  if(m2&&m2[1])return {q:m2[2].trim(),n:m2[1].trim()};
  return {q:'',n:raw};
}
// Vorschläge: Katalog + zuletzt benutzt + eigene Lebensmittel/Rezepte
function suggestions(q){
  var n=norm(q);
  if(!n)return [];
  var out=[],seen={};
  function push(name,ic,c){
    var k=norm(name);
    if(!k||seen[k])return;
    seen[k]=1;
    out.push({n:name,ic:ic||'🛒',c:c||guess(name).c});
  }
  recent().forEach(function(r){if(norm(r.n).indexOf(n)>=0)push(r.n,r.ic,r.c);});
  CATALOG.forEach(function(e){if(norm(e[0]).indexOf(n)>=0)push(e[0],e[1],e[2]);});
  try{
    if(typeof customFoods!=='undefined'&&customFoods)
      customFoods.forEach(function(f){if(norm(f.name).indexOf(n)>=0)push(f.name,f.emoji||'🥗','');});
    if(typeof recipes!=='undefined'&&recipes)
      recipes.forEach(function(r){
        (r.ingredients||[]).forEach(function(i){if(norm(i.name).indexOf(n)>=0)push(i.name,i.emoji||'🍽','');});
      });
  }catch(e){}
  return out.slice(0,8);
}
function suggest(){
  var inp=document.getElementById('shopInput');
  var box=document.getElementById('shopSuggest');
  if(!inp||!box)return;
  var s=suggestions(inp.value);
  if(!s.length){box.style.display='none';box.innerHTML='';return;}
  box.style.display='block';
  box.innerHTML=s.map(function(x){
    var on=!!findByName(x.n);
    return '<button type="button" class="stab'+(on?' act':'')+'" style="margin:0 6px 6px 0;" onclick="NTShop.addFromSuggest(\''+enc(x.n)+'\',\''+enc(x.ic)+'\',\''+esc(x.c)+'\')">'+esc(x.ic+' '+x.n)+(on?' ✓':'')+'</button>';
  }).join('');
}
function addFromSuggest(n,ic,c){
  add(decodeURIComponent(n),'',c,decodeURIComponent(ic));
  var inp=document.getElementById('shopInput');
  if(inp){inp.value='';inp.focus();}
  suggest();
  showToast('Auf dem Zettel ✓');
}
function inputKey(ev){
  if(ev&&(ev.key==='Enter'||ev.keyCode===13)){ev.preventDefault();submitInput();}
  else setTimeout(suggest,0);
}

// ════════ Artikel-Auswahl (Kacheln) ════════
function openCatalog(){
  _catQuery='';
  var q=document.getElementById('shopCatQ');
  if(q)q.value='';
  openOv('shopAddOv');
  renderCatalog();
  Sync.startPoll(function(){return isOpen('shopOv')||isOpen('shopAddOv')||isOpen('shopCatsOv');});
}
function catalogQuery(v){_catQuery=v||'';renderCatalog();}
function renderCatalog(){
  var el=document.getElementById('shopCatalog');
  if(!el)return;
  var n=norm(_catQuery);
  var html='';
  function tiles(items){
    return items.map(function(x){
      var on=!!findByName(x.n);
      var bg=on?'background:var(--gl);border-color:var(--g2);':'background:white;border-color:var(--br);';
      return '<button type="button" onclick="NTShop.tileTap(\''+enc(x.n)+'\',\''+enc(x.ic)+'\',\''+esc(x.c)+'\')" '
        +'style="'+bg+'border-width:1.5px;border-style:solid;border-radius:14px;padding:8px 4px;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;position:relative;">'
        +'<span style="font-size:22px;line-height:1;">'+esc(x.ic)+'</span>'
        +'<span style="font-size:10px;font-weight:700;color:var(--tx);text-align:center;line-height:1.2;overflow-wrap:break-word;hyphens:auto;max-width:100%;">'+esc(x.n)+'</span>'
        +(on?'<span style="position:absolute;top:3px;right:5px;font-size:11px;color:var(--g2);">✓</span>':'')
        +'</button>';
    }).join('');
  }
  var grid='display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:6px;margin-bottom:10px;';

  var rec=recent().slice(0,QUICK_MAX_RECENT).filter(function(r){return !n||norm(r.n).indexOf(n)>=0;});
  if(rec.length){
    html+='<div style="font-size:11px;font-weight:800;color:var(--mu);text-transform:uppercase;letter-spacing:.08em;margin:4px 2px 6px;">🕘 Zuletzt</div>';
    html+='<div style="'+grid+'">'+tiles(rec.map(function(r){return {n:r.n,ic:r.ic,c:r.c};}))+'</div>';
  }
  allCats().forEach(function(c){
    var items=CATALOG.filter(function(e){return e[2]===c.id&&(!n||norm(e[0]).indexOf(n)>=0);})
      .map(function(e){return {n:e[0],ic:e[1],c:e[2]};});
    if(!items.length)return;
    html+='<div style="font-size:11px;font-weight:800;color:var(--mu);text-transform:uppercase;letter-spacing:.08em;margin:12px 2px 6px;">'+esc(c.ic+' '+c.label)+'</div>';
    html+='<div style="'+grid+'">'+tiles(items)+'</div>';
  });
  if(n&&!CATALOG.some(function(e){return norm(e[0]).indexOf(n)>=0;})){
    html+='<button type="button" class="svb" onclick="NTShop.addCatQuery()">＋ „'+esc(_catQuery)+'" aufnehmen</button>';
  }
  el.innerHTML=html;
}
// Kachel: erster Tipp legt an, zweiter nimmt wieder runter – wie bei Bring.
function tileTap(n,ic,c){
  var name=decodeURIComponent(n);
  var ex=findByName(name);
  if(ex&&!ex.d){remove(ex.id);showToast('Wieder runter');return;}
  add(name,'',c,decodeURIComponent(ic));
  showToast('Auf dem Zettel ✓');
}
function addCatQuery(){
  if(!_catQuery.trim())return;
  var p=splitQty(_catQuery.trim());
  add(p.n,p.q);
  _catQuery='';
  var q=document.getElementById('shopCatQ');
  if(q)q.value='';
  renderCatalog();
  showToast('Auf dem Zettel ✓');
}

// ════════ Eigene Kategorien verwalten ════════
// Anlegen, umbenennen, sortieren, loeschen. Die eingebauten Kategorien stehen
// zur Orientierung mit in der Liste, sind aber nicht aenderbar: An ihnen haengt
// der Artikel-Katalog (`CATALOG`) und die automatische Zuordnung aus `guess()`.
function openCats(){
  renderCats();
  openOv('shopCatsOv');
}
function renderCats(){
  var el=document.getElementById('shopCatsList');
  if(!el)return;
  var own=sortedCustom();
  var counts={};
  list().forEach(function(it){var c=it.c||'sonst';counts[c]=(counts[c]||0)+1;});
  var html='';
  html+='<div style="font-size:11px;font-weight:800;color:var(--mu);text-transform:uppercase;letter-spacing:.08em;margin:2px 2px 6px;">Eigene Kategorien</div>';
  if(!own.length){
    html+='<div style="font-size:12px;color:var(--mu);font-style:italic;padding:8px 2px 12px;line-height:1.5;">Noch keine eigene Kategorie. Lege unten eine an — zum Beispiel „Getränkemarkt", „Drogerie" oder „Wochenmarkt".</div>';
  }else{
    own.forEach(function(c,i){
      var n=counts[c.id]||0;
      html+='<div class="shopcat-row" data-cid="'+esc(c.id)+'">'
        +'<input type="text" class="shopcat-ic" value="'+esc(c.ic||'🏷')+'" maxlength="4" aria-label="Symbol" onchange="NTShop.catSave(\''+esc(c.id)+'\')">'
        +'<input type="text" class="shopcat-nm" value="'+esc(c.label||'')+'" maxlength="40" aria-label="Name" onchange="NTShop.catSave(\''+esc(c.id)+'\')">'
        +'<button type="button" class="shopcat-mv" onclick="NTShop.catMove(\''+esc(c.id)+'\',-1)"'+(i===0?' disabled':'')+'>▲</button>'
        +'<button type="button" class="shopcat-mv" onclick="NTShop.catMove(\''+esc(c.id)+'\',1)"'+(i===own.length-1?' disabled':'')+'>▼</button>'
        +'<button type="button" class="shopcat-del" onclick="NTShop.catDelete(\''+esc(c.id)+'\')" title="Löschen">🗑</button>'
        +'</div>'
        +(n?'<div class="shopcat-note">'+n+' Artikel in dieser Kategorie</div>':'');
    });
  }
  html+='<div style="font-size:11px;font-weight:800;color:var(--mu);text-transform:uppercase;letter-spacing:.08em;margin:16px 2px 6px;">Fest eingebaut</div>'
    +'<div style="display:flex;flex-wrap:wrap;gap:5px;">'
    +BUILTIN.map(function(c){
      return '<span style="background:var(--gl);border:1.5px solid var(--br);border-radius:999px;padding:3px 10px;font-size:12px;color:var(--mu);">'+esc(c.ic+' '+c.label)+'</span>';
    }).join('')
    +'</div>'
    +'<div style="font-size:11px;color:var(--mu);line-height:1.5;margin-top:8px;">Die eingebauten Kategorien lassen sich nicht ändern — an ihnen hängt die automatische Zuordnung neuer Artikel. Eigene Kategorien stehen im Zettel dahinter, „Sonstiges" bleibt am Ende.</div>';
  el.innerHTML=html;
}
function catAdd(){
  var nm=document.getElementById('shopCatNewNm');
  var ic=document.getElementById('shopCatNewIc');
  var label=((nm&&nm.value)||'').trim();
  if(!label){showToast('Bitte einen Namen eingeben');return;}
  var own=customCats();
  // Doppelte Namen abweisen — zwei gleich heissende Gaenge im Laden sind keine
  // Ordnung, sondern zwei Listen fuer dieselbe Sache.
  var dup=own.some(function(c){return norm(c.label)===norm(label);})
    ||BUILTIN.some(function(c){return norm(c.label)===norm(label);});
  if(dup){showToast('„'+label+'" gibt es schon');return;}
  var pos=own.reduce(function(m,c){return Math.max(m,c.pos||0);},0)+1;
  own.push({id:'u'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),
            ic:((ic&&ic.value)||'').trim()||'🏷',label:label,pos:pos,rev:nextRev()});
  if(nm)nm.value='';
  if(ic)ic.value='';
  saveS();Sync.schedule();renderCats();render();
  showToast('Kategorie angelegt ✓');
}
function catSave(id){
  var c=catById(id);
  if(!c)return;
  var wrap=document.querySelector('.shopcat-row[data-cid="'+id+'"]');
  if(!wrap)return;
  var ic=/** @type {HTMLInputElement} */ (wrap.querySelector('.shopcat-ic')),nm=/** @type {HTMLInputElement} */ (wrap.querySelector('.shopcat-nm'));
  var label=((nm&&nm.value)||'').trim();
  if(!label){showToast('Name darf nicht leer sein');renderCats();return;}
  c.label=label;
  c.ic=((ic&&ic.value)||'').trim()||'🏷';
  c.rev=nextRev();
  saveS();Sync.schedule();render();
  showToast('Gespeichert ✓');
}
function catMove(id,dir){
  var own=sortedCustom();
  var i=-1,k;
  for(k=0;k<own.length;k++)if(own[k].id===id)i=k;
  var j=i+dir;
  if(i<0||j<0||j>=own.length)return;
  own.splice(j,0,own.splice(i,1)[0]);
  // pos neu vergeben statt zu tauschen: so bleibt die Reihe auch dann
  // lueckenlos, wenn zwei Geraete gleichzeitig sortiert haben.
  own.forEach(function(c,idx){c.pos=idx+1;c.rev=nextRev();});
  saveS();Sync.schedule();renderCats();render();
}
function catDelete(id){
  var c=catById(id);
  if(!c)return;
  var hit=list().filter(function(it){return (it.c||'sonst')===id;});
  var msg='Kategorie „'+c.label+'" löschen?';
  if(hit.length)msg+='\n\n'+hit.length+' Artikel wandern nach „Sonstiges" — gelöscht wird nichts davon.';
  if(!confirm(msg))return;
  // Artikel zuerst umhaengen und jeden mit neuer rev versehen, sonst zeigt das
  // zweite Geraet sie weiter unter einer Kategorie, die es gerade loescht.
  hit.forEach(function(it){it.c='sonst';it.rev=nextRev();});
  S.shopCats=customCats().filter(function(x){return x.id!==id;});
  forgetCat(id);
  S.shopTomb=S.shopTomb||{};
  S.shopTomb[CAT_PREFIX+id]={rev:nextRev()};
  saveS();Sync.schedule();renderCats();render();
  showToast(hit.length?('Gelöscht · '+hit.length+' Artikel nach „Sonstiges"'):'Gelöscht');
}

// ════════ Artikel bearbeiten ════════
function openItem(id){
  var it=byId(id);
  if(!it)return;
  _editId=id;
  document.getElementById('shopItemName').value=it.n||'';
  document.getElementById('shopItemQty').value=it.q||'';
  document.getElementById('shopItemIcon').value=it.ic||'🛒';
  var sel=document.getElementById('shopItemCat');
  sel.innerHTML=allCats().map(function(c){return '<option value="'+c.id+'">'+esc(c.ic+' '+c.label)+'</option>';}).join('');
  sel.value=cat(it.c||'sonst').id;
  var pv=window.NTPantry?NTPantry.plasticOf(it):(it.pl===1||it.pl===0?it.pl:null);
  var ps=document.getElementById('shopItemPl');
  if(ps)ps.value=pv===null?'':String(pv);
  var info=document.getElementById('shopItemSrc');
  if(info){
    var src=srcLine(it);
    info.innerHTML=src
      ?'<div style="background:var(--gl);border:1px solid var(--br);border-radius:10px;padding:8px 10px;font-size:11px;color:var(--mu);margin-top:10px;">🧾 '+esc(src)+'</div>'
      :'';
  }
  openOv('shopItemOv');
}
function saveItem(){
  var it=_editId?byId(_editId):null;
  if(!it){closeOv('shopItemOv');return;}
  var n=document.getElementById('shopItemName').value.trim();
  if(!n){showToast('Bitte einen Namen angeben');return;}
  it.n=n;
  it.q=document.getElementById('shopItemQty').value.trim();
  it.c=document.getElementById('shopItemCat').value||'sonst';
  it.ic=document.getElementById('shopItemIcon').value.trim()||'🛒';
  // Plastik von Hand: am Eintrag und am passenden Vorrats-Artikel (#386).
  var ps=/** @type {HTMLSelectElement|null} */ (document.getElementById('shopItemPl'));
  var plv=ps&&(ps.value==='1'||ps.value==='0')?+ps.value:null;
  if(ps){if(plv===null)delete it.pl;else it.pl=plv;if(window.NTPantry)NTPantry.setPlastic(it,plv);}
  it.rev=nextRev();
  // Die einzige Stelle, an der ein Mensch eine Kategorie bewusst setzt.
  rememberCat(it.n,it.c,it.ic);
  noteRecent(it);
  saveS();Sync.schedule();render();
  _editId=null;
  closeOv('shopItemOv');
  showToast('Gespeichert ✓');
}
function deleteItem(){
  if(!_editId)return;
  remove(_editId);
  _editId=null;
  closeOv('shopItemOv');
  showToast('Entfernt');
}

// ════════ Rezept-Zutaten übernehmen ════════
// Zutaten aus beliebiger Quelle (gespeichertes Rezept oder frischer Link-Import)
// auf den Zettel legen. Vorhandene Artikel werden nicht dupliziert, sondern
// bekommen das Rezept als Herkunft angehängt und ihre Menge aufaddiert.
// Was der Vorrat schon deckt, kommt gar nicht erst auf den Zettel (#334,
// NTPantry.shortfall) — teilweise Gedecktes nur mit der Restmenge in Gramm.
// Rückgabe: {added, merged, total, pantry, part} für eine ehrliche Rückmeldung
// (pantry = ganz im Vorrat, part = nur der Rest auf dem Zettel).
// opts.checked: die Vorschau (recipePreview) hat den Vorrat schon verrechnet und
// der Nutzer hat gewählt — dann kein zweiter Abzug.
/** @param {Array<any>} ings @param {string} recipeName @param {{checked?:boolean}} [opts] */
function addIngredients(ings,recipeName,opts){
  var added=0,merged=0,sf={ings:ings||[],covered:0,partial:0};
  if(!(opts&&opts.checked)&&window.NTPantry&&NTPantry.shortfall)sf=NTPantry.shortfall(ings||[]);
  sf.ings.forEach(function(ing){
    if(!ing)return;
    var nm=String(ing.name||ing.n||'').trim();
    if(!nm)return;
    var q=ing.q||(ing.amount?Math.round(ing.amount)+' g':'');
    var existed=!!findByName(nm);
    if(!add(nm,q,'',ing.emoji||ing.ic||'',{recipe:recipeName,mergeQty:true}))return;
    if(existed)merged++;else added++;
  });
  return {added:added,merged:merged,total:added+merged,pantry:sf.covered,part:sf.partial};
}
// Die Rückmeldung zu addIngredients, für alle Aufrufer gleich.
/** @param {any} r @param {string} [from] z. B. „ aus 5 Tagen“ */
function resultText(r,from){
  var vr=r.pantry?' · '+r.pantry+' schon im Vorrat':'';
  if(!r.total)return r.pantry?('Alles schon im Vorrat ✓ ('+r.pantry+' Zutat'+(r.pantry===1?'':'en')+')'):'Nichts zu übernehmen';
  return r.merged
    ? (r.total+' Zutaten'+(from||'')+' auf dem Zettel – '+r.merged+' war'+(r.merged===1?'':'en')+' schon drauf'+vr)
    : (r.total+' Zutaten'+(from||'')+' auf dem Einkaufszettel ✓'+vr);
}
function shopToast(r){showToast(resultText(r));}
function addRecipe(recipeId,portions,orig){
  var rec=null;
  try{rec=(recipes||[]).find(function(r){return r.id===recipeId;});}catch(e){}
  if(!rec){showToast('Rezept nicht gefunden');return;}
  var p=parseFloat(portions)||1;
  // Was gekocht wird: die fuer die eigenen Angaben angepasste Fassung (NTBook.view).
  var src=(window.NTBook&&NTBook.view)?NTBook.view(rec,!!orig).ingredients:(rec.ingredients||[]);
  var ings=src.map(function(ing){
    return {name:bookIngShort(ing)||ing.name,amount:Math.round((ing.amount||100)*p),emoji:ing.emoji||''};
  });
  shopToast(addIngredients(ings,rec.name));
}

// ════════ Vorschau „Zutaten auf den Einkaufszettel“ (#planShopOv) ════════
// Eine Vorschau für alle Wege, Rezept-Zutaten auf den Zettel zu bringen: den
// Wocheneinkauf (NTPlan.weekToShop, nur die Zusammenfassung) und ein einzelnes
// Rezept (Kochbuch → 🛒 Einkaufen, das Angebot nach dem Anlegen, 📷 Rezept-Foto
// am Zettel) mit Portionen und abwählbaren Zeilen (shopRecipeRows). Auf den
// Zettel kommt erst etwas mit „Auf den Zettel“ — ✕, Grund und der Nebenknopf
// lassen ihn unberührt.
/** @type {any} */
var _prev=null;
function previewEl(id){return document.getElementById(id);}
/** @param {{title:string,no?:string,go:Function,rows?:boolean}} o */
function previewShow(o){
  var t=previewEl('planShopTitle');if(t)t.textContent=o.title;
  var no=previewEl('planShopNo');if(no)no.textContent=o.no||'Abbrechen';
  var go=/** @type {HTMLButtonElement|null} */ (previewEl('planShopGo'));if(go)go.disabled=false;
  if(!o.rows){
    var pe=previewEl('planShopPort');if(pe){pe.innerHTML='';pe.classList.add('hidden');}
    var re=previewEl('planShopRows');if(re)re.innerHTML='';
  }
  _prev=o;
  openOv('planShopOv');
}
function previewGo(){
  var o=_prev;_prev=null;
  if(o&&o.go)o.go(o);else closeOv('planShopOv');
}
function recipeById(id){
  try{return (recipes||[]).find(function(r){return r.id===id;})||null;}catch(e){return null;}
}
// Rezept-Zutaten in der Fassung, die gekocht wird (NTBook.view), je Portion.
function previewIngs(o){
  var rec=recipeById(o.id);if(!rec)return [];
  var src=(window.NTBook&&NTBook.view)?NTBook.view(rec,o.orig).ingredients:(rec.ingredients||[]);
  // 🍽 ist der Platzhalter des Editors — dann rät der Zettel das Symbol (guess).
  return src.map(function(g){return {name:bookIngShort(g)||g.name,emoji:(g.emoji&&g.emoji!=='🍽')?g.emoji:'',amount:g.amount||0};});
}
function previewCalc(o){
  var items=(window.NTPantry&&NTPantry.list)?NTPantry.list():[];
  o.list=shopRecipeRows(previewIngs(o),o.p,items);
  // Von Hand An- oder Abgewähltes übersteht das Umrechnen der Portionen.
  o.list.forEach(function(r){var k=r.name.toLowerCase();if(Object.prototype.hasOwnProperty.call(o.user,k))r.on=o.user[k];});
}
// opts.fresh: direkt nach dem Anlegen — der Nebenknopf heißt dann „Nur Rezept
// speichern“ (gespeichert ist es da schon; auf den Zettel kommt nichts).
/** @param {string} recipeId @param {number} [portions] @param {boolean} [orig] @param {{fresh?:boolean}} [opts] */
function recipePreview(recipeId,portions,orig,opts){
  var rec=recipeById(recipeId);
  if(!rec){showToast('Rezept nicht gefunden');return;}
  opts=opts||{};
  var p=Math.max(1,Math.min(99,Math.round(+(portions||0)||rec.baseServings||1)));
  var o={title:'🛒 Zutaten auf den Zettel',no:opts.fresh?'Nur Rezept speichern':'Abbrechen',rows:true,
    id:rec.id,name:rec.name,emoji:rec.emoji||'📋',orig:!!orig,p:p,user:{},list:[],go:recipeGo};
  previewCalc(o);
  previewShow(o);
  previewRender();
}
var PREV_NOTE={buy:'',part:'teilweise im Vorrat · nur der Rest',have:'im Vorrat',unk:'auch im Vorrat – Menge prüfen',
  basic:'Grundzutat – meist zu Hause',noqty:'ohne Mengenangabe'};
function previewRow(r,i){
  var q=(r.st==='noqty'||!(r.full>0))?'—':((r.st==='have'||r.st==='basic')?r.full:r.amount)+' g';
  var note=PREV_NOTE[r.st]||'';
  if(r.st==='part')note='im Vorrat · fehlen '+r.amount+' von '+r.full+' g';
  return '<label class="shop-prev-row'+(r.on?'':' off')+'" for="shopPrevOn'+i+'">'
    +'<input type="checkbox" id="shopPrevOn'+i+'"'+(r.on?' checked':'')+' data-act="NTShop.previewToggle" data-args="'+esc(JSON.stringify([i]))+'">'
    +'<span class="shop-prev-n">'+esc((r.emoji?r.emoji+' ':'')+r.name)+(note?'<small>'+esc(note)+'</small>':'')+'</span>'
    +'<span class="shop-prev-q">'+esc(q)+'</span></label>';
}
function previewSum(){
  var o=_prev;if(!o||!o.rows)return;
  var c=shopRowsCount(o.list);
  var sum=previewEl('planShopSum');
  if(sum)sum.innerHTML='<b>'+c.n+' Zutat'+(c.n===1?'':'en')+'</b> auf den Zettel, <b>'+c.have+'</b> '+(c.have===1?'ist':'sind')+' im Vorrat.'
    +(c.part?'<div style="font-size:12px;color:var(--mu);margin-top:4px;">'+c.part+' davon nur teilweise im Vorrat — es kommt nur der Rest auf den Zettel.</div>':'');
  var go=/** @type {HTMLButtonElement|null} */ (previewEl('planShopGo'));
  if(go){go.textContent='Auf den Zettel';go.disabled=!c.n;}
}
function previewRender(){
  var o=_prev;if(!o||!o.rows)return;
  var sub=previewEl('planShopSub');
  if(sub)sub.textContent=o.emoji+' '+o.name;
  var pe=previewEl('planShopPort');
  if(pe){
    pe.classList.remove('hidden');
    pe.innerHTML='<div class="bk-sec"><div class="bk-sh">Einkaufen für</div>'
      +'<div class="bk-scale"><button type="button" data-act="NTShop.previewPortions" data-args="[-1]" aria-label="Eine Portion weniger">−</button>'
      +'<b id="planShopP">'+o.p+'</b><span>Portion'+(o.p===1?'':'en')+'</span>'
      +'<button type="button" data-act="NTShop.previewPortions" data-args="[1]" aria-label="Eine Portion mehr">＋</button></div></div>';
  }
  var re=previewEl('planShopRows');
  if(re)re.innerHTML=o.list.length?o.list.map(previewRow).join(''):'<div class="bk-mu">Dieses Rezept hat keine Zutaten.</div>';
  previewSum();
}
/** @param {number} d */
function previewPortions(d){
  var o=_prev;if(!o||!o.rows)return;
  o.p=Math.max(1,Math.min(99,o.p+d));
  previewCalc(o);previewRender();
}
/** @param {number} i */
function previewToggle(i){
  var o=_prev;if(!o||!o.rows)return;
  var r=o.list[i];if(!r)return;
  var el=/** @type {HTMLInputElement|null} */ (previewEl('shopPrevOn'+i));
  r.on=el?!!el.checked:!r.on;
  o.user[r.name.toLowerCase()]=r.on;
  var row=el&&el.closest('.shop-prev-row');if(row)row.classList.toggle('off',!r.on);
  previewSum();
}
function recipeGo(o){
  closeOv('planShopOv');
  var pick=shopRowsPick(o.list);
  if(!pick.length){showToast('Nichts übernommen');return;}
  var r=addIngredients(pick,o.name,{checked:true});
  r.pantry=o.list.filter(function(x){return x.st==='have'&&!x.on;}).length;
  shopToast(r);
}
// 📷 Rezept-Foto am Zettel: der Foto-Ablauf des Kochbuchs (NTPlan), danach
// diese Vorschau.
function recipePhoto(){
  if(!window.NTPlan||!NTPlan.photoToShop){showToast('Rezept-Foto nicht verfügbar');return;}
  NTPlan.photoToShop();
}

// ── Boot: höchste bekannte rev merken, dann einmal abgleichen ──
function boot(){
  list().forEach(function(it){if((it.rev||0)>_lastRev)_lastRev=it.rev;});
  customCats().forEach(function(c){if((c.rev||0)>_lastRev)_lastRev=c.rev;});
  Object.keys(S.shopTomb||{}).forEach(function(id){
    var t=S.shopTomb[id];if(t&&(t.rev||0)>_lastRev)_lastRev=t.rev;
  });
  render();
  Sync.run();
}
document.addEventListener('visibilitychange',function(){
  if(!document.hidden)Sync.run();
});

window.NTShop={
  boot:boot,open:openList,close:closeList,render:render,renderCard:renderCard,renderHubRow:renderHubRow,
  add:add,addMany:addMany,toggle:toggle,remove:remove,clearDone:clearDone,toggleDone:toggleDone,
  submitInput:submitInput,inputKey:inputKey,suggest:suggest,addFromSuggest:addFromSuggest,
  openCatalog:openCatalog,catalogQuery:catalogQuery,tileTap:tileTap,addCatQuery:addCatQuery,
  openItem:openItem,saveItem:saveItem,deleteItem:deleteItem,addRecipe:addRecipe,addIngredients:addIngredients,resultText:resultText,
  previewShow:previewShow,previewGo:previewGo,recipePreview:recipePreview,previewPortions:previewPortions,
  previewToggle:previewToggle,recipePhoto:recipePhoto,
  openSync:openSync,renderSyncUI:renderSyncUI,openLinks:openLinks,syncNow:syncNow,
  openCount:function(){return openItems().length;},
  openCats:openCats,renderCats:renderCats,catAdd:catAdd,catSave:catSave,catMove:catMove,catDelete:catDelete,
  guess:guess,rememberCat:rememberCat,
  Sync:Sync,CATS:BUILTIN,allCats:allCats,
};
})();
