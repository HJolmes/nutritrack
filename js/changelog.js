// @ts-check
// NutriTrack – Versions-Changelog für den "Was ist neu"-Dialog.
// Ausgelagert aus index.html (v0.204). Klassisches Script, exportiert window.CHANGELOG.
window.CHANGELOG=[
  {v:'0.365',items:[
    {icon:'🔁',text:'<b>Kein doppeltes Einbuchen mehr</b>: Beim Abhaken auf dem Einkaufszettel sucht die App das schon einmal gekaufte Produkt im Vorrat. Passt es eindeutig, wird direkt gebucht; sonst fragt eine kurze Auswahl — mit „📷 Produkt scannen“. Die Wahl wird gemerkt. Unter einem abgehakten Artikel steht „→ Vorrat: …“ zum Ändern.',where:'Einkaufszettel → Vorrat'},
    {icon:'🧾',text:'<b>Kassenbon prüft auf Doppelte</b>: Die App liest das Kaufdatum vom Bon. Was an dem Tag schon eingebucht wurde (z. B. vom Zettel), ist abgewählt; was fehlt, wird als „fehlt noch“ vorgeschlagen.',where:'Vorrat · Kassenbon'},
    {icon:'🧴',text:'<b>Plastik ja/nein</b>: Ein 🧴 zeigt auf Zettel und im Vorrat, was in Plastik verpackt ist — aus Open Food Facts beim Scannen oder von Hand unter „Verpackung“, die App merkt es sich. Die Auswertung zeigt je Monat den Plastik-Anteil deiner Einkäufe. Auf Wunsch erinnert die App beim Einkauf (Vorrat → ⋯ Mehr).',where:'Einkaufszettel · Vorrat'},
    {icon:'🏷️',text:'<b>Scannen am Einkaufszettel</b>: Ein gescannter Artikel hakt den passenden Eintrag ab und kommt gleich in den Vorrat.',where:'Einkaufszettel'}
  ]},
  {v:'0.364',items:[
    {icon:'💾',text:'<b>„Änderungen speichern?“ nur noch bei echten Änderungen</b>: Getipptes und wieder Gelöschtes, ein Häkchen hin und zurück oder ein schon gespeicherter Eintrag (z. B. „＋ Hinzufügen“ bei Medizin & Gaben) lösen keine Rückfrage mehr aus. „Speichern“ in der Rückfrage schließt danach auch Dialoge, die nach dem Speichern offen bleiben.',where:'Alle Dialoge'}
  ]},
  {v:'0.363',items:[
    {icon:'🔎',text:'<b>Vorratsabzug findet mehr</b>: Zusammengeschriebene Namen passen jetzt auch zu Artikeln mit Bindestrich oder Leerzeichen („Geflügelsalami“ ↔ „BIO Geflügel-Salami“), dazu Grundwörter („Salami“ ↔ „Geflügelsalami“, als Vermutung markiert).',where:'Vorrat · Abzug nach Mahlzeit'},
    {icon:'⬆️',text:'<b>Mehrdeutig: wahrscheinlichste zuerst</b> — passende Artikel stehen oben, sortiert nach bisherigem Abzug, angebrochen und MHD; darunter alle weiteren Artikel.',where:'Vorrat · Abzug nach Mahlzeit'},
    {icon:'✋',text:'<b>Artikel von Hand abziehen</b>: Im Abzug-Dialog eine Zutat ohne Treffer (z. B. Nutella) einem Vorratsartikel zuordnen. Die Zuordnung wird gemerkt und beim nächsten Mal vorgewählt.',where:'Vorrat · Abzug nach Mahlzeit'}
  ]},
  {v:'0.362',items:[
    {icon:'⚠️',text:'<b>Altes Datum vom Foto</b>: Liest die KI ein MHD, das über 30 Tage zurückliegt, fragt die App vor dem Übernehmen nach — ohne dieses Datum übernehmen (die App schätzt dann), so übernehmen oder zurück zur Liste.',where:'Vorrat · Foto'}
  ]},
  {v:'0.361',items:[
    {icon:'⏰',text:'<b>Vorrat nach Dringlichkeit</b>: oben „Zuerst aufbrauchen“ und „Angebrochen“, darunter der Vorrat nach Kategorie zum Aufklappen. Nach Lagerort sortieren geht weiterhin über ↕.',where:'Vorrat'},
    {icon:'👆',text:'<b>Kompakte Zeilen</b>: Ein Tipp auf einen Artikel zeigt 📂 − ＋ und Details. So passt viel mehr auf den Bildschirm.',where:'Vorrat'},
    {icon:'∅',text:'<b>Nicht da</b>: Aufgebrauchte Artikel wandern in eine zugeklappte Gruppe am Ende. „Fehlt“ zählt nur noch Artikel mit Mindestmenge oder „Immer nachkaufen“.',where:'Vorrat'},
    {icon:'📂',text:'<b>Angebrochen haltbar 0</b> heißt jetzt: hält auch angebrochen bis zum MHD.',where:'Vorrat'},
    {icon:'🥚',text:'Die Kategorie heißt jetzt <b>„Milch, Käse & Eier“</b>; Zitronensaft steht unter Vorrat statt unter Obst.',where:'Einkaufszettel · Vorrat'}
  ]},
  {v:'0.360',items:[
    {icon:'‹',text:'<b>Zurück und untere Leiste</b> funktionieren jetzt auch, wenn ein Dialog offen ist: ‹ schließt den Dialog, die Leiste wechselt direkt den Bereich.',where:'Überall'},
    {icon:'💾',text:'<b>Ungespeicherte Änderungen</b>: Wer einen geänderten Dialog verlässt, wird gefragt — Speichern, Verwerfen oder weiter bearbeiten.',where:'Alle Dialoge mit Speichern'}
  ]},
  {v:'0.359',items:[
    {icon:'📂',text:'<b>Angebrochen</b>: Ein Tipp auf 📂 in der Vorratsliste markiert eine Packung als angebrochen. Wie lange sie dann hält, kannst du je Artikel unter „Angebrochen haltbar“ eintragen, sonst gilt ein Richtwert.',where:'Vorrat'},
    {icon:'📅',text:'<b>MHD ca.</b>: Eine neue Packung bekommt gleich ein geschätztes MHD ins Datumsfeld. Trägst du das Datum von der Packung ein, lernt die App daraus. Das Feld „Hält nach dem Kauf“ entfällt.',where:'Vorrat'},
    {icon:'✂️',text:'<b>Verschiedene MHDs leichter</b>: Jede Zeile hat „Stück + MHD“ (z. B. 2 × 06.12., 1 × 02.12.), und „1 Stück abteilen“ trennt eine Charge nachträglich. „📂 Angebrochen“ teilt automatisch nur ein Stück ab.',where:'Vorrat'},
    {icon:'🫙',text:'<b>Nach dem Öffnen lagern in</b>: Gläser, Konserven, Soßen und Säfte kommen angebrochen automatisch in den Kühlschrank und stehen dort in der Liste, die geschlossenen bleiben im Schrank. Beim Einbuchen gibt es „Schon angebrochen am“; Frist und „gekühlt“ übernimmt die App vom Lagerhinweis der Packung, wenn Open Food Facts ihn kennt.',where:'Vorrat'},
    {icon:'📚',text:'<b>Richtwerte mit Quelle</b>: Haltbarkeiten abgeglichen mit BMEL („Zu gut für die Tonne“), BZfE und Verbraucherzentrale — z. B. Joghurt angebrochen 4 statt 3 Tage, Pflanzendrink 14 Tage, Joghurt und Salat nicht einfrieren.',where:'Vorrat'},
    {icon:'📜',text:'<b>Letzte Buchungen</b> stehen im Vorrats-Artikel jetzt ganz unten.',where:'Vorrat'},
    {icon:'🧊',text:'<b>Lagerort wird vorgeschlagen</b>: Kühl- und TK-Artikel landen beim Anlegen und Scannen direkt im Kühlschrank bzw. Tiefkühler, auch mit den Kategorien von Open Food Facts.',where:'Vorrat'}
  ]},
  {v:'0.358',items:[
    {icon:'📷',text:'<b>Rezept-Foto am Einkaufszettel</b>: Rezept abfotografieren, prüfen, ins Kochbuch speichern und gleich auswählen, welche Zutaten auf den Zettel kommen.',where:'Einkaufszettel'},
    {icon:'🛒',text:'<b>Vorschau „Zutaten auf den Zettel“</b>: rechnet auf deine Portionen um und lässt Vorrätiges sowie Grundzutaten wie Salz und Öl erst einmal weg. Jede Zeile kannst du an- oder abwählen.',where:'Einkaufszettel · Kochbuch'},
    {icon:'📖',text:'<b>„Einkaufen“ im Kochbuch</b> öffnet jetzt dieselbe Vorschau, statt alles sofort auf den Zettel zu legen. Ein neu angelegtes Rezept bietet sie direkt an.',where:'Kochbuch'},
  ]},
  {v:'0.357',items:[
    {icon:'🧾',text:'<b>Kassenbon fotografieren</b>: Die gekauften Artikel landen nach deiner Bestätigung auf einmal im Vorrat und werden auf dem Einkaufszettel abgehakt. Preise werden nicht gespeichert.',where:'Vorrat · Foto/Bon'},
    {icon:'🏷️',text:'<b>Barcode-Serienscan</b>: Der Scanner bleibt offen, jeder Code zählt ＋1 oder −1, mit Mitschrift und Rückgängig. Neue Codes sammeln sich zum Zuordnen.',where:'Vorrat · Einbuchen/Verbrauchen'},
    {icon:'📋',text:'<b>Inventur</b>: einen Lagerort Artikel für Artikel nachzählen und alle Abweichungen mit einer Bestätigung korrigieren.',where:'Vorrat · ⋯'},
    {icon:'📊',text:'<b>Auswertung im Verlauf</b>: was je Monat verbraucht und weggeworfen wurde, mit Vorschlägen für oft Ablaufendes. Nach dem Monatswechsel gibt es einmal einen kurzen Rückblick.',where:'Vorrat · ⋯'},
    {icon:'🧹',text:'<b>Aufgeräumter Vorrat</b>: Mehrere Hinweise stehen in einer Zeile, die Liste beginnt weiter oben. Hilfe und Tour beschreiben den neuen Vorrat.',where:'Vorrat'},
  ]},
  {v:'0.356',items:[
    {icon:'🍽️',text:'<b>Nach dem Eintragen fragt die App, was aus dem Vorrat weg ist</b>. Du bestätigst, änderst die Menge oder tippst „Nicht aus dem Vorrat“ – abgezogen wird nie ohne dich.',where:'Tagebuch · Vorrat'},
    {icon:'🕓',text:'<b>Alexa, wiederkehrende und geteilte Mahlzeiten</b> warten als Hinweis im Vorrat, statt still abzubuchen. Nach drei Tagen verfällt der Hinweis.',where:'Vorrat'},
    {icon:'↩️',text:'<b>Eintrag gelöscht oder Menge geändert?</b> Der Vorrat bietet an, die Buchung zurückzunehmen oder anzupassen.',where:'Tagebuch'},
    {icon:'🎲',text:'<b>„Füllen“ im Wochenplan</b> bevorzugt Rezepte, die bald Ablaufendes verbrauchen, und sagt, warum.',where:'Wochenplan'},
    {icon:'🛒',text:'<b>Wocheneinkauf mit Vorschau</b>: wie viel auf den Zettel kommt und was schon im Vorrat ist. Vergangene Tage zählen nicht mehr mit. Zu Ablaufendem findest du passende Rezepte.',where:'Wochenplan · Vorrat'},
  ]},
  {v:'0.355',items:[
    {icon:'📈',text:'<b>Der Vorrat lernt aus deinem Verbrauch</b> und schätzt, wie lange ein Artikel noch reicht – kurz in der Liste, ausführlich im Artikel.',where:'Vorrat'},
    {icon:'⏳',text:'<b>„Geht bald aus“</b> zeigt gesammelt, was demnächst leer wird, mit „Auf den Zettel“ und „Diesmal nicht“.',where:'Vorrat'},
    {icon:'🔁',text:'<b>„Immer nachkaufen“</b>: Dauerartikel kommen ein paar Tage, bevor sie ausgehen, von selbst auf den Einkaufszettel – erkennbar an „aus dem Vorrat“ mit Grund.',where:'Vorrat · Artikel'},
    {icon:'🎯',text:'<b>Mindestmenge als Vorschlag</b> aus deinem Verbrauch; übernommen wird sie nur per Tipp.',where:'Vorrat · Artikel'},
    {icon:'⋯',text:'<b>Orte, Teilen und Verlauf</b> liegen jetzt unter „⋯“ neben der Suche. Die tägliche Meldung nennt auch, was auf den Zettel kam.',where:'Vorrat'},
  ]},
  {v:'0.354',items:[
    {icon:'🥫',text:'<b>Vorrat mit Übersicht</b>. Oben steht, was bald abläuft, was fehlt und wie viele Artikel da sind – ein Tipp filtert die Liste.',where:'Vorrat'},
    {icon:'🔎',text:'<b>Suchen und Ordnen</b> nach Lagerort, Kategorie, Haltbarkeit, Name oder Menge.',where:'Vorrat'},
    {icon:'📦',text:'<b>Artikel-Detail mit allen Packungen</b>: Datum, letzte Buchungen und „Auf den Zettel“. Einzelne Packungen lassen sich korrigieren oder entfernen.',where:'Vorrat · Artikel'},
    {icon:'📅',text:'<b>Haltbarkeit wird geschätzt</b>, wenn kein Datum eingetragen ist – vorsichtig nach Produktart und Lagerort, als „geschätzt“ markiert. Beim Umräumen, z. B. in den Tiefkühler, wird auf Wunsch neu gerechnet.',where:'Vorrat'},
    {icon:'📂',text:'<b>„Geöffnet“ verkürzt die Frist</b>. Beim Verbrauchen wird zuerst die geöffnete, dann die älteste Packung abgezogen.',where:'Vorrat · Artikel'},
  ]},
  {v:'0.353',items:[
    {icon:'🔤',text:'<b>Knöpfe brechen nicht mehr mitten im Wort um</b>. Lagerort-Filter, Reiter und Artikelkacheln bleiben einzeilig oder lassen sich quer wischen – auch bei großer Schrift.',where:'Vorrat · Einkauf · Baby'},
    {icon:'🧰',text:'<b>Einheitliche Werkzeugleisten</b>. Vorrat, Einkaufszettel und Wochenplan zeigen ihre Aktionen als gleich große Kacheln mit Symbol und Beschriftung.',where:'Haushalt'},
    {icon:'⚡',text:'<b>Schnellaktionen anpassen ist aufgeräumt</b>: Ausgewähltes steht oben mit Pfeilen zum Sortieren, der Rest darunter.',where:'Übersicht · Anpassen'},
    {icon:'🪟',text:'<b>Dialoge sauber ausgerichtet</b>: Wasserziel, Navigation anpassen, Fasten mit eigener Dauer, Lagerorte und die Aktionen im Mahlzeit-Detail.',where:'Dialoge'},
  ]},
  {v:'0.352',items:[
    {icon:'📬',text:'<b>Postfach-Hinweis in der Kopfzeile</b>. Neue Sendungen vom Partner zeigt ein Knopf mit Zähler auf jeder Seite.',where:'Kopfzeile'},
    {icon:'🧹',text:'<b>Nur noch ein Hinweis-Banner gleichzeitig</b>. Sicherungs-Tipp und OneDrive-Hinweis erscheinen nicht mehr doppelt, der Inhalt beginnt weiter oben.',where:'Alle Seiten'},
    {icon:'🍽️',text:'<b>Mahlzeit-Detail steht direkt oben</b>, ohne Reiter und Datumszeile darüber. Bereichsseiten zeigen ihren Titel nur noch einmal.',where:'Ernährung · Baby · Haushalt'},
    {icon:'🎯',text:'<b>Ruhiger Ziel-Hinweis tagsüber</b>. Vor 20 Uhr steht „noch … kcal offen“ statt einer roten Warnung.',where:'Ernährung'},
    {icon:'📅',text:'<b>Wochenplan kompakter</b>. Leere Tage brauchen eine Zeile, die Plus-Flächen sind größer.',where:'Wochenplan'},
    {icon:'🔎',text:'<b>Besser lesbar</b>: größere Beschriftungen, lesbarer Begrüßungstext, „Speichern“ als Hauptknopf, Baby-Zeiten ab 24 Stunden in Tagen.',where:'Allgemein'},
  ]},
  {v:'0.351',items:[
    {icon:'➕',text:'<b>Erfassen ist übersichtlicher</b>. Der Plus-Dialog zeigt Lebensmittel, Baby, Haushalt, Wasser und Sport als kompakte Auswahl. Die Seite dahinter bleibt sichtbar.',where:'Übersicht · Erfassen'},
  ]},
  {v:'0.350',items:[
    {icon:'💾',text:'<b>Wöchentliche Dateisicherung auf dem iPhone und iPad</b>. Ohne OneDrive erscheint der Sicherungsdialog sieben Tage nach der letzten gespeicherten Datei.',where:'Backup & Daten'},
  ]},
  {v:'0.349',items:[
    {icon:'📱',text:'<b>Dialoge lassen sich mit dem Finger scrollen</b>: Wischen auf dem Inhalt bewegt auch lange Seiten wie das Baby-Tagebuch. Die Kopfzeile und die untere Navigation bleiben sichtbar.',where:'Baby · Dialoge'},
  ]},
  {v:'0.348',items:[
    {icon:'🥫',text:'<b>Vom Einkauf in den Vorrat</b>: Abgehakte Artikel werden übernommen. Packungen mit unterschiedlichen Daten lassen sich beim selben Artikel als Chargen speichern. Produktschätzungen sind gekennzeichnet. Beim Tagebucheintrag entscheidest du, ob passende Mengen abgezogen werden.',where:'Haushalt · Vorrat · Ernährung'},
    {icon:'🌙',text:'<b>Schlaf im Überblick</b>: Gesamtzeit, Nachtschlaf, Nickerchen und sieben Tage erfasster Schlaf. Ausgeschaltete Bereiche verschwinden aus der Navigation. Der Versionsverlauf lässt sich auch mit vielen Einträgen scrollen.',where:'Baby · Übersicht · Was ist neu?'},
  ]},
  {v:'0.347',items:[
    {icon:'🍽',text:'<b>Ernährung aus einem Guss</b>: Planung, Kochbuch und Verlauf bleiben in derselben Reiterleiste. „Tag teilen“ ist direkt erreichbar. Wasserziel und Health stehen bei den zugehörigen Karten.',where:'Ernährung'},
    {icon:'📱',text:'<b>Mehr Platz für die Bedienung</b>: Die Kopfzeile und die Navigation bleiben bei Dialogen sichtbar. Alle sieben Erfassungsarten sind auf einmal zu sehen. Mahlzeiten-Hinweise, Übersicht und „Nächste Seite“ sind überarbeitet.',where:'Übersicht · Erfassen · Hinweise'},
  ]},
  {v:'0.346',items:[
    {icon:'🧩',text:'<b>Mehr ist übersichtlicher</b>: Profil, Backup, Verbindungen und Hilfe sind direkt erreichbar. „Alle Funktionen“ hat eine eigene Suche und aufklappbare Themenbereiche.',where:'Mehr → Alle Funktionen'},
  ]},
  {v:'0.345',items:[
    {icon:'🎨',text:'<b>Bloom-Übersicht</b>: Schnellaktionen, Ernährungsnavigation und Haushaltsbereiche sind kompakter. Das Plus zeigt seinen aktuellen Zweck. Update-, Offline- und Sicherungshinweise sind auf der Startseite wieder sichtbar.',where:'Heute · Ernährung · Haushalt'},
    {icon:'✓',text:'<b>Direkter zum richtigen Eintrag</b>: Laufende Vorgänge bleiben gemeinsam bedienbar. Das Plus im Wochenplan übernimmt die sichtbare Woche. Im Haushalt führen Haltbarkeit und „Was kochen?“ direkt zu den vorhandenen Funktionen.',where:'Gerade wichtig · Wochenplan · Haushalt'},
  ]},
  {v:'0.344',items:[
    {icon:'📱',text:'<b>Mobile Reiter repariert</b>: Einstellungen, Baby-Erfassung und Lebensmittelauswahl zeigen ihre Kategorien jetzt in einer horizontal wischbaren Leiste. Keine Buchstaben-Spalten mehr, ausgewählte Reiter werden automatisch sichtbar – auch bei größerer Schrift.',where:'Einstellungen · Baby · Lebensmittel hinzufügen'},
  ]},
  {v:'0.343',items:[
    {icon:'🎨',text:'<b>Bloom-Design überarbeitet</b>: Wärmere Farben, übersichtlichere Karten und gut lesbare Schnellaktionen mit eigenen Symbolen. Startseite, Navigation und Baby-Reiter passen sich kleinen Bildschirmen besser an; Gerade wichtig zeigt nur den wichtigsten Hinweis. Deine Daten und die klassische Ansicht bleiben erhalten.',where:'Heute · Baby · Navigation'},
  ]},
  {v:'0.342',items:[
    {icon:'⌂',text:'<b>Deine neue Übersicht</b>: Heute mit Gerade wichtig, sechs persönlichen Schnellaktionen und kompaktem Tagesüberblick. Die Navigation und das Erfassen passen zu deinem Bereich. Baby, Ernährung und Haushalt verwenden weiterhin deine vorhandenen Daten und Einstellungen. Unter Mehr kannst du jederzeit zur klassischen Ansicht wechseln.',where:'Heute → Mehr'},
  ]},
  {v:'0.341',items:[
    {icon:'🔎',text:'<b>Besser lesbar</b>: Die neue Ansicht passt die Navigation und Fachseiten auch bei größerer Schrift an. Touchflächen und Kontraste sind verbessert. Bei einem Ladefehler bleibt die klassische Ansicht automatisch nutzbar.',where:'Neue Ansicht'},
  ]},
  {v:'0.340',items:[
    {icon:'🍽',text:'<b>Alle Bereiche verbunden</b>: Ernährung mit Planung, Kochbuch, Verlauf, Wasser, Aktivität und Fasten. Haushalt bündelt Einkauf, Vorrat und Wochenplan. Unter Mehr findest du auch versteckte Integrationen wie Alexa, Health, OneDrive und KI-Prompts über die Suche. Die App-Tour führt durch die neue Ansicht; alle bisherigen Editoren und Datenwege bleiben erhalten.',where:'Neue Ansicht → Ernährung / Haushalt / Mehr'},
  ]},
  {v:'0.339',items:[
    {icon:'💡',text:'<b>Zurückhaltende Hinweise</b>: Gerade wichtig priorisiert laufende Vorgänge, vorhandene Termine, vorsichtige Schlafprognosen und echte Tagesaufgaben. Jeder Hinweis lässt sich erklären und ausblenden. Pro Mahlzeit: automatisch lernen, immer oder nie erinnern; später erinnern und für heute ausblenden. Feste Erinnerungen bleiben separat erhalten. Systemmeldungen sind standardmäßig aus.',where:'Neue Ansicht → Hinweise anpassen'},
  ]},
  {v:'0.338',items:[
    {icon:'👶',text:'<b>Baby übersichtlich gegliedert</b>: Heute, Schlaf, Verlauf und Entwicklung. Alle elf Eintragstypen, persönliche Schnellknöpfe, WHO-Kurven, U-Heft, Fragen und Medizin bleiben erreichbar. Nachtannahmen findest du bei Schlaf. Der Arztbericht folgt jetzt dem gewählten Zeitraum von 7 oder 14 Tagen.',where:'Neue Ansicht → Baby'},
  ]},
  {v:'0.337',items:[
    {icon:'⌂',text:'<b>Neue Startseite</b>: Gerade wichtig, bis zu sechs frei wählbare Schnellaktionen und ein kompakter Tagesüberblick. Die nächste Brust steht dauerhaft im Baby-Kurzstatus. Laufende Stillvorgänge direkt stoppen oder die Seite wechseln. Deine bisherigen Baby-Schnellknöpfe bleiben erhalten.',where:'Neue Ansicht → Heute / Baby'},
  ]},
  {v:'0.336',items:[
    {icon:'☰',text:'<b>Neue Navigation ausprobieren</b>: Unter Mehr lässt sich die neue Ansicht einschalten. Drei frei belegbare Plätze und Erfassen passend zu Ernährung, Baby oder Haushalt. Die klassische Ansicht bleibt jederzeit erreichbar.',where:'Mehr → Neue Ansicht ausprobieren'},
  ]},
  {v:'0.335',items:[
    {icon:'🔎',text:'<b>Ansicht vergrößern</b>: Die App lässt sich auf dem Smartphone mit der Zoom-Geste vergrößern.',where:'Alle Ansichten'},
  ]},
  {v:'0.334',items:[
    {icon:'😴',text:'<b>Neuer Schlafplan-Reiter</b>: 24-Stunden-Übersicht mit erfassten Schläfchen, separat gekennzeichneten angenommenen Nachtabschnitten, nächstem Schlaffenster und vorsichtigen weiteren Tagesvorschlägen. Aus der Prognose einen editierbaren Schlaf-Eintrag öffnen oder per Knopf jetzt Schlaf starten. Eine Prognose wird niemals automatisch als echter Schlaf gespeichert. Frühere Tage zeigen nur tatsächlich Erfasstes und gegebenenfalls historische Annahmen.',where:'👶 Baby-Tagebuch → 😴 Schlafplan'},
  ]},
  {v:'0.333',items:[
    {icon:'🌙',text:'<b>Vergangene Nächte ergänzen</b>: NutriTrack nutzt jetzt die protokollierten Still- und Wickelzeiten der letzten 30 abgeschlossenen Nächte, um dazwischen nächtlichen Schlaf als Annahme zu berücksichtigen. Diese vorsichtigen Vergleichsdaten verbessern die Nachtprognose, werden jedoch nicht als echte Schlafmessungen gezählt oder gespeichert. Tagsüber wird nichts rückwirkend geschätzt. Das typische Nachtfenster (zunächst 20–07 Uhr) lässt sich im Tagebuch anpassen.',where:'👶 Baby-Tagebuch · Schlafprognose'},
  ]},
  {v:'0.332',items:[
    {icon:'🌙',text:'<b>Nickerchen und Nachtschlaf</b>: Im Schlafeintrag zwischen automatischer Erkennung, Tagschlaf und Nachtschlaf wählen. Die Prognose nutzt zusammenhängende Nachtabschnitte einschließlich kurzer Wachphasen statt einer starren 19-Uhr-Grenze. Beim Nachtschlaf wird das nächste nächtliche Aufwachen separat von einer vorsichtigen Morgen-Schätzung ausgewiesen, sobald genügend vollständige Nächte vorliegen. Alle Daten bleiben lokal und werden wie bisher synchronisiert.',where:'👶 Baby-Tagebuch → Schlafeintrag · Baby-Kachel'},
  ]},
  {v:'0.331',items:[
    {icon:'😴',text:'<b>Babyschlaf-Prognose</b>: Die Baby-Kachel und das Tagebuch zeigen ein voraussichtliches nächstes Schlaffenster, die mögliche Schlafdauer und das Aufwachfenster. Aus den bisherigen Schlaf- und Wachphasen berechnet, mit Babyalter, Tageszeit, älteren Vergleichstagen und Fütterungen als vorsichtigem Kontext. Bei wenigen Daten ausdrücklich als grob markiert. Alles lokal und offline, ohne neue Speicherung.',where:'👶 Baby-Kachel · Baby-Tagebuch'},
  ]},
  {v:'0.330',items:[
    {icon:'📊',text:'<b>Essen als Excel exportieren</b>: Zeitraum wählen (7/30/90 Tage, Alles oder Von–Bis) → eine .xlsx-Datei mit zwei Blättern: „Einträge“ (jede Position mit Uhrzeit, Menge, kcal, Eiweiß, Kohlenhydraten, Fett, Zucker, Ballaststoffen, Salz) und „Tage“ (Summen, Sport, Netto, Wasser, Gewicht). Auf dem Handy über das Teilen-Menü, z. B. per Mail oder in Dateien.',where:'Mehr → 💾 Backup & Daten'},
  ]},
  {v:'0.329',items:[
    {icon:'⚡',text:'<b>Schnellauswahl</b>: Unter Mehr → ⚡ Schnellauswahl anhaken, was du mit einem Tipp erreichen willst – Stillen (startet die Stoppuhr, nächster Tipp stoppt), Wickeln, Schlaf, Mahlzeit, Foto-Mahlzeit, Wasser, Sport, Einkaufszettel, Vorrat, Kochbuch, Wochenplan. Die Knöpfe stehen ganz oben auf „Heute".',where:'Mehr → ⚡ Schnellauswahl'},
    {icon:'📱',text:'<b>Kurzbefehle am App-Symbol (Android)</b>: Lange auf das NutriTrack-Symbol tippen → Stillen, Wickeln, Mahlzeit, Foto-Mahlzeit. Einen Eintrag auf den Startbildschirm ziehen, dann ist er ein eigenes Symbol.',where:'Android-Startbildschirm'}
  ]},
  {v:'0.328',items:[
    {icon:'🤱',text:'<b>Letzte Mahlzeit ab Still-Ende</b>: „Letzte Mahlzeit vor …“ zählt beim Stillen jetzt ab dem Ende. Vor 2 Stunden angelegt und 10 Minuten getrunken → „vor 1 h 50 Min.“',where:'👶 Baby-Kachel'},
  ]},
  {v:'0.326',items:[
    {icon:'🕑',text:'<b>Zeitumstellung</b>: In der Nacht, in der die Uhr von 3 auf 2 Uhr zurückspringt, stand ein gerade eingetragenes Stillen (oder Fläschchen, Windel …) zwischen 2 und 3 Uhr als „vor einer Stunde“ da. Jetzt zählt die Uhrzeit, die gerade war.',where:'👶 Baby-Tagebuch'},
  ]},
  {v:'0.325',items:[
    {icon:'💾',text:'<b>Tagessicherung auf dem iPhone</b>: iOS kann App-Daten ohne Vorwarnung löschen – samt Autospeicher. Ohne OneDrive fragt NutriTrack deshalb einmal am Tag nach einer Sicherung: „Jetzt sichern“ → „In Dateien sichern“ → Ordner „NutriTrack“ → „Ersetzen“. Es gibt vier Dateien (nutritrack-backup1 bis 4), jede wird alle vier Tage erneuert. Zurückholen über „Datei importieren“.',where:'iPhone/iPad · beim Öffnen der App'},
  ]},
  {v:'0.324',items:[
    {icon:'🛒',text:'<b>Einkaufen nur, was fehlt</b>: Rezepte und der Wochenplan legen nur noch auf den Einkaufszettel, was dein Vorrat nicht deckt – teilweise Vorhandenes mit der Restmenge. Gerechnet wird über „Gramm je Stück“; Artikel ohne diese Angabe kommen sicherheitshalber trotzdem auf den Zettel.',where:'📅 Wochenplan / 📖 Kochbuch → 🛒'},
    {icon:'🏷️',text:'<b>Barcode im Vorrat</b>: „🏷️ Einbuchen“ und „🏷️ Verbrauchen“ scannen Packungen ＋1 / −1, mehrere hintereinander. Ein neuer Barcode holt Name und Packungsgröße und wird einem Artikel zugeordnet.',where:'🥫 Vorrat'},
    {icon:'📜',text:'<b>Verbraucht, weggeworfen, Verlauf</b>: Im Artikel „🍽️ Verbraucht“ oder „🗑️ Weggeworfen“ tippen. Der Verlauf zeigt jede Buchung (auch auf dem verbundenen Handy) mit ↩️ zum Rückgängigmachen und was diesen Monat weggeworfen wurde.',where:'🥫 Vorrat → 📜 Verlauf'},
    {icon:'⏰',text:'<b>Haltbarkeit von selbst</b>: „Hält ca. … Tage“ je Artikel setzt beim Auffüllen das MHD. Auf Wunsch meldet NutriTrack einmal am Tag, was bald abläuft.',where:'🥫 Vorrat → Artikel · Einstellungen → Erinnerungen'},
  ]},
  {v:'0.323',items:[
    {icon:'📅',text:'<b>Haltbarkeit im Vorrat</b>: Je Artikel „Mindestens haltbar bis“ und „Zu verbrauchen bis“ eintragen. Was abgelaufen ist oder in den nächsten 3 Tagen abläuft, steht unter „⏰ Läuft ab“ und auf der Vorrats-Kachel. Ist das Datum auf einem Foto lesbar, übernimmt die KI es gleich mit.',where:'🥫 Vorrat → Artikel antippen'},
    {icon:'📷',text:'<b>Fotos direkt aus der App</b>: Beim Auswerten des Vorrats gibt es jetzt „📷 Kamera“ neben „🖼️ Galerie“.',where:'🥫 Vorrat → 📷 Fotos'},
    {icon:'🐛',text:'<b>Feedback-Knopf immer erreichbar</b>: Der 🐛 bleibt auch in offenen Dialogen sichtbar – dort klein oben links.',where:'überall'},
  ]},
  {v:'0.322',items:[
    {icon:'🥫',text:'<b>Vorrat</b>: Trag ein, was zu Hause da ist und wo es steht (Kühlschrank, Tiefkühler, Vorratsschrank – oder eigene Orte). Mit „Immer da: mindestens … Stück“ kommt ein knapper Artikel von selbst auf den Einkaufszettel; abgehakt auf dem Zettel füllt ihn wieder auf, „Fertig gekocht“ im Kochbuch zieht die Zutaten ab.',where:'🥫 Vorrat auf „Heute“'},
    {icon:'📷',text:'<b>Fotos auswerten</b>: Bis zu sechs Fotos von Kühlschrank und Schrank – die KI listet, was sie erkennt, du übernimmst nur, was stimmt. Die Fotos werden nicht gespeichert.',where:'🥫 Vorrat → 📷 Fotos'},
    {icon:'👨‍🍳',text:'<b>Was kann ich kochen?</b> Zuerst Rezepte aus deinem Kochbuch, zu denen die meisten Zutaten da sind, danach Ideen der KI.',where:'🥫 Vorrat → 👨‍🍳 Kochen'},
    {icon:'🔗',text:'<b>Vorrat teilen</b>: Wer mit jemandem den Einkaufszettel teilt, teilt jetzt auch den Vorrat – einzeln abschaltbar.',where:'Mehr → 🔗 Verbindungen'},
  ]},
  {v:'0.321',items:[
    {icon:'🥗',text:'<b>Ballaststoffe für Grundlebensmittel</b>: Obst, Gemüse, Brot, Nudeln, Reis, Hülsenfrüchte, Nüsse und Samen aus der eingebauten Liste bringen jetzt ihre Ballaststoffe mit (Quelle: USDA).',where:'Lebensmittel hinzufügen'},
    {icon:'🚦',text:'<b>Keto/Low Carb fairer</b>: Die Ernährungs-Ampel zieht bei Grundlebensmitteln die Ballaststoffe von den Kohlenhydraten ab – wie auf deutschen Etiketten. Avocado, Nüsse und Samen werden dadurch nicht mehr zu streng bewertet.',where:'Mehr → 🥗 Ernährung'},
    {icon:'🍶',text:'<b>Essig korrigiert</b>: „Essig“ hat jetzt die Werte von Tafelessig (18 kcal) statt Balsamico; Balsamico gibt es als eigenen Eintrag. „Kartoffelsalat“ heißt „Kartoffelsalat (mit Mayonnaise)“, weil die Werte von dieser Variante stammen.',where:'Lebensmittel hinzufügen'},
  ]},
  {v:'0.320',items:[
    {icon:'🏷️',text:'<b>Rezepte mit Mahlzeit</b>: Im Rezept wählst du unter „Passt zu“, ob es ein Frühstück, Mittag, Abend, Snack oder Getränk ist. „🎲 Füllen“ im Wochenplan setzt Rezepte nur noch in die passende Mahlzeit; Rezepte ohne Auswahl plant es nicht ein.',where:'📖 Rezept → ✏️ Bearbeiten'},
    {icon:'🎲',text:'<b>Füllen ohne Snacks und Getränke</b>: Snacks bleiben frei (ihr Anteil am Kalorienziel auch), und Getränke wie Aperol oder Bier werden nie als Mahlzeit eingeplant – auch nicht aus dem Tagebuch.',where:'📅 Wochenplan → 🎲 Füllen'},
  ]},
  {v:'0.319',items:[
    {icon:'🧭',text:'<b>App-Tour</b>: Die Hilfe (❓ oben) führt dich auf Wunsch Schritt für Schritt durch die App und hebt jede Stelle hervor. Jederzeit mit ✕ oder „Beenden“ verlassen – oder direkt an einem einzelnen Punkt einsteigen.',where:'❓ Hilfe → 🧭 App-Tour'},
    {icon:'❓',text:'<b>Hilfe aktualisiert</b>: neue Abschnitte zu Verlauf &amp; Trends, Funktionen, Wasser/Fasten/Erinnerungen, Verbindungen &amp; Alexa und Feedback; Baby-Tagebuch und Einkaufszettel auf aktuellem Stand.',where:'❓ Hilfe'},
  ]},
  {v:'0.318',items:[
    {icon:'📖',text:'<b>101 Gerichte im Kochbuch</b>: Schnitzel, Lasagne, Käsespätzle, Dal, Pad Thai, Chili, Tiramisu und viele mehr sind schon drin – mit Zutaten, Zubereitung, Zeit und Nährwerten. Jedes lässt sich bearbeiten oder löschen. Quelle: das freie Projekt MorphCook (dort von einer KI geschrieben).',where:'📖 Kochbuch'},
    {icon:'🌱',text:'<b>Rezepte passen sich dir an</b>: Bist du vegetarisch, vegan, glutenfrei, laktosefrei, Keto/Low Carb, hast eine Fischallergie, bist schwanger oder stillst, zeigt jedes Rezept gleich die passende Fassung – Hack wird zu roten Linsen, Hähnchen zu Tofu, Wein zu Brühe, rohes Ei zu pasteurisiertem. Was die Tabelle nicht kennt, prüft einmal die KI. Wochenplan, Einkauf und Tagebuch übernehmen die angepasste Fassung; „📖 Original anzeigen“ schaltet zurück.',where:'Rezept öffnen'},
    {icon:'🐟',text:'<b>Fischallergie</b> lässt sich jetzt als Ernährungspräferenz wählen.',where:'Mehr → 🥗 Ernährung'},
    {icon:'🌿',text:'<b>64 neue Lebensmittel</b> in der Datenbank, vor allem frische Kräuter, Gewürze und Zutaten wie rote Linsen, Quinoa, Tamari oder glutenfreie Pasta (Werte der USDA).',where:'＋ → Suche'},
  ]},
  {v:'0.317',items:[
    {icon:'📖',text:'<b>Kochbuch</b>: Aus der Rezeptbibliothek wird ein richtiges Kochbuch – mit eigener Kachel auf „Heute“, Suche über Name, Zutat und Kategorie, ⭐ Favoriten, Kategorien und Sortierung. Ein Rezept antippen zeigt Zutaten (auf beliebig viele Portionen umrechenbar), Zubereitung in Schritten, Nährwerte, Notizen und Quelle – und von dort geht es direkt in den Wochenplan, auf den Einkaufszettel oder ins Tagebuch.',where:'Kachel 📖 Kochbuch · Mehr → 📖 Kochbuch'},
    {icon:'👨‍🍳',text:'<b>Kochmodus</b>: Schritt für Schritt in großer Schrift, der Bildschirm bleibt an. Zeitangaben im Schritt („10 Minuten köcheln“) lassen sich als Timer starten – mit Ton und Vibration. „Fertig gekocht“ zählt mit; 🎲 Füllen im Wochenplan schlägt kürzlich Gekochtes seltener vor.',where:'Rezept → 👨‍🍳 Kochen'},
    {icon:'🔗',text:'<b>Import ins Kochbuch</b>: Rezepte von Chefkoch, Lecker &amp; Co. kommen mit Portionen, Zeit, Zubereitung, Quelle und den Mengen der Seite („2 EL Olivenöl“) – zur Prüfung im Editor. Auch Fotos von Kochbuchseiten landen dort.',where:'＋ Neues Rezept · ＋ → 🔗 Link → 📖 Ins Kochbuch'},
    {icon:'🔒',text:'<b>Rezepte bleiben, wie sie sind</b>: Ein Rezept ändert sich nur, wenn du es bearbeitest und speicherst. Vorher wirkte eine geänderte Menge im Editor sofort – auch ohne Speichern.',where:'Rezept → ✏️ Bearbeiten'},
  ]},
  {v:'0.316',items:[
    {icon:'🤖',text:'<b>Neuere KI-Modelle</b>: Die eingebaute KI (auch als Rückfall für eigene Anbieter) nutzt jetzt Claude Haiku 5.5 und Claude Sonnet 5.5.',where:'KI'},
  ]},
  {v:'0.315',items:[
    {icon:'🩺',text:'<b>Fragen an Ärztin/Arzt</b>: Im Reiter <b>❓ Fragen</b> (vorher „Hebamme“) wählst du beim Notieren, ob die Frage an die Hebamme oder an Ärztin/Arzt geht. Filter nach Empfänger, Empfänger nachträglich änderbar; der Bericht kennzeichnet offene Fragen mit (Hebamme)/(Arzt). Bisherige Fragen bleiben bei der Hebamme.',where:'Baby-Tagebuch → ❓ Fragen'},
    {icon:'🗣️',text:'<b>Alexa</b>: Fragen an den Arzt diktieren („Frag den Kinderarzt, …“, oder nur „Arzt“). Mehr Windel-Sätze („Volle Windel“, „Windel nass“, „Ich hab die Windel gewechselt“). Einkaufszettel zuverlässiger: „Milch, Eier und Butter auf die Einkaufsliste“ ergibt drei Einträge, „Notiere Milch auf dem Einkaufszettel“ landet nicht mehr im Essen, nur „Einkaufsliste“ → Alexa fragt nach. Dafür einmal Sprachmodell und Code im Alexa-Skill neu einspielen.',where:'Alexa'},
  ]},
  {v:'0.314',items:[
    {icon:'🔎',text:'<b>Ketten schon beim Tippen</b>: Ein halb geschriebener Kettenname wie „Subw“, „Starb“ oder „Burger K“ zeigt sofort das Sortiment der Kette.',where:'Picker · Suche & Chat'},
  ]},
  {v:'0.312',items:[
    {icon:'🍽',text:'<b>Sechs weitere Ketten</b>: KFC, Starbucks, BackWerk, Coffee Fellows, Hans im Glück und Peter Pane – mit den offiziellen Nährwerten. Subway und dean&david auf den Stand von September 2026.',where:'Picker · Chat & Suche'},
    {icon:'🍔',text:'<b>Buchen in Portionen</b>: Wo eine Kette kein Gewicht angibt (z. B. Hans im Glück, Starbucks-Getränke), wird das Produkt als „1 Portion“ eingetragen statt in Gramm.',where:'Picker · Chat & Suche'},
  ]},
  {v:'0.310',items:[
    {icon:'✍️',text:'<b>Ketten-Suche verzeiht Schreibfehler</b>: „bigmac“, „whooper“, „mcdonals pommes“ oder „chiken teriyaki sub“ finden das richtige Produkt, auch zusammen- oder falsch geschriebene Kettennamen.',where:'Picker · Chat & Suche'},
  ]},
  {v:'0.309',items:[
    {icon:'🍽',text:'<b>Restaurant-Ketten</b>: Im Chat und in der Suche „McDonald’s“, „Burger King“, „dean&david“ oder „Subway“ eingeben → das Sortiment zur Auswahl, mit ＋ übernehmen (eine Portion, „2 chicken teriyaki sub“ = 2, „9 chicken mcnuggets“ = die 9er-Packung). Auch ein Gericht allein findet sich, z. B. „big mac“, „whopper“ oder „red thai curry dean david“. Werte aus den offiziellen Nährwertangaben der Ketten, auch offline.',where:'Picker · Chat & Suche'},
  ]},
  {v:'0.308',items:[
    {icon:'📤',text:'<b>Teilen mit Menge und Portionen</b>: Ein geteilter Eintrag kommt mit derselben Menge bzw. denselben Portionen an, Rezepte bleiben Rezepte (vorher stand beim Empfänger 100 g = ganzes Gericht). Zucker, Ballaststoffe und Salz werden mitgeschickt.',where:'Eintrag antippen → 📤'},
    {icon:'📥',text:'<b>Empfangenes direkt übernehmen</b>: Ein geteiltes Lebensmittel oder Rezept lässt sich jetzt in eine Mahlzeit, in den Wochenplan oder in die Bibliothek übernehmen – Menge und Tag wählbar. Danach fragt die App, ob es zusätzlich in der Bibliothek landen soll.',where:'📬 Postfach / 📥 Import'}
  ]},
  {v:'0.306',items:[
    {icon:'📷',text:'<b>Foto-Analyse verliert keine Zutaten mehr</b>: Antwortete die KI mit einer reinen Zutatenliste statt mit Gericht und Zutaten, kam bei mehr als einer Zutat eine leere Liste an. Jetzt erscheinen alle erkannten Zutaten.',where:'＋ → 📷 Foto'}
  ]},
  {v:'0.302',items:[
    {icon:'🥗',text:'<b>Ernährungs-Ampel ohne KI</b>: Für Vegetarisch, Vegan, Low Carb, Keto und High Protein bewertet NutriTrack deine Einträge jetzt selbst – sofort und auch offline. Keto: grün bis 5 g, gelb bis 10 g Kohlenhydrate je 100 g; Low Carb: grün bis 10 g, gelb bis 20 g (Getränke jeweils die Hälfte, Kleinmengen wie Gewürze grün). High Protein zeigt Grün bei „proteinreich“. Vegetarisch und Vegan erkennen Fleisch, Fisch, Gelatine, Milch, Ei und Honig am Namen. Unklare Namen, Glutenfrei, Laktosefrei und eigene Präferenzen bewertet weiter die KI.',where:'Mehr → Ernährung'},
    {icon:'🤱',text:'<b>Stillzeit-Ampel genauer</b>: Leberkäse und Speisen mit Alkohol (z. B. Tiramisu, Rumkugeln, Weincreme, Mon Chéri) zeigen jetzt Gelb statt Grün. Kirschwasser, Grog und Punsch sind rot, „Bier ohne Alkohol“ ist grün.',where:'Stillzeit-Ampel am Eintrag'}
  ]},
  {v:'0.298',items:[
    {icon:'🏃',text:'<b>Sport-Vorschläge lesbar</b>: Beim Tippen im Feld „Aktivität“ erscheint unter dem Feld eine Liste passender Sportarten mit Namen. Bisher zeigte Android dort nur leere Kästchen über der Tastatur. ▼ im Feld öffnet die ganze Liste.',where:'🏃 Sport eintragen'},
    {icon:'⏱️',text:'<b>Dauer im Namen</b>: Wer „Bouldern 20 min“ ins Feld Aktivität schreibt, bekommt „Bouldern“ mit 20 Minuten Dauer. Eigene Schnellauswahl-Einträge mit Dauer im Namen werden einmalig bereinigt.',where:'🏃 Sport eintragen'}
  ]},
  {v:'0.297',items:[
    {icon:'🔧',text:'<b>„Was ist neu“ ohne „undefined“</b>: Einträge ohne Ortsangabe zeigen keine leere 📍-Zeile mit „undefined“ mehr.'}
  ]},
  {v:'0.294',items:[
    {icon:'🪟',text:'<b>Nur noch ein Fenster gleichzeitig</b>: Ist NutriTrack schon in einem anderen Tab oder Fenster offen, zeigt ein weiteres Fenster einen Hinweis statt der App. Mit „Hier weiterarbeiten“ geht es dort weiter, und das andere Fenster pausiert. Bisher konnte das zuletzt speichernde Fenster Einträge des anderen überschreiben. Wird das andere Fenster geschlossen, startet die App im wartenden Fenster von selbst.',where:'zweiter Tab / zweites Fenster'}
  ]},
  {v:'0.293',items:[
    {icon:'🍚',text:'<b>Eindeutige Treffer in der Lebensmittel-Datenbank</b>: „Reis“, „Nudeln“ und „Kartoffeln“ zählen jetzt gekocht statt roh, „Kaffee“ als schwarzer Kaffee statt Latte Macchiato, „Schokolade“ als Vollmilchschokolade statt Keksen. Das gilt für Alexa, Rezept-Links, den Wochenplan und die KI-Erkennung in Chat und Foto. Wörter mit mehreren gleich passenden Einträgen wie „Salat“, „Bohnen“ oder „Hähnchen“ werden nicht mehr geraten, sondern online bzw. per KI nachgeschlagen. Der doppelte Eintrag „Milch 1,5%“ ist entfernt.',where:'＋ → Suche · 💬 Chat · Alexa'}
  ]},
  {v:'0.292',items:[
    {icon:'📷',text:'<b>Kurze US-Barcodes (UPC-E) per Foto</b>: Achtstellige UPC-E-Codes, wie sie auf kleinen Packungen aus den USA stehen, werden bei der Erkennung über den Server nicht mehr als ungültig verworfen.',where:'＋ → 📷 Barcode'}
  ]},
  {v:'0.291',items:[
    {icon:'🔗',text:'<b>Quelle beim Rezept-Link wieder sichtbar</b>: Nach dem Laden eines Rezept-Links steht über den erkannten Zutaten wieder, woher die Mengen stammen (Rezeptdaten der Seite oder KI) und für wie viele Portionen die Seite sie nennt.',where:'＋ → 🔗 Link'}
  ]},
  {v:'0.290',items:[
    {icon:'🏃',text:'<b>Sport-Werte auf dem Stand von 2024</b>: Die MET-Werte der rund 120 Sportarten stammen jetzt aus dem aktuellen 2024 Adult Compendium of Physical Activities statt aus der Fassung von 2011. Etwa die Hälfte der Aktivitäten rechnet dadurch leicht anders, deutlich etwa Trampolin, Stand-up-Paddling, Rudergerät und Bergsteigen. Die Quelle steht jetzt unten im Dialog „Sport eintragen“.'}
  ]},
  {v:'0.289',items:[
    {icon:'🔧',text:'<b>Nachbesserungen</b>: Lange Hinweise (fehlende Meldungs-Berechtigung, Prüfziffer, Produkt ohne Nährwerte) brechen jetzt um und sind auf dem Handy ganz lesbar. Die Stillzeit-Ampel bewertet auch Rezepte aus der Chat-Karte und aus „Zuletzt“ sowie Zutaten, die man an einen Eintrag anhängt. Im Wochenbericht geht die Durchschnittszeile auch an Tagen mit viel Sport auf. „Brot,2 Eier“ wird wieder als zwei Posten erkannt.'}
  ]},
  {v:'0.288',items:[
    {icon:'🏃',text:'<b>Rund 120 Sportarten ohne KI</b>: Aktivitäten werden auch in Formen wie „Joggen“, „Rad fahren“ oder „geschwommen“ erkannt, und das Namensfeld schlägt sie beim Tippen vor. Die Werte stammen aus dem Compendium of Physical Activities. Die kcal rechnen sich beim Ändern von Aktivität, Dauer oder Intensität neu. Alexa-Einträge rechnen genauso wie die App. Die Werte der bisherigen Schnellauswahl ändern sich dadurch teils, etwa bei Laufen, Radfahren und Wandern.'}
  ]},
  {v:'0.287',items:[
    {icon:'🤱',text:'<b>Stillzeit-Ampel nach festen Regeln</b>: Die Ampel bewertet sofort und auch offline (Alkohol, Koffein, quecksilberreicher Fisch, Leber, Kräutertees). Stillzeit-Hinweise stehen jetzt auch im Mahlzeit-Detail. Bei Rezepten aus der Bibliothek bewertet die Ampel die einzelnen Zutaten statt nur den Rezeptnamen. Kommen mehrere Ampel-Hinweise gleichzeitig, zeigt das Banner alle.'}
  ]},
  {v:'0.286',items:[
    {icon:'📊',text:'<b>Wochenbericht ohne KI</b>: Der Bericht erscheint sofort und auch offline. Er wertet die letzten 7 abgeschlossenen Tage inklusive Sport aus: Tage im Plan, bester und schwächster Tag, Makros gegen deine Ziele, Gewichtsänderung und eine Empfehlung. Ausformulieren durch die KI gibt es auf Wunsch über „✨ Ausformulieren“. Außerdem erscheint die Karte mit offline aufgenommenen Fotos wieder.',where:'Trends → Wochenbericht'}
  ]},
  {v:'0.285',items:[
    {icon:'⌨️',text:'<b>Tastatur verdeckt die Eingabe nicht mehr</b>: Im Chat bleibt das Eingabefeld beim Tippen über der Tastatur, neue Antworten und erkannte Zutaten erscheinen direkt darüber. Dialoge und Hinweise weichen der Tastatur zuverlässiger aus.',where:'＋ → 💬 Chat'}
  ]},
  {v:'0.284',items:[
    {icon:'💬',text:'<b>Chat ohne KI für einfache Eingaben</b>: „150 g Rosenkohl“, „0,5 l Bier“ oder „Banane und Apfel“ erkennt der Chat selbst und zeigt sie mit der richtigen Menge als Zutatenliste – auch offline. Bei mehrdeutigen Treffern (z. B. Reis roh oder gekocht) stehen alle zur Wahl, und die genannte Menge wird übernommen („2 Bier“ sind nicht mehr 100 g). Über „🤖 Stattdessen KI fragen“ geht es weiter zur KI. Alexa rechnet „zwei Scheiben Brot“ jetzt mit Scheibengewicht.',where:'＋ → 💬 Chat'}
  ]},
  {v:'0.283',items:[
    {icon:'📷',text:'<b>Barcode ohne KI</b>: Der Foto-Tab erkennt Barcodes direkt auf dem Gerät, ohne das Foto an eine KI zu schicken. Der Barcode-Scanner übernimmt einen Server-Treffer sofort statt erst beim zweiten Bild, und QR-Codes auf der Verpackung werden nicht mehr als Barcode gelesen. Bei manueller Code-Eingabe warnt die App vor einer falschen Prüfziffer; ein zweites „Suchen“ sucht trotzdem. Behoben: „KI-Analyse starten“ blieb nach einer Barcode-Rückfrage unsichtbar, im Foto-Tab erschien bei Produkten ohne Nährwerte „Produkt-Abruf fehlgeschlagen“, zwei Scanner-Texte waren verstümmelt.',where:'＋ → 📷 Foto / Barcode'}
  ]},
  {v:'0.282',items:[
    {icon:'👶',text:'<b>Baby-Tagebuch</b>: Der Temperatur-Schnellknopf öffnet den Eintrags-Dialog, statt 0,0 °C einzutragen. Per Alexa eingetragene Temperaturen erscheinen mit ihrem Wert und der Fieberwarnung. Einträge ohne Messwert stehen als „Temperatur (ohne Wert)“ in der Zeitleiste und nicht mehr in Kachel und Arzt-Bericht. Außerdem stimmen jetzt das Alter nach der Zeitumstellung, die U-Stufe am Monatsende, der Stopp-Knopf alter Stoppuhren und bei den Medikamenten der Tag der nächsten und der letzten Gabe.',where:'👶 Baby-Tagebuch'}
  ]},
  {v:'0.281',items:[
    {icon:'🔗',text:'<b>Link-Import und Zutaten</b>: Brüche wie „1/2 TL“, „3/4 l“ oder „1 1/2–2 EL“ werden richtig in Gramm umgerechnet. Mit „＋ Zutat hinzufügen“ wird ein Rezept eine Zutat in Gramm mit seinen echten Nährwerten statt einer Zutat mit 1 g und 0 kcal. Chat, „Zuletzt“ und „Eigenes“ hängen die Zutat an den offenen Eintrag an, statt einen zweiten Eintrag zu buchen. Eine veraltete Online-Suche überschreibt keine neueren Treffer mehr. Beim Import geteilter Rezepte, Mahlzeiten und Tage zeigen Vorschau und Import dieselben kcal; Zutaten ohne Grammangabe kommen mit 0 g und ⚠️ an.',where:'＋ → 🔗 Link · Eintrag → ＋ Zutat hinzufügen'}
  ]},
  {v:'0.280',items:[
    {icon:'🔧',text:'<b>Kleinere Korrekturen</b>: Pausierte wiederkehrende Mahlzeiten werden für die Pausentage nicht mehr nachträglich eingetragen. Der Glückwunsch zum Zielgewicht kommt auch bei Zunahmezielen erst, wenn das Ziel erreicht ist, und nach einem neuen Ziel wieder. Im Wochenplan lassen sich Tage leeren, auf denen nur Notizen stehen, und Rezepte mit 0 kcal lassen sich ins Tagebuch übernehmen. Die Wochentage in der Statistik stimmen jetzt auch außerhalb Europas, und die Hilfe nennt den richtigen Alexa-Pfad.'}
  ]},
  {v:'0.279',items:[
    {icon:'⏰',text:'<b>Fastenende und Erinnerungen</b>: Die Meldung zum Fastenende geht nach einem Neuladen der App oder im Geräteschlaf nicht mehr verloren, solange NutriTrack geöffnet ist. Erinnerungen tragen einen neutralen Titel („⏰ NutriTrack – Name“). Kann der Browser keine Meldungen zeigen oder sind sie blockiert, sagt das ein Hinweis beim Speichern bzw. beim Fastenstart. Eine in einem anderen Fenster gelöschte Erinnerung meldet sich nicht mehr.',where:'Mehr → Erinnerungen'}
  ]},
  {v:'0.277',items:[
    {icon:'⏰',text:'<b>Erinnerungen repariert</b>: Jede Erinnerung meldet sich jetzt höchstens einmal am Tag. Vorher kamen bei mehreren Erinnerungen von Tag zu Tag mehr Meldungen, und gelöschte meldeten sich weiter. Auf Android erscheinen Erinnerungen und das Fastenende jetzt überhaupt, und ein Tippen auf die Meldung öffnet die App. Nach einem Backup-Import, „Aus OneDrive laden“ oder dem Laden eines Autospeichers gelten die geladenen Erinnerungen sofort, nicht erst nach einem Neustart. Eine Erinnerung, die mehr als 15 Minuten zu spät käme (App im Hintergrund, Handy im Standby), wird übersprungen – beim Öffnen kommen also keine alten Meldungen auf einmal.',where:'Mehr → Erinnerungen'}
  ]},
  {v:'0.276',items:[
    {icon:'\u2195',text:'<b>Einträge auf einen anderen Tag verschieben oder kopieren</b>: Im Bearbeiten-Dialog Tag und Mahlzeit wählen, dann „Verschieben“ oder „Kopieren“.',where:'Eintrag antippen (Rezept: → ✏️ Eintrag bearbeiten) → „↕ Verschieben / Kopieren“'}
  ]},
  {v:'0.275',items:[
    {icon:'\ud83d\udc76',text:'Baby-Einträge per Alexa brauchen das Wort „Baby“ nicht mehr davor: „Wickeln Stuhl und Pipi“, „Stillen rechts“, „Flasche 120 Milliliter“, „Schläft“, „Fieber 38,5 Grad“ werden direkt der richtigen Art zugeordnet. Mit „Baby“ davor geht weiter alles wie bisher.',where:'Mehr \u2192 \ud83d\udd17 Verbindungen \u2192 \ud83d\udde3\ufe0f Alexa'},
    {icon:'\ud83d\udd27',text:'„Wickeln“ landete bisher als Notiz im Tagebuch statt als Windel — der Skill kannte nur „Windel“ und „gewickelt“. Neu ist auch „Beides“: Wer Stuhl und Pipi zusammen sagt, bekommt einen Eintrag mit beidem statt nur Stuhl.',where:'\ud83d\udc76 Baby-Tagebuch'},
    {icon:'\u26a0\ufe0f',text:'Dafür müssen Sprachmodell und Skill-Code einmal neu in die Alexa-Konsole eingespielt werden (Build → JSON Editor → Build Model, danach Code → Deploy). Ohne das bleibt es beim alten Verhalten.',where:'Mehr \u2192 \ud83d\udd17 Verbindungen \u2192 \ud83d\udde3\ufe0f Alexa'}
  ]},
  {v:'0.274',items:[
    {icon:'\ud83d\uded2',text:'<b>Einkaufszettel rechnet Mengen richtig zusammen</b>: Zwei Rezepte mit je 200 g Zwiebeln ergeben 400 g statt 200 g. „1,5 kg“ und „15 kg“ werden nicht mehr verwechselt. Ein schon abgehakter Artikel bekommt beim Rezept-Import nur die neue Menge, die gekaufte wird nicht mehr dazugezählt.',where:'Mehr → 🛒 Einkaufszettel'}
  ]},
  {v:'0.273',items:[
    {icon:'\ud83d\udd11',text:'<b>Ein vertipptes KI-Passwort überschreibt nicht mehr das richtige</b>: Die App prüft ein neues Passwort erst beim Server und speichert es nur, wenn es stimmt. Ohne Internet wird es vorgemerkt und beim nächsten Start mit Internet geprüft. Ist schon ein Passwort gespeichert, bleibt das alte.',where:'Mehr → 🤖 KI'}
  ]},
  {v:'0.270',items:[
    {icon:'\ud83d\udee1\ufe0f',text:'<b>Mehrere Fehler behoben, bei denen Daten verloren gehen konnten</b>: „Aus OneDrive laden“ holt jetzt immer den aktuellen Stand statt einer zwischengespeicherten Kopie. In der Bibliothek öffnet ✎ nach einer Suche das richtige Lebensmittel. Ein abgebrochenes „Zutat hinzufügen“ wirkt nicht mehr nach. Zutaten-Änderungen an einem Eintrag verändern nicht mehr das Rezept in der Bibliothek.'},
    {icon:'\ud83d\udce6',text:'<b>Tage älter als 90 Tage</b> lassen sich wieder befüllen: Die archivierte Tagessumme steht dann als Eintrag „📦 Archivierte Tageswerte“ im Snack, neue Einträge kommen dazu. Der Verlauf zeigt bei archivierten Tagen die gespeicherte Summe statt 0 kcal.',where:'Heute → ‹ zurückblättern'},
    {icon:'\ud83d\udcf7',text:'<b>Offline-Fotos</b>: „Jetzt analysieren“ öffnet das Foto sichtbar in der Suche. Das Foto bleibt gespeichert, bis die KI geantwortet hat. Fotos aus Vorlagen verschwinden nicht mehr, wenn man eine Kopie löscht.',where:'Trends → 📷 Offline-Fotos'}
  ]},
  {v:'0.269',items:[
    {icon:'\ud83d\udd17',text:'<b>Partner-Kopplung und Alexa-Token</b> stehen jetzt unter <b>Verbindungen</b> – bei „Weitere Verbindungen“, mit Status (gekoppelt / Token eingerichtet). Vorher waren sie in den Funktions-Blättern „Vom Partner“ und „Mahlzeiten“ versteckt.',where:'Mehr → 🔗 Verbindungen'}
  ]},
  {v:'0.268',items:[
    {icon:'\ud83d\udcbe',text:'<b>Lokaler Autospeicher auf dem iPhone repariert</b>: Die Stände liegen jetzt im großen Gerätespeicher statt im knappen Browser-Speicher, der auf iOS schnell voll war – dann wurde still nichts gesichert. Schlägt eine Sicherung fehl, erscheint ein Hinweis. Außerdem sichert die App auch beim Zurückkehren (höchstens 1× täglich), weil iOS die App selten ganz neu startet.',where:'Mehr → Einstellungen → Backup → Autospeicher'},
    {icon:'\ud83d\udd8c\ufe0f',text:'Die Autospeicher-Liste wird wieder richtig angezeigt: als Fenster mit Rahmen, Datum lesbar, „Laden“-Knopf daneben statt darüber.',where:'Mehr → Einstellungen → Backup → Autospeicher'}
  ]},
  {v:'0.267',items:[
    {icon:'\u2601\ufe0f',text:'<b>Autospeicher an einem Ort</b>: Mit OneDrive verbunden landet der Autospeicher nur noch in OneDrive (1× täglich, 5 Slots) statt zusätzlich auf dem Gerät. Ohne OneDrive wird wie bisher bei jedem Start lokal gesichert. Klappt der Upload nicht (offline, Anmeldung abgelaufen), sichert die App ersatzweise lokal.',where:'Mehr → Einstellungen → Backup → Autospeicher'}
  ]},
  {v:'0.265',items:[
    {icon:'\ud83d\udde3\ufe0f',text:'<b>Fragen an die Hebamme per Alexa</b>: „Hebamme: ab wann darf ich baden“, „Frag die Hebamme, ob …“ oder „Ich hab eine Frage an die Hebamme …“. Oder nur „Hebamme“ sagen – Alexa fragt nach, dann die Frage sprechen. Bis 500 Zeichen; die Frage steht danach im Reiter Hebamme, auf beiden verbundenen Telefonen. Dafür einmal Sprachmodell und Code im Alexa-Skill neu einspielen.',where:'Baby-Tagebuch → 🤱 Hebamme'}
  ]},
  {v:'0.264',items:[
    {icon:'🤱',text:'Neuer Reiter <b>Hebamme</b>: Fragen an die Hebamme notieren, nach dem Besuch <b>abhaken</b> und ihre <b>Antwort</b> dazuschreiben. Die Suche findet Wörter in Fragen und Antworten, auch in längst abgehakten. Offene Fragen erscheinen als Hinweis auf der Kachel; verbundene Personen sehen dieselbe Liste.',where:'Baby-Tagebuch → 🤱 Hebamme'},
    {icon:'🩺',text:'Der <b>Bericht für Arzt/Hebamme</b> listet am Ende die noch <b>offenen Fragen</b> auf.',where:'Baby-Tagebuch → 📊 Verlauf → Bericht'}
  ]},
  {v:'0.263',items:[
    {icon:'🍼',text:'Die Baby-Kachel zeigt jetzt die <b>letzte Mahlzeit</b> mit Abstand („vor 2 h 40 Min.“), statt nur des letzten Eintrags.',where:'Heute → Baby'},
    {icon:'⏱',text:'<b>Stillen mit Stoppuhr</b>: „⏱ Stillen“ im Tagebuch startet, „⇄ Seite“ wechselt die Brust, „■ Stopp“ trägt die Minuten ein. Auch als Schnell-Knopf einstellbar.',where:'Baby-Tagebuch'},
    {icon:'💊',text:'<b>Medizin &amp; Gaben</b>: eigene Liste, z.B. Vitamin D (täglich) oder ein Fiebermittel mit Mindestabstand. Die Kachel meldet, was heute noch offen ist und ab wann die nächste Gabe frühestens möglich ist. Dosis und Abstand trägst du selbst ein, die App schlägt nichts vor.',where:'Baby-Tagebuch → 💊 Medizin'},
    {icon:'📈',text:'Neuer Reiter <b>Wachstum</b>: Gewicht, Länge und Kopfumfang mit Datum eintragen (auch nachträglich aus dem Gelben Heft) und auf den <b>WHO-Perzentilkurven</b> sehen. Dafür unter „Angaben zum Baby“ das Geschlecht wählen.',where:'Baby-Tagebuch → 📈 Wachstum'},
    {icon:'📊',text:'Neuer Reiter <b>Verlauf</b>: Mahlzeiten, Windeln und Schlaf der letzten 7 oder 14 Tage, dazu eine Übersicht der eingeführten Beikost mit Reaktionen und ein <b>Bericht für Arzt oder Hebamme</b> zum Teilen.',where:'Baby-Tagebuch → 📊 Verlauf'},
    {icon:'🥣',text:'Neue Eintragsarten <b>Beikost</b> (mit „zum ersten Mal“ und Reaktion) und <b>Abpumpen</b>.',where:'Baby-Tagebuch → ＋ Eintrag'},
    {icon:'🩺',text:'Der Reiter heißt jetzt <b>U-Heft</b>: Zeitraum jeder U-Untersuchung mit Datum zum Abhaken, eigene Termine und Impftermine. Anstehendes erscheint ab einer Woche vorher auf der Kachel.',where:'Baby-Tagebuch → ⭐ U-Heft'}
  ]},
  {v:'0.262',items:[
    {icon:'\ud83d\udd27',text:'Nach einem Update liess sich der Reiter „Meilensteine“ im Baby-Tagebuch nicht antippen, bis die App einmal ganz geschlossen wurde. Ursache: Die neue Oberfläche lief zunächst noch mit Programmteilen der Vorversion. Ab jetzt kommen nach einem Update sofort alle Teile in der neuen Fassung.'}
  ]},
  {v:'0.261',items:[
    {icon:'\u2b50',text:'Das Baby-Tagebuch hat einen zweiten Reiter: <b>Meilensteine</b>. Er zeigt die Entwicklungsschritte aus dem <b>Gelben U-Heft</b> — von der U3 bis zur U9, sortiert nach Motorik, Sprache, Wahrnehmung und Sozialverhalten. Die passende U ergibt sich aus dem Geburtsdatum. Antippen hakt ab und merkt sich das Datum; ist das Tagebuch mit jemandem verbunden, sieht die andere Person die Haken auch.',where:'Heute → Baby-Kachel → ⭐ Meilensteine, oder Mehr → 🧩 Funktionen → Baby-Tagebuch'}
  ]},
  {v:'0.260',items:[
    {icon:'\ud83d\udcda',text:'Die <b>Rezeptbibliothek</b> steht wieder direkt unter „Mehr“ — zusammen mit dem Wochenplan unter „Meine Inhalte“. Bisher führte der Weg über Mehr → 🧩 Funktionen → 🍽 Mahlzeiten → Bibliothek, also drei Tipps tief.',where:'Mehr'},
    {icon:'\ud83d\udcec',text:'Eine zugeschickte Mahlzeit erscheint jetzt <b>an der Mahlzeit, für die sie gedacht ist</b> — als 📬 an der Kachel auf „Heute“ und als Zeile in der geöffneten Mahlzeit. Ein Tipp darauf öffnet die Übernahme direkt, mit der richtigen Mahlzeit schon ausgewählt. Bisher gab es dafür nur die kleine Flagge oben rechts.',where:'Heute · 🍽 Mahlzeit'},
    {icon:'\ud83d\udcdd',text:'Im Wochenplan lässt sich jetzt auch <b>einfach Text eintragen</b> — „Pizza bestellen“, „Reste“, „bei Oma essen“. Tipp ins Suchfeld, was du vorhast, und wähle „als Notiz einplanen“. Ein Rezept lässt sich jederzeit nachträglich hinterlegen; bis dahin zählt die Notiz mit 0 kcal, steht nicht auf dem Einkaufszettel und wandert nicht ins Tagebuch. Der Plan sagt oben, wie viele Einträge noch ohne Rezept sind.',where:'📅 Wochenplan'},
    {icon:'\ud83d\udccb',text:'Ein aus dem Wochenplan angelegtes Rezept landet jetzt <b>nur noch in der Bibliothek</b>. Bisher wurde es gleichzeitig als Mahlzeit ins Tagebuch von heute gebucht — obwohl es niemand gegessen hatte. Wurde es aus dem ＋ eines Tages heraus angelegt, steht es danach direkt in diesem Slot.',where:'📅 Wochenplan → ＋ Neues Rezept'},
    {icon:'\ud83d\udd0e',text:'Beim Anlegen, Umbenennen und Importieren eines Rezepts prüft die App, ob <b>schon etwas Ähnliches</b> in der Bibliothek steht — gleicher oder ähnlicher Name, oder fast dieselben Zutaten — und fragt nach, bevor ein zweites daraus wird.',where:'📚 Rezeptbibliothek'},
    {icon:'\ud83c\udfb2',text:'„Füllen“ plant jetzt den <b>ganzen Tag auf dein Kalorienziel</b>: Frühstück, Mittag, Abend und Snack teilen sich das Ziel, und die Portionen werden nachgezogen, bis der Tag passt. Jeder Tag zeigt seine Summe gegen das Ziel. Vorher wurden nur Mittag und Abend mit Portion 1 gefüllt — Tage zwischen 900 und 3000 kcal waren die Regel.',where:'📅 Wochenplan → 🎲 Füllen'},
    {icon:'\ud83c\udf54',text:'Die Vorschläge kommen jetzt aus zwei Quellen: <b>zuerst deine Rezepte</b>, dazu <b>ganze Mahlzeiten aus deinem Tagebuch</b> — „Burger mit Pommes“ darf also vorkommen. Einzelne Lebensmittel bleiben draußen, und was zum Frühstück gegessen wurde, wird nicht als Abendessen vorgeschlagen.',where:'📅 Wochenplan → 🎲 Füllen'},
  ]},
  {v:'0.259',items:[
    {icon:'\ud83e\udd55',text:'Die eingebaute Lebensmittel-Liste ist von 154 auf 430 Einträge gewachsen. Neu dabei sind vor allem die Zubereitungen, nach denen man täglich sucht — gekochte Möhren, gebratene Hähnchenbrust, Salzkartoffeln, Ofenkartoffel, Kartoffelpüree, Spiegelei, gekochte Nudeln — dazu viel Gemüse, Käse, Fisch, Wurst, Hülsenfrüchte, Nüsse, Getränke und Fertiges. Das heißt: mehr Treffer sofort und ohne Netz, und die KI wird seltener gefragt.',where:'Suche · Chat · ＋ Eintragen'},
    {icon:'\ud83e\uddc2',text:'Für die neuen Einträge stehen jetzt auch Zucker, Ballaststoffe und Salz in der App — bisher zeigten eingebaute Lebensmittel dort überall 0 an.',where:'Nährwerte eines Eintrags'},
  ]},
  {v:'0.258',items:[
    {icon:'\ud83c\udf7d',text:'Das ＋ in der Mitte der unteren Leiste bucht jetzt in die Mahlzeit, die gerade offen ist. Bisher landete alles — Lebensmittel, Rezept, Foto, Barcode, Chat, eigener Eintrag — in der Mahlzeit nach der Uhrzeit: Wer abends das Frühstück geöffnet hatte und ＋ drückte, trug in „Snack“ ein. Der Knopf trug zwei Handler gleichzeitig; der zweite überschrieb die geöffnete Mahlzeit. Die Kopfzeile des Dialogs nennt jetzt auch die richtige Mahlzeit.',where:'🍽 Mahlzeit → ＋'},
  ]},
  {v:'0.257',items:[
    {icon:'\ud83d\udcca',text:'Ein gescannter Barcode, zu dem die Produktdatenbank keine Nährwerte führt, bot bisher trotzdem eine Karte mit „0 kcal · P 0g · K 0g · F 0g“ zum Hinzufügen an — der Eintrag landete dann mit null Kalorien im Tagebuch. Jetzt schätzt die KI die Werte und kennzeichnet sie als Schätzung; ohne KI öffnet sich das Feld zum Selbsteintragen mit bereits ausgefülltem Produktnamen. Dasselbe galt für Produkte, deren Energie nur in Kilojoule hinterlegt ist — die werden jetzt umgerechnet statt als 0 kcal gezeigt.',where:'\ud83d\udcca Barcode'},
    {icon:'\ud83e\uddf9',text:'Solche Null-Treffer wurden bisher auch gespeichert und tauchten später in der Suche wieder auf. Sie werden nicht mehr abgelegt, und bereits gespeicherte werden beim nächsten App-Start entfernt.',where:'\ud83d\udd0d Suche'},
  ]},
  {v:'0.256',items:[
    {icon:'\ud83e\uddf9',text:'Die drei Punkte an jeder Kachel sind weg. Gezählt trugen sie bei zwei der acht Kacheln gar nichts Eigenes, und 6 von 17 Zeilen dahinter wiederholten nur den orangen Knopf daneben — „Zettel öffnen“ neben „＋ Eintragen →“. „Heute“ zeigt jetzt nur noch Inhalt und den einen Knopf, der das Naheliegende tut.',where:'Heute'},
    {icon:'\ud83e\udde9',text:'Alles Weitere steht unverändert an einem Ort: Mehr → \ud83e\udde9 Funktionen. Eine Zeile antippen öffnet das Blatt dieser Funktion — Bibliothek, Alexa, Wasserziel, Sport-Sync, Verbindungen, Angaben zum Baby, dazu der Schalter und ▲▼ für die Reihenfolge. Ein Tipp mehr als vorher, dafür eine ruhige Übersicht; täglich braucht man nichts davon.',where:'Mehr → \ud83e\udde9 Funktionen'},
  ]},
  {v:'0.255',items:[
    {icon:'\ud83e\udd31',text:'Beim Stillen lässt sich zu „Beide“ jetzt die Hauptseite angeben — die Brust, an der mehr getrunken wurde. Daraus berechnet die App den Vorschlag, welche Seite als Nächstes dran ist; bisher fielen „Beide“-Einträge für den Vorschlag einfach unter den Tisch. Auch für Schnell-Knöpfe einstellbar.',where:'\ud83d\udc76 Baby-Tagebuch'},
    {icon:'\ud83d\udc6a',text:'Alexa kennt jetzt zwei Briefkästen: Baby-Tagebuch und Einkaufszettel gehen in einen <b>Familien-Briefkasten</b>, den beide Handys abholen — bisher landete alles nur auf dem einen Handy, dessen Token im Skill stand, und der Rest der Familie sah es erst, wenn genau dieses Handy die App öffnete. Essen, Sport und Wasser bleiben persönlich und lassen sich über Alexa-Stimmprofile der richtigen Person zuordnen. Einrichtung: Mehr → \ud83e\udde9 Funktionen → \ud83c\udf7d Mahlzeiten → \ud83c\udf99 Alexa-Einwurf → „Zu zweit nutzen“.',where:'\ud83c\udf99 Alexa-Einwurf'},
    {icon:'\ud83d\udd01',text:'Derselbe per Alexa angesagte Eintrag erzeugt auf beiden Handys nur noch eine Zeile statt zwei — Einwurf und Eintrag sind jetzt über dieselbe Kennung verbunden.',where:'\ud83d\udc76 Baby-Tagebuch / \ud83d\uded2 Einkaufszettel'},
    {icon:'\ud83e\udd31',text:'Alexa versteht beim Stillen jetzt auch „beide“ — und die Hauptseite dazu: „Baby gestillt beide, hauptsächlich links“. Bisher blieb bei beiden Seiten die Angabe leer. Alexa bestätigt, was sie verstanden hat. Sagst du gar keine Seite, trägt die App die vorgeschlagene ein statt keiner.',where:'\ud83d\udc76 Baby-Tagebuch'},
  ]},
  {v:'0.254',items:[
    {icon:'\ud83d\udd27',text:'Ein aus dem ⋯-Blatt oder aus „Funktionen“ geöffnetes Menü ging hinter dem noch offenen Menü auf und war damit nicht bedienbar. Betroffen waren 21 von 25 Wegen — die vier, die gingen, gingen nur zufällig. Jetzt schließt sich das Blatt, bevor es etwas öffnet.',where:'überholt seit v0.256 — jetzt Mehr → \ud83e\udde9 Funktionen'},
    {icon:'\ud83d\uded2',text:'Der Einkaufszettel blendete seine Kachel selbst aus, solange nichts drauf stand — während sein Schalter auf „an“ stand. Jetzt entscheidet allein der Schalter: eingeschaltet heißt sichtbar, leer heißt leer, genau wie bei Wochenplan, Sport und Fasten. Wer ihn nicht braucht, schaltet ihn unter „Funktionen“ aus — die Artikel bleiben trotzdem erhalten.',where:'Heute · Mehr → \ud83e\udde9 Funktionen'},
    {icon:'\ud83d\udcec',text:'Dasselbe beim Postfach, nur andersherum: Es war bisher nur zu sehen, wenn gerade etwas Neues ankam. Jetzt steht es dauerhaft da, sobald eine Kopplung besteht, und sagt auch „Nichts Neues“. Ohne Kopplung bleibt es weg — und der Katalog schreibt das jetzt unter den Namen, statt einen Schalter auf „an“ neben einer fehlenden Kachel zu zeigen.',where:'Heute · Mehr → \ud83e\udde9 Funktionen'},
  ]},
  {v:'0.253',items:[
    {icon:'\ud83e\udde9',text:'Jede Funktion hat jetzt genau einen Ort: ihre Kachel auf „Heute“. Oben rechts an jeder Kachel steht ein ⋯-Knopf — darunter liegt alles, was zu dieser Funktion gehört. Beim Wasser also Wasserziel und Trink-Erinnerung, beim Sport das Eintragen und der Sport-Sync, beim Baby das Tagebuch, die Angaben zum Baby und das Teilen. Vorher lag dieselbe Sache an bis zu drei Stellen verteilt.',where:'überholt seit v0.256 — jetzt Mehr → \ud83e\udde9 Funktionen'},
    {icon:'\ud83d\udccb',text:'Neu: „Funktionen“ unter Mehr. Dort steht jede Kachel mit Schalter und ▲▼ — ein- und ausschalten, sortieren, und mit einem Tipp auf die Zeile direkt öffnen. Damit ist auch eine abgeschaltete Funktion erreichbar, ohne sie erst wieder einblenden zu müssen. Der alte Dialog „Kacheln auf Heute“ ist darin aufgegangen.',where:'Mehr → \ud83e\udde9 Funktionen'},
    {icon:'\ud83e\uddf9',text:'Das Mehr-Menü ist von 19 auf 10 Einträge geschrumpft. Bibliothek, Wiederkehrende Mahlzeiten, Alexa, Wochenplan, Einkaufszettel, Baby-Tagebuch, Postfach, Sport-Sync und Kacheln stehen nicht mehr dort, sondern an ihrer Kachel. Übrig bleibt, was wirklich übergreifend ist: Profil, Ziele, Ernährung, Erinnerungen, KI, Backup, Verbindungen und Hilfe.',where:'Mehr'},
    {icon:'\ud83d\udd27',text:'Nebenbei behoben: Der runde Feedback-Knopf unten rechts lag über jedem geöffneten Dialog und verdeckte dort die untere rechte Ecke — seit v0.154. Er tritt jetzt zurück, solange ein Dialog offen ist.',where:'überall'},
  ]},
  {v:'0.248',items:[
    {icon:'\ud83d\udd27',text:'Wochenplan teilen scheiterte mit „Server nicht erreichbar" — dem Worker fehlte die Freigabe für den neuen Kopfzeilen-Namen des Wochenplans, weshalb der Browser die Anfrage schon vor dem Absenden abbrach. Einkaufszettel und Baby-Tagebuch waren nie betroffen. Behoben; die Freigabe wächst jetzt automatisch mit, wenn ein Bereich dazukommt.',where:'\ud83d\udcc5 Wochenplan → \ud83d\udd04 Teilen'},
  ]},
  {v:'0.247',items:[
    {icon:'\ud83d\udd17',text:'Ein Code je Person statt einer je Liste: Mehr → \ud83d\udd17 Verbindungen. Du lädst jemanden ein, gibst ihm einen Code — und stellst dann für diese Person einzeln ein, ob sie Wochenplan, Einkaufszettel und Baby-Tagebuch bekommt. Mehrere Personen gleichzeitig sind möglich, jede mit eigener Auswahl: die Frau bekommt alles, die Oma nur den Einkaufszettel.',where:'Mehr → \ud83d\udd17 Verbindungen'},
    {icon:'\ud83d\udcc5',text:'Der Wochenplan lässt sich jetzt teilen. Mitgeschickt werden nicht nur die Namen, sondern auch Zutaten und Mengen — die andere Seite sieht den Plan also vollständig, auch ohne deine Rezeptsammlung, und kann ihn ins eigene Tagebuch oder auf den Einkaufszettel übernehmen. Fremde Rezepte sind am gestrichelten Rand erkennbar.',where:'\ud83d\udcc5 Wochenplan → \ud83d\udd04 Teilen'},
    {icon:'\u267b\ufe0f',text:'Bestehende Kopplungen bleiben bestehen: Aus deinem alten Tagebuch-Code und deinem alten Zettel-Code werden beim Update automatisch zwei Personen in der neuen Liste. Nichts wird neu hochgeladen, nichts geht verloren — du kannst sie umbenennen oder später durch einen gemeinsamen Code ersetzen.',where:'Mehr → \ud83d\udd17 Verbindungen'},
    {icon:'\u26a0\ufe0f',text:'Ehrlich dazu: Die Schalter sagen, was dein Gerät sendet und abholt — sie sind keine Sperre für die Gegenseite. Wer den Code hat, kann bei sich jeden Bereich einschalten. Was jemand gar nicht bekommen soll, teilst du nicht über denselben Code. Mahlzeiten, Kalorien, Gewicht und Profildaten werden weiterhin nie geteilt.',where:'Mehr → \ud83d\udd17 Verbindungen'},
  ]},
  {v:'0.246',items:[
    {icon:'\ud83e\udde0',text:'Der Einkaufszettel merkt sich, wohin du einen Artikel einsortiert hast. Einmal „Bier" per ✏️ in deinen „Getränkemarkt" geschoben — beim nächsten Eintippen landet es von selbst dort, samt Symbol. Gemerkt wird nur, was du selbst einstellst, nicht was die App rät. Löschst du die Kategorie, ist auch die Erinnerung weg und die App rät wieder normal.',where:'Mehr → \ud83d\uded2 Einkaufszettel'},
  ]},
  {v:'0.245',items:[
    {icon:'\ud83c\udff7\ufe0f',text:'Der Einkaufszettel nimmt jetzt eigene Kategorien: \ud83d\uded2 Einkaufszettel → \ud83c\udff7\ufe0f Kategorien. Name und Symbol frei wählbar, mit \u25b2\u25bc in die Reihenfolge deines Ladens gebracht, jederzeit wieder löschbar. Eigene Kategorien stehen im Zettel hinter den eingebauten, „Sonstiges" bleibt am Ende. Beim Löschen wandern die Artikel nach „Sonstiges" — weg ist keiner. Zuordnen geht über ✏️ am Artikel; dort liegt auch der Weg zur Verwaltung.',where:'Mehr → \ud83d\uded2 Einkaufszettel'},
    {icon:'\ud83d\udd04',text:'Eigene Kategorien werden mitgeteilt: Wer den Zettel mit einem zweiten Gerät koppelt, sieht dort dieselben Kategorien — sonst wären die Artikel drüben stumm unter „Sonstiges" gelandet. Verschlüsselt wie der Zettel selbst.',where:'\ud83d\uded2 Einkaufszettel → \ud83d\udd04 Teilen'},
  ]},
  {v:'0.244',items:[
    {icon:'\ud83d\udcc5',text:'Neu: ein Wochenplan. Rezepte auf Frühstück, Mittag, Abend und Snack der sieben Tage verteilen — Mehr → \ud83d\udcc5 Wochenplan oder über die neue Kachel auf „Heute". \ud83c\udfb2 füllt alle leeren Mittag- und Abend-Slots automatisch aus deiner Rezeptsammlung, ohne ein Rezept in derselben Woche zu wiederholen. \ud83d\uded2 schiebt die Zutaten der ganzen Woche auf den Einkaufszettel, gleiche Zutaten aus mehreren Rezepten zusammengefasst. Pro Tag ein Tipp auf „→ ins Tagebuch" trägt das Geplante als normale Mahlzeiten ein.',where:'Heute · Mehr → \ud83d\udcc5 Wochenplan'},
    {icon:'\ud83d\udcf7',text:'Rezepte aus dem Kochbuch: Seite abfotografieren, die KI liest Titel, Portionszahl, Zutatenliste und Zubereitung heraus. Haushaltsmaße werden dabei in Gramm umgerechnet (1 EL Öl ≈ 15 g, 1 Ei ≈ 60 g). Alles bleibt vor dem Speichern änderbar — Mengen, Name, Portionen, Text.',where:'Bibliothek / Wochenplan → ＋ Neues Rezept'},
    {icon:'\ud83d\udccb',text:'Ein Knopf für alle drei Wege zu einem Rezept: selbst zusammenstellen, aus dem Kochbuch fotografieren oder per Link aus dem Internet. Bisher gab es nur den Link-Weg, und ein Rezept von Hand konnte man nur anlegen, indem man erst eine Mahlzeit einträgt. „＋ Neues Rezept" steht jetzt in der Bibliothek und im Wochenplan.',where:'Mehr → \ud83d\udcda Bibliothek'},
  ]},
  {v:'0.243',items:[
    {icon:'\ud83e\udde9',text:'Die Kacheln auf „Heute" lassen sich jetzt selbst anordnen und ausblenden: Mehr → \ud83e\udde9 Kacheln auf „Heute". Am \u283f ziehen oder \u25b2\u25bc antippen sortiert, \ud83d\udc41 blendet aus. Betrifft Mahlzeiten, Sport, Wasser, Baby-Tagebuch, Postfach, Einkaufszettel und Fasten — die Kalorien-Übersicht bleibt immer oben. Ausgeblendet heißt nur unsichtbar: Eingetragenes bleibt erhalten und zählt weiter mit.',where:'Heute · Mehr → \ud83e\udde9 Kacheln'},
  ]},
  {v:'0.242',items:[
    {icon:'\ud83d\uded2',text:'„Setze Bananen auf meine Einkaufsliste“ verstand Alexa nicht — in den hinterlegten Satzmustern fehlten „meine“, „unsere“ und „Liste“. Jetzt sind alle üblichen Formulierungen drin: setzen, schreiben, packen, tun, jeweils mit Liste oder Zettel und mit oder ohne „meine“.',where:'Mehr → \ud83d\udde3\ufe0f Alexa-Einwurf'},
    {icon:'\u23ed\ufe0f',text:'Beim Starten sagt Alexa nur noch „NutriTrack gestartet“ statt jedes Mal die ganze Anleitung vorzulesen. Wer nicht weiterweiß, sagt „Hilfe“.',where:'Mehr → \ud83d\udde3\ufe0f Alexa-Einwurf'},
  ]},
  {v:'0.241',items:[
    {icon:'\ud83d\udde3\ufe0f',text:'Alexa hört jetzt auf „mein Tagebuch“ statt „nutri track“ — der alte Name wurde regelmäßig als „speck“ verstanden und die Sätze landeten als Durchsage auf allen Echos statt in der App. Neu ist auch ein Diktier-Modus: „Alexa, öffne mein Tagebuch“, dann mehrere Sachen hintereinander sagen, ohne jedes Mal den Namen zu wiederholen. „Stopp“ beendet.',where:'Mehr → \ud83d\udde3\ufe0f Alexa-Einwurf'},
    {icon:'\u2696\ufe0f',text:'Stückangaben werden realistisch gerechnet: „zwei Brötchen“ sind jetzt 100 g statt 200 g, ein Ei 60 g, ein Apfel 150 g. Vorher bekam jedes Stück pauschal 100 g — zwei Brötchen landeten damit bei 540 statt 270 Kalorien. Nur wo die App das Stückgewicht nicht kennt, bleibt es bei 100 g mit \ud83d\udde3\ufe0f-Markierung.',where:'Heute'},
  ]},
  {v:'0.240',items:[
    {icon:'\ud83d\udd27',text:'Die Token-Zeile war auf dem Handy zerschossen: Der Kopier-Knopf zog sich über die ganze Breite und quetschte das Eingabefeld zu einem schmalen Oval zusammen. Betraf den Alexa-Einwurf und den Sport-Sync gleichermaßen. Jetzt steht das Feld breit links, der \ud83d\udccb-Knopf schmal rechts daneben.',where:'Mehr → \ud83d\udde3\ufe0f Alexa-Einwurf / \ud83c\udfc3 Sport-Sync'},
  ]},
  {v:'0.239',items:[
    {icon:'\ud83d\udde3\ufe0f',text:'Die Alexa-Beispielsätze waren teilweise falsch: Alexa erlaubt in einem Satzmuster keine zwei Platzhalter gleichzeitig, weshalb „150 Gramm Reis zum Mittagessen“ so nicht ankam. Richtig ist jetzt „ich habe 150 Gramm Reis zum Mittagessen gegessen“, und Baby-Einträge beginnen mit dem Wort „Baby“ — also „Baby Windel gewechselt“. Die Liste unter Mehr → \ud83d\udde3\ufe0f Alexa-Einwurf zeigt die geprüften Sätze.',where:'Mehr → \ud83d\udde3\ufe0f Alexa-Einwurf'},
  ]},
  {v:'0.238',items:[
    {icon:'\ud83d\udde3\ufe0f',text:'Neu: Du kannst NutriTrack jetzt per Alexa füttern. „Alexa, sage NutriTrack, ich habe zwei Eier gegessen“ — und beim nächsten Öffnen der App steht es drin. Funktioniert für Essen, Wasser, Sport, Einkaufszettel und das Baby-Tagebuch. Einrichtung: Mehr → \ud83d\udde3\ufe0f Alexa-Einwurf, dort steht die Anleitung für den privaten Skill (einmalig, rund 15 Minuten, keine Zertifizierung nötig).',where:'Mehr → \ud83d\udde3\ufe0f Alexa-Einwurf'},
    {icon:'\u26a0\ufe0f',text:'Gesprochenes ohne Mengenangabe („ein Apfel“ statt „150 Gramm Apfel“) wird nicht geraten: Die App nimmt deine zuletzt verwendete Portion und markiert den Eintrag mit \ud83d\udde3\ufe0f. Antippen, Menge bestätigen — Markierung weg.',where:'Heute'},
    {icon:'\ud83d\udd12',text:'Alexa kann nur einwerfen, nichts vorlesen: Weder Tagessumme noch Ziel noch Verlauf verlassen dein Gerät. Der Server ist nur ein Briefkasten und wird nach dem Abholen sofort geleert.',where:'Mehr → \ud83d\udde3\ufe0f Alexa-Einwurf'},
  ]},
  {v:'0.237',items:[
    {icon:'\ud83d\udcec',text:'Das Postfach sitzt jetzt auf „Heute" oben rechts — mit kleiner Flagge, die zeigt, wie viele geteilte Mahlzeiten ungelesen sind. Der Knopf erscheint, sobald ihr gekoppelt seid. Daneben liegt 📤 zum Teilen des angezeigten Tages (vorher stand der neben dem Datum).',where:'Heute'},
    {icon:'\ud83d\udd17',text:'Ein Eingabefeld für alle Links: ＋ → 🔗 Link erkennt jetzt selbst, ob du einen Rezept-Link einer fremden Seite eingefügt hast oder eine geteilte NutriTrack-Sendung — Mahlzeit, Rezept, ganzer Tag oder Zeitraum. Der Knopf heißt entsprechend „Rezept laden" oder „Sendung öffnen". Beim Öffnen des Tabs wird ein passender Link aus der Zwischenablage gleich eingefügt; der 📥-Knopf in der Kopfzeile entfällt dafür. Über „Mehr → Code / Link einlösen" geht es weiterhin auch.',where:'＋ → 🔗 Link'},
  ]},
  {v:'0.236',items:[
    {icon:'\ud83d\udc6b',text:'Teilen ohne Link: Koppelt ihr eure Geräte einmalig über einen Code, steht im Teilen-Dialog oben „An <Partner> senden". Die Mahlzeit landet direkt im Postfach des anderen — kein Link, kein WhatsApp, kein Umweg über die Zwischenablage. Empfangenes wird weiterhin einzeln bestätigt, eure Tagebücher bleiben getrennt.',where:'Mehr → 👫 Partner'},
    {icon:'\ud83d\udcc5',text:'Ganze Tage teilen: Auf „Heute" liegt neben der Datumszeile ein 📤 — damit geht der komplette Tag mit allen vier Mahlzeiten raus. Im Verlauf hat jeder Tag denselben Knopf. Beim Übernehmen wählt der Empfänger, welche Mahlzeiten er will, auf welchen Tag sie sollen und ob Vorhandenes ergänzt oder ersetzt wird.',where:'Heute · Verlauf'},
    {icon:'\ud83d\uddd3',text:'Zeiträume teilen: Über 🗓 im Verlauf einen Zeitraum wählen (oder 7/14/30 Tage antippen) und alles in einer Sendung schicken. Vor dem Senden steht da, wie viele Tage, Posten und Kalorien drin sind; der Empfänger hakt einzelne Tage ab, die er nicht braucht.',where:'Verlauf → 🗓'},
  ]},
  {v:'0.235',items:[
    {icon:'\ud83d\ude34',text:'Schlaf über Mitternacht wird jetzt am Tageswechsel geteilt: Ein Schlaf von 22:50 bis 00:06 steht mit 22:50–24:00 beim Vortag und mit 00:00–00:06 beim Folgetag — beide Tage zeigen ihre eigene Schlafdauer. Vorher landete die ganze Nacht beim Vortag, und dort stand die verwirrende Spanne „22:50–00:06“. Läuft der Schlaf noch, taucht er nach Mitternacht auch am neuen Tag auf, samt „Wach jetzt“-Knopf.',where:'👶 Baby-Tagebuch'},
    {icon:'\ud83c\udf05',text:'Bleibt die App über Mitternacht offen, springt sie jetzt selbst auf den neuen Tag. Bisher blieb sie am alten Datum hängen — alles, was man nachts noch eintrug, landete beim Vortag. Wer bewusst zurückgeblättert hat, bleibt an seinem Tag.',where:'Heute'},
  ]},
  {v:'0.234',items:[
    {icon:'\ud83e\uddfe',text:'Sauberere Zutatennamen beim Rezept-Link-Import: Unbestimmte Mengenw\u00f6rter werden abgeschnitten \u2014 aus „etwas Kurkumapulver\u201c wird „Kurkumapulver\u201c. „ca. 200 g Mehl\u201c wird jetzt auch als 200 g erkannt statt als Name durchgereicht. Und verschachtelte Klammerzus\u00e4tze hinterlassen keine Reste mehr wie „Pflanzen\u00f6l )\u201c.',where:'\uff0b \u2192 Link'},
  ]},
  {v:'0.233',items:[
    {icon:'\ud83d\uded2',text:'Der Einkaufszettel blieb beim \u00d6ffnen leer, obwohl Artikel drauf waren \u2014 die Liste wurde gezeichnet, bevor das Fenster \u00fcberhaupt offen war, und der Untertitel stand deshalb auf „Noch nichts drauf\u201c. Erst die n\u00e4chste \u00c4nderung machte alles sichtbar. Behoben: Der Zettel zeigt seinen Inhalt jetzt sofort beim \u00d6ffnen.',where:'Mehr \u2192 \ud83d\uded2 Einkaufszettel'},
  ]},
  {v:'0.232',items:[
    {icon:'\ud83d\udd17',text:'Der Rezept-Link-Import holt die Rezeptdaten jetzt auch von gro\u00dfen, tr\u00e4gen Seiten zuverl\u00e4ssig: Die Seite wird komplett gelesen statt nach dem ersten halben Megabyte abgeschnitten \u2014 vorher fiel bei langen Seiten genau der Teil mit den Zutaten hinten runter, und die KI musste raten. Au\u00dferdem gibt sich der Abruf als normaler Browser aus, weil manche Portale sonst eine Bot-Sperrseite statt des Rezepts ausliefern.',where:'\uff0b \u2192 Link'},
    {icon:'\ud83d\udcac',text:'Klartext statt R\u00e4tselraten, wenn ein Link nicht klappt: Die App sagt jetzt, ob die Seite den Abruf blockiert, nicht antwortet oder das Proxy-Passwort fehlt. Blockiert eine Seite, wird die KI gar nicht erst darauf angesetzt \u2014 das sparte bisher nur Wartezeit f\u00fcr ein „Rezept konnte nicht erkannt werden".',where:'\uff0b \u2192 Link'},
  ]},
  {v:'0.230',items:[
    {icon:'🔗',text:'Der Rezept-Link-Import versteht jetzt fast jede Rezept-Seite und jeden Food-Blog, nicht nur Chefkoch: Die App liest zuerst die Rezeptdaten, die die Seite selbst mitliefert (Name, Zutaten, Zubereitung, Portionsangabe) — das ist genauer als vorher und braucht keine KI. Nur wenn eine Seite keine solchen Daten hat, liest die KI den Text rund um die Zutatenliste.',where:'＋ → Link'},
    {icon:'⚖️',text:'Küchenmaße werden in Gramm umgerechnet: „2 EL Olivenöl" wird zu 30 g, „1 Dose Tomaten" zu 400 g, „1 Prise Salz" zu 1 g. Zutatenliste und Einkaufszettel rechnen durchgängig in Gramm — im Supermarkt hilft eine Grammzahl mehr als ein Esslöffel. Zutaten ohne Mengenangabe (Salz, Pfeffer) sind wie gewohnt mit ⚠️ markiert und lassen sich von Hand ergänzen.',where:'＋ → Link'},
  ]},
  {v:'0.229',items:[
    {icon:'🛒',text:'Rezept-Link importieren und direkt einkaufen: Nach dem Laden eines Rezepts (z. B. von Chefkoch) fragt die App unter „Wohin damit?", ob du es eintragen, als Rezept speichern und/oder auf den Einkaufszettel legen willst — mehreres davon geht auch nacheinander. Die Zutaten landen mit der auf die Portionen gerechneten Menge auf dem Zettel.',where:'＋ → Link'},
    {icon:'🧾',text:'Der Einkaufszettel legt nichts doppelt an: Steht ein Artikel schon drauf, wird er nicht ein zweites Mal eingetragen, sondern bekommt den Rezeptnamen dazu. Unter dem Artikel steht dann, für welche Rezepte er gebraucht wird und ob er vorher schon auf dem Zettel stand. Mengen in gleicher Einheit werden addiert (200 g + 300 g = 500 g), unterschiedliche stehen nebeneinander.',where:'Einkaufszettel'},
  ]},
  {v:'0.228',items:[
    {icon:'🔄',text:'Der Einkaufszettel-Abgleich lief in „HTTP 503" – der Server hatte den Zettel-Zugang nicht freigeschaltet. Behoben. Fehlermeldungen beim Abgleich sind jetzt außerdem in Klartext statt als Fehlernummer.',where:'Einkaufszettel → 🔄 Teilen'},
  ]},
  {v:'0.227',items:[
    {icon:'🛒',text:'Neuer Einkaufszettel — wie eine Einkaufs-App: Artikel eintippen oder aus über 130 Kacheln auswählen, ein Tipp hakt sie im Laden ab. Alles sortiert sich von selbst nach Gängen (Obst & Gemüse, Milch & Käse, Haushalt …), Menge und Notiz lassen sich je Artikel ergänzen.',where:'Mehr → Einkaufszettel'},
    {icon:'🔄',text:'Den Zettel zu zweit führen: Über „🔄 Teilen" koppelst du ein zweites Gerät mit einem Code — danach sieht dein Partner sofort, was noch fehlt und was schon im Wagen liegt. Übertragen wird ausschließlich der Einkaufszettel, verschlüsselt. Der Code gilt nur für den Zettel; das Baby-Tagebuch bleibt getrennt.',where:'Einkaufszettel → 🔄 Teilen'},
    {icon:'📋',text:'Aus einem Rezept wird mit einem Tipp ein Einkaufszettel: In der Bibliothek beim Rezept auf 🛒, Portionen wählen, „Auf den Einkaufszettel" — alle Zutaten landen mit Menge auf dem geteilten Zettel.',where:'Bibliothek → Rezept → 🛒'},
  ]},
  {v:'0.226',items:[
    {icon:'😴',text:'Schlaf lässt sich jetzt eintragen, während das Baby noch schläft: Es genügt „Von" oder „Bis" — nicht mehr beides. Ein laufender Schlaf steht als „Schläft seit 13:00" in der Liste und bekommt einen „Wach jetzt"-Knopf, mit dem du das Ende später mit einem Tipp nachträgst. Ein Schnell-Knopf vom Typ Schlaf schaltet direkt zwischen einschlafen und aufwachen um.',where:'Baby-Tagebuch'},
  ]},
  {v:'0.225',items:[
    {icon:'🔄',text:'Baby-Tagebuch zu zweit führen: Über „🔄 Sync" koppelst du ein zweites Gerät mit einem Code — danach gleichen sich die Einträge automatisch ab. Übertragen wird ausschließlich das Baby-Tagebuch, verschlüsselt; Mahlzeiten, Kalorien und Gewicht bleiben auf deinem Gerät.',where:'Baby-Tagebuch → 🔄 Sync'},
    {icon:'⚙️',text:'Die Schnell-Knöpfe im Baby-Tagebuch sind jetzt frei einstellbar: eigene Knöpfe anlegen (z. B. „Flasche 120 ml" oder „Vitamin D"), Symbol und Beschriftung wählen, sortieren, löschen — oder alles auf die Werkseinstellung zurücksetzen.',where:'Baby-Tagebuch → ⚙️ Schnell-Knöpfe'},
  ]},
  {v:'0.224',items:[
    {icon:'🤱',text:'Stillzeit: Neben der Schwangerschaft kannst du jetzt auch angeben, dass du stillst — ausschließlich (+500 kcal/Tag) oder mit Beikost (+250 kcal/Tag). Der Zuschlag fließt in „Kalorienbedarf berechnen" ein. Beim Abnehmen wird das Defizit auf 500 kcal gedeckelt und das Ziel nie unter 1800 kcal gesetzt, damit die Milchmenge nicht leidet. Dazu ein Vorschlag fürs höhere Wasserziel.',where:'Mehr → Profil'},
    {icon:'🚦',text:'Eigene Lebensmittel-Ampel für die Stillzeit: bewertet deutlich liberaler als die Schwangerschafts-Ampel — Rohmilchkäse, Sushi und Salami sind beim Stillen grün. Gewarnt wird nur, wo es belegt ist (Alkohol, viel Koffein, quecksilberreiche Fische, Leber, milchhemmende Kräuter).',where:'Mehr → Profil'},
    {icon:'👶',text:'Neues Baby-Tagebuch: Stillen (welche Brust, wie lange), Flasche, Windeln inkl. Stuhlfarbe, Temperatur, Schlaf und Notizen — mit Schnell-Knöpfen für einen Tipp und einem Vorschlag, welche Brust als Nächstes dran ist. Aktivierbar für alle in den Einstellungen, unabhängig von Schwangerschaft und Stillzeit.',where:'Mehr → Profil → Baby-Tagebuch'},
  ]},
  {v:'0.223',items:[
    {icon:'📜',text:'Scrollen auf dem iPhone beruhigt: Wenn du ganz nach unten scrollst, springt die Ansicht nicht mehr von selbst an den Anfang zurück. Die Seite lässt sich außerdem nicht mehr über den Rand hinausziehen.',where:'App-weit'},
  ]},
  {v:'0.222',items:[
    {icon:'⌨️',text:'Eingabefelder bleiben beim Tippen sichtbar: Chat-Eingabe und Gramm-Felder rutschen auf dem iPhone nicht mehr hinter die Tastatur. Die untere Navigationsleiste blendet sich aus, solange die Tastatur offen ist.',where:'App-weit'},
  ]},
  {v:'0.221',items:[
    {icon:'🎯',text:'Manuell eingetragenes Kalorienziel bleibt nach App-Neustart erhalten — wird nicht mehr still vom Schwangerschafts-/ET-Zuschlag überschrieben. Über „Kalorienbedarf berechnen" kannst du die Automatik wieder einschalten.',where:'Mehr → Ziele'},
  ]},
  {v:'0.220',items:[
    {icon:'📱',text:'Die untere Navigationsleiste (Heute / Verlauf / + / Trends / Mehr) bleibt fest am unteren Bildschirmrand — sie rutscht auf dem iPhone nicht mehr in die Bildmitte.',where:'App-weit'},
  ]},
  {v:'0.218',items:[
    {icon:'🎙️',text:'Diktat beim Gedrückthalten überarbeitet: nutzt jetzt dieselbe Erkennungslogik wie der Kurz-Tipp — dadurch keine sich aufbauenden Wortwiederholungen mehr.',where:'Mahlzeit → ＋ → Chat'},
  ]},
  {v:'0.217',items:[
    {icon:'🎙️',text:'Diktat beim Gedrückthalten weiter verbessert: Wortdopplungen an Satzübergängen (besonders auf Android) werden jetzt zuverlässiger entfernt, absichtliche Wiederholungen bleiben möglich.',where:'Mahlzeit → ＋ → Chat'},
  ]},
  {v:'0.216',items:[
    {icon:'🛡️',text:'Lebensmittel ohne Nährwerte werden nicht mehr still mit 0 kcal eingetragen — die App erkennt das jetzt automatisch und schätzt realistische Werte oder fragt nach manueller Eingabe (Barcode).',where:'Mahlzeit → ＋'},
    {icon:'🎙️',text:'Diktat: Wortdopplung beim Gedrückthalten behoben — gesprochener Text wiederholt sich nicht mehr nach Pausen.',where:'Mahlzeit → ＋ → Chat'},
  ]},
  {v:'0.215',items:[
    {icon:'💾',text:'Fehler „Speicher voll" behoben: Wenn der Gerätespeicher knapp wurde, wurden neue Einträge teils nicht mehr gespeichert. Deine Tagebuch-Daten haben jetzt immer Vorrang — die App gibt bei Platzmangel automatisch verzichtbare Zwischenspeicher (alte Auto-Sicherungen, Such-Caches) frei, damit gespeichert wird. Auto-Sicherungen und Caches wachsen ausserdem nicht mehr unbegrenzt.',where:'automatisch'},
  ]},
  {v:'0.214',items:[
    {icon:'📷',text:'Bessere Foto-Erkennung: Die Foto-KI nutzt jetzt Qwen3-VL (qwen3-vl-plus) statt des Vorgängermodells — schärfere Bilderkennung, weiterhin automatisch die neueste Version. Nichts zu tun; dein Qwen-Key gilt unverändert.',where:'Mehr → 🤖 KI'},
  ]},
  {v:'0.213',items:[
    {icon:'📷',text:'Neue Foto-KI-Einstellung: Fotos werden jetzt standardmäßig von Qwen (qwen-vl-max — immer automatisch die neueste Version) erkannt, mit eigenem API-Key unter Mehr → 🤖 KI. Der Chat bleibt bei deinem bisherigen Anbieter; ohne Qwen-Key erkennt weiterhin Claude die Fotos.',where:'Mehr → 🤖 KI'},
  ]},
  {v:'0.212',items:[
    {icon:'🤖',text:'DeepSeek ist jetzt der vorausgewählte KI-Anbieter (Modell deepseek-chat — immer automatisch die neueste Version). Aktiv wird er mit eigenem API-Key unter Mehr → 🤖 KI; ohne Key läuft alles weiter über Anthropic. Auch Fotos gehen jetzt an DeepSeek — kann deren API sie nicht verarbeiten, springt automatisch Claude ein. Das Quellen-Badge unter dem Foto-Ergebnis zeigt jetzt ehrlich, wer das Bild erkannt hat.',where:'Mehr → 🤖 KI'},
  ]},
  {v:'0.211',items:[
    {icon:'🧭',text:'„Mehr" ist jetzt die zentrale Übersicht: Alle Einstellungs-Bereiche (Profil, Ziele, Ernährung, Erinnerungen, KI, Backup) sind als eigene Einträge direkt erreichbar — ein Tipp, ein Ziel. Die Bibliothek hat ein eigenes Fenster statt eines versteckten Einstellungs-Tabs.',where:'Mehr'},
  ]},
  {v:'0.210',items:[
    {icon:'🎙️',text:'Diktat: doppelte Wörter (v. a. auf dem iPhone) behoben — erneut gelieferte Erkennungs-Ergebnisse werden jetzt überschrieben statt angehängt.',where:'Mahlzeit → ＋ → Chat → 🎙️'},
  ]},
  {v:'0.209',items:[
    {icon:'🥚',text:'„Ei" ist jetzt ein rohes Ei mit eigenen Nährwerten — vorher landete fälschlich Rührei im Tagebuch. „Ei (gekocht)" und „Rührei" gibt es weiterhin.',where:'Suche & Chat'},
  ]},
  {v:'0.208',items:[
    {icon:'📷',text:'Mahlzeit-Fotos werden jetzt platzsparend in der Browser-Datenbank (IndexedDB) gespeichert — die „Speicher fast voll"-Warnung sollte damit Geschichte sein. Bestehende Fotos werden beim ersten Start automatisch umgezogen. Hinweis: Fotos sind gerätelokal und nicht mehr Teil der Backup-Datei.',where:'App-weit'},
  ]},
  {v:'0.207',items:[
    {icon:'📖',text:'Die Hilfe ist jetzt eine richtige, scrollbare Anleitung in der App (aufklappbare Themen, auch offline verfügbar) statt eines PDF-Fensters, das auf dem iPhone nur die erste Seite zeigte. Das PDF gibt es weiterhin als Download-Link.',where:'? · Hilfe'},
    {icon:'🎨',text:'Android-Splash-Screen und Task-Switcher zeigen jetzt die aktuellen App-Farben (Cream/Koralle) statt des alten Grüns; auch die Gewichtskurve in den Trends ist auf das neue Farbschema umgestellt und der Trend bezieht sich jetzt auf den angezeigten Chart-Zeitraum.',where:'System & Trends'},
    {icon:'⏰',text:'Ehrlicher Hinweis bei den Erinnerungen: Sie können technisch nur erscheinen, solange die App geöffnet ist.',where:'Einstellungen · Erinnerungen'},
  ]},
  {v:'0.206',items:[
    {icon:'🔍',text:'Die Lebensmittel-Suche zeigt lokale Treffer jetzt sofort beim Tippen — Enter lädt zusätzlich Online-Ergebnisse.',where:'Mahlzeit → ＋ → Suche'},
    {icon:'⚡',text:'„Quick" ist in „Eigenes" aufgegangen: Häkchen „Nur einmal eintragen" setzen, dann gelten die Werte als Gesamtwerte der Portion und nichts wird dauerhaft gespeichert. Ein Tab weniger im Picker.',where:'Mahlzeit → ＋ → Eigenes'},
    {icon:'🔗',text:'Rezept-Import per Link gibt es nur noch an einem Ort: Picker → Link. Der 🔗-Button in der Bibliothek führt jetzt dorthin.',where:'Bibliothek & Picker'},
  ]},
  {v:'0.205',items:[
    {icon:'💾',text:'Alle Sicherungs-Wege führen jetzt an einen Ort: Einstellungen → Backup, mit klarem „Jetzt sichern"-Button, der anzeigt, was passiert (OneDrive, Teilen oder Datei-Download).',where:'Einstellungen · Backup'},
    {icon:'🔑',text:'Das Proxy-Passwort wird beim Speichern gegen den Server geprüft — Tippfehler fallen sofort auf. Außerdem lässt sich der Start-Dialog mit „Später" überspringen: Die App ist auch ohne KI-Passwort voll nutzbar.',where:'Start & Einstellungen · KI'},
  ]},
  {v:'0.203',items:[
    {icon:'🔒',text:'Namen aus geteilten Links, Online-Datenbanken und KI-Antworten werden jetzt in allen Ansichten sicher dargestellt.',where:'App-weit'},
  ]},
  {v:'0.202',items:[
    {icon:'🎙️',text:'Diktat-Fix: Beim Gedrückthalten des Mikrofon-Buttons wiederholten sich bereits erkannte Wörter nach jedem neuen Wort. Der Text läuft jetzt sauber weiter.',where:'Mahlzeit → ＋ → Chat'},
  ]},
  {v:'0.201',items:[
    {icon:'🐛',text:'Zurückblättern auf sehr alte (archivierte) Tage lässt die App nicht mehr einfrieren.',where:'Heute · ‹-Pfeil'},
  ]},
  {v:'0.200',items:[
    {icon:'💬',text:'Beim Hinzufügen einer Zutat öffnet sich jetzt immer zuerst der Chat statt der Datenbank-Suche. Die Suche bleibt einen Tab-Tipp entfernt; aus der Bibliothek heraus landest du weiterhin direkt in der vorbefüllten Suche.',where:'Mahlzeit → ＋'},
    {icon:'🎙️',text:'Diktieren jetzt auch per Gedrückthalten: Mikrofon-Button halten → Aufnahme läuft, solange du hältst, und stoppt beim Loslassen. Kurzes Antippen startet/stoppt weiterhin wie bisher.',where:'Mahlzeit → ＋ → Chat'},
    {icon:'📝',text:'Das Chat-Eingabefeld wächst mit deinem Text mit (bis ca. 5 Zeilen) — auch beim Diktieren. Nach dem Senden schrumpft es wieder auf eine Zeile.',where:'Mahlzeit → ＋ → Chat'},
    {icon:'📐',text:'Layout-Fix: Die drei Nährwert-Karten (Protein, Kohlenhydrate, Fett) liefen auf schmalen Displays rechts aus dem Bildschirm — die Fett-Karte war abgeschnitten. Jetzt passen alle drei immer in die Breite.',where:'Heute'},
  ]},
  {v:'0.199',items:[
    {icon:'🔐',text:'Der API-Key deines eigenen KI-Anbieters wird jetzt mitgesichert: Datei-Export, OneDrive-Sicherung und Autospeicher enthalten ihn verschlüsselt (AES, Schlüssel aus deinem Proxy-Passwort abgeleitet) — im Klartext taucht er in keinem Backup auf. Beim Import wird er automatisch wiederhergestellt; fehlt das Proxy-Passwort auf dem neuen Gerät noch, wird der Key übernommen, sobald du es einträgst.',where:'Einstellungen · Backup'},
  ]},
  {v:'0.198',items:[
    {icon:'🎨',text:'Nährwert-Details repariert: Die Kacheln (Protein, Carbs, Fett, Zucker, Ballaststoffe, Salz) waren noch für den alten dunklen Hintergrund gestylt — weißer Text war kaum lesbar und die „grüne" Kachel komplett unsichtbar. Jetzt dunkle Schrift auf dezent getönten Ampel-Farben. Außerdem überlappt die Prozentzahl in den Makro-Karten nicht mehr mit dem Namen.',where:'Heute · Nährwert-Details'},
  ]},
  {v:'0.197',items:[
    {icon:'🎙️',text:'Diktierfunktion im Chat: Neben dem Eingabefeld gibt es jetzt einen Mikrofon-Button. Antippen, sprechen — der gesprochene Text erscheint direkt im Eingabefeld und lässt sich vor dem Senden noch bearbeiten. Die Erkennung nutzt die Spracherkennung deines Geräts (Deutsch); auf Geräten ohne Unterstützung wird der Button automatisch ausgeblendet.',where:'Mahlzeit → ＋ → Chat'},
  ]},
  {v:'0.196',items:[
    {icon:'⚡',text:'Barcode-Scanner startet jetzt deutlich schneller, vor allem auf dem iPhone: Der Decoder wird mit der App ausgeliefert und gecacht, statt bei jedem Scan sekundenlang aus dem Netz nachzuladen. Funktioniert dadurch auch offline.',where:'Mahlzeit → ＋ → Barcode'},
  ]},
  {v:'0.194',items:[
    {icon:'🔖',text:'Du siehst jetzt, welche KI tatsächlich geantwortet hat: Am Ergebnis (Picker-Chat, Foto-Erkennung, Wochenbericht) erscheint ein kleines Badge „über …" mit Anbieter und Modell. Springt bei einem Limit oder Fehler der Anthropic-Fallback ein, zeigt das Badge das ebenfalls an.',where:'Picker · Chat & Foto · Trends'},
  ]},
  {v:'0.193',items:[
    {icon:'🤖',text:'Du kannst jetzt selbst wählen, welche KI deine Schätzungen übernimmt: Unter „⚙️ → 🤖 KI → KI-Anbieter" einen Anbieter (OpenAI, Google Gemini, OpenRouter, Mistral, DeepSeek) auswählen und den eigenen API-Key eintragen. Dieser wird dann zuerst genutzt; ist das Kontingent aufgebraucht oder kommt kein Ergebnis, schaltet NutriTrack automatisch auf Anthropic (Standard) zurück. Ohne eigenen Key bleibt alles wie bisher.',where:'Einstellungen · KI'},
  ]},
  {v:'0.192',items:[
    {icon:'⚡',text:'Lebensmittel-Suche & Chat wieder schnell: Der externe Dienst, über den die Nährwerte von OpenFoodFacts geladen wurden, hatte seinen Gratis-Zugang abgeschaltet — dadurch wurde besonders der Picker-Chat extrem langsam. Die Nährwert-Abfrage läuft jetzt direkt über den eigenen Server, mit Zeitlimit, damit nichts mehr einfriert. Auch der Rezept-Import per Link funktioniert wieder.',where:'Picker · Chat & Suche'},
  ]},
  {v:'0.191',items:[
    {icon:'📷',text:'Foto-Erkennung verbessert: Die Bild-Analyse nutzt jetzt das aktuelle, stärkere KI-Modell, schickt das Foto in höherer Auflösung und hat mehr Platz für Ergebnisse. Damit werden Teller mit mehreren Komponenten und App-Screenshots zuverlässiger und vollständiger erkannt.',where:'Picker · Foto'},
  ]},
  {v:'0.190',items:[
    {icon:'🍷',text:'Picker · Chat erkennt jetzt zuverlässig jedes Lebensmittel — auch einzelne Begriffe und Getränke wie „Weißwein" oder „2 Bier". Die KI antwortet nicht mehr mit Ausreden, und falls doch mal nichts Brauchbares zurückkommt, wird deine Eingabe trotzdem als Lebensmittel übernommen statt mit „Konnte nicht parsen" abzubrechen. (#135)',where:'Picker · Chat'},
  ]},
  {v:'0.188',items:[
    {icon:'🐛',text:'Einstellungen · Ernährung: Der Button zum Hinzufügen einer eigenen Präferenz war über die volle Breite verrutscht und hat das Eingabefeld verdrängt. Er sitzt jetzt wieder kompakt neben dem Feld und heißt „+ Hinzufügen" (statt „+ Speichern"), damit er nicht mit dem Speichern-Button verwechselt wird. (#134)',where:'Einstellungen · Ernährung'},
  ]},
  {v:'0.187',items:[
    {icon:'🧹',text:'Einstellungen aufgeräumt: Der überladene „Daten"-Tab ist jetzt in zwei klare Tabs geteilt — „🤖 KI" (Proxy-Passwort & KI-Prompts) und „💾 Backup" (Autospeicher, Datei-Export/Import, OneDrive). Der Picker-Foto-Schalter sitzt jetzt logisch unter „🥗 Ernährung", die doppelte Lebensmittel-/Rezept-Liste wurde entfernt (alles in der Bibliothek), und der „⏰ Erinnerungen"-Tab ist nicht mehr abgekürzt.',where:'Einstellungen'},
  ]},
  {v:'0.186',items:[
    {icon:'🐛',text:'Picker · Chat: „Kaffee" wird endlich als schwarzer Kaffee erkannt statt als Cappuccino. Ursache war ein falscher Suchbegriff in der internen Lebensmittel-Datenbank (der Cappuccino-Eintrag hatte „kaffee" als Stichwort beansprucht). (#127)',where:'Picker · Chat'},
  ]},
  {v:'0.183',items:[
    {icon:'🐛',text:'Picker · Chat: Genannte Lebensmittel werden nicht mehr eigenmächtig „aufgewertet". Tippst du z. B. „Kaffee mit Hafermilch und Sojamilch", bleibt Kaffee jetzt Kaffee (schwarz) — statt fälschlich als Cappuccino erkannt zu werden. (#127)',where:'Picker · Chat'},
  ]},
  {v:'0.182',items:[
    {icon:'🔒',text:'Stabilität & Sicherheit: Namen aus geteilten Links, Online-Datenbanken und KI-Antworten werden jetzt sicher dargestellt (Schutz vor manipulierten Inhalten). Die Offline-Nutzung wurde robuster gemacht, und das Portionsgedächtnis merkt sich nun auch Mengen, die du über die Suche hinzufügst.',where:'App-weit'},
  ]},
  {v:'0.181',items:[
    {icon:'🔁',text:'Neu: Wiederkehrende Mahlzeiten. Öffne eine Mahlzeit (z. B. dein Frühstück), tippe „🔁 Wiederholen" und wähle die Wochentage (Standard Mo–Fr) — die Mahlzeit wird dann automatisch an diesen Tagen eingetragen. An Tagen, wo es mal nicht stimmt, einfach löschen; sie kommt an dem Tag nicht zurück. Verwalten/pausieren unter „Mehr → 🔁 Wiederkehrende Mahlzeiten". (#122)',where:'Mahlzeit-Detail · Mehr'},
  ]},
  {v:'0.180',items:[
    {icon:'🐛',text:'Picker: Wenn die KI gerade nicht antwortet (Kontingent aufgebraucht, überlastet oder offline), erscheint jetzt eine klare deutsche Meldung mit Tipp, statt der kryptischen englischen Originalmeldung. (#121)',where:'Picker · Chat & Foto'},
  ]},
  {v:'0.179',items:[
    {icon:'📷',text:'Picker · Foto: Neue Option in Einstellungen → Daten → „Foto auf Handy sichern". Wenn aktiv, wird das Foto nach dem Hinzufügen einer Mahlzeit übers System-Teilen-Menü angeboten (z. B. „In Fotos sichern" auf iOS, „In Galerie speichern" auf Android). Unter dem Foto-Preview gibt es einen Hinweis-Link zur Einstellung. (#118)',where:'Einstellungen · Daten · Picker-Fotos'},
  ]},
  {v:'0.178',items:[
    {icon:'🐛',text:'Picker Chat: Fuzzy-Suche ist strenger — „Waffel" findet nicht mehr fälschlich „Kaffee mit Milch". Levenshtein-Toleranz für kurze Wörter (bis 7 Zeichen) auf 1 Edit reduziert. (#117)',where:'Picker · Chat-Tab'},
  ]},
  {v:'0.177',items:[
    {icon:'🔍',text:'Picker Chat: Suche nur noch in deinen eigenen Rezepten und gespeicherten Lebensmitteln (Cache und eingebaute DB raus). Alle Wörter deiner Eingabe müssen treffen — „Joghurt mit Früchten" liefert kein „Joghurt Natur" oder „Früchte gemischt" mehr.',where:'Picker · Chat-Tab'},
  ]},
  {v:'0.176',items:[
    {icon:'🔍',text:'Picker Chat: Suche im eigenen Bestand ist jetzt tippfehler- und umlauttolerant. „Jogurt mit Frucht" findet „Joghurt mit Früchten und Müsli", „hänchen" findet „Hähnchenbrust". Teilformulierungen werden Wort-für-Wort gewichtet.',where:'Picker · Chat-Tab'},
  ]},
  {v:'0.175',items:[
    {icon:'🔍',text:'Picker Chat: Sucht jetzt zuerst in deinen eigenen Lebensmitteln, Rezepten und früher getrackten Sachen — Treffer erscheinen als wählbare Karten. Erst wenn nichts gefunden wird, fragt die KI. (#113)',where:'Picker · Chat-Tab'},
    {icon:'🐛',text:'Picker: Gelöschte Zutaten verschwinden jetzt sofort aus der Liste (vorher blieben die DOM-Zeilen sichtbar bis zum nächsten Render). (#112)',where:'Picker · Zutaten-Liste'},
  ]},
  {v:'0.173',items:[
    {icon:'📲',text:'Share-Import: „In App öffnen"-Anleitung erscheint jetzt auf allen Browsern (Edge, Firefox, Samsung Internet …) — nicht mehr nur auf iOS Safari. Link wird automatisch in die Zwischenablage kopiert.',where:'Import · Alle Browser'},
  ]},
  {v:'0.172',items:[
    {icon:'🔧',text:'Picker · Suche: „Hinzufügen"-Button klebt jetzt immer am unteren Rand der Auswahl — kein Scrollen mehr nötig auf Android.',where:'Picker · Suche'},
  ]},
  {v:'0.171',items:[
    {icon:'🔧',text:'iOS: Screen-Header jetzt korrekt unterhalb der Status-Bar (der BLOOM-Override hatte den Safe-Area-Fix überschrieben). (#104)',where:'iOS · Layout'},
    {icon:'🔍',text:'Picker Chat: Bei Marke + Produkt (z.B. „Dean David Red Thai Curry") wird zusätzlich nach dem Gericht ohne Markenname gesucht — mehr Treffer bei Markenprodukten.',where:'Picker · Chat-Tab'},
  ]},
  {v:'0.170',items:[
    {icon:'🔍',text:'Suche: Produkte ohne Energy-Felder (z. B. Curry, Dean & David) werden jetzt gefunden — kcal wird aus Protein/Kohlenhydrate/Fett berechnet wenn keine Energieangabe vorhanden. Chat-Suche prüft jetzt 10 statt 6 OFT-Ergebnisse. (#96 #101)',where:'Picker · Suche & Chat'},
  ]},
  {v:'0.169',items:[
    {icon:'📊',text:'Trends: Kcal-Durchschnitt berücksichtigt den heutigen Tag nicht mehr (laufender Tag verfälscht Wochenwert). (#103)',where:'Trends · Statistik'},
    {icon:'🤖',text:'KI-Wochenbericht: Bewertet Tage jetzt relativ zur Zielrichtung (Abnehmen/Zunehmen/Halten) statt nach absolutem kcal. Format: Stichpunkte + konkrete Empfehlung für nächste Woche. (#102)',where:'Trends · KI-Bericht'},
  ]},
  {v:'0.168',items:[
    {icon:'🔧',text:'iOS: Screen-Header werden jetzt korrekt unterhalb der Status-Bar / Dynamic Island positioniert — Buttons auf dem Mahlzeit-Detail-Screen und allen anderen Screens sind tippbar. (#104)',where:'iOS · Layout'},
  ]},
  {v:'0.167',items:[
    {icon:'🔧',text:'Bottom-Nav auf Android zentriert (war 14 px nach rechts versetzt). Auf iPhone/iPad scrollt die App nach dem Schließen der Tastatur nicht mehr nach oben weg. (#97 #98 #99)',where:'Layout · iOS & Android'},
  ]},
  {v:'0.166',items:[
    {icon:'📷',text:'Foto-Tab: Nach der Analyse kein automatischer Wechsel in den Chat mehr — Ergebnis bleibt sichtbar, Zutaten direkt eintragbar.',where:'Picker · Foto-Tab'},
  ]},
  {v:'0.165',items:[
    {icon:'🌐',text:'OpenFoodFacts findet jetzt deutlich mehr Produkte: Einträge mit Energie-Angabe in kJ (statt kcal) werden korrekt erkannt und umgerechnet — betrifft Chat-Suche, Suche-Tab und Nährwert-Lookup. (#79)',where:'Picker · Chat & Suche'},
  ]},
  {v:'0.164',items:[
    {icon:'🌐',text:'Im Chat-Tab sucht die App jetzt zuerst in OpenFoodFacts — Markenprodukte (z.B. Dean & David) werden direkt mit echten Nährwerten als Karte angezeigt. Kein Treffer → KI schätzt wie bisher. „🤖 Stattdessen KI fragen" überspringt OFT. (#79)',where:'Picker · Chat-Tab'},
  ]},
  {v:'0.163',items:[
    {icon:'💬',text:'Nach der Foto-Analyse wechselt der Picker automatisch in den Chat — die KI kann jetzt Rückfragen stellen, und du kannst weitere Details zum Foto ergänzen. Fotos werden als Bildkontext mitgeschickt (Modell: claude-sonnet-4-6). (#80)',where:'Picker · Foto → Chat'},
  ]},
  {v:'0.162',items:[
    {icon:'📸',text:'Feedback-Screenshot zeigt jetzt den tatsächlich aktiven Screen — offene Overlays (z.B. Rezeptsuche, Picker) erscheinen korrekt im Bild, nicht nur der Hintergrund (#87)',where:'Feedback · Screenshot'},
  ]},
  {v:'0.161',items:[
    {icon:'🗑️',text:'KI-Tagesreport entfernt — der „🤖 Tag bewerten"-Button ist nicht mehr auf der Heute-Seite (#81)',where:'Heute-Tab'},
    {icon:'📱',text:'Hinzufügen-Button und Bottom-Nav sind jetzt auch auf iPhone (Home-Indikator) und Android (Gesten-Navigation) vollständig sichtbar (#88)',where:'Alle Screens · Navigation'},
  ]},
  {v:'0.160',items:[
    {icon:'📚',text:'Bibliothek (Rezepte & eigene Lebensmittel) ist jetzt direkt über den Mehr-Tab erreichbar und nicht mehr als Tab in den Einstellungen versteckt (#84, #85)',where:'Mehr → Bibliothek'},
    {icon:'🔧',text:'Layout-Fix im Mehr-Tab: lange Texte werden nun korrekt abgeschnitten statt umzubrechen (#86)',where:'Mehr-Tab'},
  ]},
  {v:'0.159',items:[
    {icon:'☁️',text:'Läuft die OneDrive-Sitzung ab, erscheint jetzt sofort ein Dialog zum Neu-Verbinden — ein Tipp reicht, kein stiller Datenverlust mehr (#77)',where:'OneDrive · Verbindung'},
    {icon:'💾',text:'Autospeicher-Slots werden jetzt täglich automatisch befüllt — ein Fehler hatte die Slot-Rotation deaktiviert (#78)',where:'OneDrive · Autospeicher'},
  ]},
  {v:'0.158',items:[
    {icon:'🏃',text:'Sport-Sync: Workouts aus Apple Health (über iOS-Kurzbefehle) und Samsung Health / Health Connect (über Android HTTP-Shortcuts oder Tasker) werden automatisch importiert. Die verbrannten Kalorien werden vom Tagesziel abgezogen. Einrichten unter „Mehr" → „Sport-Sync".',where:'Mehr · Sport-Sync'},
  ]},
  {v:'0.157',items:[
    {icon:'📋',text:'Aus einer Mahlzeit lässt sich jetzt ein Rezept erstellen: im Mahlzeit-Detail neuer Button „💾 Als Rezept" — bündelt alle Einträge der Mahlzeit (inkl. enthaltener Rezepte, anteilig nach Portionen) zu einem neuen Rezept und öffnet direkt den Editor zum Benennen (Issue #75)',where:'Mahlzeit-Detail · 💾 Als Rezept'},
  ]},
  {v:'0.156',items:[
    {icon:'⚙️',text:'Einstellungs-Button oben rechts entfernt — Einstellungen erreichst du weiter über den Mehr-Tab (Issue #71)',where:'Heute-Tab & Trends · Header'},
    {icon:'🆕',text:'„Was ist neu" zeigt jetzt die komplette Versionshistorie — nicht nur die Änderungen seit dem letzten Update (Issue #70)',where:'Mehr-Tab → Was ist neu · Header-Versions-Tag'},
  ]},
  {v:'0.155',items:[
    {icon:'📋',text:'Mahlzeit-Detail öffnet jetzt als Bottom Sheet über der aktuellen Seite — kein eigener Screen mehr, kein Kontext-Verlust (Issue #72)',where:'Heute-Tab · Mahlzeit-Karten'},
    {icon:'⚙️',text:'Einstellungs-Button oben rechts entfernt — Einstellungen erreichst du weiter über den Mehr-Tab (Issue #71)',where:'Heute-Tab & Trends · Header'},
    {icon:'🆕',text:'„Was ist neu" zeigt jetzt die komplette Versionshistorie — nicht nur die Änderungen seit dem letzten Update (Issue #70)',where:'Mehr-Tab → Was ist neu · Header-Versions-Tag'},
  ]},
  {v:'0.154',items:[
    {icon:'📸',text:'Screenshot beim Feedback erfasst wieder die ganze Seite (statt nur den sichtbaren Ausschnitt). Das war zuverlässiger – der Viewport-Crop hat bei offenen Bottom-Sheet-Modalen Teile abgeschnitten. Button heißt jetzt schlicht „📸 Screenshot" (Issue #67, revertiert #56)',where:'Feedback-Modal · 📸 Screenshot'},
  ]},
  {v:'0.153',items:[
    {icon:'📸',text:'Screenshot beim Feedback erfasst Bottom-Sheet-Modale (z.B. „Zutat hinzufügen") jetzt komplett — vorher wurde nur der obere Header-Streifen abgelichtet, weil html2canvas die Modal-Position falsch berechnet hat. Vor dem Capture friert die Funktion die tatsächliche Viewport-Position des offenen Modals als Pixel-Werte ein und stellt sie hinterher zurück (Issue #67)',where:'Feedback-Modal · 📸 Sichtbarer Ausschnitt'},
  ]},
  {v:'0.152',items:[
    {icon:'📸',text:'Screenshot beim Feedback ist robuster: weniger Mobile-Chromium-Stolpersteine (deaktiviertes ForeignObject-Rendering, Bild-Timeout 8 s, Feedback-Modal selbst wird ignoriert) und ein automatischer Zweit-Versuch mit toleranteren Optionen, falls der erste fehlschlägt. Schlägt es trotzdem fehl, zeigt der Toast jetzt den genauen Fehlertext und verweist auf „📁 Eigenes Foto…" (Issue #61)',where:'Feedback-Modal · 📸 Sichtbarer Ausschnitt'},
  ]},
  {v:'0.151',items:[
    {icon:'🔢',text:'Versionsnummer ist jetzt im Heute-Header sichtbar (kleiner Tag rechts neben „Hej …") – Tippen öffnet „Was ist neu" (Issue #62)',where:'Heute-Tab · Header'},
    {icon:'➕',text:'Mahlzeit-Detail entrümpelt: der separate „+ Zutat"-Button im Body fällt weg. Stattdessen kennt der zentrale ＋ in der unteren Leiste jetzt die geöffnete Mahlzeit und legt direkt dort an (Issue #64)',where:'Mahlzeit-Detail'},
  ]},
  {v:'0.150',items:[
    {icon:'🤖',text:'KI-Tagesbewertung („🤖 Tag bewerten" auf der Heute-Seite): Prompt enthält jetzt Makros pro Mahlzeit (kcal · P · K · F) plus Gesamt-Makros und Makro-Ziele – die Bewertung bezieht sich nun konkret auf Kalorien- und Makroziele. Bei leerer KI-Antwort kommt eine Hinweis-Toast statt einem stummen leeren Feld; Token-Limit auf 300 erhöht (Issue #55)',where:'Heute-Tab · KI-Tagesbewertung'},
  ]},
  {v:'0.149',items:[
    {icon:'🐛',text:'Header aufgeräumt: „📤 Sichern" ist nicht mehr im Header neben „📥 Importieren" (zu ähnlich, zu nah). Daten-Sicherung läuft jetzt nur noch über Einstellungen → Datensicherung bzw. den „Mehr"-Hub → Daten teilen / sichern (Issue #53)',where:'Heute · Trends'},
    {icon:'🎯',text:'Kalorien-Ampel auf der Heute-Seite richtet sich nach deinem Diät-Ziel: ±10 % vom Kalorienziel = grün („im Plan"); darüber/darunter ist abhängig vom Zielgewicht. Wer abnehmen will, bekommt Unterschreitungen grün („gut für dein Defizit") und Überschreitungen rot mit Bewegungstipp. Wer zunehmen will, bekommt es genau umgekehrt. Ohne Zielgewicht (Halten) wird beides als Hinweis markiert (Issue #52)',where:'Heute-Tab · Hero-Pill unter der kcal-Zahl'},
  ]},
  {v:'0.148',items:[
    {icon:'🐛',text:'Feedback-Modal liegt jetzt über allen anderen Modalen (vorher konnte es hinter offenen Dialogen verschwinden, Issue #57)',where:'Feedback-Modal'},
    {icon:'🐛',text:'Screenshot beim Feedback nimmt nur noch den sichtbaren Ausschnitt auf (vorher die ganze Seite) – kleinere Datei, präzisere Suche (Issue #56)',where:'Feedback-Modal · 📸 Sichtbarer Ausschnitt'},
    {icon:'🐛',text:'Feedback-Modal aufgeräumt: „📤 Senden" sitzt jetzt direkt unter dem Textfeld, der Screenshot-Bereich ist ausklappbar und enthält neben dem Auto-Screenshot auch „📁 Eigenes Foto…" als Fallback (Issue #54)',where:'Feedback-Modal'},
  ]},
  {v:'0.147',items:[
    {icon:'🐛',text:'Feedback-Modal: „✕ Screenshot entfernen" liegt jetzt unter dem „Screenshot anhängen"-Button (vorher daneben mit unsauber breiter leerer Fläche)',where:'Feedback-Modal'},
  ]},
  {v:'0.146',items:[
    {icon:'🐛',text:'Feedback-Button (🐛) ist jetzt ein globaler Floating-Button unten rechts und auf jeder Seite sowie über jedem geöffneten Modal erreichbar (Issue #48). Die Header-Buttons und der eigene Listen-Eintrag im „Mehr"-Hub entfallen dafür ersatzlos',where:'App-weit (außer Setup)'},
  ]},
  {v:'0.145',items:[
    {icon:'🐛',text:'Neuer Feedback-Button (🐛) im Top-Header jedes Screens und im „Mehr"-Hub: Bug melden oder Änderungswunsch einreichen — landet automatisch als GitHub-Issue auf hjolmes/nutritrack. Optional kann ein Auto-Screenshot der aktuellen Seite angehängt werden (Vorschau vor dem Senden, Screenshot kann persönliche Daten enthalten — bitte prüfen). Mitgesendet werden Tab, Screen, App-Version, User-Agent und Zeitpunkt',where:'Top-Header jedes Screens · Mehr-Hub'},
  ]},
  {v:'0.144',items:[
    {icon:'🌸',text:'Bloom-Redesign: warmes Cream-Theme mit Coral-Akzent und Fraunces-Serif-Typografie – ruhigere, redaktionelle Optik auf jedem Screen',where:'App-weit'},
    {icon:'🏠',text:'Heute personalisiert: „Hej {Name}" mit Wochentag und Kalenderwoche, große Hero-Zahl „kcal verbleibend" plus Trend-Pill (über/unter Soll)',where:'Heute-Tab'},
    {icon:'🍱',text:'Mahlzeiten als 2×2-Grid: jede Karte zeigt Icon-Tile, Uhrzeit, kcal-Wert und Vorschau der Zutaten – Tap öffnet die neue Mahlzeit-Detail-Subseite',where:'Heute-Tab'},
    {icon:'🧭',text:'5-Tab-Navigation als schwebende Pille: Heute · Verlauf · + · Trends · Mehr – inklusive Verlauf-Liste der vergangenen Tage und „Mehr"-Hub für Bibliothek/Einstellungen/Daten/Hilfe',where:'Bottom-Nav'},
  ]},
  {v:'0.143',items:[
    {icon:'📲',text:'Auf iOS isoliert Apple seit iOS 17.4 den Safari-Speicher von der installierten PWA – Imports landeten in Safari-Daten und waren in der App nicht sichtbar. Neuer Flow: Wenn du einen geteilten Link in Safari öffnest, kopiert NutriTrack die URL automatisch in die Zwischenablage und zeigt eine 3-Schritt-Anleitung. In der App tippst du oben auf 📥 – der Link wird automatisch eingefügt und du bestätigst nur noch die Vorschau',where:'Geteilter Link in Safari öffnen'},
    {icon:'📋',text:'Beim 📥-Tap in der App wird die Zwischenablage geprüft. Wenn ein NutriTrack-Link drin liegt, wird er automatisch ins Eingabefeld übernommen – ein Tap weniger',where:'Hauptansicht → 📥'},
    {icon:'🆘',text:'„Trotzdem in Safari importieren"-Option für reine Browser-Nutzer ohne installierte App – Daten bleiben dann in Safari, nicht in der App',where:'iOS-Switch-to-App-Dialog'},
  ]},
  {v:'0.142',items:[
    {icon:'📲',text:'Geteilte Links öffnen jetzt direkt die installierte PWA (auf Android Chrome) statt einem neuen Browser-Tab. Dafür liegt der Kurzlink ab jetzt auf der PWA-Origin selbst (hjolmes.github.io/nutritrack/?s=Ab12X), nicht mehr auf der Worker-Origin – Chrome erkennt den PWA-Scope und routet via handle_links zur App. Auf iOS bleibt der Safari-Pfad (Apple bietet keine PWA-URL-Routing-API), aber Safari und PWA teilen sich denselben Storage – das Rezept landet trotzdem in der App',where:'Jeder geteilte Link'},
    {icon:'🔗',text:'Kurzlink ist jetzt sogar 11 Zeichen kürzer (~47 statt ~58), weil hjolmes.github.io kürzer ist als nutritrack-ai-proxy.h-jolmes.workers.dev. Alte v0.140-Links bleiben gültig – der Worker leitet sie automatisch auf das neue Format um',where:''},
  ]},
  {v:'0.141',items:[
    {icon:'📥',text:'Import-Button direkt in der Hauptansicht: oben rechts neben „📤 Sichern" jetzt „📥 Importieren". Link oder Code einfügen — die App erkennt automatisch ob es ein Rezept (→ Bibliothek), eine Mahlzeit (→ Eintrag in gewählte Tageszeit) oder ein Lebensmittel (→ eigene Lebensmittel) ist und legt eine Vorschau zur Bestätigung vor',where:'Hauptansicht oben rechts: 📥'},
  ]},
  {v:'0.140',items:[
    {icon:'🔗',text:'Eigener Kurzlink-Service auf dem Cloudflare Worker statt is.gd: aus dem ~570-Zeichen-Link wird "https://nutritrack-ai-proxy.h-jolmes.workers.dev/s/Ab12X3y" (~58 Zeichen). Funktioniert dauerhaft (kein Drittanbieter, eigene KV-Storage), 1 Jahr Lebenszeit pro Link, ID alphanumerisch ohne 0/O/1/I/l. Fallback weiterhin: is.gd → langer Link',where:'Jeder 📤 Share-Button'},
  ]},
  {v:'0.139',items:[
    {icon:'🔗',text:'Teilen via Kurzlink: Lange Base64-URLs werden über is.gd zu „is.gd/abc123" verkürzt – passt in jede WhatsApp-Vorschau, kein Zeilenumbruch mehr. Fallback auf Original-Link wenn der Shortener offline ist',where:'Jeder 📤 Share-Button'},
    {icon:'📲',text:'Auf Android (Chrome ≥97) öffnen geteilte Links jetzt direkt die installierte PWA statt den Browser-Tab. Auf iOS bleibt der Safari-Pfad (Apple bietet keine PWA-URL-Routing-API), aber das Rezept landet trotzdem in der App – Safari und PWA teilen sich denselben Speicher',where:'Manifest: handle_links + launch_handler'},
    {icon:'🌐',text:'Eine Funktion für alles: Mahlzeiten, Lebensmittel und Rezepte teilen jetzt über einen einzigen Code-Pfad. Eigene Lebensmittel können erstmals geteilt und importiert werden – per Link wie Rezepte',where:'Bibliothek + Eintragsmenü + Mahlzeit-Header'},
    {icon:'📥',text:'Import-Dialog erkennt automatisch was kommt: Rezept, Lebensmittel oder ganze Mahlzeit – mit passender Vorschau (Zutaten, Nährwerte, Anzahl Einträge). Bei Mahlzeiten wählst du das Ziel (Frühstück/Mittag/Abend/Snack)',where:'Geteilten Link öffnen → Bestätigungs-Dialog'},
  ]},
  {v:'0.138',items:[
    {icon:'🔗',text:'Rezepte teilen jetzt per Link statt Code: 📤 öffnet das System-Share-Sheet (WhatsApp, Mail, Signal, …). Empfänger tippt den Link an → Rezept-Vorschau mit Zutaten und Kalorien → ein Tap zum Importieren. Funktioniert auf iOS und Android. Code-Eingabefeld bleibt als Fallback erhalten und akzeptiert sowohl Link als auch alten Code',where:'Bibliothek → Rezept → 📤 oder Rezept bearbeiten → „Rezept teilen"'},
  ]},
  {v:'0.137',items:[
    {icon:'🚀',text:'iOS-Server-Decode komplett umgebaut: statt Claude Vision (KI, teuer) läuft jetzt ein dedizierter OSS-Decoder (OpenCV BarcodeDetector + pyzbar) auf Cloud Run als Primärpfad. Echter Strichcode-Decoder, kein KI-Bias, ~30–150 ms warm, dauerhaft kostenlos im Free-Tier. Vision bleibt nur als optionaler Fallback verkabelt (per Env-Flag aktivierbar)',where:'Barcode-Tab'},
  ]},
  {v:'0.136',items:[
    {icon:'📸',text:'Barcode: „Foto aufnehmen"-Knopf jetzt immer sichtbar als Plan B. Hochauflösendes Foto wird durch alle Decoder geschickt: zxing-wasm → zbar-wasm → ZXing-JS → Claude Vision. Foto hat ~5× mehr Pixel als Live-Stream-Frame – schafft auch Codes ohne Klartext-Ziffern (z.B. Rügenwalder)',where:'Barcode-Tab'},
  ]},
  {v:'0.135',items:[
    {icon:'📝',text:'Barcode: „Code manuell eingeben"-Knopf als Notnagel wenn die Decoder versagen. Auf iPhone kannst du im Eingabefeld via long-press Apples Live Text nutzen – das liest EAN-Ziffern brilliant. Plus Schwarz-Weiß-Filter mit erhöhtem Kontrast vor jedem Decode (hilft bei reflektiven Verpackungen wie Joghurtbechern)',where:'Barcode-Tab'},
  ]},
  {v:'0.134',items:[
    {icon:'⏳',text:'Barcode: WASM-Module-Polling von 2s auf 15s erhöht – auf iOS Safari mit langsamer Verbindung kann esm.sh länger brauchen. Wenn JS-Fallback aktiv ist, werden trotzdem alle Decoder pro Frame geprüft. Debug-Label zeigt jetzt live, welche Engines aktiv sind',where:'Barcode-Tab'},
  ]},
  {v:'0.133',items:[
    {icon:'📷',text:'Barcode: zbar-wasm als zweiter lokaler Decoder (gleiche Library wie OpenFoodFacts-App), pro Frame parallel zu zxing-wasm – fängt Codes mit niedrigem Kontrast oder dünnen Strichen, wo ZXing aufgibt. Plus iOS Auto-Focus aktiviert + engerer Crop (70×35)',where:'Barcode-Tab'},
  ]},
  {v:'0.132',items:[
    {icon:'📐',text:'Barcode iOS: höhere Kamera-Auflösung erzwungen (ideal 1920×1080) – iOS Safari liefert sonst manchmal nur 480×640, was für Decode zu wenig ist. Debug-Label zeigt jetzt Stream-Auflösung',where:'Barcode-Tab'},
  ]},
  {v:'0.131',items:[
    {icon:'🛡️',text:'Barcode iOS: EAN-13-Prüfziffer + 2× identische Bestätigung gegen halluzinierte Codes von Claude Vision – falsche Codes landen nicht mehr im Lookup',where:'Barcode-Tab'},
  ]},
  {v:'0.130',items:[
    {icon:'📷',text:'Barcode: erkannter Code wird jetzt oben in der „Produkt nicht in der Datenbank"-Box angezeigt – damit sichtbar ist, dass der Scan funktioniert hat (auch wenn OpenFoodFacts das Produkt nicht kennt)',where:'Barcode-Tab'},
  ]},
  {v:'0.129',items:[
    {icon:'🔍',text:'Barcode-Diagnose: Debug-Label zeigt Claudes Roh-Antwort + Request-Zähler – damit sichtbar wird, was die KI tatsächlich erkennt (oder nicht)',where:'Barcode-Tab → Debug-Label unter dem Sucher'},
  ]},
  {v:'0.128',items:[
    {icon:'📷',text:'iOS Barcode-Scanner: Live-Frames laufen parallel an den Cloudflare-Worker und werden dort via Claude Haiku Vision dekodiert – Live-Sucher unverändert, aber endlich Treffer auf iPhone',where:'Barcode-Tab'},
  ]},
  {v:'0.127',items:[
    {icon:'📷',text:'Barcode-Scanner: zxing-wasm (C++/WebAssembly) ersetzt langsamen JS-Decoder – iOS Safari erkennt jetzt EAN-13 zuverlässig',where:'Barcode-Tab'},
  ]},
  {v:'0.126',items:[
    {icon:'📷',text:'Barcode-Scanner: Crop auf Sucher-Region + Downscale auf 800px – ZXing erkennt jetzt Codes statt am vollen 1080p-Bild zu scheitern',where:'Barcode-Tab'},
  ]},
  {v:'0.125',items:[
    {icon:'🔍',text:'Debug-Vorschau: kleines Bild zeigt was der Decoder sieht + Frame-Zähler + aktiver Pfad',where:'Barcode-Tab'},
  ]},
  {v:'0.124',items:[
    {icon:'📷',text:'iOS Barcode-Scanner: requestVideoFrameCallback + BarcodeDetector.getSupportedFormats() – zuverlässige Erkennung auf iPhone',where:'Barcode-Tab'},
  ]},
  {v:'0.123',items:[
    {icon:'📷',text:'iOS Barcode-Scanner: Canvas ans DOM gehängt – behebt leere Frames bei ZXing auf iPhone',where:'Barcode-Tab'},
  ]},
  {v:'0.122',items:[
    {icon:'📷',text:'iOS Barcode-Scanner: createImageBitmap behebt schwarze Frames – Live-Scan funktioniert jetzt auf iPhone',where:'Barcode-Tab'},
    {icon:'➕',text:'Barcode nicht gefunden → Produkt manuell eintragen (wird dauerhaft gespeichert)',where:'Barcode-Tab'},
  ]},
  {v:'0.121',items:[
    {icon:'📷',text:'Barcode-Scanner auf iPhone: ZXing-Live-Scan statt Foto-Fallback',where:'Mahlzeit → + → Barcode'},
  ]},
  {v:'0.120',items:[
    {icon:'🗂️',text:'Picker-Code in eigene Datei picker.js ausgelagert – Seite ~900 Zeilen schlanker',where:'Intern'},
  ]},
  {v:'0.119',items:[
    {icon:'☁️',text:'OneDrive Auto-Sync täglich beim App-Start (wenn verbunden)',where:'Automatisch im Hintergrund'},
    {icon:'🔄',text:'5 rotierende OneDrive-Slots (1→2→3→4→5→1…) – frühere Stände wählbar',where:'⚙️ → Daten → Autospeicher'},
    {icon:'📁',text:'OneDrive-Ordnerpfad frei wählbar',where:'⚙️ → Daten → OneDrive'},
  ]},
  {v:'0.118',items:[
    {icon:'🕹️',text:'Autospeicher – App speichert bei jedem Start automatisch; frühere Stände laden',where:'⚙️ → Daten → Autospeicher'},
    {icon:'☁️',text:'Täglicher Hinweis wenn OneDrive nicht verbunden',where:'Banner oben im Hauptbildschirm'},
  ]},
  {v:'0.117',items:[
    {icon:'☁️',text:'Export-Button speichert zuerst in OneDrive – lokaler Download als Fallback',where:'📤 Button oben rechts'},
  ]},
  {v:'0.116',items:[
    {icon:'🔑',text:'Proxy-Passwort: KI-Zugang per Passwort sichern – kein Token mehr im Code',where:'⚙️ → Daten → Proxy-Passwort'},
  ]},
  {v:'0.115',items:[
    {icon:'🔒',text:'KI-Anfragen laufen jetzt über einen geschützten Cloudflare Proxy statt direkt aus dem Browser',where:'Cloudflare Worker + sichere Secrets'},
  ]},
  {v:'0.114',items:[
    {icon:'☁️',text:'OneDrive Sync – Daten automatisch in Microsoft OneDrive sichern',where:'⚙️ → Daten → OneDrive verbinden'},
  ]},
  {v:'0.113',items:[
    {icon:'📚',text:'Bibliothek (Rezepte & Lebensmittel) jetzt in den Einstellungen',where:'⚙️ → Tab „📚 Bibliothek"'},
    {icon:'👆',text:'Rezept in Mahlzeit antippen: Bearbeiten, Teilen, Kochanleitung',where:'Rezept-Eintrag in der Hauptansicht antippen'},
    {icon:'📤',text:'Ganze Mahlzeit als Code teilen – andere können direkt importieren',where:'Mahlzeit-Header → 📤 Button'},
  ]},
  {v:'0.112',items:[
    {icon:'🔍',text:'Nährwerte pro Zutat aufklappbar – überall (Picker, Bearbeiten, Rezept-Editor)',where:'Zutat antippen → Emoji oder Name'},
  ]},
  {v:'0.111',items:[
    {icon:'📱',text:'Live-Barcode-Scanner auf iPhone/iPad (iOS 18.6.2+)',where:'+ → Barcode → Scanner starten'},
  ]},
  {v:'0.110',items:[
    {icon:'↕',text:'Mahlzeiten verschieben: Einträge per Knopf zwischen Mahlzeiten wechseln',where:'Eintrag antippen → „↕ Mahlzeit wechseln"'},
    {icon:'📤',text:'Rezept als Code teilen und einlösen (inkl. Kochanleitung)',where:'Bibliothek → Rezept → 📤 oder Rezept bearbeiten → „Rezept teilen"'},
    {icon:'📝',text:'Kochanleitung pro Rezept – Freitext, wird beim URL-Import automatisch erkannt',where:'Einstellungen → Rezept bearbeiten → Kochanleitung'},
    {icon:'➕',text:'Rezept aus allen Quellen erweitern: Chat, Foto, Barcode, Suche, Link',where:'Eintrag antippen → „+ Zutat hinzufügen"'},
    {icon:'📷',text:'Screenshot-Import verbessert: Tracking-Apps, Einkaufszettel, Übersichten',where:'+ → Foto → Bild auswählen'},
    {icon:'⚙️',text:'Einstellungen in übersichtliche Tabs aufgeteilt',where:'⚙️ oben rechts'},
  ]},
  {v:'0.109',items:[
    {icon:'🆕',text:'Automatischer Update-Hinweis beim App-Start',where:'Erscheint nach Update automatisch'},
    {icon:'📄',text:'Benutzerhandbuch aktualisiert',where:'❓ Hilfe'},
  ]},
  {v:'0.108',items:[
    {icon:'🔗',text:'Rezept-Import per Link direkt beim Eintragen',where:'+ drücken → Tab „🔗 Link"'},
  ]},
];
