/* Inhalte des Foto-Coach iPhone 17 Pro.
   Mini-Markup in Texten: **fett**. Ein Text, der mit "?" beginnt, wird als
   unsicher / Annahme markiert angezeigt. */

const APP_VERSION = "1.0 · Dezember 2026";

/* ---------- Kamera-Hardware iPhone 17 Pro / 17 Pro Max (identisch) ---------- */
const LENSES = [
  {
    zoom: "0,5x", mm: 13, cam: "Ultraweitwinkel", mp: "48 MP", f: "f/2.2", fov: "120°", sensor: "1/2,55 Zoll",
    real: true,
    use: "Architektur, enge Räume, Landschaft mit starkem Vordergrund, Makro.",
    effect: "Übertreibt Abstände: Nahes wird riesig, Fernes schrumpft. Ohne Vordergrund wirkt das Bild leer.",
    limits: [
      "Kleiner Sensor, f/2.2: in Dämmerung und Innenräumen weich und verrauscht.",
      "Verzerrt an den Rändern. **Nie für Gesichter.**",
      "Kippt Gebäude, sobald du das iPhone neigst. Wasserwaage nutzen.",
      "Laut Tests von Notebookcheck kaum besser als beim Vorgänger, Ränder werden unscharf."
    ]
  },
  {
    zoom: "1x", mm: 24, cam: "Fusion-Hauptkamera", mp: "48 MP", f: "f/1.78", fov: "84°", sensor: "1/1,28 Zoll",
    real: true, best: true,
    use: "Alles. Klassische Landschaft, Straße, Innenraum, Gruppen, Nacht.",
    effect: "Moderater Weitwinkel, dynamisch, aber ohne auffällige Verzerrung.",
    limits: [
      "Mindestabstand etwa 15 bis 20 cm, darunter springt das iPhone aufs Ultraweitwinkel (Makro).",
      "?Mindestabstand vom 16 Pro übernommen, für das 17 Pro nicht separat belegt."
    ]
  },
  {
    zoom: "1,2x / 1,5x", mm: "28 / 35", cam: "Hauptkamera, Ausschnitt", mp: "24 MP", f: "f/1.78", fov: "75° / 63°",
    sensor: "wie Hauptkamera", real: false,
    use: "28 mm: Reportage, Street, Alltag. 35 mm: Umgebungsporträt, Reise.",
    effect: "Ruhiger als 24 mm, natürliche Proportionen. 35 mm kommt dem menschlichen Sehen nahe.",
    limits: [
      "Zu erreichen durch mehrfaches Tippen auf „1x“.",
      "?Auflösung 24 MP vom 16 Pro übernommen, Apple nennt für das 17 Pro keine Zahl."
    ]
  },
  {
    zoom: "2x", mm: 48, cam: "Hauptkamera, Ausschnitt", mp: "12 MP", f: "f/1.78", fov: "47°", sensor: "wie Hauptkamera",
    real: false,
    use: "Porträt, Details, Street mit Abstand. Standard im Porträtmodus.",
    effect: "Neutral, leicht verdichtet. Gesichter wirken natürlich. Volle Lichtstärke der Hauptkamera.",
    limits: [
      "Nur 12 MP, wenig Reserve zum Zuschneiden.",
      "Bei hellen Lichtquellen im Bild mehr Reflexe als bei 1x (GSMArena-Test)."
    ]
  },
  {
    zoom: "4x", mm: 100, cam: "Tetraprisma-Tele", mp: "48 MP", f: "f/2.8", fov: "ca. 24°", sensor: "1/2,55 Zoll",
    real: true,
    use: "Kopf-Schulter-Porträts, Berge, Ebenen im Dunst, Tiere, Sport von der Seitenlinie.",
    effect: "Staucht den Raum: Der Berg hinter dem Dorf wirkt riesig. Isoliert das Motiv, beruhigt den Hintergrund.",
    limits: [
      "Neu: 48 MP statt 12 MP beim 16 Pro, Sensor laut Apple 56 % größer. Bei Tageslicht klar besser.",
      "Bei wenig Licht trotzdem deutlich weicher und körniger als 1x.",
      "Mindestabstand ca. 85 cm (gemessen von GSMArena). Für Nahes untauglich.",
      "100 mm statt 120 mm: etwas weniger Reichweite, dafür bei Porträts leichter einzusetzen."
    ]
  },
  {
    zoom: "8x", mm: 200, cam: "Tele, Ausschnitt", mp: "12 MP", f: "f/2.8", fov: "ca. 12°", sensor: "wie Tele",
    real: false,
    use: "Weit entfernte Details: Gipfelkreuz, Kirchturm, Sonne oder Mond groß hinter einer Silhouette.",
    effect: "Starke Kompression, sehr enger Ausschnitt.",
    limits: [
      "Apple nennt es „optische Qualität“, es ist aber ein 12-MP-Ausschnitt aus dem Tele-Sensor.",
      "Tests sehen kaum Vorteile gegenüber dem 16 Pro, Details wirken teils künstlich nachgeschärft.",
      "Nur bei gutem Licht und mit Auflage. Jedes Zittern wird verachtfacht."
    ]
  }
];

/* ---------- Situationen (Finder) ---------- */
const SITUATIONS = [
  {
    id: "landschaft", icon: "🏞️", title: "Landschaft bei Tag", motiv: "landschaft", licht: ["tag"],
    short: "24 mm, HEIF Max, Vordergrund suchen",
    lens: "24 mm Standard. 13 mm nur mit starkem Vordergrund. 100 mm für Berge und Ebenen.",
    format: "HEIF Max (48 MP)",
    exposure: "Auf den hellsten wichtigen Bereich tippen (meist Himmel).",
    style: "Standard oder Natürlich, Ton −25, Farbe +10",
    settings: [
      "Raster und Wasserwaage an, Horizont gerade.",
      "Live Photo an, falls Wasser oder Wolken im Bild sind.",
      "48 MP gibt es jetzt auch bei 0,5x und 4x, also bei allen drei echten Kameras."
    ],
    design: [
      "**Drei Ebenen:** Vordergrund, Mittelgrund, Hintergrund erzeugen Tiefe.",
      "**Horizont nie mittig.** Dramatischer Himmel: Horizont ins untere Drittel. Spannender Boden: ins obere.",
      "**Licht schlägt Motiv:** Erste und letzte Sonnenstunde. Mittags lieber Wald, Details oder Schwarz-Weiß.",
      "Das 4x-Tele macht aus der „netten Aussicht“ oft das stärkere Bild, weil es Ebenen staffelt."
    ],
    module: "Kurs Modul 5.1 und 6.4"
  },
  {
    id: "berge", icon: "🏔️", title: "Berge, Fernsicht, Dunst", motiv: "landschaft", licht: ["tag", "gold"],
    short: "4x Tele, Ebenen staffeln",
    lens: "100 mm (4x). Für einzelne Gipfel 200 mm (8x), nur mit Auflage.",
    format: "HEIF Max (48 MP), bei Gegenlicht ProRAW Max",
    exposure: "Auf den hellen Himmel über dem Grat tippen, Belichtung −0,3 bis −0,7.",
    style: "Dramatisch (Palette 50–70) bei Wolken, sonst Natürlich, Ton −25",
    settings: [
      "Ellbogen an den Körper oder iPhone auflegen. Am Bildschirm auslösen, nicht kräftig auf die Kamerasteuerung drücken.",
      "Bei Dunst Ton etwas absenken, sonst wirkt die Ferne milchig."
    ],
    design: [
      "Hintereinanderliegende Bergketten mit dem Tele staffeln. Dunst trennt die Ebenen.",
      "Eine Person oder Hütte klein im Bild zeigt die Dimension.",
      "Serpentinen von oben mit dem Tele: S-Kurven wirken elegant."
    ],
    module: "Kurs Modul 2.5 und 6.4"
  },
  {
    id: "sonnenuntergang", icon: "🌅", title: "Sonnenauf- und -untergang", motiv: "landschaft", licht: ["gold", "gegenlicht"],
    short: "Auf den Himmel tippen, −0,7 bis −1,3",
    lens: "24 mm für Weite. 100 oder 200 mm für eine große Sonne hinter Bäumen oder Silhouetten.",
    format: "ProRAW Max (großer Kontrast)",
    exposure: "Auf den Himmel neben der Sonne tippen, sperren, Belichtung −0,7 bis −1,3.",
    style: "Bei ProRAW keine Stile. Bei HEIF: Standard, Ton −25",
    settings: [
      "Linse putzen, sonst Lichthöfe und Schlieren.",
      "Sonne halb hinter einer Kante verstecken: gibt einen Sonnenstern und verhindert Überstrahlen.",
      "Grüner Lichtpunkt gegenüber der Sonne? Kamera minimal kippen."
    ],
    design: [
      "Entscheide: Silhouette oder Zeichnung im Vordergrund. Beides gleichzeitig klappt selten.",
      "Nach Sonnenuntergang 20 Minuten bleiben, oft kommt das beste Licht danach.",
      "Komplementärkontrast Orange gegen Blau suchen."
    ],
    module: "Kurs Modul 3.2 und 3.3"
  },
  {
    id: "wasser", icon: "💧", title: "Fließendes Wasser, Wolken (Langzeit)", motiv: "landschaft", licht: ["tag", "gold"],
    short: "Live Photo, auflegen, Langzeitbelichtung",
    lens: "24 mm",
    format: "24 MP mit Live Photo",
    exposure: "Normal, bei hellem Wasser −0,3.",
    style: "Still oder Natürlich",
    settings: [
      "Live Photo muss beim Auslösen an sein (Symbol gelb).",
      "iPhone absolut ruhig: auf Stein oder Geländer legen, besser Stativ. Selbstauslöser 3 s.",
      "Danach in Fotos: Bild öffnen, oben auf **Live** tippen, **Langzeitbelichtung** wählen."
    ],
    design: [
      "Bach, Wasserfall, Brandung, Autoscheinwerfer, ziehende Wolken.",
      "Klappt am besten bei bedecktem Himmel oder im Schatten.",
      "Ist alles weich, war das iPhone nicht ruhig genug. Nochmal mit besserer Auflage."
    ],
    module: "Kurs Modul 5.1"
  },
  {
    id: "portraet", icon: "🙂", title: "Porträt", motiv: "menschen", licht: ["tag", "schatten"],
    short: "2x oder 4x, weiches Licht, Augenhöhe",
    lens: "48 mm (2x) als Allround-Porträt. 100 mm (4x) für Kopf und Schulter mit ruhigem Hintergrund, nur bei gutem Licht.",
    format: "24 MP",
    exposure: "Aufs vordere Auge tippen. Bei Gegenlicht +0,3 bis +0,7.",
    style: "Bernstein (helle Haut) oder Gold (dunklere Haut), Ton −15 bis −25, Palette 50–70",
    settings: [
      "**Porträts im Fotomodus** an: Unschärfe und Fokus später in Fotos änderbar.",
      "Unschärfe später auf **f/2.8 bis f/4** stellen, das sieht am natürlichsten aus.",
      "Tele-Mindestabstand ca. 85 cm. Ist die Person näher, nimm 2x.",
      "Die Hauptkamera macht Hauttöne laut GSMArena manchmal zu warm. Dann Palette runter oder Stil Neutral."
    ],
    design: [
      "**Augenhöhe**, bei Kindern in die Hocke.",
      "**Weiches Licht:** Schatten eines Hauses, bedeckter Himmel, Fenster von der Seite.",
      "**Hintergrund prüfen:** Kein Mast, der aus dem Kopf wächst. Zwei Schritte zur Seite.",
      "Reden statt posieren lassen, während des Gesprächs auslösen. Serie hilft."
    ],
    module: "Kurs Modul 5.2"
  },
  {
    id: "umgebung", icon: "👨‍👩‍👧", title: "Gruppe, Umgebungsporträt", motiv: "menschen", licht: ["tag", "schatten", "innen"],
    short: "24–35 mm, niemand am Bildrand",
    lens: "24, 28 oder 35 mm (mehrfach auf 1x tippen). Nie 13 mm für Gesichter.",
    format: "24 MP",
    exposure: "Auf ein Gesicht in der Mitte tippen.",
    style: "Setup C (Bernstein/Roségold) oder Natürlich",
    settings: [
      "Alle Köpfe etwa gleich weit vom iPhone entfernt, sonst wird der Rand verzerrt.",
      "Serie machen: Irgendwer blinzelt immer.",
      "Gruppen-Selfie: Die 18-MP-Frontkamera (Center Stage) kann Querformat aufnehmen, auch wenn du das iPhone hochkant hältst."
    ],
    design: [
      "Mensch mit Umfeld: Werkstatt, Vereinsheim, Rennrad am Pass, Festzelt.",
      "Nicht zu nah ran, sonst wirken Nasen und Stirn zu groß.",
      "Gruppe auf Treppe oder Bank staffeln, dann sind alle Gesichter sichtbar."
    ],
    module: "Kurs Modul 5.2"
  },
  {
    id: "gegenlicht", icon: "🌤️", title: "Starkes Gegenlicht", motiv: "beides", licht: ["gegenlicht"],
    short: "Silhouette (−1,5) oder Gesicht hell (+0,7)",
    lens: "24 mm oder 2x",
    format: "ProRAW Max",
    exposure: "Silhouette: auf den Himmel tippen, −1,0 bis −2,0. Zeichnung im Gesicht: aufs Gesicht tippen, +0,3 bis +1,0.",
    style: "Bei HEIF: Standard, Ton −15",
    settings: [
      "Smart HDR lässt sich nicht abschalten. Gesichter bekommen im Gegenlicht oft einen grauen Schleier, in Fotos Schwarzpunkt +10.",
      "Hand oder Schatten übers Objektiv, wenn die Sonne knapp außerhalb steht."
    ],
    design: [
      "Klare Umrisse wählen: Profil, Fahrrad, Baum. Nichts überlappt.",
      "Haarlicht: Sonne hinter der Person, aufs Gesicht belichten."
    ],
    module: "Kurs Modul 3.3"
  },
  {
    id: "mittag", icon: "☀️", title: "Harte Mittagssonne", motiv: "beides", licht: ["tag"],
    short: "Schatten suchen oder grafisch in S/W",
    lens: "Menschen: 2x im Schatten. Landschaft: 4x-Details.",
    format: "24 MP",
    exposure: "−0,3 bis −0,7 für grafische Schatten.",
    style: "S/W hart oder Dramatisch, Ton −50",
    settings: [
      "Menschen in den Schatten eines Gebäudes oder Baums stellen.",
      "Oder Sonne in den Rücken der Person, aufs Gesicht belichten."
    ],
    design: [
      "Harte Schatten als Gestaltungsmittel nutzen: Linien, Muster.",
      "Für weite Landschaften lohnt das Warten auf den Nachmittag."
    ],
    module: "Kurs Modul 3.3 und 4.7"
  },
  {
    id: "blaue-stunde", icon: "🌆", title: "Blaue Stunde, Stadt", motiv: "landschaft", licht: ["daemmerung"],
    short: "20–40 min nach Sonnenuntergang, −0,3 bis −0,7",
    lens: "24 mm. 2x geht noch gut.",
    format: "24 MP oder ProRAW",
    exposure: "−0,3 bis −0,7, damit das Blau satt bleibt.",
    style: "Standard, Ton −30",
    settings: [
      "Nachtmodus meist kurz (1–3 s) oder gar nicht nötig.",
      "Linse putzen."
    ],
    design: [
      "Beste Zeit für Städte: Himmel und Lichter sind ähnlich hell.",
      "Beleuchtete Fassaden und Spiegelungen auf nassem Pflaster suchen."
    ],
    module: "Kurs Modul 5.3"
  },
  {
    id: "nacht", icon: "🌃", title: "Nacht, Stadt, Fest", motiv: "beides", licht: ["nacht"],
    short: "1x, −1,0, Nachtmodus kurz",
    lens: "24 mm (1x) ist nachts die einzige wirklich gute Wahl. 2x geht. 0,5x und 4x nur mit Auflage.",
    format: "24 MP HEIF",
    exposure: "−0,7 bis −1,3 als Start. Auf eine helle Stelle tippen.",
    style: "Ton −30 bis −50",
    settings: [
      "Nachtmodus: gelbes Mond-Symbol antippen, Zeit eher verkürzen (1–2 s). Max nur auf Stativ.",
      "Blitz aus. Linse putzen, wirklich.",
      "Bei gut beleuchteten Plätzen Nachtmodus ganz aus, das wirkt natürlicher.",
      "Danach die Belichtungskorrektur zurücksetzen, falls „Einstellungen beibehalten“ an ist.",
      "?48 MP gibt es nachts vermutlich nicht (beim 16 Pro speichert das iPhone dann 12 MP). Für das 17 Pro nicht separat belegt."
    ],
    design: [
      "Lichtinseln suchen: Schaufenster, Laternen, Fahrgeschäfte.",
      "Lichtquellen nicht in die Bildmitte, sonst grüne Geisterflecken.",
      "Schwarz darf schwarz bleiben."
    ],
    module: "Kurs Modul 3.2 und 5.3"
  },
  {
    id: "sterne", icon: "✨", title: "Sterne, Nachtlandschaft", motiv: "landschaft", licht: ["nacht"],
    short: "Stativ, Nachtmodus bis 30 s",
    lens: "24 mm",
    format: "24 MP oder ProRAW",
    exposure: "Auf Stativ Nachtmodus auf Max (bis 30 s). Belichtung −0,3 bis −0,7.",
    style: "Ton −30, Stil Standard",
    settings: [
      "Stativ ist Pflicht. Das iPhone erkennt es und bietet längere Zeiten an.",
      "Selbstauslöser 3 s, damit das Antippen nicht wackelt.",
      "Dunklen Ort suchen, Display-Helligkeit runter."
    ],
    design: [
      "Silhouette eines Baums oder Gipfels im Vordergrund.",
      "Horizont tief, viel Himmel."
    ],
    module: "Kurs Modul 5.3"
  },
  {
    id: "innen", icon: "🏠", title: "Innenraum, Kerzenlicht", motiv: "beides", licht: ["innen"],
    short: "1x, Fensterlicht, Stimmung erhalten",
    lens: "24 mm. Enge Räume 13 mm, aber exakt waagerecht halten.",
    format: "24 MP",
    exposure: "−0,7 bis −1,0, damit es gemütlich bleibt.",
    style: "Gemütlich, Palette 50",
    settings: [
      "Tele drinnen meiden: wird weich und verrauscht.",
      "Mischlicht (Neon und Glühbirne)? Schwarz-Weiß probieren."
    ],
    design: [
      "Menschen ans Fenster stellen, Licht von der Seite.",
      "Kerzen und Lampen als Lichtinseln ins Bild nehmen."
    ],
    module: "Kurs Modul 3.2 und 4.6"
  },
  {
    id: "action", icon: "🚴", title: "Action, Radsport", motiv: "menschen", licht: ["tag"],
    short: "Serie, vorfokussieren, Nachtmodus aus",
    lens: "24 mm nah. 2x als Kompromiss. 4x von der Seitenlinie, nur bei Tageslicht.",
    format: "24 MP HEIF, nie ProRAW",
    exposure: "Fokus und Belichtung vorab auf den Punkt sperren, an dem die Action passiert.",
    style: "Leuchtend (Palette 50) oder Standard",
    settings: [
      "Serie: Auslöser antippen und nach links ziehen. Oder Lauter-Taste für Serien einstellen.",
      "**Nachtmodus aus**, sonst wird jede Bewegung zum Wischer.",
      "Verschlusszeit lässt sich in der Apple-Kamera nicht einstellen. Mitzieher nur mit Halide oder Lightroom (1/30 bis 1/60 s)."
    ],
    design: [
      "Raum in Fahrtrichtung lassen.",
      "Fahrer schräg von vorn fotografieren, nicht quer: wird schärfer.",
      "Am Berg von oben in die Kehre mit 4x, die Fahrer wirken aufgereiht.",
      "Serie früh starten, 10 bis 20 m vorher."
    ],
    module: "Kurs Modul 5.4"
  },
  {
    id: "makro", icon: "🌼", title: "Makro, Blüten, Details", motiv: "landschaft", licht: ["tag", "schatten"],
    short: "Makro an, 4–8 cm, Licht von der Seite",
    lens: "Makro nutzt immer das Ultraweitwinkel (48 MP). Für Blüten aus Abstand: 4x-Tele ab ca. 85 cm.",
    format: "HEIF Max (48 MP)",
    exposure: "Genau auf den Punkt tippen, der scharf sein soll.",
    style: "Standard oder Ätherisch (Palette 40)",
    settings: [
      "**Makro-Steuerung** an (Einstellungen > Kamera). Blumen-Symbol gelb = Makro aktiv.",
      "Bester Abstand 4 bis 8 cm. Lieber weiter weg und mit 48 MP zuschneiden.",
      "Bei Wind: Serie, das schärfste Bild behalten."
    ],
    design: [
      "Eigenschatten vermeiden: Licht von der Seite, nicht über deine Schulter.",
      "Bedeckter Himmel ist ideal.",
      "Ruhiger, weit entfernter Hintergrund wird zu weicher Farbe."
    ],
    module: "Kurs Modul 5.5"
  },
  {
    id: "schnee", icon: "❄️", title: "Schnee, heller Strand", motiv: "landschaft", licht: ["tag"],
    short: "Belichtung +0,3 bis +0,7",
    lens: "24 mm",
    format: "24 MP oder HEIF Max",
    exposure: "+0,3 bis +0,7. Die Automatik macht Schnee sonst grau.",
    style: "Hell oder Kaltrosa, Palette 50",
    settings: [
      "Akku warm halten (Innentasche), Kälte leert ihn schnell.",
      "Sonnenbrille ab, wenn du die Belichtung am Display beurteilst."
    ],
    design: [
      "Negativraum: ein Baum, eine Spur, eine Person in viel Weiß.",
      "Seitenlicht zeigt die Struktur im Schnee."
    ],
    module: "Kurs Modul 3.2 und 6.5"
  }
];

const MOTIV_FILTER = [
  { id: "alle", label: "Alle" },
  { id: "landschaft", label: "Landschaft" },
  { id: "menschen", label: "Menschen" }
];
const LICHT_FILTER = [
  { id: "alle", label: "Jedes Licht" },
  { id: "tag", label: "Tag" },
  { id: "gold", label: "Goldene Stunde" },
  { id: "gegenlicht", label: "Gegenlicht" },
  { id: "schatten", label: "Schatten/bedeckt" },
  { id: "daemmerung", label: "Dämmerung" },
  { id: "nacht", label: "Nacht" },
  { id: "innen", label: "Innen" }
];

/* ---------- Einstellungen / Nachschlagen ---------- */
const SETUP = [
  {
    id: "ersteinrichtung", title: "Ersteinrichtung in 10 Minuten",
    intro: "Alles unter **Einstellungen > Kamera**. Einmal machen, dann nie wieder.",
    checklist: [
      "Formate > Kameraaufnahme: **Hohe Effizienz** (HEIF). Nur dann lassen sich Stile später ändern.",
      "Formate > Fotomodus: **24 MP** als Alltag.",
      "Formate > **ProRAW und Auflösungssteuerung** an, Pro-Standard: **HEIF Max**. Dann schaltest du oben in der Kamera pro Foto zwischen 24 MP, HEIF Max und RAW.",
      "**Raster** an, **Wasserwaage** an.",
      "**Außerhalb des Rahmens anzeigen** an.",
      "**Objektivkorrektur** an.",
      "**Porträts im Fotomodus** an.",
      "**Makro-Steuerung** an.",
      "Einstellungen beibehalten: **Kameramodus**, **Kreative Steuerung**, **Live Photo**, **Makro-Steuerung** an. **ProRAW und Auflösungssteuerung** aus, sonst fotografierst du tagelang versehentlich RAW.",
      "Fusion-Kamera: Standard-Brennweite festlegen (24, 28 oder 35 mm). Wer viel Menschen fotografiert, probiert 28 mm.",
      "?Menüpfade aus dem 16-Pro-Kurs (iOS 26/27). Beim 17 Pro sollten sie gleich heißen, ich habe es nicht an einem Gerät geprüft."
    ]
  },
  {
    id: "kamerasteuerung", title: "Kamerasteuerung (Taste rechts)",
    intro: "Kräftig drücken = auslösen. Leicht drücken = Regler. Wischen = verstellen. Regler laut Apple: Belichtung, Tiefe, Zoom, Kameras, Stile, Ton.",
    checklist: [
      "Einstellungen > Kamera > Kamerasteuerung: **Anpassungen der Kamera** an.",
      "**Fokus und Belichtung beibehalten** an: leichter Druck sperrt wie ein halb gedrückter Auslöser.",
      "Reihenfolge: **Belichtung, Kameras, Ton, Stile**. Zoom und Tiefe ausblenden.",
      "Bei 4x, 8x und nachts lieber am Bildschirm auslösen. Der kräftige Druck verreißt das Bild."
    ]
  },
  {
    id: "formate", title: "Formate: wann was",
    table: {
      head: ["Format", "Wann"],
      rows: [
        ["**24 MP HEIF**", "Alltag, Menschen, Action, Nacht. 90 % deiner Bilder."],
        ["**HEIF Max 48 MP**", "Landschaft, Details, Makro, wenn du zuschneiden willst. Jetzt bei 0,5x, 1x und 4x."],
        ["**ProRAW Max**", "Extreme Kontraste, Sonnenuntergang, Bilder für Lightroom. 50–80 MB pro Bild."],
        ["**12 MP (Ausschnitte)**", "2x und 8x liefern immer 12 MP. Nachts fasst das iPhone Pixel zusammen."]
      ]
    },
    note: "Merksatz: 24 MP für Momente, HEIF Max für Details, ProRAW für Bilder, die du bearbeiten willst."
  },
  {
    id: "belichtung", title: "Belichtungskorrektur: Startwerte",
    intro: "Antippen sagt dem iPhone, **wo** es misst. Die Korrektur (±-Symbol oder Kamerasteuerung) sagt, **wie hell**. Bereich −2,0 bis +2,0.",
    table: {
      head: ["Situation", "Korrektur"],
      rows: [
        ["Sonnenuntergang", "−0,7 bis −1,3"],
        ["Blaue Stunde", "−0,3 bis −0,7"],
        ["Stadt bei Nacht", "−0,7 bis −1,7"],
        ["Kerzen, Bar, Festzelt", "−0,7 bis −1,0"],
        ["Schnee, heller Strand", "+0,3 bis +0,7"],
        ["Gegenlicht-Porträt", "+0,3 bis +1,0"],
        ["Silhouette", "−1,0 bis −2,0"]
      ]
    },
    note: "AE/AF-Sperre: Finger eine Sekunde auf die Stelle halten, bis „AE/AF-Sperre“ erscheint."
  },
  {
    id: "stile", title: "Fotografische Stile: drei Setups",
    intro: "Stile wirken beim Entwickeln, getrennt für Haut, Himmel und Schatten. Mit HEIF jederzeit in Fotos änderbar, mit ProRAW nicht verfügbar. **Ton** ist der Kontrastregler, **Palette** die Stärke.",
    table: {
      head: ["Setup", "Werte"],
      rows: [
        ["**A Landschaft, Reise**", "Standard oder Natürlich, Ton −25, Farbe +10"],
        ["**B Street, kontrastreich**", "Dramatisch oder Neutral, Ton −50 bis −70, Farbe −20 bis −30, Palette 60–80"],
        ["**C Warme Porträts**", "Bernstein / Gold / Roségold, Ton −15 bis −25, Farbe 0 bis +10, Palette 50–70"]
      ]
    },
    note: "Tipp: Mit Setup A fotografieren, Stimmungen später in Fotos durchprobieren. Eine Stimmung pro Serie."
  },
  {
    id: "nachbearbeitung", title: "Fotos-App: 5 Schritte",
    intro: "Bearbeiten tippen. Reihenfolge einhalten, sonst drehst du doppelt.",
    checklist: [
      "**Zuschnitt:** Horizont gerade, stürzende Linien (Vertikal), Seitenverhältnis (4:5 / 3:4 Instagram).",
      "**Licht:** Belichtung ±10–20, Kontrast +10–20, **Schwarzpunkt +5–15** gegen den grauen HDR-Schleier.",
      "**Lichter/Schatten:** Lichter −20 bis −50 für Wolken. Schatten nur moderat.",
      "**Farbe:** Erst Stil prüfen, dann Lebendigkeit statt Sättigung. Wenn es gut aussieht: 10 zurück.",
      "**Details:** Schärfe 0–15, Definition +10–30 (Landschaft), Rauschreduzierung bei Nacht +10–30.",
      "Bonus: **Bereinigen** für kleine Störer. Mehrere Bilder: Bearbeitungen kopieren und einsetzen."
    ]
  },
  {
    id: "komposition", title: "Komposition: 8 Werkzeuge",
    checklist: [
      "**Drittel-Regel:** Motiv und Horizont auf die Rasterlinien.",
      "**Führende Linien** aus einer Ecke aufs Motiv zu.",
      "**Vordergrund** gibt Tiefe, vor allem bei 13 mm.",
      "**Rahmen im Bild:** Fenster, Torbogen, Äste.",
      "**Negativraum:** kleines Motiv, viel Himmel oder Schnee.",
      "**Perspektive:** iPhone auf den Kopf drehen, dann ist die Linse knapp über dem Boden.",
      "**Aufräumen:** Ränder und Hintergrund prüfen.",
      "**Licht zuerst:** Seitenlicht ist plastisch, Gegenlicht stimmungsvoll, Mittagslicht hart."
    ]
  },
  {
    id: "grenzen", title: "Was das 17 Pro nicht kann",
    checklist: [
      "**Keine manuelle Verschlusszeit, kein ISO, kein Weißabgleich** in der Apple-Kamera. Die Pro-Steuerelemente aus iOS 27 sind laut 9to5Mac dem iPhone 18 Pro vorbehalten. Lösung: Halide oder Lightroom Mobile.",
      "**Textur- und Körnungsregler** (Fotografische Stile 3) gibt es laut Borncity nur für Fotos vom 18 Pro.",
      "**Smart HDR** lässt sich nicht abschalten.",
      "**8x** ist ein Ausschnitt, kein echtes Objektiv."
    ]
  }
];

/* ---------- Touren-Checklisten ---------- */
const TOURS = [
  {
    id: "stadt", icon: "🏙️", title: "Städtetrip",
    groups: [
      { name: "Vorbereitung", items: [
        "Speicher prüfen: mindestens 20 GB frei (ProRAW frisst 50–80 MB pro Bild).",
        "Powerbank und Kabel einpacken.",
        "Zeiten für Sonnenuntergang und blaue Stunde nachschauen.",
        "Zwei, drei Aussichtspunkte für die blaue Stunde vormerken."
      ]},
      { name: "Einstellungen", items: [
        "24 MP HEIF als Standard, HEIF Max für Architektur.",
        "Stil Setup A, für Street-Serien Setup B (Ton −50, Farbe −20).",
        "Standard-Brennweite auf 28 mm stellen (Street-Look).",
        "Ortsdaten beim Teilen ausschalten (Teilen > Optionen)."
      ]},
      { name: "Unterwegs", items: [
        "Architektur: exakt waagerecht halten, Wasserwaage beachten.",
        "Details an Fassaden mit 4x herausholen.",
        "Menschen im Stadtbild: Fokus vorab sperren, warten, bis jemand durchs Licht läuft.",
        "Blaue Stunde: 20–40 min nach Sonnenuntergang, −0,3 bis −0,7.",
        "Nach Regen raus: Spiegelungen."
      ]},
      { name: "Danach", items: [
        "Belichtungskorrektur zurücksetzen.",
        "Serie mit einheitlichem Stil versehen (Bearbeitungen kopieren).",
        "Beste 10 Bilder in ein Album, Rest aussortieren."
      ]}
    ]
  },
  {
    id: "nacht", icon: "🌙", title: "Nachtfotografie",
    groups: [
      { name: "Vorbereitung", items: [
        "Kleines Stativ oder Klemmstativ einpacken.",
        "Brillentuch für die Linse.",
        "Akku voll, Powerbank mit. Nachtmodus und Kälte kosten Akku.",
        "Wetter: Nach Regen oder bei klarem Himmel rausgehen."
      ]},
      { name: "Einstellungen", items: [
        "24 MP HEIF, auf Stativ wahlweise ProRAW.",
        "Belichtung −1,0 als Startwert.",
        "Stil Ton −30 bis −50.",
        "Blitz aus.",
        "Selbstauslöser 3 s auf dem Stativ."
      ]},
      { name: "Unterwegs", items: [
        "Bei 1x bleiben. 4x und 0,5x nur auf Stativ.",
        "Nachtmodus bewusst kurz (1–2 s), Max nur auf Stativ.",
        "Auf helle Stellen tippen, nicht auf dunkle Flächen.",
        "Lichtquellen an den Bildrand, gegen grüne Geisterflecken.",
        "Fadenkreuz während der Aufnahme übereinander halten."
      ]},
      { name: "Danach", items: [
        "Belichtungskorrektur auf 0 zurücksetzen.",
        "In Fotos: Rauschreduzierung +10–30, Schwarzpunkt +10.",
        "Mit HDR-Anzeige aus prüfen, ob die Stimmung passt."
      ]}
    ]
  },
  {
    id: "wanderung", icon: "🥾", title: "Wanderung, Berge",
    groups: [
      { name: "Vorbereitung", items: [
        "Route so planen, dass du in der ersten oder letzten Sonnenstunde am schönsten Punkt bist.",
        "Speicher prüfen (HEIF Max 5–10 MB, ProRAW bis 80 MB pro Bild).",
        "Powerbank, Brillentuch, evtl. Mini-Stativ für Wasserfälle.",
        "Flugmodus spart Akku, Kamera funktioniert trotzdem."
      ]},
      { name: "Einstellungen", items: [
        "HEIF Max (48 MP) für Landschaft.",
        "Stil Setup A (Ton −25, Farbe +10).",
        "Live Photo an (Wasser, Wolken).",
        "Raster und Wasserwaage an."
      ]},
      { name: "Unterwegs", items: [
        "Mit 4x Bergketten staffeln, mit 24 mm Weite und Vordergrund.",
        "Wanderpartner klein in die Landschaft stellen: zeigt die Größe.",
        "Porträt am Gipfel: 2x, Sonne seitlich oder im Rücken, aufs Gesicht belichten.",
        "Bach oder Wasserfall: auflegen, Live Photo, später Langzeitbelichtung.",
        "Mittags: Details, Wald, Blüten statt Panorama."
      ]},
      { name: "Danach", items: [
        "Beste Bilder nach dem 5-Schritte-Workflow bearbeiten.",
        "Langzeitbelichtungen in Fotos erzeugen.",
        "Ortsdaten entfernen, bevor du öffentlich teilst."
      ]}
    ]
  },
  {
    id: "fest", icon: "🎡", title: "Fest, Veranstaltung",
    groups: [
      { name: "Vorbereitung", items: [
        "Akku voll, Powerbank mit.",
        "Speicher prüfen, Serien kosten Platz.",
        "Überlegen: Wen oder was will ich zeigen? Drei Motive vornehmen."
      ]},
      { name: "Einstellungen", items: [
        "24 MP HEIF.",
        "Stil Gemütlich (Palette 50) fürs Festzelt, Leuchtend für Fahrgeschäfte am Tag.",
        "Standard-Brennweite 28 oder 35 mm.",
        "Abends: Belichtung −0,7, Nachtmodus kurz."
      ]},
      { name: "Unterwegs", items: [
        "Menschen im Gespräch fotografieren, nicht nur gestellte Gruppen.",
        "Gruppen: 24–35 mm, niemand am Rand, Serie.",
        "Bewegung (Fahrgeschäfte, Tanz): Nachtmodus aus, Serie.",
        "Lichterketten und Fahrgeschäfte als Lichtinseln, Langzeit per Live Photo vom Geländer.",
        "Fragen, bevor du Fremde nah fotografierst."
      ]},
      { name: "Danach", items: [
        "Aussortieren, Serie im einheitlichen Stil.",
        "Für Zeitung oder Verein: Original in voller Größe über Cloud-Link schicken, nicht per WhatsApp.",
        "Belichtungskorrektur zurücksetzen."
      ]}
    ]
  }
];

/* ---------- Neu gegenüber dem 16 Pro ---------- */
const NEWS = [
  "**Tele jetzt 4x / 100 mm mit 48 MP** (16 Pro: 5x / 120 mm mit 12 MP). Sensor laut Apple 56 % größer. Dazu eine 8x-Stufe (200 mm) als 12-MP-Ausschnitt.",
  "**Alle drei Kameras mit 48 MP.** HEIF Max und ProRAW Max gibt es damit auch beim Tele.",
  "**Frontkamera 18 MP mit Center Stage:** quadratischer Sensor, Querformat-Selfie bei hochkant gehaltenem iPhone.",
  "**Hauptkamera und Ultraweitwinkel** bleiben auf dem Niveau des 16 Pro (24 mm f/1.78, 13 mm f/2.2).",
  "**Video:** ProRes RAW, Apple Log 2, 4K mit 120 fps. Für Fotografie nicht relevant.",
  "**Gehäuse:** Aluminium-Unibody, Ceramic Shield 2 vorne. 17 Pro 6,3 Zoll, 17 Pro Max 6,9 Zoll, Kameras identisch."
];

const UNSURE = [
  "Menüpfade und Bezeichnungen stammen aus dem 16-Pro-Kurs (iOS 26/27). Nicht an einem 17 Pro geprüft.",
  "28/35 mm liefern beim 17 Pro vermutlich 24 MP wie beim 16 Pro. Apple nennt keine Zahl.",
  "Dass Nachtaufnahmen nur mit 12 MP gespeichert werden, ist vom 16 Pro übernommen.",
  "Mindestabstand Tele (ca. 85 cm) ist ein Messwert von GSMArena, keine Apple-Angabe.",
  "Bildwinkel 4x und 8x habe ich aus der Brennweite berechnet (Diagonale, Kleinbild).",
  "Sensorgrößen in Zoll nennt Apple nicht. Sie stammen aus Notebookcheck und GSMArena.",
  "Die Praxiswerte (Belichtung, Ton, Regler) sind Startpunkte aus dem Kurs, keine festen Regeln."
];

const SOURCES = [
  ["Apple Support: iPhone 17 Pro Max, technische Daten", "https://support.apple.com/125091"],
  ["Notebookcheck: Test iPhone 17 Pro (Sensorgrößen, Bewertung)", "https://www.notebookcheck.com/Test-Apple-iPhone-17-Pro-Schneller-laenger-weiter-Reicht-das.1139984.0.html"],
  ["GSMArena: iPhone 17 Pro Review, Kamera", "https://m.gsmarena.com/apple_iphone_17_pro-review-2887p5.php"],
  ["AppleInsider: Kamera-App am iPhone 17 Pro meistern", "https://appleinsider.com/inside/iphone-17/tips/how-to-master-the-camera-app-on-iphone-17-pro-iphone-17-pro-max"],
  ["Moment: iPhone 17 Brennweiten erklärt", "https://shopmoment.com/articles/iphone-17-camera-lenses-explained"],
  ["9to5Mac: Neue Kamera-Funktionen in iOS 27", "https://9to5mac.com/2026/09/15/ios-27-gives-camera-app-on-iphone-three-powerful-new-features/"],
  ["Borncity: Textur- und Körnungsregler nur für neue iPhones", "https://borncity.com/news/ios-27-apple-beschraenkt-textur-und-koernungsregler-auf-neue-iphones/"],
  ["Grundlage: eigener Fotokurs iPhone 16 Pro (Module 1–7)", ""]
];
