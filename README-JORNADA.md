# Tela narrativa — Lithernia

A criação de personagem continua em `game.html`. Ao confirmar, o jogo abre `world.html`, que lê `lithernia_character_v1` e mantém a campanha em `lithernia_world_v1` no localStorage.

## Conteúdo
- `data/locais.js`: locais, tipo, horários e NPCs.
- `data/npcs.js`: NPCs, rotina e memória inicial.
- `data/itens.js`: catálogo, preço e bônus.
- `data/cenas.js`: falas e escolhas.
- `js/world.js`: estado, chat, tempo, painéis e ações.
- `css/world.css`: layout horizontal, drawers e animações.

## Adicionar NPC
Cadastre o NPC em `data/npcs.js` com id único, nome, retrato, rotina e `memoriaInicial`. Inclua o id na lista `npcs` do local. Para falas próprias, adicione as variações em `falas`; o painel Pessoas aqui já lista NPCs do local.

## Adicionar local
Cadastre um objeto em `data/locais.js` com id, nome, reino, tipo, horarios, npcs e descricao. Para ferraria/guilda, informe também `itens` ou `missoes`. Para tipos futuros, adicione um ramo em `renderLocation()` em `js/world.js`.

## Teste
Abra o site no celular, escolha reino/raça, distribua os atributos, aceite ou troque o equipamento e toque em Confirmar personagem e iniciar. A tela narrativa exige paisagem. Teste compra/venda, conversa, missões, troca de local e Salvar jogo.
