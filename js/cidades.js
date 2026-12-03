/* Pontos visitáveis de Galvorn. Coordenadas relativas à imagem (0–100%). */
window.CIDADES = window.CIDADES || {};
window.CIDADES.galvorn = {
  nome: "Galvorn",
  subtitulo: "A Cidade do Ferro",
  reino: "REINO DAS FORJAS",
  localIds: ["galvorn", "guilda_galvorn"],
  imagem: "https://res.cloudinary.com/dol86wsz1/image/upload/c_limit%2Cw_1600%2Cf_auto%2Cq_auto%3Agood/v1785280680/summer_art/img-e36b94b7-58f3-4186-8cc5-fdc32236322a-1785280679745-0_1785280679745_fhixf02s.png",
  proporcao: "1000 / 562",
  locais: [
    { id: "guilda", nome: "Guilda dos Aventureiros", icone: "⚔️", x: 52, y: 25, descricao: "O salão central onde aventureiros recebem contratos, registram feitos e formam grupos." },
    { id: "ferreiro", nome: "Ferreiro", icone: "⚒️", x: 48, y: 65, descricao: "A forja de Galvorn trabalha dia e noite, produzindo armas, armaduras e ferramentas." },
    { id: "biblioteca", nome: "Biblioteca Mágica", icone: "📚", x: 70, y: 39, descricao: "Uma torre de estudos arcanos guarda grimórios, mapas e conhecimentos esquecidos." },
    { id: "castelo", nome: "Castelo Real", icone: "🏰", x: 29, y: 42, descricao: "A sede da autoridade real e da administração do Reino das Forjas." },
    { id: "taverna", nome: "Taverna", icone: "🍺", x: 18, y: 70, descricao: "Um ponto de encontro para viajantes, mercadores e aventureiros." },
    { id: "mercado", nome: "Mercado", icone: "🛒", x: 87, y: 18, descricao: "Bancas e comerciantes oferecem mercadorias vindas de todo o reino." },
    { id: "templo", nome: "Templo", icone: "⛪", x: 84, y: 68, descricao: "Um santuário de oração, cura e cerimônias religiosas." },
    { id: "alquimista", nome: "Alquimista", icone: "⚗️", x: 8, y: 27, descricao: "O laboratório prepara poções, reagentes e misturas de efeitos variados." }
  ]
};