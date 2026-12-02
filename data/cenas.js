export const CENAS = {
 brogar_inicio:{id:"brogar_inicio",falas:[
  {quem:"brogar",texto:"O martelo de Brogar desce sobre o metal incandescente. Ao notar sua presença, ele apoia a ferramenta na bigorna."},
  {quem:"brogar",texto:"{{fala_brogar}}"}
 ],escolhas:[
  {texto:"Perguntar sobre os serviços da forja",efeitos:[{tipo:"mudarAfinidade",npc:"brogar",valor:2},{tipo:"avancarTempo",valor:1}]},
  {texto:"Perguntar se ouviu algum rumor",efeitos:[{tipo:"registrarEvento",npc:"brogar",id:"perguntou_rumores",texto:"O aventureiro perguntou sobre rumores."},{tipo:"avancarTempo",valor:1}]},
  {texto:"Seguir para a Guilda dos Aventureiros",efeitos:[{tipo:"avancarTempo",valor:1},{tipo:"irPara",localId:"guilda_galvorn"}]}
 ]}
};
