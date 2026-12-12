# Website Ayasofya Moschee Hildesheim

Statische Website (reines HTML/CSS/JavaScript). Sie läuft auf jedem einfachen Webhosting, ohne Datenbank, ohne CMS und ohne Cookies.

**Gestaltung:** Die Seite ist wie ein Abreißkalender mit Gebetszeiten aufgebaut (*takvim yaprağı*). Die Startseite zeigt das heutige Kalenderblatt, und beim ersten Aufruf reißt das gestrige Blatt ab. Die Schriften (Barlow, Barlow Condensed) liegen selbst gehostet in `assets/fonts/`.

## Seiten

| Datei | Inhalt |
|---|---|
| `index.html` | Heutiges Kalenderblatt mit Live-Gebetszeiten, Freitagsgebet, Termine, Fotowand, Monatskalender |
| `ueber-uns.html` | Geschichte, Leitbild, IGMG-Zugehörigkeit, Ansprechpartner mit Fotoplätzen |
| `angebote.html` | Angebote, Wochenplan, Moscheeführungen mit Anfrageformular |
| `dialog.html` | Tag der offenen Moschee, Kooperationen |
| `neues-zuhause.html` | Umzugsprojekt Senkingstraße und Spendenkonto |
| `kontakt.html` | Adresse, Anfahrt, Parken, Ausstattung, Ansprechpartner, Formular |
| `impressum.html`, `datenschutz.html` | Rechtliche Pflichtseiten (Muster) |

## Gebetszeiten

Die Zeiten kommen live aus dem **Gebetskalender der IGMG** (Ort Hildesheim, Nummer `20098`). Abgerufen wird `https://www.igmg.org/wp-json/igmg-gebetszeiten/v1/month?city=20098&month=JJJJ-MM`.

- Das ist die Schnittstelle, die die IGMG-Website selbst benutzt. Eine offiziell dokumentierte Schnittstelle ist es nicht, sie kann sich also ändern. **Bitte die Nutzung mit der IGMG abstimmen.**
- Ist die Schnittstelle nicht erreichbar, zeigt die Seite einen Hinweis mit Link zum IGMG-Gebetskalender und einen Knopf zum erneuten Laden.
- Beim Abruf erhält die IGMG die IP-Adresse der Besucher. Das steht in der Datenschutzerklärung (Abschnitt 4).

## Pflege ohne Programmierkenntnisse

Was sich regelmäßig ändert, steht in **`assets/js/config.js`**:

- **Termine** (`news`): einen neuen Eintrag oben einfügen. Abgelaufene Einträge (`until`) verschwinden automatisch.
- **Freitagsgebet** (`jumua`): Uhrzeit für Winter- und Sommerzeit. Die Seite wählt automatisch die passende.
- **Spendenkonto** (`donation`): IBAN, BIC, Bank, optional ein Spendenziel.
- **Gelbe Markierungen** (`markTodos`): bleiben an, bis alles bestätigt ist.

## Fotos einsetzen

Jeder Fotoplatz ist ein `<figure class="photo">`. Um ihn zu füllen, ersetzt man den Inhalt von `<div class="photo-frame">` durch ein Bild:

```html
<div class="photo-frame" style="--ratio: 4 / 3"><img src="assets/img/gebetsraum.jpg" alt="Der Gebetsraum der Ayasofya Moschee"></div>
```

Fotos bitte vorher verkleinern (etwa 1600 px Breite, JPG oder WebP). Personen nur mit Einwilligung zeigen.

## Vor dem Livegang

1. Alle **gelb markierten** Angaben mit dem Vorstand klären und im HTML ersetzen (`<mark class="todo">…</mark>` entfernen). Danach in `config.js` `markTodos: false` setzen.
2. Die Nutzung der Gebetszeiten-Schnittstelle mit der IGMG abstimmen.
3. Impressum: exakter Vereinsname, Vorstand und Registernummer laut Vereinsregisterauszug.
4. Die Datenschutzerklärung an Hoster und E-Mail-Anbieter anpassen und rechtlich prüfen lassen.
5. Einen GiroCode für das Spendenkonto erzeugen und auf `neues-zuhause.html` einsetzen.
6. Eigene Fotos in die Fotoplätze einsetzen.
7. Das Google-Unternehmensprofil beanspruchen, die Öffnungszeiten korrigieren und die Website verlinken.
8. Beim Hochladen **nur** die HTML-Dateien und den Ordner `assets/` übertragen. Nicht hochladen: `.claude/`, `.impeccable/`, `PRODUCT.md`, `DESIGN.md`, `skills-lock.json`.

## Offene Fragen an den Verein

- Stimmen Namen und Funktionen: Imam Sinan Öztürk, Vorsitz Ertan Umuroglu, Sprecher Dr. Alexander Schmidt?
- Wann beginnt das Freitagsgebet im Winter und im Sommer?
- Soll das Projekt Senkingstraße mit Spendenaufruf schon öffentlich beworben werden?
- Zu welchen Zeiten finden Kurse, Unterricht, Jugend- und Frauengruppe statt?
- Soll die Seite nur auf Deutsch sein, oder auch auf Türkisch und Arabisch? Wer übersetzt?
- Welche Domain und welche E-Mail-Adressen sollen genutzt werden?
- Wer pflegt die Website nach dem Start?
