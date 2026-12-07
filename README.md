# ¡Vamos! – Spanisch für unterwegs

Eine spielerische Lern-App für Reise-Spanisch, gemacht fürs Handy und Tablet.
Ziel: möglichst schnell echte Gespräche auf Reisen führen können.

## Was die App kann

- **10 Lernpfade für Reisesituationen**: Erste Begegnungen, Zahlen & Bezahlen,
  Café & Bar, Restaurant, Hotel, Unterwegs (Weg, Bus & Bahn, Taxi), Einkaufen,
  Smalltalk, Gesundheit & Notfall, Strand & Ausflüge. Insgesamt 32 Lektionen mit
  287 Wörtern und Sätzen.
- **Abwechslungsreiche Übungen**: Karteikarten, Auswahlaufgaben, Hörverstehen,
  Satzbau mit Wortkacheln, Tippen (mit Akzent-Tasten), Paare finden und
  Sprechübungen per Mikrofon, wo der Browser das unterstützt.
- **Gesprächssimulation** am Ende jeder Lektion: Du antwortest dem Kellner, der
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
  Gerät gespeichert, mit Sicherung/Import zum Übertragen auf ein anderes Gerät.
- **Tägliche Erinnerung** als wiederkehrender Kalendertermin (.ics).
- Aussprache wahlweise **Spanien** oder **Lateinamerika**.

## Auf Handy oder Tablet nutzen

Die App ist eine reine Web-App ohne Build-Schritt. Sie muss nur über **https**
ausgeliefert werden, z. B. über GitHub Pages:

1. Im Repository auf GitHub: **Settings → Pages**.
2. Unter „Build and deployment“: Source **Deploy from a branch**, Branch wählen
   (z. B. `main`), Ordner `/ (root)`, speichern.
3. Nach ein bis zwei Minuten ist die App unter
   `https://<benutzername>.github.io/<repository>/` erreichbar.

Hinweis: GitHub Pages für private Repositories braucht einen kostenpflichtigen
GitHub-Plan. Alternativ das Repository öffentlich machen oder einen anderen
statischen Hoster nutzen (z. B. Netlify oder Cloudflare Pages: Ordner hochladen,
fertig).

Danach auf dem Gerät installieren:

- **iPhone/iPad (Safari)**: Teilen → „Zum Home-Bildschirm“.
- **Android (Chrome)**: Menü → „App installieren“.

Lokal testen: im Projektordner `python3 -m http.server` starten und
`http://localhost:8000` öffnen.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `index.html` | Grundgerüst |
| `css/app.css` | Design (hell und dunkel, Handy und Tablet) |
| `js/content.js` | **Alle Lerninhalte** – Lernpfade, Lektionen, Vokabeln, Gespräche |
| `js/lesson.js` | Übungs-Engine (Übungstypen, Bewertung, Abschluss) |
| `js/store.js` | Fortschritt, Wiederholungsplan, XP, Serie, Abzeichen |
| `js/speech.js` | Sprachausgabe, Spracherkennung, Soundeffekte |
| `js/app.js` | Ansichten: Lernen, Wiederholen, Sprachführer, Profil, Onboarding |
| `sw.js` | Service Worker für Offline-Nutzung |

## Eigene Inhalte ergänzen

Neue Lektionen kommen in `js/content.js`. Eine Vokabel ist
`['spanisch', 'deutsch', 'Hinweis (optional)', ['weitere richtige Antworten']]`.
Ein Gespräch besteht aus Zeilen `['npc', spanisch, deutsch]` und
`['me', [richtig], [falsch], [falsch]]`; die erste Antwort ist immer die richtige
(die Reihenfolge wird beim Üben gemischt). `{name}` wird durch den Namen aus dem
Profil ersetzt.

Nach Änderungen an Dateien die Versionsnummer `CACHE` in `sw.js` erhöhen, damit
installierte Apps die neue Version laden.
