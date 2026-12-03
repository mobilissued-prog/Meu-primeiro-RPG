// Atlas Lithernia — coordenadas percentuais e máscara cartográfica de terra.
// A imagem-base do mapa tem proporção 1600 × 880 (100% × 100%).
// Ajuste os valores x/y abaixo sem editar js/world.js.
// A máscara foi traçada sobre a área cartográfica; moldura, brasão, dragões,
// bússola e inscrições decorativas ficam fora dos polígonos.
export const MAPA = {
  dimensoes: { largura: 1600, altura: 880 },
  mascaraTerra: [
    {
      nome: "Continente ocidental",
      pontos: [[6,18],[10,14],[16,12],[22,14],[27,12],[32,16],[34,21],[32,27],[35,31],[34,37],[31,42],[27,44],[23,42],[19,45],[15,42],[12,39],[9,34],[7,28],[5,23]]
    },
    {
      nome: "Continente setentrional e oriental",
      pontos: [[46,8],[53,6],[59,9],[65,8],[72,10],[79,8],[86,11],[93,15],[96,21],[95,27],[92,31],[89,35],[85,36],[81,39],[76,42],[72,42],[67,39],[63,37],[59,34],[55,30],[51,27],[48,23],[45,17]]
    },
    {
      nome: "Ilhas ocidentais",
      pontos: [[18,50],[23,48],[29,50],[34,54],[38,60],[40,66],[37,72],[33,75],[28,74],[24,71],[20,67],[17,62],[15,56]]
    },
    {
      nome: "Terras meridionais orientais",
      pontos: [[67,50],[71,49],[76,52],[81,57],[85,62],[86,68],[84,73],[80,76],[75,74],[71,70],[69,64],[67,58]]
    },
    {
      nome: "Ilhas do Vento",
      pontos: [[59,57],[62,54],[66,56],[68,60],[68,64],[65,67],[61,65],[58,61]]
    }
  ],
  pontos: {
    "eldrador": { x: 22.5, y: 37.5, label: { dx: 15, dy: 17 } },
    "galvorn": { x: 70, y: 55, label: { dx: 15, dy: -12 } },
    "moridhul": { x: 77, y: 20, label: { dx: 15, dy: 5 } },
    "vilarejo-olmo": { x: 14, y: 34, label: { dx: -13, dy: 14, anchor: "end" } },
    "ponte-dourada": { x: 32, y: 26, label: { dx: 14, dy: -10 } },
    "porto-cinzento": { x: 93.5, y: 27.5, label: { dx: -14, dy: -12, anchor: "end" } },
    "bosque-raizes": { x: 15, y: 21, label: { dx: -13, dy: -10, anchor: "end" } },
    "mata-vidro": { x: 30, y: 17, label: { dx: 14, dy: -10 } },
    "picos-velados": { x: 83, y: 10.5, label: { dx: -13, dy: -10, anchor: "end" } },
    "serra-negra": { x: 72, y: 70, label: { dx: -13, dy: 17, anchor: "end" } },
    "cripta-reis": { x: 55, y: 27, label: { dx: 14, dy: -10 } },
    "torre-afogada": { x: 36.5, y: 60, label: { dx: 14, dy: -10 } },
    "ilhas-lua": { x: 37, y: 67, label: { dx: 14, dy: 17 } },
    "valedouro": { x: 18, y: 43, label: { dx: -13, dy: 16, anchor: "end" } },
    "cidadela-aurora": { x: 90, y: 22, label: { dx: -13, dy: -10, anchor: "end" } },
    "lago-espelhos": { x: 31, y: 41, label: { dx: 14, dy: 16 } },
    "ruinas-astrais": { x: 89.5, y: 33, label: { dx: 14, dy: 17 } },
    "porto-azul": { x: 8.5, y: 32.5, label: { dx: 14, dy: -10 } },
    "pontal-cinzento": { x: 94, y: 24.5, label: { dx: -14, dy: 17, anchor: "end" } },
    "desfiladeiro-reis": { x: 70, y: 28, label: { dx: -14, dy: -10, anchor: "end" } },
    "charco-lamentos": { x: 32, y: 69, label: { dx: -13, dy: 17, anchor: "end" } },
    "mosteiro-luar": { x: 89, y: 29, label: { dx: -14, dy: -12, anchor: "end" } },
    "campina-dourada": { x: 28, y: 31, label: { dx: 14, dy: 17 } },
    "mina-ferrovelho": { x: 79, y: 59, label: { dx: 14, dy: -10 } },
    "farol-tempestade": { x: 85, y: 68, label: { dx: 14, dy: -10 } },
    "sylvaran": { x: 50, y: 15, label: { dx: 14, dy: -10 } },
    "nordhjem": { x: 92, y: 16.5, label: { dx: -14, dy: -12, anchor: "end" } },
    "caladorn": { x: 25, y: 62, label: { dx: -14, dy: -10, anchor: "end" } },
    "zafira": { x: 82, y: 65, label: { dx: 14, dy: 17 } },
    "tharok": { x: 76, y: 72, label: { dx: 14, dy: 17 } },
    "ilhavento": { x: 65, y: 64, label: { dx: -14, dy: 17, anchor: "end" } },
    "porto-aurora": { x: 85, y: 34, label: { dx: -14, dy: 17, anchor: "end" } },
    "mosteiro-celeste": { x: 84, y: 14, label: { dx: 14, dy: 17 } },
    "vale-ambar": { x: 29, y: 51, label: { dx: 14, dy: 17 } },
    "oasis-lua": { x: 83.5, y: 72.5, label: { dx: 14, dy: 17 } },
    "garganta-tita": { x: 81, y: 38, label: { dx: 14, dy: 17 } },
    // "Mar do Vidente" é um ponto de interesse, não um marcador oceânico:
    // fica na margem terrestre mais próxima, conforme a regra solicitada.
    "mar-vidente": { x: 60, y: 34.5, label: { dx: 14, dy: 17 } }
  }
};
