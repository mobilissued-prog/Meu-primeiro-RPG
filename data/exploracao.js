export const EXPLORACAO = {
 minSuccess: 21,
 duracaoMs: 1550,
 falhas: [
  "Você examina o solo sob as folhas, mas a área já foi bastante pisoteada. Não encontra nada que pareça seguro para recolher.",
  "Há marcas de pequenos animais e alguns galhos quebrados, mas nenhum recurso aproveitável.",
  "Você procura junto às raízes e sob os arbustos. A vegetação é comum e não há nada que mereça ser levado.",
  "O terreno está seco demais neste trecho. Depois de alguns minutos, você decide que não vale a pena continuar procurando."
 ],
 encontros: [
  {itemId:"erva_medicinal",peso:52,quantidadeMin:1,quantidadeMax:2,descricao:"Algumas folhas de erva medicinal, em quantidade pequena.",mestre:"Você encontra uma erva medicinal crescendo em um trecho úmido e protegido. As folhas estão razoavelmente preservadas; recolhe apenas as que parecem maduras, deixando o restante da planta intacto."},
  {itemId:"raiz_antiga",peso:23,quantidadeMin:1,quantidadeMax:1,descricao:"Uma raiz resistente, ainda coberta de terra.",mestre:"Perto de uma pedra parcialmente enterrada, você nota uma raiz grossa exposta pela erosão. Consegue retirar um pequeno trecho sem danificar o restante da planta."},
  {itemId:"resina_arvore",peso:20,quantidadeMin:1,quantidadeMax:1,descricao:"Um pequeno fragmento de resina endurecida.",mestre:"Uma árvore apresenta uma ferida antiga na casca. Na borda, a seiva endureceu em um fragmento de resina do tamanho de uma moeda. Você o recolhe com cuidado."},
  {itemId:"cogumelo_lunar",peso:5,quantidadeMin:1,quantidadeMax:1,descricao:"Um único cogumelo lunar, delicado e incomum.",mestre:"Sob um tronco caído, em um ponto úmido e quase sem luz, cresce um cogumelo lunar isolado. É um achado incomum; você o recolhe com cuidado para não esmagá-lo."}
 ]
};
