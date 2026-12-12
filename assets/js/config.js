/* ==========================================================================
   EINSTELLUNGEN – diese Datei kann ohne Programmierkenntnisse gepflegt werden.
   Nach dem Speichern einfach die Website neu laden.
   ========================================================================== */

window.SITE_CONFIG = {

  /* Noch nicht bestätigte Angaben gelb hervorheben.
     Erst auf false setzen, wenn der Vorstand alles freigegeben hat. */
  markTodos: true,

  /* ---------- Gebetszeiten ----------
     Die Zeiten kommen live aus dem Gebetskalender der IGMG.
     20098 ist die Orts-Nummer von Hildesheim im IGMG-Kalender. */
  prayer: {
    igmgCityId: 20098,
    cityName: "Hildesheim",
    timeZone: "Europe/Berlin"
  },

  /* ---------- Freitagsgebet (Dschuma) ---------- */
  jumua: {
    // Beginn der Predigt (Chutba) – getrennt nach Winter- und Sommerzeit
    winter: "12:30",
    summer: "13:30",
    confirmed: true // bestätigt: Winterzeit 12:30, Sommerzeit eine Stunde später
  },

  /* ---------- Aktuelles / Ankündigungen ----------
     Neue Einträge einfach oben ergänzen (Anzeige in dieser Reihenfolge).
     Datum im Format JJJJ-MM-TT. Einträge, deren "until"-Datum vorbei ist,
     werden automatisch ausgeblendet. */
  news: [
    {
      date: "2027-02-08",
      until: "2027-03-10",
      tag: "Ramadan",
      title: "Ramadan 1448 beginnt voraussichtlich am 8. Februar 2027",
      text: "Jeden Abend gemeinsames Fastenbrechen (Iftar) und Teravih-Gebet in der Moschee. Das genaue Programm folgt rechtzeitig."
    },
    {
      date: "2026-12-05",
      until: "2027-02-28",
      tag: "Gemeinde",
      title: "Unsere Website ist online",
      text: "Gebetszeiten, Termine und Ansprechpartner der Ayasofya Moschee finden Sie ab sofort hier."
    },
    {
      date: "2026-10-03",
      until: "2027-01-15",
      tag: "Rückblick",
      title: "Tag der offenen Moschee 2026",
      text: "Danke an alle Gäste, die am 3. Oktober zu Führungen, Gesprächen und Tee in die Leunisstraße gekommen sind."
    }
  ],

  /* ---------- Spenden ---------- */
  donation: {
    accountHolder: "Islamischer Verein Hildesheim u. Umgebung e.V.",
    iban: "DE00 0000 0000 0000 0000 00",
    bic: "XXXXXXXXXXX",
    bank: "Name der Bank",
    reference: "Spende Neues Zuhause Senkingstraße",
    // Optionaler Fortschrittsbalken für das Umzugsprojekt (0 = ausblenden)
    goal: 0,
    raised: 0
  }
};
