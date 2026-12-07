// Kursinhalte: Lernpfade → Lektionen → Vokabeln/Sätze + Gesprächssimulation.
//
// Vokabel:  [spanisch, deutsch, hinweis?, [weitere akzeptierte Antworten]?]
// Gespräch: lines = ['npc', spanisch, deutsch]
//                 | ['me', [richtig_es, richtig_de], [falsch_es, falsch_de], [falsch_es, falsch_de]]
// {name} wird im Gespräch durch den Namen aus dem Profil ersetzt.

export const PATHS = [
  {
    id: 'hola', title: 'Erste Begegnungen', sub: 'Begrüßen, vorstellen, verstehen', icon: 'smile', color: '#2453d4',
    lessons: [
      {
        id: 'hola-1', title: 'Hallo & Tschüss',
        tip: 'Fragen beginnen im Spanischen mit ¿ und Ausrufe mit ¡. „Buenos días“ sagt man bis zum Mittagessen (ca. 14 Uhr), danach „Buenas tardes“ und ab der Dunkelheit „Buenas noches“.',
        items: [
          ['Hola', 'Hallo'],
          ['Buenos días', 'Guten Morgen'],
          ['Buenas tardes', 'Guten Tag (nachmittags)'],
          ['Buenas noches', 'Guten Abend / Gute Nacht'],
          ['¿Qué tal?', 'Wie geht’s?'],
          ['Muy bien, gracias', 'Sehr gut, danke'],
          ['¿Y tú?', 'Und dir?'],
          ['Adiós', 'Tschüss / Auf Wiedersehen'],
          ['Hasta luego', 'Bis später'],
        ],
        dialog: {
          title: 'Morgens im Hostel', npc: 'Lucía',
          lines: [
            ['npc', '¡Hola! Buenos días.', 'Hallo! Guten Morgen.'],
            ['me', ['¡Hola! Buenos días.', 'Hallo! Guten Morgen.'], ['Buenas noches, adiós.', 'Gute Nacht, tschüss.'], ['La cuenta, por favor.', 'Die Rechnung, bitte.']],
            ['npc', '¿Qué tal?', 'Wie geht’s?'],
            ['me', ['Muy bien, gracias. ¿Y tú?', 'Sehr gut, danke. Und dir?'], ['Hasta luego.', 'Bis später.'], ['Sí, una mesa.', 'Ja, einen Tisch.']],
            ['npc', 'Muy bien también. ¡Hasta luego!', 'Auch sehr gut. Bis später!'],
            ['me', ['¡Adiós, hasta luego!', 'Tschüss, bis später!'], ['¿Qué tal?', 'Wie geht’s?'], ['Buenos días.', 'Guten Morgen.']],
          ],
        },
      },
      {
        id: 'hola-2', title: 'Ich stelle mich vor',
        tip: '„Me llamo …“ heißt wörtlich „Ich nenne mich …“. Für Herkunft benutzt du „Soy de …“ (ich bin aus …). Viele Wörter haben eine männliche (-o) und eine weibliche (-a) Form: alemán / alemana.',
        items: [
          ['¿Cómo te llamas?', 'Wie heißt du?'],
          ['Me llamo Ana', 'Ich heiße Ana'],
          ['Mucho gusto', 'Freut mich'],
          ['Encantado', 'Sehr erfreut', 'Als Frau sagst du „Encantada“.', ['Encantada']],
          ['¿De dónde eres?', 'Woher kommst du?'],
          ['Soy de Alemania', 'Ich komme aus Deutschland', 'Österreich = Austria, Schweiz = Suiza.'],
          ['Soy alemán', 'Ich bin Deutscher', 'Als Frau: „Soy alemana“.', ['Soy alemana']],
          ['¿Dónde vives?', 'Wo wohnst du?'],
          ['Vivo en Berlín', 'Ich wohne in Berlin'],
        ],
        dialog: {
          title: 'Kennenlernen in der Hostelküche', npc: 'Javier',
          lines: [
            ['npc', '¡Hola! Me llamo Javier. ¿Cómo te llamas?', 'Hallo! Ich heiße Javier. Wie heißt du?'],
            ['me', ['Me llamo {name}.', 'Ich heiße {name}.'], ['Muy bien, gracias.', 'Sehr gut, danke.'], ['Vivo en un hotel.', 'Ich wohne in einem Hotel.']],
            ['npc', 'Mucho gusto, {name}. ¿De dónde eres?', 'Freut mich, {name}. Woher kommst du?'],
            ['me', ['Soy de Alemania. ¿Y tú?', 'Ich komme aus Deutschland. Und du?'], ['Me llamo Javier.', 'Ich heiße Javier.'], ['Adiós, buenas noches.', 'Tschüss, gute Nacht.']],
            ['npc', 'Soy de Sevilla, pero vivo en Madrid.', 'Ich bin aus Sevilla, aber ich wohne in Madrid.'],
            ['me', ['¡Qué bien! Yo vivo en Berlín.', 'Wie schön! Ich wohne in Berlin.'], ['¿Cómo te llamas?', 'Wie heißt du?'], ['Una cerveza, por favor.', 'Ein Bier, bitte.']],
          ],
        },
      },
      {
        id: 'hola-3', title: 'Wie bitte? – Retter-Sätze',
        tip: 'Keine Panik, wenn du nichts verstehst! Mit diesen Sätzen hältst du jedes Gespräch am Laufen. „Usted“ ist die höfliche Sie-Form: „¿Habla inglés?“ = „Sprechen Sie Englisch?“',
        items: [
          ['Por favor', 'Bitte (wenn man um etwas bittet)'],
          ['Gracias', 'Danke'],
          ['De nada', 'Gern geschehen'],
          ['Perdón', 'Entschuldigung'],
          ['No entiendo', 'Ich verstehe nicht'],
          ['Más despacio, por favor', 'Langsamer, bitte'],
          ['¿Puede repetir, por favor?', 'Können Sie das bitte wiederholen?'],
          ['¿Habla inglés?', 'Sprechen Sie Englisch?'],
          ['¿Cómo se dice en español?', 'Wie sagt man das auf Spanisch?'],
          ['Hablo un poco de español', 'Ich spreche ein bisschen Spanisch'],
        ],
        dialog: {
          title: 'Jemand spricht dich auf der Straße an', npc: 'Passantin',
          lines: [
            ['npc', 'Perdona, ¿sabes dónde está la estación de tren?', 'Entschuldige, weißt du, wo der Bahnhof ist? (sehr schnell gesprochen)'],
            ['me', ['Perdón, no entiendo. Más despacio, por favor.', 'Entschuldigung, ich verstehe nicht. Langsamer, bitte.'], ['De nada.', 'Gern geschehen.'], ['Me llamo Ana.', 'Ich heiße Ana.']],
            ['npc', 'Claro. ¿La es-ta-ción de tren?', 'Klar. Der Bahn-hof?'],
            ['me', ['Lo siento, no soy de aquí. Hablo un poco de español.', 'Tut mir leid, ich bin nicht von hier. Ich spreche ein bisschen Spanisch.'], ['¿Qué tal? Muy bien.', 'Wie geht’s? Sehr gut.'], ['Una cerveza, por favor.', 'Ein Bier, bitte.']],
            ['npc', '¡Ah, vale! No pasa nada. ¡Gracias!', 'Ah, okay! Kein Problem. Danke!'],
            ['me', ['De nada. ¡Adiós!', 'Gern geschehen. Tschüss!'], ['Más despacio, por favor.', 'Langsamer, bitte.'], ['¿Habla inglés?', 'Sprechen Sie Englisch?']],
          ],
        },
      },
    ],
  },

  {
    id: 'numeros', title: 'Zahlen & Bezahlen', sub: 'Preise, Uhrzeit, Kasse', icon: 'coins', color: '#6b3fd6',
    lessons: [
      {
        id: 'numeros-1', title: 'Zahlen 1–10',
        tip: 'Zahlen brauchst du überall: Preise, Zimmer, Uhrzeiten. „Uno“ wird vor männlichen Wörtern zu „un“: un café, un billete.',
        items: [
          ['uno', 'eins'], ['dos', 'zwei'], ['tres', 'drei'], ['cuatro', 'vier'], ['cinco', 'fünf'],
          ['seis', 'sechs'], ['siete', 'sieben'], ['ocho', 'acht'], ['nueve', 'neun'], ['diez', 'zehn'],
        ],
        dialog: {
          title: 'Am Kiosk', npc: 'Verkäufer',
          lines: [
            ['npc', 'Hola, ¿qué quiere?', 'Hallo, was möchten Sie?'],
            ['me', ['Dos botellas de agua, por favor.', 'Zwei Flaschen Wasser, bitte.'], ['Me llamo Pedro.', 'Ich heiße Pedro.'], ['Muy bien, ¿y tú?', 'Sehr gut, und dir?']],
            ['npc', 'Son tres euros.', 'Das macht drei Euro.'],
            ['me', ['Tres euros. Aquí tiene.', 'Drei Euro. Bitte schön.'], ['Diez euros. Aquí tiene.', 'Zehn Euro. Bitte schön.'], ['Ocho euros. Aquí tiene.', 'Acht Euro. Bitte schön.']],
            ['npc', '¡Gracias! Hasta luego.', 'Danke! Bis später.'],
            ['me', ['¡Gracias, adiós!', 'Danke, tschüss!'], ['¿Qué quiere?', 'Was möchten Sie?'], ['No entiendo.', 'Ich verstehe nicht.']],
          ],
        },
      },
      {
        id: 'numeros-2', title: 'Zahlen bis 100',
        tip: 'Ab 31 verbindest du mit „y“: treinta y uno (31), cuarenta y cinco (45). Die Zahlen 21–29 schreibt man zusammen: veintiuno, veintidós …',
        items: [
          ['once', 'elf'], ['doce', 'zwölf'], ['quince', 'fünfzehn'], ['veinte', 'zwanzig'],
          ['veinticinco', 'fünfundzwanzig'], ['treinta', 'dreißig'], ['treinta y cinco', 'fünfunddreißig'],
          ['cincuenta', 'fünfzig'], ['cien', 'hundert'],
        ],
        dialog: {
          title: 'Im kleinen Laden', npc: 'Verkäuferin',
          lines: [
            ['npc', 'Hola. La camiseta cuesta veinte euros.', 'Hallo. Das T-Shirt kostet zwanzig Euro.'],
            ['me', ['¿Veinte euros? ¿Y dos por treinta?', 'Zwanzig Euro? Und zwei für dreißig?'], ['¿Doce euros? ¡Qué barato!', 'Zwölf Euro? Wie billig!'], ['¿Cien euros? ¡Perfecto!', 'Hundert Euro? Perfekt!']],
            ['npc', 'Mmm… dos por treinta y cinco.', 'Hmm … zwei für fünfunddreißig.'],
            ['me', ['Vale, treinta y cinco euros.', 'Okay, fünfunddreißig Euro.'], ['Vale, quince euros.', 'Okay, fünfzehn Euro.'], ['Vale, cincuenta euros.', 'Okay, fünfzig Euro.']],
            ['npc', 'Perfecto. ¡Muchas gracias!', 'Perfekt. Vielen Dank!'],
            ['me', ['¡A usted! Adiós.', 'Ich danke Ihnen! Auf Wiedersehen.'], ['Buenos días, ¿qué tal?', 'Guten Morgen, wie geht’s?'], ['No, gracias.', 'Nein, danke.']],
          ],
        },
      },
      {
        id: 'numeros-3', title: 'Preise & Bezahlen',
        tip: '„¿Cuánto cuesta?“ für eine Sache, „¿Cuánto cuestan?“ für mehrere. An der Kasse hörst du oft: „¿Efectivo o tarjeta?“ – Bar oder mit Karte?',
        items: [
          ['¿Cuánto cuesta?', 'Wie viel kostet das?'],
          ['¿Cuánto es?', 'Wie viel macht das?'],
          ['Es muy caro', 'Das ist sehr teuer'],
          ['Es barato', 'Das ist günstig'],
          ['¿Puedo pagar con tarjeta?', 'Kann ich mit Karte zahlen?'],
          ['En efectivo', 'In bar'],
          ['Aquí tiene', 'Bitte schön (beim Überreichen)'],
          ['El cambio', 'Das Wechselgeld'],
          ['Un recibo, por favor', 'Eine Quittung, bitte'],
        ],
        dialog: {
          title: 'An der Supermarktkasse', npc: 'Kassierer',
          lines: [
            ['npc', 'Hola. Son doce euros con cincuenta.', 'Hallo. Das macht zwölf Euro fünfzig.'],
            ['me', ['¿Puedo pagar con tarjeta?', 'Kann ich mit Karte zahlen?'], ['¿De dónde eres?', 'Woher kommst du?'], ['Es barato, adiós.', 'Das ist günstig, tschüss.']],
            ['npc', 'Lo siento, la máquina no funciona. Solo efectivo.', 'Tut mir leid, das Kartengerät funktioniert nicht. Nur bar.'],
            ['me', ['Vale, en efectivo. Aquí tiene.', 'Okay, in bar. Bitte schön.'], ['Vale, con tarjeta.', 'Okay, mit Karte.'], ['Más despacio, gracias.', 'Langsamer, danke.']],
            ['npc', 'Gracias. Aquí tiene el cambio.', 'Danke. Hier ist Ihr Wechselgeld.'],
            ['me', ['Muchas gracias. ¡Hasta luego!', 'Vielen Dank. Bis später!'], ['¿Cuánto cuesta?', 'Wie viel kostet das?'], ['Es muy caro.', 'Das ist sehr teuer.']],
          ],
        },
      },
      {
        id: 'numeros-4', title: 'Uhrzeit & Tage',
        tip: 'Uhrzeit: „Es la una“ (1 Uhr), aber „Son las dos, las tres …“. „Y media“ heißt halb – aber NACH der Stunde: „las tres y media“ = 3:30, also „halb vier“!',
        items: [
          ['¿Qué hora es?', 'Wie spät ist es?'],
          ['Son las dos', 'Es ist zwei Uhr'],
          ['Son las tres y media', 'Es ist halb vier (3:30)'],
          ['¿A qué hora?', 'Um wie viel Uhr?'],
          ['Hoy', 'Heute'],
          ['Mañana', 'Morgen'],
          ['Ayer', 'Gestern'],
          ['El lunes', 'Am Montag'],
          ['El fin de semana', 'Das Wochenende'],
        ],
        dialog: {
          title: 'In der Touristeninformation', npc: 'Mitarbeiterin',
          lines: [
            ['npc', 'Buenos días, ¿en qué puedo ayudarle?', 'Guten Tag, wie kann ich Ihnen helfen?'],
            ['me', ['¿A qué hora abre el museo?', 'Um wie viel Uhr öffnet das Museum?'], ['Son las tres y media.', 'Es ist halb vier.'], ['Ayer, gracias.', 'Gestern, danke.']],
            ['npc', 'Hoy abre a las diez. Pero mañana es lunes y está cerrado.', 'Heute öffnet es um zehn. Aber morgen ist Montag und es ist geschlossen.'],
            ['me', ['Entonces voy hoy. ¡Gracias!', 'Dann gehe ich heute. Danke!'], ['Entonces voy mañana. ¡Gracias!', 'Dann gehe ich morgen. Danke!'], ['¿Qué hora es? Buenas noches.', 'Wie spät ist es? Gute Nacht.']],
            ['npc', 'De nada. ¡Que lo pase bien!', 'Gern geschehen. Viel Spaß!'],
            ['me', ['Gracias, igualmente.', 'Danke, gleichfalls.'], ['Son las dos.', 'Es ist zwei Uhr.'], ['¿A qué hora?', 'Um wie viel Uhr?']],
          ],
        },
      },
    ],
  },

  {
    id: 'cafe', title: 'Café & Bar', sub: 'Bestellen, Tapas, Rechnung', icon: 'cup', color: '#8a5a3c',
    lessons: [
      {
        id: 'cafe-1', title: 'Kaffee bestellen',
        tip: 'In spanischen Bars bestellt man kurz und direkt: „Un café con leche, por favor.“ Auch „¿Me pones …?“ (Machst du mir …?) ist völlig normal und nicht unhöflich.',
        items: [
          ['Un café con leche', 'Ein Milchkaffee'],
          ['Un café solo', 'Ein Espresso', 'Wörtlich: „ein Kaffee pur“.'],
          ['Un cortado', 'Ein Espresso mit etwas Milch'],
          ['Un té', 'Ein Tee'],
          ['Un zumo de naranja', 'Ein Orangensaft', 'In Lateinamerika sagt man „un jugo de naranja“.', ['Un jugo de naranja']],
          ['Un vaso de agua', 'Ein Glas Wasser'],
          ['¿Me pones un café?', 'Machst du mir einen Kaffee?'],
          ['Para llevar', 'Zum Mitnehmen'],
          ['Para tomar aquí', 'Zum Hiertrinken'],
        ],
        dialog: {
          title: 'Frühstück an der Bar', npc: 'Kellner',
          lines: [
            ['npc', '¡Buenos días! ¿Qué te pongo?', 'Guten Morgen! Was darf’s sein?'],
            ['me', ['Un café con leche, por favor.', 'Einen Milchkaffee, bitte.'], ['Me llamo Ana, ¿y tú?', 'Ich heiße Ana, und du?'], ['Son las tres.', 'Es ist drei Uhr.']],
            ['npc', '¿Para tomar aquí o para llevar?', 'Zum Hiertrinken oder zum Mitnehmen?'],
            ['me', ['Para llevar, por favor.', 'Zum Mitnehmen, bitte.'], ['Con tarjeta, por favor.', 'Mit Karte, bitte.'], ['Hablo un poco de español.', 'Ich spreche ein bisschen Spanisch.']],
            ['npc', '¿Algo más?', 'Sonst noch etwas?'],
            ['me', ['Sí, un zumo de naranja también.', 'Ja, auch einen Orangensaft.'], ['Sí, el lunes.', 'Ja, am Montag.'], ['No entiendo, ¿qué hora es?', 'Ich verstehe nicht, wie spät ist es?']],
            ['npc', 'Muy bien. Son cuatro euros con veinte.', 'Sehr gut. Das macht vier Euro zwanzig.'],
            ['me', ['Aquí tiene. ¡Gracias!', 'Bitte schön. Danke!'], ['Buenas noches.', 'Gute Nacht.'], ['¿Dónde vives?', 'Wo wohnst du?']],
          ],
        },
      },
      {
        id: 'cafe-2', title: 'Tapas & Getränke',
        tip: 'Tapas sind kleine Häppchen, „raciones“ größere Portionen zum Teilen. In manchen Städten (z. B. Granada oder León) gibt es zu jedem Getränk eine Tapa gratis!',
        items: [
          ['Una cerveza', 'Ein Bier'],
          ['Una caña', 'Ein kleines Bier vom Fass'],
          ['Una copa de vino tinto', 'Ein Glas Rotwein'],
          ['Vino blanco', 'Weißwein'],
          ['Un refresco', 'Ein Softdrink'],
          ['¿Qué tapas tienen?', 'Welche Tapas haben Sie?'],
          ['Una ración de patatas bravas', 'Eine Portion Patatas bravas'],
          ['Para compartir', 'Zum Teilen'],
          ['¡Salud!', 'Prost!'],
        ],
        dialog: {
          title: 'Abends in der Tapas-Bar', npc: 'Kellnerin',
          lines: [
            ['npc', '¡Hola! ¿Qué os pongo?', 'Hallo! Was darf ich euch bringen?'],
            ['me', ['Dos cañas, por favor. ¿Qué tapas tienen?', 'Zwei kleine Bier, bitte. Welche Tapas haben Sie?'], ['Un recibo, por favor.', 'Eine Quittung, bitte.'], ['Soy de Alemania. Adiós.', 'Ich komme aus Deutschland. Tschüss.']],
            ['npc', 'Tenemos tortilla, croquetas y patatas bravas.', 'Wir haben Tortilla, Kroketten und Patatas bravas.'],
            ['me', ['Una ración de croquetas para compartir.', 'Eine Portion Kroketten zum Teilen.'], ['Una ración de paella para compartir.', 'Eine Portion Paella zum Teilen.'], ['Un café solo para llevar.', 'Einen Espresso zum Mitnehmen.']],
            ['npc', '¡Marchando! Aquí tenéis las cañas.', 'Kommt sofort! Hier sind eure Biere.'],
            ['me', ['¡Gracias! ¡Salud!', 'Danke! Prost!'], ['Perdón, no funciona.', 'Entschuldigung, es funktioniert nicht.'], ['¿Cómo te llamas?', 'Wie heißt du?']],
          ],
        },
      },
      {
        id: 'cafe-3', title: 'Die Rechnung, bitte',
        tip: 'In Spanien bringt man dir die Rechnung erst, wenn du danach fragst – alles andere gilt als unhöflich. Ein Blickkontakt und „¡La cuenta, por favor!“ genügen.',
        items: [
          ['La cuenta, por favor', 'Die Rechnung, bitte'],
          ['¿Cuánto le debo?', 'Was schulde ich Ihnen?'],
          ['Pagamos juntos', 'Wir zahlen zusammen'],
          ['Pagamos por separado', 'Wir zahlen getrennt'],
          ['Quédese con el cambio', 'Stimmt so'],
          ['¿Dónde está el baño?', 'Wo ist die Toilette?'],
          ['Estaba todo muy rico', 'Es war alles sehr lecker'],
          ['La propina', 'Das Trinkgeld'],
        ],
        dialog: {
          title: 'Zahlen nach den Tapas', npc: 'Kellner',
          lines: [
            ['npc', '¿Algo más?', 'Noch etwas?'],
            ['me', ['No, gracias. La cuenta, por favor.', 'Nein, danke. Die Rechnung, bitte.'], ['Sí, soy alemán.', 'Ja, ich bin Deutscher.'], ['Hola, buenos días.', 'Hallo, guten Morgen.']],
            ['npc', '¿Juntos o por separado?', 'Zusammen oder getrennt?'],
            ['me', ['Juntos, por favor. ¿Puedo pagar con tarjeta?', 'Zusammen, bitte. Kann ich mit Karte zahlen?'], ['A las tres y media.', 'Um halb vier.'], ['Para llevar, por favor.', 'Zum Mitnehmen, bitte.']],
            ['npc', 'Claro. Son dieciocho euros.', 'Klar. Das macht achtzehn Euro.'],
            ['me', ['Aquí tiene. ¡Estaba todo muy rico!', 'Bitte schön. Es war alles sehr lecker!'], ['Es muy barato, no gracias.', 'Das ist sehr günstig, nein danke.'], ['¿Dónde vives?', 'Wo wohnst du?']],
          ],
        },
      },
    ],
  },

  {
    id: 'restaurante', title: 'Im Restaurant', sub: 'Tisch, Bestellung, Sonderwünsche', icon: 'cutlery', color: '#e8542a',
    lessons: [
      {
        id: 'restaurante-1', title: 'Ankommen & Tisch',
        tip: 'In Spanien isst man spät: mittags ca. 14–16 Uhr, abends ab 21 Uhr. Mittags lohnt sich das „menú del día“ – Vorspeise, Hauptgang, Dessert und Getränk zum Festpreis.',
        items: [
          ['Una mesa para dos, por favor', 'Einen Tisch für zwei, bitte'],
          ['Tengo una reserva', 'Ich habe eine Reservierung'],
          ['Quería reservar una mesa', 'Ich würde gern einen Tisch reservieren'],
          ['¿Tienen mesa libre?', 'Haben Sie einen Tisch frei?'],
          ['En la terraza', 'Auf der Terrasse'],
          ['Dentro', 'Drinnen'],
          ['La carta, por favor', 'Die Speisekarte, bitte'],
          ['¿Tienen menú del día?', 'Haben Sie ein Tagesmenü?'],
        ],
        dialog: {
          title: 'Am Eingang des Restaurants', npc: 'Kellner',
          lines: [
            ['npc', 'Buenas noches. ¿Tienen reserva?', 'Guten Abend. Haben Sie reserviert?'],
            ['me', ['No. ¿Tienen mesa libre para dos?', 'Nein. Haben Sie einen Tisch für zwei frei?'], ['Sí, un café solo.', 'Ja, einen Espresso.'], ['Son las dos.', 'Es ist zwei Uhr.']],
            ['npc', 'Sí. ¿Prefieren dentro o en la terraza?', 'Ja. Möchten Sie lieber drinnen oder auf der Terrasse sitzen?'],
            ['me', ['En la terraza, por favor.', 'Auf der Terrasse, bitte.'], ['Para llevar, por favor.', 'Zum Mitnehmen, bitte.'], ['En efectivo, por favor.', 'In bar, bitte.']],
            ['npc', 'Perfecto, pasen por aquí.', 'Perfekt, hier entlang bitte.'],
            ['me', ['Gracias. ¿Nos trae la carta, por favor?', 'Danke. Bringen Sie uns bitte die Speisekarte?'], ['Gracias. La cuenta, por favor.', 'Danke. Die Rechnung, bitte.'], ['Gracias. ¿Dónde está la estación?', 'Danke. Wo ist der Bahnhof?']],
          ],
        },
      },
      {
        id: 'restaurante-2', title: 'Bestellen',
        tip: '„Quería …“ (ich hätte gern) klingt höflicher als „Quiero …“ (ich will). „De primero“ = als Vorspeise, „de segundo“ = als Hauptgericht, „de postre“ = als Nachtisch.',
        items: [
          ['¿Qué me recomienda?', 'Was empfehlen Sie mir?'],
          ['Quería la paella', 'Ich hätte gern die Paella'],
          ['De primero, una ensalada', 'Als Vorspeise einen Salat'],
          ['De segundo, pescado', 'Als Hauptgericht Fisch'],
          ['De postre, un flan', 'Als Nachtisch einen Flan'],
          ['La carne', 'Das Fleisch'],
          ['El pollo', 'Das Hähnchen'],
          ['Una botella de agua sin gas', 'Eine Flasche stilles Wasser', '„Con gas“ = mit Kohlensäure.'],
          ['Para mí, lo mismo', 'Für mich das Gleiche'],
        ],
        dialog: {
          title: 'Die Bestellung', npc: 'Kellnerin',
          lines: [
            ['npc', '¿Ya saben qué van a tomar?', 'Wissen Sie schon, was Sie nehmen möchten?'],
            ['me', ['Todavía no. ¿Qué me recomienda?', 'Noch nicht. Was empfehlen Sie mir?'], ['Sí, la cuenta, por favor.', 'Ja, die Rechnung, bitte.'], ['Vivo en Berlín.', 'Ich wohne in Berlin.']],
            ['npc', 'El pescado del día está muy bueno.', 'Der Fisch des Tages ist sehr gut.'],
            ['me', ['Vale. De primero una ensalada y de segundo el pescado.', 'Okay. Als Vorspeise einen Salat und als Hauptgericht den Fisch.'], ['No me gusta. Adiós.', 'Das gefällt mir nicht. Tschüss.'], ['Una habitación doble, por favor.', 'Ein Doppelzimmer, bitte.']],
            ['npc', '¿Y para beber?', 'Und zu trinken?'],
            ['me', ['Una botella de agua sin gas, por favor.', 'Eine Flasche stilles Wasser, bitte.'], ['De postre, un flan.', 'Als Nachtisch einen Flan.'], ['Para llevar, gracias.', 'Zum Mitnehmen, danke.']],
          ],
        },
      },
      {
        id: 'restaurante-3', title: 'Sonderwünsche & Allergien',
        tip: '„Sin“ heißt ohne, „con“ heißt mit – damit passt du jedes Gericht an. „Tengo alergia a …“ funktioniert für alle, egal ob Mann oder Frau.',
        items: [
          ['No como carne', 'Ich esse kein Fleisch'],
          ['Soy vegetariano', 'Ich bin Vegetarier', 'Als Frau: „Soy vegetariana“.', ['Soy vegetariana']],
          ['Tengo alergia a los frutos secos', 'Ich habe eine Nussallergie'],
          ['¿Lleva gluten?', 'Ist da Gluten drin?'],
          ['¿Qué lleva este plato?', 'Was ist in diesem Gericht?'],
          ['Sin cebolla, por favor', 'Ohne Zwiebeln, bitte'],
          ['Picante', 'Scharf'],
          ['Poco hecho', 'Blutig / englisch (Fleisch)'],
          ['Muy hecho', 'Durchgebraten'],
        ],
        dialog: {
          title: 'Allergie beim Bestellen', npc: 'Kellner',
          lines: [
            ['npc', '¿Qué desea?', 'Was wünschen Sie?'],
            ['me', ['¿Qué lleva este plato?', 'Was ist in diesem Gericht?'], ['Son las tres y media.', 'Es ist halb vier.'], ['Tengo una reserva en el hotel.', 'Ich habe eine Reservierung im Hotel.']],
            ['npc', 'Lleva pollo, arroz, cebolla y frutos secos.', 'Darin sind Hähnchen, Reis, Zwiebeln und Nüsse.'],
            ['me', ['Tengo alergia a los frutos secos. ¿Puede ser sin frutos secos?', 'Ich habe eine Nussallergie. Geht das ohne Nüsse?'], ['¡Qué bien! Con muchos frutos secos, por favor.', 'Super! Mit vielen Nüssen, bitte.'], ['Muy hecho, por favor.', 'Durchgebraten, bitte.']],
            ['npc', 'Sí, claro, sin problema. ¿Algo más?', 'Ja, klar, kein Problem. Noch etwas?'],
            ['me', ['Sí, sin cebolla también, por favor.', 'Ja, bitte auch ohne Zwiebeln.'], ['Sí, la habitación veinticinco.', 'Ja, Zimmer fünfundzwanzig.'], ['Sí, ida y vuelta.', 'Ja, hin und zurück.']],
            ['npc', 'Perfecto. Ahora mismo se lo traigo.', 'Perfekt. Ich bringe es Ihnen sofort.'],
            ['me', ['¡Muchas gracias!', 'Vielen Dank!'], ['¿Cómo te llamas?', 'Wie heißt du?'], ['Hasta ayer.', 'Bis gestern.']],
          ],
        },
      },
      {
        id: 'restaurante-4', title: 'Wenn etwas nicht passt',
        tip: '„Otro / otra“ heißt „noch ein(e)“ – ganz ohne „un“ davor: otro tenedor (noch eine Gabel), otra cerveza (noch ein Bier).',
        items: [
          ['Perdone', 'Entschuldigen Sie (um jemanden anzusprechen)'],
          ['Esto no es lo que pedí', 'Das habe ich nicht bestellt'],
          ['La sopa está fría', 'Die Suppe ist kalt'],
          ['Otro tenedor, por favor', 'Noch eine Gabel, bitte'],
          ['Un cuchillo', 'Ein Messer'],
          ['Una cuchara', 'Ein Löffel'],
          ['Más pan, por favor', 'Mehr Brot, bitte'],
          ['¿Falta mucho?', 'Dauert es noch lange?'],
          ['Una servilleta', 'Eine Serviette'],
        ],
        dialog: {
          title: 'Falsches Gericht', npc: 'Kellnerin',
          lines: [
            ['npc', 'Aquí tiene: el pollo con patatas.', 'Bitte schön: das Hähnchen mit Kartoffeln.'],
            ['me', ['Perdone, esto no es lo que pedí. Pedí el pescado.', 'Entschuldigen Sie, das habe ich nicht bestellt. Ich hatte den Fisch bestellt.'], ['Gracias, igualmente.', 'Danke, gleichfalls.'], ['Soy de Alemania.', 'Ich komme aus Deutschland.']],
            ['npc', '¡Uy, perdón! Ahora le traigo el pescado.', 'Oh, Entschuldigung! Ich bringe Ihnen gleich den Fisch.'],
            ['me', ['Gracias. Y otro tenedor, por favor.', 'Danke. Und noch eine Gabel, bitte.'], ['Gracias. Y otra habitación.', 'Danke. Und ein anderes Zimmer.'], ['Gracias. ¿Habla inglés el pescado?', 'Danke. Spricht der Fisch Englisch?']],
            ['npc', 'Claro, aquí tiene. ¡Que aproveche!', 'Klar, bitte schön. Guten Appetit!'],
            ['me', ['¡Gracias!', 'Danke!'], ['De nada.', 'Gern geschehen.'], ['¿Falta mucho?', 'Dauert es noch lange?']],
          ],
        },
      },
    ],
  },

  {
    id: 'hotel', title: 'Im Hotel', sub: 'Check-in, Zimmer, Probleme', icon: 'bed', color: '#0e8a7f',
    lessons: [
      {
        id: 'hotel-1', title: 'Einchecken',
        tip: 'An der Rezeption wirst du meist gesiezt (usted). „A nombre de …“ heißt „auf den Namen …“. Erdgeschoss = „planta baja“, erster Stock = „primer piso“.',
        items: [
          ['Tengo una reserva a nombre de Müller', 'Ich habe eine Reservierung auf den Namen Müller'],
          ['Una habitación doble', 'Ein Doppelzimmer'],
          ['Una habitación individual', 'Ein Einzelzimmer'],
          ['Para tres noches', 'Für drei Nächte'],
          ['Su pasaporte, por favor', 'Ihren Pass, bitte'],
          ['La llave', 'Der Schlüssel'],
          ['¿En qué piso está?', 'In welchem Stock ist es?'],
          ['El ascensor', 'Der Aufzug'],
          ['¿A qué hora es el desayuno?', 'Um wie viel Uhr gibt es Frühstück?'],
        ],
        dialog: {
          title: 'An der Rezeption', npc: 'Rezeptionistin',
          lines: [
            ['npc', 'Buenas tardes, bienvenido. ¿En qué puedo ayudarle?', 'Guten Tag, willkommen. Wie kann ich Ihnen helfen?'],
            ['me', ['Buenas tardes. Tengo una reserva a nombre de {name}.', 'Guten Tag. Ich habe eine Reservierung auf den Namen {name}.'], ['Una caña, por favor.', 'Ein kleines Bier, bitte.'], ['¿Dónde está el baño? Adiós.', 'Wo ist die Toilette? Tschüss.']],
            ['npc', 'Sí, una habitación doble para tres noches. ¿Me deja su pasaporte?', 'Ja, ein Doppelzimmer für drei Nächte. Geben Sie mir Ihren Pass?'],
            ['me', ['Sí, claro. Aquí tiene.', 'Ja, klar. Bitte schön.'], ['No, para tres euros.', 'Nein, für drei Euro.'], ['Sin cebolla, por favor.', 'Ohne Zwiebeln, bitte.']],
            ['npc', 'Gracias. Es la habitación doscientos cinco, en el segundo piso. Aquí tiene la llave.', 'Danke. Es ist Zimmer 205 im zweiten Stock. Hier ist der Schlüssel.'],
            ['me', ['Gracias. ¿A qué hora es el desayuno?', 'Danke. Um wie viel Uhr gibt es Frühstück?'], ['Gracias. ¿En qué piso está?', 'Danke. In welchem Stock ist es?'], ['Gracias. ¿Tienen mesa libre?', 'Danke. Haben Sie einen Tisch frei?']],
            ['npc', 'De siete a diez y media, en la planta baja.', 'Von sieben bis halb elf, im Erdgeschoss.'],
            ['me', ['Perfecto, muchas gracias.', 'Perfekt, vielen Dank.'], ['De nada.', 'Gern geschehen.'], ['¿Puede repetir? ¡Salud!', 'Können Sie das wiederholen? Prost!']],
          ],
        },
      },
      {
        id: 'hotel-2', title: 'Zimmer & Service',
        tip: '„¿Hay …?“ bedeutet „Gibt es …?“ – eines der nützlichsten Wörter überhaupt: ¿Hay wifi? ¿Hay aparcamiento? ¿Hay un supermercado cerca?',
        items: [
          ['¿Hay wifi?', 'Gibt es WLAN?'],
          ['¿Cuál es la contraseña?', 'Wie lautet das Passwort?'],
          ['¿Hay aparcamiento?', 'Gibt es einen Parkplatz?'],
          ['¿Está incluido el desayuno?', 'Ist das Frühstück inklusive?'],
          ['Más toallas, por favor', 'Mehr Handtücher, bitte'],
          ['El aire acondicionado', 'Die Klimaanlage'],
          ['La ducha', 'Die Dusche'],
          ['¿Puedo dejar las maletas aquí?', 'Kann ich die Koffer hier lassen?'],
          ['Una habitación con vistas al mar', 'Ein Zimmer mit Meerblick'],
        ],
        dialog: {
          title: 'Anruf bei der Rezeption', npc: 'Rezeptionist',
          lines: [
            ['npc', 'Recepción, buenas noches.', 'Rezeption, guten Abend.'],
            ['me', ['Hola, ¿hay wifi en la habitación?', 'Hallo, gibt es WLAN im Zimmer?'], ['Hola, una mesa para dos.', 'Hallo, einen Tisch für zwei.'], ['Hola, ¿qué tal la paella?', 'Hallo, wie ist die Paella?']],
            ['npc', 'Sí, claro. La contraseña es «solymar».', 'Ja, klar. Das Passwort ist „solymar“.'],
            ['me', ['Vale, gracias. ¿Me pueden subir más toallas?', 'Okay, danke. Können Sie mir noch Handtücher hochbringen?'], ['Vale. ¿Cuál es la contraseña?', 'Okay. Wie lautet das Passwort?'], ['Vale, para llevar.', 'Okay, zum Mitnehmen.']],
            ['npc', 'Claro, ahora mismo.', 'Klar, sofort.'],
            ['me', ['¡Muchas gracias! Buenas noches.', 'Vielen Dank! Gute Nacht.'], ['¡Buenos días! Hasta ayer.', 'Guten Morgen! Bis gestern.'], ['Lo siento, no hablo inglés.', 'Tut mir leid, ich spreche kein Englisch.']],
          ],
        },
      },
      {
        id: 'hotel-3', title: 'Probleme lösen',
        tip: '„No funciona“ (funktioniert nicht) rettet dich in jeder Lage – nenne einfach das Ding davor: „La ducha no funciona.“',
        items: [
          ['No funciona', 'Es funktioniert nicht'],
          ['El aire acondicionado no funciona', 'Die Klimaanlage funktioniert nicht'],
          ['No hay agua caliente', 'Es gibt kein warmes Wasser'],
          ['La habitación está sucia', 'Das Zimmer ist schmutzig'],
          ['Hay mucho ruido', 'Es ist sehr laut'],
          ['¿Puedo cambiar de habitación?', 'Kann ich das Zimmer wechseln?'],
          ['He perdido la llave', 'Ich habe den Schlüssel verloren'],
          ['¿Puede ayudarme?', 'Können Sie mir helfen?'],
        ],
        dialog: {
          title: 'Die Klimaanlage streikt', npc: 'Rezeptionist',
          lines: [
            ['npc', 'Recepción, dígame.', 'Rezeption, ja bitte?'],
            ['me', ['Hola, es la habitación doscientos cinco. El aire acondicionado no funciona.', 'Hallo, hier ist Zimmer 205. Die Klimaanlage funktioniert nicht.'], ['Hola, quería la paella.', 'Hallo, ich hätte gern die Paella.'], ['Hola, ¿de dónde eres?', 'Hallo, woher kommst du?']],
            ['npc', 'Lo siento mucho. Mando a alguien ahora mismo.', 'Das tut mir sehr leid. Ich schicke sofort jemanden.'],
            ['me', ['Gracias. Y también hay mucho ruido de la calle.', 'Danke. Und es ist auch sehr laut von der Straße.'], ['Gracias. Está todo perfecto.', 'Danke. Es ist alles perfekt.'], ['De nada, adiós.', 'Gern geschehen, tschüss.']],
            ['npc', 'Entiendo. ¿Quiere cambiar de habitación? Tenemos una más tranquila.', 'Verstehe. Möchten Sie das Zimmer wechseln? Wir haben ein ruhigeres.'],
            ['me', ['Sí, por favor. ¡Muchas gracias!', 'Ja, bitte. Vielen Dank!'], ['No, el pescado, por favor.', 'Nein, den Fisch, bitte.'], ['Sí, con tarjeta.', 'Ja, mit Karte.']],
          ],
        },
      },
      {
        id: 'hotel-4', title: 'Auschecken',
        tip: 'Beim Auschecken fragt man dich oft nach der Minibar. „He tomado …“ heißt „Ich habe … genommen“ – praktisch für alles, was du gegessen oder getrunken hast.',
        items: [
          ['Me voy hoy', 'Ich reise heute ab'],
          ['¿A qué hora hay que dejar la habitación?', 'Bis wann muss man das Zimmer räumen?'],
          ['La factura, por favor', 'Die Rechnung, bitte (Hotel)'],
          ['He tomado dos aguas del minibar', 'Ich habe zwei Wasser aus der Minibar genommen'],
          ['¿Puede llamar a un taxi?', 'Können Sie ein Taxi rufen?'],
          ['¿Puedo dejar el equipaje hasta las cinco?', 'Kann ich das Gepäck bis fünf Uhr hierlassen?'],
          ['Todo ha sido perfecto', 'Alles war perfekt'],
          ['¡Hasta la próxima!', 'Bis zum nächsten Mal!'],
        ],
        dialog: {
          title: 'Abreise', npc: 'Rezeptionistin',
          lines: [
            ['npc', 'Buenos días. ¿Qué tal la estancia?', 'Guten Morgen. Wie war Ihr Aufenthalt?'],
            ['me', ['Todo ha sido perfecto, gracias. Me voy hoy.', 'Alles war perfekt, danke. Ich reise heute ab.'], ['Tengo una reserva para tres noches.', 'Ich habe eine Reservierung für drei Nächte.'], ['Un café solo, por favor.', 'Einen Espresso, bitte.']],
            ['npc', '¿Ha tomado algo del minibar?', 'Haben Sie etwas aus der Minibar genommen?'],
            ['me', ['Sí, dos aguas.', 'Ja, zwei Wasser.'], ['Sí, en la terraza.', 'Ja, auf der Terrasse.'], ['No hay agua caliente.', 'Es gibt kein warmes Wasser.']],
            ['npc', 'Muy bien, son cuatro euros más. Aquí tiene la factura.', 'Sehr gut, das sind vier Euro zusätzlich. Hier ist die Rechnung.'],
            ['me', ['Gracias. ¿Puede llamar a un taxi al aeropuerto?', 'Danke. Können Sie ein Taxi zum Flughafen rufen?'], ['Gracias. ¿Puedo cambiar de habitación?', 'Danke. Kann ich das Zimmer wechseln?'], ['Gracias. ¿Qué lleva este plato?', 'Danke. Was ist in diesem Gericht?']],
            ['npc', 'Por supuesto. El taxi llega en diez minutos. ¡Buen viaje!', 'Selbstverständlich. Das Taxi kommt in zehn Minuten. Gute Reise!'],
            ['me', ['¡Gracias! ¡Hasta la próxima!', 'Danke! Bis zum nächsten Mal!'], ['¡Buenas noches! Mucho gusto.', 'Gute Nacht! Freut mich.'], ['¿Falta mucho?', 'Dauert es noch lange?']],
          ],
        },
      },
    ],
  },

  {
    id: 'unterwegs', title: 'Unterwegs', sub: 'Weg, Bus & Bahn, Taxi', icon: 'pin', color: '#c98a00',
    lessons: [
      {
        id: 'unterwegs-1', title: 'Nach dem Weg fragen',
        tip: '„¿Dónde está …?“ für einen bestimmten Ort (wo ist DER Bahnhof?). „¿Hay un/una … por aquí?“, wenn du irgendeinen suchst (gibt es hier EINE Apotheke?).',
        items: [
          ['¿Dónde está la estación?', 'Wo ist der Bahnhof?'],
          ['¿Hay un cajero por aquí?', 'Gibt es hier einen Geldautomaten?'],
          ['A la derecha', 'Rechts / nach rechts'],
          ['A la izquierda', 'Links / nach links'],
          ['Todo recto', 'Geradeaus'],
          ['Cerca', 'In der Nähe'],
          ['Lejos', 'Weit weg'],
          ['¿Está lejos?', 'Ist es weit?'],
          ['En la esquina', 'An der Ecke'],
          ['La segunda calle', 'Die zweite Straße'],
        ],
        dialog: {
          title: 'Mit dem Stadtplan in der Altstadt', npc: 'Einheimischer',
          lines: [
            ['npc', 'Hola, ¿te puedo ayudar?', 'Hallo, kann ich dir helfen?'],
            ['me', ['Sí, gracias. ¿Dónde está la playa?', 'Ja, danke. Wo ist der Strand?'], ['Sí, la cuenta, por favor.', 'Ja, die Rechnung, bitte.'], ['Sí, son las tres.', 'Ja, es ist drei Uhr.']],
            ['npc', 'Sigue todo recto y luego toma la segunda calle a la izquierda.', 'Geh geradeaus und nimm dann die zweite Straße links.'],
            ['me', ['¿Todo recto y luego a la izquierda? ¿Está lejos?', 'Geradeaus und dann links? Ist es weit?'], ['¿Todo recto y luego a la derecha? ¿Está lejos?', 'Geradeaus und dann rechts? Ist es weit?'], ['¿A qué hora es el desayuno?', 'Um wie viel Uhr gibt es Frühstück?']],
            ['npc', 'No, está muy cerca. Unos cinco minutos andando.', 'Nein, es ist ganz nah. Etwa fünf Minuten zu Fuß.'],
            ['me', ['¡Genial! Muchas gracias.', 'Super! Vielen Dank.'], ['¡Uy, qué lejos!', 'Oh, wie weit!'], ['No funciona la ducha.', 'Die Dusche funktioniert nicht.']],
          ],
        },
      },
      {
        id: 'unterwegs-2', title: 'Bus, Metro & Zug',
        tip: '„El billete“ ist die Fahrkarte (in Lateinamerika oft „el boleto“). „Ida y vuelta“ = hin und zurück, „solo ida“ = nur Hinfahrt.',
        items: [
          ['Un billete para Barcelona', 'Eine Fahrkarte nach Barcelona'],
          ['Ida y vuelta', 'Hin und zurück'],
          ['Solo ida', 'Nur Hinfahrt'],
          ['¿A qué hora sale el tren?', 'Um wie viel Uhr fährt der Zug ab?'],
          ['¿De qué andén sale?', 'Von welchem Gleis fährt er ab?'],
          ['El próximo tren', 'Der nächste Zug'],
          ['¿Este autobús va al centro?', 'Fährt dieser Bus ins Zentrum?'],
          ['La parada de autobús', 'Die Bushaltestelle'],
          ['¿Dónde tengo que bajar?', 'Wo muss ich aussteigen?'],
        ],
        dialog: {
          title: 'Am Fahrkartenschalter', npc: 'Schalterbeamter',
          lines: [
            ['npc', 'Buenos días, ¿adónde va?', 'Guten Tag, wohin fahren Sie?'],
            ['me', ['Un billete para Valencia, por favor.', 'Eine Fahrkarte nach Valencia, bitte.'], ['Una mesa para Valencia.', 'Einen Tisch für Valencia.'], ['Me llamo Valencia.', 'Ich heiße Valencia.']],
            ['npc', '¿Ida y vuelta o solo ida?', 'Hin und zurück oder nur Hinfahrt?'],
            ['me', ['Solo ida. ¿A qué hora sale el próximo tren?', 'Nur Hinfahrt. Wann fährt der nächste Zug?'], ['Para tres noches.', 'Für drei Nächte.'], ['Sin cebolla, por favor.', 'Ohne Zwiebeln, bitte.']],
            ['npc', 'A las once y cuarto, del andén cuatro.', 'Um Viertel nach elf, von Gleis vier.'],
            ['me', ['A las once y cuarto, andén cuatro. ¡Gracias!', 'Um Viertel nach elf, Gleis vier. Danke!'], ['A las cuatro, andén once. ¡Gracias!', 'Um vier, Gleis elf. Danke!'], ['A las diez, andén dos. ¡Gracias!', 'Um zehn, Gleis zwei. Danke!']],
          ],
        },
      },
      {
        id: 'unterwegs-3', title: 'Taxi & Flughafen',
        tip: '„¿Me lleva a …?“ (Bringen Sie mich zu …?) ist die Standardfrage im Taxi. Im Zweifel zeigst du die Adresse auf dem Handy: „A esta dirección, por favor.“',
        items: [
          ['¿Me lleva al aeropuerto?', 'Bringen Sie mich zum Flughafen?'],
          ['A esta dirección, por favor', 'Zu dieser Adresse, bitte'],
          ['¿Cuánto cuesta ir al centro?', 'Was kostet die Fahrt ins Zentrum?'],
          ['Pare aquí, por favor', 'Halten Sie hier, bitte'],
          ['Tengo prisa', 'Ich habe es eilig'],
          ['El vuelo', 'Der Flug'],
          ['La puerta de embarque', 'Das Gate'],
          ['He perdido mi maleta', 'Ich habe meinen Koffer verloren'],
        ],
        dialog: {
          title: 'Im Taxi zum Flughafen', npc: 'Taxifahrer',
          lines: [
            ['npc', 'Buenas, ¿adónde vamos?', 'Hallo, wohin geht’s?'],
            ['me', ['Al aeropuerto, por favor. ¿Cuánto cuesta más o menos?', 'Zum Flughafen, bitte. Was kostet das ungefähr?'], ['A la derecha, la cuenta.', 'Nach rechts, die Rechnung.'], ['Una habitación individual.', 'Ein Einzelzimmer.']],
            ['npc', 'Unos treinta euros. Hay bastante tráfico: unos veinte minutos.', 'Ungefähr dreißig Euro. Es ist viel Verkehr: etwa zwanzig Minuten.'],
            ['me', ['Vale. Tengo un poco de prisa, mi vuelo sale a las doce.', 'Okay. Ich habe es etwas eilig, mein Flug geht um zwölf.'], ['Vale. ¡Qué barato, cien euros!', 'Okay. Wie billig, hundert Euro!'], ['Vale. ¿Tienen menú del día?', 'Okay. Haben Sie ein Tagesmenü?']],
            ['npc', 'No se preocupe, llegamos a tiempo. … Ya estamos: terminal uno.', 'Keine Sorge, wir sind rechtzeitig da. … Wir sind da: Terminal eins.'],
            ['me', ['Pare aquí, por favor. ¿Puedo pagar con tarjeta?', 'Halten Sie hier, bitte. Kann ich mit Karte zahlen?'], ['Todo recto, al hotel.', 'Geradeaus, zum Hotel.'], ['¿Me lleva al aeropuerto?', 'Bringen Sie mich zum Flughafen?']],
          ],
        },
      },
    ],
  },

  {
    id: 'compras', title: 'Einkaufen', sub: 'Markt, Kleidung, Souvenirs', icon: 'bag', color: '#c2307a',
    lessons: [
      {
        id: 'compras-1', title: 'Markt & Supermarkt',
        tip: 'Auf dem Markt hörst und sagst du oft „¿Me pone …?“ (Geben Sie mir …?). Mengen: un kilo, medio kilo (ein halbes Kilo), cien gramos.',
        items: [
          ['¿Me pone un kilo de tomates?', 'Geben Sie mir ein Kilo Tomaten?'],
          ['Medio kilo', 'Ein halbes Kilo'],
          ['Cien gramos de jamón', 'Hundert Gramm Schinken'],
          ['El pan', 'Das Brot'],
          ['La fruta', 'Das Obst'],
          ['El queso', 'Der Käse'],
          ['Nada más, gracias', 'Das ist alles, danke'],
          ['Una bolsa, por favor', 'Eine Tüte, bitte'],
          ['¿Tiene agua fría?', 'Haben Sie kaltes Wasser?'],
        ],
        dialog: {
          title: 'Auf dem Wochenmarkt', npc: 'Marktfrau',
          lines: [
            ['npc', '¡Buenos días! ¿Qué le pongo?', 'Guten Morgen! Was darf’s sein?'],
            ['me', ['Un kilo de tomates, por favor.', 'Ein Kilo Tomaten, bitte.'], ['Un kilo de habitación.', 'Ein Kilo Zimmer.'], ['Una mesa en la terraza.', 'Einen Tisch auf der Terrasse.']],
            ['npc', 'Aquí tiene. ¿Algo más?', 'Bitte schön. Sonst noch etwas?'],
            ['me', ['Sí, cien gramos de queso.', 'Ja, hundert Gramm Käse.'], ['Sí, el próximo tren.', 'Ja, der nächste Zug.'], ['Sí, a la izquierda.', 'Ja, nach links.']],
            ['npc', '¿Este queso? Es de aquí y está muy rico.', 'Diesen Käse? Der ist von hier und sehr lecker.'],
            ['me', ['Sí, ese. Nada más, gracias. ¿Cuánto es?', 'Ja, den. Das ist alles, danke. Was macht das?'], ['Hay mucho ruido.', 'Es ist sehr laut.'], ['Solo ida, por favor.', 'Nur Hinfahrt, bitte.']],
            ['npc', 'Son seis euros con ochenta. ¿Quiere bolsa?', 'Das macht sechs Euro achtzig. Möchten Sie eine Tüte?'],
            ['me', ['No, gracias. Aquí tiene.', 'Nein, danke. Bitte schön.'], ['Sí, poco hecho.', 'Ja, blutig.'], ['Ocho euros con sesenta.', 'Acht Euro sechzig.']],
          ],
        },
      },
      {
        id: 'compras-2', title: 'Kleidung',
        tip: '„¿Me lo puedo probar?“ – „lo“ steht für männliche Wörter (el vestido), „la“ für weibliche (la camiseta): „¿Me la puedo probar?“',
        items: [
          ['Solo estoy mirando', 'Ich schaue nur'],
          ['¿Tiene esta camiseta en otra talla?', 'Haben Sie dieses T-Shirt in einer anderen Größe?'],
          ['¿Me lo puedo probar?', 'Kann ich es anprobieren?'],
          ['¿Dónde están los probadores?', 'Wo sind die Umkleidekabinen?'],
          ['Es demasiado grande', 'Es ist zu groß'],
          ['Es demasiado pequeño', 'Es ist zu klein'],
          ['Me queda bien', 'Es passt mir gut'],
          ['¿Lo tiene en negro?', 'Haben Sie es in Schwarz?'],
          ['Me lo llevo', 'Ich nehme es'],
        ],
        dialog: {
          title: 'In der Boutique', npc: 'Verkäufer',
          lines: [
            ['npc', 'Hola, ¿le puedo ayudar en algo?', 'Hallo, kann ich Ihnen helfen?'],
            ['me', ['No, gracias, solo estoy mirando.', 'Nein, danke, ich schaue nur.'], ['Sí, un kilo de tomates.', 'Ja, ein Kilo Tomaten.'], ['Sí, ida y vuelta.', 'Ja, hin und zurück.']],
            ['npc', '¿Qué tal? ¿Le queda bien?', 'Und? Passt es Ihnen?'],
            ['me', ['No, es demasiado pequeño. ¿Lo tiene en una talla más grande?', 'Nein, es ist zu klein. Haben Sie es eine Nummer größer?'], ['No, es demasiado pequeño. ¿Lo tiene más pequeño?', 'Nein, es ist zu klein. Haben Sie es kleiner?'], ['Sí, la contraseña.', 'Ja, das Passwort.']],
            ['npc', 'Sí, aquí tiene. ¿Y ahora?', 'Ja, bitte schön. Und jetzt?'],
            ['me', ['¡Perfecto, me queda bien! Me lo llevo.', 'Perfekt, es passt mir! Ich nehme es.'], ['Tengo prisa, ¿dónde está la playa?', 'Ich habe es eilig, wo ist der Strand?'], ['Es demasiado grande. Me lo llevo.', 'Es ist zu groß. Ich nehme es.']],
          ],
        },
      },
      {
        id: 'compras-3', title: 'Souvenirs & Handeln',
        tip: '„Me gusta“ heißt wörtlich „es gefällt mir“. Bei mehreren Dingen wird daraus „me gustan“: Me gustan los platos.',
        items: [
          ['¿Cuánto cuesta esto?', 'Was kostet das hier?'],
          ['¿Me hace un descuento?', 'Geben Sie mir einen Rabatt?'],
          ['Es un regalo', 'Es ist ein Geschenk'],
          ['¿Me lo envuelve?', 'Können Sie es einpacken?'],
          ['¿Está hecho a mano?', 'Ist das handgemacht?'],
          ['Me gusta mucho', 'Es gefällt mir sehr'],
          ['No me gusta', 'Es gefällt mir nicht'],
          ['¿A qué hora cierran?', 'Wann schließen Sie?'],
        ],
        dialog: {
          title: 'Im Keramikladen in Toledo', npc: 'Verkäuferin',
          lines: [
            ['npc', 'Hola, ¿qué buscas?', 'Hallo, was suchst du?'],
            ['me', ['Busco un regalo para mi madre.', 'Ich suche ein Geschenk für meine Mutter.'], ['Busco el andén cuatro.', 'Ich suche Gleis vier.'], ['Busco la sopa fría.', 'Ich suche die kalte Suppe.']],
            ['npc', 'Mira, estos platos están hechos a mano aquí en Toledo.', 'Schau, diese Teller sind hier in Toledo handgemacht.'],
            ['me', ['¡Me gustan mucho! ¿Cuánto cuestan?', 'Die gefallen mir sehr! Was kosten sie?'], ['No me gustan. ¡Me los llevo todos!', 'Die gefallen mir nicht. Ich nehme alle!'], ['¿Tienen mesa libre?', 'Haben Sie einen Tisch frei?']],
            ['npc', 'Veinticinco euros cada uno.', 'Fünfundzwanzig Euro pro Stück.'],
            ['me', ['¿Me hace un descuento si compro dos?', 'Geben Sie mir Rabatt, wenn ich zwei kaufe?'], ['¿Está incluido el desayuno?', 'Ist das Frühstück inklusive?'], ['¿Cien euros cada uno? ¡Barato!', 'Hundert Euro pro Stück? Billig!']],
            ['npc', 'Vale, los dos por cuarenta y cinco. ¿Te los envuelvo?', 'Okay, beide für fünfundvierzig. Soll ich sie dir einpacken?'],
            ['me', ['Sí, por favor, es un regalo.', 'Ja, bitte, es ist ein Geschenk.'], ['Sí, poco hecho, por favor.', 'Ja, blutig, bitte.'], ['No, ida y vuelta.', 'Nein, hin und zurück.']],
          ],
        },
      },
    ],
  },

  {
    id: 'charla', title: 'Smalltalk & Leute', sub: 'Erzählen, Wetter, verabreden', icon: 'chat', color: '#2f8a46',
    lessons: [
      {
        id: 'charla-1', title: 'Über mich erzählen',
        tip: 'Beim Beruf fällt der Artikel weg: „Soy profesora“ (nicht „una profesora“). Das Alter „hat“ man: „Tengo treinta años“ – wörtlich „ich habe dreißig Jahre“.',
        items: [
          ['¿A qué te dedicas?', 'Was machst du beruflich?'],
          ['Trabajo en una oficina', 'Ich arbeite in einem Büro'],
          ['Soy profesor', 'Ich bin Lehrer', 'Als Frau: „Soy profesora“.', ['Soy profesora']],
          ['Tengo treinta años', 'Ich bin dreißig Jahre alt'],
          ['Estoy casado', 'Ich bin verheiratet', 'Als Frau: „Estoy casada“.', ['Estoy casada']],
          ['Tengo dos hijos', 'Ich habe zwei Kinder'],
          ['Me gusta viajar', 'Ich reise gern'],
          ['En mi tiempo libre', 'In meiner Freizeit'],
          ['¿Y a ti?', 'Und dir? (Antwort auf „me gusta …“)'],
        ],
        dialog: {
          title: 'Auf der Terrasse mit Marta', npc: 'Marta',
          lines: [
            ['npc', '¿Y tú, a qué te dedicas?', 'Und du, was machst du beruflich?'],
            ['me', ['Trabajo en una oficina. ¿Y tú?', 'Ich arbeite in einem Büro. Und du?'], ['Tengo dos cervezas.', 'Ich habe zwei Bier.'], ['Me voy hoy, la factura.', 'Ich reise heute ab, die Rechnung.']],
            ['npc', 'Soy enfermera. ¿Qué te gusta hacer en tu tiempo libre?', 'Ich bin Krankenschwester. Was machst du gern in deiner Freizeit?'],
            ['me', ['Me gusta viajar y cocinar. ¿Y a ti?', 'Ich reise und koche gern. Und du?'], ['Tengo treinta años. ¿Y a ti?', 'Ich bin dreißig. Und dir?'], ['A la derecha, todo recto.', 'Nach rechts, geradeaus.']],
            ['npc', 'A mí me encanta bailar. ¡Y la playa, claro!', 'Ich liebe Tanzen. Und den Strand natürlich!'],
            ['me', ['¡A mí también me encanta la playa!', 'Ich liebe den Strand auch!'], ['No me gusta. Me lo llevo.', 'Gefällt mir nicht. Ich nehme es.'], ['Pare aquí, por favor.', 'Halten Sie hier, bitte.']],
          ],
        },
      },
      {
        id: 'charla-2', title: 'Wetter & Urlaub',
        tip: 'Beim Wetter benutzt man „hace“: hace calor (es ist heiß), hace frío (es ist kalt), hace sol (die Sonne scheint). Aber: llueve / está lloviendo (es regnet).',
        items: [
          ['Hace mucho calor', 'Es ist sehr heiß'],
          ['Hace frío', 'Es ist kalt'],
          ['Hace sol', 'Die Sonne scheint'],
          ['Está lloviendo', 'Es regnet (gerade)'],
          ['¿Es tu primera vez aquí?', 'Bist du zum ersten Mal hier?'],
          ['Estoy de vacaciones', 'Ich bin im Urlaub'],
          ['Me quedo una semana', 'Ich bleibe eine Woche'],
          ['Me encanta esta ciudad', 'Ich liebe diese Stadt'],
          ['¿Qué me recomiendas visitar?', 'Was sollte ich mir anschauen?'],
        ],
        dialog: {
          title: 'Plaudern an der Bushaltestelle', npc: 'Carmen',
          lines: [
            ['npc', '¡Qué calor hace hoy!, ¿no?', 'Ist das heute heiß, oder?'],
            ['me', ['Sí, hace mucho calor. ¡Pero me encanta el sol!', 'Ja, es ist sehr heiß. Aber ich liebe die Sonne!'], ['Sí, hace mucho frío.', 'Ja, es ist sehr kalt.'], ['Sí, un billete de ida.', 'Ja, eine einfache Fahrkarte.']],
            ['npc', '¿Es tu primera vez en Málaga?', 'Bist du zum ersten Mal in Málaga?'],
            ['me', ['Sí, estoy de vacaciones. Me quedo una semana.', 'Ja, ich bin im Urlaub. Ich bleibe eine Woche.'], ['Sí, tengo alergia a los frutos secos.', 'Ja, ich habe eine Nussallergie.'], ['No, solo estoy mirando.', 'Nein, ich schaue nur.']],
            ['npc', '¡Qué bien! ¿Ya has visto la Alcazaba?', 'Wie schön! Hast du schon die Alcazaba gesehen?'],
            ['me', ['Todavía no. ¿Qué más me recomiendas visitar?', 'Noch nicht. Was sollte ich mir sonst noch anschauen?'], ['Sí, poco hecho.', 'Ja, blutig.'], ['La factura, por favor.', 'Die Rechnung, bitte.']],
          ],
        },
      },
      {
        id: 'charla-3', title: 'Sich verabreden',
        tip: '„Quedar“ ist DAS Wort fürs Verabreden: „¿Quedamos mañana?“ (Treffen wir uns morgen?). „Tomar algo“ heißt „etwas trinken gehen“.',
        items: [
          ['¿Tomamos algo?', 'Trinken wir etwas?'],
          ['¿Quedamos mañana?', 'Treffen wir uns morgen?'],
          ['¿A qué hora quedamos?', 'Um wie viel Uhr treffen wir uns?'],
          ['¿Dónde quedamos?', 'Wo treffen wir uns?'],
          ['¡Vale, perfecto!', 'Okay, perfekt!'],
          ['Lo siento, no puedo', 'Tut mir leid, ich kann nicht'],
          ['¿Me das tu número?', 'Gibst du mir deine Nummer?'],
          ['¿Tienes WhatsApp?', 'Hast du WhatsApp?'],
          ['¡Nos vemos!', 'Wir sehen uns!'],
        ],
        dialog: {
          title: 'Einladung zum Konzert', npc: 'Diego',
          lines: [
            ['npc', 'Oye, esta noche hay un concierto en la plaza. ¿Quieres venir?', 'Hey, heute Abend gibt es ein Konzert auf dem Platz. Willst du mitkommen?'],
            ['me', ['¡Sí, me encanta! ¿A qué hora quedamos?', 'Ja, sehr gern! Um wie viel Uhr treffen wir uns?'], ['Una habitación doble.', 'Ein Doppelzimmer.'], ['Me duele la cabeza, ¡vale, perfecto!', 'Ich habe Kopfschmerzen, okay, perfekt!']],
            ['npc', 'A las nueve. ¿Tomamos algo antes?', 'Um neun. Trinken wir vorher etwas?'],
            ['me', ['¡Vale, perfecto! ¿Dónde quedamos?', 'Okay, perfekt! Wo treffen wir uns?'], ['¿A qué hora quedamos?', 'Um wie viel Uhr treffen wir uns?'], ['El aire acondicionado no funciona.', 'Die Klimaanlage funktioniert nicht.']],
            ['npc', 'En el bar de la esquina. ¿Me das tu número?', 'In der Bar an der Ecke. Gibst du mir deine Nummer?'],
            ['me', ['Claro, ¿tienes WhatsApp?', 'Klar, hast du WhatsApp?'], ['Sí, la habitación doscientos cinco.', 'Ja, Zimmer 205.'], ['Tengo treinta años.', 'Ich bin dreißig.']],
            ['npc', '¡Sí! Te escribo. ¡Nos vemos luego!', 'Ja! Ich schreib dir. Bis später!'],
            ['me', ['¡Hasta luego!', 'Bis später!'], ['¡Buenos días, mucho gusto!', 'Guten Morgen, freut mich!'], ['¡Pare aquí!', 'Halten Sie hier!']],
          ],
        },
      },
    ],
  },

  {
    id: 'salud', title: 'Gesundheit & Notfall', sub: 'Apotheke, Arzt, Hilfe', icon: 'cross', color: '#d62f3a',
    lessons: [
      {
        id: 'salud-1', title: 'In der Apotheke',
        tip: '„Me duele …“ heißt „mir tut … weh“: me duele la cabeza (Kopf), me duele el estómago (Bauch). Mehrere Körperteile: „me duelen los pies“.',
        items: [
          ['La farmacia', 'Die Apotheke'],
          ['Me duele la cabeza', 'Ich habe Kopfschmerzen'],
          ['Me duele el estómago', 'Ich habe Bauchschmerzen'],
          ['Me duele la garganta', 'Ich habe Halsschmerzen'],
          ['Tengo fiebre', 'Ich habe Fieber'],
          ['Tengo diarrea', 'Ich habe Durchfall'],
          ['¿Tiene algo para el dolor?', 'Haben Sie etwas gegen Schmerzen?'],
          ['Tiritas', 'Pflaster'],
          ['Crema solar', 'Sonnencreme'],
          ['¿Cuántas veces al día?', 'Wie oft am Tag?'],
        ],
        dialog: {
          title: 'Kopfweh im Urlaub', npc: 'Apothekerin',
          lines: [
            ['npc', 'Buenas tardes, ¿qué le pasa?', 'Guten Tag, was fehlt Ihnen?'],
            ['me', ['Me duele mucho la cabeza y tengo un poco de fiebre.', 'Ich habe starke Kopfschmerzen und etwas Fieber.'], ['Me gusta mucho la cabeza.', 'Der Kopf gefällt mir sehr.'], ['Quería una mesa para dos.', 'Ich hätte gern einen Tisch für zwei.']],
            ['npc', 'Le doy este paracetamol. ¿Tiene alergia a algún medicamento?', 'Ich gebe Ihnen dieses Paracetamol. Sind Sie gegen ein Medikament allergisch?'],
            ['me', ['No, a ninguno. ¿Cuántas veces al día?', 'Nein, gegen keins. Wie oft am Tag?'], ['No, solo ida.', 'Nein, nur Hinfahrt.'], ['Sí, a la habitación.', 'Ja, gegen das Zimmer.']],
            ['npc', 'Una pastilla cada ocho horas, después de comer.', 'Eine Tablette alle acht Stunden, nach dem Essen.'],
            ['me', ['Vale, cada ocho horas. ¡Muchas gracias!', 'Okay, alle acht Stunden. Vielen Dank!'], ['Vale, cada dos horas. ¡Muchas gracias!', 'Okay, alle zwei Stunden. Vielen Dank!'], ['Vale, cada cuatro horas. ¡Muchas gracias!', 'Okay, alle vier Stunden. Vielen Dank!']],
          ],
        },
      },
      {
        id: 'salud-2', title: 'Beim Arzt',
        tip: 'Die Europäische Krankenversicherungskarte (Rückseite deiner Gesundheitskarte) gilt in staatlichen Praxen und Krankenhäusern. Für private Ärzte brauchst du meist eine Reiseversicherung.',
        items: [
          ['Necesito un médico', 'Ich brauche einen Arzt'],
          ['¿Dónde está el hospital?', 'Wo ist das Krankenhaus?'],
          ['Me encuentro mal', 'Mir geht es schlecht'],
          ['Estoy mareado', 'Mir ist schwindelig', 'Als Frau: „Estoy mareada“.', ['Estoy mareada']],
          ['Desde ayer', 'Seit gestern'],
          ['Tomo esta medicación', 'Ich nehme dieses Medikament'],
          ['Me he cortado', 'Ich habe mich geschnitten'],
          ['Tengo seguro de viaje', 'Ich habe eine Reiseversicherung'],
          ['La tarjeta sanitaria europea', 'Die Europäische Krankenversicherungskarte'],
        ],
        dialog: {
          title: 'In der Arztpraxis', npc: 'Ärztin',
          lines: [
            ['npc', 'Hola, siéntese. ¿Qué le pasa?', 'Hallo, setzen Sie sich. Was fehlt Ihnen?'],
            ['me', ['Me encuentro mal. Me duele el estómago.', 'Mir geht es schlecht. Ich habe Bauchschmerzen.'], ['Me encuentro muy bien, gracias.', 'Mir geht es sehr gut, danke.'], ['Me lo llevo.', 'Ich nehme es.']],
            ['npc', '¿Desde cuándo?', 'Seit wann?'],
            ['me', ['Desde ayer por la noche.', 'Seit gestern Abend.'], ['A las nueve en el bar.', 'Um neun in der Bar.'], ['Para tres noches.', 'Für drei Nächte.']],
            ['npc', 'Vale. ¿Toma alguna medicación?', 'Okay. Nehmen Sie Medikamente?'],
            ['me', ['No, ninguna. Tengo seguro de viaje.', 'Nein, keine. Ich habe eine Reiseversicherung.'], ['Sí, una caña y patatas bravas.', 'Ja, ein kleines Bier und Patatas bravas.'], ['Sí, ida y vuelta.', 'Ja, hin und zurück.']],
            ['npc', 'No es grave. Beba mucha agua y descanse.', 'Es ist nichts Ernstes. Trinken Sie viel Wasser und ruhen Sie sich aus.'],
            ['me', ['Muchas gracias, doctora.', 'Vielen Dank, Frau Doktor.'], ['¡Salud! Otra cerveza.', 'Prost! Noch ein Bier.'], ['¿Me hace un descuento?', 'Geben Sie mir einen Rabatt?']],
          ],
        },
      },
      {
        id: 'salud-3', title: 'Notfall',
        tip: 'Notruf in Spanien und der ganzen EU: 112 – kostenlos, rund um die Uhr, oft auch auf Englisch. Sag zuerst, WAS passiert ist und WO du bist.',
        items: [
          ['¡Ayuda!', 'Hilfe!'],
          ['¡Llame a una ambulancia!', 'Rufen Sie einen Krankenwagen!'],
          ['¡Llame a la policía!', 'Rufen Sie die Polizei!'],
          ['Es urgente', 'Es ist dringend'],
          ['Ha habido un accidente', 'Es gab einen Unfall'],
          ['Me han robado la cartera', 'Man hat mir den Geldbeutel gestohlen'],
          ['He perdido mi pasaporte', 'Ich habe meinen Pass verloren'],
          ['Estoy en la calle Mayor', 'Ich bin in der Calle Mayor'],
          ['¿Dónde está la comisaría?', 'Wo ist die Polizeiwache?'],
          ['La embajada alemana', 'Die deutsche Botschaft', 'Österreich: la embajada de Austria, Schweiz: la embajada de Suiza.'],
        ],
        dialog: {
          title: 'Auf der Polizeiwache', npc: 'Polizistin',
          lines: [
            ['npc', 'Buenas, ¿qué ha pasado?', 'Guten Tag, was ist passiert?'],
            ['me', ['Me han robado la cartera en el metro.', 'Man hat mir in der Metro den Geldbeutel gestohlen.'], ['Me gusta mucho el metro.', 'Die Metro gefällt mir sehr.'], ['Quería reservar una mesa.', 'Ich würde gern einen Tisch reservieren.']],
            ['npc', '¿Qué llevaba en la cartera?', 'Was war im Geldbeutel?'],
            ['me', ['Dinero, mis tarjetas y el pasaporte.', 'Geld, meine Karten und der Pass.'], ['Desde ayer, a la derecha.', 'Seit gestern, nach rechts.'], ['Una ración de croquetas.', 'Eine Portion Kroketten.']],
            ['npc', 'Vale. Tiene que rellenar esta denuncia. Para el pasaporte, vaya a su embajada.', 'Okay. Sie müssen diese Anzeige ausfüllen. Für den Pass gehen Sie zu Ihrer Botschaft.'],
            ['me', ['Entendido. ¿Dónde está la embajada alemana?', 'Verstanden. Wo ist die deutsche Botschaft?'], ['Entendido. ¿Dónde están los probadores?', 'Verstanden. Wo sind die Umkleidekabinen?'], ['Entendido. ¿Qué tapas tienen?', 'Verstanden. Welche Tapas haben Sie?']],
            ['npc', 'Le doy la dirección. No se preocupe.', 'Ich gebe Ihnen die Adresse. Machen Sie sich keine Sorgen.'],
            ['me', ['Muchas gracias por su ayuda.', 'Vielen Dank für Ihre Hilfe.'], ['De nada.', 'Gern geschehen.'], ['¡Salud!', 'Prost!']],
          ],
        },
      },
    ],
  },

  {
    id: 'ocio', title: 'Strand & Ausflüge', sub: 'Baden, Museen, Touren', icon: 'sun', color: '#0a93b5',
    lessons: [
      {
        id: 'ocio-1', title: 'Am Strand',
        tip: 'Achte auf die Flaggen: bandera verde (grün) = Baden erlaubt, amarilla (gelb) = Vorsicht, roja (rot) = Baden verboten.',
        items: [
          ['La playa', 'Der Strand'],
          ['El mar', 'Das Meer'],
          ['¿Se puede nadar aquí?', 'Kann man hier schwimmen?'],
          ['Una sombrilla', 'Ein Sonnenschirm'],
          ['Dos hamacas', 'Zwei Liegen'],
          ['¿Cuánto cuesta alquilar una hamaca?', 'Was kostet es, eine Liege zu mieten?'],
          ['El agua está fría', 'Das Wasser ist kalt'],
          ['¿Hay medusas?', 'Gibt es Quallen?'],
          ['La bandera roja', 'Die rote Flagge'],
        ],
        dialog: {
          title: 'Liegen mieten', npc: 'Strandverleiher',
          lines: [
            ['npc', '¡Hola! ¿Queréis hamacas?', 'Hallo! Wollt ihr Liegen?'],
            ['me', ['Sí, dos hamacas y una sombrilla. ¿Cuánto cuesta?', 'Ja, zwei Liegen und einen Sonnenschirm. Was kostet das?'], ['Sí, una habitación con vistas al mar.', 'Ja, ein Zimmer mit Meerblick.'], ['Sí, me duele la garganta.', 'Ja, ich habe Halsschmerzen.']],
            ['npc', 'Quince euros todo el día.', 'Fünfzehn Euro für den ganzen Tag.'],
            ['me', ['Vale. ¿Se puede nadar hoy? ¿Hay medusas?', 'Okay. Kann man heute schwimmen? Gibt es Quallen?'], ['Vale. ¿A qué hora sale el tren?', 'Okay. Wann fährt der Zug ab?'], ['Vale. ¿Me lo puedo probar?', 'Okay. Kann ich es anprobieren?']],
            ['npc', 'Hoy hay bandera amarilla. Podéis nadar, pero con cuidado.', 'Heute ist gelbe Flagge. Ihr könnt schwimmen, aber vorsichtig.'],
            ['me', ['Entendido, con cuidado. ¡Gracias!', 'Verstanden, vorsichtig. Danke!'], ['¿Bandera roja? Entonces no nadamos.', 'Rote Flagge? Dann schwimmen wir nicht.'], ['¿Bandera verde? ¡Sin problema!', 'Grüne Flagge? Kein Problem!']],
          ],
        },
      },
      {
        id: 'ocio-2', title: 'Ausflüge & Museen',
        tip: 'Viele Museen in Spanien sind zu bestimmten Zeiten gratis, oft am Sonntagnachmittag. Frag einfach: „¿Hay entrada gratuita?“',
        items: [
          ['Dos entradas, por favor', 'Zwei Eintrittskarten, bitte'],
          ['¿Hay descuento para estudiantes?', 'Gibt es Studentenrabatt?'],
          ['¿A qué hora abre?', 'Um wie viel Uhr öffnet es?'],
          ['¿Está abierto hoy?', 'Ist heute geöffnet?'],
          ['Cerrado', 'Geschlossen'],
          ['¿Hay visitas guiadas?', 'Gibt es Führungen?'],
          ['¿Se pueden hacer fotos?', 'Darf man Fotos machen?'],
          ['Una excursión', 'Ein Ausflug'],
          ['¿Nos puede hacer una foto?', 'Können Sie ein Foto von uns machen?'],
        ],
        dialog: {
          title: 'An der Museumskasse', npc: 'Kassiererin',
          lines: [
            ['npc', 'Hola, buenos días. ¿Cuántas entradas?', 'Hallo, guten Morgen. Wie viele Eintrittskarten?'],
            ['me', ['Dos entradas, por favor. ¿Hay visitas guiadas?', 'Zwei Karten, bitte. Gibt es Führungen?'], ['Dos cafés con leche.', 'Zwei Milchkaffee.'], ['Dos noches, por favor.', 'Zwei Nächte, bitte.']],
            ['npc', 'Sí, en inglés a las doce y en español a las once.', 'Ja, auf Englisch um zwölf und auf Spanisch um elf.'],
            ['me', ['¡En español, a las once! Así practico. ¿Se pueden hacer fotos?', 'Auf Spanisch, um elf! So übe ich. Darf man Fotos machen?'], ['En español, a las doce, por favor.', 'Auf Spanisch, um zwölf, bitte.'], ['Lo siento, no hay agua caliente.', 'Tut mir leid, es gibt kein warmes Wasser.']],
            ['npc', 'Sí, pero sin flash. Son veinticuatro euros.', 'Ja, aber ohne Blitz. Das macht vierundzwanzig Euro.'],
            ['me', ['Aquí tiene. ¡Muchas gracias!', 'Bitte schön. Vielen Dank!'], ['Me duele la garganta.', 'Ich habe Halsschmerzen.'], ['¿Tienes WhatsApp?', 'Hast du WhatsApp?']],
          ],
        },
      },
    ],
  },
];

// ---- Abgeleitete Strukturen -------------------------------------------------

export function itemKey(es) {
  return es.toLowerCase().normalize('NFC').replace(/[¿?¡!.,]/g, '').replace(/\s+/g, ' ').trim();
}

export const ITEMS = new Map();   // key → item
export const LESSONS = new Map(); // id → lesson (mit path)

for (const path of PATHS) {
  path.lessons.forEach((lesson, i) => {
    lesson.path = path;
    lesson.index = i;
    lesson.items = lesson.items.map(([es, de, note, alt]) => {
      const key = itemKey(es);
      if (!ITEMS.has(key)) ITEMS.set(key, { key, es, de, note: note || '', alt: alt || [], lesson: lesson.id, path: path.id });
      return ITEMS.get(key);
    });
    LESSONS.set(lesson.id, lesson);
  });
}

export const TOTAL_ITEMS = ITEMS.size;
