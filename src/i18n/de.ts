import type { CoreTranslationBundle } from './types';

export const de: CoreTranslationBundle = {
  code: 'de',
  languageName: 'Deutsch',
  changeLanguage: 'Sprache',
  modal: {
    kicker: 'Willkommen bei Bin There, Done That',
    title: 'Wähle deine Sprache',
    subtitle:
      'Wähle eine Sprache, um Mülltrennung zu lernen, unser 8-Bit-Öko-Abenteuer zu spielen und Freiwilligenprojekte in Indonesien zu entdecken.',
    continueBtn: 'Entdecken starten',
  },
  nav: {
    learn: 'Lernen',
    guide: 'Trennhilfe',
    game: 'Story-Spiel',
    volunteer: 'Engagieren',
    charities: 'Spenden',
    playStory: 'Spiel starten',
  },
  footer: {
    tagline: 'Kluge Mülltrennung & 8-Bit-Umweltbildung für Indonesien',
  },
  learn: {
    heroKicker: 'Bin There, Done That · Öko-Feldführer',
    heroTitle: 'Trenne Müll klug, lass Indonesien aufblühen',
    heroBody:
      'Jede kompostierte Bananenschale, jede für eine lokale Bank Sampah ausgespülte Flasche und jede sicher gelagerte Batterie schützt Indonesiens Flüsse, Wälder und Gemeinschaftsgärten. Erkunde unseren Pixel-Feldführer und starte ins 8-Bit-Öko-Abenteuer!',
    heroPrimaryCta: 'Pixel-Story-Spiel spielen',
    heroSecondaryCta: 'Freiwillig helfen in Indonesien',
    heroStats: ['4 Öko-Abfallströme', '8-Bit-Story in 5 Kapiteln', '11 lokale Initiativen'],
    heroSceneHeader: 'Indonesischer Öko-Dorfpark · 8-Bit-Szene',
    heroSceneTag: 'Bio- & Wertstofftonnen',
    natureImpact: {
      soil: {
        stat: '50 %+ Bioabfall',
        title: 'Gärten nähren, nicht Deponien',
        detail:
          'Über die Hälfte des indonesischen Hausmülls besteht aus organischen Küchenresten, die Gartenböden bereichern statt Deponie-Methan zu erzeugen.',
      },
      rivers: {
        stat: 'Saubere Flüsse',
        title: 'Gewässer klar fließen lassen',
        detail:
          'Trockenes Plastik zu trennen und Einwegtüten zu meiden verhindert, dass Müll bei Monsunregen in Kanäle, Flüsse und Korallenriffe gespült wird.',
      },
      forests: {
        stat: 'Weniger Frischfaser',
        title: 'Tropenwälder schützen',
        detail:
          'Bleiben Kartons und Hefte trocken und getrennt von nassen Essensresten, können lokale Müllbanken Papierfasern immer wieder recyceln.',
      },
      community: {
        stat: '10.000+ Müllbanken',
        title: 'Kreislaufdörfer stärken',
        detail:
          'Gemeinschaftliche Bank-Sampah-Gruppen in ganz Indonesien verwandeln saubere Wertstoffe in Nachbarschafts-Ersparnisse und grünere Parks.',
      },
    },
    guideKicker: '01. Pilah-Sampah-Trennstation',
    guideTitle: 'Die vier Öko-Tonnen im Alltag',
    guideSubtitle:
      'Klicke unten auf eine Pixel-Tonne, um zu sehen, was hineingehört, wie man Abfälle vorbereitet und wie Mülltrennung Rohstoffe in die Natur zurückführt.',
    breakdownPrefix: 'Abbauzeit',
    commonItemsHeading: 'Typische Alltagsgegenstände',
    prepStepsHeading: 'Kurz vorbereiten vor dem Trennen',
    breakdownLabel: 'Natürliche Abbauzeit',
    transformsLabel: 'Was daraus entsteht',
    whyMattersLabel: 'Warum diese Trennung zählt',
    categories: {
      organic: {
        name: 'Bioabfall (Organisch)',
        binLabel: 'Grüne Tonne',
        tagline: 'Natürliche Essensreste und Gartenabfälle, die dem Boden Nährstoffe zurückgeben.',
        decompositionTime: '2 Wochen – 3 Monate',
        examples: [
          'Obstschalen & Gemüsereste',
          'Kaffeesatz & lose Teeblätter',
          'Herabgefallenes Laub & kleine Zweige',
          'Übrig gebliebener Reis & Speisereste',
        ],
        prepSteps: [
          'Überschüssige Brühe oder Suppe vor dem Einwerfen abgießen.',
          'Gummibänder, Plastikfolien und Obstaufkleber vorher entfernen.',
          'Große Schalen kleiner schneiden, wenn du zu Hause oder im Biopori kompostierst.',
        ],
        whatItBecomes: 'Nährstoffreicher Gartenkompost, flüssiger Öko-Enzym-Reiniger oder Kompostfutter.',
        whyItMatters:
          'Bioabfall macht über die Hälfte des Hausmülls aus. Wer ihn von Deponien fernhält, senkt Methangas und hält Wertstoffe sauber und trocken.',
      },
      recyclable: {
        name: 'Wertstoffe (Recycelbar)',
        binLabel: 'Gelbe Tonne',
        tagline: 'Saubere Kunststoffe, Papier, Glas und Metalle für neue Produkte.',
        decompositionTime: '50 – 500 Jahre in der Natur',
        examples: [
          'PET-Getränkeflaschen & ausgespülte HDPE-Kanister',
          'Saubere Pappkartons & Schulhefte',
          'Aluminium-Getränkedosen & Weißblechdosen',
          'Glasflaschen & unbeschädigte Schraubgläser',
        ],
        prepSteps: [
          'Flaschen und Dosen vollständig leeren und kurz ausspülen, damit nichts riecht.',
          'Kurz trocknen lassen, Kartons flach falten und Plastikflaschen zusammendrücken.',
          'Saubere, sortierte Wertstoffe zu deiner lokalen Bank Sampah bringen.',
        ],
        whatItBecomes: 'Recyclingpapier, Polyesterfasern für Taschen, neue Aludosen und eingeschmolzenes Glas.',
        whyItMatters:
          'Saubere, trockene Wertstoffe haben in Müllbanken echten wirtschaftlichen Wert und senken den Bedarf an neuem Plastik und Holz enorm.',
      },
      b3: {
        name: 'Sondermüll (B3)',
        binLabel: 'Rote Sammelstelle',
        tagline: 'Giftige, brennbare oder chemische Stoffe, die niemals in den Hausmüll dürfen.',
        decompositionTime: 'Baut sich nie sicher ab',
        examples: [
          'Alte AA-/AAA-Batterien & Handy-Akkus',
          'Defekte Energiespar- & Leuchtstofflampen',
          'Abgelaufene Medikamente & Spraydosen',
          'Alte Ladegeräte, Kabel & Kleingeräte',
        ],
        prepSteps: [
          'Batterien und Elektroschrott trocken in einem verschlossenen Glas vor Sonne schützen.',
          'Metallpole gebrauchter Batterien mit Klebeband abkleben, um Funken zu vermeiden.',
          'An kommunalen B3-Sammelstellen, im Elektrohandel oder zertifizierten Müllbanken abgeben.',
        ],
        whatItBecomes: 'Sicher neutralisierte Chemikalien und rückgewonnene Metalle wie Zink, Kupfer und Lithium.',
        whyItMatters:
          'Schon eine einzige weggeworfene Batterie kann Quecksilber, Cadmium oder Blei in Boden und Grundwasser freisetzen.',
      },
      residual: {
        name: 'Restmüll (Residu)',
        binLabel: 'Graue Tonne',
        tagline: 'Verbundverpackungen oder verschmutzte Dinge, die derzeit nicht recycelbar sind.',
        decompositionTime: '100 – 450+ Jahre',
        examples: [
          'Mehrschichtige Kaffee- & Snack-Folienbeutel',
          'Fettiges Papier & benutzte Taschentücher',
          'Einwegwindeln & Hygieneartikel',
          'Styropor-Essensboxen & abgenutzte Schwämme',
        ],
        prepSteps: [
          'Restmüll getrennt halten, damit saubere Wertstoffe nicht verunreinigt werden.',
          'Hygieneabfälle sicher verpacken, bevor sie in die graue Tonne kommen.',
          'Beste Gewohnheit: Restmüll von Anfang an durch Nachfüllpackungen reduzieren.',
        ],
        whatItBecomes: 'Kontrollierte Deponierung oder Ersatzbrennstoff (RDF) in speziellen Anlagen.',
        whyItMatters:
          'Eine kleine Restmülltonne zeigt einen müllarmen Lebensstil – jede Mehrwegflasche und Stoffserviette spart hartnäckigen Verbundmüll.',
      },
    },
    sandboxKicker: '02. Interaktive Öko-Übung',
    sandboxTitle: 'Sortiere Müll & lass deinen Pixel-Garten wachsen',
    sortedLabel: 'Sortiert',
    resetLabel: 'Neu starten',
    sandboxBoxTitle: 'In welche Tonne gehört das?',
    itemCounter: (c, t) => `Teil ${c} / ${t}`,
    sandboxPrompt: 'Klicke unten auf die passende Pixel-Tonne:',
    sandboxEmptyHint: 'Wähle oben eine Pixel-Tonne, um deine Antwort und die Abbauzeit zu prüfen.',
    correctBinText: 'Super sortiert! Richtige Tonne!',
    wrongBinPrefix: 'Gehört eigentlich in',
    nextItemBtn: 'Nächstes Teil ▶',
    sandboxItems: {
      'banana-peel': {
        name: 'Bananenschale',
        tip: 'Ideal für Heimkompost oder Biopori-Löcher – zersetzt sich in nur 2–4 Wochen.',
        decomposeNote: '2–4 Wochen',
      },
      'pet-bottle': {
        name: 'Ausgespülte Wasserflasche',
        tip: 'Leeren, ausspülen und flachdrücken, damit die Bank Sampah das PET recyceln kann.',
        decomposeNote: '450 Jahre in der Natur',
      },
      'used-battery': {
        name: 'Alte AA-Batterie',
        tip: 'Enthält Schwermetalle! Pole abkleben und trocken im Glas für die B3-Box sammeln.',
        decomposeNote: 'Giftiges Auslaufrisiko',
      },
      'coffee-sachet': {
        name: 'Kaffee-Folienbeutel',
        tip: 'Plastik-Alu-Verbundschichten lassen sich kaum trennen. Lieber größere Nachfüllpacks kaufen.',
        decomposeNote: '300+ Jahre',
      },
      'cardboard-box': {
        name: 'Trockener Nudelkarton',
        tip: 'Flach falten und trocken halten – saubere Wellpappe lässt sich besonders leicht recyceln.',
        decomposeNote: '2 Monate (besser recyceln)',
      },
      'greasy-tissue': {
        name: 'Fettiges Papiertuch',
        tip: 'Öl zerstört Papierfasern beim Recycling, daher gehören verschmutzte Tücher in den Restmüll.',
        decomposeNote: '2–4 Wochen (nicht recycelbar)',
      },
      'broken-cfl': {
        name: 'Defekte Energiesparlampe',
        tip: 'Kompaktleuchtstofflampen enthalten Spuren von Quecksilberdampf und sind B3-Sondermüll.',
        decomposeNote: 'Gefährliches Glas & Dampf',
      },
      'coffee-grounds': {
        name: 'Kaffeesatz',
        tip: 'Stickstoffreiches organisches Material, das Pflanzen und Kompostwürmer lieben.',
        decomposeNote: '3–6 Wochen',
      },
    },
    gardenHeader: 'Täglicher Öko-Gewohnheitsgarten',
    gardenBloomed: (c, t) => `${c} / ${t} erblüht`,
    gardenTitle: 'Gieße deine Pixel-Sonnenblume!',
    gardenStages: [
      'Samen gepflanzt · Hake eine Gewohnheit zum Gießen ab!',
      'Kleiner Keimling · Toller Anfang!',
      'Blättriger Stängel · Wächst kräftig!',
      'Sonnige Knospe · Fast erblüht!',
      'Volle Sonnenblume · Dein Öko-Garten blüht!',
    ],
    habits: {
      'habit-tumbler': 'Mehrweg-Trinkflasche mitgenommen statt Einwegflaschen zu kaufen',
      'habit-organic': 'Nasse Küchenreste getrennt von trockenem Papier und Plastik entsorgt',
      'habit-rinse': 'Flasche oder Glas geleert und ausgespült vor der Gelben Tonne',
      'habit-bag': 'Stoff- oder Webtasche für Einkäufe und Snacks mitgebracht',
    },
    play32BitBtn: '8-Bit-Story-Spiel starten',
    bankKicker: '03. Lokale Kreislaufwirtschaft',
    bankTitle: 'So funktioniert Indonesiens Bank Sampah',
    bankSteps: [
      {
        step: '01. Zu Hause trennen & säubern',
        detail:
          'Trockene Wertstoffe (PET-Flaschen, Karton, Dosen, Glas) von nassem Bioabfall trennen und Flaschen kurz ausspülen.',
      },
      {
        step: '02. Bei der Bank Sampah wiegen',
        detail:
          'Bringe sortierte Wertstoffe zur Nachbarschafts-Müllbank, wo Freiwillige jede Kategorie transparent abwiegen.',
      },
      {
        step: '03. Guthaben sammeln & Deponien entlasten',
        detail:
          'Jedes Kilogramm wird als Gemeinschaftsguthaben verbucht und gelangt sauber zu geprüften Recyclern.',
      },
    ],
    trophyHeader: 'Dein Storymode-Trophäenregal',
    bestScore: (s) => `Bestwert: ${s} / 5`,
    ecoGuardianName: 'Öko-Wächter',
    ecoGuardianLocked: 'Erreiche 4–5 kluge Entscheidungen',
    wakeUpName: 'Weckruf-Abzeichen',
    wakeUpLocked: 'Warn-Ende freischalten',
    unlockedPrefix: 'Freigeschaltet',
  },
  game: {
    cartridgeTitle: 'Bin There, Done That · 8-Bit-Öko-Storymode',
    titleKicker: '8-Bit-Point-and-Click-Abenteuer in 5 Kapiteln',
    titleHeading: 'Rakas & Kikos Öko-Quest',
    titleBody:
      'Klicke auf den 8-Bit-Pixelpfad, um zu laufen, untersuche leuchtende Objekte für Öko-Hinweise und beantworte Fragen direkt im Spielfenster. Mit 4–5 klugen Entscheidungen schaltest du das Öko-Wächter-Abzeichen frei – sonst gibt es das Weckruf-Abzeichen mit einem Ratgeber zur Mülltrennung.',
    startBtn: 'Abenteuer starten',
    guideBtn: 'Trennhilfe',
    bestLabel: (s) => `Bestwert: ${s} / 5`,
    unlockedLabel: 'Freigeschaltet',
    chPrefix: 'KAP',
    harmonyLabels: { starting: 'Start', growing: 'Wachsend', thriving: 'Blühend' },
    restartBtn: 'Neu starten',
    pathHint: 'Pfad anklicken zum Gehen · Objekte zum Prüfen anklicken',
    questBadge: '! QUEST',
    pathGuidedTag: 'Pfadgeführtes Abenteuer',
    goToQuestionBtn: 'Zur Frage ▶',
    answerQuestionBtn: 'Frage beantworten ▶',
    nextChapterBtn: 'Nächstes Kapitel ▶',
    unlockBadgeBtn: 'Abzeichen öffnen ▶',
    cluePrefix: 'Hinweis',
    questionPrefix: (n) => `Kapitel ${n} · Frage`,
    smartChoicePrefix: 'Kluge Öko-Wahl',
    ecoCautionPrefix: 'Öko-Warnung',
    floatingSmart: '+1 Kluge Wahl',
    floatingCaution: 'Öko-Warnung!',
    endingCartridgeGood: 'Sonderabzeichen freigeschaltet',
    endingCartridgeBad: 'Warnabzeichen freigeschaltet',
    endingScore: (s, t) => `Punkte: ${s} / ${t}`,
    endingGoodKicker: 'Sonderabzeichen freigeschaltet · Penjaga Bumi',
    endingBadKicker: 'Warnabzeichen freigeschaltet · Tanda Waspada',
    endingGoodTitle: 'Öko-Wächter-Abzeichen verdient!',
    endingBadTitle: 'Weckruf-Abzeichen: Warum Mülltrennung zählt',
    endingSmartSummary: (s, t) => `Kluge Öko-Entscheidungen: ${s} von ${t}`,
    endingGoodBody:
      'Raka und Kiko jubeln! Deine klugen Entscheidungen hielten Einwegplastik aus dem Fluss, trennten gefährliche B3-Batterien sicher und stärkten die Bank Sampah im Dorf.',
    endingBadBody:
      'Raka und Kiko haben ein paar Abkürzungen bemerkt, die Wertstoffe mit Essensresten vermischten, Plastik Richtung Fluss ließen oder Sondermüll falsch entsorgten. Lies den kurzen Ratgeber unten und spiele erneut für das Öko-Wächter-Abzeichen!',
    playAgainBtn: 'Nochmal spielen',
    replayBadgeBtn: 'Erneut für Öko-Wächter spielen',
    volunteerBtn: 'Freiwillig helfen in Indonesien',
    whySortKicker: 'Warum richtige Mülltrennung wichtig ist',
    whySortTitle: 'Was passiert, wenn Müll nicht richtig getrennt wird?',
    whySortIntro:
      'Wer nasse Bioabfälle, sauberes Plastik und Sondermüll mischt, schadet Wohnvierteln und Gewässern in Indonesien spürbar. Deshalb zählt gute Trennung jeden Tag:',
    improveHeading: 'Entscheidungen zum Verbessern beim nächsten Lauf',
    chapterWord: 'Kapitel',
    recapHeading: 'Abenteuer-Protokoll (5 Kapitel)',
    cautionaryReasons: [
      {
        title: '01. Gemischter Müll erzeugt Deponie-Methan',
        body: 'Wenn nasse Essensreste auf überfüllten Deponien (TPA) unter Plastiktüten verrotten, entsteht ohne Sauerstoff Methangas – und trockenes Papier sowie Plastik werden unbrauchbar.',
      },
      {
        title: '02. Unsortierter B3-Müll vergiftet Boden & Wasser',
        body: 'Haushalts-Sondermüll wie AA-Batterien, Energiesparlampen und alte Elektronik setzt Blei, Quecksilber und Cadmium frei, die ins Grundwasser und in Brunnen gelangen.',
      },
      {
        title: '03. Loses Plastik verstopft Flüsse & gefährdet Meerestiere',
        body: 'Tropische Regenfälle spülen Plastiktüten und Beutel rasch in Kanäle und Flüsse, lösen lokale Überschwemmungen aus und tragen Mikroplastik in Korallenriffe.',
      },
      {
        title: '04. Drei einfache Gewohnheiten für heute',
        body: 'Nutze zu Hause zwei einfache Tonnen (nasser Bioabfall vs. saubere Wertstoffe), nimm Trinkflasche und Stofftasche mit und sammle Altbatterien trocken im Glas für B3-Boxen.',
      },
    ],
    chapters: {
      'pasar-pagi': {
        title: 'Morgenmarkt',
        location: 'Obst- & Gemüsestände im Viertel',
        introLine:
          'Guten Morgen! Klicke entlang der Pflasterstraße oder auf Marktstände für Hinweise und besuche dann den Kassenstand für deine erste Öko-Entscheidung.',
        hotspots: {
          'pasar-bag-clue': {
            label: 'Flechtkörbe',
            dialogue:
              'Schau dir diese Bambuskörbe und Stofftaschen an! Eine robuste Mehrwegtasche ersetzt jedes Jahr Hunderte dünne Einweg-Plastiktüten.',
          },
          'pasar-fruit-clue': {
            label: 'Obstkiste',
            dialogue:
              'Bu Sari sammelt Mangostiele und Bananenblätter im Bio-Eimer, damit ihr Nachbar daraus Gartenkompost statt Deponiemüll macht.',
          },
          'pasar-decision': {
            label: 'Kassenstand',
            dialogue:
              'Wir haben Mangos, Tempeh und Blattgemüse gekauft! Der Verkäufer greift nach vier dünnen Plastiktüten für jedes Produkt einzeln. Was tun wir?',
            choices: {
              'pasar-good': {
                label: 'Unsere Stofftasche nutzen & Gemüse direkt hineinlegen',
                outcomeText:
                  'Klasse! Du hast gerade vier Einweg-Plastiktüten vor Abflüssen und Flüssen bewahrt.',
                lessonSummary: 'Eigene Mehrwegtaschen verhindern Einwegplastik von vornherein.',
                consequenceTag: 'Plastiktüten vermieden',
              },
              'pasar-bad-1': {
                label: 'Alle vier Plastiktüten nehmen, weil sie kostenlos und schnell sind',
                outcomeText:
                  'Dünne Markttüten reißen schnell und werden kaum recycelt – die meisten landen in Gewässern oder jahrhundertelang auf Deponien.',
                lessonSummary: 'Dünne Einwegtüten verstopfen Abflüsse und zerfallen zu Mikroplastik.',
                consequenceTag: 'Einwegplastik erzeugt',
              },
              'pasar-bad-2': {
                label: 'Nach doppelten Plastiktüten fragen, damit nichts ausläuft',
                outcomeText:
                  'Doppelte Tüten machen acht dünne Plastikbeutel aus einem kurzen Einkauf! Eine waschbare Stofftasche mit kleiner Box ist viel besser.',
                lessonSummary: 'Doppelte Tüten vervielfachen minderwertigen Plastikmüll ohne Recyclingwert.',
                consequenceTag: 'Zu viel Plastikverpackung',
              },
            },
          },
        },
      },
      'school-yard': {
        title: 'Schulkantine',
        location: 'Schulhof & Mittagspavillon',
        introLine:
          'Die Mittagspause ist vorbei! Gehe über den Steinhof zur Wasserstation und den Trenntonnen und dann zum Mittagstisch.',
        hotspots: {
          'school-refill-clue': {
            label: 'Wasserstation',
            dialogue:
              'Eine eigene Trinkflasche an der Nachfüllstation spart in einem einzigen Schuljahr rund 150 Einweg-Plastikbecher!',
          },
          'school-bins-clue': {
            label: 'Trenntonnen',
            dialogue:
              'Merke: Grün ist für Essensreste & Bananenblätter, Gelb für saubere trockene Flaschen und Grau für fettige Verpackungen.',
          },
          'school-decision': {
            label: 'Mittagstisch',
            dialogue:
              'Auf dem Tisch stehen eine halbvolle Eisteeflasche, übriger Reis und eine fettige Snack-Folientüte. Wie räumen wir auf?',
            choices: {
              'school-bad-1': {
                label: 'Alles zusammen in den nächsten Mülleimer werfen, um schnell in die Klasse zu kommen',
                outcomeText:
                  'Oh nein! Der übrige Tee lief über Papier und Plastik in der Tonne und verdarb saubere Wertstoffe für die Deponie.',
                lessonSummary: 'Flüssigkeiten und Speisereste in trockenen Tonnen ruinieren ganze Recyclingladungen.',
                consequenceTag: 'Wertstoffe verunreinigt',
              },
              'school-good': {
                label: 'Flasche leeren, Reis in Grün, saubere Flasche in Gelb, Folie in Grau',
                outcomeText:
                  'Perfekt getrennt! Weil die Flasche leer und trocken bleibt, kann die Schul-Müllbank sie wirklich recyceln.',
                lessonSummary: 'Flüssigkeiten ausgießen und korrekt trennen hält Wertstoffe nutzbar.',
                consequenceTag: 'Saubere 3-Wege-Trennung',
              },
              'school-bad-2': {
                label: 'Fettige Folientüte und volle Flasche zusammen in die Gelbe Tonne werfen',
                outcomeText:
                  'Häufiger Irrtum! Fettige Verbundfolien sind Restmüll – in der Gelben Tonne verschmutzen sie sauberes Plastik.',
                lessonSummary: 'Mehrschicht-Folien gehören in den Restmüll, nicht in die Gelbe Tonne.',
                consequenceTag: 'Fehlwurf im Recycling',
              },
            },
          },
        },
      },
      'riverside-path': {
        title: 'Flusssteg',
        location: 'Dorfbach & Holzbrücke',
        introLine:
          'Folge auf dem Heimweg dem Pfad über die Holzbrücke! Klicke Objekte am Fluss und am anderen Ufer zum Untersuchen an.',
        hotspots: {
          'river-barrier-clue': {
            label: 'Müllbarriere',
            dialogue:
              'Indonesische Flussteams nutzen solche schwimmenden Barrieren, um Plastik vor dem Meer abzufangen – jedes an Land aufgesammelte Stück hilft!',
          },
          'river-bottles-clue': {
            label: 'Treibende Flaschen',
            dialogue:
              'Diese Flaschen wurden nach dem gestrigen Regen aus einem Straßengraben gespült. Fische und Flussschildkröten halten Plastik oft für Futter.',
          },
          'river-decision': {
            label: 'Müllhaufen',
            dialogue:
              'Kurz vor dem Nachmittagsregen liegt ein Haufen trockener Plastikflaschen und Snacktüten direkt am anderen Flussufer. Was machen wir?',
            choices: {
              'river-bad-1': {
                label: 'Den Haufen ins hohe Gras kicken, damit der Weg ordentlich aussieht',
                outcomeText:
                  'Müll im Gebüsch zu verstecken lässt ihn nicht verschwinden – der Regen heute Nacht spült ihn direkt in Fluss und Meer.',
                lessonSummary: 'Versteckter Wegrand-Müll landet bei Tropenregen direkt im Fluss.',
                consequenceTag: 'Gewässer-Risiko',
              },
              'river-bad-2': {
                label: 'Liegen lassen, weil jemand anderes ihn weggeworfen hat',
                outcomeText:
                  'Wenn alle auf andere warten, türmt sich Ufermüll rasch auf und blockiert Abflüsse in der Regenzeit.',
                lessonSummary: 'Gemeinschaftsschutz beginnt damit, auch kleine Müllstücke sicher aufzusammeln.',
                consequenceTag: 'Unbeachteter Flussmüll',
              },
              'river-good': {
                label: 'Trockene Flaschen zum Recyceln in unsere Tasche sammeln & Tüten entsorgen',
                outcomeText:
                  'Heldentat! Du hast Plastik vom Bach ferngehalten und Nachbarn gezeigt, wie einfach Flussschutz ist.',
                lessonSummary: 'Trockenes Uferplastik einzusammeln verhindert Meeresmüll und schützt Tiere.',
                consequenceTag: 'Flussufer geschützt',
              },
            },
          },
        },
      },
      'home-kitchen': {
        title: 'Heimische Küche',
        location: 'Familienküche & Gartenveranda',
        introLine:
          'Wieder zu Hause! Gehe über den gefliesten Küchenboden zur Gemüseschale und zum Altöl-Glas, dann prüfe die Alten Batterien.',
        hotspots: {
          'kitchen-compost-clue': {
            label: 'Gemüseschale',
            dialogue:
              'Möhrenenden, Schalotten und Eierschalen gehören in den geschlossenen Küchen-Komposteimer – nie luftdicht in Plastiktüten im Restmüll.',
          },
          'kitchen-oil-clue': {
            label: 'Altöl-Glas',
            dialogue:
              'Gieße gebrauchtes Speiseöl (Minyak Jelantah) niemals in den Ausguss! Abgekühlt in einer Flasche wird daraus Biodiesel oder Öko-Seife.',
          },
          'kitchen-decision': {
            label: 'Alte Batterien',
            dialogue:
              'Unsere Taschenlampe funktioniert nicht mehr – darin sind vier leere AA-Batterien. Wie entsorgen wir sie richtig?',
            choices: {
              'kitchen-good': {
                label: 'Batteriepole abkleben & im beschrifteten B3-Glas für Sondermüll sammeln',
                outcomeText:
                  'Brillant! Batterien als B3-Sondermüll zu behandeln hält giftige Schwermetalle aus Boden und Trinkwasser fern.',
                lessonSummary: 'Batterien sind B3-Sondermüll und müssen getrennt abgegeben werden.',
                consequenceTag: 'Schadstoffaustritt verhindert',
              },
              'kitchen-bad-1': {
                label: 'In den normalen Küchenmüll werfen – sie sind ja ganz klein',
                outcomeText:
                  'Selbst kleine Batterien korrodieren auf Deponien und geben giftiges Cadmium, Zink und Quecksilber ins Grundwasser ab.',
                lessonSummary: 'Auch kleine Batterien setzen auf normalen Deponien gefährliche Schwermetalle frei.',
                consequenceTag: 'B3-Sondermüll vermischt',
              },
              'kitchen-bad-2': {
                label: 'Zusammen mit Aludosen in die Gelbe Wertstofftonne legen',
                outcomeText:
                  'Vorsicht! Haushaltsbatterien sind B3-Sondermüll und können in normalen Sortierfahrzeugen Brände auslösen.',
                lessonSummary: 'Batterien gehören nicht in die Gelbe Tonne, sondern in die B3-Sammlung.',
                consequenceTag: 'B3-Sortiergefahr',
              },
            },
          },
        },
      },
      'waste-bank': {
        title: 'Dorf-Müllbank',
        location: 'Gemeinschaftsgarten & Sortierpavillon',
        introLine:
          'Letzter Halt! Gehe den Gartenpfad vorbei am Nicht-Verbrennen-Schild und den Kompostboxen bis zum Wiegetresen der Bank Sampah!',
        hotspots: {
          'bank-burn-clue': {
            label: 'Kein-Feuer-Schild',
            dialogue:
              'Das Verbrennen von Plastik und Gartenmüll setzt giftige Dioxine und Feinstaub frei, der die Lungen aller schädigt – Trennen ist immer sicherer.',
          },
          'bank-decision': {
            label: 'Wiegetresen',
            dialogue:
              'Wir haben saubere flache PET-Flaschen, trockenen Karton und einen Beutel Obstschalen dabei. Wie schließen wir unsere Öko-Mission ab?',
            choices: {
              'bank-bad-1': {
                label: 'Alle drei Beutel zusammen hinter dem Zaun abstellen, um schnell heimzugehen',
                outcomeText:
                  'Unsortierte Beutel abzuladen lockt Schädlinge an und macht die fleißige Arbeit der Freiwilligen zunichte.',
                lessonSummary: 'Sortiertes Abgeben stellt sicher, dass Rohstoffe tatsächlich recycelt werden.',
                consequenceTag: 'Unsortiert abgeladen',
              },
              'bank-good': {
                label: 'Obstschalen in die Kompostbox & saubere Flaschen + Karton an der Bank wiegen',
                outcomeText:
                  'Mission erfüllt! Flaschen und Karton werden im Sparbuch gutgeschrieben und die Schalen düngen den Gemeinschaftsgarten!',
                lessonSummary: 'Kompostieren und sauberes Wiegen schließen den nachhaltigen Wertstoffkreislauf.',
                consequenceTag: 'Kreislauf-Müllbank komplett',
              },
              'bank-bad-2': {
                label: 'Trockenen Karton und Plastik im Hof verbrennen, um Platz zu sparen',
                outcomeText:
                  'Brennendes Plastik erzeugt giftige Chemiedämpfe und Ruß, die in der Luft bleiben und sich auf Gartenpflanzen absetzen.',
                lessonSummary: 'Offenes Müllverbrennen verursacht giftige Luftverschmutzung – niemals Plastik verbrennen.',
                consequenceTag: 'Giftige Verbrennung',
              },
            },
          },
          'bank-compost-clue': {
            label: 'Kompostboxen',
            dialogue:
              'Riechst du die frische Walderde? Diese hölzernen Kompostboxen verwandeln Laub und Obstschalen in Dünger für den Dorfgarten.',
          },
        },
      },
    },
  },
  volunteer: {
    kicker: 'Echter Umweltschutz · Indonesien',
    title: 'Freiwilligenprojekte in ganz Indonesien',
    subtitle:
      'Bereit, dein Wissen in die Tat umzusetzen? Schließe dich indonesischen Fluss-Cleanups, Zero-Waste-Zentren, Jugendbewegungen und Mangroven-Pflanzaktionen an – jeder Eintrag verlinkt direkt zur offiziellen Website.',
    prepLabel: 'Vorbereitung',
    prepTips: [
      {
        title: 'Feste Schuhe & Sonnenschutz',
        detail: 'Robuste Sneaker oder Stiefel, Sonnenhut und luftige Ärmel schützen dich an Flussufern und Stränden.',
      },
      {
        title: 'Mehrweg-Trinkflasche einpacken',
        detail: 'Bleib in Indonesiens tropischer Wärme gut hydriert, ohne neuen Einweg-Flaschenmüll zu erzeugen.',
      },
      {
        title: 'Robuste Arbeitshandschuhe mitbringen',
        detail: 'Dicke Baumwoll- oder Gummigriff-Handschuhe schützen deine Hände beim Sortieren von Glas, Dosen und Plastik.',
      },
    ],
    searchPlaceholder: 'Nach Organisation, Stadt oder Aktivität suchen...',
    showingCount: (s, t) => `${s} / ${t} Gruppen angezeigt`,
    resetBtn: 'Zurücksetzen',
    regionLabel: 'Region',
    focusLabel: 'Schwerpunkt',
    allRegions: 'Alle Regionen',
    allFocus: 'Alle Schwerpunkte',
    regions: {
      Nationwide: 'Landesweit',
      Bali: 'Bali',
      Java: 'Java',
      'Sulawesi & Eastern Indonesia': 'Sulawesi & Ostindonesien',
    },
    focuses: {
      'River & Beach Cleanup': 'Fluss- & Strand-Cleanup',
      'Waste Sorting & Recycling': 'Mülltrennung & Recycling',
      'Youth & Education': 'Jugend & Bildung',
      Reforestation: 'Aufforstung',
    },
    noMatchTitle: 'Keine passenden Initiativen gefunden',
    noMatchBody: 'Entferne einen Filter oder wähle eine größere Region in Indonesien.',
    showAllBtn: 'Alle Organisationen zeigen',
    howHelpLabel: 'So helfen Freiwillige',
    visitWebsiteBtn: 'Website besuchen',
    orgs: {
      'sungai-watch': {
        summary:
          'Installiert schwimmende Müllbarrieren in indonesischen Flüssen, stoppt Plastik vor dem Ozean und organisiert regelmäßige Cleanups.',
        activities: ['Wöchentliche Fluss- & Strand-Cleanups', 'Sortieren von gesammeltem Plastik an Stationen'],
      },
      'divers-clean-action': {
        summary:
          'Von Jugendlichen geführte Meeresschutz-Organisation mit Küsten- und Unterwasser-Cleanups, Forschung und Bildungsarbeit.',
        activities: ['Küsten- & Insel-Cleanups', 'Jugend-Volunteering & Meeresforschungs-Praktika'],
      },
      waste4change: {
        summary:
          'Sozialunternehmen für verantwortungsvolle Abfallwirtschaft, Zero-Waste-Trennung, Recycling-Abgabestellen und Kreislaufbildung.',
        activities: ['Gemeinschafts-Trennkampagnen', 'Nachhaltigkeits-Praktika & Send-Your-Waste-Programm'],
      },
      'role-zerowaste': {
        summary:
          'Betreibt ein interaktives ZeroWaste Center für praktische Mülltrennung, Kompostierung, Seifenrecycling und monatliche Strand-Cleanups.',
        activities: ['Monatliche Strand-Cleanups', 'Praxis-Workshops zu Kompost & Trennung'],
      },
      'pandawara-group': {
        summary:
          'Indonesische Jugend-Umweltbewegung, die Tausende Freiwillige mobilisiert, um stark verschmutzte Flüsse, Gräben und Küsten zu reinigen.',
        activities: ['Große öffentliche Fluss-Cleanups', 'Nachbarschafts-Aktionen für saubere Gewässer'],
      },
      'greeneration-foundation': {
        summary:
          'Gemeinnützige Stiftung für nachhaltigen Konsum und kluges Abfallverhalten mit Jugendprogrammen, Schulmaterialien und Kampagnen.',
        activities: ['Freiwilligen-Programme für Öko-Kampagnen', 'Workshops zur Umweltbildung'],
      },
      'bye-bye-plastic-bags': {
        summary:
          'Von Schülern gegründete Bewegung, die junge Menschen in indonesischen Städten durch Schulbesuche und Cleanups gegen Einwegtüten stärkt.',
        activities: ['Lokaler Jugendgruppe beitreten', 'Schulvorträge & Markttaschen-Aktionen'],
      },
      lindungihutan: {
        summary:
          'Plattform für gemeinschaftliches Baumpflanzen, die Freiwillige mit Mangroven- und Waldschutzprojekten in ganz Indonesien verbindet.',
        activities: ['Freiwillige Baum- & Mangroven-Pflanztage', 'Gemeinschaftliche Naturschutz-Spendenaktionen'],
      },
      'ecoranger-indonesia': {
        summary:
          'Arbeitet mit Bewohnern an Küsten-Reisezielen zusammen, um funktionierende Mülltrennstationen aufzubauen und Strände sauber zu halten.',
        activities: ['Mülltrennstationen an Küstenorten', 'Lokale Umweltbildung im Tourismus'],
      },
      'no-trash-triangle': {
        summary:
          'Schützt Korallendreieck-Riffe durch Dorfsammelsysteme, Fluss-Plastikbarrieren und Umweltclubs für Schülerinnen und Schüler.',
        activities: ['Cleanups an Riffküsten', 'Dorf-Abfallsammlung & Schulprojekte'],
      },
      'world-cleanup-day-id': {
        summary:
          'Indonesiens größte jährliche koordinierte Aufräumaktion, die Freiwillige, Schulen und Vereine über Indorelawan vernetzt.',
        activities: ['Jährliche landesweite Cleanup-Aktionen', 'Koordination lokaler Stadtgruppen'],
      },
    },
  },
};
