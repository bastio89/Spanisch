# ¡Vamos! – Spanisch für Mexiko

Eine spielerische Lern-App für Reise-Spanisch mit Fokus auf **Mexiko**, gemacht
fürs Handy und Tablet. Ziel: möglichst schnell echte Gespräche auf der Reise
führen können.

**Online:** https://bastio89.github.io/Spanisch/ (nach dem Einrichten von
GitHub Pages, siehe unten)

## Was die App kann

- **10 Lernpfade für Reisesituationen in Mexiko**: Erste Begegnungen, Zahlen &
  Bezahlen (Pesos), Café & Taquería, Restaurant, Hotel, Unterwegs (Weg, Fernbus,
  Taxi & Flughafen), Mercado & Einkaufen, Smalltalk, Gesundheit & Notfall
  (Notruf 911), Strand & Ausflüge (Cenotes, Pyramiden). Insgesamt 32 Lektionen
  mit 295 Wörtern und Sätzen.
- **Mexikanisches Spanisch**: typische Wörter und Wendungen wie „¿Mande?“,
  „¡Qué padre!“, „Ahorita“, „jitomate“, „camión“, „regadera“, „camastro“, dazu
  Landeskunde-Tipps (Trinkgeld, Leitungswasser, sichere Taxis, Sargassum …).
- **Abwechslungsreiche Übungen**: Karteikarten, Auswahlaufgaben, Hörverstehen,
  Satzbau mit Wortkacheln, Tippen (mit Akzent-Tasten), Paare finden und
  Sprechübungen per Mikrofon, wo der Browser das unterstützt.
- **Gesprächssimulation** am Ende jeder Lektion: Du antwortest dem Taquero, der
  Rezeptionistin oder dem Taxifahrer, so wie es vor Ort passieren würde.
- **Vokabeltrainer mit Wiederholungsplan (Spaced Repetition)**: Gelernte Wörter
  werden nach 1 Tag, 3 Tagen, einer Woche usw. abgefragt. Fehler holen ein Wort
  wieder nach vorn, richtige Antworten verlängern den Abstand.
- **Motivation**: Tagesziel-Sonne, die mit deinen XP aufgeht, Tage-Serie, Level
  (von „Turista“ bis „Leyenda“), Bronze/Silber/Gold pro Lektion, Abzeichen und
  Reisepass-Stempel für jeden abgeschlossenen Pfad.
- **Sprachführer**: Alle Sätze durchsuchbar, mit Aussprache und Favoriten.
  Praktisch auf der Reise.
- **Offline nutzbar** und als App installierbar (PWA). Fortschritt wird auf dem
  Gerät gespeichert, zusätzlich Sicherung/Import als Datei.
- **Geräte-Sync** ohne Konto: Mit einem persönlichen Sync-Schlüssel lernst du auf
  Handy und Tablet mit demselben Stand (siehe unten).
- **Tägliche Erinnerung** als wiederkehrender Kalendertermin (.ics).
- Aussprache standardmäßig **mexikanisch**, umschaltbar auf Spanien.

## Auf GitHub Pages veröffentlichen

Die App ist eine reine Web-App ohne Build-Schritt. Sie muss nur über **https**
ausgeliefert werden – GitHub Pages ist dafür ideal (für öffentliche
Repositories kostenlos):

1. Im Repository auf GitHub: **Settings → Pages**.
2. Unter „Build and deployment“: Source **Deploy from a branch**, Branch `main`,
   Ordner `/ (root)`, **Save**.
3. Nach ein bis zwei Minuten ist die App unter
   **https://bastio89.github.io/Spanisch/** erreichbar. Den Status siehst du
   unter **Actions** („pages build and deployment“).

Danach auf dem Gerät installieren:

- **iPhone/iPad (Safari)**: Seite öffnen → Teilen-Symbol → „Zum Home-Bildschirm“.
- **Android (Chrome)**: Seite öffnen → Menü (⋮) → „App installieren“.

Lokal testen: im Projektordner `python3 -m http.server` starten und
`http://localhost:8000` öffnen.

## Geräte-Sync

Im Profil unter **Geräte-Sync** auf „Sync einschalten“ tippen. Die App zeigt einen
Sync-Schlüssel (24 Zeichen). Auf dem zweiten Gerät beim Start „Schon auf einem
anderen Gerät gelernt? Verbinden“ wählen oder im Profil „Ich habe schon einen
Sync-Schlüssel“ und den Schlüssel eingeben.

- Abgeglichen wird automatisch: kurz nach jeder Übung, beim Öffnen der App und wenn
  wieder Netz da ist. Offline lernt man normal weiter.
- Lernt man auf beiden Geräten, wird zusammengeführt: pro Wort gilt der zuletzt
  geübte Stand, Lektionen/Abzeichen/Statistik jeweils das Beste aus beiden.
  Zurücksetzen oder eine geladene Sicherung gilt für alle verbundenen Geräte.
- Speicherort ist das Supabase-Projekt „bitebudget“ (Tabelle `vamos_sync`). Die
  Tabelle ist für die Öffentlichkeit gesperrt; Zugriff gibt es nur über die
  Funktionen `vamos_pull`/`vamos_push` und nur mit dem passenden Schlüssel. In
  der Datenbank liegt nur ein Hash des Schlüssels.
- Der Supabase-Schlüssel in `js/sync.js` ist der öffentliche „publishable key“ und
  darf im Code stehen.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `index.html` | Grundgerüst |
| `css/app.css` | Design (hell und dunkel, Handy und Tablet) |
| `js/content.js` | **Alle Lerninhalte** – Lernpfade, Lektionen, Vokabeln, Gespräche |
| `js/lesson.js` | Übungs-Engine (Übungstypen, Bewertung, Abschluss) |
| `js/store.js` | Fortschritt, Wiederholungsplan, XP, Serie, Abzeichen |
| `js/speech.js` | Sprachausgabe, Spracherkennung, Soundeffekte |
| `js/sync.js` | Geräte-Sync über Supabase |
| `js/app.js` | Ansichten: Lernen, Wiederholen, Sprachführer, Profil, Onboarding |
| `sw.js` | Service Worker für Offline-Nutzung |
| `.nojekyll` | Sagt GitHub Pages, die Dateien unverändert auszuliefern |

## Eigene Inhalte ergänzen

Neue Lektionen kommen in `js/content.js`. Eine Vokabel ist
`['spanisch', 'deutsch', 'Hinweis (optional)', ['weitere richtige Antworten']]`.
Ein Gespräch besteht aus Zeilen `['npc', spanisch, deutsch]` und
`['me', [richtig], [falsch], [falsch]]`; die erste Antwort ist immer die richtige
(die Reihenfolge wird beim Üben gemischt). `{name}` wird durch den Namen aus dem
Profil ersetzt. Die `id` einer Lektion nicht mehr ändern, sobald jemand damit
gelernt hat – daran hängt der Fortschritt.

Nach Änderungen an Dateien die Versionsnummer `CACHE` in `sw.js` erhöhen, damit
installierte Apps die neue Version laden.
