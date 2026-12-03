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
    "vilarejo-olmo": { x: 14, y: 34, label: { dx: -13, dy: 14, anchor: "end" } },
    "bosque-raizes": { x: 15, y: 21, label: { dx: -13, dy: -10, anchor: "end" } },
    "galvorn": { x: 70, y: 55, label: { dx: 15, dy: -12 } },
    "ponte-dourada": { x: 68, y: 52.5, label: { dx: -14, dy: 17, anchor: "end" } },
    "mina-ferrovelho": { x: 79, y: 59, label: { dx: 14, dy: -10 } },
    "moridhul": { x: 77, y: 20, label: { dx: 15, dy: 5 } },
    "picos-velados": { x: 83, y: 10.5, label: { dx: -13, dy: -10, anchor: "end" } },
    "ruinas-astrais": { x: 89.5, y: 33, label: { dx: 14, dy: 17 } },
    "cripta-reis": { x: 50, y: 22, label: { dx: 14, dy: -10 } }
  }
};
