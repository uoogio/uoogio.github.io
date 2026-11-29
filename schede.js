// Elenco delle schede. Per aggiungerne una nuova copia un blocco { ... } e modificalo.
// "inizio" = data del primo lunedì della scheda (serve a calcolare la settimana corrente).
// Esercizi: ["nome", "serie×ripetizioni", secondi di recupero]. Se manca il recupero si usano 90 secondi.
const SCHEDE = [
  {
    id: "palestra-tennis",
    nome: "Palestra + tennis",
    inizio: "2026-11-30",
    descrizione:
      "2–3 sedute full body a settimana per estetica e rendimento nel tennis. Se serve una pausa, salta la C.",
    settimana: [
      ["Lunedì", "Seduta B", "Lascia 2–3 ripetizioni di margine su stacco e step-up"],
      ["Martedì", "Tennis", "Se salta il lunedì, fai la B dopo il tennis"],
      ["Mercoledì", "Seduta C (facoltativa)", "Poco carico sulle gambe"],
      ["Giovedì", "Tennis", ""],
      ["Venerdì", "Seduta A", "La più pesante per le gambe"],
      ["Sabato", "Riposo", ""],
      ["Domenica", "Riposo", ""],
    ],
    progressione: [
      { settimane: [1, 2], titolo: "Rientro", sedute: "Solo A e B", serie: "2 per esercizio", margine: "3–4 ripetizioni", note: "Trazioni senza zavorra, balzi e rotazioni a bassa intensità. Se le gambe pesano in campo, togli affondi bulgari e step-up." },
      { settimane: [3, 4], titolo: "Aumento", sedute: "A e B, più C se ti senti bene", serie: "3 per esercizio", margine: "2–3 ripetizioni", note: "Riprendi affondi e step-up se li avevi tolti." },
      { settimane: [5, 999], titolo: "Scheda completa", sedute: "A, B e C quando puoi", serie: "Come da scheda (3–4)", margine: "1–2 ripetizioni", note: "Aumenta il carico quando arrivi al massimo delle ripetizioni indicate." },
    ],
    riscaldamento: [
      "5 minuti di cardio leggero (cyclette, vogatore o corda)",
      "Mobilità: rotazioni di anche e spalle, affondi con torsione, 10 per lato",
      "Attivazione spalla: 1 serie leggera di extrarotazioni al cavo e face pull",
      "2–3 serie di avvicinamento sul primo esercizio pesante",
    ],
    recuperi: [
      ["Esplosivi (balzi, rotazioni)", "60–90\""],
      ["Fondamentali pesanti", "2–3'"],
      ["Complementari", "90\""],
      ["Core, braccia, prevenzione", "45–60\""],
    ],
    sedute: [
      {
        id: "A", nome: "Forza gambe + spinta", giorno: "Venerdì",
        esercizi: [
          ["Balzi laterali o box jump", "3×5", 75],
          ["Squat (o front squat)", "4×6–8", 150],
          ["Panca piana con manubri", "4×8–10", 150],
          ["Rematore con bilanciere", "3×8–10", 120],
          ["Affondi bulgari", "3×10 per gamba", 90],
          ["Pallof press", "3×12 per lato", 60],
          ["Extrarotazioni al cavo (o manubrio sul fianco)", "2×15", 45],
        ],
      },
      {
        id: "B", nome: "Catena posteriore + tirata", giorno: "Lunedì",
        esercizi: [
          ["Rotazioni esplosive al cavo (o landmine)", "3×6 per lato", 75],
          ["Stacco rumeno", "4×8", 150],
          ["Trazioni (zavorrate se ne fai più di 10)", "4×6–10", 150],
          ["Military press con manubri", "3×8–10", 120],
          ["Step-up o affondi in camminata", "3×10 per gamba", 90],
          ["Woodchopper ai cavi", "3×12 per lato", 60],
          ["Face pull", "3×15", 45],
        ],
      },
      {
        id: "C", nome: "Estetica + prevenzione (facoltativa)", giorno: "Mercoledì",
        esercizi: [
          ["Spinte inclinate con manubri", "3×10–12", 90],
          ["Lat machine o pulley", "3×10–12", 90],
          ["Alzate laterali", "3×12–15", 60],
          ["Curl + push-down ai cavi", "3×12 ciascuno", 60],
          ["Polpacci", "3×15", 45],
          ["Polso e avambraccio", "2×15", 45],
          ["Plank laterale", "3×30–45\"", 45],
        ],
      },
    ],
    regole: [
      "Nei primi giorni l'indolenzimento sarà forte anche con poco volume: non giudicare i carichi da quello.",
      "Se ti alleni lo stesso giorno del tennis, prima giochi e poi vai in palestra.",
      "Mangia a mantenimento o appena sopra, con 1,6–2 g di proteine per kg di peso.",
    ],
  },
];
