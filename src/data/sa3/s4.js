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
  engageContext: "Ja saps com és l'ADN per dins, com es tradueix en proteïnes i com una sola lletra canviada pot causar una malaltia. Avui ho poses a prova amb un cas real: l'exercici avaluatiu (full a part, individual), on desxifraràs amb el codi genètic una mutació d'una família, explicaràs tot el problema i decidiràs com es podria solucionar. Després, el debat sobre fins on hauríem de poder reescriure el codi i la preparació del teu assaig argumentatiu. Avui no hi ha fitxa.",

  // ── OBJECTIUS D'APRENENTATGE PER NIVELL ──────────────────
  levelObjectives: {
    A: [
      "Aplico el dogma de la biologia a un cas real: transcric i tradueixo una seqüència amb el codi genètic, localitzo la mutació i explico el camí ADN → ARN → proteïna → símptoma.",
      "Diferencio una mutació somàtica (no s'hereta) d'una germinal (s'hereta) a partir de dades de teixits, i argumento per què aquesta diferència és clau per decidir com tractar una malaltia.",
      "Avaluo la fiabilitat de fonts sobre CRISPR amb la graella de SA1 i separo els fets contrastats de l'opinió i l'exageració.",
      "Distingeixo la pregunta científica («què es pot fer») de l'ètica («què s'hauria de fer») i construeixo arguments fonamentats per a l'assaig."
    ],
    B: [
      "Llegeixo una seqüència amb el codi genètic, trobo on és la mutació i explico què li passa a la proteïna i per què la persona emmalalteix.",
      "Dic si una mutació és somàtica o germinal mirant en quins teixits apareix, i si passarà als fills.",
      "Faig servir la graella de fonts fiables de SA1 per decidir si una informació sobre CRISPR és de fiar.",
      "Defenso una postura amb un argument a favor i un en contra, separant «què es pot» de «què s'hauria de fer»."
    ],
    C: [
      "Tradueixo uns quants codons amb la taula del codi genètic i trobo el que ha canviat.",
      "Distingeixo un canvi somàtic d'un canvi germinal.",
      "Dic si una font és fiable i escric la meva postura amb un «perquè»."
    ]
  },

  // ── EXPLORA (ABP · debat i preparació de l'assaig) ───────
  exploreActivity: {
    what: "Fonts fiables exprés (10 min): en equips, analitzeu un petit dossier de fonts sobre CRISPR (una notícia rigorosa, un titular sensacionalista, la web d'una empresa, una font científica) i decidiu de quines us fieu i per què. És la preparació del debat sobre l'edició d'embrions humans (cas de les bessones editades, 2018), on distingireu sempre QUÈ ES POT fer (ciència) de QUÈ S'HAURIA de fer (ètica). El debat prepara l'assaig argumentatiu individual, el producte que avalua la SA.",
    who: { mode: "grup", label: "Equips de 3-4 → debat en gran grup" },
    time: 10,
    note: "No es tracta de «guanyar» el debat ni d'imposar una postura. Es tracta de construir arguments fonamentats, escoltar l'altra banda i decidir amb criteri propi. La qualitat d'un argument no depèn de si estàs a favor o en contra, sinó de com el sostens."
  },
  exploreInstructions: [
    "En equip, repartiu-vos les 4 fonts del dossier i valoreu-ne la fiabilitat amb la graella de SA1 (autor, institució, intenció, verificació)",
    "De cada font, digueu un fet contrastat i una exageració o opinió",
    "Trieu de quina font us fiaríeu més per al debat i per què"
  ],
  exploreDuration: "10 min",
  appSrc: null,
  exploreNote: "Itinerari amb suport decreixent: es dona la graella de fonts i el marc PODEM/HAURIEM, però els arguments i la postura els construïu vosaltres. És una qüestió sociocientífica (SSI): ni la ciència sola ni l'opinió sola hi donen resposta.",

  // ── EXPLICA ───────────────────────────────────────────────
  theoryPoints: [
    {
      id: "t0",
      apartat: "teoria",
      heading: "Per a l'exercici: llegir una ==mutació== pas a pas",
      text: "A l'exercici avaluatiu tindràs la ==taula del codi genètic==. Segueix sempre aquests passos: (1) ==Transcriu== la cadena motlle a ==ARNm== per complementarietat: davant de ==A== hi va ==U==, davant de ==T== hi va ==A==, davant de ==G== hi va ==C== i davant de ==C== hi va ==G==. (2) Talla l'ARNm de ==tres en tres== des de l'==AUG== (inici): cada grup és un ==codó==. (3) Busca cada codó a la ==taula== i escriu l'==aminoàcid==; si surt un ==STOP==, la proteïna s'acaba allà. (4) ==Compara== la seqüència sana amb la mutada codó per codó: on canvia la lletra i què passa (un ==altre aminoàcid==, un ==STOP abans d'hora== que deixa la proteïna curta, o el ==mateix aminoàcid==, una ==mutació silenciosa==). (5) Explica el camí ==gen → ARNm → proteïna → símptoma==. Per saber si ==passa als fills==, mira ==on== és la mutació: si és a ==totes les cèl·lules== (sang, saliva…) és ==germinal|p== i s'hereta; si només és en un ==teixit== (un tumor), és ==somàtica|p== i no.",
      badge: "📝 Exercici avaluatiu",
      type: "concept"
    },
    {
      id: "t1",
      apartat: "teoria",
      heading: "CRISPR: unes ==tisores moleculars== per editar l'ADN",
      text: "==CRISPR== és una eina que funciona com unes ==tisores== amb ==cercador==: troba un tros concret de l'==ADN==, el ==talla== i permet ==canviar-hi lletres==. No cal saber-ne el mecanisme: n'hi ha prou de saber que fa, ==dirigit i a voluntat==, el mateix tipus de canvi que una ==mutació|p== (S3). La pregunta important d'avui no és ==com== talla, sinó ==quines cèl·lules== editem i ==fins on== hauríem d'arribar.",
      images: [
        {
          "src": "/images/sa3-fotos/cas9-estructura-real.jpg",
          "caption": "Estructura real de Cas9, la «tisora» de CRISPR, agafant l'ARN guia i l'ADN.",
          "credit": "Nishimasu et al. · CC BY-SA 3.0 · Wikimedia Commons"
        }
      ],
      type: "concept"
    },
    {
      id: "t2",
      apartat: "teoria",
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
      apartat: "teoria",
      heading: "==Fets== o ==soroll==: destriar la informació (graella de SA1)",
      text: "Sobre CRISPR circula molta informació desigual. Per destriar-la, torna a la ==graella de fonts fiables== de SA1: ==qui== ho diu, si hi ha una ==institució== al darrere, quina ==intenció== té (informar, vendre, espantar) i si es pot ==verificar== amb altres fonts. Un mateix fet es pot explicar com a ==notícia rigorosa== o com a ==titular sensacionalista==. Cal separar el ==fet contrastat== de l'==opinió== i l'==exageració==: allò que no es pot verificar ni contrastar ==no és ciència==, encara que ho sembli. Senyals d'==alerta==: (1) «==resultats garantits==» o promeses de miracles; (2) testimonis en lloc de ==dades==; (3) qui t'informa ==guanya diners== si te'l creus; (4) cap ==autor== ni ==estudi== enllaçat; (5) un ==titular== que diu més que el text. Davant d'un titular exagerat, ves a la ==font original==.",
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
      apartat: "teoria",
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
    },
    {
      id: "t5",
      apartat: "teoria",
      heading: "Per al debat i l'assaig: ==respondre==, ==matisar== i ==concloure==",
      text: "Un argument complet té tres peces: «Crec que…» (==postura==), «perquè…» (==raó==) i «com mostra…» (==prova== o ==valor==: salut, llibertat, igualtat, precaució). Quan algú pensa diferent, respon en tres moviments: (1) ==resumeix== el que ha dit («Si t'he entès bé…»); (2) respon a la seva ==raó== o a la seva ==prova==, mai a la persona; (3) ==matisa== o ==mantén== la teva postura i digues per què. A l'assaig, la ==conclusió== respon la pregunta amb ==condicions== (quan canviaries d'opinió) i no fa dir a la ciència més del que ==sap==: per exemple, CRISPR encara pot tallar ==fora del lloc buscat==, i un embrió editat pot quedar ==mosaic== (no totes les cèl·lules corregides). Hi has de connectar ==Rosalind Franklin==: la seva ==fotografia 51== de raigs X va ser clau per descobrir la ==doble hèlix==, però el ==Nobel del 1962== el van rebre Watson, Crick i Wilkins, quan ella ja havia mort (1958). Avui ens podem fer la mateixa pregunta amb CRISPR: ==qui investiga==, ==qui decideix== i ==qui en treu profit==.",
      badge: "💬 Debat i assaig",
      type: "concept"
    }
  ],

  graphicResources: [
    { id: "Fig.1", apartat: "teoria", before: true, caption: "Segueix els tres passos d'esquerra a dreta: què fa l'eina a cada un?", title: "CRISPR: localitzar, tallar, reparar", src: "/images/sa3-s4-crispr.svg", note: "Tres passos i prou: troba el tros d'ADN, el talla i, en reparar-lo, s'hi pot canviar una lletra. No cal saber-ne més: avui el que importa és QUINES cèl·lules s'editen." },
    { id: "Fig.2", apartat: "teoria", before: true, caption: "Fixa't en quin dels dos camins el canvi continua cap als descendents.", title: "Edició somàtica vs germinal", src: "/images/sa3-s4-somatica-germinal.svg", note: "A dalt, edició somàtica: es corregeixen cèl·lules del cos d'un adult; el canvi es queda en ell i no passa als fills. A baix, edició germinal: s'edita un embrió i el canvi entra a totes les cèl·lules, també les que formaran gàmetes, així que s'hereta generació rere generació." },
    { id: "Fig.3", apartat: "teoria", before: false, caption: "Observa què talla Casgevy i per què el canvi no passa als fills.", title: "Casgevy: un cas real d'edició somàtica", src: "/images/sa3-s4-casgevy.svg", note: "No corregeix la lletra de la falciforme: talla el «potenciador» que encén el gen «fre» BCL11A als glòbuls vermells; sense aquest fre, es torna a fabricar hemoglobina fetal. El canvi no passa als fills." }
  ],

  // ── ELABORA ──────────────────────────────────────────────
  sessionMaterials: [
    { id: "preparacio-debat", title: "Prepara el debat CRISPR (passos 1 a 4 a casa; entrega'l en PDF després del debat)", url: "/fitxes/sa3-preparacio-debat-crispr.html", who: "alumnat" },
    { id: "rubrica-assaig", title: "Rúbrica de l'assaig argumentatiu sobre CRISPR", url: "/fitxes/sa3-rubrica-assaig-crispr.html", who: "alumnat" },
    { id: "pauta-debat", title: "Pauta d'observació del debat CRISPR", url: "/fitxes/sa3-pauta-debat-crispr.html", who: "alumnat" }
  ],
  teoriaPdfUrl: "/teoria/sa3-s4-teoria.pdf",
  elaborateNote: "Tancament de la SA3: l'exercici avaluatiu (full a part, individual) comprova que saps aplicar el dogma de la biologia a un cas real; el debat i l'assaig argumentatiu avaluen la mirada crítica sobre fins on hauríem d'editar el codi de la vida.",

  // ── GUIA DE LA SESSIÓ (sense fitxa) ──────────────────────
  // Des del 30/11/2026 la S4 no té fitxa: exercici avaluatiu en full a part
  // (B/C, no es publica al web) + fonts exprés + debat + preparació de l'assaig.
  fitxaGuide: {
    fitxaName: "Sessió 4 — Exercici avaluatiu i debat CRISPR (sense fitxa)",
    steps: [
      {
        apartat: "—",
        icon: "📌",
        title: "Punts pendents de les sessions anteriors",
        time: "5 min",
        phase: "engage",
        instruction: "Desa a la carpeta el full «Prepara el debat sobre CRISPR» que has omplert a casa: el faràs servir després de l'exercici, a les fonts, al debat i a l'assaig.",
        items: [
          "El full de preparació amb els passos 1 a 4 omplerts (deures de la S3): 2 arguments a favor i 2 en contra d'editar el genoma d'un embrió humà, amb la font de cada informació.",
          "La notícia de genètica, ADN o CRISPR que vas portar a la S1, per practicar la fiabilitat de fonts."
        ]
      },
      {
        apartat: "—",
        icon: "📝",
        title: "Exercici avaluatiu: desxifra la mutació",
        time: "40 min",
        phase: "prova",
        instruction: "Exercici individual i sense apunts (full a part, versió B o C; 5 min de lectura + 35 min). Amb el codi genètic a la mà, desxifres la mutació d'una família real, expliques tot el problema (ADN → ARN → proteïna → símptoma), decideixes si és somàtica o germinal i valores com es podria solucionar.",
        hints: []
      },
      {
        apartat: "—",
        icon: "🔎",
        title: "Fets o soroll: fonts fiables exprés",
        time: "10 min",
        phase: "explore",
        explora: true,
        instruction: "En equip, valoreu la fiabilitat de les 4 fonts del dossier amb la graella de SA1 i, de cada una, apunteu un fet contrastat i una exageració. Trieu de quina us fiaríeu per al debat.",
        hints: [
          "Qui ho diu? Hi ha una institució? Quina intenció? Es pot verificar?",
          "El que no es pot verificar ni contrastar no és ciència, encara que ho sembli."
        ]
      },
      {
        apartat: "—",
        icon: "🗣️",
        title: "El debat: podem o hauríem?",
        time: "25 min",
        phase: "elabora",
        instruction: "Debat en gran grup sobre l'edició genètica d'embrions humans. Defensa la postura amb arguments (postura + raó + prova o valor), escolta l'altra banda i apunta el que et servirà per a l'assaig. No es tracta de guanyar.",
        items: [
          "Tingues obert el full de preparació i a mà les fonts que acabes de valorar.",
          "Quan parlis, digues si el teu argument és de «què es pot fer» (ciència) o de «què s'hauria de fer» (ètica).",
          "Fes servir la diferència somàtica/germinal: qui hereta el canvi i qui hi ha pogut consentir?",
          "Abans de respondre, resumeix en una frase el que ha dit l'altra persona.",
          "Anota al full, a «Durant el debat», el millor argument de cada banda."
        ],
        hints: [
          "Si no saps com començar: «Crec que… perquè…, com mostra…».",
          "Per rebatre, no neguis la persona: busca on falla la raó o la prova."
        ]
      },
      {
        apartat: "—",
        icon: "✍️",
        title: "Prepara el teu assaig",
        time: "20 min",
        phase: "elabora",
        instruction: "Al full de preparació, escriu la teva postura, l'argument més fort a favor i el més fort en contra (postura + raó + prova o valor) i com rebatràs l'altra banda. Recorda Rosalind Franklin (S2): la ciència és una tasca col·lectiva.",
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
    prompt: "Tanques la SA3 i el trimestre. Ara pots respondre la pregunta que la va obrir: fins on hauríem de poder reescriure el codi de la vida? Ha canviat la teva postura des de la sessió 1? Què t'ha fet canviar (o mantenir) d'opinió: un fet científic, un argument dels companys, un valor? Què t'ha costat més: destriar les fonts o construir arguments fonamentats?",
    type: "reflection"
  },

  // ── FEINA A CASA ─────────────────────────────────────────
  homework: {
    description: "Escriu l'assaig argumentatiu individual sobre l'edició genètica d'embrions humans (producte avaluable de la SA3): una postura clara, com a mínim un argument a favor i un en contra fonamentats (postura + raó + prova/valor), l'altra banda rebatuda i una conclusió raonada. Cita les fonts que facis servir (graella de SA1). Inclou una menció a per què la ciència és una tasca col·lectiva, amb l'exemple de Rosalind Franklin.",
    note: "L'assaig es defensa a l'aula: has de poder explicar i sostenir els teus arguments en directe, no només lliurar-los (política d'ús de la IA d'Albert)."
  },

  // Plantilla d'assaig del nivell B: estructura + inici de frase per peça.
  // L'A no la porta (ha de construir l'estructura); la C la té al full de preparació.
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
    "Parla amb el docent per fer l'exercici avaluatiu (desxifrar la mutació) un altre dia",
    "Llegeix l'apartat EXPLICA: les tisores CRISPR i la diferència somàtica/germinal (Fig.2)",
    "Repassa la graella de fonts fiables de SA1: autor, institució, intenció, verificació",
    "Informa't sobre el cas de les bessones editades (2018) i per què va ser polèmic (edició germinal)",
    "Prepara l'assaig amb el full de preparació: postura, un argument a favor i un en contra ben sostinguts, i qui era Rosalind Franklin",
    "Assegura't d'entendre la diferència entre «què es pot fer» (ciència) i «què s'hauria de fer» (decisió col·lectiva amb arguments)"
  ],

  // ── COMPETÈNCIES ─────────────────────────────────────────
  oaLinks: ["OA2", "OA3", "OA4"],
  competencies: ["CE1", "CE2", "CE3", "CE4"],
  criterisAvaluacio: ["1.1", "1.2", "1.3", "2.2", "3.6", "4.1", "4.2"]
}
