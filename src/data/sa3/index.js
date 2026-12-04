export const sa3 = {
  id: "sa3",
  title: "El codi de la vida",
  subtitle: "Com pot un canvi en una molècula minúscula canviar un ésser viu sencer?",
  biome: "sa3",
  color: { primary: "#2E4A9E", accent: "#5B7BE0" },
  sessions: 4,
  portadaImage: "/images/sa3-s1-portada.jpg",
  description: "Dins de cada cèl·lula teva hi ha un missatge escrit amb només quatre lletres (A, T, G, C) que diu com ets. En aquesta situació descobriràs com aquest codi es transforma en proteïnes i, per tant, en característiques teves; què passa quan una lletra canvia (una mutació); i fins on hauríem de poder-lo reescriure nosaltres (CRISPR). Primer trauràs l'ADN d'una cèl·lula amb les teves mans.",
  product: "Un assaig argumentatiu sobre l'edició genètica (CRISPR): decidir, amb fonaments científics i ètics, què es POT fer i què s'HAURIA de fer amb el codi de la vida, defensant-ho amb arguments propis.",
  objectives: [
    { id: "OA1", text: "L'estructura del codi", desc: "Interpretar el model simplificat de l'ADN i l'ARN (doble cadena, complementarietat A-T / G-C) i relacionar-lo amb la seva funció de guardar informació" },
    { id: "OA2", text: "Del gen a la proteïna", desc: "Explicar com la informació de l'ADN es transforma en proteïnes (transcripció i traducció) i com això determina les característiques d'un organisme: genotip i fenotip" },
    { id: "OA3", text: "Quan el codi canvia", desc: "Predir com una mutació (canvi de lletres) pot alterar una proteïna i el fenotip, i relacionar les mutacions amb l'origen de la variabilitat" },
    { id: "OA4", text: "Reescriure el codi?", desc: "Valorar críticament l'edició genètica (CRISPR) amb fonaments científics i ètics, contrastant la fiabilitat de les fonts i decidint amb criteri propi" }
  ],
  competencies: ["CE1", "CE2", "CE3", "CE4"],
  // Recursos que surten a la portada de la SA, just a sobre de l'autoavaluació.
  preAuto: [
    {
      href: "/apps/sa3-crispr-pas-a-pas/index.html",
      icon: "🧬",
      title: "CRISPR pas a pas · presentació interactiva",
      desc: "De l'ADN a CRISPR i el seu dilema ètic, explicat a poc a poc i amb activitats. T'ajuda a omplir el full del debat, a triar fonts i a preparar l'exercici."
    }
  ]
}
