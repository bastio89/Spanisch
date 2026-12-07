// Kursinhalte: Lernpfade → Lektionen → Vokabeln/Sätze + Gesprächssimulation.
// Schwerpunkt: mexikanisches Spanisch (Wortschatz, Pesos, Alltag in Mexiko).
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
        tip: 'Fragen beginnen im Spanischen mit ¿ und Ausrufe mit ¡. In Mexiko sagt man „Buenos días“ bis zum Mittag, danach „Buenas tardes“ und ab der Dunkelheit „Buenas noches“. Oft hörst du auch einfach „¡Buenas!“.',
        items: [
          ['Hola', 'Hallo'],
          ['Buenos días', 'Guten Morgen'],
          ['Buenas tardes', 'Guten Tag (nachmittags)'],
          ['Buenas noches', 'Guten Abend / Gute Nacht'],
          ['¿Cómo estás?', 'Wie geht’s dir?'],
          ['Muy bien, gracias', 'Sehr gut, danke'],
          ['¿Y tú?', 'Und dir?'],
          ['Adiós', 'Tschüss / Auf Wiedersehen'],
          ['Hasta luego', 'Bis später'],
          ['Nos vemos', 'Bis bald / Man sieht sich'],
        ],
        dialog: {
          title: 'Morgens im Hostel', npc: 'Lupita',
          lines: [
            ['npc', '¡Hola! Buenos días.', 'Hallo! Guten Morgen.'],
            ['me', ['¡Hola! Buenos días.', 'Hallo! Guten Morgen.'], ['Buenas noches, adiós.', 'Gute Nacht, tschüss.'], ['La cuenta, por favor.', 'Die Rechnung, bitte.']],
            ['npc', '¿Cómo estás?', 'Wie geht’s dir?'],
            ['me', ['Muy bien, gracias. ¿Y tú?', 'Sehr gut, danke. Und dir?'], ['Hasta luego.', 'Bis später.'], ['Sí, una mesa.', 'Ja, einen Tisch.']],
            ['npc', 'Muy bien también. ¡Nos vemos!', 'Auch sehr gut. Bis bald!'],
            ['me', ['¡Adiós, hasta luego!', 'Tschüss, bis später!'], ['¿Cómo estás?', 'Wie geht’s dir?'], ['Buenos días.', 'Guten Morgen.']],
          ],
        },
      },
      {
        id: 'hola-2', title: 'Ich stelle mich vor',
        tip: 'Beim Kennenlernen sagt man in Mexiko meist „Mucho gusto“ (freut mich) – die Antwort darauf ist „Igualmente“ (gleichfalls). Viele Wörter haben eine männliche (-o) und eine weibliche (-a) Form: alemán / alemana.',
        items: [
          ['¿Cómo te llamas?', 'Wie heißt du?'],
          ['Me llamo Ana', 'Ich heiße Ana'],
          ['Mucho gusto', 'Freut mich'],
          ['Igualmente', 'Gleichfalls'],
          ['Encantado', 'Sehr erfreut', 'Als Frau sagst du „Encantada“.', ['Encantada']],
          ['¿De dónde eres?', 'Woher kommst du?'],
          ['Soy de Alemania', 'Ich komme aus Deutschland', 'Österreich = Austria, Schweiz = Suiza.'],
          ['Soy alemán', 'Ich bin Deutscher', 'Als Frau: „Soy alemana“.', ['Soy alemana']],
          ['¿Dónde vives?', 'Wo wohnst du?'],
          ['Vivo en Berlín', 'Ich wohne in Berlin'],
        ],
        dialog: {
          title: 'Kennenlernen in der Hostelküche', npc: 'Carlos',
          lines: [
            ['npc', '¡Hola! Me llamo Carlos. ¿Cómo te llamas?', 'Hallo! Ich heiße Carlos. Wie heißt du?'],
            ['me', ['Me llamo {name}.', 'Ich heiße {name}.'], ['Muy bien, gracias.', 'Sehr gut, danke.'], ['Vivo en un hotel.', 'Ich wohne in einem Hotel.']],
            ['npc', 'Mucho gusto, {name}. ¿De dónde eres?', 'Freut mich, {name}. Woher kommst du?'],
            ['me', ['Igualmente. Soy de Alemania. ¿Y tú?', 'Gleichfalls. Ich komme aus Deutschland. Und du?'], ['Me llamo Carlos.', 'Ich heiße Carlos.'], ['Adiós, buenas noches.', 'Tschüss, gute Nacht.']],
            ['npc', 'Soy de Guadalajara, pero vivo en la Ciudad de México.', 'Ich bin aus Guadalajara, aber ich wohne in Mexiko-Stadt.'],
            ['me', ['¡Qué padre! Yo vivo en Berlín.', 'Wie cool! Ich wohne in Berlin.'], ['¿Cómo te llamas?', 'Wie heißt du?'], ['Una cerveza, por favor.', 'Ein Bier, bitte.']],
          ],
        },
      },
      {
        id: 'hola-3', title: 'Wie bitte? – Retter-Sätze',
        tip: '„¿Mande?“ ist das typisch mexikanische, höfliche „Wie bitte?“ – du hörst es überall. Mit „Disculpe“ sprichst du jemanden an oder entschuldigst dich. „Usted“ ist die höfliche Sie-Form: „¿Habla inglés?“ = „Sprechen Sie Englisch?“',
        items: [
          ['Por favor', 'Bitte (wenn man um etwas bittet)'],
          ['Gracias', 'Danke'],
          ['De nada', 'Gern geschehen'],
          ['Disculpe', 'Entschuldigen Sie'],
          ['¿Mande?', 'Wie bitte? (typisch mexikanisch)'],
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
            ['npc', 'Disculpa, ¿sabes dónde está la estación del metro?', 'Entschuldige, weißt du, wo die Metrostation ist? (sehr schnell gesprochen)'],
            ['me', ['¿Mande? No entiendo. Más despacio, por favor.', 'Wie bitte? Ich verstehe nicht. Langsamer, bitte.'], ['De nada.', 'Gern geschehen.'], ['Me llamo Ana.', 'Ich heiße Ana.']],
            ['npc', 'Claro. ¿La es-ta-ción del me-tro?', 'Klar. Die Me-tro-sta-tion?'],
            ['me', ['Lo siento, no soy de aquí. Hablo un poco de español.', 'Tut mir leid, ich bin nicht von hier. Ich spreche ein bisschen Spanisch.'], ['¿Cómo estás? Muy bien.', 'Wie geht’s dir? Sehr gut.'], ['Una cerveza, por favor.', 'Ein Bier, bitte.']],
            ['npc', '¡Ah, ok! No te preocupes. ¡Gracias!', 'Ah, okay! Keine Sorge. Danke!'],
            ['me', ['De nada. ¡Adiós!', 'Gern geschehen. Tschüss!'], ['Más despacio, por favor.', 'Langsamer, bitte.'], ['¿Habla inglés?', 'Sprechen Sie Englisch?']],
          ],
        },
      },
    ],
  },

  {
    id: 'numeros', title: 'Zahlen & Bezahlen', sub: 'Pesos, Uhrzeit, Kasse', icon: 'coins', color: '#6b3fd6',
    lessons: [
      {
        id: 'numeros-1', title: 'Zahlen 1–10',
        tip: 'Zahlen brauchst du überall: Preise, Zimmer, Busnummern. „Uno“ wird vor männlichen Wörtern zu „un“: un taco, un boleto.',
        items: [
          ['uno', 'eins'], ['dos', 'zwei'], ['tres', 'drei'], ['cuatro', 'vier'], ['cinco', 'fünf'],
          ['seis', 'sechs'], ['siete', 'sieben'], ['ocho', 'acht'], ['nueve', 'neun'], ['diez', 'zehn'],
        ],
        dialog: {
          title: 'In der Tiendita an der Ecke', npc: 'Verkäufer',
          lines: [
            ['npc', 'Buenas, ¿qué le doy?', 'Hallo, was darf ich Ihnen geben?'],
            ['me', ['Dos chicles, por favor.', 'Zwei Kaugummis, bitte.'], ['Me llamo Pedro.', 'Ich heiße Pedro.'], ['Muy bien, ¿y tú?', 'Sehr gut, und dir?']],
            ['npc', 'Son seis pesos.', 'Das macht sechs Pesos.'],
            ['me', ['Seis pesos. Aquí tiene.', 'Sechs Pesos. Bitte schön.'], ['Diez pesos. Aquí tiene.', 'Zehn Pesos. Bitte schön.'], ['Tres pesos. Aquí tiene.', 'Drei Pesos. Bitte schön.']],
            ['npc', '¡Gracias! Que le vaya bien.', 'Danke! Alles Gute.'],
            ['me', ['¡Gracias, adiós!', 'Danke, tschüss!'], ['¿Qué le doy?', 'Was darf ich Ihnen geben?'], ['No entiendo.', 'Ich verstehe nicht.']],
          ],
        },
      },
      {
        id: 'numeros-2', title: 'Zahlen bis 1000',
        tip: 'In Mexiko zahlst du in Pesos – und das $-Zeichen auf Preisschildern bedeutet Pesos, nicht Dollar! Ab 31 verbindest du mit „y“: treinta y cinco. Achtung bei 500: „quinientos“.',
        items: [
          ['once', 'elf'], ['quince', 'fünfzehn'], ['veinte', 'zwanzig'], ['treinta', 'dreißig'],
          ['cincuenta', 'fünfzig'], ['cien', 'hundert'], ['doscientos', 'zweihundert'],
          ['quinientos', 'fünfhundert'], ['mil', 'tausend'],
        ],
        dialog: {
          title: 'Auf dem Kunsthandwerksmarkt', npc: 'Verkäuferin',
          lines: [
            ['npc', 'Buenas. La playera cuesta doscientos pesos.', 'Hallo. Das T-Shirt kostet zweihundert Pesos.'],
            ['me', ['¿Doscientos? ¿Y dos por trescientos?', 'Zweihundert? Und zwei für dreihundert?'], ['¿Quince pesos? ¡Qué barato!', 'Fünfzehn Pesos? Wie billig!'], ['¿Mil pesos? ¡Perfecto!', 'Tausend Pesos? Perfekt!']],
            ['npc', 'Mmm… las dos por trescientos cincuenta.', 'Hmm … beide für dreihundertfünfzig.'],
            ['me', ['Sale, trescientos cincuenta pesos.', 'Abgemacht, dreihundertfünfzig Pesos.'], ['Sale, quinientos pesos.', 'Abgemacht, fünfhundert Pesos.'], ['Sale, cincuenta pesos.', 'Abgemacht, fünfzig Pesos.']],
            ['npc', '¡Gracias! Que le vaya bien.', 'Danke! Alles Gute.'],
            ['me', ['¡Igualmente! Adiós.', 'Gleichfalls! Tschüss.'], ['Buenos días, ¿cómo estás?', 'Guten Morgen, wie geht’s dir?'], ['No, gracias.', 'Nein, danke.']],
          ],
        },
      },
      {
        id: 'numeros-3', title: 'Preise & Bezahlen',
        tip: '„¿Cuánto cuesta?“ für eine Sache, „¿Cuánto cuestan?“ für mehrere. Auf Märkten und an Straßenständen zahlst du fast immer bar – hab kleine Scheine und Münzen dabei, große Scheine kann oft niemand wechseln.',
        items: [
          ['¿Cuánto cuesta?', 'Wie viel kostet das?'],
          ['¿Cuánto es?', 'Wie viel macht das?'],
          ['Está muy caro', 'Das ist sehr teuer'],
          ['Está barato', 'Das ist günstig'],
          ['¿Puedo pagar con tarjeta?', 'Kann ich mit Karte zahlen?'],
          ['En efectivo', 'In bar'],
          ['Aquí tiene', 'Bitte schön (beim Überreichen)'],
          ['El cambio', 'Das Wechselgeld'],
          ['¿Tiene cambio?', 'Haben Sie Wechselgeld?'],
          ['¿Dónde hay un cajero?', 'Wo gibt es einen Geldautomaten?'],
        ],
        dialog: {
          title: 'An der Supermarktkasse', npc: 'Kassierer',
          lines: [
            ['npc', 'Buenas tardes. Son ciento cincuenta pesos.', 'Guten Tag. Das macht hundertfünfzig Pesos.'],
            ['me', ['¿Puedo pagar con tarjeta?', 'Kann ich mit Karte zahlen?'], ['¿De dónde eres?', 'Woher kommst du?'], ['Está barato, adiós.', 'Das ist günstig, tschüss.']],
            ['npc', 'Lo siento, la terminal no sirve. Solo efectivo.', 'Tut mir leid, das Kartengerät geht nicht. Nur bar.'],
            ['me', ['Ok, en efectivo. Aquí tiene quinientos.', 'Okay, in bar. Hier sind fünfhundert.'], ['Ok, con tarjeta.', 'Okay, mit Karte.'], ['Más despacio, gracias.', 'Langsamer, danke.']],
            ['npc', '¿No tiene más chico? No tengo cambio.', 'Haben Sie es nicht kleiner? Ich habe kein Wechselgeld.'],
            ['me', ['Sí, aquí tiene doscientos.', 'Ja, hier sind zweihundert.'], ['Sí, aquí tiene mil.', 'Ja, hier sind tausend.'], ['¿Dónde vives?', 'Wo wohnst du?']],
            ['npc', 'Perfecto. Aquí está su cambio: cincuenta pesos.', 'Perfekt. Hier ist Ihr Wechselgeld: fünfzig Pesos.'],
            ['me', ['Muchas gracias. ¡Hasta luego!', 'Vielen Dank. Bis später!'], ['¿Cuánto cuesta?', 'Wie viel kostet das?'], ['Está muy caro.', 'Das ist sehr teuer.']],
          ],
        },
      },
      {
        id: 'numeros-4', title: 'Uhrzeit & Tage',
        tip: 'Uhrzeit: „Es la una“ (1 Uhr), aber „Son las dos, las tres …“. „Y media“ heißt halb – aber NACH der Stunde: „las tres y media“ = 3:30! Und Vorsicht bei „ahorita“: Das kann „sofort“ heißen – oder „irgendwann später“.',
        items: [
          ['¿Qué hora es?', 'Wie spät ist es?'],
          ['Son las dos', 'Es ist zwei Uhr'],
          ['Son las tres y media', 'Es ist halb vier (3:30)'],
          ['¿A qué hora?', 'Um wie viel Uhr?'],
          ['Hoy', 'Heute'],
          ['Mañana', 'Morgen'],
          ['Ayer', 'Gestern'],
          ['Ahorita', 'Gleich / sofort', 'Typisch mexikanisch – kann auch „irgendwann später“ bedeuten.'],
          ['El lunes', 'Am Montag'],
          ['El fin de semana', 'Das Wochenende'],
        ],
        dialog: {
          title: 'In der Touristeninformation', npc: 'Mitarbeiterin',
          lines: [
            ['npc', 'Buenos días, ¿en qué le puedo ayudar?', 'Guten Tag, wie kann ich Ihnen helfen?'],
            ['me', ['¿A qué hora abre el museo?', 'Um wie viel Uhr öffnet das Museum?'], ['Son las tres y media.', 'Es ist halb vier.'], ['Ayer, gracias.', 'Gestern, danke.']],
            ['npc', 'Hoy abre a las diez. Pero mañana es lunes y está cerrado.', 'Heute öffnet es um zehn. Aber morgen ist Montag und es ist geschlossen.'],
            ['me', ['Entonces voy hoy. ¡Gracias!', 'Dann gehe ich heute. Danke!'], ['Entonces voy mañana. ¡Gracias!', 'Dann gehe ich morgen. Danke!'], ['¿Qué hora es? Buenas noches.', 'Wie spät ist es? Gute Nacht.']],
            ['npc', 'De nada. ¡Que le vaya bien!', 'Gern geschehen. Alles Gute!'],
            ['me', ['Gracias, igualmente.', 'Danke, gleichfalls.'], ['Son las dos.', 'Es ist zwei Uhr.'], ['¿A qué hora?', 'Um wie viel Uhr?']],
          ],
        },
      },
    ],
  },

  {
    id: 'cafe', title: 'Café & Taquería', sub: 'Kaffee, Tacos, Rechnung', icon: 'cup', color: '#8a5a3c',
    lessons: [
      {
        id: 'cafe-1', title: 'Kaffee & Getränke',
        tip: 'Höflich bestellen geht mit „¿Me da …, por favor?“ (Geben Sie mir …?). Probier unbedingt einen „café de olla“ – Kaffee mit Zimt und Rohrzucker – und die „aguas frescas“, frische Fruchtgetränke.',
        items: [
          ['Un café americano', 'Ein Filterkaffee (Americano)'],
          ['Un café con leche', 'Ein Milchkaffee'],
          ['Un café de olla', 'Ein Kaffee mit Zimt (mexikanisch)'],
          ['Un té', 'Ein Tee'],
          ['Un jugo de naranja', 'Ein Orangensaft'],
          ['Un agua de jamaica', 'Ein Hibiskus-Getränk', '„Aguas frescas“ gibt es auch als horchata (Reis & Zimt) oder tamarindo.'],
          ['¿Me da un café, por favor?', 'Geben Sie mir bitte einen Kaffee?'],
          ['Para llevar', 'Zum Mitnehmen'],
          ['Para aquí', 'Zum Hiertrinken'],
        ],
        dialog: {
          title: 'Frühstück im Café', npc: 'Mesero',
          lines: [
            ['npc', '¡Buenos días! ¿Qué le sirvo?', 'Guten Morgen! Was darf ich Ihnen bringen?'],
            ['me', ['Un café con leche, por favor.', 'Einen Milchkaffee, bitte.'], ['Me llamo Ana, ¿y tú?', 'Ich heiße Ana, und du?'], ['Son las tres.', 'Es ist drei Uhr.']],
            ['npc', '¿Para aquí o para llevar?', 'Zum Hiertrinken oder zum Mitnehmen?'],
            ['me', ['Para llevar, por favor.', 'Zum Mitnehmen, bitte.'], ['Con tarjeta, por favor.', 'Mit Karte, bitte.'], ['Hablo un poco de español.', 'Ich spreche ein bisschen Spanisch.']],
            ['npc', '¿Algo más?', 'Sonst noch etwas?'],
            ['me', ['Sí, un jugo de naranja también.', 'Ja, auch einen Orangensaft.'], ['Sí, el lunes.', 'Ja, am Montag.'], ['No entiendo, ¿qué hora es?', 'Ich verstehe nicht, wie spät ist es?']],
            ['npc', 'Muy bien. Son noventa pesos.', 'Sehr gut. Das macht neunzig Pesos.'],
            ['me', ['Aquí tiene. ¡Gracias!', 'Bitte schön. Danke!'], ['Buenas noches.', 'Gute Nacht.'], ['¿Dónde vives?', 'Wo wohnst du?']],
          ],
        },
      },
      {
        id: 'cafe-2', title: 'In der Taquería',
        tip: 'Tacos bestellt man meist „con todo“ – mit Zwiebeln und Koriander. Frag vor den Soßen lieber: „¿Pica?“ – Ist das scharf? Eine „orden“ ist eine Portion, meist drei bis fünf Tacos.',
        items: [
          ['Una orden de tacos al pastor', 'Eine Portion Tacos al pastor'],
          ['Con todo', 'Mit allem (Zwiebeln & Koriander)'],
          ['Sin cebolla', 'Ohne Zwiebeln'],
          ['¿Pica?', 'Ist es scharf?'],
          ['Una cerveza', 'Ein Bier'],
          ['Una michelada', 'Ein Bier mit Limette, Salz & Chili'],
          ['Un refresco', 'Ein Softdrink'],
          ['Para compartir', 'Zum Teilen'],
          ['¡Salud!', 'Prost!'],
        ],
        dialog: {
          title: 'Abends in der Taquería', npc: 'Taquero',
          lines: [
            ['npc', '¡Buenas noches! ¿Qué les doy?', 'Guten Abend! Was darf ich euch geben?'],
            ['me', ['Una orden de tacos al pastor, por favor.', 'Eine Portion Tacos al pastor, bitte.'], ['Un recibo para el seguro.', 'Eine Quittung für die Versicherung.'], ['Soy de Alemania. Adiós.', 'Ich komme aus Deutschland. Tschüss.']],
            ['npc', '¿Con todo?', 'Mit allem?'],
            ['me', ['Sí, con todo. ¿La salsa pica?', 'Ja, mit allem. Ist die Soße scharf?'], ['Sí, con tarjeta.', 'Ja, mit Karte.'], ['No, mañana.', 'Nein, morgen.']],
            ['npc', 'La verde pica poquito, la roja pica mucho.', 'Die grüne ist ein bisschen scharf, die rote sehr scharf.'],
            ['me', ['Entonces la verde, por favor. Y dos cervezas.', 'Dann die grüne, bitte. Und zwei Bier.'], ['Entonces la roja – ¡no me gusta el picante!', 'Dann die rote – ich mag nichts Scharfes!'], ['Un café de olla para llevar.', 'Einen Café de olla zum Mitnehmen.']],
            ['npc', '¡Ahorita se las traigo!', 'Ich bringe sie euch gleich!'],
            ['me', ['¡Gracias! ¡Salud!', 'Danke! Prost!'], ['Disculpe, no funciona.', 'Entschuldigung, es funktioniert nicht.'], ['¿Cómo te llamas?', 'Wie heißt du?']],
          ],
        },
      },
      {
        id: 'cafe-3', title: 'Die Rechnung, bitte',
        tip: 'In Mexiko gibt man im Restaurant etwa 10–15 % Trinkgeld („propina“), am besten bar. Die Rechnung kommt erst, wenn du danach fragst – ein Blick und „¡La cuenta, por favor!“ genügen.',
        items: [
          ['La cuenta, por favor', 'Die Rechnung, bitte'],
          ['¿Cuánto le debo?', 'Was schulde ich Ihnen?'],
          ['¿Está incluida la propina?', 'Ist das Trinkgeld inklusive?'],
          ['Pagamos juntos', 'Wir zahlen zusammen'],
          ['Pagamos por separado', 'Wir zahlen getrennt'],
          ['Quédese con el cambio', 'Stimmt so'],
          ['¿Dónde está el baño?', 'Wo ist die Toilette?'],
          ['Estuvo todo muy rico', 'Es war alles sehr lecker'],
          ['La propina', 'Das Trinkgeld'],
        ],
        dialog: {
          title: 'Zahlen nach dem Essen', npc: 'Mesera',
          lines: [
            ['npc', '¿Algo más?', 'Noch etwas?'],
            ['me', ['No, gracias. La cuenta, por favor.', 'Nein, danke. Die Rechnung, bitte.'], ['Sí, soy alemán.', 'Ja, ich bin Deutscher.'], ['Hola, buenos días.', 'Hallo, guten Morgen.']],
            ['npc', '¿Juntos o por separado?', 'Zusammen oder getrennt?'],
            ['me', ['Juntos, por favor. ¿Puedo pagar con tarjeta?', 'Zusammen, bitte. Kann ich mit Karte zahlen?'], ['A las tres y media.', 'Um halb vier.'], ['Para llevar, por favor.', 'Zum Mitnehmen, bitte.']],
            ['npc', 'Claro, ahorita le traigo la terminal. Son cuatrocientos pesos.', 'Klar, ich bringe Ihnen gleich das Kartengerät. Das macht vierhundert Pesos.'],
            ['me', ['Aquí tiene. ¡Estuvo todo muy rico!', 'Bitte schön. Es war alles sehr lecker!'], ['Está muy barato, no gracias.', 'Das ist sehr günstig, nein danke.'], ['¿Dónde vives?', 'Wo wohnst du?']],
            ['npc', '¡Muchas gracias! Vuelvan pronto.', 'Vielen Dank! Kommen Sie bald wieder.'],
            ['me', ['¡Gracias a usted! Aquí está la propina.', 'Ich danke Ihnen! Hier ist das Trinkgeld.'], ['Buenos días, mucho gusto.', 'Guten Morgen, freut mich.'], ['¿Pica?', 'Ist es scharf?']],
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
        tip: 'Die Hauptmahlzeit („la comida“) isst man in Mexiko zwischen 14 und 16 Uhr. In kleinen Lokalen („fondas“) gibt es dann die günstige „comida corrida“: Suppe, Hauptgericht, Dessert und Getränk zum Festpreis.',
        items: [
          ['Una mesa para dos, por favor', 'Einen Tisch für zwei, bitte'],
          ['Tengo una reservación', 'Ich habe eine Reservierung'],
          ['Quisiera hacer una reservación', 'Ich würde gern reservieren'],
          ['¿Tienen mesa disponible?', 'Haben Sie einen Tisch frei?'],
          ['En la terraza', 'Auf der Terrasse'],
          ['Adentro', 'Drinnen'],
          ['El menú, por favor', 'Die Speisekarte, bitte'],
          ['¿Tienen comida corrida?', 'Haben Sie ein Mittagsmenü?'],
        ],
        dialog: {
          title: 'Am Eingang des Restaurants', npc: 'Mesero',
          lines: [
            ['npc', 'Buenas noches. ¿Tienen reservación?', 'Guten Abend. Haben Sie reserviert?'],
            ['me', ['No. ¿Tienen mesa disponible para dos?', 'Nein. Haben Sie einen Tisch für zwei frei?'], ['Sí, un café americano.', 'Ja, einen Americano.'], ['Son las dos.', 'Es ist zwei Uhr.']],
            ['npc', 'Sí. ¿Prefieren adentro o en la terraza?', 'Ja. Möchten Sie lieber drinnen oder auf der Terrasse sitzen?'],
            ['me', ['En la terraza, por favor.', 'Auf der Terrasse, bitte.'], ['Para llevar, por favor.', 'Zum Mitnehmen, bitte.'], ['En efectivo, por favor.', 'In bar, bitte.']],
            ['npc', 'Perfecto, pasen por aquí.', 'Perfekt, hier entlang bitte.'],
            ['me', ['Gracias. ¿Nos trae el menú, por favor?', 'Danke. Bringen Sie uns bitte die Speisekarte?'], ['Gracias. La cuenta, por favor.', 'Danke. Die Rechnung, bitte.'], ['Gracias. ¿Dónde está la estación?', 'Danke. Wo ist der Bahnhof?']],
          ],
        },
      },
      {
        id: 'restaurante-2', title: 'Bestellen',
        tip: '„Quisiera …“ (ich hätte gern) ist besonders höflich. „De entrada“ = als Vorspeise, „de plato fuerte“ = als Hauptgericht, „de postre“ = als Nachtisch. Ein Gericht heißt in Mexiko oft „platillo“.',
        items: [
          ['¿Qué me recomienda?', 'Was empfehlen Sie mir?'],
          ['Quisiera las enchiladas', 'Ich hätte gern die Enchiladas'],
          ['De entrada, un guacamole', 'Als Vorspeise eine Guacamole'],
          ['De plato fuerte, pescado', 'Als Hauptgericht Fisch'],
          ['De postre, un flan', 'Als Nachtisch einen Flan'],
          ['La carne', 'Das Fleisch'],
          ['El pollo', 'Das Hähnchen'],
          ['Una botella de agua natural', 'Eine Flasche stilles Wasser', '„Agua mineral“ = Wasser mit Kohlensäure.'],
          ['Para mí, lo mismo', 'Für mich das Gleiche'],
        ],
        dialog: {
          title: 'Die Bestellung', npc: 'Mesera',
          lines: [
            ['npc', '¿Ya saben qué van a pedir?', 'Wissen Sie schon, was Sie bestellen möchten?'],
            ['me', ['Todavía no. ¿Qué me recomienda?', 'Noch nicht. Was empfehlen Sie mir?'], ['Sí, la cuenta, por favor.', 'Ja, die Rechnung, bitte.'], ['Vivo en Berlín.', 'Ich wohne in Berlin.']],
            ['npc', 'El pescado a la talla está muy rico.', 'Der gegrillte Fisch „a la talla“ ist sehr lecker.'],
            ['me', ['Ok. De entrada un guacamole y de plato fuerte el pescado.', 'Okay. Als Vorspeise eine Guacamole und als Hauptgericht den Fisch.'], ['No me gusta. Adiós.', 'Das gefällt mir nicht. Tschüss.'], ['Una habitación doble, por favor.', 'Ein Doppelzimmer, bitte.']],
            ['npc', '¿Y para tomar?', 'Und zu trinken?'],
            ['me', ['Una botella de agua natural, por favor.', 'Eine Flasche stilles Wasser, bitte.'], ['De postre, un flan.', 'Als Nachtisch einen Flan.'], ['Para llevar, gracias.', 'Zum Mitnehmen, danke.']],
          ],
        },
      },
      {
        id: 'restaurante-3', title: 'Scharf, Allergien & Wünsche',
        tip: 'Viele mexikanische Gerichte sind scharf. „Sin chile“ (ohne Chili) und „¿Pica mucho?“ (Ist es sehr scharf?) sind deine Freunde. „Tengo alergia a …“ funktioniert für alle, egal ob Mann oder Frau.',
        items: [
          ['No como carne', 'Ich esse kein Fleisch'],
          ['Soy vegetariano', 'Ich bin Vegetarier', 'Als Frau: „Soy vegetariana“.', ['Soy vegetariana']],
          ['Tengo alergia a las nueces', 'Ich habe eine Nussallergie'],
          ['¿Tiene gluten?', 'Ist da Gluten drin?'],
          ['¿Qué lleva este platillo?', 'Was ist in diesem Gericht?'],
          ['Sin chile, por favor', 'Ohne Chili, bitte'],
          ['¿Pica mucho?', 'Ist es sehr scharf?'],
          ['Término medio', 'Medium (Fleisch)'],
          ['Bien cocido', 'Durchgebraten'],
        ],
        dialog: {
          title: 'Mole mit Überraschung', npc: 'Mesero',
          lines: [
            ['npc', '¿Qué va a pedir?', 'Was möchten Sie bestellen?'],
            ['me', ['¿Qué lleva este platillo?', 'Was ist in diesem Gericht?'], ['Son las tres y media.', 'Es ist halb vier.'], ['Tengo una reservación en el hotel.', 'Ich habe eine Reservierung im Hotel.']],
            ['npc', 'Lleva pollo, arroz, mole y nueces.', 'Darin sind Hähnchen, Reis, Mole und Nüsse.'],
            ['me', ['Tengo alergia a las nueces. ¿Puede ser sin nueces?', 'Ich habe eine Nussallergie. Geht das ohne Nüsse?'], ['¡Qué bien! Con muchas nueces, por favor.', 'Super! Mit vielen Nüssen, bitte.'], ['Bien cocido, por favor.', 'Durchgebraten, bitte.']],
            ['npc', 'El mole lleva nueces, pero le puedo traer enchiladas verdes. ¿Está bien?', 'In der Mole sind Nüsse, aber ich kann Ihnen grüne Enchiladas bringen. Ist das okay?'],
            ['me', ['Sí, perfecto. ¿Pican mucho?', 'Ja, perfekt. Sind die sehr scharf?'], ['Sí, mañana a las dos.', 'Ja, morgen um zwei.'], ['Sí, la habitación veinticinco.', 'Ja, Zimmer fünfundzwanzig.']],
            ['npc', 'Pican un poquito. Si quiere, se las hago sin chile.', 'Sie sind ein bisschen scharf. Wenn Sie möchten, mache ich sie Ihnen ohne Chili.'],
            ['me', ['Sí, sin chile, por favor. ¡Muchas gracias!', 'Ja, ohne Chili, bitte. Vielen Dank!'], ['¿Cómo te llamas?', 'Wie heißt du?'], ['Hasta ayer.', 'Bis gestern.']],
          ],
        },
      },
      {
        id: 'restaurante-4', title: 'Wenn etwas nicht passt',
        tip: '„Otro / otra“ heißt „noch ein(e)“ – ganz ohne „un“ davor: otro tenedor (noch eine Gabel), otra cerveza (noch ein Bier). Kellner sprichst du höflich mit „joven“ oder „señorita“ an. Und zum Essen wünscht man sich „¡Buen provecho!“.',
        items: [
          ['Disculpe, joven', 'Entschuldigen Sie (zum Kellner)', 'Bei einer Kellnerin: „Disculpe, señorita“.', ['Disculpe, señorita']],
          ['Esto no es lo que pedí', 'Das habe ich nicht bestellt'],
          ['La sopa está fría', 'Die Suppe ist kalt'],
          ['Otro tenedor, por favor', 'Noch eine Gabel, bitte'],
          ['Un cuchillo', 'Ein Messer'],
          ['Una cuchara', 'Ein Löffel'],
          ['Más tortillas, por favor', 'Mehr Tortillas, bitte'],
          ['¿Falta mucho?', 'Dauert es noch lange?'],
          ['¡Buen provecho!', 'Guten Appetit!'],
        ],
        dialog: {
          title: 'Falsches Gericht', npc: 'Mesera',
          lines: [
            ['npc', 'Aquí tiene: el pollo con mole.', 'Bitte schön: das Hähnchen mit Mole.'],
            ['me', ['Disculpe, esto no es lo que pedí. Pedí el pescado.', 'Entschuldigen Sie, das habe ich nicht bestellt. Ich hatte den Fisch bestellt.'], ['Gracias, igualmente.', 'Danke, gleichfalls.'], ['Soy de Alemania.', 'Ich komme aus Deutschland.']],
            ['npc', '¡Ay, perdón! Ahorita le traigo el pescado.', 'Oh, Entschuldigung! Ich bringe Ihnen gleich den Fisch.'],
            ['me', ['Gracias. Y otro tenedor, por favor.', 'Danke. Und noch eine Gabel, bitte.'], ['Gracias. Y otra habitación.', 'Danke. Und ein anderes Zimmer.'], ['Gracias. ¿Habla inglés el pescado?', 'Danke. Spricht der Fisch Englisch?']],
            ['npc', 'Claro, aquí tiene. ¡Buen provecho!', 'Klar, bitte schön. Guten Appetit!'],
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
        tip: 'An der Rezeption wirst du meist gesiezt (usted). „A nombre de …“ heißt „auf den Namen …“. Den Aufzug nennt man in Mexiko „elevador“, das Erdgeschoss „planta baja“.',
        items: [
          ['Tengo una reservación a nombre de Müller', 'Ich habe eine Reservierung auf den Namen Müller'],
          ['Una habitación doble', 'Ein Doppelzimmer'],
          ['Una habitación sencilla', 'Ein Einzelzimmer'],
          ['Para tres noches', 'Für drei Nächte'],
          ['Su pasaporte, por favor', 'Ihren Pass, bitte'],
          ['La llave', 'Der Schlüssel'],
          ['¿En qué piso está?', 'In welchem Stock ist es?'],
          ['El elevador', 'Der Aufzug'],
          ['¿A qué hora es el desayuno?', 'Um wie viel Uhr gibt es Frühstück?'],
        ],
        dialog: {
          title: 'An der Rezeption', npc: 'Recepcionista',
          lines: [
            ['npc', 'Buenas tardes, bienvenido. ¿En qué le puedo ayudar?', 'Guten Tag, willkommen. Wie kann ich Ihnen helfen?'],
            ['me', ['Buenas tardes. Tengo una reservación a nombre de {name}.', 'Guten Tag. Ich habe eine Reservierung auf den Namen {name}.'], ['Una michelada, por favor.', 'Eine Michelada, bitte.'], ['¿Dónde está el baño? Adiós.', 'Wo ist die Toilette? Tschüss.']],
            ['npc', 'Sí, una habitación doble para tres noches. ¿Me permite su pasaporte?', 'Ja, ein Doppelzimmer für drei Nächte. Darf ich Ihren Pass sehen?'],
            ['me', ['Sí, claro. Aquí tiene.', 'Ja, klar. Bitte schön.'], ['No, para tres pesos.', 'Nein, für drei Pesos.'], ['Sin chile, por favor.', 'Ohne Chili, bitte.']],
            ['npc', 'Gracias. Es la habitación doscientos cinco, en el segundo piso. Aquí tiene su llave.', 'Danke. Es ist Zimmer 205 im zweiten Stock. Hier ist Ihr Schlüssel.'],
            ['me', ['Gracias. ¿A qué hora es el desayuno?', 'Danke. Um wie viel Uhr gibt es Frühstück?'], ['Gracias. ¿En qué piso está?', 'Danke. In welchem Stock ist es?'], ['Gracias. ¿Tienen mesa disponible?', 'Danke. Haben Sie einen Tisch frei?']],
            ['npc', 'De siete a diez y media, en la planta baja.', 'Von sieben bis halb elf, im Erdgeschoss.'],
            ['me', ['Perfecto, muchas gracias.', 'Perfekt, vielen Dank.'], ['De nada.', 'Gern geschehen.'], ['¿Pica mucho? ¡Salud!', 'Ist es sehr scharf? Prost!']],
          ],
        },
      },
      {
        id: 'hotel-2', title: 'Zimmer & Service',
        tip: '„¿Hay …?“ bedeutet „Gibt es …?“ – eines der nützlichsten Wörter überhaupt: ¿Hay wifi? ¿Hay estacionamiento? Wichtig in Mexiko: Leitungswasser („agua de la llave“) besser nicht trinken – nimm gefiltertes „agua purificada“.',
        items: [
          ['¿Hay wifi?', 'Gibt es WLAN?'],
          ['¿Cuál es la contraseña?', 'Wie lautet das Passwort?'],
          ['¿Hay estacionamiento?', 'Gibt es einen Parkplatz?'],
          ['¿Está incluido el desayuno?', 'Ist das Frühstück inklusive?'],
          ['Más toallas, por favor', 'Mehr Handtücher, bitte'],
          ['El aire acondicionado', 'Die Klimaanlage'],
          ['La regadera', 'Die Dusche'],
          ['¿Se puede tomar el agua de la llave?', 'Kann man das Leitungswasser trinken?', '„Llave“ heißt hier Wasserhahn – und auch Schlüssel.'],
          ['Una habitación con vista al mar', 'Ein Zimmer mit Meerblick'],
        ],
        dialog: {
          title: 'Anruf bei der Rezeption', npc: 'Recepcionista',
          lines: [
            ['npc', 'Recepción, buenas noches.', 'Rezeption, guten Abend.'],
            ['me', ['Hola, ¿hay wifi en la habitación?', 'Hallo, gibt es WLAN im Zimmer?'], ['Hola, una mesa para dos.', 'Hallo, einen Tisch für zwei.'], ['Hola, ¿qué tal las enchiladas?', 'Hallo, wie sind die Enchiladas?']],
            ['npc', 'Sí, claro. La contraseña es «solymar».', 'Ja, klar. Das Passwort ist „solymar“.'],
            ['me', ['Ok, gracias. ¿Me pueden subir más toallas?', 'Okay, danke. Können Sie mir noch Handtücher hochbringen?'], ['Ok. ¿Cuál es la contraseña?', 'Okay. Wie lautet das Passwort?'], ['Ok, para llevar.', 'Okay, zum Mitnehmen.']],
            ['npc', 'Claro, ahorita se las subimos.', 'Klar, wir bringen sie Ihnen gleich hoch.'],
            ['me', ['¡Muchas gracias! Buenas noches.', 'Vielen Dank! Gute Nacht.'], ['¡Buenos días! Hasta ayer.', 'Guten Morgen! Bis gestern.'], ['Lo siento, no hablo inglés.', 'Tut mir leid, ich spreche kein Englisch.']],
          ],
        },
      },
      {
        id: 'hotel-3', title: 'Probleme lösen',
        tip: '„No funciona“ oder typisch mexikanisch „no sirve“ (geht nicht) rettet dich in jeder Lage – nenne einfach das Ding davor: „La regadera no sirve.“',
        items: [
          ['No funciona', 'Es funktioniert nicht'],
          ['El aire acondicionado no sirve', 'Die Klimaanlage geht nicht'],
          ['No hay agua caliente', 'Es gibt kein warmes Wasser'],
          ['La habitación está sucia', 'Das Zimmer ist schmutzig'],
          ['Hay mucho ruido', 'Es ist sehr laut'],
          ['¿Puedo cambiar de habitación?', 'Kann ich das Zimmer wechseln?'],
          ['Perdí la llave', 'Ich habe den Schlüssel verloren'],
          ['¿Me puede ayudar?', 'Können Sie mir helfen?'],
        ],
        dialog: {
          title: 'Die Klimaanlage streikt', npc: 'Recepcionista',
          lines: [
            ['npc', 'Recepción, ¿en qué le puedo servir?', 'Rezeption, womit kann ich Ihnen dienen?'],
            ['me', ['Hola, es la habitación doscientos cinco. El aire acondicionado no sirve.', 'Hallo, hier ist Zimmer 205. Die Klimaanlage geht nicht.'], ['Hola, quisiera las enchiladas.', 'Hallo, ich hätte gern die Enchiladas.'], ['Hola, ¿de dónde eres?', 'Hallo, woher kommst du?']],
            ['npc', 'Lo siento mucho. Ahorita mando a alguien.', 'Das tut mir sehr leid. Ich schicke sofort jemanden.'],
            ['me', ['Gracias. Y también hay mucho ruido de la calle.', 'Danke. Und es ist auch sehr laut von der Straße.'], ['Gracias. Está todo perfecto.', 'Danke. Es ist alles perfekt.'], ['De nada, adiós.', 'Gern geschehen, tschüss.']],
            ['npc', 'Entiendo. ¿Quiere cambiar de habitación? Tenemos una más tranquila.', 'Verstehe. Möchten Sie das Zimmer wechseln? Wir haben ein ruhigeres.'],
            ['me', ['Sí, por favor. ¡Muchas gracias!', 'Ja, bitte. Vielen Dank!'], ['No, el pescado, por favor.', 'Nein, den Fisch, bitte.'], ['Sí, con tarjeta.', 'Ja, mit Karte.']],
          ],
        },
      },
      {
        id: 'hotel-4', title: 'Auschecken',
        tip: 'In Mexiko sagt man meist „Tomé …“ (ich nahm) statt „He tomado …“ (ich habe genommen). Lass dir an der Rezeption ruhig ein Taxi rufen – das ist sicherer, als eins auf der Straße anzuhalten.',
        items: [
          ['Me voy hoy', 'Ich reise heute ab'],
          ['¿A qué hora hay que dejar la habitación?', 'Bis wann muss man das Zimmer räumen?'],
          ['Quiero hacer el check-out', 'Ich möchte auschecken'],
          ['Tomé dos aguas del minibar', 'Ich habe zwei Wasser aus der Minibar genommen'],
          ['¿Me puede pedir un taxi?', 'Können Sie mir ein Taxi rufen?'],
          ['¿Puedo dejar las maletas hasta las cinco?', 'Kann ich die Koffer bis fünf Uhr hierlassen?'],
          ['Todo estuvo perfecto', 'Alles war perfekt'],
          ['¡Hasta la próxima!', 'Bis zum nächsten Mal!'],
        ],
        dialog: {
          title: 'Abreise', npc: 'Recepcionista',
          lines: [
            ['npc', 'Buenos días. ¿Qué tal su estancia?', 'Guten Morgen. Wie war Ihr Aufenthalt?'],
            ['me', ['Todo estuvo perfecto, gracias. Me voy hoy.', 'Alles war perfekt, danke. Ich reise heute ab.'], ['Tengo una reservación para tres noches.', 'Ich habe eine Reservierung für drei Nächte.'], ['Un café americano, por favor.', 'Einen Americano, bitte.']],
            ['npc', '¿Tomó algo del minibar?', 'Haben Sie etwas aus der Minibar genommen?'],
            ['me', ['Sí, dos aguas.', 'Ja, zwei Wasser.'], ['Sí, en la terraza.', 'Ja, auf der Terrasse.'], ['No hay agua caliente.', 'Es gibt kein warmes Wasser.']],
            ['npc', 'Muy bien, son sesenta pesos más. Aquí tiene su cuenta.', 'Sehr gut, das sind sechzig Pesos zusätzlich. Hier ist Ihre Rechnung.'],
            ['me', ['Gracias. ¿Me puede pedir un taxi al aeropuerto?', 'Danke. Können Sie mir ein Taxi zum Flughafen rufen?'], ['Gracias. ¿Puedo cambiar de habitación?', 'Danke. Kann ich das Zimmer wechseln?'], ['Gracias. ¿Qué lleva este platillo?', 'Danke. Was ist in diesem Gericht?']],
            ['npc', 'Por supuesto. El taxi llega en diez minutos. ¡Buen viaje!', 'Selbstverständlich. Das Taxi kommt in zehn Minuten. Gute Reise!'],
            ['me', ['¡Gracias! ¡Hasta la próxima!', 'Danke! Bis zum nächsten Mal!'], ['¡Buenas noches! Mucho gusto.', 'Gute Nacht! Freut mich.'], ['¿Falta mucho?', 'Dauert es noch lange?']],
          ],
        },
      },
    ],
  },

  {
    id: 'unterwegs', title: 'Unterwegs', sub: 'Weg, Bus, Taxi & Flughafen', icon: 'pin', color: '#c98a00',
    lessons: [
      {
        id: 'unterwegs-1', title: 'Nach dem Weg fragen',
        tip: 'In Mexiko gibt man Entfernungen gern in „cuadras“ (Häuserblocks) an: „a dos cuadras“ = zwei Blocks weiter. „Derecho“ heißt geradeaus – „a la derecha“ dagegen rechts. Nicht verwechseln!',
        items: [
          ['¿Dónde está el zócalo?', 'Wo ist der Hauptplatz?', 'Der „zócalo“ ist der zentrale Platz einer mexikanischen Stadt.'],
          ['¿Hay una farmacia por aquí?', 'Gibt es hier eine Apotheke?'],
          ['A la derecha', 'Rechts / nach rechts'],
          ['A la izquierda', 'Links / nach links'],
          ['Todo derecho', 'Geradeaus'],
          ['A dos cuadras', 'Zwei Blocks weiter'],
          ['Cerca', 'In der Nähe'],
          ['Lejos', 'Weit weg'],
          ['¿Está lejos?', 'Ist es weit?'],
          ['En la esquina', 'An der Ecke'],
        ],
        dialog: {
          title: 'Mit dem Stadtplan im Zentrum', npc: 'Señor',
          lines: [
            ['npc', 'Buenas, ¿le puedo ayudar?', 'Hallo, kann ich Ihnen helfen?'],
            ['me', ['Sí, gracias. ¿Dónde está la catedral?', 'Ja, danke. Wo ist die Kathedrale?'], ['Sí, la cuenta, por favor.', 'Ja, die Rechnung, bitte.'], ['Sí, son las tres.', 'Ja, es ist drei Uhr.']],
            ['npc', 'Siga todo derecho dos cuadras y luego a la izquierda.', 'Gehen Sie zwei Blocks geradeaus und dann links.'],
            ['me', ['¿Dos cuadras derecho y luego a la izquierda? ¿Está lejos?', 'Zwei Blocks geradeaus und dann links? Ist es weit?'], ['¿Dos cuadras y luego a la derecha? ¿Está lejos?', 'Zwei Blocks und dann rechts? Ist es weit?'], ['¿A qué hora es el desayuno?', 'Um wie viel Uhr gibt es Frühstück?']],
            ['npc', 'No, está muy cerca. Unos cinco minutos caminando.', 'Nein, es ist ganz nah. Etwa fünf Minuten zu Fuß.'],
            ['me', ['¡Qué bien! Muchas gracias.', 'Super! Vielen Dank.'], ['¡Uy, qué lejos!', 'Oh, wie weit!'], ['La regadera no sirve.', 'Die Dusche geht nicht.']],
          ],
        },
      },
      {
        id: 'unterwegs-2', title: 'Fernbus & Stadtbus',
        tip: 'Längere Strecken fährt man in Mexiko mit bequemen Fernbussen. „Viaje redondo“ = hin und zurück, „sencillo“ = einfache Fahrt. Den Stadtbus nennen viele „camión“.',
        items: [
          ['Un boleto para Oaxaca', 'Eine Fahrkarte nach Oaxaca'],
          ['Viaje redondo', 'Hin und zurück'],
          ['Sencillo', 'Einfache Fahrt'],
          ['¿A qué hora sale el autobús?', 'Um wie viel Uhr fährt der Bus ab?'],
          ['¿De qué andén sale?', 'Von welchem Bussteig fährt er ab?'],
          ['El siguiente autobús', 'Der nächste Bus'],
          ['¿Este camión va al centro?', 'Fährt dieser Bus ins Zentrum?'],
          ['La parada', 'Die Haltestelle'],
          ['¿Dónde me bajo?', 'Wo muss ich aussteigen?'],
        ],
        dialog: {
          title: 'Am Busterminal', npc: 'Ticketverkäufer',
          lines: [
            ['npc', 'Buenos días, ¿a dónde va?', 'Guten Tag, wohin fahren Sie?'],
            ['me', ['Un boleto para Oaxaca, por favor.', 'Eine Fahrkarte nach Oaxaca, bitte.'], ['Una mesa para Oaxaca.', 'Einen Tisch für Oaxaca.'], ['Me llamo Oaxaca.', 'Ich heiße Oaxaca.']],
            ['npc', '¿Sencillo o viaje redondo?', 'Einfache Fahrt oder hin und zurück?'],
            ['me', ['Sencillo. ¿A qué hora sale el siguiente autobús?', 'Einfach. Wann fährt der nächste Bus?'], ['Para tres noches.', 'Für drei Nächte.'], ['Sin chile, por favor.', 'Ohne Chili, bitte.']],
            ['npc', 'A las once y cuarto, del andén cuatro.', 'Um Viertel nach elf, von Bussteig vier.'],
            ['me', ['A las once y cuarto, andén cuatro. ¡Gracias!', 'Um Viertel nach elf, Bussteig vier. Danke!'], ['A las cuatro, andén once. ¡Gracias!', 'Um vier, Bussteig elf. Danke!'], ['A las diez, andén dos. ¡Gracias!', 'Um zehn, Bussteig zwei. Danke!']],
          ],
        },
      },
      {
        id: 'unterwegs-3', title: 'Taxi & Flughafen',
        tip: 'Nimm lieber Uber, DiDi oder ein „taxi de sitio“ (registriertes Taxi) als ein Taxi von der Straße. Hat das Taxi kein Taxameter, vereinbare den Preis VOR der Fahrt: „¿Cuánto me cobra?“',
        items: [
          ['¿Me lleva al aeropuerto?', 'Bringen Sie mich zum Flughafen?'],
          ['A esta dirección, por favor', 'Zu dieser Adresse, bitte'],
          ['¿Cuánto me cobra al centro?', 'Wie viel kostet es bis ins Zentrum?'],
          ['Aquí me bajo', 'Hier steige ich aus'],
          ['Tengo prisa', 'Ich habe es eilig'],
          ['El vuelo', 'Der Flug'],
          ['La sala de abordar', 'Der Abflugbereich / das Gate'],
          ['Perdí mi maleta', 'Ich habe meinen Koffer verloren'],
        ],
        dialog: {
          title: 'Im Taxi zum Flughafen', npc: 'Taxista',
          lines: [
            ['npc', 'Buenas, ¿a dónde vamos?', 'Hallo, wohin geht’s?'],
            ['me', ['Al aeropuerto, por favor. ¿Cuánto me cobra?', 'Zum Flughafen, bitte. Wie viel kostet das?'], ['A la derecha, la cuenta.', 'Nach rechts, die Rechnung.'], ['Una habitación sencilla.', 'Ein Einzelzimmer.']],
            ['npc', 'Son trescientos pesos. Hay mucho tráfico: como cuarenta minutos.', 'Dreihundert Pesos. Es ist viel Verkehr: etwa vierzig Minuten.'],
            ['me', ['Ok. Tengo un poco de prisa, mi vuelo sale a las doce.', 'Okay. Ich habe es etwas eilig, mein Flug geht um zwölf.'], ['Ok. ¡Qué barato, mil pesos!', 'Okay. Wie billig, tausend Pesos!'], ['Ok. ¿Tienen comida corrida?', 'Okay. Haben Sie ein Mittagsmenü?']],
            ['npc', 'No se preocupe, llegamos a tiempo. … Ya llegamos: Terminal uno.', 'Keine Sorge, wir sind rechtzeitig da. … Wir sind da: Terminal eins.'],
            ['me', ['Aquí me bajo, gracias. Aquí tiene trescientos pesos.', 'Hier steige ich aus, danke. Hier sind dreihundert Pesos.'], ['Aquí tiene cien pesos.', 'Hier sind hundert Pesos.'], ['Todo derecho, al hotel.', 'Geradeaus, zum Hotel.']],
          ],
        },
      },
    ],
  },

  {
    id: 'compras', title: 'Mercado & Einkaufen', sub: 'Markt, Kleidung, Kunsthandwerk', icon: 'bag', color: '#c2307a',
    lessons: [
      {
        id: 'compras-1', title: 'Auf dem Markt',
        tip: 'Auf mexikanischen Märkten sagt man „¿Me da …?“ (Geben Sie mir …?). Achtung: Tomaten heißen hier „jitomates“! Mengen: un kilo, medio kilo, un cuarto (ein Viertelkilo).',
        items: [
          ['¿Me da un kilo de jitomates?', 'Geben Sie mir ein Kilo Tomaten?', '„Jitomate“ ist das mexikanische Wort für Tomate.'],
          ['Medio kilo', 'Ein halbes Kilo'],
          ['Un cuarto de queso Oaxaca', 'Ein Viertelkilo Oaxaca-Käse'],
          ['Las tortillas', 'Die Tortillas'],
          ['La fruta', 'Das Obst'],
          ['Los aguacates', 'Die Avocados'],
          ['Es todo, gracias', 'Das ist alles, danke'],
          ['Una bolsa, por favor', 'Eine Tüte, bitte'],
          ['¿Tiene agua fría?', 'Haben Sie kaltes Wasser?'],
        ],
        dialog: {
          title: 'Auf dem Mercado', npc: 'Marktfrau',
          lines: [
            ['npc', '¡Buenos días! ¿Qué le damos?', 'Guten Morgen! Was darf’s sein?'],
            ['me', ['Un kilo de jitomates, por favor.', 'Ein Kilo Tomaten, bitte.'], ['Un kilo de habitación.', 'Ein Kilo Zimmer.'], ['Una mesa en la terraza.', 'Einen Tisch auf der Terrasse.']],
            ['npc', 'Aquí tiene. ¿Qué más le doy?', 'Bitte schön. Was darf ich Ihnen noch geben?'],
            ['me', ['Cuatro aguacates, por favor.', 'Vier Avocados, bitte.'], ['El siguiente autobús.', 'Der nächste Bus.'], ['A la izquierda.', 'Nach links.']],
            ['npc', '¿Para hoy o para mañana?', 'Für heute oder für morgen? (wie reif sie sein sollen)'],
            ['me', ['Para hoy, por favor. Es todo, gracias. ¿Cuánto es?', 'Für heute, bitte. Das ist alles, danke. Was macht das?'], ['Hay mucho ruido.', 'Es ist sehr laut.'], ['Sencillo, por favor.', 'Einfache Fahrt, bitte.']],
            ['npc', 'Son ochenta pesos. ¿Le doy bolsa?', 'Das macht achtzig Pesos. Möchten Sie eine Tüte?'],
            ['me', ['No, gracias. Aquí tiene.', 'Nein, danke. Bitte schön.'], ['Sí, término medio.', 'Ja, medium.'], ['Ochocientos pesos.', 'Achthundert Pesos.']],
          ],
        },
      },
      {
        id: 'compras-2', title: 'Kleidung',
        tip: 'In Mexiko sagt man „me queda chico“ (ist mir zu klein) und „me queda grande“ (ist mir zu groß). Ein T-Shirt heißt „playera“. Bei „¿Me lo puedo probar?“ steht „lo“ für männliche Wörter, „la“ für weibliche (la playera).',
        items: [
          ['Nada más estoy viendo', 'Ich schaue nur'],
          ['¿Tiene esta playera en otra talla?', 'Haben Sie dieses T-Shirt in einer anderen Größe?'],
          ['¿Me lo puedo probar?', 'Kann ich es anprobieren?', 'Bei weiblichen Wörtern: „¿Me la puedo probar?“', ['¿Me la puedo probar?']],
          ['¿Dónde están los probadores?', 'Wo sind die Umkleidekabinen?'],
          ['Me queda grande', 'Es ist mir zu groß'],
          ['Me queda chico', 'Es ist mir zu klein'],
          ['Me queda bien', 'Es passt mir gut'],
          ['¿Lo tiene en negro?', 'Haben Sie es in Schwarz?'],
          ['Me lo llevo', 'Ich nehme es'],
        ],
        dialog: {
          title: 'In der Boutique', npc: 'Vendedor',
          lines: [
            ['npc', 'Hola, ¿en qué le puedo ayudar?', 'Hallo, wie kann ich Ihnen helfen?'],
            ['me', ['No, gracias, nada más estoy viendo.', 'Nein, danke, ich schaue nur.'], ['Sí, un kilo de jitomates.', 'Ja, ein Kilo Tomaten.'], ['Sí, viaje redondo.', 'Ja, hin und zurück.']],
            ['npc', '¿Qué tal? ¿Cómo le queda?', 'Und? Wie passt es Ihnen?'],
            ['me', ['Me queda chico. ¿Lo tiene en una talla más grande?', 'Es ist mir zu klein. Haben Sie es eine Nummer größer?'], ['Me queda chico. ¿Lo tiene más chico?', 'Es ist mir zu klein. Haben Sie es kleiner?'], ['Sí, la contraseña.', 'Ja, das Passwort.']],
            ['npc', 'Sí, aquí tiene. ¿Y ahora?', 'Ja, bitte schön. Und jetzt?'],
            ['me', ['¡Perfecto, me queda bien! Me lo llevo.', 'Perfekt, es passt mir! Ich nehme es.'], ['Tengo prisa, ¿dónde está la playa?', 'Ich habe es eilig, wo ist der Strand?'], ['Me queda grande. Me lo llevo.', 'Es ist mir zu groß. Ich nehme es.']],
          ],
        },
      },
      {
        id: 'compras-3', title: 'Kunsthandwerk & Handeln',
        tip: 'Auf Kunsthandwerksmärkten darfst du freundlich handeln: „¿Me lo deja más barato?“ (Lassen Sie es mir billiger?). In Geschäften mit festen Preisen eher nicht. „Me gusta“ = es gefällt mir, bei mehreren Dingen „me gustan“.',
        items: [
          ['¿Cuánto cuesta esto?', 'Was kostet das hier?'],
          ['¿Me lo deja más barato?', 'Geben Sie es mir billiger?'],
          ['Es un regalo', 'Es ist ein Geschenk'],
          ['¿Me lo envuelve?', 'Können Sie es einpacken?'],
          ['¿Está hecho a mano?', 'Ist das handgemacht?'],
          ['Me gusta mucho', 'Es gefällt mir sehr'],
          ['No me gusta', 'Es gefällt mir nicht'],
          ['¿A qué hora cierran?', 'Wann schließen Sie?'],
        ],
        dialog: {
          title: 'Auf dem Kunsthandwerksmarkt in Oaxaca', npc: 'Artesana',
          lines: [
            ['npc', 'Buenas, ¿qué busca?', 'Hallo, was suchen Sie?'],
            ['me', ['Busco un regalo para mi mamá.', 'Ich suche ein Geschenk für meine Mama.'], ['Busco el andén cuatro.', 'Ich suche Bussteig vier.'], ['Busco la sopa fría.', 'Ich suche die kalte Suppe.']],
            ['npc', 'Mire, estos alebrijes están hechos a mano aquí en Oaxaca.', 'Schauen Sie, diese Alebrijes (bunte Holzfiguren) sind hier in Oaxaca handgemacht.'],
            ['me', ['¡Me gustan mucho! ¿Cuánto cuestan?', 'Die gefallen mir sehr! Was kosten sie?'], ['No me gustan. ¡Me los llevo todos!', 'Die gefallen mir nicht. Ich nehme alle!'], ['¿Tienen mesa disponible?', 'Haben Sie einen Tisch frei?']],
            ['npc', 'Trescientos pesos cada uno.', 'Dreihundert Pesos pro Stück.'],
            ['me', ['¿Me los deja más baratos si compro dos?', 'Geben Sie sie mir billiger, wenn ich zwei kaufe?'], ['¿Está incluido el desayuno?', 'Ist das Frühstück inklusive?'], ['¿Mil pesos cada uno? ¡Qué barato!', 'Tausend Pesos pro Stück? Wie billig!']],
            ['npc', 'Ándele, los dos por quinientos cincuenta. ¿Se los envuelvo?', 'Na gut, beide für fünfhundertfünfzig. Soll ich sie Ihnen einpacken?'],
            ['me', ['Sí, por favor, es un regalo.', 'Ja, bitte, es ist ein Geschenk.'], ['Sí, término medio, por favor.', 'Ja, medium, bitte.'], ['No, viaje redondo.', 'Nein, hin und zurück.']],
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
        tip: 'Beim Beruf fällt der Artikel weg: „Soy maestra“ (nicht „una maestra“). Das Alter „hat“ man: „Tengo treinta años“. Und wenn dir etwas gefällt, sag es wie die Mexikaner: „¡Qué padre!“ (Wie cool!).',
        items: [
          ['¿A qué te dedicas?', 'Was machst du beruflich?'],
          ['Trabajo en una oficina', 'Ich arbeite in einem Büro'],
          ['Soy maestro', 'Ich bin Lehrer', 'Als Frau: „Soy maestra“.', ['Soy maestra']],
          ['Tengo treinta años', 'Ich bin dreißig Jahre alt'],
          ['Estoy casado', 'Ich bin verheiratet', 'Als Frau: „Estoy casada“.', ['Estoy casada']],
          ['Tengo dos hijos', 'Ich habe zwei Kinder'],
          ['Me gusta viajar', 'Ich reise gern'],
          ['¿Y a ti?', 'Und dir? (Antwort auf „me gusta …“)'],
          ['¡Qué padre!', 'Wie cool! (mexikanisch)'],
        ],
        dialog: {
          title: 'Auf der Dachterrasse mit Fernanda', npc: 'Fernanda',
          lines: [
            ['npc', '¿Y tú, a qué te dedicas?', 'Und du, was machst du beruflich?'],
            ['me', ['Trabajo en una oficina. ¿Y tú?', 'Ich arbeite in einem Büro. Und du?'], ['Tengo dos cervezas.', 'Ich habe zwei Bier.'], ['Me voy hoy, la cuenta.', 'Ich reise heute ab, die Rechnung.']],
            ['npc', 'Soy enfermera. ¿Qué te gusta hacer en tu tiempo libre?', 'Ich bin Krankenschwester. Was machst du gern in deiner Freizeit?'],
            ['me', ['Me gusta viajar y cocinar. ¿Y a ti?', 'Ich reise und koche gern. Und du?'], ['Tengo treinta años. ¿Y a ti?', 'Ich bin dreißig. Und dir?'], ['A la derecha, todo derecho.', 'Nach rechts, geradeaus.']],
            ['npc', 'A mí me encanta bailar. ¡Y la playa, claro!', 'Ich liebe Tanzen. Und den Strand natürlich!'],
            ['me', ['¡Qué padre! A mí también me encanta la playa.', 'Wie cool! Ich liebe den Strand auch.'], ['No me gusta. Me lo llevo.', 'Gefällt mir nicht. Ich nehme es.'], ['Aquí me bajo, por favor.', 'Hier steige ich aus, bitte.']],
          ],
        },
      },
      {
        id: 'charla-2', title: 'Wetter & Urlaub',
        tip: 'Beim Wetter benutzt man „hace“: hace calor (es ist heiß), hace frío (es ist kalt). Aber: está lloviendo (es regnet). In Mexiko fragt man nicht „Hast du schon …?“, sondern „¿Ya fuiste a …?“ (Warst du schon in/bei …?).',
        items: [
          ['Hace mucho calor', 'Es ist sehr heiß'],
          ['Hace frío', 'Es ist kalt'],
          ['Hace sol', 'Die Sonne scheint'],
          ['Está lloviendo', 'Es regnet (gerade)'],
          ['¿Es tu primera vez aquí?', 'Bist du zum ersten Mal hier?'],
          ['Estoy de vacaciones', 'Ich bin im Urlaub'],
          ['Me quedo una semana', 'Ich bleibe eine Woche'],
          ['Me encanta México', 'Ich liebe Mexiko'],
          ['¿Qué me recomiendas visitar?', 'Was sollte ich mir anschauen?'],
        ],
        dialog: {
          title: 'Plaudern an der Bushaltestelle in Mérida', npc: 'Ximena',
          lines: [
            ['npc', '¡Qué calor hace hoy!, ¿no?', 'Ist das heute heiß, oder?'],
            ['me', ['Sí, hace mucho calor. ¡Pero me encanta el sol!', 'Ja, es ist sehr heiß. Aber ich liebe die Sonne!'], ['Sí, hace mucho frío.', 'Ja, es ist sehr kalt.'], ['Sí, un boleto sencillo.', 'Ja, eine einfache Fahrkarte.']],
            ['npc', '¿Es tu primera vez en Mérida?', 'Bist du zum ersten Mal in Mérida?'],
            ['me', ['Sí, estoy de vacaciones. Me quedo una semana.', 'Ja, ich bin im Urlaub. Ich bleibe eine Woche.'], ['Sí, tengo alergia a las nueces.', 'Ja, ich habe eine Nussallergie.'], ['No, nada más estoy viendo.', 'Nein, ich schaue nur.']],
            ['npc', '¡Qué padre! ¿Ya fuiste a los cenotes?', 'Wie cool! Warst du schon bei den Cenotes?'],
            ['me', ['Todavía no. ¿Qué más me recomiendas visitar?', 'Noch nicht. Was sollte ich mir sonst noch anschauen?'], ['Sí, término medio.', 'Ja, medium.'], ['La cuenta, por favor.', 'Die Rechnung, bitte.']],
          ],
        },
      },
      {
        id: 'charla-3', title: 'Sich verabreden',
        tip: 'Verabreden heißt in Mexiko einfach „vernos“: „¿Nos vemos mañana?“ (Sehen wir uns morgen?). Zusagen kannst du mit „¡Sale!“ oder „¡Órale!“ – beides heißt so viel wie „Abgemacht!“.',
        items: [
          ['¿Vamos por algo de tomar?', 'Gehen wir was trinken?'],
          ['¿Nos vemos mañana?', 'Sehen wir uns morgen?'],
          ['¿A qué hora nos vemos?', 'Um wie viel Uhr treffen wir uns?'],
          ['¿Dónde nos vemos?', 'Wo treffen wir uns?'],
          ['¡Sale, perfecto!', 'Abgemacht, perfekt!'],
          ['¡Órale!', 'Okay, los! (mexikanisch)'],
          ['Lo siento, no puedo', 'Tut mir leid, ich kann nicht'],
          ['¿Me pasas tu número?', 'Gibst du mir deine Nummer?'],
          ['¿Tienes WhatsApp?', 'Hast du WhatsApp?'],
        ],
        dialog: {
          title: 'Einladung zum Konzert', npc: 'Diego',
          lines: [
            ['npc', 'Oye, hoy en la noche hay un concierto en el zócalo. ¿Quieres venir?', 'Hey, heute Abend gibt es ein Konzert auf dem Hauptplatz. Willst du mitkommen?'],
            ['me', ['¡Sí, me encanta! ¿A qué hora nos vemos?', 'Ja, sehr gern! Um wie viel Uhr treffen wir uns?'], ['Una habitación doble.', 'Ein Doppelzimmer.'], ['Me duele la cabeza, ¡sale, perfecto!', 'Ich habe Kopfschmerzen, abgemacht, perfekt!']],
            ['npc', 'A las nueve. ¿Vamos por algo de tomar antes?', 'Um neun. Gehen wir vorher was trinken?'],
            ['me', ['¡Órale! ¿Dónde nos vemos?', 'Abgemacht! Wo treffen wir uns?'], ['¿A qué hora nos vemos?', 'Um wie viel Uhr treffen wir uns?'], ['El aire acondicionado no sirve.', 'Die Klimaanlage geht nicht.']],
            ['npc', 'En el bar de la esquina. ¿Me pasas tu número?', 'In der Bar an der Ecke. Gibst du mir deine Nummer?'],
            ['me', ['Claro, ¿tienes WhatsApp?', 'Klar, hast du WhatsApp?'], ['Sí, la habitación doscientos cinco.', 'Ja, Zimmer 205.'], ['Tengo treinta años.', 'Ich bin dreißig.']],
            ['npc', '¡Sí! Te escribo. ¡Nos vemos al rato!', 'Ja! Ich schreib dir. Bis nachher!'],
            ['me', ['¡Sale, nos vemos!', 'Abgemacht, bis dann!'], ['¡Buenos días, mucho gusto!', 'Guten Morgen, freut mich!'], ['¡Aquí me bajo!', 'Hier steige ich aus!']],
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
        tip: 'Apotheken gibt es in Mexiko fast an jeder Ecke, viele mit einer kleinen Arztpraxis („consultorio“) nebenan. „Me duele …“ heißt „mir tut … weh“: me duele la cabeza (Kopf), me duele el estómago (Bauch).',
        items: [
          ['La farmacia', 'Die Apotheke'],
          ['Me duele la cabeza', 'Ich habe Kopfschmerzen'],
          ['Me duele el estómago', 'Ich habe Bauchschmerzen'],
          ['Me duele la garganta', 'Ich habe Halsschmerzen'],
          ['Tengo fiebre', 'Ich habe Fieber'],
          ['Tengo diarrea', 'Ich habe Durchfall'],
          ['¿Tiene algo para el dolor?', 'Haben Sie etwas gegen Schmerzen?'],
          ['Curitas', 'Pflaster'],
          ['Bloqueador solar', 'Sonnencreme'],
          ['Repelente de mosquitos', 'Mückenschutz'],
          ['¿Cuántas veces al día?', 'Wie oft am Tag?'],
        ],
        dialog: {
          title: 'Kopfweh im Urlaub', npc: 'Farmacéutica',
          lines: [
            ['npc', 'Buenas tardes, ¿qué se le ofrece?', 'Guten Tag, was darf es sein?'],
            ['me', ['Me duele mucho la cabeza y tengo un poco de fiebre.', 'Ich habe starke Kopfschmerzen und etwas Fieber.'], ['Me gusta mucho la cabeza.', 'Der Kopf gefällt mir sehr.'], ['Quisiera una mesa para dos.', 'Ich hätte gern einen Tisch für zwei.']],
            ['npc', 'Le doy este paracetamol. ¿Tiene alergia a algún medicamento?', 'Ich gebe Ihnen dieses Paracetamol. Sind Sie gegen ein Medikament allergisch?'],
            ['me', ['No, a ninguno. ¿Cuántas veces al día?', 'Nein, gegen keins. Wie oft am Tag?'], ['No, sencillo.', 'Nein, einfache Fahrt.'], ['Sí, a la habitación.', 'Ja, gegen das Zimmer.']],
            ['npc', 'Una pastilla cada ocho horas, después de comer.', 'Eine Tablette alle acht Stunden, nach dem Essen.'],
            ['me', ['Ok, cada ocho horas. ¡Muchas gracias!', 'Okay, alle acht Stunden. Vielen Dank!'], ['Ok, cada dos horas. ¡Muchas gracias!', 'Okay, alle zwei Stunden. Vielen Dank!'], ['Ok, cada cuatro horas. ¡Muchas gracias!', 'Okay, alle vier Stunden. Vielen Dank!']],
          ],
        },
      },
      {
        id: 'salud-2', title: 'Beim Arzt',
        tip: 'Die europäische Krankenversicherungskarte gilt in Mexiko NICHT – schließ vor der Reise eine Auslandskrankenversicherung ab. Private Kliniken wollen meist sofort bezahlt werden: Lass dir eine Quittung für die Versicherung geben.',
        items: [
          ['Necesito un doctor', 'Ich brauche einen Arzt'],
          ['¿Dónde está el hospital?', 'Wo ist das Krankenhaus?'],
          ['Me siento mal', 'Mir geht es schlecht'],
          ['Estoy mareado', 'Mir ist schwindelig', 'Als Frau: „Estoy mareada“.', ['Estoy mareada']],
          ['Desde ayer', 'Seit gestern'],
          ['Tomo este medicamento', 'Ich nehme dieses Medikament'],
          ['Me corté', 'Ich habe mich geschnitten'],
          ['Tengo seguro de viaje', 'Ich habe eine Reiseversicherung'],
          ['¿Me da un recibo para el seguro?', 'Geben Sie mir eine Quittung für die Versicherung?'],
        ],
        dialog: {
          title: 'In der Arztpraxis', npc: 'Doctora',
          lines: [
            ['npc', 'Buenas tardes, siéntese. ¿Qué tiene?', 'Guten Tag, setzen Sie sich. Was haben Sie?'],
            ['me', ['Me siento mal. Me duele el estómago.', 'Mir geht es schlecht. Ich habe Bauchschmerzen.'], ['Me siento muy bien, gracias.', 'Mir geht es sehr gut, danke.'], ['Me lo llevo.', 'Ich nehme es.']],
            ['npc', '¿Desde cuándo?', 'Seit wann?'],
            ['me', ['Desde ayer en la noche.', 'Seit gestern Abend.'], ['A las nueve en el bar.', 'Um neun in der Bar.'], ['Para tres noches.', 'Für drei Nächte.']],
            ['npc', 'Ok. ¿Toma algún medicamento?', 'Okay. Nehmen Sie Medikamente?'],
            ['me', ['No, ninguno. Tengo seguro de viaje.', 'Nein, keine. Ich habe eine Reiseversicherung.'], ['Sí, una michelada y tacos al pastor.', 'Ja, eine Michelada und Tacos al pastor.'], ['Sí, viaje redondo.', 'Ja, hin und zurück.']],
            ['npc', 'No es grave. Tome mucha agua purificada y descanse.', 'Es ist nichts Ernstes. Trinken Sie viel gefiltertes Wasser und ruhen Sie sich aus.'],
            ['me', ['Muchas gracias, doctora. ¿Me da un recibo para el seguro?', 'Vielen Dank, Frau Doktor. Geben Sie mir eine Quittung für die Versicherung?'], ['¡Salud! Otra cerveza.', 'Prost! Noch ein Bier.'], ['¿Me lo deja más barato?', 'Geben Sie es mir billiger?']],
          ],
        },
      },
      {
        id: 'salud-3', title: 'Notfall',
        tip: 'Notruf in Mexiko: 911 – für Polizei, Krankenwagen und Feuerwehr. Sag zuerst, WAS passiert ist und WO du bist. Die deutsche Botschaft ist in Mexiko-Stadt.',
        items: [
          ['¡Ayuda!', 'Hilfe!'],
          ['¡Llame a una ambulancia!', 'Rufen Sie einen Krankenwagen!'],
          ['¡Llame a la policía!', 'Rufen Sie die Polizei!'],
          ['Es urgente', 'Es ist dringend'],
          ['Hubo un accidente', 'Es gab einen Unfall'],
          ['Me robaron la cartera', 'Man hat mir den Geldbeutel gestohlen'],
          ['Perdí mi pasaporte', 'Ich habe meinen Pass verloren'],
          ['Estoy en la calle Juárez', 'Ich bin in der Calle Juárez'],
          ['¿Dónde está la policía?', 'Wo ist die Polizei?'],
          ['La embajada de Alemania', 'Die deutsche Botschaft', 'Österreich: la embajada de Austria, Schweiz: la embajada de Suiza.'],
        ],
        dialog: {
          title: 'Bei der Polizei', npc: 'Policía',
          lines: [
            ['npc', 'Buenas tardes, ¿qué pasó?', 'Guten Tag, was ist passiert?'],
            ['me', ['Me robaron la cartera en el metro.', 'Man hat mir in der Metro den Geldbeutel gestohlen.'], ['Me gusta mucho el metro.', 'Die Metro gefällt mir sehr.'], ['Quisiera hacer una reservación.', 'Ich würde gern reservieren.']],
            ['npc', '¿Qué traía en la cartera?', 'Was hatten Sie im Geldbeutel?'],
            ['me', ['Dinero, mis tarjetas y el pasaporte.', 'Geld, meine Karten und den Pass.'], ['Desde ayer, a la derecha.', 'Seit gestern, nach rechts.'], ['Una orden de tacos.', 'Eine Portion Tacos.']],
            ['npc', 'Tiene que levantar una denuncia. Para el pasaporte, vaya a su embajada.', 'Sie müssen Anzeige erstatten. Für den Pass gehen Sie zu Ihrer Botschaft.'],
            ['me', ['Entendido. ¿Dónde está la embajada de Alemania?', 'Verstanden. Wo ist die deutsche Botschaft?'], ['Entendido. ¿Dónde están los probadores?', 'Verstanden. Wo sind die Umkleidekabinen?'], ['Entendido. ¿Qué tacos tienen?', 'Verstanden. Welche Tacos haben Sie?']],
            ['npc', 'Está en la Ciudad de México. Le doy la dirección. No se preocupe.', 'Sie ist in Mexiko-Stadt. Ich gebe Ihnen die Adresse. Keine Sorge.'],
            ['me', ['Muchas gracias por su ayuda.', 'Vielen Dank für Ihre Hilfe.'], ['De nada.', 'Gern geschehen.'], ['¡Salud!', 'Prost!']],
          ],
        },
      },
    ],
  },

  {
    id: 'ocio', title: 'Strand & Ausflüge', sub: 'Baden, Cenotes, Pyramiden', icon: 'sun', color: '#0a93b5',
    lessons: [
      {
        id: 'ocio-1', title: 'Am Strand',
        tip: 'Achtung, Falle: Eine Strandliege heißt in Mexiko „camastro“ – eine „hamaca“ ist eine Hängematte! An der Karibikküste fragt man vor dem Baden gern nach „sargazo“ (Seetang).',
        items: [
          ['La playa', 'Der Strand'],
          ['El mar', 'Das Meer'],
          ['¿Se puede nadar aquí?', 'Kann man hier schwimmen?'],
          ['Una sombrilla', 'Ein Sonnenschirm'],
          ['Dos camastros', 'Zwei Strandliegen'],
          ['¿Cuánto cuesta rentar un camastro?', 'Was kostet es, eine Liege zu mieten?'],
          ['¿Hay sargazo?', 'Gibt es Seetang (Sargassum)?'],
          ['¿Hay aguamalas?', 'Gibt es Quallen?'],
          ['La bandera roja', 'Die rote Flagge', 'Grün = Baden erlaubt, Gelb = Vorsicht, Rot = gefährlich, Schwarz = Baden verboten.'],
          ['Una hamaca', 'Eine Hängematte'],
        ],
        dialog: {
          title: 'Liegen mieten an der Karibik', npc: 'Strandverleiher',
          lines: [
            ['npc', '¡Buenas! ¿Quieren camastros?', 'Hallo! Möchtet ihr Liegen?'],
            ['me', ['Sí, dos camastros y una sombrilla. ¿Cuánto cuesta?', 'Ja, zwei Liegen und einen Sonnenschirm. Was kostet das?'], ['Sí, una habitación con vista al mar.', 'Ja, ein Zimmer mit Meerblick.'], ['Sí, me duele la garganta.', 'Ja, ich habe Halsschmerzen.']],
            ['npc', 'Trescientos pesos todo el día.', 'Dreihundert Pesos für den ganzen Tag.'],
            ['me', ['Ok. ¿Se puede nadar hoy? ¿Hay aguamalas?', 'Okay. Kann man heute schwimmen? Gibt es Quallen?'], ['Ok. ¿A qué hora sale el autobús?', 'Okay. Wann fährt der Bus ab?'], ['Ok. ¿Me lo puedo probar?', 'Okay. Kann ich es anprobieren?']],
            ['npc', 'Hoy hay bandera amarilla. Pueden nadar, pero con cuidado.', 'Heute ist gelbe Flagge. Ihr könnt schwimmen, aber vorsichtig.'],
            ['me', ['Entendido, con cuidado. ¡Gracias!', 'Verstanden, vorsichtig. Danke!'], ['¿Bandera roja? Entonces no nadamos.', 'Rote Flagge? Dann schwimmen wir nicht.'], ['¿Bandera verde? ¡Sin problema!', 'Grüne Flagge? Kein Problem!']],
          ],
        },
      },
      {
        id: 'ocio-2', title: 'Pyramiden & Touren',
        tip: 'Bei Pyramiden und Cenotes lohnt es sich, früh morgens da zu sein – dann ist es kühler und leerer. Nimm Bargeld in Pesos mit, nicht überall geht Karte. Fotos „machen“ heißt in Mexiko „tomar fotos“.',
        items: [
          ['Dos boletos, por favor', 'Zwei Eintrittskarten, bitte'],
          ['¿Hay descuento para estudiantes?', 'Gibt es Studentenrabatt?'],
          ['¿A qué hora abren?', 'Um wie viel Uhr öffnen Sie?'],
          ['¿Está abierto hoy?', 'Ist heute geöffnet?'],
          ['Cerrado', 'Geschlossen'],
          ['¿Hay recorridos guiados?', 'Gibt es Führungen?'],
          ['¿Se pueden tomar fotos?', 'Darf man Fotos machen?'],
          ['Un tour a las pirámides', 'Eine Tour zu den Pyramiden'],
          ['¿Nos puede tomar una foto?', 'Können Sie ein Foto von uns machen?'],
        ],
        dialog: {
          title: 'An der Kasse der Pyramiden', npc: 'Taquillera',
          lines: [
            ['npc', 'Buenos días. ¿Cuántos boletos?', 'Guten Morgen. Wie viele Eintrittskarten?'],
            ['me', ['Dos boletos, por favor. ¿Hay recorridos guiados?', 'Zwei Karten, bitte. Gibt es Führungen?'], ['Dos cafés con leche.', 'Zwei Milchkaffee.'], ['Dos noches, por favor.', 'Zwei Nächte, bitte.']],
            ['npc', 'Sí, en inglés a las doce y en español a las once.', 'Ja, auf Englisch um zwölf und auf Spanisch um elf.'],
            ['me', ['¡En español, a las once! Así practico. ¿Se pueden tomar fotos?', 'Auf Spanisch, um elf! So übe ich. Darf man Fotos machen?'], ['En español, a las doce, por favor.', 'Auf Spanisch, um zwölf, bitte.'], ['Lo siento, no hay agua caliente.', 'Tut mir leid, es gibt kein warmes Wasser.']],
            ['npc', 'Sí, pero sin dron. Son doscientos pesos.', 'Ja, aber ohne Drohne. Das macht zweihundert Pesos.'],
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
