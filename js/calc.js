// @ts-check
// NutriTrack – Rechenkern (#255). Klassisches Script, VOR dem grossen Inline-Block
// in index.html eingebunden: Funktionsdeklarationen werden nur innerhalb ihres
// eigenen Scripts gehoben, und der Inline-Block ruft today()/loadS() beim Start.
//
// Die Funktionen stehen hier UNVERAENDERT (Name, Signatur, Rumpf) wie vorher in
// index.html und bleiben global – keine Aufrufstelle hat sich geaendert. Was S
// liest, liest es weiter als Globales; die Tests setzen S im Kontext vor dem
// Laden (tools/test/calc.test.js laedt die Datei per `vm` wie ein Browser-
// Script – ein `module.exports` hier liesse tsc die Datei als CommonJS-Modul
// lesen, und ihre Funktionen waeren fuer alle anderen Dateien nicht mehr
// global). Neue reine Rechenfunktionen entstehen hier, nicht in index.html, und
// wer eine Funktion hier aendert, aendert oder ergaenzt ihren Test in
// tools/test/calc.test.js im selben PR.
//
// Reinheitsregel (tools/check.js): kein document., localStorage, fetch(,
// showToast, openOv, setTimeout. Was speichert (saveS) oder Fotos loescht
// (delPhotoIfUnused), ruft dafuer die globale Funktion aus index.html.

// ── Zustand laden ──
// Die Zusammenfuehrung von loadS(): FLACH. Ein alter Stand ohne ein neues
// Unterfeld (etwa macroGoalG.fat) ersetzt das ganze Vorgabe-Objekt – so ist
// es heute, die Tests halten es fest.
function mergeState(state,saved){Object.assign(state,saved);return state;}

// B3 learning: absence means "not tracked", never "not eaten". Historical
// imports without trustworthy local-day timestamps cannot teach meal times.
function uiMealPattern(days,slot,key,options){
  var opts=options||{},keys=[],seen=0,times=[],recent=0;
  for(var i=1;i<=28;i++){
    var date=addDays(key,-i),day=days&&days[date];
    if(opts.since&&date<opts.since)continue;
    if(!day||day._compressed||!day.meals)continue;
    var used=['breakfast','lunch','dinner','snack'].some(function(m){return (day.meals[m]||[]).some(function(e){return e&&Number(e.kcal)>0;});});
    if(!used)continue;
    keys.push(date);
    var entries=(day.meals[slot]||[]).filter(function(e){return !!e;});
    if(!entries.length)continue;
    seen++;if(keys.length<=7)recent++;
    var at=entries.filter(function(e){return !e._fromPlan&&!e._recurId;}).map(function(e){
      var t=typeof e.addedAt==='number'?e.addedAt:Date.parse(e.addedAt||'');
      var d=new Date(t);if(!Number.isFinite(t))return null;
      var k=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
      return k===date?d.getHours()*60+d.getMinutes():null;
    }).filter(function(t){return t!==null;});
    if(at.length)times.push(Math.min.apply(null,at));
  }
  var median=function(values){var a=values.slice().sort(function(a,b){return a-b;});return a.length?(a[Math.floor((a.length-1)/2)]+a[Math.ceil((a.length-1)/2)])/2:null;};
  var center=median(times),spread=center===null?null:median(times.map(function(t){return Math.abs(t-center);}));
  var enough=keys.length>=14,regular=enough&&seen/keys.length>=0.65&&recent>=Math.min(4,keys.length);
  return {days:keys.length,observed:seen,timed:times.length,regular:regular,minute:center,window:spread===null?30:Math.max(20,Math.min(90,Math.round(spread*2+20))),reason:!enough?'Noch zu wenige genutzte Ernährungstage':!regular?'Diese Mahlzeit wird gewöhnlich nicht regelmäßig erfasst':times.length<5?'Noch zu wenige verlässliche Erfassungszeiten':'Aus genutzten Ernährungstagen und üblichen Erfassungszeiten gelernt'};
}
function uiMealReminder(days,slot,key,now,preference,pattern){
  var p=preference||{},mode=p.mode||'auto';
  if(mode==='never'||p.dismissedDay===key||Number(p.snoozeUntil)>now)return null;
  if(days&&days[key]&&days[key].meals&&(days[key].meals[slot]||[]).length)return null;
  var minute,window=30,reason;
  if(mode==='always'){
    var match=/^([01]\d|2[0-3]):([0-5]\d)$/.exec(p.time||'');
    if(!match)return null;minute=Number(match[1])*60+Number(match[2]);reason='Du hast „Immer erinnern“ für diese Uhrzeit gewählt';
  }else{
    if(!pattern||!pattern.regular||pattern.timed<5||pattern.minute===null)return null;
    minute=pattern.minute;window=pattern.window;reason=pattern.reason+' ('+pattern.observed+'/'+pattern.days+' Tage)';
  }
  var date=new Date(now),startAt=new Date(date.getFullYear(),date.getMonth(),date.getDate(),0,minute).getTime();
  var snooze=new Date(Number(p.snoozeUntil)||0),snoozeKey=snooze.getFullYear()+'-'+pad(snooze.getMonth()+1)+'-'+pad(snooze.getDate());
  if(snoozeKey===key)startAt=Math.max(startAt,Number(p.snoozeUntil));
  if(now<startAt||now>startAt+window*60000)return null;
  return {id:'meal-'+slot+'-'+key,source:'meal',slot:slot,priority:3,title:({breakfast:'Frühstück',lunch:'Mittagessen',dinner:'Abendessen',snack:'Snack'})[slot]+' erfassen?',detail:'Falls du etwas eintragen möchtest.',reason:reason,kind:'hint',expiresAt:startAt+window*60000};
}
function uiPrioritySort(candidates,hidden,now){
  return (candidates||[]).filter(function(c){return c&&(c.kind==='running'||(!(hidden&&Number(hidden[c.id])>now)&&(!c.expiresAt||c.expiresAt>=now)));}).slice().sort(function(a,b){return a.priority-b.priority||String(a.id).localeCompare(String(b.id));}).slice(0,2);
}

// ── Datum ──
function today(){var d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function pad(n){return n<10?'0'+n:String(n);}
function addDays(s,d){var p=s.split('-');var dt=new Date(+p[0],+p[1]-1,+p[2]);dt.setDate(dt.getDate()+d);return dt.getFullYear()+'-'+pad(dt.getMonth()+1)+'-'+pad(dt.getDate());}
function fmtDate(s){var t=today();if(s===t)return'Heute';if(s===addDays(t,-1))return'Gestern';var p=s.split('-');return new Date(+p[0],+p[1]-1,+p[2]).toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'});}
// Ortszeit 'JJJJ-MM-TT' + 'HH:MM' → Zeitstempel. In der Nacht der Rückstellung
// (Oktober) gibt es 02:00–02:59 zweimal; new Date() nimmt immer die erste,
// ein „jetzt“ eingetragenes 02:05 läge dann eine Stunde zurück (#345). Von
// beiden gilt die späteste, die nicht nach `nowMs` liegt (1 Min. Spielraum),
// sonst die frühere.
/** @param {string} key @param {string} timeStr @param {number} [nowMs] */
function localTs(key,timeStr,nowMs){
  var p=(key||'').split('-'),t=(timeStr||'').split(':');
  if(p.length!==3)return Date.now();
  var d=new Date(+p[0],+p[1]-1,+p[2],parseInt(t[0],10)||0,parseInt(t[1],10)||0,0,0);
  var a=d.getTime(),b=a+3600000,db=new Date(b);
  if(db.getHours()!==d.getHours()||db.getMinutes()!==d.getMinutes()||db.getDate()!==d.getDate())return a;
  var now=(nowMs==null?Date.now():nowMs)+60000;
  return b<=now?b:a;
}
function isoWeek(d){
  var t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));
  t.setUTCDate(t.getUTCDate()+4-(t.getUTCDay()||7));
  var y=new Date(Date.UTC(t.getUTCFullYear(),0,1));
  // @ts-expect-error Date-Arithmetik ueber valueOf() – laeuft, tsc kennt sie nicht
  return Math.ceil((((t-y)/86400000)+1)/7);
}

// ── Tage und Summen ──
// Macht einen komprimierten Alt-Tag wieder bearbeitbar. Die archivierten
// Summen bleiben als ein Eintrag im Snack erhalten; beim naechsten Start
// komprimiert compressOldDays den Tag erneut — mit der neuen Gesamtsumme.
// _reopened haelt wiederkehrende Mahlzeiten fern (recurring.js).
function reopenArchivedDay(d){
  if(!d||!d._compressed)return d;
  var p={kcal:d.kcal||0,protein:d.protein||0,carbs:d.carbs||0,fat:d.fat||0,sugar:0,fiber:0,salt:0};
  var snack=(p.kcal||p.protein||p.carbs||p.fat)
    ?[Object.assign({name:'Archivierte Tageswerte',emoji:'📦',_archived:true,amount:100,per100:p},p)]:[];
  ['_compressed','kcal','protein','carbs','fat'].forEach(function(k){delete d[k];});
  d.meals={breakfast:[],lunch:[],dinner:[],snack:snack};
  d.water=d.water||0;
  d.exercise=[];
  d._reopened=true;
  return d;
}
function getDay(){
  var d=S.days[S.currentDate];
  if(!d){d={meals:{breakfast:[],lunch:[],dinner:[],snack:[]},water:0,exercise:[]};S.days[S.currentDate]=d;}
  // Komprimierte Alt-Tage (siehe compressOldDays) werden wieder aufgemacht,
  // sonst gingen Eintraege dort still verloren (#232).
  if(d._compressed)reopenArchivedDay(d);
  if(!d.meals)d.meals={breakfast:[],lunch:[],dinner:[],snack:[]};
  if(!d.exercise)d.exercise=[];
  return d;
}
function calcM(arr){return arr.reduce(function(a,e){return{kcal:a.kcal+(e.kcal||0),protein:a.protein+(e.protein||0),carbs:a.carbs+(e.carbs||0),fat:a.fat+(e.fat||0),sugar:a.sugar+(e.sugar||0),fiber:a.fiber+(e.fiber||0),salt:a.salt+(e.salt||0)};},{kcal:0,protein:0,carbs:0,fat:0,sugar:0,fiber:0,salt:0});}
function ingTotal(ings){return(ings||[]).reduce(function(a,g){var r=(g.amount||0)/100;return{kcal:a.kcal+(g.per100.kcal||0)*r,protein:a.protein+(g.per100.protein||0)*r,carbs:a.carbs+(g.per100.carbs||0)*r,fat:a.fat+(g.per100.fat||0)*r,sugar:a.sugar+(g.per100.sugar||0)*r,fiber:a.fiber+(g.per100.fiber||0)*r,salt:a.salt+(g.per100.salt||0)*r};},{kcal:0,protein:0,carbs:0,fat:0,sugar:0,fiber:0,salt:0});}
function scaleNutrients(t,factor){return{kcal:t.kcal*factor,protein:t.protein*factor,carbs:t.carbs*factor,fat:t.fat*factor,sugar:(t.sugar||0)*factor,fiber:(t.fiber||0)*factor,salt:(t.salt||0)*factor};}
// Summe als Kurztext (Picker, Bearbeiten, Rezept-Editor, Wochenplan).
function totalStr(t){return Math.round(t.kcal)+' kcal · P'+Math.round(t.protein)+'g K'+Math.round(t.carbs)+'g F'+Math.round(t.fat)+'g';}

// ── Kalorien-Ampel ──
function _kcalAmpel(goal,eaten,S,ctx){
  // Liefert {state:'balanced'|'over'|'open', text}.
  // ctx (optional, vom Aufrufer): {isToday:boolean, hour:0-23}. Heute vor 20 Uhr
  // ist „unter Ziel" noch kein Alarm, sondern neutral ('open'). Ohne ctx: wie bisher.
  // ±10 % Toleranz = grün. Außerhalb: Bewertung anhand Diät-Ziel
  // (lose/gain/maintain), abgeleitet aus S.goalWeight vs S.weight.
  var diff=goal-eaten;
  var pct=goal?Math.round(Math.abs(diff)/goal*100):0;
  if(pct<=10)return {state:'balanced',text:'✓ im Plan ('+pct+' %)'};
  var dir='maintain';
  if(S&&S.goalWeight&&S.weight){
    if(S.goalWeight<S.weight-0.5)dir='lose';
    else if(S.goalWeight>S.weight+0.5)dir='gain';
  }
  if(diff<0){
    // über dem Kalorienziel
    if(dir==='gain')return {state:'balanced',text:'⬈ '+pct+' % über Ziel · super, baut auf'};
    return {state:'over',text:'⬈ '+pct+' % über Ziel · ein paar Schritte gehen?'};
  }
  // unter dem Kalorienziel
  if(dir==='lose')return {state:'balanced',text:'⬊ '+pct+' % unter Ziel · gut für dein Defizit'};
  if(ctx&&ctx.isToday&&typeof ctx.hour==='number'&&ctx.hour<20)return {state:'open',text:'noch '+Math.round(diff)+' kcal offen'};
  return {state:'over',text:'⬊ '+pct+' % unter Ziel · noch etwas essen!'};
}

// ── Makro-Ziele ──
function dietMacroTargets(kcal){
  var prefs=S.dietPrefs||[];
  if(prefs.indexOf('Keto')>=0)
    return{protein:Math.round(kcal*0.25/4),carbs:Math.round(kcal*0.05/4),fat:Math.round(kcal*0.70/9)};
  if(prefs.indexOf('Low Carb')>=0)
    return{protein:Math.round(kcal*0.30/4),carbs:Math.round(kcal*0.20/4),fat:Math.round(kcal*0.50/9)};
  if(prefs.indexOf('High Protein')>=0)
    return{protein:Math.round(kcal*0.35/4),carbs:Math.round(kcal*0.40/4),fat:Math.round(kcal*0.25/9)};
  return calcMacroTargets(kcal);
}
function getMacroTargets(){
  if(S.macroGoalMode==='gram'&&S.macroGoalG&&S.macroGoalG.protein){
    return{protein:S.macroGoalG.protein,carbs:S.macroGoalG.carbs,fat:S.macroGoalG.fat};
  }
  return dietMacroTargets(S.goal);
}
function calcMacroTargets(kcal){
  // Standard: 25% Protein, 45% Kohlenhydrate, 30% Fett
  return{
    protein:Math.round(kcal*0.25/4),
    carbs:Math.round(kcal*0.45/4),
    fat:Math.round(kcal*0.30/9)
  };
}

// ── Schwangerschaft ──
function calcSSW(etVal){
  var et=new Date(etVal);
  var lmp=new Date(et.getTime()-280*24*3600000);
  // @ts-expect-error Date-Arithmetik ueber valueOf() – laeuft, tsc kennt sie nicht
  return Math.floor((new Date()-lmp)/(7*24*3600000));
}
function getPregAddFromState(){
  /** @type {any} S.pregnant ist 0, '0'–'3' oder 'et' (Literal in index.html); parseInt nimmt nur string, deshalb any */
  var mode=S.pregnant;
  if(mode==='et'&&S.pregnantET){
    var ssw=calcSSW(S.pregnantET);
    var tri=ssw<=12?1:ssw<=27?2:3;
    return [0,0,300,500][tri];
  }
  return [0,0,300,500][parseInt(mode)]||0;
}

// ── Portionsgedächtnis ──
// ── Portionsgedächtnis ──
function rememberPortion(name,amount){
  if(!name||!amount)return;
  if(!S.portionMemory)S.portionMemory={};
  S.portionMemory[name.toLowerCase()]=amount;
  saveS();
}

function recallPortion(name){
  if(!S.portionMemory)return null;
  return S.portionMemory[(name||'').toLowerCase()]||null;
}

// ── Komprimierung alter Tage ──
// ── localStorage Komprimierung (alte Tage) ──
function compressOldDays(){
  var cutoff=addDays(today(),-90);// Tage älter als 90 Tage komprimieren
  var changed=false;
  Object.keys(S.days).forEach(function(d){
    if(d<cutoff&&S.days[d]&&!S.days[d]._compressed){
      var day=S.days[d];
      // Fehlende meals, Slots oder leere Eintraege zaehlen als leer (wie
      // dayTotals in js/stats.js). Ein Wurf hier stoppte die Verdichtung bei
      // jedem Start, und der Speicher wuchs weiter (#281).
      var m=day.meals||{};
      var all=[].concat(m.breakfast||[],m.lunch||[],m.dinner||[],m.snack||[]).filter(Boolean);
      var t=calcM(all);
      // Nur Summen behalten, Details + Fotos löschen — Fotos erst nach dem
      // Ersetzen, und nur wenn keine Vorlage/Kopie sie noch nutzt (#234).
      S.days[d]={_compressed:true,kcal:Math.round(t.kcal),protein:Math.round(t.protein),carbs:Math.round(t.carbs),fat:Math.round(t.fat),water:day.water||0};
      all.forEach(function(e){delPhotoIfUnused(e.mealPhotoId);});
      changed=true;
    }
  });
  if(changed){saveS();console.log('[NutriTrack] Alte Tage komprimiert');}
}

// ── Emoji ──
// „Beeren“ ist kein Bier und „Schweinebauch“ kein Wein: beer/wine nur als
// ganzes Wort, wein nicht hinter „sch“.
function emo(n){
  var nl=(n||'').toLowerCase();
  /** @type {Array<[RegExp,string]>} */
  var m=[[/banane/,'🍌'],[/apfel|äpfel/,'🍎'],[/birne/,'🍐'],[/orange|mandarine/,'🍊'],[/erdbeere/,'🍓'],[/blaubeer|heidelbeer/,'🫐'],[/himbeere/,'🫐'],[/kirsch/,'🍒'],[/trauben/,'🍇'],[/kiwi/,'🥝'],[/mango/,'🥭'],[/avocado/,'🥑'],[/melone/,'🍉'],[/pfirsich|nektarine/,'🍑'],[/tomate/,'🍅'],[/gurke/,'🥒'],[/karott|möhre/,'🥕'],[/brokkoli/,'🥦'],[/blumenkohl/,'🥦'],[/spinat/,'🥬'],[/salat|rucola|kohl/,'🥬'],[/paprika/,'🫑'],[/pilz|champignon/,'🍄'],[/kartoffel/,'🥔'],[/süßkartoffel/,'🍠'],[/mais/,'🌽'],[/hähnchen|huhn|chicken|hühnerbrust/,'🍗'],[/rind|beef|hack/,'🥩'],[/pute|turkey/,'🦃'],[/lachs|salmon/,'🐟'],[/thunfisch|tuna/,'🐠'],[/garnele|shrimp/,'🦐'],[/\bei\b|eier|egg/,'🥚'],[/milch|milk/,'🥛'],[/käse|cheese/,'🧀'],[/joghurt|yogurt/,'🥣'],[/quark/,'🥄'],[/butter/,'🧈'],[/brot|bread/,'🍞'],[/brötchen/,'🥖'],[/haferflocken|oat/,'🌾'],[/müsli|granola/,'🥣'],[/reis|rice/,'🍚'],[/pasta|nudel|spaghetti/,'🍝'],[/mandel|cashew|erdnuss|walnuss|nuss/,'🥜'],[/chiasamen|sesam/,'🌱'],[/öl|oil/,'🫙'],[/linsen|bohne|kichererbse/,'🫘'],[/tofu|tempeh/,'🧆'],[/schokolade|chocolate|nutella/,'🍫'],[/chips/,'🥔'],[/honig|honey/,'🍯'],[/protein|whey/,'💪'],[/pizza/,'🍕'],[/burger|hamburger/,'🍔'],[/pommes/,'🍟'],[/sushi/,'🍣'],[/döner/,'🥙'],[/kaffee|coffee|espresso/,'☕'],[/tee|tea/,'🍵'],[/saft|juice/,'🧃'],[/cola/,'🥤'],[/bier|\bbeer\b/,'🍺'],[/(^|[^h])wein|\bwine\b/,'🍷'],[/salami|speck|schinken|wurst|fleischsalat/,'🍖'],[/skyr/,'🥛'],[/marmelade/,'🍓']];
  for(var i=0;i<m.length;i++)if(m[i][0].test(nl))return m[i][1];
  return'🍽';
}
// Symbol aus fremder Quelle (Share-Link, Partner, Plan-Sync): kurz halten und
// ohne HTML-Zeichen — die Anzeige escaped zusaetzlich (#236).
function safeEmoji(s,fb){s=String(s==null?'':s).replace(/[&<>"'`=\\/]/g,'').slice(0,16);return s||fb||'';}

// ── Suche ──
function fuzzy(item,q){
  var ql=(q||'').toLowerCase().trim();if(!ql)return 1;
  var n=item.n.toLowerCase(),s=(item.s||'').toLowerCase();
  if(n===ql)return 5;if(n.startsWith(ql))return 4;
  var w=n.split(/\s+/);for(var i=0;i<w.length;i++)if(w[i].startsWith(ql))return 3;
  if(n.includes(ql))return 2;if(s.includes(ql))return 2;
  if(ql.length>=4&&(n.includes(ql.slice(0,-1))||s.includes(ql.slice(0,-1))))return 1;
  return 0;
}
function dbPer100(f){
  // Die Basis-DB (js/fooddb.js) fuehrt nur k/p/c/f, die erzeugte USDA-Ergaenzung
  // (js/fooddb-usda.js) zusaetzlich g Zucker, b Ballaststoffe, l Salz. Fehlende
  // Felder bleiben 0 — so lesen beide Quellen ueber denselben Weg.
  // src:'db' haelt die Herkunft fest: KH der eingebauten DB sind wie bei USDA
  // Gesamt-KH inklusive Ballaststoffe, Etiketten (Open Food Facts) fuehren sie
  // ohne. Die Ampel rechnet damit auf Etikett-KH um (#297).
  return{kcal:f.k,protein:f.p,carbs:f.c,fat:f.f,sugar:f.g||0,fiber:f.b||0,salt:f.l||0,src:'db'};
}

// ── Teilen: kcal einer Sendung ──
// Menge aus dem Share-Format — so gerechnet wie beim Sender, damit Vorschau,
// Senderzusammenfassung und Import dieselben kcal zeigen (#246):
// Rezeptzutat ohne Menge (fehlt/null/0) = 0 g, denn ingTotal() rechnet (amount||0);
// Lebensmittel-Eintrag (t:'f') ohne Menge = 100 g, denn _encEntry schreibt bei
// Alteinträgen ohne per100 die Gesamtwerte als p, und der Editor nimmt (amount||100).
// Naehrwerte pro 100 g ins Share-Format und zurueck. Zucker (g), Ballaststoffe (b)
// und Salz (l) reisen nur mit, wenn sie > 0 sind — aeltere Sendungen ohne sie
// lesen sich damit wie bisher als 0.
function _shPer100Enc(p){
  p=p||{};
  var r1=function(v){return Math.round((v||0)*10)/10;};
  var o={k:Math.round(p.kcal||0),pr:r1(p.protein),c:r1(p.carbs),f:r1(p.fat)};
  if(r1(p.sugar)>0)o.g=r1(p.sugar);
  if(r1(p.fiber)>0)o.b=r1(p.fiber);
  if(Math.round((p.salt||0)*100)>0)o.l=Math.round((p.salt||0)*100)/100;
  return o;
}
function _shPer100Dec(p){
  p=p||{};
  return{kcal:p.k||0,protein:p.pr||0,carbs:p.c||0,fat:p.f||0,sugar:p.g||0,fiber:p.b||0,salt:p.l||0};
}
function _shIngA(a){return parseFloat(a)||0;}
function _shFoodA(a){return parseFloat(a)||100;}
function _mmKcal(mm){
  var k=0;
  Object.keys(mm||{}).forEach(function(m){
    (mm[m]||[]).forEach(function(x){
      if(x.t==='r')k+=(x.i||[]).reduce(function(s,i){return s+(i.p.k||0)*_shIngA(i.a)/100;},0)*(x.p||1);
      else k+=(x.p.k||0)*_shFoodA(x.a)/100;
    });
  });
  return k;
}

// ── Sport ──
// MET-Werte: js/metdb.js (window.MET_DB, NTMet.lookup), erzeugt von
// tools/build-met.js aus dem 2024 Adult Compendium of Physical Activities.
// Rangfolge der Suche: eigener Bibliothekseintrag MIT MET (z.B. ein KI-Wert)
// → Tabelle → null (dann KI oder Offline-Rückfall). Einträge mit met:null
// (nur Name/Emoji) zählen nicht als Treffer. Fehlt metdb.js, bleibt nur die
// Bibliothek, der Rest läuft über KI/Rückfall wie vor der Tabelle.
// Rückfall ohne Treffer: 5 MET, Gewicht S.weight||75 — beides Schätzwerte.
var EXERCISE_FALLBACK_MET=5;

function findExercise(name){
  var nl=String(name||'').trim().toLowerCase();
  if(!nl)return null;
  var le=(S.exerciseLibrary||[]).find(function(e){return e&&e.name&&e.met&&e.name.toLowerCase()===nl;});
  if(le)return{name:le.name,emoji:le.emoji||'🏃',met:le.met,src:'lib'};
  var t=window.NTMet&&NTMet.lookup(name);
  if(t)return{name:t.n,emoji:t.e,met:t.met,src:'table'};
  return null;
}

// Chip-Leiste: Schnellauswahl (NTMet.top) plus eigene Bibliothek. Ein eigener
// Eintrag gleichen Namens ersetzt den Tabellen-Chip (mit ✕ zum Löschen).
function getAllExercises(){
  var byName={};
  (S.exerciseLibrary||[]).forEach(function(le){
    if(le&&le.name)byName[le.name.toLowerCase()]=le;
  });
  var all=[],used={};
  var top=(window.NTMet&&NTMet.top)||[];
  top.forEach(function(n){
    var key=n.toLowerCase();
    if(used[key])return;
    used[key]=1;
    var le=byName[key];
    if(le){all.push({name:le.name,emoji:le.emoji,met:le.met,isLib:true});return;}
    var t=NTMet.lookup(n);
    if(t)all.push({name:t.n,emoji:t.e,met:t.met,isLib:false});
  });
  (S.exerciseLibrary||[]).forEach(function(le){
    if(!le||!le.name)return;
    var key=le.name.toLowerCase();
    if(used[key])return;
    used[key]=1;
    all.push({name:le.name,emoji:le.emoji,met:le.met,isLib:true});
  });
  return all;
}

function getExerciseMet(name,intensity){
  var found=findExercise(name);
  if(found&&found.met)return found.met[intensity]||found.met.medium||EXERCISE_FALLBACK_MET;
  return null;
}

// Dauer im Aktivitätsnamen ("Bouldern 20 min", "45min Laufen", "Radfahren
// 1,5 Std") herauslösen: {name, dur} mit dur in Minuten, 0 = keine Angabe.
// Nur Zahl + Einheit (min/Minute(n)/Std/Stunde(n)/h) als eigenes Wort; eine
// Zahl ohne Einheit bleibt im Namen. Bleibt ohne Dauer kein Name übrig, bleibt
// der Name unverändert.
function splitExerciseDuration(name){
  var raw=String(name||'');
  var re=/(^|\s)(\d+(?:[.,]\d+)?)\s*(minuten|minute|min\.?|stunden|stunde|std\.?|h)(?=\s|[,;-]|$)/i;
  var m=raw.match(re);
  if(!m)return{name:raw.trim(),dur:0};
  var n=parseFloat(m[2].replace(',','.'));
  var unit=m[3].toLowerCase();
  var dur=Math.round(/^(std|stunde|h)/.test(unit)?n*60:n);
  var rest=(raw.slice(0,m.index)+' '+raw.slice(m.index+m[0].length))
    .replace(/\s+/g,' ').replace(/^[\s,;-]+|[\s,;-]+$/g,'');
  if(!rest||!dur)return{name:raw.trim(),dur:0};
  return{name:rest,dur:dur};
}

// Eigene Bibliothek ohne Dauer im Namen (Altbestand aus Eingaben wie
// "Bouldern 20 min"): Name bereinigt, gleicher Name danach nur einmal (der
// erste gewinnt, ein Eintrag MIT MET schlägt einen ohne). Gibt die neue Liste
// zurück, verändert die alte nicht.
function cleanExerciseLibrary(lib){
  var out=[],at={};
  (lib||[]).forEach(function(le){
    if(!le||!le.name)return;
    var e=Object.assign({},le,{name:splitExerciseDuration(le.name).name});
    var k=e.name.toLowerCase();
    if(at[k]===undefined){at[k]=out.length;out.push(e);}
    else if(!out[at[k]].met&&e.met)out[at[k]]=e;
  });
  return out;
}

// Vorschlagsliste am Namensfeld (ersetzt das <datalist>, das Chrome/Android nur
// als leere Kästchen über der Tastatur zeigt). Kandidaten: eigene Bibliothek,
// dann Tabelle (MET_DB). Leere Suche: Bibliothek, dann Tabelle alphabetisch.
// Sonst Rang 3 Name beginnt mit der Eingabe, 2 ein Wort von Name/Synonym
// beginnt damit, 1 irgendwo enthalten; gleicher Rang alphabetisch. Gleicher
// Name (ohne Groß-/Kleinschreibung) nur einmal, der eigene Eintrag gewinnt.
// limit 0 = alle.
function suggestExercises(query,limit){
  var norm=(window.NTMet&&NTMet.norm)||function(x){return String(x||'').toLowerCase().trim();};
  var q=norm(query);
  var cands=[],seen={};
  (S.exerciseLibrary||[]).forEach(function(le){
    if(!le||!le.name)return;
    var k=le.name.toLowerCase();
    if(seen[k])return;
    seen[k]=1;
    cands.push({name:le.name,emoji:le.emoji||'🏃',keys:[norm(le.name)],lib:true});
  });
  (window.MET_DB||[]).forEach(function(it){
    var k=it.n.toLowerCase();
    if(seen[k])return;
    seen[k]=1;
    cands.push({name:it.n,emoji:it.e||'🏃',keys:[norm(it.n)].concat((it.s||[]).map(norm)),lib:false});
  });
  var byName=function(a,b){return a.name.localeCompare(b.name,'de');};
  var out;
  if(!q){
    out=cands.filter(function(c){return c.lib;}).concat(cands.filter(function(c){return !c.lib;}).sort(byName));
  } else {
    var scored=[];
    cands.forEach(function(c){
      var sc=0;
      c.keys.forEach(function(k,i){
        var s=0;
        if(i===0&&k.indexOf(q)===0)s=3;
        else if((' '+k).indexOf(' '+q)!==-1)s=2;
        else if(k.indexOf(q)!==-1)s=1;
        if(s>sc)sc=s;
      });
      if(sc)scored.push({c:c,s:sc});
    });
    scored.sort(function(a,b){return (b.s-a.s)||byName(a.c,b.c);});
    out=scored.map(function(x){return x.c;});
  }
  if(limit)out=out.slice(0,limit);
  return out.map(function(c){return{name:c.name,emoji:c.emoji};});
}


// ── Rezept-Import per URL ──
// Erste http(s)-Adresse im eingefuegten Text, ohne Satzzeichen am Ende; ohne
// Link null. Rezept-Import per URL laeuft ausschliesslich ueber den
// Picker-Link-Tab (picker.js).
function recipeImportExtractUrl(text){
  var m=text.match(/https?:\/\/[^\s"<>]+/);
  return m?m[0].replace(/[.,;:!?)\]]+$/,''):null;
}

// ── Kochbuch (js/cookbook.js) ──
// Rezepte stehen JE PORTION in `recipes` (amount = Gramm je Portion); das
// Kochbuch zeigt und bearbeitet sie fuer das ganze Rezept (baseServings).
// Optionale Zutatenfelder aus dem Import: q = Menge je Portion in der Einheit
// u („EL“, „Dose“, leer = Stueck), t = Text der Quelle ohne Menge.

// „PT1H30M“ (schema.org totalTime) → 90; eine blosse Zahl gilt als Minuten.
function parseIsoDuration(s){
  s=String(s==null?'':s).trim();
  if(/^\d+$/.test(s))return parseInt(s,10);
  var m=s.match(/^P(?:(\d+(?:[.,]\d+)?)D)?(?:T(?:(\d+(?:[.,]\d+)?)H)?(?:(\d+(?:[.,]\d+)?)M)?(?:(\d+(?:[.,]\d+)?)S)?)?$/i);
  if(!m)return 0;
  var n=function(x){return x?parseFloat(x.replace(',','.')):0;};
  return Math.round(n(m[1])*1440+n(m[2])*60+n(m[3])+n(m[4])/60);
}
// „4 Portionen“, „Für 4-6 Personen“, „4“ → 4; nichts Brauchbares → 0.
function parseYield(v){
  var m=String(v==null?'':v).match(/\d+/);
  var n=m?parseInt(m[0],10):0;
  return n>=1&&n<=100?n:0;
}
// Zubereitung → Schritte. Eine Zeile je Schritt; Nummern und Spiegelstriche
// am Anfang fallen weg. Ein einziger langer Absatz wird an Satzenden geteilt
// und zu Schritten von mindestens 120 Zeichen zusammengefasst.
function recipeSteps(text){
  var lines=String(text||'').split(/\r?\n/).map(function(l){
    return l.replace(/^\s*(?:schritt\s*)?\d+\s*[.):]\s*/i,'').replace(/^\s*[-•*–]\s+/,'').trim();
  }).filter(Boolean);
  if(lines.length!==1||lines[0].length<=240)return lines;
  var s=lines[0],parts=[],re=/[.!?]\s+(?=[A-ZÄÖÜ])/g,last=0,m;
  while((m=re.exec(s))){parts.push(s.slice(last,m.index+1).trim());last=m.index+m[0].length;}
  parts.push(s.slice(last).trim());
  var out=[],cur='';
  parts.filter(Boolean).forEach(function(p){
    cur=cur?cur+' '+p:p;
    if(cur.length>=120){out.push(cur);cur='';}
  });
  if(cur){if(out.length&&cur.length<60)out[out.length-1]+=' '+cur;else out.push(cur);}
  return out;
}
// Zeitangaben in einem Schritt → Timer in Sekunden. „10–15 Minuten“ nimmt
// die untere Grenze (lieber zu frueh nachsehen), „1 Std. 30 Min.“ wird ein
// Timer. Hoechstens 24 Stunden, jede Dauer nur einmal.
function stepTimers(text){
  var re=/(\d+(?:[.,]\d+)?)(?:\s*(?:-|–|bis)\s*\d+(?:[.,]\d+)?)?\s*(sekunden|sek\.?|minuten|minute|min\.?|stunden|stunde|std\.?)(?![a-zäöüß])(?:\s*(?:und\s+)?(\d+)\s*(?:minuten|min\.?)(?![a-zäöüß]))?/gi;
  var out=[],seen={},m;
  while((m=re.exec(String(text||'')))){
    var v=parseFloat(m[1].replace(',','.')),u=m[2].toLowerCase(),sec;
    if(/^sek/.test(u))sec=v;
    else if(/^(std|stunde)/.test(u))sec=v*3600+(m[3]?parseInt(m[3],10)*60:0);
    else sec=v*60;
    sec=Math.round(sec);
    if(!(sec>0)||sec>86400||seen[sec])continue;
    seen[sec]=true;
    out.push({sec:sec,label:m[0].trim()});
  }
  return out;
}
// Menge zum Lesen: ab 10 ganze Zahl, darunter Brueche (½, ⅓, ¼ …), sonst
// eine Nachkommastelle mit Komma.
function fmtQty(n){
  n=+n;if(!(n>0))return '';
  if(n>=10)return String(Math.round(n));
  var whole=Math.floor(n),frac=n-whole;
  /** @type {{d:number,v:number,s:string}|null} */
  var best=null;
  /** @type {Array<[number,string]>} */
  var fr=[[0,''],[0.25,'¼'],[1/3,'⅓'],[0.5,'½'],[2/3,'⅔'],[0.75,'¾'],[1,'']];
  fr.forEach(function(f){
    var d=Math.abs(frac-f[0]);
    if(d<0.05&&(!best||d<best.d))best={d:d,v:f[0],s:f[1]};
  });
  if(best){
    var w=whole+(best.v===1?1:0);
    if(best.s)return w?w+' '+best.s:best.s;
    if(w)return String(w);
  }
  return String(Math.round(n*(n<1?100:10))/(n<1?100:10)).replace('.',',');
}
// Zutaten mal Faktor (Portionen umrechnen, Ganzes ↔ je Portion). Kopien —
// das Rezept selbst bleibt, wie es ist.
function scaleIngs(ings,f){
  return (ings||[]).map(function(g){
    var c=JSON.parse(JSON.stringify(g));
    if(c.amount>0)c.amount=Math.round(c.amount*f*10)/10;
    if(c.q>0)c.q=Math.round(c.q*f*1000)/1000;
    return c;
  });
}
// Eine Zutatenzeile fuer p Portionen: {q:'2 EL', n:'Olivenöl', g:'30 g'}.
// Mit Menge aus der Quelle steht sie vorn und das Gramm daneben; sonst Gramm.
function bookIngLine(ing,p){
  var amt=(parseFloat(ing&&ing.amount)||0)*p,g=amt>0?Math.round(amt)+' g':'';
  if(ing&&ing.pu)return {q:fmtQty(amt/100)+' Port.',n:ing.name,g:''};
  if(ing&&(ing.q>0||ing.t)){
    var u=String(ing.u||''),grams=/^(g|gr|gramm|ml)$/i.test(u);
    var q=ing.q>0?(grams?String(Math.round(ing.q*p)):fmtQty(ing.q*p))+(u?' '+u:''):'';
    return {q:q,n:ing.t||ing.name,g:grams?'':g};
  }
  return {q:g,n:ing?ing.name:'',g:''};
}
// „Pasta, vegetarisch , pasta“ → ['Pasta','Vegetarisch']: getrimmt, erster
// Buchstabe gross, ohne Gross/Klein-Dubletten.
function parseTags(s){
  var out=[],seen={};
  (Array.isArray(s)?s:String(s||'').split(',')).forEach(function(t){
    t=String(t||'').replace(/\s+/g,' ').trim();if(!t)return;
    t=t.charAt(0).toUpperCase()+t.slice(1);
    var k=t.toLowerCase();if(seen[k])return;seen[k]=true;out.push(t);
  });
  return out;
}
// Alle Kategorien des Kochbuchs, die haeufigste zuerst.
function bookTags(list){
  var n={};
  (list||[]).forEach(function(r){(r.cat||[]).forEach(function(t){n[t]=(n[t]||0)+1;});});
  return Object.keys(n).sort(function(a,b){return n[b]-n[a]||a.localeCompare(b,'de');});
}
function _bookFold(s){
  return String(s||'').toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');
}
// Suche ueber Name, Kategorien und Zutaten; tag '★' = nur Favoriten.
function bookFilter(list,q,tag){
  var words=_bookFold(q).split(/\s+/).filter(Boolean);
  return (list||[]).filter(function(r){
    if(tag==='★'){if(!r.fav)return false;}
    else if(tag&&(r.cat||[]).indexOf(tag)<0)return false;
    if(!words.length)return true;
    var hay=_bookFold([r.name].concat(r.cat||[],(r.ingredients||[]).map(function(g){return g.name+' '+(g.t||'');})).join(' '));
    return words.every(function(w){return hay.indexOf(w)>=0;});
  });
}
// Sortierung: new (zuletzt angelegt), az, cooked (zuletzt gekocht), often,
// kcal (je Portion aufsteigend), time (schnell zuerst). log = S.cookLog.
function bookSort(list,mode,log){
  log=log||{};
  var lg=function(r){return log[r.id]||{n:0,last:''};};
  var idn=function(r){return parseInt(r.id,10)||0;};
  var out=(list||[]).slice();
  out.sort(function(a,b){
    if(mode==='az')return String(a.name).localeCompare(String(b.name),'de');
    if(mode==='cooked')return (lg(b).last>lg(a).last?1:lg(b).last<lg(a).last?-1:0)||idn(b)-idn(a);
    if(mode==='often')return lg(b).n-lg(a).n||idn(b)-idn(a);
    if(mode==='kcal')return ingTotal(a.ingredients||[]).kcal-ingTotal(b.ingredients||[]).kcal;
    if(mode==='time')return (a.time>0?a.time:1e9)-(b.time>0?b.time:1e9)||idn(b)-idn(a);
    return idn(b)-idn(a);
  });
  return out;
}

// ── Kochbuch: Mahlzeit-Marker (r.meal) ──
// Wozu ein Rezept passt. Getraenk schliesst die anderen aus.
var BOOK_MEALS=['breakfast','lunch','dinner','snack','drink'];
function bookMeals(r){
  var m=(r&&Array.isArray(r.meal))?r.meal:[],out=[];
  BOOK_MEALS.forEach(function(id){if(m.indexOf(id)>=0)out.push(id);});
  return out.indexOf('drink')>=0?['drink']:out;
}
function bookToggleMeal(list,id){
  var m=bookMeals({meal:list});
  if(BOOK_MEALS.indexOf(id)<0)return m;
  if(m.indexOf(id)>=0)return m.filter(function(x){return x!==id;});
  if(id==='drink')return ['drink'];
  return bookMeals({meal:m.filter(function(x){return x!=='drink';}).concat(id)});
}
// Wohin „🎲 Füllen“ ein Rezept setzen darf: nur Fruehstueck, Mittag, Abend
// laut Marker. Ohne Marker, Snack oder Getraenk: nie.
function bookFillSlots(r){
  return bookMeals(r).filter(function(x){return x==='breakfast'||x==='lunch'||x==='dinner';});
}
// Grundrezepte: MorphCook nennt fuer Desserts und Snacks Mittag/Abend.
function bookSeedMeal(r){
  var cat=(r&&r.cat)||[];
  if(cat.indexOf('Dessert')>=0||cat.indexOf('Snack')>=0)return ['snack'];
  return bookMeals(r);
}

// ── Kochbuch: Anpassung an die eigenen Angaben ──
// Welche Angaben ein Rezept umbauen (Tausch-Tabelle js/book-swaps.js).
var BOOK_KEY_LABEL={veg:'vegetarisch',vegan:'vegan',gf:'glutenfrei',lf:'laktosefrei',keto:'Keto',lc:'Low Carb',fish:'ohne Fisch',preg:'Schwangerschaft',nurs:'Stillzeit'};
function bookProfile(S){
  var p=(S&&S.dietPrefs)||[],keys=[];
  var has=function(n){return p.indexOf(n)>=0;};
  if(has('Vegan'))keys.push('vegan','veg');else if(has('Vegetarisch'))keys.push('veg');
  if(has('Glutenfrei'))keys.push('gf');
  if(has('Laktosefrei'))keys.push('lf');
  if(has('Keto'))keys.push('keto');else if(has('Low Carb'))keys.push('lc');
  if(has('Fischallergie'))keys.push('fish');
  if(S&&S.pregnant&&S.pregnant!=='0')keys.push('preg');
  if(S&&(S.nursing==='excl'||S.nursing==='part'))keys.push('nurs');
  var free=(S&&S.dietFree)?[String(S.dietFree)]:[];
  var labels=keys.filter(function(k){return !(k==='veg'&&keys.indexOf('vegan')>=0);}).map(function(k){return BOOK_KEY_LABEL[k];});
  return {keys:keys,free:free,labels:labels.concat(free),sig:keys.join(',')+(free.length?'|'+free.join(','):'')};
}
// Kleinschreibung, Umlaute aufgeloest, Satzzeichen zu Leerzeichen — darauf
// laufen die Suchmuster der Tausch-Tabelle.
function bookFold(s){
  return ' '+String(s||'').toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss')
    .replace(/[éèê]/g,'e').replace(/[^a-z0-9]+/g,' ').trim()+' ';
}
// Kurzname einer Zutat: „Hähnchenbrust, dünn geschnitten“ → „Hähnchenbrust“,
// „Olivenöl zum Braten“ → „Olivenöl“. Nur er wird mit der Tausch-Tabelle
// verglichen — in den Notizen stecken sonst „halbiert“ (bier), „gehackt“
// (hack) oder „für den Lachs“.
function bookIngShort(g){
  return String((g&&(g.t||g.name))||'').split(/,|;| zum | zur | für | fuer | nach | oder | als | ca\. /)[0].trim();
}
// Ein Wort, das zeigt, dass die Zutat schon passt („laktosefreie Milch“) —
// sonst griffe dieselbe Zeile nach dem Umbenennen ein zweites Mal.
var BOOK_KEY_OK={veg:'vegetarisch|vegan|tofu',vegan:'vegan',gf:'glutenfrei',lf:'laktosefrei',preg:'pasteurisiert|gegart',nurs:'alkoholfrei',fish:'ohne fisch'};
// Muster einmal uebersetzen: Die Liste des Kochbuchs passt 100 Rezepte mit
// je ~10 Zutaten gegen ~70 Zeilen an — neu gebaut kostete das ~90 ms je Liste.
var _bookReCache={};
function _bookRe(src){return _bookReCache[src]||(_bookReCache[src]=new RegExp(src));}
function _bookRuleHits(rule,keys,hay,dish,fl){
  var key=null;
  for(var i=0;i<rule.k.length;i++)if(keys.indexOf(rule.k[i])>=0){key=rule.k[i];break;}
  if(!key)return null;
  if(BOOK_KEY_OK[key]&&_bookRe(BOOK_KEY_OK[key]).test(hay))return null;
  if(rule.dish&&!_bookRe(rule.dish).test(dish))return null;
  if(rule.x&&_bookRe(rule.x).test(hay))return null;
  var byName=!!(rule.m&&_bookRe(rule.m).test(hay));
  var byFlag=!!(rule.fl&&(fl||[]).some(function(f){return rule.fl.indexOf(f)>=0;}));
  return (byName||byFlag)?key:null;
}
// Angezeigter Name nach einem Tausch. {n} = bisheriger Name ohne Klammerzusatz
// der Quelle („Blätterteig (Butter)“ → „Blätterteig“); eigene Vermerke
// bleiben und werden zusammengefasst: „Blätterteig (vegan, glutenfrei)“.
var BOOK_MARK=/vegan|glutenfrei|laktosefrei|pasteurisiert|gegart|ohne /;
function _bookName(tpl,from){
  tpl=String(tpl);
  if(tpl.indexOf('{n}')<0)return tpl;
  var marks=[];
  var base=String(from).replace(/\s*\(([^)]*)\)/g,function(m0,inner){if(BOOK_MARK.test(inner))marks.push(inner);return '';}).trim();
  var out=tpl.replace('{n}',base),m=out.match(/^(.*?)\s*\(([^)]*)\)$/);
  if(m&&marks.length)return m[1]+' ('+marks.concat(m[2]).join(', ')+')';
  return marks.length?out+' ('+marks.join(', ')+')':out;
}
// Das Rezept so, wie es für dieses Profil auf den Tisch kommt. Das Rezept
// selbst bleibt unberührt; zurück kommen Kopien der Zutaten und die Liste der
// Täusche {from,to,why,k,m}. lookup(name) → {name,emoji,per100} oder null.
function adaptRecipe(r,prof,rules,lookup){
  var keys=(prof&&prof.keys)||[];
  var ings=JSON.parse(JSON.stringify((r&&r.ingredients)||[]));
  if(!keys.length||!rules||!rules.length)return {ingredients:ings,swaps:[]};
  // Gerichtsname plus Kennung des Grundrezepts: „Tamari-Lachs mit Avocado-Reis“
  // ist laut MorphCook eine Poke Bowl — roher Fisch, auch wenn der Name schweigt.
  var dish=bookFold(r.name+' '+(r.seed||'')),out=[],swaps=[];
  // Nur Zeilen, die eine der Angaben betreffen — spart die meisten Muster.
  rules=rules.filter(function(x){return x.k.some(function(k){return keys.indexOf(k)>=0;});});
  ings.forEach(function(g0){
    // Je Angabe höchstens ein Tausch je Zutat: „Kimchi (ohne Fischsauce)“
    // darf danach nicht noch über das Wort „Fischsauce“ stolpern. Eine andere
    // Angabe darf weiter tauschen (vegan → Sojasauce, glutenfrei → Tamari).
    var g=g0,done={};
    for(var round=0;round<4&&g;round++){
      var hay=bookFold((g.name||'')+' '+bookIngShort(g)),hit=null,key=null;
      var open=keys.filter(function(k){return !done[k];});
      for(var i=0;i<rules.length&&!hit;i++){
        key=_bookRuleHits(rules[i],open,hay,dish,g.fl);
        if(key)hit=rules[i];
      }
      if(!hit)break;
      var from=bookIngShort(g);
      done[key]=1;
      if(hit.rm){swaps.push({from:from,to:'',why:hit.why||'',k:key,m:hit.m||''});g=null;break;}
      /** @type {Record<string, any>|null} */
      var ng=null;
      if(hit.keep){
        ng=JSON.parse(JSON.stringify(g));
        ng.t=_bookName(hit.n||from,from);
      } else {
        var tgt=null;
        for(var j=0;j<(hit.to||[]).length&&!tgt;j++)tgt=lookup(hit.to[j]);
        if(!tgt)continue;
        var f=hit.f||1,u=String(g.u||''),grams=/^(g|gr|gramm|ml)$/i.test(u);
        ng={name:tgt.name,emoji:tgt.emoji||g.emoji,amount:Math.round((g.amount||0)*f*10)/10,per100:tgt.per100,t:_bookName(hit.n||tgt.name,from)};
        if(g.q>0&&(grams||f===1)){ng.q=Math.round(g.q*f*1000)/1000;ng.u=u;}
        if(!(ng.amount>0)&&g.missingGrams)ng.missingGrams=true;
      }
      delete ng.fl;
      ng.was=g0.was||from;
      swaps.push({from:from,to:bookIngShort(ng),why:hit.why||'',k:key,m:hit.m||''});
      g=ng;
    }
    if(g)out.push(g);
  });
  return {ingredients:out,swaps:swaps};
}
// Welche Täusche ein Zubereitungsschritt betrifft (Hinweis unter dem Schritt).
function bookStepSwaps(step,swaps){
  var hay=bookFold(step);
  return (swaps||[]).filter(function(s){
    if(s.m&&_bookRe(s.m).test(hay))return true;
    var w=bookFold(s.from).trim().split(' ')[0];
    return w.length>3&&hay.indexOf(' '+w.slice(0,Math.max(4,w.length-2)))>=0;
  });
}

// ── KI-Anfrage an Anthropic ──
// Haiku 5.5 und Sonnet 5.5 lehnen temperature≠1 ab (400) und denken sonst
// mit; das Denken zählt in max_tokens und schnitte die kurzen JSON-Antworten
// ab. Haiku: Denken aus, Aufwand low; Sonnet 5.5 kennt „aus“ nur als
// between_tools. Der neue Tokenizer zählt denselben Text ~30 % länger,
// deshalb wird max_tokens um diesen Anteil angehoben.
function anthropicBody(model,maxTok,content){
  var b={model:model,max_tokens:Math.ceil(maxTok*1.3),messages:[{role:'user',content:content}]};
  if(/haiku/.test(model)){b.thinking={type:'disabled'};b.output_config={effort:'low'};}
  else if(/sonnet/.test(model))b.thinking={type:'between_tools'};
  return b;
}

// ── KI-Antworten lesen ──
// Zutatenlisten aus Chat- und Foto-Antworten der KI (picker.js). Die KI
// liefert JSON, oft im ```json-Zaun und bei langen Antworten abgeschnitten;
// eine ungueltige Grammzahl wird null (Menge fehlt, nicht 0 g).
function parseIngJSON(text){
  try{
    var clean=text.replace(/`{3}json/gi,'').replace(/`{3}/g,'').trim();
    var a=clean.indexOf('['),z=clean.lastIndexOf(']');
    if(a===-1||z===-1||z<a){
      if(a!==-1){var lb=clean.lastIndexOf('}');if(lb>a){clean=clean.slice(a,lb+1)+']';}else return[];}
      else return[];
    } else {clean=clean.slice(a,z+1);}
    var foods=JSON.parse(clean);
    if(!Array.isArray(foods))return[];
    return foods.filter(function(f){return f&&f.name;}).map(function(f){
      var g=parseFloat(f.g);
      return{name:f.name,emoji:f.emoji||emo(f.name||''),g:isFinite(g)&&g>0?g:null};
    });
  }catch(e){return[];}
}
function parsePhotoResponse(text){
  var clean=String(text||'').replace(/`{3}json/gi,'').replace(/`{3}/g,'').trim(),err=null;
  // Je Form ein eigenes try (#298): Ein Array mit mehreren Objekten laesst den
  // Objekt-Versuch ({ bis }) scheitern und muss trotzdem den Array-Rueckfall erreichen.
  try{
    var oa=clean.indexOf('{'),oz=clean.lastIndexOf('}');
    if(oa!==-1&&oz>oa){
      var obj=JSON.parse(clean.slice(oa,oz+1));
      if(obj.zutaten&&Array.isArray(obj.zutaten)){
        return{rezept:(obj.rezept||'').trim(),zutaten:obj.zutaten.filter(function(f){return f&&f.name;}).map(function(f){var g=parseFloat(f.g);return{name:f.name,emoji:f.emoji||emo(f.name||''),g:isFinite(g)&&g>0?g:null};})};
      }
    }
  }catch(e){err=e;}
  try{
    var aa=clean.indexOf('['),az=clean.lastIndexOf(']');
    if(aa!==-1&&az>aa){
      var arr=JSON.parse(clean.slice(aa,az+1));
      if(Array.isArray(arr))return{rezept:'',zutaten:arr.filter(function(f){return f&&f.name;}).map(function(f){var g=parseFloat(f.g);return{name:f.name,emoji:f.emoji||emo(f.name||''),g:isFinite(g)&&g>0?g:null};})};
    }
  }catch(e){err=e;}
  if(err)console.error('[NutriTrack parsePhotoResponse]',err);
  return{rezept:'',zutaten:[]};
}

// ── Restaurant-Ketten (#307) ──
// Daten: window.CHAINS aus js/restaurants.js, je Produkt Werte PRO PORTION
// ({n,g,k,p,c,f,su,fi,sa}, g = Portionsgewicht in g bzw. ml). Die App rechnet
// in per100 + amount; chainPer100 liefert per100, die Portion bleibt g.
/** @param {string} s */
function chainFold(s){
  return String(s||'').toLowerCase().replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss')
    .replace(/['’´`]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
}
/** @param {{g?:number|null,k?:number|null,p?:number|null,c?:number|null,f?:number|null,su?:number|null,fi?:number|null,sa?:number|null}} it */
function chainPer100(it){
  var g=it&&it.g;if(!(g&&g>0))return null;
  /** @param {number|null|undefined} v */
  // Drei Nachkommastellen: Die App rechnet per100 × Portion zurück, und auf
  // eine Stelle gerundet würden aus 21,6 g Fett je 576-g-Curry 21,9 g.
  function r(v){return Math.round((Number(v)||0)*100/g*1000)/1000;}
  return {kcal:r(it.k),protein:r(it.p),carbs:r(it.c),fat:r(it.f),sugar:r(it.su),fiber:r(it.fi),salt:r(it.sa)};
}
// Produkte ohne Portionsgewicht (#307, Variante „1 Portion“): Die Werte gelten
// je Portion. Gebucht wird ein Eintrag wie ein Rezept (Portionen statt Gramm)
// mit EINER Zutat, deren per100 die Portionswerte sind und deren amount 100 =
// eine Portion bedeutet (Kennzeichen pu:true, die Bearbeitung zeigt „% Port.“).
/** @param {{k?:number|null,p?:number|null,c?:number|null,f?:number|null,su?:number|null,fi?:number|null,sa?:number|null}} it */
function chainPerPortion(it){
  /** @param {number|null|undefined} v */
  function n(v){return Number(v)||0;}
  return {kcal:n(it.k),protein:n(it.p),carbs:n(it.c),fat:n(it.f),sugar:n(it.su),fiber:n(it.fi),salt:n(it.sa)};
}
/**
 * @param {string} name @param {string} emoji
 * @param {{kcal:number,protein:number,carbs:number,fat:number,sugar:number,fiber:number,salt:number}} perPortion
 * @param {number} portions
 */
function chainPortionEntry(name,emoji,perPortion,portions){
  var n=portions>0?portions:1;
  return Object.assign({name:name,emoji:emoji,isRecipe:true,portions:n,
    ingredients:[{name:name,emoji:emoji,amount:100,per100:perPortion,pu:true}]},scaleNutrients(perPortion,n));
}
var _CHAIN_STOP={bei:1,von:1,vom:1,im:1,aus:1,der:1,die:1,das:1,ein:1,eine:1,einen:1,einmal:1,vs:1};
/** @param {string} s */
function _chainTok(s){return chainFold(s).split(' ').filter(function(w){return w&&!_CHAIN_STOP[w];});}
// Tippfehler-Toleranz (#307): kurze Wörter nie, bis 7 Zeichen 1 Fehler, darüber 2
// — dieselbe Staffel wie die lokale Chat-Suche im Picker.
/** @param {number} len */
function _chainTol(len){return len<5?0:len<=7?1:2;}
/** @param {string} a @param {string} b */
function _chainLev(a,b){
  if(a===b)return 0;
  var m=a.length,n=b.length,i,j;if(!m)return n;if(!n)return m;
  var prev=[],cur=[];
  for(j=0;j<=n;j++)prev[j]=j;
  for(i=1;i<=m;i++){
    cur[0]=i;
    for(j=1;j<=n;j++)cur[j]=Math.min(cur[j-1]+1,prev[j]+1,prev[j-1]+(a.charCodeAt(i-1)===b.charCodeAt(j-1)?0:1));
    prev=cur.slice();
  }
  return prev[n];
}
// Punkte eines Produktnamens für die Suchwörter: jedes Wort muss treffen —
// gleich 3, Wortanfang 2, zusammengeschrieben („bigmac“ in „Big Mac“) 2, im Wort
// ab 4 Zeichen 1, Tippfehler („whooper“, „nugets“) 1 —, sonst 0.
/** @param {string} name @param {string[]} qTok */
function _chainScore(name,qTok){
  var nTok=_chainTok(name),joined=nTok.join(''),sum=0;
  for(var i=0;i<qTok.length;i++){
    var q=qTok[i],best=0,j,t;
    for(j=0;j<nTok.length;j++){
      t=nTok[j];
      if(t===q){best=3;break;}
      if(t.indexOf(q)===0&&best<2)best=2;
      else if(q.length>=4&&t.indexOf(q)>0&&best<1)best=1;
    }
    if(best<2&&q.length>=4&&joined.indexOf(q)>=0)best=2;
    if(!best){
      for(j=0;j<nTok.length&&!best;j++){
        t=nTok[j];
        var tol=_chainTol(Math.max(t.length,q.length));
        if(tol&&_chainLev(t,q)<=tol)best=1;
        else if(j+1<nTok.length){
          var tt=t+nTok[j+1],tol2=_chainTol(Math.max(tt.length,q.length));
          if(tol2&&_chainLev(tt,q)<=tol2)best=1;
        }
      }
    }
    if(!best)return 0;
    sum+=best;
  }
  // Ganzer Name getroffen („whopper“ vor „Double Whopper“, auch „bigmac“,
  // „whooper“): genau +10, mit einem Tippfehler +8 (nur einem: sonst wäre
  // „whopper“ schon fast „Whopper Jr.“)
  var qj=qTok.join('');
  if(qj===joined)sum+=10;
  else if(_chainTol(joined.length)&&_chainLev(qj,joined)<=1)sum+=8;
  return sum;
}
// Kettenname in der Anfrage: 1–3 Wörter zusammengezogen gegen jeden Namen/Alias
// ohne Leerzeichen („mc donald's“ = „mcdonalds“). Ab 6 Zeichen auch mit
// Tippfehler („mcdonals“, „burgerkin“, „subwy“). Mehr Wörter vor weniger
// („dean davd“ ganz, nicht nur „dean“), genau vor ungefähr, länger vor kürzer.
// → {chain, rest} oder null.
/** @param {Array<{id:string,n:string,a?:string[],items:Array<any>}>} chains @param {string[]} tok */
function _chainFind(chains,tok){
  var best=null,bestScore=0;
  for(var ci=0;ci<chains.length;ci++){
    var c0=chains[ci],als=[c0.n].concat(c0.a||[]);
    for(var ai=0;ai<als.length;ai++){
      var sa=chainFold(als[ai]).replace(/ /g,'');if(!sa)continue;
      for(var i=0;i<tok.length;i++){
        for(var w=1;w<=3&&i+w<=tok.length;w++){
          var s=tok.slice(i,i+w).join(''),sc=0;
          if(s===sa)sc=w*1000+500+sa.length;
          else if(sa.length>=6&&_chainLev(s,sa)<=(sa.length>=10?2:1))sc=w*1000+sa.length;
          if(sc>bestScore){bestScore=sc;best={chain:c0,rest:tok.slice(0,i).concat(tok.slice(i+w))};}
        }
      }
    }
  }
  return best;
}
// Ketten, deren Name oder Alias (ohne Leerzeichen) mit der Anfrage anfängt;
// half: die Anfrage deckt mindestens die Hälfte des Namens ab.
/**
 * @template {{n:string,a?:string[]}} T
 * @param {T[]} chains @param {string[]} tok @param {number} min @param {boolean} [half]
 * @returns {T[]}
 */
function _chainPrefix(chains,tok,min,half){
  var pre=tok.join('');if(pre.length<min)return [];
  return chains.filter(function(c){
    return [c.n].concat(c.a||[]).some(function(a){
      var sa=chainFold(a).replace(/ /g,'');
      return sa.indexOf(pre)===0&&(!half||pre.length*2>=sa.length);
    });
  });
}
/** @param {Array<{items:Array<{n:string}>}>} chains @param {string} w */
function _chainIsWord(chains,w){
  return chains.some(function(c){return c.items.some(function(it){return _chainTok(it.n).indexOf(w)>=0;});});
}
// Suche über alle Ketten. Steht ein Kettenname (oder Alias wie „mces“, „bk“)
// in der Anfrage, zählt nur diese Kette: ohne weitere Wörter — oder wenn die
// nichts treffen — kommt ihr ganzes Sortiment (named:true). Ohne Kettennamen
// muss jedes Wort einen Produktnamen treffen („big mac“, „bigmac“, „whooper“).
// Ergebnis: [{chain,item,score,named}], beste zuerst, sonst Reihenfolge der Daten.
/**
 * @param {Array<{id:string,n:string,a?:string[],items:Array<any>}>} chains
 * @param {string} q
 * @returns {Array<{chain:any,item:any,score:number,named:boolean}>}
 */
function chainSearch(chains,q){
  var tok=chainFold(q).split(' ').filter(Boolean);
  var hit=_chainFind(chains||[],tok);
  // Halb getippter Kettenname beim Tippen („Subw“, „burger k“, „peter p“):
  // mindestens 4 Zeichen und die Hälfte des Namens, und das letzte Wort ist
  // kein ganzes Produktwort — sonst zeigte „burger“ nur Burger King
  if(!hit&&tok.length){
    var pc=_chainPrefix(chains||[],tok,4,true);
    if(pc.length===1&&!_chainIsWord(chains||[],tok[tok.length-1]))hit={chain:pc[0],rest:[]};
  }
  /** @type {Array<{chain:any,item:any,score:number,named:boolean,i:number}>} */
  var out=[];
  if(hit){
    var ch=hit.chain,rt=_chainTok(hit.rest.join(' '));
    ch.items.forEach(function(it,i){var s=rt.length?_chainScore(it.n,rt):1;if(s>0)out.push({chain:ch,item:it,score:s,named:true,i:i});});
    if(!out.length)ch.items.forEach(function(it,i){out.push({chain:ch,item:it,score:0,named:true,i:i});});
  }else{
    var qt=_chainTok(q);if(!qt.length)return [];
    var n=0;
    (chains||[]).forEach(function(c){c.items.forEach(function(it){var s=_chainScore(it.n,qt);if(s>0)out.push({chain:c,item:it,score:s,named:false,i:n});n++;});});
    // Halb getippter Kettenname, der kein Produkt trifft („Sta“ → Starbucks)
    if(!out.length)_chainPrefix(chains||[],tok,3).forEach(function(c){
      c.items.forEach(function(it,i){out.push({chain:c,item:it,score:0,named:true,i:i});});
    });
  }
  // Gleichstand bei einer Suche: kürzerer Name zuerst; das ganze Sortiment
  // (Punkte ≤ 1) bleibt in der Reihenfolge der Daten
  out.sort(function(a,b){return b.score-a.score||(a.score>1?_chainTok(a.item.n).length-_chainTok(b.item.n).length:0)||a.i-b.i;});
  return out.map(function(x){return {chain:x.chain,item:x.item,score:x.score,named:x.named};});
}

// ── Vorrat (#325, #326) ──
// Name vergleichbar machen: klein, Umlaute ausgeschrieben, Satzzeichen weg und
// die einfache Pluralendung ab — „Zwiebeln“ und „Zwiebel“, „Tomaten“ und
// „Tomate“ sind im Vorrat derselbe Artikel.
var PANTRY_STEM={eier:'ei'};
function pantryKey(s){
  var n=String(s||'').toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss')
    .replace(/[^a-z0-9]+/g,' ').trim();
  return n.split(' ').map(function(w){
    if(PANTRY_STEM[w])return PANTRY_STEM[w];
    return w.length>=5?w.replace(/(en|e|n|s)$/,''):w;
  }).join(' ');
}
// Der Vorrats-Artikel zu einem Namen: erst gleicher Name, sonst der längste
// Vorrats-Name, der als ganzes Wort im Namen steht („Milch“ trifft
// „Milch 3,5 %“, „Butter“ trifft „Butter zum Braten“).
/** @param {Array<any>} items @param {string} name */
function pantryFind(items,name){
  var k=pantryKey(name);
  if(!k)return null;
  var best=null,bl=0,hay=' '+k+' ';
  (items||[]).forEach(function(it){
    var ik=pantryKey(it&&it.n);
    if(!ik)return;
    if(ik===k){best=it;bl=1e9;return;}
    if(ik.length>bl&&hay.indexOf(' '+ik+' ')>=0){best=it;bl=ik.length;}
  });
  return best;
}
function _pantryR1(v){return Math.round(v*10)/10;}
// Stück, die nach Verbrauch von `grams` bleiben. Ohne Gramm je Stück lässt
// sich nichts umrechnen — dann null, und der Artikel bleibt, wie er ist.
function pantryUse(it,grams){
  var g=+(it&&it.g)||0,q=+(it&&it.q)||0;
  if(!(g>0)||!(grams>0))return null;
  return Math.max(0,_pantryR1(q-grams/g));
}
// Wie viele Stück fehlen bis zur Mindestmenge (0 = genug da).
function pantryNeed(q,min){
  q=+q||0;min=+min||0;
  return min>0&&q<min?Math.ceil(_pantryR1(min-q)):0;
}
// Stück, die ein abgehakter Artikel des Einkaufszettels in den Vorrat bringt.
// „2“, „2 Stück“, „2 Packungen“ → 2; „1 kg“ bei 500 g je Stück → 2;
// ohne Menge → bis zur Mindestmenge, mindestens 1.
var PANTRY_COUNT_UNITS=['','x','st','stk','stueck','pack','packung','packungen','dose','dosen','glas','glaeser',
  'flasche','flaschen','becher','beutel','bund','tuete','tueten','netz','schale','schalen'];
function pantryBought(qty,it){
  var s=String(qty||'').toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').trim();
  var m=s.match(/^(\d+(?:[.,]\d+)?)\s*([a-z]*)\.?/);
  var need=pantryNeed(it&&it.q,it&&it.min);
  if(!m)return need||1;
  var v=parseFloat(m[1].replace(',','.')),u=m[2]||'';
  if(PANTRY_COUNT_UNITS.indexOf(u)>=0)return v>0?v:1;
  var g=+(it&&it.g)||0;
  var grams=u==='g'||u==='ml'?v:(u==='kg'||u==='l'||u==='liter'?v*1000:0);
  if(grams>0&&g>0)return grams/g;
  return need||1;
}
// Grundzutaten, die fast jeder zu Hause hat — sie zählen bei den
// Kochvorschlägen weder als „da“ noch als „fehlt“.
var PANTRY_BASICS=['salz','pfeffer','wasser','oel','olivenoel','rapsoel','zucker','essig','pfeffer schwarz','salz und pfeffer'];
// Rezepte nach dem, was im Vorrat ist: je Rezept die vorhandenen und die
// fehlenden Zutaten, sortiert nach Anteil vorhandener Zutaten, dann nach
// Anzahl. Ein Rezept ohne vorhandene Zutat fällt weg.
/** @param {Array<{id:string,name:string,ings:Array<string>}>} recs @param {Array<any>} items */
function pantrySuggest(recs,items){
  var have=(items||[]).filter(function(it){return (+it.q||0)>0;});
  var out=[];
  (recs||[]).forEach(function(r){
    var h=[],miss=[];
    (r.ings||[]).forEach(function(n){
      var k=pantryKey(n);
      if(!k||PANTRY_BASICS.indexOf(k)>=0)return;
      if(pantryFind(have,n))h.push(n);else miss.push(n);
    });
    var tot=h.length+miss.length;
    if(h.length)out.push({id:r.id,name:r.name,have:h,miss:miss,ratio:tot?h.length/tot:0});
  });
  out.sort(function(a,b){return b.ratio-a.ratio||b.have.length-a.have.length||a.miss.length-b.miss.length;});
  return out;
}
// Haltbarkeit: `mhd` = Mindesthaltbarkeitsdatum, `vd` = Verbrauchsdatum
// („zu verbrauchen bis“), beide JJJJ-MM-TT oder leer. Tage bis zum Datum
// (negativ = abgelaufen), null ohne gültiges Datum.
function pantryDays(date,todayStr){
  var re=/^(\d{4})-(\d{2})-(\d{2})$/,a=re.exec(String(date||'')),b=re.exec(String(todayStr||''));
  if(!a||!b)return null;
  var da=Date.UTC(+a[1],+a[2]-1,+a[3]),db=Date.UTC(+b[1],+b[2]-1,+b[3]);
  if(!isFinite(da)||!isFinite(db))return null;
  return Math.round((da-db)/864e5);
}
// Das dringlichere der beiden Daten als {k:'vd'|'mhd',d,days,lvl}; bei
// gleichem Tag gewinnt das Verbrauchsdatum (danach nicht mehr essen, beim MHD
// nur prüfen). lvl: 'over' abgelaufen, 'soon' in höchstens 3 Tagen, sonst 'ok'.
function pantryExpiry(it,todayStr){
  /** @type {{k:string,d:string,days:number,lvl:string}|null} */
  var best=null;
  var ks=['vd','mhd'];
  for(var i=0;i<ks.length;i++){
    var k=ks[i],d=it&&it[k],n=pantryDays(d,todayStr);
    if(n!==null&&(!best||n<best.days))best={k:k,d:d,days:n,lvl:n<0?'over':(n<=3?'soon':'ok')};
  }
  return best;
}
// Artikel mit Bestand, die abgelaufen sind oder in `within` Tagen ablaufen,
// das Dringendste zuerst. `expOf(it)` ersetzt pantryExpiry (der Vorrat gibt
// pantryDue mit, damit die Geöffnet-Frist zählt).
/** @param {Array<any>} items @param {string} todayStr @param {number} within @param {(it:any)=>any} [expOf] */
function pantryExpiring(items,todayStr,within,expOf){
  var out=[];
  (items||[]).forEach(function(it){
    if(!((+(it&&it.q)||0)>0))return;
    var e=expOf?expOf(it):pantryExpiry(it,todayStr);
    if(e&&e.days<=within)out.push({it:it,e:e});
  });
  out.sort(function(a,b){return a.e.days-b.e.days||String(a.it.n).localeCompare(String(b.it.n),'de');});
  return out;
}
// Nur echte Kalendertage im Format JJJJ-MM-TT, sonst leer (kein 31.02.).
function _pantryIsoDate(v){
  var s=String(v||'').trim(),m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if(!m)return '';
  var d=new Date(Date.UTC(+m[1],+m[2]-1,+m[3]));
  return d.getUTCMonth()===+m[2]-1&&d.getUTCDate()===+m[3]?s:'';
}
// KI-Antwort der Foto-Auswertung → Liste {n,q,g,loc,mhd,vd}. Unbrauchbares fällt weg;
// der Lagerort gilt nur, wenn es ihn gibt.
/** @param {string} text @param {Array<string>} locIds */
function parsePantryPhoto(text,locIds){
  var s=String(text||''),a=s.indexOf('{'),b=s.lastIndexOf('}');
  if(a<0||b<=a)return [];
  var d;try{d=JSON.parse(s.slice(a,b+1));}catch(e){return [];}
  var arr=d&&Array.isArray(d.artikel)?d.artikel:[];
  var out=[],seen={};
  arr.forEach(function(x){
    var n=String((x&&x.name)||'').trim().slice(0,40);
    var k=pantryKey(n);
    if(!n||seen[k])return;
    seen[k]=1;
    var q=Math.round(parseFloat(x.stueck));
    var g=Math.round(parseFloat(x.g));
    var loc=String(x.ort||'');
    out.push({n:n,q:q>0?q:1,g:g>0?g:0,loc:(locIds||[]).indexOf(loc)>=0?loc:'',mhd:_pantryIsoDate(x.mhd),vd:_pantryIsoDate(x.vd)});
  });
  return out;
}
// Gramm einer Zutat für den Einkaufszettel: `amount` (Rezept, Wochenplan) oder
// eine Menge wie „200 g“, „1,5 kg“, „500 ml“ (Link-Import). Sonst 0.
function _pantryGrams(ing){
  var a=+(ing&&ing.amount)||0;
  if(a>0)return a;
  var m=/^\s*(\d+(?:[.,]\d+)?)\s*(g|kg|ml|l)\b/i.exec(String((ing&&ing.q)||''));
  if(!m)return 0;
  var v=parseFloat(m[1].replace(',','.')),u=m[2].toLowerCase();
  return u==='kg'||u==='l'?v*1000:v;
}
// Was vom Bedarf nach dem Vorrat noch fehlt (#334). `ings` wie für
// NTShop.addIngredients. Vorrat in Gramm = Stück × Gramm je Stück; mehrere
// Zutaten auf denselben Artikel teilen sich seinen Bestand. Ohne Gramm je Stück
// (oder ohne Gramm in der Zutat) lässt sich nichts verrechnen — die Zutat bleibt
// ganz auf der Liste (lieber zu viel als zu wenig) und zählt als `unknown`.
// Rückgabe {ings, covered, partial, unknown}; teilweise gedeckte Zutaten tragen
// die Restmenge als `amount` (Gramm), ihr `q` entfällt.
/** @param {Array<any>} ings @param {Array<any>} items */
function pantryShortfall(ings,items){
  var have=(items||[]).filter(function(it){return (+(it&&it.q)||0)>0;});
  /** @type {Object<string,number>} */
  var left={};
  var out=[],covered=0,partial=0,unknown=0;
  (ings||[]).forEach(function(ing){
    if(!ing)return;
    var it=pantryFind(have,String(ing.name||ing.n||''));
    if(!it){out.push(ing);return;}
    var g=+it.g||0,need=_pantryGrams(ing);
    if(!(g>0)||!(need>0)){unknown++;out.push(ing);return;}
    var key=String(it.id||it.n);
    if(!(key in left))left[key]=(+it.q||0)*g;
    var use=Math.min(left[key],need);
    left[key]-=use;
    var rest=Math.round(need-use);
    if(rest<=0){covered++;return;}
    partial++;
    var c={};Object.keys(ing).forEach(function(k){if(k!=='q')c[k]=ing[k];});
    c.amount=rest;
    out.push(c);
  });
  return {ings:out,covered:covered,partial:partial,unknown:unknown};
}
// MHD beim Auffüllen aus der Standard-Haltbarkeit `hd` (Tage, #337): War der
// Artikel leer oder ohne Datum, gilt heute + hd; sonst bleibt das frühere der
// beiden Daten (die ältere Packung zählt, verlängert wird nie). Ohne hd bleibt
// das MHD, wie es ist.
function pantryRefillMhd(it,qBefore,todayStr){
  var cur=String((it&&it.mhd)||''),hd=Math.round(+(it&&it.hd)||0);
  if(!(hd>0)||pantryDays(todayStr,todayStr)===null)return cur;
  var d=addDays(todayStr,hd);
  if(!((+qBefore||0)>0)||pantryDays(cur,todayStr)===null)return d;
  return cur<d?cur:d;
}
// Verlauf (#336): Einträge {id,t,pid,n,ic,d,k,src,u,rev}. Ältere als `days`
// Tage fallen weg, höchstens `max` Einträge, die neuesten zuerst.
/** @param {Array<any>} log @param {number} nowMs @param {number} days @param {number} max */
function pantryLogTrim(log,nowMs,days,max){
  var from=nowMs-days*864e5;
  return (log||[]).filter(function(e){return e&&(+e.t||0)>=from;})
    .sort(function(a,b){return (+b.t||0)-(+a.t||0);})
    .slice(0,max);
}
// Weggeworfenes eines Monats (`month` = 'JJJJ-MM'): Stück gesamt, Anzahl
// Buchungen und die häufigsten Artikel (nach Buchungen, dann Stück).
// Rückgängig gemachte zählen nicht. Monat nach Ortszeit.
/** @param {Array<any>} log @param {string} month */
function pantryWaste(log,month){
  /** @type {Object<string,{n:string,ic:string,count:number,q:number}>} */
  var by={};
  var n=0,q=0;
  (log||[]).forEach(function(e){
    if(!e||e.k!=='verderb'||e.u)return;
    var d=new Date(+e.t||0);
    var m=d.getFullYear()+'-'+pad(d.getMonth()+1);
    if(m!==month)return;
    var amt=Math.abs(+e.d||0);
    n++;q+=amt;
    var k=pantryKey(e.n)||String(e.n||'');
    if(!by[k])by[k]={n:String(e.n||''),ic:String(e.ic||''),count:0,q:0};
    by[k].count++;by[k].q+=amt;
  });
  var top=Object.keys(by).map(function(k){return by[k];})
    .sort(function(a,b){return b.count-a.count||b.q-a.q||a.n.localeCompare(b.n,'de');});
  return {n:n,q:_pantryR1(q),top:top};
}

// ── Vorrat Paket 4: Kassenbon, Serienscan, Inventur, Auswertung ──
// JSON-Liste `key` aus einer KI-Antwort. Ist die Antwort abgeschnitten oder
// kaputt, werden die einzelnen flachen Objekte gerettet (`partial`).
/** @param {string} text @param {string} key @returns {{list:Array<any>,partial:boolean}} */
function _pantryJsonList(text,key){
  var s=String(text||''),a=s.indexOf('{'),b=s.lastIndexOf('}');
  if(a>=0&&b>a){
    try{var d=JSON.parse(s.slice(a,b+1));if(d&&Array.isArray(d[key]))return {list:d[key],partial:false};}catch(e){}
  }
  var out=[],m,re=/\{[^{}]*\}/g;
  while((m=re.exec(s))){try{var o=JSON.parse(m[0]);if(o&&typeof o==='object'&&!Array.isArray(o)&&!(key in o))out.push(o);}catch(e){}}
  return {list:out,partial:a>=0};
}
// Bon-Zeilen ohne Vorratsbezug: Pfand, Rabatte, Tüten, Summen, Zahlung,
// Steuer. Die KI soll sie schon weglassen; das hier fängt ab, was durchrutscht.
var PANTRY_BON_SKIP=/pfand|leergut|rabatt|gutschein|coupon|zwischensumme|gesamtsumme|rueckgeld|wechselgeld|kartenzahlung|girocard|preisvorteil|ersparnis|tragetasche|tragetuete|einkaufstasche|papiertasche|payback|kassenbon/;
var PANTRY_BON_WORD=/(^| )(summe|gesamt|bar|ec|ec karte|mwst|ust|steuer|netto|brutto|tuete|tueten|beutel|tasche|nachlass|zu zahlen|visa|mastercard|total)( |$)/;
// KI-Antwort der Kassenbon-Erkennung (G1) → {items:[{n,bon,q,g,loc}], partial}.
// Preise liest die Funktion nie und gibt sie nie zurück (Nutzerentscheidung:
// keine Geldbeträge). Gleiche Artikel auf mehreren Zeilen werden zusammengezählt.
// `vorrat:false` (Zeitschrift, Blumen …) und die Ausschlussliste fallen weg.
/** @param {string} text @param {Array<string>} locIds */
function parsePantryReceipt(text,locIds){
  var r=_pantryJsonList(text,'artikel'),out=[],by={};
  r.list.forEach(function(x){
    if(!x||x.vorrat===false||x.lebensmittel===false)return;
    var n=String(x.name||'').replace(/\s+/g,' ').trim().slice(0,40);
    var bon=String(x.bon||'').replace(/\s+/g,' ').trim().slice(0,40);
    var norm=_pantryShelfNorm(n+' '+bon);
    if(!n||!/[a-zäöüß]/i.test(n)||PANTRY_BON_SKIP.test(norm)||PANTRY_BON_WORD.test(_pantryShelfNorm(n)))return;
    var q=Math.round(parseFloat(String(x.stueck===undefined?1:x.stueck).replace(',','.')));
    var g=Math.round(parseFloat(String(x.g===undefined?0:x.g).replace(',','.')));
    var loc=String(x.ort||'');
    var k=pantryKey(n);
    if(by[k]){by[k].q=Math.min(99,by[k].q+(q>0?q:1));if(!by[k].g&&g>0&&g<=50000)by[k].g=g;return;}
    var it={n:n,bon:bon&&pantryKey(bon)!==k?bon:'',q:q>0?Math.min(99,q):1,g:g>0&&g<=50000?g:0,loc:(locIds||[]).indexOf(loc)>=0?loc:''};
    by[k]=it;out.push(it);
  });
  return {items:out,partial:r.partial&&out.length>0};
}
// Üblicher Lagerort für einen Artikel (Vorbelegung, G1): der erste Ort, dessen
// Art (pantryPlace) zum üblichen Ort der Produktart passt; sonst ''.
// Reihenfolge: Produktart aus dem Namen → `hint` (Art laut Open Food Facts,
// pantryOffPlace) → Rückfall über die Einkaufs-Kategorie.
/** @param {string} name @param {string} cat @param {Array<any>} locs @param {string} [hint] 'k'|'t'|'v' */
function pantryHomeLoc(name,cat,locs,hint){
  var s=pantryShelfKind(name,''),c=s?null:pantryShelfKind('',cat);
  var h=s?s.h:(hint==='k'||hint==='t'||hint==='v'?hint:(c?c.h:''));
  if(!h)return '';
  var a=(locs||[]).slice().sort(function(x,y){return (+(x&&x.pos)||0)-(+(y&&y.pos)||0);});
  for(var i=0;i<a.length;i++)if(a[i]&&pantryPlace(a[i])===h)return String(a[i].id);
  return '';
}
// Üblicher Ort laut Open-Food-Facts-Kategorien (`categories_tags`, z. B.
// 'en:frozen-foods'): 't' Tiefkühler, 'k' Kühlschrank, 'v' Vorratsschrank,
// '' ohne Aussage. Tiefkühl schlägt Kühl schlägt Vorrat.
/** @param {Array<string>} tags */
function pantryOffPlace(tags){
  var t=(Array.isArray(tags)?tags:[]).map(function(x){return String(x||'').toLowerCase().replace(/^[a-z]{2}:/,'');});
  function any(re){return t.some(function(x){return re.test(x);});}
  if(any(/frozen|surgel|tiefkuehl|tiefgekuehlt|ice-creams/))return 't';
  if(any(/^(dairies|cheeses|yogurts|fermented-milk-products|creams|cooking-creams|plant-based-creams|butters|meats|prepared-meats|hams|sausages|fishes|seafood|smoked-fishes|eggs|tofu|fresh-|chilled|refrigerated|desserts|dairy-desserts|salads|fresh-pasta)/))return 'k';
  if(any(/^(canned|cereals|pastas|rices|beverages|snacks|sweet-snacks|salty-snacks|condiments|sauces|spreads|breakfast-cereals|flours|sugars|coffees|teas|baby-foods)/))return 'v';
  return '';
}
// Serienscan (G2): Zählt dieser Treffer? Derselbe Code direkt hintereinander
// erst wieder `pauseMs` nach dem zuletzt gezählten (kein Doppelzählen, wenn die
// Kamera denselben Strichcode zweimal liest). `last` = {code,t} oder null.
var PANTRY_SCAN_PAUSE=2000;
/** @param {any} last @param {string} code @param {number} now @param {number} [pauseMs] */
function pantryScanAccept(last,code,now,pauseMs){
  if(!last||last.code!==code)return true;
  return now-(+last.t||0)>=(pauseMs===undefined?PANTRY_SCAN_PAUSE:pauseMs);
}
// Inventur (G3): gezählte Ist-Mengen gegen den heutigen Bestand. `counts` =
// {Artikel-ID: Ist} (nur, was gezählt wurde). Rückgabe [{id,n,ic,soll,ist,d}]
// mit Abweichung d ≠ 0, in der Reihenfolge von `items`.
/** @param {Array<any>} items @param {Object<string,any>} counts */
function pantryInventoryDiff(items,counts){
  var c=counts||{},out=[];
  (items||[]).forEach(function(it){
    if(!it||!Object.prototype.hasOwnProperty.call(c,it.id))return;
    var ist=_pantryR3(Math.max(0,+c[it.id]||0)),soll=_pantryR3(+it.q||0),d=_pantryR3(ist-soll);
    if(d)out.push({id:it.id,n:String(it.n||''),ic:String(it.ic||''),soll:soll,ist:ist,d:d});
  });
  return out;
}
// Monat 'JJJJ-MM' um `delta` Monate verschoben.
/** @param {string} m @param {number} delta */
function pantryMonthShift(m,delta){
  var p=String(m||'').split('-'),d=new Date(+p[0],+p[1]-1+(+delta||0),1);
  return d.getFullYear()+'-'+pad(d.getMonth()+1);
}
// Auswertung „Vorrat im Monat“ (H1) aus dem geteilten Verlauf. Weggeworfen =
// k 'verderb', verbraucht = 'verbrauch'/'kochen' (wie pantryUseRate); Kauf,
// Korrektur (Inventur, Zählfehler) und Rückgängiges zählen nicht. Monate nach
// Ortszeit. `opts.now` (ms) Ende, `opts.from` (ms) Beginn des lückenlosen
// Verlaufs (älter ist gekappt). `since` = Tag der ersten Buchung, bei
// gekapptem Verlauf `from`: Davor weiß die App nichts. Gezeigt wird der laufende Monat (`running`)
// und jeder frühere, dem höchstens `slack` Tage (Standard 7) am Anfang fehlen
// (`partFrom` = ab wann, wenn ihm Tage fehlen), höchstens `max` (Standard 3).
// `often` = Artikel, die im ganzen Zeitraum mindestens zweimal weggeworfen wurden.
/** @param {Array<any>} log @param {{now:number,from?:number,slack?:number,max?:number}} opts */
function pantryReport(log,opts){
  var now=+opts.now,from=+(opts.from||0),slack=opts.slack===undefined?7:+opts.slack,max=opts.max||3;
  var es=(log||[]).filter(function(e){var t=+(e&&e.t)||0;return e&&!e.u&&t>=from&&t<=now;});
  if(!es.length)return {since:'',months:[],often:[]};
  // Gibt es Älteres als `from` (gekappt), beginnt das Wissen bei `from`.
  var cut=(log||[]).some(function(e){return e&&(+e.t||0)<from;});
  var first=cut?from:es.reduce(function(m,e){return Math.min(m,+e.t||0);},Infinity);
  var fd=new Date(first),since=fd.getFullYear()+'-'+pad(fd.getMonth()+1)+'-'+pad(fd.getDate());
  var nd=new Date(now),cur=nd.getFullYear()+'-'+pad(nd.getMonth()+1);
  var USE=['verbrauch','kochen'];
  function key(e){var d=new Date(+e.t||0);return d.getFullYear()+'-'+pad(d.getMonth()+1);}
  function sum(list){
    /** @type {Object<string,any>} */
    var by={};var q=0,g=0;
    list.forEach(function(e){
      var a=Math.abs(+e.d||0),k=pantryKey(e.n)||String(e.n||'');
      q+=a;g+=a*(+e.g||0);
      if(!by[k])by[k]={n:String(e.n||''),ic:String(e.ic||''),pid:String(e.pid||''),count:0,q:0};
      by[k].count++;by[k].q=_pantryR3(by[k].q+a);
    });
    var top=Object.keys(by).map(function(k){return by[k];}).sort(function(a,b){return b.q-a.q||b.count-a.count||a.n.localeCompare(b.n,'de');});
    return {n:list.length,q:_pantryR1(q),g:Math.round(g),top:top};
  }
  var months=[];
  for(var m=cur,i=0;i<24&&months.length<max+1;i++,m=pantryMonthShift(m,-1)){
    var start=m+'-01';
    var running=m===cur;
    if(!running&&pantryDays(addDays(start,slack),since)<0)break;
    var mine=es.filter(function(e){return key(e)===m;});
    var waste=sum(mine.filter(function(e){return e.k==='verderb'&&(+e.d||0)<0;}));
    var used=sum(mine.filter(function(e){return USE.indexOf(e.k)>=0&&(+e.d||0)<0;}));
    var all=waste.q+used.q;
    months.push({m:m,running:running,partFrom:since>start?since:'',waste:waste,used:used,share:all>0?Math.round(waste.q/all*100):null});
  }
  var often=sum(es.filter(function(e){return e.k==='verderb'&&(+e.d||0)<0;})).top
    .filter(function(x){return x.count>=2;}).sort(function(a,b){return b.count-a.count||b.q-a.q||a.n.localeCompare(b.n,'de');});
  return {since:since,months:months,often:often};
}
// Vorschlag zu einem weggeworfenen Artikel (H2), nur aus den Daten, keine
// Belehrung. `w` = {count: wie oft weggeworfen, q: Stück gesamt}, `o` =
// {auto: Dauerartikel, autoBuys: Einbuchungen vom Zettel, usual: üblicher Kauf
// in Stück (pantryUsualBuy), canFreeze: lässt sich einfrieren und liegt nicht im
// Tiefkühler}. 'auto' Dauerartikel, nachgekauft und dann weggeworfen; ab dem
// zweiten Mal: 'smaller' meist nur ein Teil des Kaufs, 'freeze' einfrierbar,
// 'rarer' ganze Käufe; '' kein Vorschlag (einmal ist kein Muster).
/** @param {any} w @param {any} o */
function pantryWasteTip(w,o){
  o=o||{};
  if(!w||!(+w.count>0))return '';
  if(o.auto&&+o.autoBuys>0)return 'auto';
  if(+w.count<2)return '';
  var per=(+w.q||0)/(+w.count);
  if(per<Math.max(1,+o.usual||1)-1e-9)return 'smaller';
  if(o.canFreeze)return 'freeze';
  return 'rarer';
}
// Fehlt im Vorrat (Kennzahl „Fehlt“): nur Artikel, die immer da sein sollen —
// unter der Mindestmenge, oder Dauerartikel („immer nachkaufen“) leer. Ein
// sonst aufgebrauchter Artikel fehlt nicht, er ist nur „nicht da“.
function pantryMissing(it){
  var q=+(it&&it.q)||0;
  return pantryNeed(q,it&&it.min)>0||(!!(it&&it.auto)&&!(q>0));
}

// ── Vorrat: Haltbarkeit schätzen, Geöffnet-Frist, älteste Charge zuerst ──
// RICHTWERTE, bewusst vorsichtig (eher zu kurz als zu lang; bei Spannen der
// untere Wert). Abgeglichen am 25.11.2026 mit Zu gut für die Tonne (BMEL,
// zugutfuerdietonne.de/lebensmittel-az), BZfE (bzfe.de, „Lebensmittel richtig
// lagern“, Milch/Eier/Brot/Schweinefleisch „vom Einkauf in die Küche“,
// Einfache Sprache „Lagerung“) und Verbraucherzentrale (verbraucherzentrale.de,
// Haltbarkeit je Produktgruppe). Daraus u. a.: Joghurt geöffnet 4–6 Tage;
// Joghurt, Dickmilch, saure Sahne, Blattsalat, rohe Kartoffeln/Zwiebeln/Äpfel
// nicht einfrieren (t = 0); Pflanzendrink geöffnet bis 14 Tage; Aufschnitt 3,
// Fleisch 1–2, Möhren 7–10 Tage; Hack im TK 2–12 Wochen; Eier in den
// Kühlschrank. OHNE QUELLE (eigene vorsichtige Werte): feinkost, teig, tofu
// außer t/o, Pesto, Kochcreme, Honig/Nussnougat, Chips. Herstellerangaben auf
// der Packung und eigene Angaben im Artikel (`od`) gehen immer vor. Sie füllen nur ein Datum
// vor, wenn auf der Packung keins eingetragen ist; die Oberfläche zeigt es als
// „geschätzt“. Je Produktart: [art, Muster auf dem Namen, üblicher Ort,
// Tage im Kühlschrank (k), im Tiefkühler (t), im Vorratsschrank (v), Tage
// nach dem Öffnen (o)]. 0 = an dem Ort nicht vorgesehen → Kühlschrank-Wert,
// ohne den der Schrank-Wert. Die Reihenfolge zählt: der erste Treffer gilt
// („H-Milch“ vor „Milch“, „Frischkäse“ vor „Käse“, „TK-Erbsen“ vor Gemüse).
// Gesucht wird im Namen ohne Umlaute, klein, Satzzeichen als Leerzeichen.
var PANTRY_SHELF=[
  ['tk',        /(^| )tk( |$)|tiefkuehl|tiefgekuehlt|gefroren|fischstaebchen|speiseeis|(^| )eis( |$)/, 't', 1,90,0,0],
  ['feinkost',  /feinkost|kartoffelsalat|nudelsalat|fleischsalat|eiersalat|thunfischsalat|krautsalat|wurstsalat|hummus|tzatziki/, 'k', 3,0,0,2],
  ['hmilch',    /(^| )h ?(voll|mager|fettarme?)? ?milch|haltbare ?milch|(^| )uht( |$)/,            'v', 90,90,90,3],
  ['drink',     /(hafer|soja|mandel|reis|kokos|dinkel)(milch|drink)/,                              'v', 90,0,90,14],
  ['suess',     /schokolade|keks|chips|gummibaer|praline|bonbon|riegel|kuchen/,                    'v', 0,0,90,14],
  ['konserve',  /(^| )dosen?( |$)|konserve|(^| )glas( |$)|eingelegt|getrocknete tomate|oliven|antipast|kapern|thunfisch|(^| )mais( |$)|kichererbse|passiert|tomatenmark|apfelmus|sauerkraut|rotkohl glas/, 'v', 0,0,365,3],
  ['aufstrich', /marmelade|konfituere|gelee|honig|nougat|nutella|erdnussbutter/,                   'v', 0,0,180,30],
  ['sosse',     /ketchup|senf|mayo|remoulade|sauce|sosse|pesto|dressing|essiggurke/,               'v', 0,0,180,7],
  ['saft',      /saft|smoothi|nektar/,                                                            'v', 7,0,90,4],
  ['frischkaese',/frischkaese|quark|skyr|mascarpone|ricotta|huettenkaese|mozzarella|feta/,         'k', 7,60,0,3],
  ['joghurt',   /joghurt|jogurt|kefir|buttermilch|dickmilch|pudding|dessert/,                      'k', 10,0,0,4],
  ['sahne',     /sahne|schmand|creme fraiche|cremefin|kochcreme|cuisine|schlagcreme|creme vega/,  'k', 7,0,0,3],
  ['tofu',      /tofu|tempeh|seitan/,                                                              'k', 14,90,0,3],
  ['teig',      /blaetterteig|pizzateig|quicheteig|fertigteig|strudelteig|flammkuchenteig|frischhefe|hefewuerfel/, 'k', 7,60,0,1],
  ['butter',    /butter|margarine/,                                                                'k', 30,90,0,14],
  ['aufschnitt',/aufschnitt|salami|schinken|wurst|mortadella|lyoner|leberkaese|speck/,             'k', 3,30,0,2],
  ['kaese',     /kaese|gouda|emmentaler|parmesan|camembert|brie|bergkaese/,                        'k', 14,60,0,7],
  ['beeren',    /beere|kirsche/,                                                                   'k', 3,180,1,1],
  ['trocken',   /nudel|pasta|spaghetti|penne|milchreis|reis( |$)|mehl|haferflocken|muesli|cornflakes|linsen|griess|zucker|knaeckebrot|zwieback|couscous|bulgur|quinoa|polenta|kaffee|(^| )tee( |$)|kakao|backpulver|trockenhefe/, 'v', 0,0,180,90],
  ['milch',     /milch/,                                                                           'k', 5,30,0,3],
  ['hack',      /hack|gehacktes|(^| )mett( |$)/,                                                   'k', 1,14,0,1],
  ['gefluegel', /haehnchen|huhn|huehner|pute|gefluegel|(^| )ente( |$)|entenbrust/,                                      'k', 1,90,0,1],
  ['fisch',     /fisch|lachs|forelle|kabeljau|seelachs|garnele|shrimp|scampi/,                     'k', 1,60,0,1],
  ['fleisch',   /fleisch|steak|schnitzel|gulasch|braten|(^| )rind|schwein|kotelett|filet/,         'k', 1,90,0,2],
  ['eier',      /(^| )ei( |$)|eier/,                                                           'k', 21,0,0,1],
  ['toast',     /toast|sandwich/,                                                                  'v', 7,60,5,5],
  ['brot',      /brot|broetchen|baguette|brezel|semmel|croissant|ciabatta/,                        'v', 4,60,3,3],
  ['salat',     /salat|rucola|spinat|kraeuter|petersilie|schnittlauch|basilikum|sprossen/,        'k', 3,0,1,2],
  ['lagergemuese',/kartoffel|zwiebel|knoblauch|apfel|aepfel|kuerbis|karotte|moehre|kohl|rote bete/, 'v', 7,0,14,3],
  ['obstgemuese',/obst|gemuese|banane|birne|tomate|gurke|paprika|zucchini|pilz|champignon|orange|zitrone|mandarine|traube|pfirsich|avocado|brokkoli|blumenkohl|lauch|porree|aubergine|mango|kiwi|ananas|melone|radieschen|sellerie|bohne|erbse/, 'k', 5,180,4,2]
];
// Produktarten, die ungeöffnet im Schrank stehen, angebrochen aber in den
// Kühlschrank gehören (Vorschlag für „Nach dem Öffnen lagern in“).
var PANTRY_OPEN_COOL=['hmilch','drink','konserve','sosse','saft'];
// 'k', wenn eine angebrochene Packung in den Kühlschrank gehört, sonst ''.
/** @param {string} name @param {string} [cat] */
function pantryOpenPlace(name,cat){
  var s=pantryShelfKind(name,cat);
  return s&&PANTRY_OPEN_COOL.indexOf(s.id)>=0?'k':'';
}
// Von der KI gelesenes Datum (Foto/Kassenbon) liegt verdächtig weit zurück:
// das frühere von MHD/Verbrauchsdatum, wenn es mehr als `days` (30) Tage vor
// heute liegt — sonst ''. Dann fragt die App nach, bevor sie es übernimmt.
/** @param {string} mhd @param {string} vd @param {string} todayStr @param {number} [days] */
function pantryOldDate(mhd,vd,todayStr,days){
  var d=[mhd,vd].reduce(function(b,x){return x&&(!b||x<b)?x:b;},'');
  var n=d?pantryDays(d,todayStr):null;
  return n!==null&&n<-(days===undefined?30:days)?d:'';
}
// Lagerhinweis der Packung (Open Food Facts `conservation_conditions`, z. B.
// „Nach dem Öffnen gekühlt lagern und innerhalb von 3 Tagen verzehren“):
// {days, cool} — days = Frist nach dem Öffnen (0 = keine erkannt), cool =
// gekühlt lagern. null ohne Bezug aufs Öffnen.
/** @param {string} text */
function pantryOffOpen(text){
  var t=String(text||'').toLowerCase();
  if(!/(ö|oe)ffnen|angebrochen|ge(ö|oe)ffnet/.test(t))return null;
  var m=/(?:innerhalb|binnen)\s+(?:von\s+)?(\d{1,3})\s*(tag|tagen|woche|wochen)\b/.exec(t)||/(\d{1,3})\s*(tage|tagen|wochen)\s+(?:verbrauchen|verzehren|aufbrauchen)/.exec(t);
  var days=m?(+m[1])*(/^woche/.test(m[2])?7:1):0;
  var cool=/gek(ü|ue)hlt|k(ü|ue)hlschrank|bei\s*(max\.?\s*)?\+?\d\s*°?\s*c/.test(t);
  if(!days&&!cool)return null;
  return {days:days>0&&days<=365?days:0,cool:cool};
}
// Ohne Treffer im Namen: Rückfall über die Einkaufs-Kategorie (NTShop) auf
// die vorsichtigste passende Art; Getränke, Haushalt usw. bleiben ohne Schätzung.
var PANTRY_SHELF_CAT={obst:'obstgemuese',brot:'brot',milch:'milch',fleisch:'hack',tk:'tk',vorrat:'trocken',suess:'suess'};
function _pantryShelfNorm(s){
  return String(s||'').toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss')
    .replace(/[^a-z0-9]+/g,' ').trim();
}
function _pantryShelfRow(id){for(var i=0;i<PANTRY_SHELF.length;i++)if(PANTRY_SHELF[i][0]===id)return PANTRY_SHELF[i];return null;}
// Produktart zu Name (und Kategorie als Rückfall): {id,h,k,t,v,o} oder null.
/** @param {string} name @param {string} [cat] */
function pantryShelfKind(name,cat){
  var n=_pantryShelfNorm(name),row=null;
  if(n)for(var i=0;i<PANTRY_SHELF.length;i++)if(/** @type {RegExp} */ (PANTRY_SHELF[i][1]).test(n)){row=PANTRY_SHELF[i];break;}
  if(!row&&cat&&PANTRY_SHELF_CAT[cat])row=_pantryShelfRow(PANTRY_SHELF_CAT[cat]);
  if(!row)return null;
  return {id:String(row[0]),h:String(row[2]),k:+row[3],t:+row[4],v:+row[5],o:+row[6]};
}
// Art des Lagerorts: 'k' Kühlschrank, 't' Tiefkühler, 'v' Vorratsschrank,
// '' unbekannt. Die drei Start-Orte über ihre feste ID, eigene über den Namen.
/** @param {any} loc {id,label} oder null */
function pantryPlace(loc){
  if(!loc)return '';
  var id=String(loc.id||'');
  if(id==='kuehl')return 'k';
  if(id==='tk')return 't';
  if(id==='vorrat')return 'v';
  var l=_pantryShelfNorm(loc.label);
  if(/tiefk|gefrier|froster|(^| )tk( |$)|truhe/.test(l))return 't';
  if(/kuehl/.test(l))return 'k';
  if(/schrank|keller|vorrat|speis|regal|kammer|schublade|kueche/.test(l))return 'v';
  return '';
}
// Richtwert für Artikel `name` am Ort `place`: {kind, days, open} oder null.
// `open` = Tage nach dem Öffnen; im Tiefkühler gilt keine Geöffnet-Frist (0).
/** @param {string} name @param {string} [cat] @param {string} [place] */
function pantryShelf(name,cat,place){
  var s=pantryShelfKind(name,cat);
  if(!s)return null;
  var p=place==='k'||place==='t'||place==='v'?place:s.h;
  var days=s[p]>0?s[p]:(s.k>0?s.k:s.v);
  return {kind:s.id,days:days,open:p==='t'?0:s.o};
}
// Tage für eine neue Packung ohne Datum: die eigene Haltedauer `hd` des
// Artikels hat Vorrang, sonst der Richtwert, sonst 0 (kein Datum).
/** @param {any} it {n,hd,c} @param {string} [place] */
function pantryEstimateDays(it,place){
  if(+(it&&it.hd)>0)return Math.round(+it.hd);
  var s=pantryShelf(it&&it.n,it&&it.c,place);
  return s?s.days:0;
}
// Tage, die ein angebrochener Artikel hält: im Tiefkühler keine Frist (0),
// sonst die eigene Angabe `od` vor dem Richtwert für Art und Ort. `od` = 0
// heißt ausdrücklich „keine eigene Frist, hält bis zum MHD“ (Ergebnis 0).
/** @param {any} it {n,c,od} @param {string} [place] */
function pantryOpenDays(it,place){
  if(place==='t')return 0;
  if(it&&(it.od===0||it.od==='0'))return 0;
  if(+(it&&it.od)>0)return Math.round(+it.od);
  var s=pantryShelf(it&&it.n,it&&it.c,place);
  return s?s.open:0;
}
// Haltedauer `hd` lernen: Beim Kauf mit Datum von der Packung gilt der Abstand
// heute → früheres Datum (MHD/Verbrauchsdatum) als neue Haltedauer; ohne
// brauchbares Datum (leer, heute oder älter, über 5 Jahre) bleibt `prev`.
/** @param {number} prev @param {string} mhd @param {string} vd @param {string} todayStr */
function pantryLearnHd(prev,mhd,vd,todayStr){
  var d=[mhd,vd].reduce(function(b,x){return x&&(!b||x<b)?x:b;},'');
  var n=d?pantryDays(d,todayStr):null;
  return n!==null&&n>0&&n<=1825?n:(Math.round(+prev||0)||0);
}
// Ein Stück einer Charge abteilen (z. B. für ein anderes MHD): Die Kopie
// trägt die ID `<Charge>~<tag><Nr>` (Abbuchen per Charge trifft sie mit,
// siehe pantryDebit) und steht direkt hinter dem Rest. Nur bei mehr als
// einem Stück; Rückgabe {lots: Kopien, id: ID des abgeteilten Stücks} oder null.
/** @param {Array<any>} lots @param {string} lotId @param {string} tag @param {any} [patch] */
function pantrySplitOne(lots,lotId,tag,patch){
  var copy=(lots||[]).map(function(lot){return Object.assign({},lot);});
  var lot=copy.find(function(x){return x.id===lotId;});
  if(!lot||!((+lot.q||0)>1))return null;
  var base=String(lot.id)+'~'+tag,n=1,id=base+n;
  while(copy.some(function(x){return x.id===id;}))id=base+(++n);
  var part=Object.assign({},lot,{id:id,q:1},patch||{});
  lot.q=_pantryR3(lot.q-1);
  copy.splice(copy.indexOf(lot)+1,0,part);
  return {lots:copy,id:id};
}
// „Angebrochen“ für eine Packung: Von einer Charge mit mehr als einem Stück
// wird eines abgeteilt (pantrySplitOne) und als geöffnet markiert; sonst die
// ganze Charge. Ohne `lotId` die Charge, die als nächste verbraucht wird.
// Rückgabe {lots: Kopien, id: ID der geöffneten Charge} oder null.
/** @param {Array<any>} lots @param {string} lotId @param {string} todayStr @param {number} [openDays] */
function pantryOpenOne(lots,lotId,todayStr,openDays){
  var free=pantryLotOrder(lots,+openDays||0).filter(function(lot){return !lot.op&&(+lot.q||0)>0&&(!lotId||lot.id===lotId);});
  var lot=free[0];
  if(!lot)return null;
  var r=pantrySplitOne(lots,lot.id,'o',{op:todayStr});
  if(r)return r;
  var copy=(lots||[]).map(function(x){return Object.assign({},x);});
  copy.find(function(x){return x.id===lot.id;}).op=todayStr;
  return {lots:copy,id:String(lot.id)};
}
// Maßgebliches Datum einer Charge: das früheste aus MHD, Verbrauchsdatum und
// „geöffnet am“ + Geöffnet-Frist. Leer, wenn nichts davon bekannt ist.
/** @param {any} lot {mhd,vd,op} @param {number} openDays */
function pantryLotDue(lot,openDays){
  var c=[lot&&lot.mhd,lot&&lot.vd];
  if(lot&&lot.op&&openDays>0&&pantryDays(lot.op,lot.op)!==null)c.push(addDays(lot.op,openDays));
  return c.reduce(function(best,d){return d&&(!best||d<best)?d:best;},'');
}
// Abbuch-Reihenfolge (D3): geöffnete Chargen zuerst, dann das früheste
// maßgebliche Datum, Chargen ohne Datum zuletzt; bei Gleichstand die früher
// eingebuchte, dann die gespeicherte Reihenfolge.
/** @param {Array<any>} lots @param {number} openDays */
function pantryLotOrder(lots,openDays){
  return (lots||[]).map(function(lot,i){return {lot:lot,i:i,o:lot&&lot.op?0:1,d:pantryLotDue(lot,openDays)||'9999-12-31',t:String((lot&&lot.in)||'')};})
    .sort(function(a,b){return a.o-b.o||a.d.localeCompare(b.d)||a.t.localeCompare(b.t)||a.i-b.i;})
    .map(function(x){return x.lot;});
}
function _pantryR3(v){return Math.round(v*1000)/1000;}
// `n` Stück abbuchen, älteste Charge zuerst (oder nur Charge `lotId`).
// Rückgabe: {lots: Kopien in gespeicherter Reihenfolge mit Restmenge (auch 0),
// removed: die abgezogenen Teilmengen je Charge in Abbuch-Reihenfolge}.
/** @param {Array<any>} lots @param {number} n @param {string} [lotId] @param {number} [openDays] */
function pantryDebit(lots,n,lotId,openDays){
  var copy=(lots||[]).map(function(lot){return Object.assign({},lot);});
  var removed=[];
  // '=<ID>': nur genau diese Charge, ohne abgeteilte Stücke (<ID>~…).
  var exact=!!lotId&&String(lotId).charAt(0)==='=';
  if(exact)lotId=String(lotId).slice(1);
  n=_pantryR3(+n||0);
  pantryLotOrder(copy,+openDays||0).forEach(function(lot){
    if(n<=0||(lotId&&lot.id!==lotId&&(exact||String(lot.id).indexOf(lotId+'~')!==0)))return;
    var amount=_pantryR3(Math.min(n,+lot.q||0));
    if(!(amount>0))return;
    removed.push(Object.assign({},lot,{q:amount}));
    lot.q=_pantryR3(lot.q-amount);n=_pantryR3(n-amount);
  });
  return {lots:copy,removed:removed};
}
// Haltbarkeit eines Artikels wie pantryExpiry, dazu die Geöffnet-Frist seiner
// Chargen (k:'op', mit `op` = geöffnet am): das Früheste zählt.
/** @param {any} it @param {Array<any>} lots @param {number} openDays @param {string} todayStr */
function pantryDue(it,lots,openDays,todayStr){
  /** @type {any} */
  var best=pantryExpiry(it,todayStr);
  if(!(openDays>0))return best;
  (lots||[]).forEach(function(lot){
    if(!lot||!lot.op||!((+lot.q||0)>0))return;
    var d=addDays(lot.op,openDays),n=pantryDays(d,todayStr);
    if(n!==null&&(!best||n<best.days))best={k:'op',d:d,days:n,lvl:n<0?'over':(n<=3?'soon':'ok'),op:lot.op};
  });
  return best;
}
// Lagerort gewechselt (D4): geschätzte Daten ab heute neu, mit `days` Tagen
// für den neuen Ort. Ein eingetragenes (nicht geschätztes) Datum bleibt immer.
// Rückgabe {lots: Kopien, n: Anzahl neu geschätzter Chargen}.
/** @param {Array<any>} lots @param {number} days @param {string} todayStr */
function pantryReestimate(lots,days,todayStr){
  var n=0;
  var out=(lots||[]).map(function(lot){
    var c=Object.assign({},lot);
    if(c.estimated&&days>0&&!c.vd){var d=addDays(todayStr,days);if(d!==c.mhd){c.mhd=d;n++;}}
    return c;
  });
  return {lots:out,n:n};
}
// Vorratsliste sortieren: 'name' (A–Z), 'qty' (wenig zuerst), 'exp' (bald
// ablaufend zuerst, ohne Datum zuletzt; `dueOf(it)` liefert das maßgebliche
// Datum JJJJ-MM-TT oder ''). Gibt eine Kopie zurück.
/** @param {Array<any>} items @param {string} mode @param {(it:any)=>string} [dueOf] */
function pantrySort(items,mode,dueOf){
  var byName=function(a,b){return String(a.n||'').localeCompare(String(b.n||''),'de');};
  var a=(items||[]).slice();
  if(mode==='qty')return a.sort(function(x,y){return (+x.q||0)-(+y.q||0)||byName(x,y);});
  if(mode==='exp'){
    var due=function(it){return (dueOf&&dueOf(it))||'9999-12-31';};
    return a.sort(function(x,y){return due(x).localeCompare(due(y))||byName(x,y);});
  }
  return a.sort(byName);
}

// ── Vorrat: Verbrauch lernen, Prognose, Nachkauf ──
// Als Verbrauch zählt nur, was gegessen oder gekocht wurde: Buchungen mit
// k 'verbrauch' (−, Verbraucht, Scan, Mahlzeit) oder 'kochen' und d < 0.
// Nicht: 'verderb' (weggeworfen), 'korrektur' (Zählfehler, Charge entfernt),
// 'kauf' und alles, was rückgängig gemacht wurde (u). Gelesen wird nur der
// geteilte Verlauf S.pantryLog — jede Buchung hat dort eine eigene ID, zwei
// Geräte zählen also nichts doppelt. Das Fenster (8 Wochen) liegt innerhalb der
// 90 Tage, die der Verlauf behält; eine eigene, verdichtete Statistik braucht
// es deshalb nicht.
var PANTRY_USE_KINDS=['verbrauch','kochen'];
var PANTRY_USE_DAYS=56,PANTRY_USE_MIN_N=3,PANTRY_USE_MIN_DAYS=7;
// Menge einer Buchung in Stück des HEUTIGEN Artikels: wurde die Packungsgröße
// (Gramm je Stück) seitdem geändert, rechnet `e.g` (Gramm je Stück zur Zeit der
// Buchung) über Gramm um. Ohne Gramm zählt das Stück, wie es gebucht wurde.
/** @param {any} e @param {number} g */
function _pantryPieces(e,g){
  var a=Math.abs(+e.d||0),eg=+e.g||0;
  return g>0&&eg>0?a*eg/g:a;
}
// Verbrauch eines Artikels pro Tag aus dem Verlauf. `opts.now` (ms) ist das
// Ende, `opts.q` der heutige Bestand, `opts.g` Gramm je Stück, `opts.from` (ms)
// der Beginn des lückenlosen Verlaufs (älter ist gekappt). Zeiten, in denen der
// Bestand laut Verlauf leer war, zählen nicht (es gab nichts zu verbrauchen);
// war der Artikel zu Fensterbeginn schon da, zählt das Fenster ab Beginn.
// Ohne mindestens `minN` Entnahmen über `minDays` Tage: null (noch keine Aussage).
/**
 * @param {Array<any>} log
 * @param {string} pid
 * @param {{now:number,q?:number,g?:number,from?:number,days?:number,minN?:number,minDays?:number}} opts
 * @returns {{perDay:number,perWeek:number,gPerWeek:number,n:number,days:number,total:number}|null}
 */
function pantryUseRate(log,pid,opts){
  var now=+opts.now,g=+(opts.g||0);
  var start=Math.max(now-(opts.days||PANTRY_USE_DAYS)*864e5,+(opts.from||0));
  var es=(log||[]).filter(function(e){var t=+(e&&e.t)||0;return e&&e.pid===pid&&!e.u&&t>=start&&t<=now;})
    .sort(function(a,b){return (+b.t||0)-(+a.t||0);});
  var uses=es.filter(function(e){return PANTRY_USE_KINDS.indexOf(e.k)>=0&&(+e.d||0)<0;});
  if(uses.length<(opts.minN||PANTRY_USE_MIN_N))return null;
  // Bestand rückwärts aus dem heutigen Stand: zwischen zwei Buchungen gilt der
  // Bestand nach der älteren. Leer (0) = Lücke. Fehlt eine Buchung (negativ),
  // ist der Bestand unbekannt und zählt nicht als Lücke.
  var stock=+(opts.q||0),gap=0,newer=now;
  es.forEach(function(e){
    if(Math.abs(stock)<1e-6)gap+=newer-(+e.t||0);
    stock=_pantryR3(stock-(+e.d||0));
    newer=+e.t||0;
  });
  var begin=stock>1e-6?start:newer;
  var days=(now-begin-gap)/864e5;
  if(days<(opts.minDays||PANTRY_USE_MIN_DAYS))return null;
  var total=uses.reduce(function(s,e){return s+_pantryPieces(e,g);},0);
  var perDay=total/days;
  return {perDay:perDay,perWeek:perDay*7,gPerWeek:g>0?perDay*7*g:0,n:uses.length,days:Math.round(days),total:_pantryR3(total)};
}
// Reicht noch ca. … ganze Tage (0 = geht heute aus), null ohne Verbrauchsrate.
/** @param {number} q @param {any} rate */
function pantryRunout(q,rate){
  if(!rate||!(rate.perDay>0))return null;
  return Math.max(0,Math.floor((+q||0)/rate.perDay+1e-9));
}
// Üblicher Kauf: Median der letzten fünf Einbuchungen (nicht rückgängig), in
// Stück des heutigen Artikels, ganzzahlig, mindestens 1. Ohne Einbuchung 1.
/** @param {Array<any>} log @param {string} pid @param {number} [g] */
function pantryUsualBuy(log,pid,g){
  var a=(log||[]).filter(function(e){return e&&e.pid===pid&&e.k==='kauf'&&!e.u&&(+e.d||0)>0;})
    .sort(function(x,y){return (+y.t||0)-(+x.t||0);}).slice(0,5)
    .map(function(e){return _pantryPieces(e,+(g||0));}).sort(function(x,y){return x-y;});
  if(!a.length)return 1;
  var m=a.length%2?a[(a.length-1)/2]:(a[a.length/2-1]+a[a.length/2])/2;
  return Math.max(1,Math.round(m));
}
// Mindestmenge vorschlagen: Bedarf für `days` Tage (Standard eine Woche),
// aufgerundet, mindestens 1. 0 = kein Vorschlag (keine Rate).
/** @param {any} rate @param {number} [days] */
function pantryMinSuggest(rate,days){
  if(!rate||!(rate.perDay>0))return 0;
  return Math.max(1,Math.ceil(rate.perDay*(days||7)-1e-9));
}
// Muss ein Dauerartikel auf den Zettel? {k:'min',need} unter der Mindestmenge,
// {k:'soon',days} wenn er laut Prognose in höchstens `lead` Tagen ausgeht,
// sonst null. `runout` aus pantryRunout (null = keine Prognose).
/** @param {number} q @param {number} min @param {number|null} runout @param {number} lead */
function pantryRestockWhy(q,min,runout,lead){
  var need=pantryNeed(q,min);
  if(need>0)return {k:'min',need:need,days:runout};
  if(runout!==null&&runout!==undefined&&runout<=lead)return {k:'soon',need:0,days:runout};
  return null;
}
// Zustand des automatischen Nachkaufs eines Artikels. `rs` = {s: ID auf dem
// Zettel, t: gesetzt am (ms)} oder leer, `no` = „diesmal nicht“ seit (ms) oder 0,
// `shop` = der Zettel-Eintrag {open, done, gone (Grabstein)} oder null (nicht
// da — etwa weil der Sync des Zettels noch aussteht), `boughtAt` = letzte
// Einbuchung (ms). Rückgabe {k, rs, no}: k 'listed' (steht drauf), 'wait'
// (noch nicht da, nicht erneut setzen), 'blocked' (vom Zettel genommen oder
// „diesmal nicht“: bis zur nächsten Einbuchung oder `blockDays`), 'free' (darf
// gesetzt werden); rs/no sind die neuen Werte (rs false = Markierung weg).
/** @param {any} rs @param {number} no @param {any} shop @param {number} boughtAt @param {number} now @param {number} blockDays @param {number} [waitDays] */
function pantryAutoState(rs,no,shop,boughtAt,now,blockDays,waitDays){
  no=+no||0;boughtAt=+boughtAt||0;
  var block=(blockDays||14)*864e5;
  if(rs&&rs.s){
    if(shop&&shop.open)return {k:'listed',rs:true,no:0};
    if(boughtAt>(+rs.t||0)||(shop&&shop.done))return {k:'free',rs:false,no:0};
    if(shop&&shop.gone)return {k:'blocked',rs:false,no:now};
    if(now-(+rs.t||0)<(waitDays||1)*864e5)return {k:'wait',rs:true,no:0};
    return {k:'free',rs:false,no:0};
  }
  if(no&&boughtAt<=no&&now-no<block)return {k:'blocked',rs:false,no:no};
  return {k:'free',rs:false,no:0};
}

// ── Vorrat ↔ Tagebuch (Paket 3, E1–E4) ──
// Ein Tagebucheintrag bucht NIE selbst ab: Diese Funktionen rechnen nur den
// Vorschlag „Aus dem Vorrat abziehen?“, den der Nutzer bestätigt (man kann
// bestellt oder auswärts gegessen haben).
var PANTRY_ASK_NO=3;      // so oft in Folge abgelehnt und nie bestätigt → nicht mehr fragen
var PANTRY_ASK_DAYS=3;    // offene Vorschläge (Alexa, Wiederkehrende, Import) verfallen danach
var PANTRY_ASK_COOKED=1;  // Rezept heute/gestern „Fertig gekocht“ → schon abgezogen
// Die Zeilen eines Eintrags als {name, grams}: Rezept je Zutat (Gramm × Portionen),
// sonst der Eintrag selbst. Ketten-Portionen (pu) haben keine Gramm → 0.
/** @param {any} entry */
function pantryEntryLines(entry){
  if(!entry)return [];
  var ings=Array.isArray(entry.ingredients)&&entry.ingredients.length?entry.ingredients:null;
  var p=ings?(+entry.portions||1):1;
  return (ings||[entry]).map(function(g){
    return {name:String(bookIngShort(g)||(g&&g.name)||''),grams:g&&!g.pu&&!entry.pu&&+g.amount>0?+g.amount*p:0};
  }).filter(function(l){return !!pantryKey(l.name);});
}
// Für diesen Namen nicht mehr fragen: PANTRY_ASK_NO-mal in Folge abgelehnt
// und nie bestätigt. Wer einmal bestätigt hat, wird weiter gefragt.
/** @param {any} m */
function pantryAskMuted(m){return !!m&&!(+m.ok>0)&&(+m.no||0)>=PANTRY_ASK_NO;}
// Gemerkte Antwort zu einem Tagebuch-Namen: {p: Artikel-ID, ok, no}.
// Bestätigt merkt den Artikel und setzt die Ablehnungen zurück.
/** @param {any} m @param {boolean} ok @param {string} [itemId] */
function pantryAskLearn(m,ok,itemId){
  m=m||{};
  var p=ok&&itemId?itemId:(m.p||'');
  /** @type {any} */
  var r=ok?{ok:(+m.ok||0)+1,no:0}:{ok:+m.ok||0,no:(+m.no||0)+1};
  if(p)r.p=p;
  return r;
}
// Alle zusammenhängenden Wortfolgen eines Schlüssels ohne Leerzeichen:
// „bio gefluegel salami“ → bio, gefluegel, salami, biogefluegel, gefluegelsalami, …
// So trifft „Geflügelsalami“ auch „Geflügel-Salami“ und umgekehrt.
/** @param {string} k */
function _pantryPhrases(k){
  var w=String(k||'').split(' ').filter(Boolean),out=[];
  for(var i=0;i<w.length;i++)for(var j=i;j<w.length;j++)out.push(w.slice(i,j+1).join(''));
  return out;
}
// Gleiches Lebensmittel als ganzes Wort oder als zusammengeschriebene Wortfolge.
/** @param {string} a @param {string} b */
function _pantryWordHit(a,b){
  if(!a||!b)return false;
  var ha=' '+a+' ',hb=' '+b+' ';
  if(ha.indexOf(hb)>=0||hb.indexOf(ha)>=0)return true;
  var ca=a.replace(/ /g,''),cb=b.replace(/ /g,'');
  return _pantryPhrases(a).indexOf(cb)>=0||_pantryPhrases(b).indexOf(ca)>=0;
}
// Zusammengesetztes Wort mit gleichem Grundwort: „Salami“ ↔ „Geflügelsalami“,
// „Gurke“ ↔ „Senfgurke“ (Grundwort mindestens 4 Buchstaben).
/** @param {string} a @param {string} b */
function _pantryTailHit(a,b){
  var wa=String(a||'').split(' ').filter(Boolean),wb=String(b||'').split(' ').filter(Boolean);
  return wa.some(function(x){
    return wb.some(function(y){
      var s=x.length<y.length?x:y,l=x.length<y.length?y:x;
      return s.length>=4&&l.length>s.length&&l.slice(-s.length)===s;
    });
  });
}
// Kandidaten nach Wahrscheinlichkeit: oft für Mahlzeiten abgezogen, angebrochen,
// gleicher Name, wenig zusätzliche Wörter, früheres MHD, dann Name.
/** @param {Array<any>} cands @param {string} k @param {Array<any>} [log] */
function pantryRankCands(cands,k,log){
  /** @type {Object<string,number>} */
  var used={};
  (log||[]).forEach(function(e){if(e&&!e.u&&e.k==='verbrauch'&&+e.d<0&&e.pid)used[e.pid]=(used[e.pid]||0)+1;});
  var kw=String(k||'').split(' ').filter(Boolean).length;
  function score(it){
    var ik=pantryKey(it.n),open=(it.lots||[]).some(function(l){return l&&l.op&&+l.q>0;});
    var extra=Math.max(0,ik.split(' ').filter(Boolean).length-kw);
    return Math.min(used[it.id]||0,5)*3+(open?4:0)+(ik===k?3:0)-extra;
  }
  return (cands||[]).map(function(it){return {it:it,s:score(it)};}).sort(function(a,b){
    if(b.s!==a.s)return b.s-a.s;
    var ma=a.it.mhd||'9999',mb=b.it.mhd||'9999';
    if(ma!==mb)return ma<mb?-1:1;
    return String(a.it.n||'').localeCompare(String(b.it.n||''),'de');
  }).map(function(x){return x.it;});
}
// Vorrats-Artikel (mit Bestand) zu einem Tagebuch-Namen. src: 'mem' gemerkt,
// 'name' gleicher Name bzw. eindeutig als ganzes Wort oder zusammengeschrieben
// (in beide Richtungen), 'guess' eindeutig nur über das Grundwort (vorgewählt,
// als Vermutung markiert), 'choice' mehrdeutig (zur Auswahl, nach
// Wahrscheinlichkeit sortiert, nichts vorgewählt), 'muted'; sonst null.
/** @param {Array<any>} items @param {string} name @param {any} [mem] @param {Array<any>} [log] */
function pantryMatch(items,name,mem,log){
  var k=pantryKey(name);
  if(!k)return null;
  var have=(items||[]).filter(function(it){return (+(it&&it.q)||0)>0;});
  var m=mem&&mem[k];
  if(m&&m.p){
    var hit=have.filter(function(it){return it.id===m.p;})[0];
    if(hit)return {it:hit,cands:[hit],src:'mem'};
  }
  if(pantryAskMuted(m))return {it:null,cands:[],src:'muted'};
  var exact=have.filter(function(it){return pantryKey(it.n)===k;});
  var src='name';
  var cands=exact.length?exact:have.filter(function(it){return _pantryWordHit(k,pantryKey(it.n));});
  if(!cands.length){src='guess';cands=have.filter(function(it){return _pantryTailHit(k,pantryKey(it.n));});}
  if(!cands.length)return null;
  if(cands.length===1)return {it:cands[0],cands:cands,src:src};
  return {it:null,cands:pantryRankCands(cands,k,log),src:'choice'};
}
// Vorrats-Artikel zu einem Namen vom Einkaufszettel (#386), auch ohne Bestand
// (schon einmal gekauft genügt). src: 'mem' gemerkte Zuordnung, 'name' gleicher
// Name, 'word' eindeutig als ganzes Wort oder zusammengeschrieben, 'guess'
// eindeutig nur über das Grundwort, 'choice' mehrdeutig (nach Wahrscheinlichkeit
// sortiert, nichts gewählt); sonst null. `mem` = {Schlüssel: {p: Artikel-ID}}.
/** @param {Array<any>} items @param {string} name @param {any} [mem] @param {Array<any>} [log] */
function pantryShopMatch(items,name,mem,log){
  var k=pantryKey(name);
  if(!k)return null;
  var all=(items||[]).filter(function(it){return it&&it.id&&it.n;});
  var m=mem&&mem[k];
  if(m&&m.p){
    var hit=all.filter(function(it){return it.id===m.p;})[0];
    if(hit)return {it:hit,cands:[hit],src:'mem'};
  }
  var exact=all.filter(function(it){return pantryKey(it.n)===k;});
  if(exact.length)return {it:exact[0],cands:exact,src:'name'};
  var src='word';
  var cands=all.filter(function(it){return _pantryWordHit(k,pantryKey(it.n));});
  if(!cands.length){src='guess';cands=all.filter(function(it){return _pantryTailHit(k,pantryKey(it.n));});}
  if(!cands.length)return null;
  if(cands.length===1)return {it:cands[0],cands:cands,src:src};
  return {it:null,cands:pantryRankCands(cands,k,log),src:'choice'};
}
// Wie viele Stück eines Artikels am Tag `date` (JJJJ-MM-TT, Ortszeit) als Kauf
// eingebucht wurden — gleich aus welcher Quelle, Rückgängiges zählt nicht.
// Damit erkennt der Kassenbon, was der Zettel schon gebucht hat (#386).
/** @param {Array<any>} log @param {string} date @param {string} pid */
function pantryBoughtOn(log,date,pid){
  var q=0;
  (log||[]).forEach(function(e){
    if(!e||e.u||e.k!=='kauf'||e.pid!==pid||!(+e.d>0))return;
    var d=new Date(+e.t||0);
    if(d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())===date)q+=+e.d;
  });
  return _pantryR3(q);
}
// Kaufdatum vom Bon (`"datum":"JJJJ-MM-TT"` in der KI-Antwort): nur ein echtes
// Datum, nicht nach `todayStr` und nicht älter als `days` Tage; sonst ''.
/** @param {string} text @param {string} todayStr @param {number} [days] */
function pantryReceiptDate(text,todayStr,days){
  var m=/"datum"\s*:\s*"(\d{4})-(\d{2})-(\d{2})"/.exec(String(text||''));
  if(!m)return '';
  var d=new Date(+m[1],+m[2]-1,+m[3]);
  if(d.getFullYear()!==+m[1]||d.getMonth()!==+m[2]-1||d.getDate()!==+m[3])return '';
  var s=m[1]+'-'+m[2]+'-'+m[3],ago=pantryDays(todayStr,s);
  if(ago===null||ago<0||ago>(days===undefined?60:days))return '';
  return s;
}
// Plastik ja/nein aus einem Open-Food-Facts-Produkt (#386): Materialien aus
// `packagings[].material`, `packaging_materials_tags`, `packaging_tags` und dem
// Freitext `packaging`. Irgendein Kunststoff → 1; sonst Verbund (Getränkekarton,
// enthält meist Folie) → null, der Mensch entscheidet; sonst nur Glas, Papier,
// Pappe, Metall, Holz → 0; keine Angabe → null.
var PANTRY_PL_YES=/(^|-)(plastic|plastics|pet|pete|hdpe|ldpe|pp|ps|pvc|pla|polypropylene|polyethylene|polystyrene|polypropylen|polyethylen|polystyrol|other-plastics|bioplastic)(-|$)|plasti|kunststoff/;
var PANTRY_PL_MIX=/tetra|composite|verbund|beverage-carton|getraenkekarton|mixed-material/;
var PANTRY_PL_NO=/(^|-)(glass|glas|paper|papier|cardboard|karton|pappe|paperboard|metal|metall|aluminium|aluminum|alu|steel|stahl|tin|weissblech|wood|holz|cork|kork)(-|$)/;
/** @param {any} p */
function pantryOffPlastic(p){
  if(!p||typeof p!=='object')return null;
  var t=[];
  (Array.isArray(p.packagings)?p.packagings:[]).forEach(function(x){if(x&&x.material)t.push(x.material);});
  ['packaging_materials_tags','packaging_tags'].forEach(function(f){if(Array.isArray(p[f]))t=t.concat(p[f]);});
  String(p.packaging||'').split(/[,;\/]/).forEach(function(x){t.push(x);});
  var n=t.map(function(x){
    return String(x||'').toLowerCase().trim().replace(/^[a-z]{2}:/,'').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[\s_]+/g,'-');
  }).filter(Boolean);
  if(n.some(function(x){return PANTRY_PL_YES.test(x);}))return 1;
  if(n.some(function(x){return PANTRY_PL_MIX.test(x);}))return null;
  if(n.some(function(x){return PANTRY_PL_NO.test(x);}))return 0;
  return null;
}
// Plastik im Monat (#386): Käufe (Verlauf `kauf`, nicht rückgängig) eines Monats
// `month` (JJJJ-MM) in Stück, davon in Plastik und ohne Angabe; Plastik je
// Artikel aus `items` (Feld `pl`: 1 ja, 0 nein, fehlt = unbekannt).
// {q, pl, unk, share: Prozent Plastik unter den Käufen mit Angabe (null ohne), top}
/** @param {Array<any>} log @param {Array<any>} items @param {string} month */
function pantryPlasticMonth(log,items,month){
  /** @type {Object<string,any>} */
  var by={},pls={};
  (items||[]).forEach(function(it){if(it&&it.id)by[it.id]=it;});
  var q=0,pl=0,unk=0;
  (log||[]).forEach(function(e){
    if(!e||e.u||e.k!=='kauf'||!(+e.d>0))return;
    var d=new Date(+e.t||0);
    if(d.getFullYear()+'-'+pad(d.getMonth()+1)!==month)return;
    var it=by[e.pid],v=it?it.pl:undefined,a=+e.d;
    q+=a;
    if(v===1){
      pl+=a;var k=e.pid;
      if(!pls[k])pls[k]={n:String(it.n||e.n||''),ic:String(it.ic||e.ic||''),q:0};
      pls[k].q=_pantryR3(pls[k].q+a);
    }else if(v!==0)unk+=a;
  });
  var known=q-unk;
  var top=Object.keys(pls).map(function(k){return pls[k];}).sort(function(a,b){return b.q-a.q||a.n.localeCompare(b.n,'de');});
  return {q:_pantryR1(q),pl:_pantryR1(pl),unk:_pantryR1(unk),share:known>0?Math.round(pl/known*100):null,top:top};
}
// Vorschlag für einen Eintrag: eine Zeile je Vorrats-Artikel (gleiche Artikel
// zusammengefasst), mehrdeutige Namen als eigene Auswahl-Zeile.
// {keys, names, it, cands, src, grams, known}: known = Gramm aller Zeilen bekannt.
/** @param {any} entry @param {Array<any>} items @param {any} [mem] @param {Array<any>} [log] */
function pantryMealRows(entry,items,mem,log){
  /** @type {Array<any>} */
  var rows=[];
  /** @type {Object<string,any>} */
  var byId={};
  pantryEntryLines(entry).forEach(function(l){
    var m=pantryMatch(items,l.name,mem,log);
    if(!m||m.src==='muted')return;
    var k=pantryKey(l.name);
    var r=m.it?byId[m.it.id]:null;
    if(r){
      if(r.keys.indexOf(k)<0)r.keys.push(k);
      r.names.push(l.name);r.grams+=l.grams;r.known=r.known&&l.grams>0;
      if(m.src==='name'&&r.src!=='name')r.src='name';
      return;
    }
    r={keys:[k],names:[l.name],it:m.it,cands:m.cands,src:m.src,grams:l.grams,known:l.grams>0};
    if(m.it)byId[m.it.id]=r;
    rows.push(r);
  });
  return rows;
}
// Zeilen eines Eintrags ohne Vorschlag (nichts gefunden oder stumm geschaltet),
// gleiche Namen zusammengefasst: für die Zuordnung von Hand im Dialog.
// {key, name, grams, known}
/** @param {any} entry @param {Array<any>} items @param {any} [mem] */
function pantryMealRest(entry,items,mem){
  /** @type {Array<any>} */
  var out=[];
  pantryEntryLines(entry).forEach(function(l){
    var m=pantryMatch(items,l.name,mem);
    if(m&&m.src!=='muted')return;
    var k=pantryKey(l.name),r=out.filter(function(x){return x.key===k;})[0];
    if(r){r.grams+=l.grams;r.known=r.known&&l.grams>0;return;}
    out.push({key:k,name:l.name,grams:l.grams,known:l.grams>0});
  });
  return out;
}
// Vorgeschlagene Menge für den Artikel: in Gramm, wenn er Gramm je Stück
// kennt (höchstens der Bestand), sonst in Stück; q null = unbekannt (leer lassen).
/** @param {any} it @param {number} grams @param {boolean} known */
function pantryAskQty(it,grams,known){
  var g=+(it&&it.g)||0,q=+(it&&it.q)||0;
  if(g>0)return {unit:'g',q:known&&grams>0?Math.round(Math.min(grams,q*g)):null};
  return {unit:'Stück',q:null};
}
// Eingabe → Stück (nie mehr als der Bestand).
/** @param {any} it @param {number} v @param {string} unit */
function pantryAskPieces(it,v,unit){
  var g=+(it&&it.g)||0,q=+(it&&it.q)||0;
  v=+v||0;
  if(!(v>0))return 0;
  return _pantryR3(Math.min(q,unit==='g'?(g>0?v/g:0):v));
}
// Rezept heute oder gestern „Fertig gekocht“: Die Zutaten sind schon über den
// Kochmodus abgezogen — kein zweiter Vorschlag.
/** @param {any} entry @param {any} cookLog @param {string} todayStr */
function pantryAskSkip(entry,cookLog,todayStr){
  var id=entry&&entry.recipeId,l=id&&cookLog?cookLog[id]:null;
  if(!l||!l.last)return false;
  var n=pantryDays(l.last,todayStr);
  return n!==null&&n<=0&&n>=-PANTRY_ASK_COOKED;
}
// Offene Vorschläge, die noch gelten: Tag nicht in der Zukunft und höchstens
// `days` Tage alt.
/** @param {Array<any>} list @param {string} todayStr @param {number} [days] */
function pantryAskOpen(list,todayStr,days){
  var lim=days||PANTRY_ASK_DAYS;
  return (list||[]).filter(function(a){
    var n=a&&a.v?pantryDays(a.d,todayStr):null;
    return n!==null&&n<=0&&n>=-lim;
  });
}
// Netto vom Eintrag `vid` abgezogene Stück je Artikel-ID: Abzüge minus
// Rückbuchungen, Rückgängiges zählt nicht.
/** @param {Array<any>} log @param {string} vid */
function pantryBooked(log,vid){
  /** @type {Object<string,number>} */
  var out={};
  if(!vid)return out;
  (log||[]).forEach(function(e){
    if(!e||e.ev!==vid||e.u)return;
    out[e.pid]=_pantryR3((out[e.pid]||0)-(+e.d||0));
  });
  Object.keys(out).forEach(function(k){if(!(out[k]>0))delete out[k];});
  return out;
}
// Menge des Eintrags geändert (alt → neu, 0 = gelöscht): Stück, die in den
// Vorrat zurückgehen (> 0) bzw. zusätzlich abgehen (< 0).
/** @param {number} net @param {number} oldAmt @param {number} newAmt */
function pantryRebook(net,oldAmt,newAmt){
  net=+net||0;oldAmt=+oldAmt||0;newAmt=+newAmt||0;
  if(!(net>0))return 0;
  if(!(newAmt>0))return net;
  if(!(oldAmt>0)||newAmt===oldAmt)return 0;
  return _pantryR3(net-net*newAmt/oldAmt);
}
// `n` Stück aus abgebuchten Chargen zurück (in der gebuchten Reihenfolge);
// rest = was ohne Charge zurückgeht (ältere Buchungen ohne Chargen).
/** @param {Array<any>} lots @param {number} n */
function pantryLotsPart(lots,n){
  var left=_pantryR3(+n||0),out=[];
  (lots||[]).forEach(function(l){
    if(!(left>0)||!l||!(+l.q>0))return;
    var q=Math.min(+l.q,left);
    out.push(Object.assign({},l,{q:_pantryR3(q)}));
    left=_pantryR3(left-q);
  });
  return {lots:out,rest:Math.max(0,left)};
}

// ── Wochenplan ↔ Vorrat (Paket 3, F1/F2) ──
// „Füllen“ bevorzugt Rezepte, die Vorrätiges und vor allem bald Ablaufendes
// verbrauchen — als begrenzter Bonus, der nur greift, wenn die Kalorien schon
// passen (Abweichung ≤ PLAN_PANTRY_FIT), damit das Tagesziel nicht leidet.
var PLAN_PANTRY_MAX=0.12,PLAN_PANTRY_FIT=0.1,PLAN_PANTRY_EXP=0.06,PLAN_PANTRY_HAVE=0.02;
// {bonus, use:[{n, exp}]}: verwendete Vorrats-Artikel (Ablaufendes zuerst).
// `expOf(it)` → {k, days}|null; `within` = „läuft ab“-Grenze in Tagen.
// Grundzutaten (Salz, Öl …) und Abgelaufenes mit Verbrauchsdatum zählen nicht.
/** @param {Array<string>} ingNames @param {Array<any>} items @param {(it:any)=>any} [expOf] @param {number} [within] */
function planPantryScore(ingNames,items,expOf,within){
  var have=(items||[]).filter(function(it){return (+(it&&it.q)||0)>0;});
  var lim=within===undefined?3:within;
  /** @type {Object<string,number>} */
  var seen={};
  /** @type {Array<{n:string,exp:boolean}>} */
  var use=[];
  (ingNames||[]).forEach(function(n){
    var k=pantryKey(n);
    if(!k||PANTRY_BASICS.indexOf(k)>=0)return;
    var it=pantryFind(have,n);
    if(!it)return;
    var id=String(it.id||it.n);
    if(seen[id])return;
    seen[id]=1;
    var e=expOf?expOf(it):null;
    use.push({n:String(it.n),exp:!!e&&e.days<=lim&&!(e.k==='vd'&&e.days<0)});
  });
  use.sort(function(a,b){return (b.exp?1:0)-(a.exp?1:0);});
  var x=use.filter(function(u){return u.exp;}).length;
  var bonus=Math.min(PLAN_PANTRY_MAX,x*PLAN_PANTRY_EXP+(use.length-x)*PLAN_PANTRY_HAVE);
  return {bonus:Math.round(bonus*1000)/1000,use:use};
}
// Bewertung eines Kandidaten (kleiner = besser): Abweichung vom Slot-Ziel als
// Anteil plus Aufschläge, minus Vorrats-Bonus nur bei passenden Kalorien.
/** @param {number} fit @param {number} penalty @param {number} bonus */
function planCandScore(fit,penalty,bonus){
  return fit+(penalty||0)-(fit<=PLAN_PANTRY_FIT?(bonus||0):0);
}
// Merkmal am Planeintrag: warum das Rezept gewählt wurde.
/** @param {Array<{n:string,exp:boolean}>} use */
function planPantryWhy(use){
  if(!use||!use.length)return '';
  var exp=use.filter(function(u){return u.exp;}).map(function(u){return u.n;});
  if(exp.length)return 'verbraucht '+exp.slice(0,2).join(', ')+' (läuft ab)';
  return 'nutzt Vorrat: '+use.slice(0,2).map(function(u){return u.n;}).join(', ');
}
// Einkaufszettel aus dem Plan: nur heute und später — Vergangenes ist gegessen
// oder verworfen und braucht nichts mehr.
/** @param {Array<string>} dates @param {string} todayStr */
function planShopDates(dates,todayStr){
  return (dates||[]).filter(function(d){return String(d)>=String(todayStr);});
}

// ── Rezept → Einkaufszettel: Vorschau (Paket 5) ──
// Zeilen der Vorschau „Zutaten auf den Einkaufszettel“: Zutaten je Portion
// (`amount` in g) × Portionen, gleiche Namen zusammengefasst, dann gegen den
// Vorrat mit derselben Rechnung wie der Zettel (pantryShortfall).
// `st`: 'buy' fehlt · 'part' Vorrat deckt einen Teil, `amount` = Rest ·
// 'have' deckt der Vorrat (abgewählt) · 'unk' auch im Vorrat, aber ohne
// verrechenbare Menge (gewählt — lieber zu viel als zu wenig, wie der Zettel) ·
// 'basic' Grundzutat wie Salz, Öl, Wasser (PANTRY_BASICS, abgewählt) ·
// 'noqty' ohne Mengenangabe (gewählt, kommt ohne Menge auf den Zettel).
// `full` = Menge für die gewählten Portionen, `on` = Vorauswahl.
/** @param {Array<any>} ings @param {number} portions @param {Array<any>} items */
function shopRecipeRows(ings,portions,items){
  var p=+portions>0?+portions:1;
  var have=(items||[]).filter(function(it){return (+(it&&it.q)||0)>0;});
  /** @type {Object<string,any>} */
  var agg={};
  /** @type {Array<{name:string,emoji:string,full:number,amount:number,st:string,on:boolean}>} */
  var rows=[];
  (ings||[]).forEach(function(g){
    var nm=String((g&&(g.name||g.n))||'').trim(),k=nm.toLowerCase();
    if(!k)return;
    if(!agg[k]){agg[k]={name:nm,emoji:String((g&&(g.emoji||g.ic))||''),full:0,amount:0,st:'buy',on:true};rows.push(agg[k]);}
    var a=(+(g&&g.amount)||0)*p;
    if(a>0)agg[k].full+=a;
  });
  /** @type {Array<{name:string,amount:number,_i:number}>} */
  var calc=[];
  rows.forEach(function(r,i){
    r.full=Math.round(r.full);r.amount=r.full;
    if(PANTRY_BASICS.indexOf(pantryKey(r.name))>=0){r.st='basic';r.on=false;return;}
    if(!(r.full>0)){var f=pantryFind(have,r.name);r.st=f?'have':'noqty';r.on=!f;return;}
    calc.push({name:r.name,amount:r.full,_i:i});
  });
  /** @type {Object<number,any>} */
  var left={};
  pantryShortfall(calc,items).ings.forEach(function(c){left[c._i]=c;});
  calc.forEach(function(c){
    var r=rows[c._i],o=left[c._i];
    if(!o){r.st='have';r.on=false;return;}
    if(o.amount<c.amount){r.st='part';r.amount=o.amount;return;}
    if(pantryFind(have,r.name))r.st='unk';
  });
  return rows;
}
// Gewählte Zeilen → Zutaten für NTShop.addIngredients (ohne zweiten
// Vorratsabzug). Wer „im Vorrat“ oder eine Grundzutat bewusst anhakt, will die
// volle Menge kaufen; ohne Menge bleibt `amount` 0 (Artikel ohne Mengenangabe).
/** @param {Array<any>} rows */
function shopRowsPick(rows){
  return (rows||[]).filter(function(r){return r&&r.on;}).map(function(r){
    return {name:r.name,emoji:r.emoji||'',amount:(r.st==='have'||r.st==='basic')?(r.full||0):(r.amount||0)};
  });
}
// Kopfzeile der Vorschau: gewählt (n), ganz im Vorrat (have), teilweise (part).
/** @param {Array<any>} rows */
function shopRowsCount(rows){
  var n=0,have=0,part=0;
  (rows||[]).forEach(function(r){
    if(!r)return;
    if(r.on)n++;
    if(r.st==='have')have++;
    if(r.st==='part'&&r.on)part++;
  });
  return {n:n,have:have,part:part};
}

// ── Baby: Ende einer Mahlzeit ──
// „Letzte Mahlzeit vor …" zählt ab dem Ende: Beim Stillen liegt e.ts am Beginn,
// e.min ist die Stilldauer – Ende = Beginn + Dauer. Laufende Stoppuhr (e.run)
// und Einträge ohne Dauer enden am Beginn. Nie später als `now`.
/** @param {{t?:string,ts?:number,min?:number|string,run?:number}} e @param {number} now */
function feedEndTs(e,now){
  var ts=Number(e&&e.ts)||0;
  if(!e||e.t!=='breast'||e.run)return ts;
  var min=parseInt(String(e.min),10)||0;
  return min>0?Math.min(ts+min*60000,Math.max(ts,now)):ts;
}

// ── Essen-Export (Excel) ──
// Zeilen fuer die beiden Blaetter der Excel-Datei (js/food-export.js baut sie
// mit js/xlsx.js). Ein Datum steht als {d:'YYYY-MM-DD'} in der Zelle, damit
// Excel es als echtes Datum liest (sortier- und filterbar). Archivierte Tage
// (compressOldDays) haben keine Einzelposten mehr: Sie fehlen in „Einträge“
// und stehen in „Tage“ mit ihren Summen und dem Hinweis „archiviert“.
// Leere Tage (nichts gegessen, kein Sport, kein Wasser) fallen weg.
var FOOD_EXPORT_MEALS=[['breakfast','Frühstück'],['lunch','Mittagessen'],['dinner','Abendessen'],['snack','Snacks']];
/** @param {number} v @param {number} dec */
function _fxR(v,dec){var f=Math.pow(10,dec);return Math.round((Number(v)||0)*f)/f;}
/**
 * @param {Record<string,any>} days S.days
 * @param {string} from YYYY-MM-DD (inklusive)
 * @param {string} to YYYY-MM-DD (inklusive)
 * @param {{waterUnit?:number,weightLog?:Record<string,number>}} [opt]
 * @returns {{entries:any[][],days:any[][]}}
 */
function foodExportRows(days,from,to,opt){
  opt=opt||{};
  var unit=opt.waterUnit||250,wlog=opt.weightLog||{};
  var entries=/** @type {any[][]} */ ([['Datum','Mahlzeit','Uhrzeit','Lebensmittel','Menge (g)','Portionen','kcal','Eiweiß (g)','Kohlenhydrate (g)','Fett (g)','Zucker (g)','Ballaststoffe (g)','Salz (g)']]);
  var sums=/** @type {any[][]} */ ([['Datum','kcal','Eiweiß (g)','Kohlenhydrate (g)','Fett (g)','Zucker (g)','Ballaststoffe (g)','Salz (g)','Sport (kcal)','Netto (kcal)','Wasser (l)','Gewicht (kg)','Einträge','Hinweis']]);
  Object.keys(days||{}).filter(function(k){return /^\d{4}-\d{2}-\d{2}$/.test(k)&&k>=from&&k<=to;}).sort().forEach(function(k){
    var d=days[k];if(!d)return;
    var water=d.water?_fxR(d.water*unit/1000,2):'';
    var kg=wlog[k]?_fxR(wlog[k],1):'';
    if(d._compressed){
      if(!(d.kcal||d.protein||d.carbs||d.fat||d.water))return;
      sums.push([{d:k},_fxR(d.kcal,0),_fxR(d.protein,1),_fxR(d.carbs,1),_fxR(d.fat,1),'','','','','',water,kg,'','archiviert – nur Summen']);
      return;
    }
    var m=d.meals||{},all=/** @type {any[]} */ ([]);
    FOOD_EXPORT_MEALS.forEach(function(ml){
      (m[ml[0]]||[]).filter(Boolean).forEach(function(/** @type {any} */ e){
        all.push(e);
        var at=Number(e.addedAt)||0,t='';
        if(at){var dt=new Date(at);t=pad(dt.getHours())+':'+pad(dt.getMinutes());}
        entries.push([{d:k},ml[1],t,String(e.name||''),
          (!e.isRecipe&&e.amount)?_fxR(e.amount,0):'',e.isRecipe&&e.portions?_fxR(e.portions,2):'',
          _fxR(e.kcal,0),_fxR(e.protein,1),_fxR(e.carbs,1),_fxR(e.fat,1),_fxR(e.sugar,1),_fxR(e.fiber,1),_fxR(e.salt,2)]);
      });
    });
    var burned=(d.exercise||[]).reduce(function(/** @type {number} */ a,/** @type {any} */ x){return a+((x&&x.kcal)||0);},0);
    if(!all.length&&!burned&&!d.water)return;
    var t=calcM(all);
    sums.push([{d:k},_fxR(t.kcal,0),_fxR(t.protein,1),_fxR(t.carbs,1),_fxR(t.fat,1),_fxR(t.sugar,1),_fxR(t.fiber,1),_fxR(t.salt,2),
      _fxR(burned,0),_fxR(t.kcal-burned,0),water,kg,all.length,'']);
  });
  return{entries:entries,days:sums};
}
