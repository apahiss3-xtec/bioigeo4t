// Material d'autoavaluació de SA3 (El codi de la vida).
//
// Revisió 2026-11-30 (nova estructura de la SA): la SA3 ja no acaba amb el
// bloc de la prova final sinó, a la S4, amb tres coses que l'alumnat ha de
// preparar: (1) l'exercici avaluatiu (40 min, 3 blocs: desxifrar un gen,
// germinal o somàtica, triar i valorar una solució); (2) l'anàlisi de fonts
// fiables amb la graella de la SA1; (3) el debat CRISPR i l'assaig
// argumentatiu. La pàgina s'hi ha adaptat:
//   · textos    → títols i intro propis (autoavaluacio.js, tAuto): no parla de «la prova»
//   · escrita   → assaig de l'exercici amb un cas NOU (distròfia de retina, gen
//                 RPE65 en un fragment inventat i simplificat, i un tumor de còlon
//                 amb KRAS codó 12). Mateixos blocs, habilitats i exigència que
//                 l'exercici, però cap frase, cas ni dada seva. Codons comprovats
//                 amb script (taula estàndard del codi genètic).
//   · test      → el cas de la prova del taló (PKU), que entrena el dogma central
//   · extres    → test de fonts fiables (fonts inventades i genèriques) i
//                 preparació del debat i l'assaig, amb models AS/AE escrits amb
//                 els descriptors de la pauta del debat i de la rúbrica de l'assaig.
//   · c         → versió fàcil (nivell C) amb una pregunta de fonts afegida.
// Auditoria: web/scripts-avaluacio/audita_autoavaluacio.py sa3.
export const sa3Avaluacio = {
  textos: {
    title: 'Autoavaluació: exercici, fonts i debat',
    intro:
      "Prepara les tres coses que t'esperen a la sessió 4: l'exercici avaluatiu (40 minuts, amb la taula del codi genètic), l'anàlisi de fonts fiables i el debat i l'assaig sobre CRISPR. Marca el que ja saps, posa les notes dels exit tiquets i entrena cada part per escrit. No es guarda res: en sortir de la pàgina, tot desapareix.",
    checklistTitle: "Què he de saber per a l'exercici, les fonts i el debat",
    weakTail: "Repassa'ls amb la teoria de les sessions (els PDF de cada sessió) abans de l'exercici i del debat.",
    escritaTitle: "Assaig de l'exercici avaluatiu",
    testTitle: 'Test: el dogma central i les mutacions en un cas nou',
    q1: "Quina part tens més fluixa: l'exercici, les fonts o el debat? Què faràs per reforçar-la abans de la sessió 4?",
    cardDesc: "Prepara l'exercici avaluatiu, l'anàlisi de fonts i el debat CRISPR: checklist, gràfic per objectiu i pràctica de cada part."
  },

  // Assaig de l'exercici avaluatiu: mateixos tres blocs i minuts. Es respon a
  // mà, en un full, abans d'obrir els models.
  escrita: {
    cas:
      "Cas NOU per entrenar l'exercici. La Nora té 10 anys i, des de fa un temps, quan es fa fosc gairebé no hi veu: té una distròfia de retina hereditària. Els seus pares hi veuen bé. El laboratori de genètica ha llegit un tros del seu gen RPE65, que té la recepta d'una proteïna que les cèl·lules de la retina necessiten per tornar a «carregar» el pigment que capta la llum. A la família hi ha un altre cas: l'oncle Ferran, de 59 anys, té un tumor al còlon. Fes de genetista amb els mateixos tres blocs de l'exercici.",
    minutes: 38,
    passos: [
      "Llegeix el cas i els dos trossos de la taula del codi genètic (5 min). A l'exercici tindràs la taula sencera: fes-la servir sempre.",
      "Bloc 1 · Què diu el gen? Preguntes 1 i 2 (≈15 min).",
      "Bloc 2 · Passarà als fills? Pregunta 3 (≈8 min).",
      "Bloc 3 · Com es pot ajudar? Pregunta 4 (≈10 min).",
      "Escriu-ho tot a mà. Quan acabis cada pregunta, i no abans, obre els models i marca què hi tens."
    ],
    questions: [
      {
        id: 'w1',
        oa: 'OA2',
        source: "Entrena el bloc 1 de l'exercici avaluatiu · transcriure el motlle i traduir amb la taula",
        minutes: 8,
        titol: 'Del motlle a la cadena d\'aminoàcids',
        text: "Transcriu a ARNm i tradueix els codons 1 a 6 del gen RPE65 de la persona sana, de la Nora i d'un cosí seu.",
        escena:
          "Codons 1 a 6 d'un fragment simplificat del gen RPE65, escrits tal com apareixen a la cadena motlle (la cadena de l'ADN que fa de patró de l'ARNm). El cosí de la Nora hi veu perfectament. La proteïna sencera té més de 500 aminoàcids.",
        dades: {
          caption: 'ADN motlle, codons 1 a 6',
          headers: ['', '1', '2', '3', '4', '5', '6'],
          rows: [
            ['Persona sana', 'TAC', 'AGG', 'ACC', 'GTC', 'CTA', 'AAT'],
            ['La Nora', 'TAC', 'AGG', 'ACT', 'GTC', 'CTA', 'AAT'],
            ['El cosí', 'TAC', 'AGG', 'ACC', 'GTC', 'CTA', 'AAC']
          ]
        },
        parts: [
          {
            id: 'a',
            text: "Transcriu les tres seqüències a ARNm. Davant de cada A del motlle, l'ARNm hi posa una U."
          },
          {
            id: 'b',
            text: "Tradueix les tres seqüències d'ARNm i anota cada aminoàcid amb les tres lletres de la taula.",
            dades: {
              caption: 'Tros de la taula del codi genètic (codons d\'ARNm)',
              headers: ['Codó', 'Aminoàcid', 'Codó', 'Aminoàcid'],
              rows: [
                ['AUG', 'Met (inici)', 'GAU', 'Asp'],
                ['UCC', 'Ser', 'UUA', 'Leu'],
                ['UGG', 'Trp', 'UUG', 'Leu'],
                ['CAG', 'Gln', 'UGA', 'STOP'],
                ['ACC', 'Thr', 'AGG', 'Arg']
              ]
            },
            hints: [
              "Si al codó 2 o 3 t'ha sortit Arg o Thr, has traduït el motlle en lloc de l'ARNm.",
              "Quan arribes a un STOP, la traducció s'acaba: no hi afegeixis cap aminoàcid més."
            ]
          }
        ],
        model: {
          as: "Sana: AUG UCC UGG CAG GAU UUA → Met Ser Trp Gln Asp Leu. La Nora: AUG UCC UGA CAG GAU UUA → Met Ser STOP. El cosí: AUG UCC UGG CAG GAU UUG → Met Ser Trp Gln Asp Leu.",
          ae: "Cada base de l'ARNm és la complementària de la del motlle (A → U, T → A, G → C, C → G), i es llegeix de tres en tres. Persona sana: AUG UCC UGG CAG GAU UUA → Met – Ser – Trp – Gln – Asp – Leu. La Nora: AUG UCC UGA CAG GAU UUA → Met – Ser – STOP. Al tercer codó la traducció s'acaba: els codons 4, 5 i 6 ja no es tradueixen, i la seva proteïna té només 2 aminoàcids en lloc de més de 500. El cosí: AUG UCC UGG CAG GAU UUG → Met – Ser – Trp – Gln – Asp – Leu, exactament la mateixa cadena que la persona sana, perquè UUG també és Leu. Els dos errors que cal evitar: traduir el motlle directament (TAC no és cap codó d'ARNm) i continuar traduint després d'un STOP."
        },
        aeWhy: "L'AE aplica la complementarietat amb U, s'atura al STOP i ho diu, i fa notar que el cosí té una lletra diferent però la mateixa cadena d'aminoàcids. Tanca els dos errors típics de la taula.",
        must: [
          "Has escrit bé els tres ARNm, amb U i sense cap T.",
          "La Nora: Met Ser STOP, i t'has aturat al STOP.",
          "El cosí: els mateixos sis aminoàcids que la persona sana.",
          "Has fet servir l'abreviatura de tres lletres."
        ]
      },
      {
        id: 'w2',
        oa: 'OA3',
        source: "Entrena el bloc 1 de l'exercici avaluatiu · tipus de mutació i camí fins al símptoma",
        minutes: 7,
        titol: 'Quin canvi és i què provoca?',
        text: "Classifica el canvi de la Nora, segueix-ne el camí fins al símptoma i compara'l amb la variant del cosí.",
        parts: [
          {
            id: 'a',
            text: "Compara la seqüència de la Nora amb la sana: on és el canvi, de quina mena de mutació es tracta i com afecta la proteïna des d'aquell punt?"
          },
          {
            id: 'b',
            text: "Explica el camí que va d'aquesta lletra canviada fins a una nena que, de nit, gairebé no hi veu."
          },
          {
            id: 'c',
            text: "El cosí també té una lletra diferent. Per què ell hi veu bé? Quin tipus de mutació té?",
            hints: ["Mira la cadena d'aminoàcids que t'ha sortit al cosí a la pregunta 1."]
          }
        ],
        model: {
          as: "Al codó 3, el motlle passa d'ACC a ACT i l'ARNm d'UGG a UGA. És una substitució d'una lletra que crea un STOP: la proteïna s'acaba abans d'hora i no funciona. Sense aquesta proteïna, la retina no pot recarregar el pigment i la Nora no hi veu de nit. El cosí té una mutació silenciosa: UUG també és Leu i la proteïna surt igual.",
          ae: "a) Al codó 3 canvia una sola lletra: el motlle passa d'ACC a ACT (una C per una T) i l'ARNm, d'UGG a UGA. És una substitució que converteix el codó de Trp en un STOP abans d'hora: la traducció s'atura i la proteïna queda de 2 aminoàcids, incompleta, i no pot fer la seva feina. b) Camí: canvi d'una lletra al gen → l'ARNm porta un STOP prematur → proteïna RPE65 molt curta que no funciona → les cèl·lules de la retina no poden tornar a carregar el pigment que capta la llum → amb poca llum, els senyals no arriben bé al cervell → la Nora no hi veu quan es fa fosc. c) El cosí té una substitució al codó 6 (UUA → UUG), però tots dos codons donen Leu: la cadena d'aminoàcids és idèntica i la proteïna funciona. És una mutació silenciosa. Conclusió: el mateix tipus de canvi (una lletra) pot no tenir cap efecte, canviar un aminoàcid o, com aquí, crear un STOP; depèn de quin codó en resulta. L'error típic és saltar directament de la lletra al símptoma sense passar per la proteïna."
        },
        aeWhy: "L'AE dona codó, lletra i tipus de canvi; encadena cada pas (ADN, ARNm, proteïna, cèl·lula, símptoma) sense saltar-se la proteïna, i compara les dues mutacions per arribar a una regla general.",
        must: [
          "Codó 3: UGG → UGA (o ACC → ACT al motlle).",
          "Has dit que crea un STOP abans d'hora i la proteïna queda incompleta.",
          "Has passat per la proteïna i la retina abans d'arribar al símptoma.",
          "El cosí: mutació silenciosa, perquè UUG també és Leu."
        ]
      },
      {
        id: 'w3',
        oa: 'OA3',
        source: "Entrena el bloc 2 de l'exercici avaluatiu · germinal o somàtica a partir de dades",
        minutes: 8,
        titol: 'Passarà als fills?',
        text: "Amb la taula de mostres, decideix si cada mutació és germinal o somàtica i si pot passar als fills.",
        escena: "S'han analitzat tres tipus de mostra de la família per veure on apareix cada mutació.",
        dades: {
          caption: 'Resultats del laboratori',
          headers: ['Persona', 'Què es mira', 'Sang', 'Saliva', 'Teixit afectat'],
          rows: [
            ['La Nora', 'RPE65, codó 3', 'mutat a les dues còpies', 'mutat a les dues còpies', 'no se\'n pren mostra (retina)'],
            ['El pare i la mare', 'RPE65, codó 3', 'una còpia mutada i una de normal', 'una còpia mutada i una de normal', 'hi veuen bé'],
            ['L\'oncle Ferran', 'KRAS, codó 12 (ARNm)', 'GGU', 'GGU', 'còlon sa: GGU · tumor: GUU']
          ]
        },
        parts: [
          {
            id: 'a',
            text: "La mutació de la Nora, és germinal o somàtica? Justifica-ho amb la taula i explica com ha arribat a totes les seves cèl·lules."
          },
          {
            id: 'b',
            text: "Tradueix el codó 12 de KRAS del còlon sa i del tumor de l'oncle. La seva mutació, és germinal o somàtica? La poden heretar els seus fills? Justifica-ho.",
            hints: ['GGU = Gly · GUU = Val']
          }
        ],
        model: {
          as: "La de la Nora és germinal: surt a totes les mostres, o sigui que ja era a l'òvul i a l'espermatozoide que la van formar. La de l'oncle és somàtica: GGU = Gly al còlon sa i GUU = Val al tumor; només és al tumor, no als gàmetes, i no passa als fills.",
          ae: "a) Germinal: la mutació és a la sang i a la saliva, és a dir, a cèl·lules de teixits molt diferents. Això només passa si ja era a la primera cèl·lula. Cada pare en té una còpia mutada i, en aquest cas, tots dos l'han passat per l'òvul i l'espermatozoide: el zigot ja tenia les dues còpies mutades i, a cada divisió, l'ADN es va copiar a totes les cèl·lules filles. Per això és a tot el cos i la Nora la podrà passar als seus fills. b) Còlon sa: GGU → Gly. Tumor: GUU → Val. Canvia un aminoàcid. La mutació no és a la sang, ni a la saliva, ni al còlon sa: només al tumor. És somàtica: va aparèixer durant la vida en una cèl·lula del còlon (per un error en copiar l'ADN o per algun agent que el danya) i es va passar només a les cèl·lules filles d'aquella cèl·lula, que formen el tumor. Els seus òvuls o espermatozoides no la tenen, així que els fills no la poden heretar. L'error típic és pensar que tot càncer és hereditari, o que la mutació de la Nora «ha aparegut» a l'ull."
        },
        aeWhy: "L'AE no es queda en l'etiqueta: fa servir cada columna de la taula com a prova, diu on va néixer cada canvi i per quin camí ha arribat a les cèl·lules on es detecta (zigot i divisions, o una sola cèl·lula del còlon i les seves filles).",
        must: [
          "La Nora: germinal, perquè és a totes les mostres.",
          "Has explicat el camí: gàmetes → zigot → divisions → totes les cèl·lules.",
          "L'oncle: Gly → Val, només al tumor, somàtica.",
          "Has dit que la de l'oncle no passa als fills perquè no és als gàmetes."
        ]
      },
      {
        id: 'w4',
        oa: 'OA4',
        source: "Entrena el bloc 3 de l'exercici avaluatiu · triar una solució i valorar un titular",
        minutes: 10,
        titol: 'Com es pot ajudar la Nora?',
        text: "Tria entre la teràpia de la retina i l'edició d'un embrió, digues si cada una és somàtica o germinal i valora un titular.",
        escena:
          "Les cèl·lules de la retina no es renoven: les que moren ja no tornen. Els metges expliquen tres opcions a la família.",
        dades: {
          headers: ['Opció', 'En què consisteix', 'Situació'],
          rows: [
            ['A', 'Ulleres especials, llanternes per caminar de nit i revisions cada any.', 'Ajuda a viure-hi, però no atura la malaltia.'],
            ['B', 'Teràpia gènica: una injecció sota la retina amb un virus inofensiu que porta una còpia correcta del gen RPE65 a les cèl·lules de l\'ull.', 'Aprovada a la UE des del 2018 per a alguns pacients.'],
            ['C', 'Corregir la lletra en un embrió fet al laboratori, quan encara és un zigot.', 'No està permès a la UE ni en la majoria de països.']
          ]
        },
        parts: [
          {
            id: 'a',
            text: "Quina opció, la B o la C, pot ajudar la Nora ara? Raona-ho segons QUINES cèl·lules s'han de canviar, i digues per què la que descartes ja no és possible per a ella."
          },
          {
            id: 'b',
            text: "L'opció B, és una edició somàtica o germinal? Si la Nora té fills, naixeran amb el gen corregit?"
          },
          {
            id: 'c',
            cita: {
              qui: 'Titular d\'una web',
              text: 'Una sola injecció cura la ceguesa hereditària: la Nora ja no la passarà als seus fills.'
            },
            text: "Analitza el titular: separa la part encertada de l'errada, fent servir la diferència entre cèl·lules somàtiques i germinals."
          }
        ],
        model: {
          as: "La B, perquè modifica les cèl·lules de la retina, que són les que necessiten la proteïna. La C no li serveix perquè la Nora ja no és un embrió. La B és somàtica: els seus fills poden heretar igualment la mutació. El titular exagera: hi ha una teràpia, però «cura» i «no la passarà» no són certs.",
          ae: "a) La B: la proteïna fa falta a les cèl·lules de la retina, i la injecció hi porta una còpia correcta del gen. Com que aquestes cèl·lules no es divideixen ni es renoven, la còpia afegida s'hi queda i n'hi ha prou amb una sola injecció. La C només es podria fer abans que la Nora existís, quan era una sola cèl·lula: ara és un cos de milions de milions de cèl·lules i no es poden corregir una per una. A més, està prohibida perquè és arriscada (les eines d'edició poden tallar on no toca) i el canvi passaria a la descendència. b) Somàtica: només canvien les cèl·lules de l'ull. Els seus òvuls continuen portant la mutació, així que cada fill en rebrà una còpia mutada d'ella (si l'altre progenitor li passa una còpia normal, el fill hi veurà bé). c) És cert que hi ha una teràpia aprovada que millora la visió amb una sola injecció. No és cert que «curi»: no recupera les cèl·lules que ja han mort, i per això funciona millor com més aviat es fa. I és fals que no la passarà: la injecció no arriba als gàmetes. A més, la font és una web sense autor ni estudi enllaçat: caldria passar-la per la graella de fonts fiables."
        },
        aeWhy: "L'AE tria segons les cèl·lules que s'han de canviar (i explica per què n'hi ha prou amb una dosi), explica per què l'embrió ja no és una opció, i desmunta el titular separant el que és cert del que no ho és, amb un argument científic i un altre sobre la font.",
        must: [
          "Has triat la B pensant en les cèl·lules de la retina.",
          "Has dit per què la C ja no li serveix (ja no és un embrió).",
          "B és somàtica, i per això la mutació pot passar als fills.",
          "Has dit què és cert i què no del titular, amb una raó per a cada cosa."
        ]
      }
    ]
  },

  checklist: [
    { id: 'c1', oa: 'OA1', text: "Sé descriure l'ADN com una doble cadena amb A-T i G-C, i explico per què aquesta complementarietat permet copiar-lo i llegir-lo." },
    { id: 'c2', oa: 'OA2', text: "Sé transcriure una cadena motlle d'ADN a ARNm (A → U) i traduir-la amb la taula del codi genètic, aturant-me al codó STOP." },
    { id: 'c3', oa: 'OA2', text: "Explico el camí complet d'una lletra de l'ADN fins al símptoma: ARNm (al nucli) → proteïna (al ribosoma) → cèl·lula → el que li passa a la persona." },
    { id: 'c4', oa: 'OA3', text: "Reconec si una substitució d'una lletra no canvia res (mutació silenciosa), canvia un aminoàcid o crea un STOP abans d'hora, i dic què li passa a la proteïna en cada cas." },
    { id: 'c5', oa: 'OA3', text: "A partir d'una taula de mostres (sang, saliva, teixits), decideixo si una mutació és germinal o somàtica i si pot passar als fills." },
    { id: 'c6', oa: 'OA4', text: "Tria una solució pensant en QUINES cèl·lules cal modificar, i explico per què editar un embrió no ajuda una persona que ja ha nascut." },
    { id: 'c7', oa: 'OA4', text: "Passo una font per la graella de la SA1 (qui ho diu, quina institució hi ha al darrere, quina intenció té, si ho puc verificar) i decideixo si me'n fio." },
    { id: 'c8', oa: 'OA4', text: "Detecto un titular exagerat i sé què he de fer: anar a la font original i comparar-la amb el titular." },
    { id: 'c9', oa: 'OA4', text: "Distingeixo una pregunta de ciència (què PODEM fer, es comprova amb dades) d'una d'ètica (què HAURÍEM de fer, es defensa amb valors)." },
    { id: 'c10', oa: 'OA4', text: "Construeixo un argument amb postura + raó + prova o valor («Crec que… perquè… com mostra…») i hi poso condicions: quan sí i quan no." },
    { id: 'c11', oa: 'OA4', text: "Responc a l'argument més fort de l'altra banda amb tres moviments: el resumeixo, responc a la raó (no a la persona) i matiso o mantinc la meva postura." },
    { id: 'c12', oa: 'OA1', text: "Explico el paper de Rosalind Franklin en el descobriment de l'estructura de l'ADN i el connecto amb el debat d'avui: qui investiga, qui decideix i qui en treu profit." }
  ],
  test: {
    context:
      "A totes les maternitats de Catalunya es fa la «prova del taló»: unes gotes de sang d'un nadó de pocs dies serveixen per detectar diverses malalties genètiques abans que donin cap símptoma. Un dels resultats possibles és la fenilcetonúria (PKU). Els nadons amb PKU tenen mutades les DUES còpies del gen PAH —la del pare i la de la mare—, el gen que conté les instruccions per fabricar l'enzim PAH, encarregat de transformar l'aminoàcid fenilalanina en un altre aminoàcid. Qui només en té una de mutada està sa. Sense enzim funcional, la fenilalanina s'acumula i pot fer molt de mal al cervell en desenvolupament. Si es detecta a temps, el tractament és senzill: una dieta molt baixa en fenilalanina durant els primers anys de vida. Els investigadors també estudien si, en el futur, una teràpia gènica (afegir una còpia correcta del gen PAH a les cèl·lules del fetge del pacient, no als seus òvuls o espermatozoides) podria evitar la dieta de per vida.",
    questions: [
      {
        id: 't1',
        oa: 'OA2',
        text: "L'enzim PAH és una proteïna. Quin és el camí complet, des del gen fins al símptoma, que fa que una mutació al gen PAH acabi provocant l'acumulació de fenilalanina?",
        options: [
          "El gen PAH fabrica directament fenilalanina, i el gen mutat en fabrica molta més del compte.",
          "El gen mutat es transcriu a ARNm i es tradueix en un enzim PAH alterat, que ja no transforma la fenilalanina i la deixa acumular.",
          "La mutació altera directament la molècula de fenilalanina de la sang, que és el que està espatllat en aquests nadons i el que detecta la prova del taló.",
          "L'ARNm del gen PAH es queda retingut al nucli i és ell qui va acumulant la fenilalanina de la sang."
        ],
        correct: 1,
        feedback: {
          correct: "Exacte. És el mateix camí que vas treballar amb la mutació falciforme a S3: gen → ARNm (transcripció) → proteïna (traducció) → caràcter observable. Si el gen PAH surt alterat, l'enzim que fabrica no fa la seva feina.",
          wrong: "Recorda el camí de S3 (dogma central): gen → ARNm → proteïna → caràcter. La mutació és al gen (ADN); el símptoma apareix perquè la PROTEÏNA que hauria de processar la fenilalanina surt alterada, no perquè la fenilalanina mateixa estigui «mutada»."
        }
      },
      {
        id: 't2',
        oa: 'OA3',
        text: "Dos nadons tenen mutacions diferents al gen PAH. El primer té un canvi que impedeix fabricar l'enzim i emmalalteix. El segon té un canvi d'una sola lletra que converteix el codó GAA en GAG: consultant la taula de codons, tots dos codons codifiquen el mateix aminoàcid. Per què el segon nadó pot no tenir cap símptoma?",
        options: [
          "Perquè les mutacions no comencen a tenir efecte fins als primers anys de vida del nadó.",
          "Perquè el seu enzim PAH surt una mica alterat, però el cos en fabrica molta més quantitat per compensar-ho i la fenilalanina no s'arriba a acumular.",
          "Perquè l'enzim li surt exactament igual: si l'aminoàcid no canvia, la proteïna funciona (mutació silenciosa).",
          "Perquè el seu canvi és a l'ARNm i no a l'ADN, i l'ARNm es destrueix al cap de poca estona."
        ],
        correct: 2,
        feedback: {
          correct: "Correcte. Si el codó canviat encara codifica el mateix aminoàcid, la cadena d'aminoàcids surt idèntica i l'enzim funciona igual: és una mutació silenciosa. No tot canvi al gen es nota al fenotip.",
          wrong: "Torna a la taula de codons: hi ha codons diferents que codifiquen el mateix aminoàcid. Si després del canvi de lletra el codó encara dona el mateix aminoàcid, la proteïna final és exactament la mateixa — i una proteïna igual funciona igual."
        }
      },
      {
        id: 't3',
        oa: 'OA4',
        text: "Els investigadors estudien afegir una còpia correcta del gen PAH a les cèl·lules del FETGE del pacient (no als seus òvuls ni espermatozoides). Si aquesta teràpia funcionés, el fill d'aquest pacient també naixeria amb el gen corregit?",
        options: [
          "Sí: qualsevol canvi genètic fet a un pacient acaba passant als seus fills.",
          "Depèn de l'edat: si es fa abans de tenir fills, el canvi ja hi és als gàmetes.",
          "Sí, perquè les cèl·lules del fetge del pacient són també les encarregades de fabricar els seus gàmetes.",
          "No: és una edició somàtica, no arriba als gàmetes, i el fill pot heretar igualment la mutació."
        ],
        correct: 3,
        feedback: {
          correct: "Així és. Igual que al debat CRISPR de S4: editar cèl·lules somàtiques (aquí, del fetge) no toca els gàmetes, així que el canvi mor amb el pacient. Només l'edició germinal (òvuls, espermatozoides, embrions) es transmetria a la descendència — i per això el debat ètic hi és molt més fort.",
          wrong: "Repassa S4: somàtica (cèl·lules del cos, NO s'hereta) vs. germinal (òvuls/espermatozoides/embrions, SÍ s'hereta). Els gàmetes no es fabriquen al fetge, i el moment de la vida en què es faci el tractament no hi canvia res."
        }
      },
      {
        id: 't4',
        oa: 'OA1',
        text: "Abans que una cèl·lula del nadó es divideixi, ha de copiar tot el seu ADN, també el gen PAH. Quin paper hi fa la complementarietat A-T i G-C?",
        options: [
          "Cada cadena fa de motlle: davant d'una A només hi encaixa una T, i això fixa la seqüència de la còpia.",
          "Serveix per mantenir l'ADN ben plegat dins del nucli, però no intervé en la còpia.",
          "Fa que les dues cadenes acabin tenint exactament la mateixa seqüència, i per això n'hi ha prou de copiar-ne una de les dues.",
          "Permet que l'ARN substitueixi l'ADN mentre dura la còpia, perquè és de cadena simple."
        ],
        correct: 0,
        feedback: {
          correct: "Exacte. Com que davant de cada base només n'hi encaixa una de concreta (A-T, G-C), una cadena determina completament l'altra: per això l'ADN es pot copiar amb tanta fidelitat abans de cada divisió.",
          wrong: "Compte amb una confusió freqüent: les dues cadenes no són iguals, són COMPLEMENTÀRIES (A davant de T, G davant de C). Justament per això cada cadena serveix de motlle i la còpia surt sense errors."
        }
      }
    ]
  },

  // Blocs extres, després del test (SAAvaluacioPage els numera i els posa al PDF).
  extres: [
    {
      id: 'fonts',
      tipus: 'test',
      titol: 'Fonts fiables: entrena la graella de la SA1',
      intro:
        "Al debat i a l'assaig cada dada ha de dir d'on surt, i a la sessió 4 analitzareu fonts en equip. Les quatre fonts d'aquí són inventades, però són del tipus que trobaràs quan busquis arguments.",
      test: {
        context:
          "Prepares el debat «Hem d'editar els gens dels embrions humans?» i trobes aquestes quatre fonts: (1) Font 1 · Article en una revista científica: un equip de dues universitats explica un assaig amb 45 adults tractats amb edició somàtica. Altres experts l'han revisat abans de publicar-lo. Detalla els efectes secundaris i diu que caldrà seguir els pacients durant 15 anys. (2) Font 2 · Web d'una clínica privada: «Teràpia gènica a mida per al teu futur fill. Resultats garantits». Testimonis de famílies contentes, cap dada, cap estudi enllaçat i un botó per demanar cita amb el preu. (3) Font 3 · Vídeo viral de 2 milions de visualitzacions: un creador de contingut assegura que «d'aquí a dos anys podràs triar un fill més alt i més intel·ligent». No diu d'on ho treu. (4) Font 4 · Notícia d'un diari: titular «Nadons a la carta, a tocar». Al text, una investigadora d'un centre públic diu que editar embrions «avui no és segur», i la notícia enllaça l'estudi original.",
        questions: [
          {
            id: 'f1',
            oa: 'OA4',
            text: "Vols una dada sobre la seguretat de l'edició genètica. De quina font te'n fies més?",
            options: [
              "De la 3: l'han vista milions de persones i els comentaris hi estan d'acord.",
              "De la 2: una clínica que ho fa cada dia és qui sap millor si funciona.",
              "De la 1: té autors i institució, vol informar i està revisada.",
              "De la 4: el titular és el més clar i és el primer que surt al cercador."
            ],
            correct: 2,
            feedback: {
              correct: "Exacte. La Font 1 passa les quatre preguntes de la graella: se sap qui ho diu, hi ha universitats al darrere, la intenció és informar (fins i tot dels efectes secundaris) i es pot verificar perquè altres experts l'han revisada.",
              wrong: "Passa cada font per la graella de la SA1: qui ho diu, quina institució hi ha al darrere, quina intenció té i si es pot verificar. Les visualitzacions, la posició al cercador o fer-ho cada dia no diuen res de la fiabilitat."
            }
          },
          {
            id: 'f2',
            oa: 'OA4',
            text: 'Quina és la intenció principal de la Font 2, i per què és important saber-ho?',
            options: [
              "Informar: explica com funciona la teràpia perquè les famílies l'entenguin.",
              "Espantar: vol que les famílies tinguin por de les malalties genètiques.",
              "Investigar: recull testimonis de famílies per fer-ne un estudi científic.",
              "Vendre: guanya diners si t'ho creus i només mostra el que li convé."
            ],
            correct: 3,
            feedback: {
              correct: "Correcte. Hi ha un preu i un botó per demanar cita: la clínica té interès a convèncer-te. «Resultats garantits» i els testimonis en lloc de dades són senyals d'alerta. En medicina, cap tractament nou té resultats garantits.",
              wrong: "Fixa't en el botó amb el preu i en el «resultats garantits». Quan qui t'informa guanya diners si te'l creus, la intenció és vendre, i això fa que no et pugui donar una visió completa. Uns testimonis no són un estudi."
            }
          },
          {
            id: 'f3',
            oa: 'OA4',
            text: "A la Font 4, el titular diu «Nadons a la carta, a tocar», però la investigadora diu que avui no és segur. Què fas?",
            options: [
              "Em quedo amb el titular, que és la idea que el diari ha volgut destacar.",
              "Faig cas a l'experta i miro l'estudi enllaçat: el titular exagera.",
              "Descarto la notícia sencera: si el titular exagera, tota la resta és falsa.",
              "Ho comprovo amb la Font 3, que parla del mateix tema i ho confirma."
            ],
            correct: 1,
            feedback: {
              correct: "Així és. Els titulars sovint exageren per atreure clics. La notícia té coses bones (una experta d'un centre públic i l'estudi original enllaçat): ves a la font original i compara-la amb el titular. Al debat, això et serveix per detectar informació dubtosa.",
              wrong: "Un titular exagerat no vol dir que tota la notícia sigui falsa, ni que l'hagis de creure. El camí és anar a la font original (l'estudi enllaçat) i veure què diu de veritat. Comprovar-ho amb una font pitjor, com un vídeo sense fonts, no és verificar."
            }
          },
          {
            id: 'f4',
            oa: 'OA4',
            text: "Quina d'aquestes frases és una pregunta d'ÈTICA (què HAURÍEM de fer) i no de ciència (què PODEM fer)?",
            options: [
              "Seria injust que només les famílies riques poguessin editar els fills.",
              "CRISPR a vegades talla l'ADN en un lloc que no era el que es buscava.",
              "Un embrió editat pot tenir unes cèl·lules editades i unes altres que no.",
              "L'edició de cèl·lules de la sang d'una persona no arriba als seus òvuls."
            ],
            correct: 0,
            feedback: {
              correct: "Molt bé. «Seria injust» és un judici de valor (igualtat): no es resol amb un experiment, es defensa amb arguments. Les altres tres són afirmacions de ciència que es poden comprovar amb dades. Al debat, separar les dues coses fa els arguments molt més clars.",
              wrong: "Pregunta't: això es pot comprovar amb un experiment o amb dades? Si sí, és ciència (què podem fer). Si depèn de què considerem just, bo o acceptable, és ètica (què hauríem de fer)."
            }
          },
          {
            id: 'f5',
            oa: 'OA4',
            text: "La Font 3 diu que podràs triar un fill «més alt i més intel·ligent». Per què aquesta afirmació no té base científica?",
            options: [
              "Perquè l'alçada i la intel·ligència no depenen de cap gen, només de l'ambient.",
              "Perquè depenen de molts gens alhora i de l'ambient, no d'una sola lletra.",
              "Perquè CRISPR només s'ha fet servir en plantes i mai no s'ha provat en persones.",
              "Perquè els vídeos mai no poden explicar ciència i cap vídeo no és fiable."
            ],
            correct: 1,
            feedback: {
              correct: "Correcte. Caràcters com l'alçada depenen de centenars de gens i també de l'alimentació, la salut o l'entorn. No hi ha una lletra per canviar. A més, la font no diu d'on ho treu: dues raons per no fer-ne cas.",
              wrong: "Compte amb els extrems: aquests caràcters sí que depenen dels gens, però de molts alhora, i també de l'ambient. I la desconfiança ha de ser per la font concreta (sense autor ni proves), no perquè sigui un vídeo."
            }
          }
        ]
      }
    },
    {
      id: 'debat',
      tipus: 'escrita',
      // Prepara el producte final: pot parlar de CRISPR (l'auditoria no l'hi prohibeix).
      preparaProducte: true,
      titol: "Prepara el debat i l'assaig",
      intro:
        "El debat i l'assaig no tenen una resposta correcta: s'hi valora COM raones. Aquí entrenes les peces que demanen la pauta del debat i la rúbrica de l'assaig, amb exemples que no han de ser la teva postura.",
      escrita: {
        minutes: 25,
        intro:
          "Escriu cada resposta a mà, en un full. Quan l'hagis acabada, obre els models: no són «la resposta bona», sinó exemples de com es veu un nivell satisfactori i un d'excel·lent. Després, aplica el mateix al teu full de preparació del debat.",
        questions: [
          {
            id: 'd1',
            oa: 'OA4',
            source: "Entrena el bloc del debat i l'assaig · postura, raó i prova",
            minutes: 6,
            text: "Digues què li falta a cada frase (postura, raó, prova o valor, o una font fiable) i després reescriu-ne UNA com un argument complet: «Crec que… perquè… com mostra…». Són frases sentides en debats de classe: (1) «Editar embrions fa por i ja està.» (2) «S'ha de permetre, perquè la ciència sempre avança.» (3) «És perillós: ho diu un vídeo amb un milió de visites.»",
            model: {
              as: "(1) Té postura, però cap raó. (2) Té una raó, però és massa general i no té prova. (3) La prova surt d'una font que no és fiable. Reescrita: «Crec que avui no s'haurien d'editar embrions perquè la tècnica encara no és segura, com mostra que CRISPR a vegades talla on no toca.»",
              ae: "(1) És una emoció, no una raó: no explica per què fa por ni a qui afecta. (2) Que la ciència avanci diu el que PODEM fer, no el que HAURÍEM de fer: la raó no demostra que sigui segur ni just. (3) Les visites no fan fiable una font: un vídeo sense autor ni estudi no passa la graella. Reescrita: «Crec que no s'haurien d'editar embrions mentre no se'n coneguin bé els riscos, perquè un error arribaria a totes les cèl·lules de la persona i també als seus fills, com mostren els estudis revisats sobre talls fora del lloc buscat. Diria que sí només si es demostrés que és segur i fos per evitar una malaltia greu sense cap altra alternativa.» La postura té condicions (quan sí i quan no) i la prova té una font que es pot verificar."
            },
            aeWhy: "L'AE diagnostica què falla a cada frase, separa podem i hauríem, i escriu un argument amb les tres peces, una font verificable i condicions. És el que la pauta del debat demana per arribar a AE a la fila 2.",
            must: [
              "Has dit què li falta a cada una de les tres frases.",
              "El teu argument té postura, raó i prova o valor.",
              "La prova surt d'una font que es pot verificar.",
              "Per a l'AE: hi has posat condicions (quan sí i quan no)."
            ]
          },
          {
            id: 'd2',
            oa: 'OA4',
            source: "Entrena el bloc del debat i l'assaig · separar ciència i ètica",
            minutes: 5,
            text: "Classifica cada frase com a CIÈNCIA (què podem fer, es comprova amb dades) o ÈTICA (què hauríem de fer, es defensa amb valors): (1) CRISPR pot tallar l'ADN en un punt concret. (2) No s'hauria d'editar un embrió per triar el color dels ulls. (3) Un embrió no pot donar el seu consentiment. (4) Les persones nascudes d'un embrió editat tenen dret a saber-ho. Després explica per què la frase (3) és útil per construir un argument ètic.",
            model: {
              as: "(1) Ciència. (2) Ètica. (3) Ciència: és un fet. (4) Ètica. La (3) serveix perquè, si l'embrió no pot dir que sí, algú altre pren el risc per ell.",
              ae: "(1) Ciència: es pot comprovar al laboratori. (2) Ètica: «no s'hauria de» és un judici de valor; cap experiment no ho resol. (3) Ciència: és un fet que ningú discuteix (un embrió no pot entendre ni decidir res). (4) Ètica: parla d'un dret. La (3) és un fet, però és la base d'un argument ètic: el fet (no pot consentir) + un valor (ningú no hauria d'assumir un risc greu sense haver-hi dit que sí) porten a una postura (cal molta més precaució amb l'edició germinal que amb la somàtica, on el pacient sí que pot dir que sí). Els bons arguments ètics es recolzen en fets ben comprovats. L'error típic és pensar que una pregunta d'ètica es resol amb més dades, o que qualsevol frase amb un «no» és d'ètica."
            },
            aeWhy: "L'AE classifica i justifica cada frase, i mostra com un fet i un valor es combinen per fer un argument: és la diferència entre PODEM i HAURÍEM que demana la rúbrica de l'assaig per a l'AE de la fila 1.",
            must: [
              "Has classificat bé les quatre frases.",
              "Has justificat per què la (3) és ciència tot i parlar d'un embrió.",
              "Has lligat la (3) amb un valor (el consentiment o qui assumeix el risc).",
              "Has comparat, encara que sigui breument, l'edició germinal amb la somàtica."
            ]
          },
          {
            id: 'd3',
            oa: 'OA4',
            source: "Entrena el bloc del debat i l'assaig · respondre a l'altra banda",
            minutes: 7,
            text: "Al debat, algú et diu: «Si podem evitar que un nen neixi amb una malaltia greu, tenim el deure de fer-ho, encara que calgui editar l'embrió.» Respon-li amb els tres moviments: (1) resumeix el que ha dit; (2) respon a la seva raó o a la seva prova, mai a la persona; (3) matisa o mantén la teva postura. Fes-ho tant si hi estàs d'acord com si no.",
            model: {
              as: "«Si t'he entès bé, dius que evitar una malaltia greu justifica editar un embrió. Hi estic d'acord que la salut és molt important, però la teva raó falla quan el risc el pren algú que no pot dir que sí. Per això mantinc que, avui, no ho faria.»",
              ae: "«Si t'he entès bé, dius que, si podem evitar una malaltia greu, tenim el deure d'evitar-la, encara que sigui editant l'embrió. És l'argument més fort a favor, i hi estic d'acord en una cosa: la salut dels fills és un valor molt important. Però la teva raó té dos punts febles: avui CRISPR encara pot tallar on no toca, i un error passaria a totes les cèl·lules i a les generacions següents; i sovint hi ha altres camins, com les teràpies somàtiques que tracten la persona sense tocar els seus fills. M'has convençut que no és un no per sempre: diria que sí si la tècnica fos segura i no hi hagués cap altra alternativa. Fins llavors, mantinc la meva postura.» L'error típic és respondre a una cosa que l'altre no ha dit o criticar la persona en lloc de la raó."
            },
            aeWhy: "L'AE reconeix l'argument contrari més fort, el rebat amb raons científiques concretes, diu què el fa fort i què el fa feble, i matisa la postura amb condicions. Correspon a l'AE de la fila 3 de la pauta i de la fila 4 de la rúbrica.",
            must: [
              "Has resumit bé el que deia l'altra persona.",
              "Has respost a la raó, no a la persona.",
              "Has fet servir una raó científica (risc, gàmetes, alternatives).",
              "Has matisat o mantingut la postura i has dit per què."
            ]
          },
          {
            id: 'd4',
            oa: 'OA1',
            source: "Entrena el bloc del debat i l'assaig · conclusió i la ciència com a tasca col·lectiva",
            minutes: 7,
            text: "Escriu el paràgraf final d'un assaig (5 o 6 línies) que: (1) respongui la pregunta amb una postura i les seves condicions; (2) digui una cosa que la ciència encara no sap; (3) connecti el cas de Rosalind Franklin amb una pregunta d'avui: qui investiga, qui decideix o qui en treu profit.",
            model: {
              as: "«En conclusió, crec que editar cèl·lules del cos per curar malalties greus és acceptable, però editar embrions no, perquè els canvis passarien als fills i encara no sabem segur si CRISPR talla on no toca. Rosalind Franklin va fer la imatge de raigs X que va ajudar a descobrir l'estructura de l'ADN, i no se li va reconèixer prou.»",
              ae: "«En conclusió, accepto l'edició somàtica per tractar malalties greus, perquè el pacient pot decidir i el canvi no passa als fills; l'edició d'embrions, avui, no. Canviaria d'opinió si es demostrés que no hi ha talls fora del lloc buscat ni embrions «mosaic» (amb part de les cèl·lules sense corregir), dues coses que encara no estan resoltes. La història de l'ADN ens recorda que la ciència és col·lectiva: la imatge de raigs X de Rosalind Franklin va ser clau per descobrir la doble hèlix, però el Nobel del 1962 se'l van endur tres homes, i ella, que havia mort el 1958, no va tenir el reconeixement que es mereixia. Amb CRISPR ens hem de fer la mateixa pregunta: qui decideix les normes, qui podrà pagar aquests tractaments i qui en cobrarà les patents.»"
            },
            aeWhy: "L'AE respon la pregunta amb condicions (quan canviaria d'opinió), no fa dir a la ciència més del que sap, i connecta Franklin amb el debat actual sobre CRISPR (qui decideix i qui en treu profit). Correspon a l'AE de les files 2, 4 i 5 de la rúbrica de l'assaig.",
            must: [
              "La conclusió respon la pregunta amb una postura clara.",
              "Hi ha almenys una condició: quan canviaries d'opinió.",
              "Hi ha una cosa que la ciència encara no sap.",
              "Has explicat què va aportar Franklin i ho has connectat amb una pregunta d'avui."
            ]
          }
        ]
      }
    }
  ],

  c: {
    checklist: [
      { id: 'c1', oa: 'OA2', icon: '🧬', text: "Sé passar l'ADN a ARN (la A es torna U) i fer servir la taula del codi genètic." },
      { id: 'c2', oa: 'OA3', icon: '✏️', text: "Sé que si canvia una lletra de l'ADN, la proteïna pot canviar o quedar curta." },
      { id: 'c3', oa: 'OA3', icon: '👶', text: "Sé que un canvi a la pell no passa als fills, i un canvi a un òvul, sí." },
      { id: 'c4', oa: 'OA4', icon: '🔍', text: "Sé mirar qui diu una notícia i per què ho diu, abans de creure-me-la." },
      { id: 'c5', oa: 'OA4', icon: '💬', text: "Sé dir la meva opinió amb una raó: «Crec que… perquè…»." }
    ],
    preguntes: [
      {
        id: 'p1', oa: 'OA2',
        img: '/images/sa3-s1-dogma.svg',
        alt: "El camí de l'ADN a la característica: ADN, ARN, proteïna i caràcter.",
        llegir: [
          "A l'ADN, davant de la A, l'ARN hi posa una U.",
          "Davant de la T hi posa una A.",
          "Davant de la G, una C. Davant de la C, una G."
        ],
        text: "Un tros d'ADN diu T-A-C. Quin ARN se'n fa?",
        options: ['A-U-G', 'T-A-C, igual que l\'ADN'],
        correct: 0
      },
      {
        id: 'p2', oa: 'OA3',
        llegir: "STOP vol dir «s'ha acabat». Si apareix un STOP massa aviat, la proteïna queda curta i no funciona.",
        text: "En un gen, una lletra canviada fa sortir un STOP al començament. Com és la proteïna?",
        options: ['Igual que sempre, i funciona bé', 'Molt curta, i no funciona'],
        correct: 1
      },
      {
        id: 'p3', oa: 'OA3',
        img: '/images/sa3-s4-somatica-germinal.svg',
        alt: "Edició somàtica (cèl·lules del cos, no passa als fills) i edició germinal (embrió, passa als fills).",
        llegir: [
          "Una mutació que només és en un tumor ha aparegut en una cèl·lula del cos.",
          "Les cèl·lules del cos no passen als fills."
        ],
        text: "Un home té una mutació només al tumor de la pell. La passarà als fills?",
        options: ['No, perquè no és als seus espermatozoides', 'Sí, totes les mutacions passen als fills'],
        correct: 0
      },
      {
        id: 'p4', oa: 'OA4',
        llegir: [
          "Una font fiable diu qui ho escriu i d'on surten les dades.",
          "Si una web et vol vendre alguna cosa, només t'explica el que li convé."
        ],
        text: "Una web diu «Resultats garantits!» i té un botó per pagar. Te'n fies?",
        options: ["Sí, perquè ho diu molt segur", 'No gaire, perquè vol vendre'],
        correct: 1
      }
    ],
    completar: {
      id: 'k1', oa: 'OA4',
      llegir: "Una pregunta de ciència es respon amb dades. Una pregunta d'ètica es respon amb valors: què és just o què és bo.",
      frase: "«CRISPR pot tallar l'ADN» és una frase de {0}. «No s'hauria d'editar per triar els ulls» és una frase d'{1}.",
      respostes: ['ciència', 'ètica'],
      banc: ['ciència', 'ètica', 'música', 'esport']
    }
  }
}
