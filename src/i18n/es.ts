import type { CoreTranslationBundle } from './types';

export const es: CoreTranslationBundle = {
  code: 'es',
  languageName: 'Español',
  changeLanguage: 'Idioma',
  modal: {
    kicker: 'Bienvenido a Bin There, Done That',
    title: 'Elige tu idioma',
    subtitle:
      'Elige un idioma para aprender a separar residuos, jugar nuestra aventura ecológica de 8 bits y descubrir voluntariados en Indonesia.',
    continueBtn: 'Empezar a explorar',
  },
  nav: {
    learn: 'Aprender',
    guide: 'Guía de reciclaje',
    game: 'Juego historia',
    volunteer: 'Voluntariado',
    charities: 'Donar',
    playStory: 'Jugar historia',
  },
  footer: {
    tagline: 'Separación inteligente de residuos y educación ecológica 8-Bit para Indonesia',
  },
  learn: {
    heroKicker: 'Bin There, Done That · Guía Ecológica',
    heroTitle: 'Separa con ingenio, mantén floreciente a Indonesia',
    heroBody:
      'Cada cáscara de plátano compostada, cada botella enjuagada para un Bank Sampah local y cada pila guardada con seguridad protege los ríos, bosques y huertos de Indonesia. ¡Explora nuestra guía pixelada y lánzate a la aventura de 8 bits!',
    heroPrimaryCta: 'Jugar aventura pixelada',
    heroSecondaryCta: 'Voluntariado en Indonesia',
    heroStats: ['4 flujos ecológicos', 'Historia 8-Bit de 5 capítulos', '11 grupos locales'],
    heroSceneHeader: 'Parque Eco-Aldea de Indonesia · Escena 8-Bit',
    heroSceneTag: 'Contenedores Orgánico + Reciclable',
    natureImpact: {
      soil: {
        stat: '50%+ Orgánico',
        title: 'Alimenta huertos, no vertederos',
        detail:
          'Más de la mitad de la basura doméstica en Indonesia son restos orgánicos de cocina que enriquecen la tierra en vez de generar metano.',
      },
      rivers: {
        stat: 'Ríos limpios',
        title: 'Mantén el agua cristalina',
        detail:
          'Separar plásticos secos y evitar bolsas desechables impide que la lluvia arrastre residuos hacia canales, ríos y arrecifes de coral.',
      },
      forests: {
        stat: 'Menos papel virgen',
        title: 'Protege los bosques tropicales',
        detail:
          'Mantener cartón y cuadernos secos y separados de restos húmedos permite que los bancos de residuos reciclen fibras una y otra vez.',
      },
      community: {
        stat: '10.000+ Bancos de Residuos',
        title: 'Impulsa aldeas circulares',
        detail:
          'Los grupos comunitarios Bank Sampah en toda Indonesia transforman reciclables limpios en ahorros vecinales y parques más verdes.',
      },
    },
    guideKicker: '01. Estación de separación Pilah Sampah',
    guideTitle: 'Conoce los cuatro contenedores ecológicos',
    guideSubtitle:
      'Haz clic en cualquier contenedor pixelado para ver qué va dentro, cómo prepararlo y cómo separar devuelve materiales a la naturaleza.',
    breakdownPrefix: 'Degradación',
    commonItemsHeading: 'Artículos cotidianos comunes',
    prepStepsHeading: 'Preparación rápida antes de separar',
    breakdownLabel: 'Tiempo natural de degradación',
    transformsLabel: 'En qué se transforma',
    whyMattersLabel: 'Por qué importa separarlo',
    categories: {
      organic: {
        name: 'Residuos Orgánicos',
        binLabel: 'Contenedor Verde',
        tagline: 'Restos naturales de comida y jardín que devuelven nutrientes al suelo.',
        decompositionTime: '2 semanas – 3 meses',
        examples: [
          'Cáscaras de fruta y recortes de verdura',
          'Posos de café y hojas de té',
          'Hojas secas caídas y ramitas de jardín',
          'Arroz y sobras de comida',
        ],
        prepSteps: [
          'Escurre el exceso de caldo o sopa antes de echar restos al contenedor orgánico.',
          'Quita primero ligas elásticas, envoltorios plásticos y pegatinas de fruta.',
          'Corta las cáscaras grandes en trozos pequeños si compostas en casa o usas biopori.',
        ],
        whatItBecomes: 'Compost rico para huertos, limpiador líquido eco-enzima o alimento para compost.',
        whyItMatters:
          'Los residuos orgánicos superan la mitad de la basura doméstica. Evitar que vayan al vertedero reduce el metano y mantiene secos los reciclables.',
      },
      recyclable: {
        name: 'Inorgánicos Reciclables',
        binLabel: 'Contenedor Amarillo',
        tagline: 'Plásticos limpios, papel, vidrio y metales que pueden convertirse en nuevos productos.',
        decompositionTime: '50 – 500 años en la naturaleza',
        examples: [
          'Botellas PET y envases HDPE enjuagados',
          'Cajas de cartón limpias y cuadernos',
          'Latas de aluminio y conservas',
          'Botellas y frascos de vidrio intactos',
        ],
        prepSteps: [
          'Vacía y enjuaga brevemente botellas o latas para evitar malos olores.',
          'Déjalos secar un poco, aplana el cartón y comprime botellas para ahorrar espacio.',
          'Lleva tus lotes limpios y separados a tu Bank Sampah comunitario local.',
        ],
        whatItBecomes: 'Pulpa de papel reciclado, fibra poliéster para bolsas, nuevas latas y vidrio fundido.',
        whyItMatters:
          'Los reciclables limpios y secos tienen valor real en los bancos de residuos y reducen drásticamente la demanda de plástico virgen y madera.',
      },
      b3: {
        name: 'Peligrosos del Hogar (B3)',
        binLabel: 'Punto Rojo',
        tagline: 'Objetos tóxicos, inflamables o químicos que nunca deben mezclarse con basura común.',
        decompositionTime: 'Nunca se degrada con seguridad',
        examples: [
          'Pilas AA / AAA usadas y baterías de teléfono',
          'Bombillas CFL rotas y tubos fluorescentes',
          'Medicamentos caducados y aerosoles',
          'Cargadores viejos, cables y pequeños electrónicos',
        ],
        prepSteps: [
          'Guarda pilas y residuos electrónicos en un frasco seco y cerrado lejos del sol.',
          'Cubre con cinta los polos metálicos de pilas usadas para evitar chispas.',
          'Entrégalos en puntos municipales B3, tiendas de electrónica o bancos certificados.',
        ],
        whatItBecomes: 'Químicos neutralizados con seguridad y metales recuperados como zinc, cobre y litio.',
        whyItMatters:
          'Una sola pila tirada puede filtrar mercurio, cadmio o plomo al suelo y al agua subterránea, contaminando pozos y cultivos.',
      },
      residual: {
        name: 'Residuos Residuales',
        binLabel: 'Contenedor Gris',
        tagline: 'Artículos multicapa o manchados que hoy no se pueden compostar ni reciclar.',
        decompositionTime: '100 – 450+ años',
        examples: [
          'Sobres metalizados multicapa de café y snacks',
          'Papel manchado de grasa y pañuelos usados',
          'Pañales desechables y artículos sanitarios',
          'Envases de poliestireno y esponjas gastadas',
        ],
        prepSteps: [
          'Mantén los residuos residuales separados para no contaminar reciclables limpios.',
          'Envuelve bien los residuos higiénicos antes de depositarlos en el contenedor gris.',
          'Mejor hábito: reduce los residuales desde el origen usando envases rellenables.',
        ],
        whatItBecomes: 'Vertedero controlado o combustible derivado de residuos (RDF) donde exista planta.',
        whyItMatters:
          'Reducir tu contenedor gris es la señal más clara de una vida con menos residuos: cada termo o servilleta de tela evita basura difícil.',
      },
    },
    sandboxKicker: '02. Práctica Ecológica Interactiva',
    sandboxTitle: 'Separa objetos y haz crecer tu jardín pixelado',
    sortedLabel: 'Separados',
    resetLabel: 'Reiniciar',
    sandboxBoxTitle: '¿En qué contenedor va?',
    itemCounter: (c, t) => `Objeto ${c} / ${t}`,
    sandboxPrompt: 'Haz clic en el contenedor pixelado correcto abajo:',
    sandboxEmptyHint: 'Elige cualquier contenedor arriba para comprobar tu respuesta y su tiempo de degradación.',
    correctBinText: '¡Excelente! ¡Contenedor correcto!',
    wrongBinPrefix: 'En realidad va en',
    nextItemBtn: 'Siguiente ▶',
    sandboxItems: {
      'banana-peel': {
        name: 'Cáscara de plátano',
        tip: 'Genial para compost casero o hoyos biopori: se descompone en solo 2–4 semanas.',
        decomposeNote: '2–4 semanas',
      },
      'pet-bottle': {
        name: 'Botella de agua enjuagada',
        tip: 'Vacíala, enjuágala y aplástala para que tu Bank Sampah recicle la resina PET.',
        decomposeNote: '450 años si se tira',
      },
      'used-battery': {
        name: 'Pila AA usada',
        tip: '¡Contiene metales pesados! Pon cinta en los extremos y guárdala seca para un punto B3.',
        decomposeNote: 'Riesgo de fuga tóxica',
      },
      'coffee-sachet': {
        name: 'Sobre de café metalizado',
        tip: 'Las capas de plástico y aluminio son difíciles de separar. Compra recargas más grandes si puedes.',
        decomposeNote: '300+ años',
      },
      'cardboard-box': {
        name: 'Caja seca de fideos',
        tip: 'Dóblala plana y mantenla seca: el cartón limpio es de lo más fácil de reciclar.',
        decomposeNote: '2 meses (mejor reciclar)',
      },
      'greasy-tissue': {
        name: 'Servilleta con aceite',
        tip: 'El aceite arruina las fibras de papel reciclado, así que las servilletas sucias van a residuales.',
        decomposeNote: '2–4 semanas (no reciclable)',
      },
      'broken-cfl': {
        name: 'Bombilla CFL fundida',
        tip: 'Las bombillas fluorescentes compactas contienen trazas de mercurio y requieren manejo B3.',
        decomposeNote: 'Vidrio y vapor peligrosos',
      },
      'coffee-grounds': {
        name: 'Posos de café',
        tip: 'Material orgánico rico en nitrógeno que encanta a las plantas y lombrices de compost.',
        decomposeNote: '3–6 semanas',
      },
    },
    gardenHeader: 'Jardín de Eco-Hábitos Diarios',
    gardenBloomed: (c, t) => `${c} / ${t} florecidos`,
    gardenTitle: '¡Riega tu girasol pixelado!',
    gardenStages: [
      'Semilla plantada · ¡Marca un hábito para regarla!',
      'Pequeño brote · ¡Buen comienzo!',
      'Tallo con hojas · ¡Crece fuerte!',
      'Capullo soleado · ¡Casi florece!',
      'Girasol completo · ¡Tu eco-jardín brilla!',
    ],
    habits: {
      'habit-tumbler': 'Llevé un termo reutilizable en lugar de comprar bebidas embotelladas',
      'habit-organic': 'Separé restos húmedos de comida del papel y plástico secos',
      'habit-rinse': 'Vacié y enjuagué una botella o frasco antes de ponerlo en Reciclables',
      'habit-bag': 'Llevé una bolsa reutilizable de tela o tejida para compras o meriendas',
    },
    play32BitBtn: 'Jugar historia 8-Bit',
    bankKicker: '03. Economía Circular Comunitaria',
    bankTitle: 'Cómo funciona el Bank Sampah en Indonesia',
    bankSteps: [
      {
        step: '01. Separa y limpia en casa',
        detail:
          'Separa reciclables secos (botellas PET, cartón, latas, vidrio) de restos orgánicos húmedos y enjuaga las botellas.',
      },
      {
        step: '02. Pesa en tu Bank Sampah',
        detail:
          'Lleva tus lotes separados al banco de residuos de tu barrio, donde voluntarios pesan cada categoría con transparencia.',
      },
      {
        step: '03. Ahorra y reduce vertederos',
        detail:
          'Cada kilogramo se convierte en saldo comunitario mientras materiales limpios llegan de verdad a recicladores verificados.',
      },
    ],
    trophyHeader: 'Tu vitrina de trofeos del modo historia',
    bestScore: (s) => `Mejor: ${s} / 5`,
    ecoGuardianName: 'Guardián Eco',
    ecoGuardianLocked: 'Logra 4–5 elecciones sabias',
    wakeUpName: 'Llamada de Alerta',
    wakeUpLocked: 'Final de advertencia',
    unlockedPrefix: 'Desbloqueado',
  },
  game: {
    cartridgeTitle: 'Bin There, Done That · Historia Eco 8-Bit',
    titleKicker: 'Aventura Point-and-Click 8-Bit de 5 capítulos',
    titleHeading: 'La Eco-Misión de Raka y Kiko',
    titleBody:
      'Haz clic en el camino pixelado de 8 bits para caminar, inspecciona objetos brillantes para pistas ecológicas y responde preguntas dentro de la ventana del juego. Logra 4–5 decisiones sabias para la insignia Guardián Eco, o desbloquea la Llamada de Alerta con una guía sobre por qué separar residuos importa.',
    startBtn: 'Iniciar aventura',
    guideBtn: 'Guía de reciclaje',
    bestLabel: (s) => `Mejor: ${s} / 5`,
    unlockedLabel: 'Desbloqueado',
    chPrefix: 'CAP',
    harmonyLabels: { starting: 'Inicio', growing: 'Creciendo', thriving: 'Floreciendo' },
    restartBtn: 'Reiniciar',
    pathHint: 'Clic en el camino para andar · Clic en objetos para mirar',
    questBadge: '! MISIÓN',
    pathGuidedTag: 'Aventura por el camino',
    goToQuestionBtn: 'Ir a la pregunta ▶',
    answerQuestionBtn: 'Responder pregunta ▶',
    nextChapterBtn: 'Siguiente capítulo ▶',
    unlockBadgeBtn: 'Abrir insignia ▶',
    cluePrefix: 'Pista',
    questionPrefix: (n) => `Capítulo ${n} · Pregunta`,
    smartChoicePrefix: 'Elección eco sabia',
    ecoCautionPrefix: 'Alerta ecológica',
    floatingSmart: '+1 Elección sabia',
    floatingCaution: '¡Alerta eco!',
    endingCartridgeGood: 'Insignia especial desbloqueada',
    endingCartridgeBad: 'Insignia de alerta desbloqueada',
    endingScore: (s, t) => `Puntos: ${s} / ${t}`,
    endingGoodKicker: 'Insignia especial desbloqueada · Penjaga Bumi',
    endingBadKicker: 'Insignia de alerta desbloqueada · Tanda Waspada',
    endingGoodTitle: '¡Insignia Guardián Eco ganada!',
    endingBadTitle: 'Llamada de Alerta: Por qué importa separar la basura',
    endingSmartSummary: (s, t) => `Decisiones ecológicas sabias: ${s} de ${t}`,
    endingGoodBody:
      '¡Raka y Kiko celebran! Tus decisiones mantuvieron el plástico fuera del río, separaron de forma segura las pilas B3 y ayudaron a prosperar al Bank Sampah del pueblo.',
    endingBadBody:
      'Raka y Kiko notaron algunos atajos cotidianos que mezclaron reciclables con comida, dejaron plástico cerca del río o desecharon residuos peligrosos. ¡Lee la breve guía abajo y vuelve a jugar por tu insignia Guardián Eco!',
    playAgainBtn: 'Jugar de nuevo',
    replayBadgeBtn: 'Rejugar por Guardián Eco',
    volunteerBtn: 'Voluntariado en Indonesia',
    whySortKicker: 'Por qué importa separar bien los residuos',
    whySortTitle: '¿Qué ocurre cuando la basura no se separa bien?',
    whySortIntro:
      'Mezclar restos orgánicos húmedos, plásticos limpios y objetos peligrosos daña seriamente los barrios y ríos de Indonesia. Por esto importan los buenos hábitos cada día:',
    improveHeading: 'Decisiones de tu partida para mejorar la próxima vez',
    chapterWord: 'Capítulo',
    recapHeading: 'Diario de aventura (5 capítulos)',
    cautionaryReasons: [
      {
        title: '01. La basura mezclada genera metano en vertederos',
        body: 'Cuando restos húmedos quedan enterrados bajo bolsas plásticas en vertederos (TPA), se descomponen sin oxígeno liberando metano y arruinando papel y plástico reciclables.',
      },
      {
        title: '02. Los residuos B3 sin separar envenenan suelo y agua',
        body: 'Artículos peligrosos como pilas AA, bombillas CFL y electrónica vieja filtran plomo, mercurio y cadmio hacia aguas subterráneas y pozos vecinales.',
      },
      {
        title: '03. Los plásticos sueltos tapan ríos y dañan la vida marina',
        body: 'Las lluvias tropicales arrastran bolsas y sobres desde las calles hasta canales y ríos, provocando inundaciones locales y llevando microplásticos a los arrecifes.',
      },
      {
        title: '04. Tres hábitos sencillos para empezar hoy',
        body: 'Ten dos cubos simples en casa (orgánico húmedo y reciclables secos), lleva termo y bolsa de tela al comprar y guarda pilas usadas en un frasco seco para puntos B3.',
      },
    ],
    chapters: {
      'pasar-pagi': {
        title: 'Mercado Matutino',
        location: 'Puestos de frutas y verduras del barrio',
        introLine:
          '¡Buenos días! Haz clic en la calle empedrada o en los puestos para explorar pistas y luego visita el Puesto de Pago para tu primera elección.',
        hotspots: {
          'pasar-bag-clue': {
            label: 'Cestas tejidas',
            dialogue:
              '¡Mira estas cestas de bambú y bolsas de tela! Una bolsa reutilizable resistente reemplaza cientos de bolsas plásticas finas cada año.',
          },
          'pasar-fruit-clue': {
            label: 'Caja de frutas',
            dialogue:
              'Bu Sari pone tallos de mango y hojas de plátano en su cubo orgánico para que su vecino haga compost en vez de basura de vertedero.',
          },
          'pasar-decision': {
            label: 'Puesto de Pago',
            dialogue:
              '¡Compramos mangos, tempeh y verduras frescas! El vendedor toma cuatro bolsas plásticas finas para empacar cada cosa aparte. ¿Qué hacemos?',
            choices: {
              'pasar-good': {
                label: 'Usar nuestra bolsa de tela y guardar las verduras directamente dentro',
                outcomeText:
                  '¡Genial! Acabas de evitar que cuatro bolsas plásticas de un solo uso terminen en desagües y ríos.',
                lessonSummary: 'Llevar bolsas reutilizables frena el plástico desechable desde el inicio.',
                consequenceTag: 'Bolsas plásticas evitadas',
              },
              'pasar-bad-1': {
                label: 'Tomar las cuatro bolsas plásticas porque son gratis y rápidas',
                outcomeText:
                  'Las bolsas finas del mercado se rompen pronto y casi nunca se reciclan: acaban en ríos o siglos en vertederos.',
                lessonSummary: 'Las bolsas finas obstruyen drenajes y se fragmentan en microplásticos.',
                consequenceTag: 'Plástico desechable añadido',
              },
              'pasar-bad-2': {
                label: 'Pedir doble bolsa plástica para que nada se derrame',
                outcomeText:
                  '¡El doble embolsado crea ocho bolsas finas en una compra corta! Una bolsa de tela lavable con un recipiente funciona mucho mejor.',
                lessonSummary: 'El doble embolsado multiplica plástico sin valor que los bancos no aceptan.',
                consequenceTag: 'Exceso de empaque plástico',
              },
            },
          },
        },
      },
      'school-yard': {
        title: 'Comedor Escolar',
        location: 'Patio y pabellón de almuerzo',
        introLine:
          '¡Terminó el almuerzo! Camina por el patio de piedra para revisar la Recarga de Agua y los Contenedores, y luego ve a la Mesa.',
        hotspots: {
          'school-refill-clue': {
            label: 'Recarga de Agua',
            dialogue:
              '¡Llevar tu propio termo a la estación de recarga ahorra unos 150 vasos plásticos desechables en un solo año escolar!',
          },
          'school-bins-clue': {
            label: 'Contenedores',
            dialogue:
              'Recuerda: verde para restos de comida y hojas de plátano, amarillo para botellas secas y limpias, y gris para envoltorios grasosos.',
          },
          'school-decision': {
            label: 'Mesa de Almuerzo',
            dialogue:
              'Sobre la mesa hay media botella de té dulce, arroz sobrante y un envoltorio metalizado con grasa. ¿Cómo recogemos todo?',
            choices: {
              'school-bad-1': {
                label: 'Tirar todo junto en el cubo más cercano para volver rápido a clase',
                outcomeText:
                  '¡Oh no! El té sobrante se derramó sobre el papel y plástico del cubo, arruinando reciclables limpios rumbo al vertedero.',
                lessonSummary: 'Mezclar líquidos y comida en cubos secos arruina lotes enteros reciclables.',
                consequenceTag: 'Reciclables contaminados',
              },
              'school-good': {
                label: 'Vaciar la botella, arroz al Verde, botella limpia al Amarillo, envoltorio al Gris',
                outcomeText:
                  '¡Separación perfecta! Al dejar la botella vacía y seca, el banco escolar podrá reciclarla de verdad.',
                lessonSummary: 'Vaciar líquidos y acertar el contenedor mantiene limpios los flujos de reciclaje.',
                consequenceTag: 'Separación limpia en 3 flujos',
              },
              'school-bad-2': {
                label: 'Poner el envoltorio grasoso y la botella llena juntos en el Amarillo',
                outcomeText:
                  '¡Error común! Los sobres multicapa grasosos son residuales: ponerlos en el amarillo contamina el plástico limpio.',
                lessonSummary: 'Los sobres metalizados multicapa van a Residual, no al contenedor Amarillo.',
                consequenceTag: 'Error de reciclaje',
              },
            },
          },
        },
      },
      'riverside-path': {
        title: 'Puente del Río',
        location: 'Arroyo del pueblo y puente de madera',
        introLine:
          'De regreso a casa, ¡sigue el sendero de tierra y cruza el puente de madera! Haz clic en objetos del río y la otra orilla.',
        hotspots: {
          'river-barrier-clue': {
            label: 'Barrera de Basura',
            dialogue:
              'Equipos fluviales en Indonesia usan barreras flotantes así para atrapar plástico antes del océano: ¡cada pieza recogida en tierra ayuda!',
          },
          'river-bottles-clue': {
            label: 'Botellas a la deriva',
            dialogue:
              'Estas botellas bajaron desde una cuneta tras la lluvia de anoche. Peces y tortugas suelen confundir el plástico blando con comida.',
          },
          'river-decision': {
            label: 'Montón de Basura',
            dialogue:
              'Hay un montón de botellas plásticas secas y envoltorios junto al sendero de la otra orilla antes de la lluvia. ¿Qué hacemos?',
            choices: {
              'river-bad-1': {
                label: 'Patear el montón hacia la hierba alta para que el camino se vea limpio',
                outcomeText:
                  'Esconder basura entre arbustos no la desaparece: la lluvia de esta noche la arrastrará directo al río y al mar.',
                lessonSummary: 'La basura oculta junto al camino acaba en los ríos con las lluvias.',
                consequenceTag: 'Riesgo de contaminación fluvial',
              },
              'river-bad-2': {
                label: 'Dejarla allí porque la tiró otra persona, no nosotros',
                outcomeText:
                  'Cuando todos esperan a alguien más, la basura ribereña se acumula rápido y tapa drenajes en época de lluvias.',
                lessonSummary: 'El cuidado comunitario empieza recogiendo con seguridad hasta pequeños desechos.',
                consequenceTag: 'Basura ribereña sin recoger',
              },
              'river-good': {
                label: 'Recoger las botellas secas en nuestra bolsa para reciclar y tirar envoltorios al cubo',
                outcomeText:
                  '¡Acto de héroe! Mantuviste el plástico fuera del arroyo y mostraste a los vecinos lo fácil que es cuidar un río compartido.',
                lessonSummary: 'Recoger plásticos secos de la ribera evita desechos marinos y protege la fauna.',
                consequenceTag: 'Ribera protegida',
              },
            },
          },
        },
      },
      'home-kitchen': {
        title: 'Cocina de Casa',
        location: 'Cocina familiar y porche del jardín',
        introLine:
          '¡De vuelta en casa! Camina por el suelo de la cocina para ver el Cuenco de Verduras y el Frasco de Aceite, luego revisa las Pilas Viejas.',
        hotspots: {
          'kitchen-compost-clue': {
            label: 'Cuenco de Verduras',
            dialogue:
              'Puntas de zanahoria, chalotes y cáscaras de huevo van a nuestro cubo de compost con tapa, nunca sellados en plástico con basura mixta.',
          },
          'kitchen-oil-clue': {
            label: 'Frasco de Aceite',
            dialogue:
              '¡Nunca viertas aceite de cocina usado (minyak jelantah) por el fregadero! Frío en una botella sirve para biodiésel o eco-jabón.',
          },
          'kitchen-decision': {
            label: 'Pilas Viejas',
            dialogue:
              'Nuestra linterna dejó de funcionar y tiene cuatro pilas AA agotadas dentro. ¿Cómo debemos desechar estas pilas?',
            choices: {
              'kitchen-good': {
                label: 'Poner cinta en los polos y guardarlas en un frasco B3 etiquetado para punto peligroso',
                outcomeText:
                  '¡Brillante! Tratar las pilas como residuos peligrosos B3 mantiene los metales tóxicos fuera del suelo y el agua potable.',
                lessonSummary: 'Las pilas son residuos peligrosos B3 y deben aislarse para su entrega especial.',
                consequenceTag: 'Fuga tóxica evitada',
              },
              'kitchen-bad-1': {
                label: 'Echarlas en la bolsa normal de la cocina: total, son pequeñitas',
                outcomeText:
                  'Incluso pilas diminutas se corroen en vertederos y filtran cadmio, zinc y mercurio tóxicos al agua subterránea.',
                lessonSummary: 'Las pilas pequeñas también liberan metales pesados en vertederos comunes.',
                consequenceTag: 'B3 peligroso mezclado',
              },
              'kitchen-bad-2': {
                label: 'Ponerlas en el contenedor Amarillo con las latas de aluminio',
                outcomeText:
                  '¡Cuidado! Las pilas domésticas son residuos peligrosos B3 y pueden provocar chispas e incendios en camiones de reciclaje.',
                lessonSummary: 'Las pilas no van al contenedor amarillo común: requieren recolección B3.',
                consequenceTag: 'Riesgo de separación B3',
              },
            },
          },
        },
      },
      'waste-bank': {
        title: 'Banco de Residuos',
        location: 'Huerto comunitario y pabellón de separación',
        introLine:
          '¡Última parada! Camina por el sendero del jardín pasando el Cartel No Quemar y las Cajas de Compost hasta el Mostrador de Pesaje.',
        hotspots: {
          'bank-burn-clue': {
            label: 'Cartel No Quemar',
            dialogue:
              'Quemar plástico y restos del jardín libera dioxinas tóxicas y humo fino que daña los pulmones de todos: separar siempre es más seguro.',
          },
          'bank-decision': {
            label: 'Mostrador de Pesaje',
            dialogue:
              'Traemos botellas PET limpias y aplastadas, cartón seco y una bolsa de cáscaras de fruta. ¿Cómo completamos la eco-misión?',
            choices: {
              'bank-bad-1': {
                label: 'Dejar las tres bolsas juntas detrás de la valla para volver rápido a casa',
                outcomeText:
                  'Abandonar bolsas mezcladas genera mal olor, atrae plagas y deshace el gran esfuerzo de los voluntarios locales.',
                lessonSummary: 'Completar la entrega separada asegura que los materiales se reciclen de verdad.',
                consequenceTag: 'Vertido sin separar',
              },
              'bank-good': {
                label: 'Poner cáscaras en la Caja de Compost y pesar botellas + cartón limpios en el Banco',
                outcomeText:
                  '¡Misión cumplida! Las botellas y el cartón se anotan en la libreta comunitaria y las cáscaras nutrirán el huerto.',
                lessonSummary: 'Compostar orgánicos y pesar reciclables limpios cierra el círculo sostenible.',
                consequenceTag: 'Ciclo circular completo',
              },
              'bank-bad-2': {
                label: 'Quemar juntos el cartón seco y el plástico en el patio para reducir volumen',
                outcomeText:
                  'Quemar plástico libera gases químicos peligrosos y hollín que permanecen en el aire del barrio y caen sobre los cultivos.',
                lessonSummary: 'La quema abierta contamina el aire con toxinas: nunca quemes plástico.',
                consequenceTag: 'Quema tóxica al aire',
              },
            },
          },
          'bank-compost-clue': {
            label: 'Cajas de Compost',
            dialogue:
              '¡Huele esa tierra fresca! Estas cajas de madera convierten hojas del barrio y cáscaras de fruta en abono para el jardín comunitario.',
          },
        },
      },
    },
  },
  volunteer: {
    kicker: 'Acción Ambiental Real · Indonesia',
    title: 'Oportunidades de Voluntariado en Indonesia',
    subtitle:
      '¿Listo para llevar lo aprendido más allá de la pantalla? Únete a brigadas de limpieza de ríos, centros cero residuos, movimientos juveniles y plantación de manglares: cada tarjeta enlaza a su sitio oficial.',
    prepLabel: 'Preparación',
    prepTips: [
      {
        title: 'Calzado cerrado y protección solar',
        detail: 'Zapatillas firmes o botas, sombrero y mangas frescas te protegen en riberas y playas.',
      },
      {
        title: 'Lleva tu termo rellenable',
        detail: 'Mantente hidratado bajo el calor tropical de Indonesia sin generar nuevas botellas desechables.',
      },
      {
        title: 'Trae guantes reutilizables',
        detail: 'Guantes gruesos de algodón o con agarre de goma protegen tus manos al separar vidrio, latas o plástico.',
      },
    ],
    searchPlaceholder: 'Buscar por organización, ciudad o actividad...',
    showingCount: (s, t) => `Mostrando ${s} / ${t} grupos`,
    resetBtn: 'Reiniciar',
    regionLabel: 'Región',
    focusLabel: 'Enfoque',
    allRegions: 'Todas las regiones',
    allFocus: 'Todos los enfoques',
    regions: {
      Nationwide: 'Todo el país',
      Bali: 'Bali',
      Java: 'Java',
      'Sulawesi & Eastern Indonesia': 'Célebes y Este',
    },
    focuses: {
      'River & Beach Cleanup': 'Limpieza de ríos y playas',
      'Waste Sorting & Recycling': 'Separación y reciclaje',
      'Youth & Education': 'Juventud y educación',
      Reforestation: 'Reforestación',
    },
    noMatchTitle: 'No se encontraron grupos coincidentes',
    noMatchBody: 'Prueba limpiar uno de los filtros o buscar una región más amplia de Indonesia.',
    showAllBtn: 'Mostrar todas las organizaciones',
    howHelpLabel: 'Cómo ayudan los voluntarios',
    visitWebsiteBtn: 'Visitar sitio web',
    orgs: {
      'sungai-watch': {
        summary:
          'Instala barreras flotantes en ríos de Indonesia para frenar el plástico antes del océano y organiza limpiezas comunitarias regulares.',
        activities: ['Limpiezas semanales de ríos y playas', 'Separación de plásticos en estaciones de recuperación'],
      },
      'divers-clean-action': {
        summary:
          'Organización juvenil de conservación marina con limpiezas costeras y submarinas, investigación de residuos y educación comunitaria.',
        activities: ['Limpiezas en costas e islas', 'Voluntariado juvenil y prácticas marinas'],
      },
      waste4change: {
        summary:
          'Empresa social de gestión responsable que promueve separación cero residuos a vertedero, puntos de reciclaje y educación circular.',
        activities: ['Campañas comunitarias de separación', 'Pasantías y programa Send Your Waste'],
      },
      'role-zerowaste': {
        summary:
          'Opera un centro interactivo ZeroWaste Center que enseña separación práctica, compostaje, reciclaje de jabón y limpiezas mensuales.',
        activities: ['Limpiezas mensuales de playas', 'Talleres prácticos de compost y separación'],
      },
      'pandawara-group': {
        summary:
          'Movimiento juvenil comunitario que moviliza a miles de voluntarios para limpiar ríos, canales y costas muy contaminadas en Indonesia.',
        activities: ['Grandes limpiezas públicas de ríos', 'Jornadas vecinales de restauración fluvial'],
      },
      'greeneration-foundation': {
        summary:
          'Fundación sin fines de lucro que fomenta el consumo sostenible y hábitos responsables mediante escuelas y campañas juveniles.',
        activities: ['Programas de voluntariado en eco-campañas', 'Talleres de educación ambiental'],
      },
      'bye-bye-plastic-bags': {
        summary:
          'Movimiento fundado por estudiantes que empodera a jóvenes en ciudades de Indonesia para eliminar bolsas plásticas desechables.',
        activities: ['Únete a un capítulo juvenil local', 'Charlas escolares y trueques de bolsas'],
      },
      lindungihutan: {
        summary:
          'Plataforma colaborativa de plantación que conecta voluntarios con proyectos de manglares costeros y reforestación en Indonesia.',
        activities: ['Jornadas voluntarias de manglares y árboles', 'Recaudación comunitaria de conservación'],
      },
      'ecoranger-indonesia': {
        summary:
          'Colabora con residentes en destinos turísticos costeros para crear centros de separación y mantener playas limpias todo el año.',
        activities: ['Centros de separación en destinos turísticos', 'Educación ambiental para el turismo local'],
      },
      'no-trash-triangle': {
        summary:
          'Protege los arrecifes del Triángulo de Coral con sistemas rurales de recolección, barreras fluviales y clubes ecológicos escolares.',
        activities: ['Limpiezas en zonas de arrecifes', 'Recolección aldeana y talleres escolares'],
      },
      'world-cleanup-day-id': {
        summary:
          'El mayor movimiento anual de limpieza coordinada en Indonesia, conectando voluntarios, escuelas y grupos mediante Indorelawan.',
        activities: ['Acciones nacionales anuales de limpieza', 'Coordinación de capítulos locales'],
      },
    },
  },
};
