export const sa3s4 = {
  id: "s4",
  saId: "sa3",
  title: "Podem o hauríem? El debat CRISPR",
  sessionNumber: 4,
  biome: "sa3",
  duration: "2h",
  guiaPerApartats: true,
  engageImage: "/images/sa3-s4-portada.jpg",

  // ── ENGANXA (hook) ───────────────────────────────────────
  engageChallenge: "El 2023, el Regne Unit i els EUA van aprovar Casgevy, el primer tractament fet amb CRISPR: a persones amb anèmia falciforme se'ls treuen cèl·lules mare de la medul·la, s'editen al laboratori i se'ls tornen a posar. Molts pacients han deixat de tenir crisis de dolor. Cinc anys abans, el 2018, un científic xinès havia fet servir la mateixa eina per editar dos embrions humans, i va acabar a la presó. Mateixa tecnologia, dues reaccions oposades. Per què una s'aplaudeix i l'altra es condemna? Qui decideix fins on podem arribar, i amb quins arguments?",
  engageQuestion: "Una cosa és preguntar-se QUÈ ES POT fer amb el codi de la vida (una pregunta de ciència) i una altra de ben diferent QUÈ S'HAURIA de fer (una pregunta de valors). On és la frontera entre curar una malaltia i «dissenyar» una persona? I com decidim, entre tots, on posar-la?",
  engageContext: "Ja saps com és l'ADN per dins, com es tradueix en proteïnes i com una sola lletra canviada pot curar o causar una malaltia. Avui tornes a la pregunta que ho va obrir tot: fins on hauríem de poder reescriure nosaltres el codi? Faràs servir la graella de fonts fiables per destriar la informació sòlida del soroll, coneixeràs qui va descobrir l'estructura de l'ADN (i qui va quedar oblidada) i prepararàs el teu assaig argumentatiu.",

  // ── OBJECTIUS D'APRENENTATGE PER NIVELL (només A i B) ────
  levelObjectives: {
    A: [
      "Distingeixo la pregunta científica («què es pot fer amb CRISPR») de la pregunta ètica («què s'hauria de fer»), i explico per què la ciència pot dir què és possible però no decideix tota sola què és desitjable.",
      "Diferencio l'edició de cèl·lules del cos (somàtica, no s'hereta) de l'edició d'embrions o gàmetes (germinal, s'hereta) i argumento per què aquesta diferència és clau en el debat ètic.",
      "Avaluo la fiabilitat de fonts d'informació sobre CRISPR aplicant la graella de SA1 (autor, institució, intenció, verificació) i separo els fets contrastats de l'opinió i l'exageració.",
      "Construeixo un assaig argumentatiu amb postura pròpia, arguments a favor i en contra fonamentats i una conclusió raonada, valorant la contribució de la ciència i el paper (sovint invisibilitzat) de persones com Rosalind Franklin."
    ],
    B: [
      "Explico la diferència entre el que la ciència POT fer (CRISPR permet canviar lletres de l'ADN) i el que la societat decideix que S'HAURIA de fer.",
      "Dic la diferència entre editar cèl·lules del cos (no passa als fills) i editar embrions (passa als fills) i per què això preocupa.",
      "Faig servir la graella de fonts fiables de SA1 per decidir si una informació sobre CRISPR és de fiar o no.",
      "Escric un text argumentatiu curt amb la meva postura, un argument a favor i un en contra, i recordo, de la sessió 2, qui era Rosalind Franklin."
    ],
    C: [
      "Explico amb paraules meves què fan les tisores CRISPR.",
      "Distingeixo un canvi somàtic d'un canvi germinal.",
      "Dic si una font és fiable i escric la meva postura amb un «perquè»."
    ]
  },

  // ── BASTIMENT/REPTE PER APARTAT segons el nivell ────────
  // scaffoldFade: "mitjana" — coherent amb SA3·S1-S3; els arguments els construeix l'alumnat, però es dona la graella de destriar PODEM/HAURIEM i la de fonts.
  scaffoldFade: "mitjana",
  apartatExtras: {
    "1": {
      scaffold:
        "CRISPR és, en essència, unes tisores molt precises. Imagina que l'ADN és un text molt llarg i que en una paraula hi ha una falta d'ortografia que causa una malaltia (com la lletra canviada de l'anèmia falciforme, S3). CRISPR és com una eina de «cerca i reemplaça»: localitza el tros exacte de text i hi fa un tall; en reparar-lo, la cèl·lula hi pot canviar una lletra o deixar aquell tros desactivat. No inventa res de nou: fa el mateix tipus de canvi que estudiaves a S3, però ara dirigit i a voluntat. Aquesta imatge et dona el QUÈ FA; el debat és sobre el FINS ON.",
      challenge:
        "Explica amb el vocabulari de la SA què fa exactament CRISPR sobre la molècula d'ADN (localitzar seqüència, tallar, editar) i connecta-ho amb S3: si una mutació és un canvi accidental d'una lletra, què és editar amb CRISPR? Després planteja: quina diferència hi ha, en el fons, entre una mutació natural que cura (algunes persones tenen mutacions que les protegeixen de malalties) i una edició feta al laboratori? És només una qüestió de qui la fa?"
    },
    "2": {
      scaffold:
        "Dos escenaris. (1) Un adult amb una malaltia de la sang: se li editen les cèl·lules de la seva medul·la per curar-lo. Aquest canvi es queda EN ELL: quan tingui fills, els fills NO l'heretaran. Això és edició SOMÀTICA (soma = cos). (2) S'edita un embrió: el canvi entra en TOTES les seves cèl·lules, incloses les que faran òvuls o espermatozoides, així que passarà als seus fills, néts... per sempre. Això és edició GERMINAL (de la línia germinal, la que forma els gàmetes). La imatge et mostra els dos camins: fixa't en la fletxa que continua cap als descendents només en un dels dos.",
      challenge:
        "Argumenta per què molts països permeten la investigació en edició somàtica però prohibeixen l'edició germinal en humans. Fes servir aquests dos criteris: (a) qui assumeix el risc i si ha pogut consentir-hi, i (b) el fet que un error germinal no afecta una persona sinó tota una descendència. Relaciona-ho amb el cas de les bessones editades del 2018: per què va ser tan polèmic que fos en embrions?"
    },
    "3": {
      scaffold:
        "Torna a la graella de SA1. Davant d'una informació sobre CRISPR (un titular, un vídeo, una web), pregunta't: Qui ho diu? (un científic, una empresa que ven el tractament, un influencer?) · Hi ha una institució darrere? · Quina intenció té (informar, vendre, espantar, generar clics)? · Es pot verificar amb altres fonts serioses? Un mateix fet —«s'han editat uns embrions»— es pot explicar com a notícia rigorosa o com a titular sensacionalista («científics creen nadons de disseny»). El teu paper és destriar el fet contrastat de l'exageració.",
      challenge:
        "Agafa una afirmació típica de titular («CRISPR permetrà triar el color d'ulls i la intel·ligència dels fills») i separa-la en dues parts: què hi ha de cert avui (fet contrastat) i què és especulació o exageració. Explica com ho has decidit i quines fonts creuries per confirmar-ho. Connecta-ho amb SA1: per què les afirmacions que no es poden verificar ni contrastar no són ciència, encara que sonin científiques?"
    },
    "4": {
      scaffold:
        "Un bon argument no és una opinió: és una postura + una raó + una prova o un valor que la sosté. Estructura senzilla per al debat: «Crec que [postura] perquè [raó científica o ètica], com mostra [exemple, dada o principi].» Fes servir el que has treballat: la distinció somàtica/germinal, qui assumeix el risc, el consentiment, els beneficis (curar malalties greus) i els perills (desigualtat, errors irreversibles, «millorar» en lloc de curar). Un argument a favor i un en contra, cadascun ben sostingut, valen més que deu opinions soltes.",
      challenge:
        "Prepara la teva postura per a l'assaig de manera ordenada (el marc PODEM/HAURÍEM): identifica els fets científics rellevants, els valors en joc (salut, llibertat, igualtat, precaució) i qui es veu afectat per la decisió. Construeix el teu argument més fort I el contraargument més fort de la posició contrària, i després respon-lo: un bon assaig no ignora l'altra banda, la rebat. Inclou una reflexió sobre com el cas de Rosalind Franklin (sessió 2) ens recorda que la ciència és una tasca col·lectiva on el reconeixement no sempre és just."
    }
  },

  // ── APARTAT 0 · IDEES PRÈVIES ─────────────────────────────
  ideesPrevies: {
    startPoint:
      "Abans de començar, recupera el que ja saps de tota la SA i la feina que vas preparar a casa. No es corregeix.",
    prompts: [
      {
        kind: "write",
        text: "Si canviar una lletra de l'ADN pot curar una malaltia (com vas veure amb l'anèmia falciforme), et sembla que hauríem de fer-ho sempre que puguem? Escriu la teva primera reacció, sense pensar-hi gaire.",
        starter: "La meva primera reacció és que…"
      },
      {
        kind: "write",
        text: "Quan una notícia diu «científics creen nadons de disseny», com decideixes si t'ho creus o no? En què et fixes?",
        starter: "Per decidir si m'ho crec, em fixo en…"
      }
    ]
  },

  // ── EXPLORA (ABP · debat i preparació de l'assaig) ───────
  exploreActivity: {
    what: "Debat argumentat en gran grup sobre l'edició genètica d'embrions humans, a partir del cas real de les bessones editades (2018). Primer, en equips, analitzeu un petit dossier de fonts diverses sobre CRISPR (una notícia rigorosa, un titular sensacionalista, la web d'una empresa, una font científica) i decidiu de quines us fieu i per què. Després us posicioneu i debateu, distingint sempre QUÈ ES POT fer (ciència) de QUÈ S'HAURIA de fer (ètica). El debat és la preparació de l'assaig argumentatiu individual, el producte que avalua la SA.",
    who: { mode: "grup", label: "Equips de 3-4 → debat en gran grup" },
    time: 16,
    apartats: "3",
    note: "No es tracta de «guanyar» el debat ni d'imposar una postura. Es tracta de construir arguments fonamentats, escoltar l'altra banda i decidir amb criteri propi. La qualitat d'un argument no depèn de si estàs a favor o en contra, sinó de com el sostens."
  },
  exploreInstructions: [
    "En equip, llegiu les 4 fonts del dossier i puntueu-ne la fiabilitat amb la graella de SA1 (autor, institució, intenció, verificació)",
    "Separeu, per a cada font, què és un fet contrastat i què és opinió o exageració",
    "Situeu el cas de les bessones editades: edició somàtica o germinal? per què va ser polèmic?",
    "Cada equip prepara UN argument a favor i UN en contra, ben sostinguts (postura + raó + prova/valor)",
    "Debat en gran grup: distingiu sempre «què es pot» de «què s'hauria de fer»; anoteu els millors arguments de les dues bandes per a l'assaig"
  ],
  exploreDuration: "16 min",
  appSrc: null,
  exploreNote: "Itinerari amb suport decreixent: es dona la graella de fonts i el marc PODEM/HAURIEM, però els arguments i la postura els construïu vosaltres. És una qüestió sociocientífica (SSI): ni la ciència sola ni l'opinió sola hi donen resposta.",

  // ── EXPLICA ───────────────────────────────────────────────
  theoryPoints: [
    {
      id: "t1",
      apartat: "1",
      heading: "CRISPR: unes ==tisores moleculars== per editar l'ADN",
      text: "==CRISPR== és una eina que permet ==editar l'ADN== amb precisió: localitza una ==seqüència== concreta, hi fa un ==tall== i permet ==canviar-hi lletres==. És com una funció de «cerca i reemplaça» aplicada al codi de la vida. No fa res que la natura no faci —recorda que una ==mutació|p== és un canvi de lletres (S3)—, però ho fa ==dirigit i a voluntat==. En principi podria ==corregir== la lletra que causa una malaltia, com la de l'==anèmia falciforme==; el primer tractament aprovat (Casgevy), però, no toca aquesta lletra (Fig.4).",
      images: [
        {
          "src": "/images/sa3-ubicacio-crispr.svg",
          "wide": true,
          "caption": "On talla CRISPR: l'ARN guia busca 20 lletres que encaixin, Cas9 reconeix el PAM (TGG) i talla les dues cadenes 3 lletres abans."
        },
        {
          "src": "/images/sa3-fotos/cas9-estructura-real.jpg",
          "caption": "Estructura real de Cas9 (proteïna) agafant l'ARN guia i l'ADN, obtinguda per cristal·lografia.",
          "credit": "Nishimasu et al. · CC BY-SA 3.0 · Wikimedia Commons"
        }
      ],
      type: "concept"
    },
    {
      id: "t2",
      apartat: "2",
      heading: "==Somàtica== o ==germinal==: la diferència que ho canvia tot",
      text: "Editar les cèl·lules del ==cos== d'una persona (per exemple, les cèl·lules mare de la medul·la, com fa ==Casgevy==, aprovat el 2023) és edició ==somàtica==: el canvi es queda ==en ella== i ==no s'hereta==. Editar un ==embrió|p== o els ==gàmetes|p== és edició ==germinal==: el canvi entra a ==totes les cèl·lules== i ==passa als descendents== per sempre. Per això molts països ==permeten== investigar l'edició somàtica però ==prohibeixen== l'edició germinal en humans: un error no afectaria una persona, sinó ==tota una descendència== que no ha pogut ==consentir-hi==.",
      images: [
        {
          "src": "/images/sa3-fotos/embrio-8-cel.jpg",
          "caption": "Embrió humà de 8 cèl·lules (dia 3). Editar-lo seria edició germinal: el canvi passaria als descendents.",
          "credit": "ekem / RWJMS IVF Program · domini públic · Wikimedia Commons"
        }
      ],
      type: "concept"
    },
    {
      id: "t3",
      apartat: "3",
      heading: "==Fets== o ==soroll==: destriar la informació (graella de SA1)",
      text: "Sobre CRISPR circula molta informació desigual. Per destriar-la, torna a la ==graella de fonts fiables== de SA1: ==qui== ho diu, si hi ha una ==institució== al darrere, quina ==intenció== té (informar, vendre, espantar) i si es pot ==verificar== amb altres fonts. Un mateix fet es pot explicar com a ==notícia rigorosa== o com a ==titular sensacionalista==. Cal separar el ==fet contrastat== de l'==opinió== i l'==exageració==: allò que no es pot verificar ni contrastar ==no és ciència==, encara que ho sembli.",
      images: [
        {
          "src": "/images/sa3-fotos/diaris.jpg",
          "caption": "Molta informació, desigual: qui ho diu, amb quina intenció i es pot verificar?",
          "credit": "Daniel R. Blume · CC BY-SA 2.0 · Wikimedia Commons"
        }
      ],
      type: "concept"
    },
    {
      id: "t4",
      apartat: "4",
      heading: "==Podem== vs ==hauríem==: decidir amb arguments",
      text: "La ciència pot dir què és ==possible==, però ==no decideix tota sola== què és ==desitjable==: això ho decidim ==entre tots==, amb ==arguments==. Un argument sòlid és una ==postura== + una ==raó== (científica o ètica) + una ==prova o un valor== que la sosté. En una ==qüestió sociocientífica== (SSI) com aquesta cal pesar ==beneficis== (curar malalties greus) i ==riscos== (desigualtat, errors irreversibles, «==millorar==» en lloc de curar). I convé recordar, amb el cas de ==Rosalind Franklin== que vas veure a la ==sessió 2==, que la ciència és una ==tasca col·lectiva== on el reconeixement no sempre ha estat ==just==.",
      images: [
        {
          "src": "/images/sa3-fotos/balanca.jpg",
          "caption": "Decidir és pesar: beneficis a un plat, riscos a l'altre, amb arguments.",
          "credit": "Nikodem Nijaki · CC BY-SA 3.0 · Wikimedia Commons"
        }
      ],
      type: "concept"
    }
  ],

  graphicResources: [
    { id: "Fig.1", apartat: "1", before: true, caption: "Segueix els tres passos d'esquerra a dreta: què fa l'eina a cada un?", title: "CRISPR: localitzar, tallar, reparar", src: "/images/sa3-s4-crispr.svg", note: "L'eina localitza una seqüència concreta de l'ADN, hi fa un tall dirigit i, quan la cèl·lula el repara, s'hi pot canviar una lletra o desactivar aquell tros (en principi, també la mutació de tipus falciforme de S3). No inventa un canvi nou: dirigeix el mateix tipus de canvi que fa una mutació." },
    { id: "Fig.2", apartat: "2", before: true, caption: "Fixa't en quin dels dos camins el canvi continua cap als descendents.", title: "Edició somàtica vs germinal", src: "/images/sa3-s4-somatica-germinal.svg", note: "A dalt, edició somàtica: es corregeixen cèl·lules del cos d'un adult; el canvi es queda en ell i no passa als fills. A baix, edició germinal: s'edita un embrió i el canvi entra a totes les cèl·lules, també les que formaran gàmetes, així que s'hereta generació rere generació." },
    { id: "Fig.3", apartat: "1", before: false, caption: "Segueix l'ARN guia fins a la seqüència i observa on talla la Cas9.", title: "CRISPR en acció (animació)", src: "/images/sa3-s4-crispr-anim.svg", note: "L'ARN guia busca la seqüència, la Cas9 talla les dues cadenes i, en reparar el tall, s'hi posa la lletra desitjada. Model simplificat." },
    { id: "Fig.4", apartat: "2", before: false, caption: "Observa què talla Casgevy i per què el canvi no passa als fills.", title: "Casgevy: un cas real d'edició somàtica", src: "/images/sa3-s4-casgevy.svg", note: "No corregeix la lletra de la falciforme: talla el «potenciador» que encén el gen «fre» BCL11A als glòbuls vermells; sense aquest fre, es torna a fabricar hemoglobina fetal. El canvi no passa als fills." }
  ],

  // ── ELABORA ──────────────────────────────────────────────
  fitxaUrl: { A: "/fitxes/sa3-s4-fitxa-A.html", B: "/fitxes/sa3-s4-fitxa-B.html", C: "/fitxes/sa3-s4-fitxa-C.html" },
  sessionMaterials: [
    { id: "preparacio-debat", title: "Prepara el debat CRISPR (passos 1 a 4 a casa; entrega'l en PDF després del debat)", url: "/fitxes/sa3-preparacio-debat-crispr.html", who: "alumnat" },
    { id: "rubrica-assaig", title: "Rúbrica de l'assaig argumentatiu sobre CRISPR", url: "/fitxes/sa3-rubrica-assaig-crispr.html", who: "alumnat" },
    { id: "pauta-debat", title: "Pauta d'observació del debat CRISPR", url: "/fitxes/sa3-pauta-debat-crispr.html", who: "alumnat" }
  ],
  teoriaPdfUrl: "/teoria/sa3-s4-teoria.pdf",
  elaborateNote: "Tancament de la fitxa i de la SA: amb el marc PODEM/HAURIEM, la distinció somàtica/germinal i la graella de fonts, planifica el teu assaig argumentatiu (postura, argument a favor, contraargument rebatut i conclusió). L'assaig és el producte que avalua tota la SA3.",

  // ── GUIA DE LA FITXA ─────────────────────────────────────
  fitxaGuide: {
    fitxaName: "Fitxa S4 — Podem o hauríem? El debat CRISPR",
    steps: [
      {
        apartat: "—",
        icon: "📌",
        title: "Punts pendents de les sessions anteriors",
        time: "7 min",
        phase: "engage",
        instruction: "Abans de començar la fitxa, obre el full «Prepara el debat sobre CRISPR» que has omplert a casa: el faràs servir als apartats de fonts fiables, al debat i a l'assaig. Comprova amb el company que no et falta res.",
        items: [
          "El full de preparació amb els passos 1 a 4 omplerts (deures de la S3): inclou els 2 arguments a favor i els 2 en contra d'editar el genoma d'un embrió humà, amb la font de cada informació.",
          "La notícia de genètica, ADN o CRISPR que vas portar a la S1 (paper o captura), amb qui la signa i la intenció que li veus: la podràs fer servir per practicar la fiabilitat de fonts.",
          "Si et falta algun argument, anota ara mateix el que recordis; els completaràs mentre treballes les fonts (apartat 3) i l'assaig (apartat 4)."
        ]
      },
      {
        apartat: "0",
        title: "Idees prèvies",
        time: "6 min",
        phase: "engage",
        instruction: "Omple l'apartat 0: la teva primera reacció davant la idea d'editar l'ADN per curar i en què et fixes per decidir si et creus una notícia. No es corregeix.",
        hints: []
      },
      {
        apartat: "1",
        title: "Què fa CRISPR",
        time: "16 min",
        phase: "explica",
        instruction: "Mira la figura i completa els tres passos de CRISPR; després explica amb paraules teves què és editar amb CRISPR si una mutació és un canvi accidental de lletres.",
        hints: [
          "Pensa en el «cerca i reemplaça» d'un processador de textos: què ha de fer primer, què després i què al final?",
          "Una mutació és un canvi de lletres accidental; editar és dirigir aquest mateix tipus de canvi a voluntat."
        ]
      },
      {
        apartat: "2",
        title: "Somàtica o germinal",
        time: "18 min",
        phase: "explica",
        instruction: "Llegeix els dos casos reals i omple la taula comparant l'edició somàtica i la germinal; després explica per què la germinal genera tant debat.",
        hints: [
          "Per a cada cas pregunta't: quines cèl·lules s'han editat? Aquest canvi el podran heretar els fills?",
          "Pensa qui assumeix el risc i si ha pogut consentir-hi."
        ]
      },
      {
        apartat: "3",
        title: "Fets o soroll: fonts fiables",
        time: "16 min",
        phase: "explore",
        explora: true,
        instruction: "En equip, valora la fiabilitat de les 4 fonts del dossier amb la graella de SA1 i anota de cada una un fet contrastat; després tria de quina et fiaries més i per què.",
        hints: [
          "Qui ho diu? Hi ha una institució? Quina intenció? Es pot verificar?",
          "El que no es pot verificar ni contrastar no és ciència, encara que ho sembli."
        ]
      },
      {
        apartat: "—",
        icon: "🗣️",
        title: "El debat: podem o hauríem?",
        time: "20 min",
        phase: "elabora",
        instruction: "Debat en gran grup sobre l'edició genètica d'embrions humans. Defensa la postura amb arguments (postura + raó + prova o valor), escolta l'altra banda i apunta el que et servirà per a l'assaig de l'apartat 4. No es tracta de guanyar.",
        items: [
          "Tingues obert el full de preparació (els teus arguments i com respondràs) i a mà les fonts de l'apartat 3.",
          "Quan parlis, digues si el teu argument és de «què es pot fer» (ciència) o de «què s'hauria de fer» (ètica).",
          "Abans de respondre, resumeix en una frase el que ha dit l'altra persona.",
          "Anota al full, a «Durant el debat», el millor argument de cada banda: els faràs servir a l'assaig."
        ],
        hints: [
          "Si no saps com començar: «Crec que… perquè…, com mostra…».",
          "Per rebatre, no neguis la persona: busca on falla la raó o la prova."
        ]
      },
      {
        apartat: "4",
        title: "Prepara el teu assaig",
        time: "24 min",
        phase: "elabora",
        instruction: "Llegeix el recordatori sobre Rosalind Franklin i escriu la teva postura, un argument a favor i un argument en contra ben sostinguts (postura + raó + prova o valor).",
        hints: [
          "Argument = postura + raó (científica o ètica) + prova o valor.",
          "Un bon assaig no ignora l'altra banda: la rebat."
        ]
      }
    ]
  },

  // ── EXIT TIQUET ──────────────────────────────────────────
  // Full imprimible del tiquet de sortida (mig A4 · dos tiquets per full).
  // Generat per scripts/_exit-tickets/build_tickets.py.
  exitTicketUrl: { A: "/fitxes/sa3-s4-exit-ticket.html", B: "/fitxes/sa3-s4-exit-ticket.html", C: "/fitxes/sa3-s4-exit-ticket-C.html" },
  // El tiquet es reparteix en un full a part: la fitxa no en porta l’apartat
  // (ni els seus minuts). Ho llegeix tools/comprova_temps.mjs.
  exitTicketDinsFitxa: false,
  exitTicketType: "paper",
  exitTicketCriteri: "3.6",  // criteri imprès al tiquet (build_tickets.py)
  exitTicketDuration: "8 min",
  exitTicketQuestions: [
    {
      id: "q1",
      type: "multiple",
      text: "Quina és la diferència entre l'edició somàtica i la germinal?",
      options: [
        "La somàtica edita cèl·lules del cos i no s'hereta; la germinal edita embrions o gàmetes i passa als descendents",
        "La somàtica edita embrions o gàmetes i passa als descendents; la germinal edita cèl·lules del cos i no s'hereta",
        "Totes dues s'hereten igual; l'única diferència és que la somàtica es fa de petit i la germinal, d'adult",
        "La somàtica edita un sol gen i la germinal edita el genoma sencer, però cap de les dues no s'hereta"
      ],
      correct: 0
    },
    {
      id: "q2",
      type: "open",
      text: "Explica amb les teves paraules la diferència entre la pregunta «QUÈ ES POT fer amb CRISPR» i la pregunta «QUÈ S'HAURIA de fer». Per què la ciència sola no respon la segona?",
      hint: "Una és una pregunta de possibilitat (ciència); l'altra, de valors (la decidim entre tots)."
    },
    {
      id: "q3",
      type: "open",
      text: "Escriu UN argument (a favor o en contra) d'editar el genoma d'un embrió humà, ben sostingut: postura + raó + prova o valor.",
      hint: "«Crec que… perquè… com mostra…». Fes servir la distinció somàtica/germinal o el consentiment."
    }
  ],

  // ── METACOGNICIÓ ─────────────────────────────────────────
  metacognition: {
    prompt: "Tanques la SA3 i el trimestre. Ara pots respondre la pregunta que la va obrir: fins on hauríem de poder reescriure el codi de la vida? Ha canviat la teva postura des de l'apartat 0? Què t'ha fet canviar (o mantenir) d'opinió: un fet científic, un argument dels companys, un valor? Què t'ha costat més: destriar les fonts o construir arguments fonamentats?",
    type: "reflection"
  },

  // ── FEINA A CASA ─────────────────────────────────────────
  homework: {
    description: "Escriu l'assaig argumentatiu individual sobre l'edició genètica d'embrions humans (producte avaluable de la SA3): una postura clara, com a mínim un argument a favor i un en contra fonamentats (postura + raó + prova/valor), l'altra banda rebatuda i una conclusió raonada. Cita les fonts que facis servir (graella de SA1). Inclou una menció a per què la ciència és una tasca col·lectiva, amb l'exemple de Rosalind Franklin.",
    note: "L'assaig es defensa a l'aula: has de poder explicar i sostenir els teus arguments en directe, no només lliurar-los (política d'ús de la IA d'Albert)."
  },

  // Plantilla d'assaig del nivell B: estructura + inici de frase per peça.
  // L'A no la porta (ha de construir l'estructura); la C la té a la fitxa.
  plantillaAssaig: {
    B: {
      titol: "Plantilla de l'assaig: postura → raó → prova",
      intro: "Cada argument de l'assaig es munta amb aquestes tres peces. Repeteix-les una vegada per a l'argument a favor i una altra per al contraargument.",
      passos: [
        { etiqueta: "POSTURA", que: "Què dius tu. Una sola frase, clara i sense «depèn».", inici: "Crec que editar l'ADN d'embrions humans s'hauria de" },
        { etiqueta: "RAÓ", que: "Per què ho dius. Digues si la raó és científica (seguretat, eficàcia) o ètica (qui decideix, qui en surt perjudicat).", inici: "Ho dic perquè" },
        { etiqueta: "PROVA O VALOR", que: "En què et bases: una dada, un cas vist a classe, o un valor que defenses (salut, llibertat, igualtat, precaució).", inici: "Em baso en" },
        { etiqueta: "L'ALTRA BANDA", que: "El millor argument de qui pensa el contrari, escrit de manera justa — i la teva resposta.", inici: "Qui pensa el contrari diria que… Hi responc que" },
        { etiqueta: "CONCLUSIÓ", que: "Torna a la postura i digues què hauria de passar perquè canviessis d'idea.", inici: "Per tant… Canviaria d'idea si" }
      ],
      avis: "No barregis PODEM amb HAURÍEM: la primera la respon un laboratori, la segona no."
    }
  },

  // ── HAS FALTAT? ──────────────────────────────────────────
  recoveryInstructions: [
    "Llegeix l'apartat EXPLICA: què fa CRISPR (localitzar, tallar, editar) i la diferència somàtica/germinal",
    "Mira la Fig.1 (CRISPR pas a pas) i la Fig.2 (somàtica vs germinal)",
    "Repassa la graella de fonts fiables de SA1: autor, institució, intenció, verificació",
    "Informa't sobre el cas de les bessones editades (2018) i per què va ser polèmic (edició germinal)",
    "Descarrega la fitxa S4 i prepara l'assaig: postura, un argument a favor i un en contra ben sostinguts, i qui era Rosalind Franklin",
    "Assegura't d'entendre la diferència entre «què es pot fer» (ciència) i «què s'hauria de fer» (decisió col·lectiva amb arguments)"
  ],

  // ── COMPETÈNCIES ─────────────────────────────────────────
  oaLinks: ["OA4"],
  competencies: ["CE1", "CE2", "CE3"],
  criterisAvaluacio: ["1.3", "2.2", "3.6"]
}
