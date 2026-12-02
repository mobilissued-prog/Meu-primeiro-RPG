# Meu Primeiro RPG

RPG de fantasia para navegador, pensado para funcionar em celular e computador.

## Direção aprovada
- **Visual principal aprovado:** 2D HD, RPG de ação com câmera diagonal e profundidade 2.5D.
- **Câmera híbrida:** alternância entre visão superior e diagonal/isométrica conforme a cena.
- **Combate híbrido:** exploração em tempo real com possibilidade de aprofundar os encontros em sistemas táticos.
- **Plataforma:** navegador mobile e desktop.

## Direção de arte
- Referência principal: RPG de ação 2D HD com câmera diagonal.
- Cenários com profundidade em camadas, perspectiva diagonal consistente, iluminação, sombras e elementos de ambiente detalhados.
- Personagens e inimigos com silhuetas legíveis, animações fluidas e efeitos visuais de habilidades.
- Interface integrada ao mundo, com hierarquia visual clara; evitar aparência de protótipo com caixas e botões genéricos.
- Priorizar legibilidade e controles confortáveis em telas de celular.
- A visão superior pode existir como variação contextual, mas a câmera diagonal é a identidade visual padrão.

## Tecnologia
- HTML e CSS para a interface.
- JavaScript em módulos separados.
- Phaser 3 como motor 2D (carregado por CDN).

## Estrutura atual
- `index.html`: página que inicia o jogo.
- `style.css`: aparência da interface e controles para celular.
- `src/config.js`: configurações centrais.
- `src/main.js`: inicialização do Phaser e ligação dos controles.
- `src/scenes/BootScene.js`: entrada da cena.
- `src/scenes/WorldScene.js`: primeira clareira explorável, personagem, slime, movimento, câmera e ataque básico.

## Sistemas planejados
- Personagem, atributos, PV, mana, vigor, experiência e níveis.
- Raças, classes, habilidades e progressão.
- Combate, inimigos, chefes, fraquezas, efeitos e sinergias.
- Inventário, equipamentos, consumíveis e lojas.
- Exploração, mapas, cidades, masmorras e viagens.
- NPCs com rotinas, memória, relações e objetivos.
- Guildas, facções, reinos, política, leis e economia.
- Missões, reputação, calendário, clima e eventos.
- Salvamento e carregamento do progresso.

## Progresso
- [x] Repositório criado.
- [x] Primeira versão jogável inicial.
- [x] Estrutura modular criada.
- [x] Phaser 3 integrado ao ponto de entrada.
- [x] Primeira cena de exploração implementada.
- [x] Alternância visual entre visão superior e diagonal.
- [x] Movimento por teclado e botões de toque.
- [x] Ataque básico contra o slime.
- [x] Primeira versão aberta e testada pelo usuário no navegador.
- [ ] Melhorar a câmera diagonal para projeção isométrica real.
- [ ] Criar sistema completo de combate híbrido.
- [ ] Criar sistema de salvamento modular.
- [x] Publicado com GitHub Pages.

## Nota
A câmera híbrida e o combate híbrido são as decisões padrão do projeto. Esta é uma fundação inicial: sistemas maiores serão adicionados em módulos para manter o projeto organizado.
