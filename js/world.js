/* v54 — inscrição interativa e ficha de aventureiro da Guilda de Galvorn. */
/* v26: atlas expandido e enquadramento preenchendo a tela. */
/* v8: completa as respostas das opções de exploração. */
/* v15: atlas-múndi interativo em pergaminho. */
const $=(id)=>{const el=document.getElementById(id);if(!el)throw new Error("Elemento não encontrado: #"+id);return el;}, $opt=(id)=>document.getElementById(id), KEY="lithernia_world_v1", CHAR_KEY="lithernia_character_v1";
const ITEM_ATLAS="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";
const ITEM_ART={espada_curta:0,machado_mao:1,gibao_couro:2,pocao_pequena:3,erva_medicinal:4,cogumelo_lunar:5,raiz_antiga:6,resina_arvore:7};
const PERIODOS=["amanhecer","manha","tarde","entardecer","noite"], PERIOD_LABEL={amanhecer:"🌅 Amanhecer",manha:"☀️ Manhã",tarde:"🌤️ Tarde",entardecer:"🌇 Entardecer",noite:"🌙 Noite"}, ICON={ferraria:"⚒",guilda:"📜",taverna:"🍺",corte:"♛",mercado:"⚖",floresta:"🌲"};
let LOCAIS,NPCS,ITENS,CENAS,QUESTS={},EXPLORACAO={},MAPA={},state,charTab="status",localTab="comprar",typingTimer=null,drawerOpen=null,typingQueue=[],typingBusy=false;
function diagnostic(file,error){const box=document.getElementById("loadErrors");const message=error?.message||String(error);const stack=String(error?.stack||"").split("\n").slice(1,4).join(" · ");const detail=message+(stack?" | "+stack:"");if(!box){console.error("Diagnóstico indisponível: elemento #loadErrors ausente.",file,detail);return}box.hidden=false;box.innerHTML+='<div class="load-error"><b>Falha em '+esc(file)+'</b><span>'+esc(detail)+'</span></div>'}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
async function loadData(){const specs=[["../data/locais.js","LOCAIS"],["../data/npcs.js","NPCS"],["../data/itens.js","ITENS"],["../data/cenas.js","CENAS"],["../data/missoes.js","MISSOES"],["../data/exploracao.js","EXPLORACAO"],["../data/mapa-coordenadas.js?v=44","MAPA"]];let failed=false;for(const [path,key] of specs){try{const mod=await import(path);const val=mod[key];if(!val||typeof val!=="object")throw new Error("Export "+key+" ausente ou inválido");if(key==="LOCAIS")LOCAIS=val;if(key==="NPCS")NPCS=val;if(key==="ITENS")ITENS=val;if(key==="CENAS")CENAS=val;if(key==="MISSOES")QUESTS=val;if(key==="EXPLORACAO")EXPLORACAO=val;if(key==="MAPA")MAPA=val}catch(e){failed=true;diagnostic(path,e)}}if(failed)throw new Error("Um ou mais arquivos de dados não puderam ser carregados. Consulte o diagnóstico acima.");registerMapDestinations();applyAtlasCoordinates();}
function fresh(){let ch=null;try{ch=JSON.parse(localStorage.getItem(CHAR_KEY)||"null")}catch(e){diagnostic("localStorage / "+CHAR_KEY,e)}const attrs=ch?.attributes||{},realm=String(ch?.realmId||"eldrador").toLowerCase(),forest={eldrador:"floresta_eldrador",galvorn:"floresta_galvorn",moridhul:"floresta_moridhul"}[realm]||"floresta_eldrador",dayStart=480;return {personagem:ch||{characterName:"Aventureiro",raceName:"Humano",realmId:"eldrador",realmName:"Eldrador",attributes:{forca:5,habilidade:5,vitalidade:5,inteligencia:5,sabedoria:5,sorte:5},equipment:[]},pv:30+Number(attrs.vitalidade||5)*5,pvMax:30+Number(attrs.vitalidade||5)*5,mp:Math.max(5,10+Number(attrs.inteligencia||0)*2),mpMax:Math.max(5,10+Number(attrs.inteligencia||0)*2),xp:0,ouro:50,inventario:[{id:"pocao_pequena",quantidade:1}],equipamento:{},localAtual:forest,dia:1,minutosDia:dayStart,periodo:"manha",reputacao:{[ch?.realmName||"Eldrador"]:0},missoes:{ativas:[],concluidas:[]},habilidades:[],missaoProgresso:{},memoria:Object.fromEntries(Object.entries(NPCS).map(([id,n])=>[id,{...n.memoriaInicial,eventos:[...(n.memoriaInicial.eventos||[])]}])),chat:[],exploracao:{achados:[],ultimo:null,localVasculhado:null},localNovidade:false,patente:"Recruta",introShown:false,openingStage:"wake",inicioFloresta:true}}
function normalize(saved){const base=fresh();if(!saved||typeof saved!=="object")return base;const oldCreated=saved.personagem?.createdAt,newCreated=base.personagem?.createdAt;if(oldCreated&&newCreated&&oldCreated!==newCreated)return base;const s={...base,...saved};const hasRealAIHistory=Array.isArray(saved.aiHistorico)&&saved.aiHistorico.length>0;const hasAIProgress=Boolean(String(saved.aiResumo||"").trim())||(Array.isArray(saved.aiEscolhas)&&saved.aiEscolhas.length>0);const savedLocation=LOCAIS[saved.localAtual];const savedIsForest=savedLocation?.tipo==="floresta";const cameFromRemovedForge=saved.localAtual==="ferraria_galvorn";if(cameFromRemovedForge){s.localAtual=base.localAtual;s.chat=[];s.introShown=false;s.openingStage="wake";s.inicioFloresta=true;}const savedHasAtlasLocation=Boolean(saved.localAtual&&AETHELIA_PLACES.some(p=>p.id===saved.localAtual));const savedHasTravel=Boolean(saved.viagem||saved.rotaSelecionada||saved.mapPosicao||savedHasAtlasLocation);const legacyAdventure=cameFromRemovedForge||(!hasRealAIHistory&&!hasAIProgress&&!savedIsForest&&!savedHasTravel);if(legacyAdventure){s.localAtual=base.localAtual;s.dia=1;s.minutosDia=480;s.periodo="manha";s.chat=[];s.introShown=false;s.openingStage="wake";s.inicioFloresta=true;s.aiLocalNome="";}s.personagem=s.personagem||base.personagem;s.personagem.attributes=s.personagem.attributes||base.personagem.attributes;s.guilda=s.guilda&&typeof s.guilda==="object"?s.guilda:{registered:false,rank:"F",reputation:0};s.personagem.equipment=s.personagem.equipment||[];s.pv=Number.isFinite(s.pv)?s.pv:base.pv;s.pvMax=Number.isFinite(s.pvMax)?s.pvMax:base.pvMax;s.mpMax=Math.max(5,Number(s.mpMax)||base.mpMax);s.mp=Math.max(0,Math.min(s.mpMax,Number.isFinite(Number(s.mp))?Number(s.mp):s.mpMax));s.xp=Number(s.xp)||0;s.ouro=Number.isFinite(s.ouro)?s.ouro:50;s.inventario=Array.isArray(s.inventario)?s.inventario:base.inventario;s.equipamento=s.equipamento||{};const legacyArmor=s.equipamento["Armadura"];if(legacyArmor&&!s.equipamento.Peitoral)s.equipamento.Peitoral=legacyArmor;delete s.equipamento["Armadura"];s.equipamento=s.equipamento&&typeof s.equipamento==="object"?s.equipamento:{};if(!s.kitTesteEquipamentosV71Restaurado){const possui=(id)=>Number(s.inventario.find(x=>x.id===id)?.quantidade||0)>0||Object.values(s.equipamento).some(v=>v===id||v===ITENS[id]?.nome);if(!possui("espada_curta")){const x=s.inventario.find(v=>v.id==="espada_curta");if(x)x.quantidade=1;else s.inventario.push({id:"espada_curta",quantidade:1})}if(!possui("gibao_couro")){const x=s.inventario.find(v=>v.id==="gibao_couro");if(x)x.quantidade=1;else s.inventario.push({id:"gibao_couro",quantidade:1})}s.kitTesteEquipamentosV71Restaurado=true;}s.habilidades=Array.isArray(s.habilidades)?s.habilidades:(Array.isArray(s.personagem.habilidades)?s.personagem.habilidades:[]);s.habilidades=s.habilidades.map(x=>({...x,nivel:Math.max(1,Number(x.nivel)||1),xp:Math.max(0,Number(x.xp)||0),xpProximo:Math.max(50,Number(x.xpProximo)||100)}));s.localAtual=LOCAIS[s.localAtual]?s.localAtual:base.localAtual;s.dia=Number(s.dia)||1;if(!Number.isFinite(s.minutosDia)){const legacy={amanhecer:360,manha:540,tarde:840,entardecer:1080,noite:1260};s.minutosDia=legacy[s.periodo]??480}s.minutosDia=((Math.floor(s.minutosDia)%1440)+1440)%1440;s.periodo=periodFromMinutes(s.minutosDia);s.reputacao=s.reputacao||{};s.missoes=s.missoes||{ativas:[],concluidas:[]};s.missoes.ativas=Array.isArray(s.missoes.ativas)?s.missoes.ativas:[];s.missoes.concluidas=Array.isArray(s.missoes.concluidas)?s.missoes.concluidas:[];s.memoria=s.memoria||{};for(const [id,n] of Object.entries(NPCS)){const m=s.memoria[id]||n.memoriaInicial;s.memoria[id]={...n.memoriaInicial,...m,eventos:Array.isArray(m.eventos)?m.eventos:[]}}s.chat=Array.isArray(s.chat)?s.chat:[];s.exploracao=s.exploracao&&typeof s.exploracao==="object"?s.exploracao:{achados:[],ultimo:null};s.exploracao.achados=Array.isArray(s.exploracao.achados)?s.exploracao.achados:[];s.missaoProgresso=s.missaoProgresso&&typeof s.missaoProgresso==="object"?s.missaoProgresso:{};s.exploracao.ultimo=s.exploracao.ultimo&&typeof s.exploracao.ultimo==="object"?s.exploracao.ultimo:null;s.exploracao.localVasculhado=typeof s.exploracao.localVasculhado==="string"?s.exploracao.localVasculhado:null;if(s.exploracao.localVasculhado&&(!s.exploracao.ultimo||s.exploracao.ultimo.local!==s.exploracao.localVasculhado))s.exploracao.localVasculhado=null;s.mapPosicao=s.mapPosicao&&Number.isFinite(s.mapPosicao.x)&&Number.isFinite(s.mapPosicao.y)?s.mapPosicao:null;s.viagem=s.viagem&&typeof s.viagem==="object"?s.viagem:null;s.rotaSelecionada=s.rotaSelecionada&&typeof s.rotaSelecionada==="object"?s.rotaSelecionada:null;s.introShown=s.introShown===true;s.openingStage=s.openingStage||"wake";if(saved.inicioFloresta!==true){s.localAtual=base.localAtual;s.dia=1;s.minutosDia=480;s.periodo="manha";s.chat=[];s.introShown=false;s.openingStage="wake";s.inicioFloresta=true}return s}
function periodFromMinutes(minutes){const h=Math.floor(minutes/60);return h>=5&&h<7?"amanhecer":h>=7&&h<12?"manha":h>=12&&h<17?"tarde":h>=17&&h<20?"entardecer":"noite"}
function clockText(){const h=String(Math.floor(state.minutosDia/60)).padStart(2,"0"),m=String(state.minutosDia%60).padStart(2,"0");return h+":"+m}
function advanceMinutes(amount=30){let total=state.minutosDia+amount;while(total>=1440){total-=1440;state.dia++}while(total<0){total+=1440;state.dia=Math.max(1,state.dia-1)}state.minutosDia=total;state.periodo=periodFromMinutes(total);renderHeader();save(true)}
function save(silent=false){try{localStorage.setItem(KEY,JSON.stringify(state));if(!silent)toast("Jogo salvo neste dispositivo.")}catch(e){toast("Falha ao salvar: "+e.message)}}
function toast(t){const el=$("toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2100)}
function current(){return LOCAIS[state.localAtual]}
function stage(id){const a=state.memoria[id]?.afinidade??0;return a< -20?"Rival":a<30?"Estranho":a<60?"Conhecido":"Aliado"}
function addChat(type,text,npc=null){state.chat.push({type,text,npc});renderChat();save(true)}
function renderChat(){const box=$("chat");box.innerHTML="";state.chat.forEach(m=>{const el=document.createElement("div");el.className="bubble "+m.type;if(m.type==="npc"){const n=NPCS[m.npc]||{};el.innerHTML='<div class="npc-line"><img class="portrait-slot portrait-img" src="'+esc(n.retrato||"img/npcs/brogar.jpg")+'" alt="'+esc(n.nome||"NPC")+'" onerror="this.outerHTML=\'<span class=&quot;portrait-slot&quot;>✦</span>\'"><b>'+esc(n.nome||"NPC")+'</b></div>'+esc(m.text)}else el.textContent=m.text;box.append(el)});box.scrollTop=box.scrollHeight}
function typeLine(text,type="narrator",npc=null){typingQueue.push({text,type,npc});runTypingQueue()}
function runTypingQueue(){if(typingBusy||!typingQueue.length)return;typingBusy=true;const item=typingQueue.shift(),{text,type,npc}=item,chat=$("chat"),el=document.createElement("div");el.className="bubble "+type;let head="";if(type==="npc"){const n=NPCS[npc]||{};head='<div class="npc-line"><img class="portrait-slot portrait-img" src="'+esc(n.retrato||"img/npcs/brogar.jpg")+'" alt="'+esc(n.nome||"NPC")+'"><b>'+esc(n.nome||"NPC")+'</b></div>'}el.innerHTML=head+'<span class="typing"></span>';chat.append(el);const target=el.querySelector(".typing");let i=0,done=false;const finish=()=>{if(done)return;done=true;clearTimeout(typingTimer);target.textContent=text;state.chat.push(item);save(true);chat.scrollTop=chat.scrollHeight;typingBusy=false;runTypingQueue()};const step=()=>{if(!el.isConnected){typingBusy=false;return}if(i<text.length){target.textContent+=text[i++];chat.scrollTop=chat.scrollHeight;typingTimer=setTimeout(step,Math.max(8,Number(localStorage.getItem("lith_text_speed")||22)))}else finish()};el.addEventListener("click",finish);step()}
function renderHeader(){const l=current();$("placeName").textContent=l.nome;$("periodLabel").textContent=PERIOD_LABEL[state.periodo]+" · Dia "+state.dia+" · "+clockText();$("locationIcon").textContent=ICON[l.tipo]||"⌖";const notice=$opt("localNotice");if(notice)notice.hidden=!state.localNovidade;$("sceneTitle").textContent=l.nome.toUpperCase();$("sceneArt").dataset.type=l.tipo;const subtitle=$opt("sceneSubtitle");if(subtitle)subtitle.textContent=l.reino?("ARREDORES DE "+l.reino.toUpperCase()):l.nome.toUpperCase();const img=$("sceneImage");if(l.imagem){img.hidden=false;img.src=l.imagem;img.alt="Ilustração de "+l.nome;img.onerror=()=>img.classList.add("image-fallback");img.onload=()=>img.classList.remove("image-fallback")}else{img.hidden=true;img.removeAttribute("src")} $("localPanelTitle").textContent=(ICON[l.tipo]||"✦")+" "+l.tipo.toUpperCase()}
function moveTime(n=1){advanceMinutes(30*Math.max(1,Number(n)||1))}
function addEvent(npc,id,text){const m=state.memoria[npc];if(m)m.eventos.push({id,dia:state.dia,text})}
function changeAffinity(npc,delta){const m=state.memoria[npc];if(m){m.afinidade=Math.max(-100,Math.min(100,m.afinidade+delta));m.estagio=stage(npc)}}
function addItem(id,n){let it=state.inventario.find(x=>x.id===id);if(!it&&n>0)state.inventario.push(it={id,quantidade:0});if(it){it.quantidade+=n;if(it.quantidade<=0)state.inventario=state.inventario.filter(x=>x.id!==id)}}
function apply(e){switch(e.tipo){case"mudarAfinidade":changeAffinity(e.npc,e.valor);addChat("system",NPCS[e.npc].nome+" agora considera você: "+stage(e.npc)+".");break;case"registrarEvento":addEvent(e.npc,e.id,e.texto);break;case"mudarOuro":state.ouro+=e.valor;break;case"darItem":addItem(e.id,1);break;case"tirarItem":addItem(e.id,-1);break;case"avancarTempo":moveTime(e.valor);break;case"irPara":goTo(e.localId);break;case"iniciarMissao":acceptQuest(e.id);break;case"aprenderHabilidade":learnAbility(e);break;case"xpHabilidade":gainAbilityXP(e.id,e.valor||1);break}}
function goTo(id){if(!LOCAIS[id])return;if(id!==state.localAtual&&state.exploracao)state.exploracao.localVasculhado=null;state.localAtual=id;state.mapPosicao=null;state.localNovidade=true;renderHeader();renderLocation();addChat("system","Você chegou a "+current().nome+".");addChat("narrator",current().descricao);renderCharacter();save(true)}
function choices(items){const box=$("choices");box.innerHTML="";items.forEach(c=>{const b=document.createElement("button");b.className="choice";b.textContent=c.texto;b.onclick=()=>{if(c.action){resolveOpeningAction(c.action);return}if(c.efeitos)c.efeitos.forEach(apply);if(c.vaiPara)goTo(c.vaiPara);if(c.fala)typeLine(c.fala,c.tipo||"narrator",c.npc);if(c.cena)playScene(c.cena);if(c.open)localDrawer(c.open);renderCharacter();save(true)};box.append(b)})}
function playScene(id){const c=CENAS[id];if(!c){diagnostic("../data/cenas.js","Cena não encontrada: "+id);return}const affinity=state.memoria.brogar?.afinidade??0;const variation=affinity>=60?NPCS.brogar.falas.alto:affinity>=30?NPCS.brogar.falas.medio:NPCS.brogar.falas.baixo;typeLine(c.falas[0].texto,"narrator");typeLine(variation,"npc","brogar");choices(c.escolhas)}
function talk(id){const n=NPCS[id],m=state.memoria[id];if(!n||!m)return;let text=n.falas[m.afinidade>=60?"alto":m.afinidade>=30?"medio":"baixo"];const previous=m.eventos.at(-1);if(previous?.id==="vendeu_item")text+=" E ainda me lembro daquela venda que fizemos no dia "+previous.dia+".";typeLine(text,"npc",id);choices([{texto:"Continuar conversa",efeitos:[{tipo:"mudarAfinidade",npc:id,valor:1},{tipo:"avancarTempo",valor:1}],fala:"A conversa segue por alguns instantes."},{texto:"Perguntar sobre rumores",efeitos:[{tipo:"registrarEvento",npc:id,id:"perguntou_rumores",texto:"Você perguntou sobre rumores."},{tipo:"avancarTempo",valor:1}],fala:"Brogar pensa por um instante, mas volta a atenção para a forja."},{texto:"Encerrar conversa",fala:"Você encerra a conversa."}])}
function learnAbility(data){const id=String(data.id||data.nome||"").trim();if(!id)return;state.habilidades=Array.isArray(state.habilidades)?state.habilidades:[];let skill=state.habilidades.find(x=>x.id===id||x.nome===id);if(skill){if(data.descricao)skill.descricao=data.descricao;if(data.efeito)skill.efeito=data.efeito;save(true);renderCharacter();return}skill={id,nome:String(data.nome||id),descricao:String(data.descricao||"Uma nova habilidade aprendida."),tipo:String(data.tipo||"Técnica"),efeito:String(data.efeito||""),nivel:1,xp:0,xpProximo:100,proximo:String(data.proximo||"Alcance 100 XP para evoluir.")};state.habilidades.push(skill);addChat("system","Nova habilidade aprendida: "+skill.nome+". Ela agora aparece na ficha do personagem.");save(true);renderCharacter()}
function gainAbilityXP(id,amount=1){const skill=(state.habilidades||[]).find(x=>x.id===id||x.nome===id);if(!skill)return;let gained=Math.max(0,Math.floor(Number(amount)||0));if(!gained)return;skill.xp=(Number(skill.xp)||0)+gained;let levels=0;while(skill.xp>=Math.max(50,Number(skill.xpProximo)||100)){skill.xp-=Math.max(50,Number(skill.xpProximo)||100);skill.nivel=(Number(skill.nivel)||1)+1;skill.xpProximo=100+(skill.nivel-1)*50;levels++}if(levels)addChat("system",skill.nome+" evoluiu para o nível "+skill.nivel+"!");save(true);renderCharacter()}
function radar(a){const keys=["forca","habilidade","vitalidade","inteligencia","sabedoria","sorte"],vals=keys.map(k=>Math.max(0,Math.min(15,Number(a[k]||0)))),points=vals.map((v,i)=>{const ang=-Math.PI/2+i*Math.PI/3,r=62*v/15;return (90+Math.cos(ang)*r)+","+(85+Math.sin(ang)*r)}).join(" ");return '<svg class="radar" viewBox="0 0 180 170" role="img" aria-label="Radar de atributos"><polygon points="90,20 146,52 146,118 90,150 34,118 34,52" fill="none" stroke="#ffffff44"/><polygon points="'+points+'" fill="#e9c46a33" stroke="#e9c46a" stroke-width="2"/></svg>'}
function itemArt(id,fallback="✦"){const index=ITEM_ART[id];if(index===undefined)return '<div class="slot-art item-art">'+esc(fallback)+'</div>';return '<div class="slot-art item-art item-art-sprite" role="img" aria-label="'+esc(ITENS?.[id]?.nome||id)+'" style="--ix:'+(index%4)+';--iy:'+Math.floor(index/4)+'"></div>'}

const BAG_COLS=6,BAG_ROWS=5;
function bagSize(id){return ({espada_curta:[1,3],machado_mao:[1,2],gibao_couro:[2,2],pocao_pequena:[1,1],erva_medicinal:[1,1],cogumelo_lunar:[1,1],raiz_antiga:[1,1],resina_arvore:[1,1]})[id]||[1,1]}
function bagFits(x,y,w,h){if(x<0||y<0||x+w>BAG_COLS||y+h>BAG_ROWS)return false;return !(state.mochilaGrade||[]).some(p=>x<p.x+p.w&&x+w>p.x&&y<p.y+p.h&&y+h>p.y)}
function ensureBagGrid(){state.mochilaGrade=Array.isArray(state.mochilaGrade)?state.mochilaGrade:[];const placed=new Set(state.mochilaGrade.map(x=>x.itemId));for(const entry of(state.inventario||[])){if(placed.has(entry.id))continue;const [w,h]=bagSize(entry.id);let spot=null;for(let y=0;y<=BAG_ROWS-h&&!spot;y++)for(let x=0;x<=BAG_COLS-w&&!spot;x++)if(bagFits(x,y,w,h))spot={x,y};if(spot){state.mochilaGrade.push({uid:"bag-"+entry.id,itemId:entry.id,x:spot.x,y:spot.y,w,h,quantidade:Number(entry.quantidade)||1});placed.add(entry.id)}}state.mochilaGrade=state.mochilaGrade.filter(x=>(state.inventario||[]).some(i=>i.id===x.itemId));for(const p of state.mochilaGrade){const e=state.inventario.find(i=>i.id===p.itemId);if(e)p.quantidade=Number(e.quantidade)||1}}
function renderBagGrid(){ensureBagGrid();let out='<div class="backpack-board" aria-label="Mochila em grade">';for(let y=0;y<BAG_ROWS;y++)for(let x=0;x<BAG_COLS;x++){const p=state.mochilaGrade.find(v=>x>=v.x&&x<v.x+v.w&&y>=v.y&&y<v.y+v.h);if(p&&x===p.x&&y===p.y){const it=ITENS[p.itemId];out+='<div class="bag-cell bag-occupied" data-bag-item="'+esc(p.uid)+'" style="grid-column:'+(p.x+1)+' / span '+p.w+';grid-row:'+(p.y+1)+' / span '+p.h+'" title="'+esc(it?.nome||p.itemId)+'"><div class="bag-piece">'+itemArt(p.itemId)+'<b>'+esc(it?.nome||p.itemId)+'</b>'+(p.quantidade>1?'<small>×'+p.quantidade+'</small>':'')+'</div></div>'}else if(!p)out+='<button type="button" class="bag-cell bag-empty" data-bag-cell="'+x+','+y+'" style="grid-column:'+(x+1)+';grid-row:'+(y+1)+'" aria-label="Espaço vazio"></button>'}return out+'</div><div class="bag-inventory-trash" id="bagInventoryTrash" role="button" tabindex="0">🗑 <b>Lixeira</b><small>Toque em um item e depois aqui para descartar</small></div><p class="bag-hint">Toque em um item para selecioná-lo. Arraste ou toque no espaço de destino para mover.</p>'}
function bagGridMetrics(grid){
 const cs=getComputedStyle(grid),cols=cs.gridTemplateColumns.split(" ").map(parseFloat),rows=cs.gridTemplateRows.split(" ").map(parseFloat),gapX=parseFloat(cs.columnGap)||0,gapY=parseFloat(cs.rowGap)||0;
 return {cols,rows,gapX,gapY,left:grid.getBoundingClientRect().left+(parseFloat(cs.borderLeftWidth)||0)+(parseFloat(cs.paddingLeft)||0),top:grid.getBoundingClientRect().top+(parseFloat(cs.borderTopWidth)||0)+(parseFloat(cs.paddingTop)||0)}
}
function bagGridPoint(grid,cx,cy){
 const m=bagGridMetrics(grid),r=grid.getBoundingClientRect();let x=cx-m.left,y=cy-m.top,col=-1,row=-1,pos=0;
 for(let i=0;i<m.cols.length;i++){if(x>=pos&&x<pos+m.cols[i]){col=i;break}pos+=m.cols[i]+m.gapX}
 pos=0;for(let i=0;i<m.rows.length;i++){if(y>=pos&&y<pos+m.rows[i]){row=i;break}pos+=m.rows[i]+m.gapY}
 return {col,row,inside:cx>=r.left&&cx<=r.right&&cy>=r.top&&cy<=r.bottom,m}
}
function createBagDragGhost(itemId,w,h,grid){
 const m=bagGridMetrics(grid),ghost=document.createElement("div"),name=ITENS[itemId]?.nome||itemId;
 const width=m.cols.slice(0,w).reduce((a,b)=>a+b,0)+m.gapX*Math.max(0,w-1),height=m.rows.slice(0,h).reduce((a,b)=>a+b,0)+m.gapY*Math.max(0,h-1);
 ghost.className="bag-drag-ghost";ghost.dataset.item=itemId;ghost.style.width=width+"px";ghost.style.height=height+"px";
 ghost.innerHTML='<div class="bag-drag-art">'+itemArt(itemId)+'</div><b>'+esc(name)+'</b>';
 document.body.append(ghost);return ghost
}
function positionBagDragGhost(ghost,x,y){ghost.style.left=x+"px";ghost.style.top=y+"px"}
function bindBagInventoryControls(content){
 const grid=content.querySelector(".backpack-board"),trash=content.querySelector("#bagInventoryTrash");if(!grid)return;
 let selected=null,drag=null;const hint=content.querySelector(".bag-hint");
 const select=id=>{selected=id;grid.querySelectorAll(".bag-occupied").forEach(el=>el.classList.toggle("bag-selected",el.dataset.bagItem===id));if(hint)hint.textContent=id?"Segurando item: arraste e solte na posição desejada.":"Toque em um item para selecioná-lo."};
 const move=(id,x,y)=>{const p=state.mochilaGrade.find(v=>v.uid===id);if(!p)return;const original=state.mochilaGrade;state.mochilaGrade=original.filter(v=>v.uid!==id);const ok=bagFits(x,y,p.w,p.h);state.mochilaGrade=original;if(!ok){toast("Esse espaço está ocupado ou não comporta o formato do item.");return false}p.x=x;p.y=y;save(true);renderCharacter();return true};
 const discard=id=>{const p=state.mochilaGrade.find(v=>v.uid===id);if(!p)return;state.mochilaGrade=state.mochilaGrade.filter(v=>v.uid!==id);addItem(p.itemId,-(Number(p.quantidade)||1));save(true);renderCharacter();toast((ITENS[p.itemId]?.nome||"Item")+" descartado.")};
 grid.addEventListener("click",e=>{const item=e.target.closest("[data-bag-item]"),cell=e.target.closest("[data-bag-cell]");if(item){select(item.dataset.bagItem);return}if(cell&&selected){const [x,y]=cell.dataset.bagCell.split(",").map(Number);if(move(selected,x,y))select(null)}});
 grid.addEventListener("pointerdown",e=>{
  const item=e.target.closest("[data-bag-item]");if(!item)return;
  const p=state.mochilaGrade.find(v=>v.uid===item.dataset.bagItem);if(!p)return;
  drag={id:p.uid,itemId:p.itemId,w:p.w,h:p.h,pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,moved:false,ghost:createBagDragGhost(p.itemId,p.w,p.h,grid)};
  item.classList.add("bag-drag-source");select(p.uid);positionBagDragGhost(drag.ghost,e.clientX,e.clientY);try{item.setPointerCapture(e.pointerId)}catch(_){}
  e.preventDefault()
 });
 const onMove=e=>{
  if(!drag||e.pointerId!==drag.pointerId)return;
  if(Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)>5)drag.moved=true;
  positionBagDragGhost(drag.ghost,e.clientX,e.clientY);
  const pt=bagGridPoint(grid,e.clientX,e.clientY),x=pt.col-Math.floor(drag.w/2),y=pt.row-Math.floor(drag.h/2);
  const old=state.mochilaGrade;state.mochilaGrade=old.filter(v=>v.uid!==drag.id);const valid=pt.inside&&pt.col>=0&&pt.row>=0&&bagFits(x,y,drag.w,drag.h);state.mochilaGrade=old;
  drag.ghost.classList.toggle("bag-drag-valid",valid);drag.ghost.classList.toggle("bag-drag-invalid",!valid);
  grid.querySelectorAll(".bag-drop-target").forEach(n=>n.classList.remove("bag-drop-target"));
  const origin=grid.querySelector('[data-bag-cell="'+x+','+y+'"]');if(origin&&valid)origin.classList.add("bag-drop-target")
 };
 const onUp=e=>{
  if(!drag||e.pointerId!==drag.pointerId)return;const d=drag;drag=null;d.ghost.remove();grid.querySelectorAll(".bag-drag-source,.bag-drop-target").forEach(n=>n.classList.remove("bag-drag-source","bag-drop-target"));
  const target=document.elementFromPoint(e.clientX,e.clientY);
  if(target?.closest("#bagInventoryTrash")){discard(d.id);select(null);return}
  if(d.moved){const pt=bagGridPoint(grid,e.clientX,e.clientY),x=pt.col-Math.floor(d.w/2),y=pt.row-Math.floor(d.h/2);if(pt.inside&&pt.col>=0&&pt.row>=0&&move(d.id,x,y))select(null)}
 };
 document.addEventListener("pointermove",onMove);document.addEventListener("pointerup",onUp);document.addEventListener("pointercancel",onUp);
 if(trash){trash.addEventListener("click",()=>{if(selected){discard(selected);select(null)}else toast("Selecione primeiro um item.")});trash.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&selected){e.preventDefault();discard(selected);select(null)}})}
}
function showLootDrop(uid){const found=(state.exploracao?.achados||[]).find(x=>x.uid===uid);if(!found||!ITENS[found.itemId])return;document.getElementById("lootDropOverlay")?.remove();const it=ITENS[found.itemId],overlay=document.createElement("section");overlay.id="lootDropOverlay";overlay.className="loot-drop-overlay";overlay.innerHTML='<div class="loot-white-burst"></div><div class="loot-drop-card"><div class="loot-drop-kicker">✦ ITEM ENCONTRADO</div><div class="loot-drop-art">'+itemArt(found.itemId)+'</div><h3>'+esc(it.nome)+'</h3><p>'+esc(found.description||it.arte||it.bonus||"Um item encontrado durante a jornada.")+'</p><div class="loot-drop-quantity">×'+Math.max(1,Number(found.quantidade)||1)+'</div><div class="loot-drop-actions"><button type="button" class="loot-pick-btn" id="lootPickBtn">Pegar item</button><button type="button" class="loot-leave-btn" id="lootLeaveBtn">Deixar no local</button></div></div>';document.body.append(overlay);overlay.querySelector("#lootPickBtn").onclick=()=>openLootBag(uid);overlay.querySelector("#lootLeaveBtn").onclick=()=>overlay.remove()}
function openLootBag(uid){const found=(state.exploracao?.achados||[]).find(x=>x.uid===uid);if(!found)return;document.getElementById("lootDropOverlay")?.remove();document.getElementById("lootBagOverlay")?.remove();ensureBagGrid();const it=ITENS[found.itemId],[w,h]=bagSize(found.itemId),qty=Math.max(1,Number(found.quantidade)||1),overlay=document.createElement("section");overlay.id="lootBagOverlay";overlay.className="loot-bag-overlay";overlay.innerHTML='<div class="loot-bag-panel"><header><div><small>ORGANIZAÇÃO DE INVENTÁRIO</small><h2>🎒 Sua mochila</h2></div><button type="button" id="lootBagClose">✕</button></header><div class="loot-incoming"><div class="loot-incoming-label">ITEM PARA GUARDAR</div><div class="loot-incoming-card" id="lootIncoming" draggable="true">'+itemArt(found.itemId)+'<span><b>'+esc(it.nome)+'</b><small>×'+qty+' · ocupa '+w+'×'+h+'</small></span></div><p>Arraste para um espaço livre ou toque em um quadrado válido.</p></div><div class="loot-grid-wrap"><div class="loot-grid-title"><b>MOCHILA · 6 × 5</b><span id="lootSpaceCount"></span></div><div class="backpack-board loot-placement-grid" id="lootPlacementGrid">'+Array.from({length:BAG_ROWS},(_,y)=>Array.from({length:BAG_COLS},(_,x)=>'<button type="button" class="bag-cell bag-empty" data-cell="'+x+','+y+'"></button>').join("")).join("")+'</div></div><div class="loot-bag-bottom"><div class="loot-trash" id="lootTrash"><span>🗑</span><b>Lixeira</b><small>Arraste aqui para descartar</small></div><button type="button" class="loot-cancel-btn" id="lootCancel">Cancelar</button></div><p class="loot-bag-note" id="lootBagNote">O item só entra no inventário depois de encaixado.</p></div>';document.body.append(overlay);const grid=overlay.querySelector("#lootPlacementGrid"),incoming=overlay.querySelector("#lootIncoming"),note=overlay.querySelector("#lootBagNote"),trash=overlay.querySelector("#lootTrash");let selected=true;const paint=()=>{grid.querySelectorAll(".bag-cell").forEach(cell=>{const [x,y]=cell.dataset.cell.split(",").map(Number),ok=bagFits(x,y,w,h);cell.classList.toggle("bag-valid",ok);cell.classList.toggle("bag-invalid",!ok)});const used=state.mochilaGrade.reduce((n,p)=>n+p.w*p.h,0);overlay.querySelector("#lootSpaceCount").textContent=(BAG_COLS*BAG_ROWS-used)+" espaços livres"};const place=(x,y)=>{if(!selected)return;const stack=state.mochilaGrade.find(p=>p.itemId===found.itemId);if(stack){const inv=state.inventario.find(i=>i.id===found.itemId);if(inv)inv.quantidade+=qty;stack.quantidade=(stack.quantidade||0)+qty}else{if(!bagFits(x,y,w,h)){note.textContent="Esse espaço não comporta o item. Escolha outra posição.";return}state.mochilaGrade.push({uid:"bag-"+found.uid,itemId:found.itemId,x,y,w,h,quantidade:qty});addItem(found.itemId,qty)}if(found.missionId){const p=state.missaoProgresso[found.missionId]||(state.missaoProgresso[found.missionId]={tentativas:0,ervas:0,pistas:0,alvoEncontrado:false});p.ervas=Math.min(5,(Number(p.ervas)||0)+qty);toast(it.nome+" guardado · missão "+p.ervas+"/5")}else toast(it.nome+" ×"+qty+" guardado na mochila.");state.exploracao.achados=state.exploracao.achados.filter(x=>x.uid!==uid);selected=false;overlay.remove();renderLocation();renderCharacter();save(true)};grid.querySelectorAll("[data-cell]").forEach(cell=>{cell.onclick=()=>{const [x,y]=cell.dataset.cell.split(",").map(Number);place(x,y)};cell.ondragover=e=>{e.preventDefault();cell.classList.add("bag-drop-hover")};cell.ondragleave=()=>cell.classList.remove("bag-drop-hover");cell.ondrop=e=>{e.preventDefault();const [x,y]=cell.dataset.cell.split(",").map(Number);place(x,y)}});incoming.ondragstart=e=>{e.dataTransfer?.setData("text/plain",uid)};let incomingPointer=null;incoming.addEventListener("pointerdown",e=>{incomingPointer={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,moved:false,ghost:createBagDragGhost(found.itemId,w,h,grid)};positionBagDragGhost(incomingPointer.ghost,e.clientX,e.clientY);try{incoming.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});const incomingMove=e=>{if(!incomingPointer||e.pointerId!==incomingPointer.pointerId)return;if(Math.hypot(e.clientX-incomingPointer.startX,e.clientY-incomingPointer.startY)>5)incomingPointer.moved=true;positionBagDragGhost(incomingPointer.ghost,e.clientX,e.clientY);const pt=bagGridPoint(grid,e.clientX,e.clientY),x=pt.col-Math.floor(w/2),y=pt.row-Math.floor(h/2),old=state.mochilaGrade;state.mochilaGrade=old.filter(p=>p.itemId!==found.itemId);const valid=pt.inside&&pt.col>=0&&pt.row>=0&&bagFits(x,y,w,h);state.mochilaGrade=old;incomingPointer.ghost.classList.toggle("bag-drag-valid",valid);incomingPointer.ghost.classList.toggle("bag-drag-invalid",!valid)};const incomingUp=e=>{if(!incomingPointer||e.pointerId!==incomingPointer.pointerId)return;const d=incomingPointer;incomingPointer=null;d.ghost.remove();if(!d.moved)return;const pt=bagGridPoint(grid,e.clientX,e.clientY),x=pt.col-Math.floor(w/2),y=pt.row-Math.floor(h/2);if(pt.inside&&pt.col>=0&&pt.row>=0)place(x,y)};document.addEventListener("pointermove",incomingMove);document.addEventListener("pointerup",incomingUp);document.addEventListener("pointercancel",incomingUp);trash.ondragover=e=>{e.preventDefault();trash.classList.add("is-hover")};trash.ondragleave=()=>trash.classList.remove("is-hover");trash.ondrop=e=>{e.preventDefault();discard()};function discard(){if(!selected)return;state.exploracao.achados=state.exploracao.achados.filter(x=>x.uid!==uid);selected=false;overlay.remove();toast(it.nome+" descartado.");renderLocation();save(true)}trash.onclick=discard;const close=()=>{overlay.remove();showLootDrop(uid)};overlay.querySelector("#lootBagClose").onclick=close;overlay.querySelector("#lootCancel").onclick=close;paint()}

function renderCharacter(){const c=state.personagem||{},attrs=c.attributes||{},content=$("characterContent");if(charTab==="status"){const hp=Math.max(0,Math.min(100,state.pv/state.pvMax*100)),xp=Math.max(0,Math.min(100,state.xp));content.innerHTML='<div class="profile-card character-profile"><div class="profile-head"><div class="profile-crest">✦</div><div class="profile-identity"><h3>'+esc(c.characterName||"Aventureiro")+'</h3><div class="identity-line">'+esc(c.raceName||"Raça não definida")+' · '+esc(c.realmName||"Reino não definido")+'</div></div><span class="profile-tag">AVENTUREIRO</span></div><div class="profile-vitals"><div class="vital-line"><div class="vital-label"><span>VIDA</span><b>'+state.pv+' / '+state.pvMax+'</b></div><div class="meter hp"><span style="width:'+hp+'%"></span></div></div><div class="vital-line"><div class="vital-label"><span>EXPERIÊNCIA</span><b>'+state.xp+' / 100</b></div><div class="meter xp"><span style="width:'+xp+'%"></span></div></div></div><div class="profile-wallet"><span>TESOURO</span><b>◈ '+state.ouro+' ouro</b></div></div><div class="section-title">ATRIBUTOS DO AVENTUREIRO</div><div class="stats-grid">'+[["Força","forca","⚔"],["Habilidade","habilidade","✧"],["Vitalidade","vitalidade","♥"],["Inteligência","inteligencia","◇"],["Sabedoria","sabedoria","☼"],["Sorte","sorte","♧"]].map(([n,k,ic])=>'<div class="stat-cell"><span class="stat-glyph">'+ic+'</span><b>'+Number(attrs[k]||0)+'</b><small>'+n+'</small></div>').join("")+'</div>'}else if(charTab==="skills"){const skills=Array.isArray(state.habilidades)?state.habilidades:[];content.innerHTML='<div class="section-title">HABILIDADES DO PERSONAGEM</div><p class="skills-intro">Técnicas, talentos e poderes aprendidos durante sua jornada. Cada habilidade evolui com o uso.</p>'+(skills.length?'<div class="skills-list">'+skills.map(skill=>{const level=Math.max(1,Number(skill.nivel)||1),xp=Math.max(0,Number(skill.xp)||0),next=Math.max(50,Number(skill.xpProximo)||100),pct=Math.max(0,Math.min(100,xp/next*100));return '<article class="skill-card"><div class="skill-card-head"><span class="skill-sigil">✦</span><div class="skill-card-title"><b>'+esc(skill.nome||"Habilidade")+'</b><small>'+esc(skill.tipo||"Técnica")+' · Nível '+level+'</small></div></div><p>'+esc(skill.descricao||"Uma habilidade ainda sem descrição.")+'</p>'+(skill.efeito?'<div class="skill-effect"><b>Efeito</b><span>'+esc(skill.efeito)+'</span></div>':'')+'<div class="skill-xp-head"><span>Experiência da habilidade</span><b>'+xp+' / '+next+' XP</b></div><div class="skill-xp-meter"><span style="width:'+pct+'%"></span></div><small class="skill-next">'+(skill.proximo?esc(skill.proximo):"Continue usando esta habilidade para dominá-la.")+'</small></article>'}).join("")+'</div>':'<div class="skills-empty"><span>✧</span><b>Nenhuma habilidade aprendida</b><p>Novas técnicas, magias e talentos aparecerão aqui quando forem descobertos ou ensinados.</p></div>')}else if(charTab==="bag"){content.innerHTML='<div class="inventory-heading"><div><div class="section-title">MOCHILA</div><small>'+state.inventario.reduce((n,x)=>n+Number(x.quantidade||0),0)+' itens guardados</small></div><span class="inventory-emblem">▣</span></div>'+renderBagGrid();bindBagInventoryControls(content)}else if(charTab==="gear"){const slots=[{id:"Arma",label:"Arma",icon:"⚔",side:"left"},{id:"Capacete",label:"Capacete",icon:"⛑",side:"left"},{id:"Peitoral",label:"Peitoral",icon:"🛡",side:"left"},{id:"Anel",label:"Anel",icon:"◇",side:"right"},{id:"Colar",label:"Colar",icon:"◈",side:"right"},{id:"Calça",label:"Calça",icon:"♜",side:"right"},{id:"Bota",label:"Bota",icon:"♟",side:"right"}];const slotCard=slot=>{const raw=state.equipamento[slot.id]||"";const item=ITENS[raw]||Object.values(ITENS).find(x=>x.nome===raw);return '<button type="button" class="gear-slot '+(item?'is-equipped':'is-empty')+'" data-gear-slot="'+slot.id+'"><span class="gear-slot-icon">'+(item?itemArt(item.id):'<span>'+slot.icon+'</span>')+'</span><span class="gear-slot-copy"><b>'+slot.label+'</b><small>'+(item?esc(item.nome):'Espaço vazio')+'</small></span><span class="gear-slot-mark">'+(item?'EQUIPADO':'+')+'</span></button>'};content.innerHTML='<div class="section-title">EQUIPAMENTO</div><p class="gear-intro">Selecione um espaço para equipar um item compatível da mochila.</p><div class="gear-layout"><div class="gear-side gear-left">'+slots.filter(x=>x.side==="left").map(slotCard).join("")+'</div><div class="gear-avatar" aria-label="Silhueta do aventureiro"><div class="avatar-shadow"><i class="avatar-head"></i><i class="avatar-body"></i><i class="avatar-arm left"></i><i class="avatar-arm right"></i><i class="avatar-leg left"></i><i class="avatar-leg right"></i></div><span>AVENTUREIRO</span></div><div class="gear-side gear-right">'+slots.filter(x=>x.side==="right").map(slotCard).join("")+'</div></div><div id="gearPicker" class="gear-picker" hidden></div>';content.querySelectorAll("[data-gear-slot]").forEach(b=>b.onclick=()=>openGearPicker(b.dataset.gearSlot));}else if(charTab==="quests"){content.innerHTML='<div class="section-title">MISSÕES ATIVAS</div>'+(state.missoes.ativas.length?state.missoes.ativas.map(id=>'<div class="quest-row"><b>'+esc(QUESTS[id]?.nome||id)+'</b><p>'+esc(QUESTS[id]?.descricao||"")+'</p></div>').join(""):'<p class="muted">Nada aqui ainda.</p>')+'<div class="section-title">CONCLUÍDAS</div>'+(state.missoes.concluidas.length?state.missoes.concluidas.map(id=>'<div class="quest-row">'+esc(QUESTS[id]?.nome||id)+'</div>').join(""):'<p class="muted">Nada aqui ainda.</p>')}else{const ids=Object.keys(state.memoria).filter(id=>state.memoria[id].eventos.length||NPCS[id]);content.innerHTML='<div class="section-title">RELAÇÕES</div>'+(ids.length?ids.map(id=>{const n=NPCS[id],m=state.memoria[id];return '<div class="person-row"><div class="slot-art">✦</div><div class="row-copy"><b>'+esc(n.nome)+' · '+stage(id)+'</b><small>'+m.afinidade+' afinidade</small><div class="affinity"><span style="width:'+Math.max(0,Math.min(100,m.afinidade))+'%"></span></div></div></div>'}).join(""):'<p class="muted">Nada aqui ainda.</p>')}}const GEAR_SLOTS=["Arma","Capacete","Peitoral","Anel","Colar","Calça","Bota"];
function itemFitsSlot(item,slot){if(!item)return false;const raw=String(item.slot||"").toLowerCase();if(slot==="Arma")return raw==="arma";if(slot==="Peitoral")return raw==="armadura"||raw==="peitoral";return raw===slot.toLowerCase()}
function openGearPicker(slot){const picker=$opt("gearPicker");if(!picker)return;const candidates=state.inventario.filter(entry=>Number(entry.quantidade)>0&&itemFitsSlot(ITENS[entry.id],slot));picker.hidden=false;const currentId=state.equipamento[slot];picker.innerHTML='<div class="gear-picker-head"><b>Equipar · '+esc(slot)+'</b><button type="button" class="mini-btn" id="closeGearPicker">Fechar</button></div>'+(currentId?'<button type="button" class="gear-remove-btn" id="removeGearItem">Remover equipamento atual</button>':'')+(candidates.length?'<div class="gear-picker-list">'+candidates.map(entry=>{const it=ITENS[entry.id];return '<button type="button" class="gear-choice" data-equip-item="'+esc(entry.id)+'">'+itemArt(entry.id)+'<span><b>'+esc(it.nome)+'</b><small>'+esc(it.bonus||it.arte||"Equipamento")+' · ×'+entry.quantidade+'</small></span><strong>Equipar</strong></button>'}).join("")+'</div>':'<p class="muted gear-no-items">Você não tem itens compatíveis com este espaço na mochila.</p>');const close=$opt("closeGearPicker");if(close)close.onclick=()=>{picker.hidden=true};const remove=$opt("removeGearItem");if(remove)remove.onclick=()=>unequipGearItem(slot);picker.querySelectorAll("[data-equip-item]").forEach(b=>b.onclick=()=>equipGearItem(slot,b.dataset.equipItem))}
function equipGearItem(slot,id){const item=ITENS[id],entry=state.inventario.find(x=>x.id===id&&Number(x.quantidade)>0);if(!GEAR_SLOTS.includes(slot)||!itemFitsSlot(item,slot)||!entry)return toast("Este item não pode ser equipado nesse espaço.");const old=state.equipamento[slot];if(old){const oldId=ITENS[old]?old:Object.values(ITENS).find(x=>x.nome===old)?.id;if(oldId)addItem(oldId,1)}addItem(id,-1);state.equipamento[slot]=id;const picker=$opt("gearPicker");if(picker)picker.hidden=true;addChat("system",item.nome+" equipado em "+slot+".");renderCharacter();save(true)}
function unequipGearItem(slot){const id=state.equipamento[slot];if(!id)return;const item=ITENS[id]||Object.values(ITENS).find(x=>x.nome===id);if(item)addItem(item.id,1);delete state.equipamento[slot];addChat("system",(item?.nome||"Equipamento")+" removido de "+slot+".");renderCharacter();save(true)}
function itemRow(id,q){const it=ITENS[id];if(!it)return '<div class="item-row">Item desconhecido ×'+q+'</div>';return '<div class="item-row inventory-item">'+itemArt(id)+'<div class="row-copy"><b>'+esc(it.nome)+' ×'+q+'</b><small>'+esc(it.bonus)+'</small></div><button class="mini-btn" data-detail="'+id+'">Detalhes</button></div>'}
function priceFor(it){const aff=state.memoria.brogar?.afinidade||0,rep=state.reputacao[current().reino]||0;return Math.max(1,Math.round(it.preco*(1-Math.min(.15,Math.max(0,aff)/500)-Math.max(0,rep)*.01)))}

let explorationAnimationTimer=null;
function rollD20(){return Math.floor(Math.random()*20)+1}
function pickExplorationEncounter(){const pool=EXPLORACAO.encontros||[];if(!pool.length)return null;const total=pool.reduce((n,x)=>n+Math.max(1,Number(x.peso)||1),0);let roll=Math.random()*total;for(const entry of pool){roll-=Math.max(1,Number(entry.peso)||1);if(roll<0)return entry}return pool[pool.length-1]}
function renderForestExploration(){
 const cfg=EXPLORACAO,used=state.exploracao?.localVasculhado===state.localAtual,last=state.exploracao?.ultimo?.local===state.localAtual?state.exploracao.ultimo:null;
 let out='<div class="forest-explore-head"><div><div class="section-title">EXPLORAÇÃO</div><p>'+(used?'Você já vasculhou este trecho. Procure em outra região para fazer uma nova busca.':'Vasculhe a mata com atenção; os recursos encontrados dependem do terreno e da sorte.')+'</p></div><button type="button" class="forest-explore-btn" id="exploreForestBtn" '+(explorationAnimationTimer||used?'disabled':'')+'>'+(used?'✓ Vasculhado':'🔍 Explorar')+'</button></div>';
 if(last)out+='<section class="explore-result"><div class="explore-dice-row"><div class="explore-die"><small>D20 · 1</small><b>'+last.d1+'</b></div><div class="explore-die"><small>D20 · 2</small><b>'+last.d2+'</b></div><div class="explore-total"><small>SOMA</small><b>'+last.total+'</b></div></div><div class="explore-verdict '+(last.success?'success':'failure')+'">'+(last.success?'SUCESSO':'FALHA')+' · MÍNIMO '+(cfg.minSuccess??21)+'</div><p>'+esc(last.text)+'</p></section>';
 const found=state.exploracao?.achados||[];out+='<div class="section-title">ACHADOS NA REGIÃO · '+found.length+'</div>';
 out+=found.length?found.map(x=>{const it=ITENS[x.itemId];if(!it)return '';return '<article class="forest-found-item">'+itemArt(x.itemId)+'<div class="row-copy"><b>'+esc(it.nome)+' ×'+Number(x.quantidade||1)+'</b><small>'+esc(x.description||it.arte||it.bonus)+'</small></div><div class="forest-found-actions"><button type="button" class="mini-btn collect-found" data-found="'+esc(x.uid)+'">Examinar drop</button><button type="button" class="mini-btn leave-found" data-found="'+esc(x.uid)+'">Deixar</button></div></article>'}).join(''):'<p class="muted forest-empty">Nenhum recurso aguardando coleta.</p>';return out;
}
function exploreForest(){
 const exp=state.exploracao||(state.exploracao={achados:[],ultimo:null,localVasculhado:null});
 exp.achados=Array.isArray(exp.achados)?exp.achados:[];
 if(current()?.tipo!=="floresta"||explorationAnimationTimer||exp.localVasculhado===state.localAtual)return;
 const localDaBusca=state.localAtual,content=$("locationContent"),btn=$opt("exploreForestBtn");
 if(btn){btn.disabled=true;btn.textContent="🎲 Rolando…"}
 const old=content.querySelector(".explore-result");if(old)old.remove();
 const head=content.querySelector(".forest-explore-head");
 if(head){
  const roll=document.createElement("section");roll.className="explore-result explore-rolling";
  roll.innerHTML='<div class="explore-dice-row"><div class="explore-die"><small>D20 · 1</small><b id="exploreDieOne">20</b></div><div class="explore-die"><small>D20 · 2</small><b id="exploreDieTwo">20</b></div></div><p>Os dados estão rolando…</p>';
  head.insertAdjacentElement("afterend",roll);
 }
 let d1=1,d2=1,finished=false,animation=null;
 const duration=Math.max(500,Number(EXPLORACAO.duracaoMs)||1500);
 const finish=()=>{
  if(finished)return;finished=true;
  if(animation!==null)clearInterval(animation);
  explorationAnimationTimer=null;
  try{
   d1=rollD20();d2=rollD20();
   const total=d1+d2,success=total>=Number(EXPLORACAO.minSuccess??21),encounter=success?pickExplorationEncounter():null;
   let resultText="",quantity=0;
   if(success&&encounter&&ITENS[encounter.itemId]){
    const min=Math.max(1,Math.floor(Number(encounter.quantidadeMin)||1)),max=Math.max(min,Math.floor(Number(encounter.quantidadeMax)||min));
    quantity=min+Math.floor(Math.random()*(max-min+1));
    resultText=encounter.mestre||("Você encontrou "+(ITENS[encounter.itemId].nome||"um recurso")+".");
    var lootUid="found-"+Date.now()+"-"+Math.floor(Math.random()*10000);exp.achados.push({uid:lootUid,itemId:encounter.itemId,quantidade:quantity,description:encounter.descricao||resultText});
   }else if(success){
    resultText="Você encontra sinais de recursos, mas nenhum está em condições seguras para recolher.";
   }else{
    const failures=Array.isArray(EXPLORACAO.falhas)&&EXPLORACAO.falhas.length?EXPLORACAO.falhas:["Você procura pela região, mas não encontra nada aproveitável."];
    resultText=failures[Math.floor(Math.random()*failures.length)];
   }
   exp.ultimo={d1,d2,total,success,text:resultText,dia:state.dia,local:localDaBusca};
   // Só marca o trecho como vasculhado depois que o resultado foi efetivamente calculado.
   exp.localVasculhado=localDaBusca;
   save(true);
   if(state.localAtual===localDaBusca)renderLocation();
   addChat("narrator",resultText);
   if(success&&typeof lootUid!=="undefined")showLootDrop(lootUid);
  }catch(error){
   // Nunca deixa a exploração presa em "rolando" por uma falha de renderização.
   exp.localVasculhado=null;
   save(true);
   console.error("Falha ao concluir exploração:",error);
   try{renderLocation()}catch(renderError){console.error("Falha ao atualizar a tela da exploração:",renderError)}
   toast("A busca teve um problema ao mostrar o resultado. Você pode tentar novamente.");
  }
 };
 animation=setInterval(()=>{
  const one=$opt("exploreDieOne"),two=$opt("exploreDieTwo");
  if(one)one.textContent=rollD20();
  if(two)two.textContent=rollD20();
 },85);
 // Timer independente da animação: mesmo se os elementos visuais forem recriados, a busca termina.
 explorationAnimationTimer=setTimeout(finish,duration);
}
function collectForestFind(uid){showLootDrop(uid)}
function leaveForestFind(uid){const idx=state.exploracao.achados.findIndex(x=>x.uid===uid);if(idx<0)return;const [found]=state.exploracao.achados.splice(idx,1);toast((ITENS[found.itemId]?.nome||"Achado")+" deixado na floresta.");renderLocation();save(true)}
function renderGuildLocation(content){
 const ranks=[["F",0,"Recruta"],["E",100,"Bronze"],["D",250,"Ferro"],["C",500,"Prata"],["B",900,"Ouro"],["A",1500,"Platina"],["S",2400,"Diamante"],["SS",3600,"Lendário"]];
 const rankFor=p=>[...ranks].reverse().find(r=>p>=r[1])||ranks[0];
 state.guilda=state.guilda&&typeof state.guilda==="object"?state.guilda:{registered:false,rank:"F",reputation:0};
 const g=state.guilda;g.points=Math.max(0,Number(g.points)||0);g.reputation=Math.max(0,Number(g.reputation)||0);
 const cur=rankFor(g.points),idx=ranks.indexOf(cur),next=ranks[idx+1],pct=next?Math.min(100,(g.points-cur[1])/(next[1]-cur[1])*100):100;g.rank=cur[0];state.patente=g.rank;
 const defaults=[{name:"Companhia das Brasas",leader:"Kael",points:145,rank:"E",status:"Em missão nas colinas",members:3},{name:"Os Corvos Cinzentos",leader:"Vessa",points:330,rank:"D",status:"Recuperando-se na cidade",members:4},{name:"Lanças da Aurora",leader:"Irian",points:620,rank:"C",status:"Explorando ruínas antigas",members:5},{name:"Matilha do Lobo Branco",leader:"Marek",points:70,rank:"F",status:"Procurando contratos",members:3}];
 if(!Array.isArray(g.teams)||!g.teams.length)g.teams=defaults.map(x=>({...x,lastDay:state.dia}));
 const days=Math.max(0,Math.min(30,state.dia-(Number(g.lastSimulationDay)||state.dia)));
 if(days){g.teams=g.teams.map((t,i)=>{t.points=Number(t.points||0)+days*[6,9,12,5][i%4];t.rank=rankFor(t.points)[0];t.status=["Voltou de uma patrulha","Descansa após uma missão difícil","Seguiu para as ruínas do norte","Procura novos aventureiros"][(state.dia+i)%4];t.lastDay=state.dia;return t});g.lastSimulationDay=state.dia;save(true)}
 if(!g.registered){
  const d=g.applicationDraft||{};
  content.innerHTML='<div class="guild-screen"><div class="guild-kicker">GALVORN · REINO DAS FORJAS</div><h2>⚔ Guilda dos Aventureiros</h2><div class="guild-scene-banner guild-hero-art"><span class="guild-hero-sigil">⚔</span><b>HALL DOS AVENTUREIROS</b><small>CONTRATOS · HONRA · PROGRESSÃO</small></div><div class="guild-card"><h3>Inscrição de aventureiro</h3><p>Lyra separa um formulário e uma pena. “Todo aventureiro começa no Rank F. Seus feitos serão avaliados por pontos de mérito.”</p><form id="guildRegistrationForm" class="guild-registration-form"><label>Nome de aventureiro <span>obrigatório</span><input name="adventurerName" maxlength="28" required value="'+esc(d.adventurerName||state.personagem.characterName||"")+'" placeholder="Como será chamado na guilda"></label><label>Epíteto ou apelido <small>(opcional)</small><input name="epithet" maxlength="32" value="'+esc(d.epithet||"")+'" placeholder="Ex.: Lâmina Errante"></label><div class="guild-form-grid"><label>Idade<input name="age" type="number" min="10" max="300" value="'+esc(d.age||"")+'"></label><label>Origem<input name="origin" maxlength="40" value="'+esc(d.origin||state.personagem.realmName||"")+'"></label></div><label>Estilo de combate<input name="combatStyle" maxlength="45" value="'+esc(d.combatStyle||"")+'"></label><label>Especialidade<input name="specialty" maxlength="60" value="'+esc(d.specialty||"")+'"></label><label>Apresentação<textarea name="biography" maxlength="240" rows="3">'+esc(d.biography||"")+'</textarea></label><div class="guild-form-note"><b>Rank inicial: F · 0 pontos.</b> A tabela de patentes ficará disponível após o registro.</div><button class="guild-action" type="submit">Entregar inscrição</button></form></div></div>';
  const form=$("guildRegistrationForm");form.oninput=()=>{g.applicationDraft=Object.fromEntries(new FormData(form).entries());save(true)};
  form.onsubmit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData(form).entries());data.adventurerName=String(data.adventurerName||"").trim();if(data.adventurerName.length<2){toast("Informe um nome válido.");return}g.application={...data,submittedAt:{dia:state.dia,minutos:state.minutosDia}};g.registered=true;g.rank="F";g.points=0;g.reputation=0;g.registeredAt={dia:state.dia,minutos:state.minutosDia};state.patente="F";state.personagem.guildName=data.adventurerName;state.personagem.guildEpithet=data.epithet||"";addChat("system","Inscrição aprovada por Lyra. Sua identificação foi emitida. Classificação inicial: Rank F.");renderHeader();renderCharacter();save(true);renderGuildLocation(content)};return;
 }
 const ids=LOCAIS.guilda_galvorn?.missoes||[],available=ids.filter(id=>!state.missoes.ativas.includes(id)&&!state.missoes.concluidas.includes(id)),active=ids.filter(id=>state.missoes.ativas.includes(id)),done=state.missoes.concluidas.filter(id=>ids.includes(id));
 const tabs='<nav class="guild-tabs"><button data-guild-tab="available" class="active">Contratos</button><button data-guild-tab="accepted">Aceitas</button><button data-guild-tab="members">Membros</button><button data-guild-tab="ranking">Ranking</button><button data-guild-tab="rumors">Rumores</button><button data-guild-tab="ranks">Patentes</button></nav>';
 content.innerHTML='<div class="guild-screen"><div class="guild-kicker">GALVORN · REINO DAS FORJAS</div><h2>⚔ Guilda dos Aventureiros</h2><div class="guild-scene-banner guild-hero-art"><span class="guild-hero-sigil">⚔</span><b>HALL DOS AVENTUREIROS</b><small>CONTRATOS · HONRA · PROGRESSÃO</small></div><div class="guild-profile"><div class="guild-profile-top"><div><small>AVENTUREIRO REGISTRADO</small><b>'+esc(g.application?.adventurerName||state.personagem.characterName||"Aventureiro")+'</b></div><span class="guild-rank-emblem">'+g.rank+'</span></div><div class="guild-profile-meta"><span>'+cur[2]+'</span><span>'+g.points+' / '+(next?next[1]:"MAX")+' pts</span></div><div class="guild-progress"><i style="width:'+pct+'%"></i></div><div class="guild-profile-foot"><span>Reputação: '+g.reputation+'</span><span>'+(next?(next[1]-g.points)+" pts para Rank "+next[0]:"Patente máxima")+'</span></div></div>'+tabs+'<div id="guildContent"></div><button class="guild-back" id="guildBack">← Voltar à cidade de Galvorn</button></div>';
 const panel=$("guildContent");
 const card=id=>{const q=QUESTS[id];if(!q)return "";const progress=state.missaoProgresso?.[id]||{};const ready=id==="ervas_lago"?Number(progress.ervas||0)>=5:id==="praga_slimes"?progress.combateVencido===true:true;return '<article class="guild-card guild-contract"><div class="guild-contract-head"><span class="guild-contract-tag">CONTRATO · '+esc(q.rankMinimo||"F")+'</span><span class="guild-contract-reward">✦ '+Number(q.pontosGuilda||25)+' pts</span></div><h3>'+esc(q.nome)+'</h3><p>'+esc(q.descricao||"Contrato da guilda.")+'</p><div class="guild-reward-line"><span>◈ '+Number(q.ouro||0)+' ouro</span><span>✧ +'+Number(q.reputacao||0)+' reputação</span></div><button class="guild-action" data-'+(state.missoes.ativas.includes(id)?"turnin":"accept")+'="'+id+'">'+(state.missoes.ativas.includes(id)?(ready?"Entregar contrato":"Objetivo pendente"):"Aceitar contrato")+'</button>'+(state.missoes.ativas.includes(id)?'<button class="guild-action guild-abandon" data-abandon="'+id+'">Abandonar contrato</button>':"")+'</article>'};
 function show(tab){content.querySelectorAll("[data-guild-tab]").forEach(x=>x.classList.toggle("active",x.dataset.guildTab===tab));
 if(tab==="available")panel.innerHTML='<div class="guild-section-intro"><b>MURAL DE CONTRATOS</b><small>Escolha trabalhos compatíveis com sua patente. Outros grupos também disputam contratos.</small></div>'+(available.length?available.map(card).join(""):'<div class="guild-card"><p>Não há contratos livres. Novos trabalhos chegam com o passar dos dias.</p></div>');
 if(tab==="accepted")panel.innerHTML='<div class="guild-section-intro"><b>MISSÕES ACEITAS</b><small>Entregue quando concluir os objetivos. Abandonar exige confirmação.</small></div>'+(active.length?active.map(card).join(""):'<div class="guild-card"><p>Você não possui contratos ativos.</p></div>')+'<div class="guild-section-intro"><b>HISTÓRICO</b></div>'+(done.map(id=>'<div class="guild-history-row">✓ '+esc(QUESTS[id]?.nome||id)+' <small>Concluída</small></div>').join("")||'<p class="guild-muted">Nenhuma entrega registrada.</p>');
 if(tab==="members")panel.innerHTML='<div class="guild-member-card"><div class="guild-avatar">✒</div><div><b>Lyra</b><small>Recepcionista · Registros e contratos</small><p>Organiza inscrições, mantém o mural e acompanha a reputação.</p><button class="guild-action" data-talk="lyra">Conversar</button></div></div>'+g.teams.map(t=>'<div class="guild-member-card"><div class="guild-avatar">⚔</div><div><b>'+esc(t.name)+'</b><small>Líder: '+esc(t.leader)+' · Rank '+esc(t.rank)+' · '+t.members+' membros</small><p>'+esc(t.status)+'</p></div></div>').join("")+'<div class="guild-card"><h3>Serviços da sede</h3><p>Avaliação de patente, registro de feitos e treinamento com instrutores da guilda.</p></div>';
 if(tab==="ranking"){const rows=[{name:g.application?.adventurerName||"Você",rank:g.rank,points:g.points,player:true},...g.teams.map(t=>({name:t.name,rank:t.rank,points:t.points}))].sort((x,y)=>y.points-x.points);panel.innerHTML='<div class="guild-section-intro"><b>QUADRO DE PRESTÍGIO</b><small>As equipes rivais ganham experiência conforme os dias da campanha avançam.</small></div>'+rows.map((r,i)=>'<div class="guild-ranking-row '+(r.player?"is-player":"")+'"><b class="guild-ranking-pos">#'+(i+1)+'</b><div><strong>'+esc(r.name)+'</strong><small>Rank '+r.rank+'</small></div><span>'+r.points+' pts</span></div>').join("")}
 if(tab==="rumors"){const news=["Uma luz azulada foi vista perto das ruínas antigas, ao norte da estrada.","Mercadores procuram escolta para uma caravana pela estrada velha.","A Companhia das Brasas voltou das colinas com equipamentos danificados.","Um contrato de alto risco pode aparecer no mural em breve."];panel.innerHTML='<div class="guild-news-card"><span>✦ BOLETIM DA GUILDA · DIA '+state.dia+'</span><b>'+news[(state.dia-1)%news.length]+'</b></div>'+news.map(x=>'<div class="guild-history-row">◈ '+esc(x)+'</div>').join("")}
 if(tab==="ranks")panel.innerHTML='<div class="guild-section-intro"><b>ESCALA DE PATENTES</b><small>Pontos permanentes. A promoção acontece automaticamente ao atingir o requisito.</small></div>'+ranks.map(r=>'<div class="guild-rank-line '+(r===cur?"current":"")+'"><b>Rank '+r[0]+'</b><span>'+r[1].toLocaleString("pt-BR")+' pontos</span><small>'+r[2]+'</small></div>').join("")+'<div class="guild-card"><h3>Como subir de rank?</h3><p>Entregue contratos e registre feitos oficiais. Aceitar uma missão não concede pontos; a recompensa é liberada na entrega. Faltam '+(next?next[1]-g.points:0)+' pontos para a próxima patente.</p></div>';
 }
 content.querySelectorAll("[data-guild-tab]").forEach(x=>x.onclick=()=>show(x.dataset.guildTab));
 panel.onclick=e=>{const btn=e.target.closest("button");if(!btn)return;
 if(btn.dataset.accept){const id=btn.dataset.accept;acceptQuest(id);renderGuildLocation(content);content.querySelector('[data-guild-tab="accepted"]')?.click()}
 if(btn.dataset.abandon){const id=btn.dataset.abandon;if(confirm("Abandonar este contrato? Ele voltará ao mural.")){state.missoes.ativas=state.missoes.ativas.filter(x=>x!==id);addChat("system","Você abandonou "+(QUESTS[id]?.nome||id)+". O marcador do destino foi removido do mapa.");save(true);renderGuildLocation(content);content.querySelector('[data-guild-tab="accepted"]')?.click()}}
 if(btn.dataset.turnin){const id=btn.dataset.turnin,q=QUESTS[id],progress=state.missaoProgresso?.[id]||{},ready=id==="ervas_lago"?Number(progress.ervas||0)>=5:id==="praga_slimes"?progress.combateVencido===true:true;if(!q||!state.missoes.ativas.includes(id))return;if(!ready){toast("Conclua o objetivo da missão antes de entregar o contrato.");return}if(!confirm("Confirmar a entrega de "+q.nome+"?"))return;const before=rankFor(g.points);state.missoes.ativas=state.missoes.ativas.filter(x=>x!==id);state.missoes.concluidas.push(id);state.ouro+=Number(q.ouro||0);state.xp+=Number(q.xp||10);g.points+=Number(q.pontosGuilda||25);g.reputation+=Number(q.reputacao||0);state.reputacao.Galvorn=(Number(state.reputacao.Galvorn)||0)+Number(q.reputacao||0);g.rank=rankFor(g.points)[0];state.patente=g.rank;addChat("system","Contrato entregue: "+q.nome+". Recebeu "+q.ouro+" ouro e pontos de mérito.");if(before[0]!==g.rank)addChat("system","PROMOÇÃO! Você alcançou o Rank "+g.rank+".");renderCharacter();save(true);renderGuildLocation(content);content.querySelector('[data-guild-tab="accepted"]')?.click()}
 if(btn.dataset.talk){const n=NPCS[btn.dataset.talk];addChat("npc",n?.falas?.medio||"Lyra cumprimenta você.",btn.dataset.talk)}
 };
 $("guildBack").onclick=()=>{state.localAtual="galvorn";renderHeader();save(true);closeDrawer();toast("Você voltou às ruas de Galvorn.")};show("available");
}
function renderMissionArea(){
 const id=state.missoes.ativas.find(qid=>QUESTS[qid]?.local?.id===state.localAtual),q=QUESTS[id];if(!q)return "";
 state.missaoProgresso=state.missaoProgresso||{};const p=state.missaoProgresso[id]||(state.missaoProgresso[id]={tentativas:0,ervas:0,pistas:0,alvoEncontrado:false});
 const herbs=id==="ervas_lago",target=5,ready=herbs?p.ervas>=target:p.alvoEncontrado;
 let html='<section class="mission-explore-card"><div class="mission-explore-kicker">✦ CONTRATO ATIVO · '+esc(q.nome)+'</div><h3>EXPEDIÇÃO: '+esc(q.local.nome)+'</h3><p>'+esc(q.descricao)+'</p>';
 if(herbs){html+='<div class="mission-progress-label">Ervas coletadas · '+p.ervas+'/'+target+'</div><div class="mission-progress"><span style="width:'+Math.min(100,p.ervas/target*100)+'%"></span></div><p class="muted">Procure nas margens, entre os juncos e junto às pedras. Cada busca pode revelar ervas, fungos ou materiais incomuns.</p>'}
 else {html+='<div class="mission-progress-label">Pistas encontradas · '+p.pistas+'/3</div><div class="mission-progress"><span style="width:'+Math.min(100,p.pistas/3*100)+'%"></span></div><p class="muted">Examine o chão, siga marcas viscosas e procure sinais da criatura. A cada busca você pode encontrar novas pistas.</p>'}
 html+=ready?'<div class="mission-found-target"><b>✦ OBJETIVO LOCALIZADO</b><p>'+(herbs?"Você reuniu a quantidade necessária. Retorne à Guilda para entregar o contrato.":(p.combateVencido?"O slime foi derrotado. Retorne à Guilda para concluir o contrato.":"O slime está diante de você. Prepare-se para o combate."))+'</p>'+(!herbs&&!p.combateVencido?'<button class="mission-search-btn" id="missionStartCombat">⚔ Iniciar combate</button>':"")+'</div>':('<button class="mission-search-btn" id="missionSearchBtn">🔍 '+(herbs?"Procurar recursos":"Procurar rastros")+'</button><small class="mission-attempts">Buscas realizadas: '+p.tentativas+'</small>')
 html+='</section>';
 const finds=(state.exploracao.achados||[]).filter(x=>x.missionId===id);
 html+='<div class="section-title">ACHADOS DESTA EXPEDIÇÃO · '+finds.length+'</div>'+(finds.length?finds.map(x=>{const it=ITENS[x.itemId];return it?'<article class="forest-found-item">'+itemArt(x.itemId)+'<div class="row-copy"><b>'+esc(it.nome)+' ×'+x.quantidade+'</b><small>'+esc(x.description||it.nome)+'</small></div><div class="forest-found-actions"><button class="mini-btn collect-found" data-found="'+esc(x.uid)+'">Examinar drop</button><button class="mini-btn leave-found" data-found="'+esc(x.uid)+'">Deixar</button></div></article>':""}).join(""):'<p class="muted forest-empty">Nenhum achado aguardando coleta.</p>');
 return html;
}
function startMissionCombat(){
 const id=state.missoes.ativas.find(qid=>QUESTS[qid]?.local?.id===state.localAtual),p=state.missaoProgresso?.[id];
 if(id!=="praga_slimes"||!p?.alvoEncontrado||p.combateVencido)return;
 if(typeof window.Combate?.iniciar!=="function"){toast("O sistema de combate não carregou. Atualize o jogo.");return}
 const a=state.personagem?.attributes||{},gear=state.equipamento||{},weapon=ITENS[gear.Arma]||Object.values(ITENS).find(x=>x.nome===gear.Arma),armor=ITENS[gear.Peitoral]||Object.values(ITENS).find(x=>x.nome===gear.Peitoral);
 const mpMax=Math.max(5,10+Number(a.inteligencia||0)*2);state.mpMax=Math.max(5,Number(state.mpMax)||mpMax);state.mp=Math.max(0,Math.min(state.mpMax,Number(state.mp??state.mpMax)));
 const player={nome:state.personagem?.characterName||"Aventureiro",hp:state.pv,hpMax:state.pvMax,mp:state.mp,mpMax:state.mpMax,atk:4+Number(a.forca||0)+(/\+2/.test(weapon?.bonus||"")?2:0),def:2+(/\+2 defesa/.test(armor?.bonus||"")?2:0),vel:4+Number(a.habilidade||0),habilidades:(state.habilidades||[]).map(h=>({nome:h.nome,custo:Math.max(1,2+Number(h.nivel||1)),mult:1.35+Math.min(1,Number(h.nivel||1)*.08)}))};
 const enemy={nome:"Slime da Estrada",hp:32,hpMax:32,atk:6,def:2,vel:3,xp:25,ouro:8};
 addChat("narrator","A criatura se ergue no meio da estrada. O combate começou!");
 window.Combate.iniciar(player,enemy,{aoTerminar:result=>{
  state.pv=Math.max(1,Math.min(state.pvMax,Number(result.jogador?.hp)||1));state.mp=Math.max(0,Math.min(state.mpMax,Number(result.jogador?.mp)||0));advanceMinutes(5);
  if(result.venceu){state.xp+=result.xp;state.ouro+=result.ouro;p.combateVencido=true;addChat("system","Vitória! +"+result.xp+" XP e +"+result.ouro+" ouro. O objetivo da missão foi concluído.");}
  else if(result.fugiu)addChat("narrator","Você conseguiu se afastar. O slime continua na região.");
  else addChat("narrator","Você caiu após o confronto e recuperou a consciência com 1 PV. O slime continua à espreita.");
  renderHeader();renderCharacter();renderLocation();save(true);
 }});
}
function exploreMissionArea(){
 const id=state.missoes.ativas.find(qid=>QUESTS[qid]?.local?.id===state.localAtual),q=QUESTS[id];if(!q||explorationAnimationTimer)return;
 state.missaoProgresso=state.missaoProgresso||{};const p=state.missaoProgresso[id]||(state.missaoProgresso[id]={tentativas:0,ervas:0,pistas:0,alvoEncontrado:false});
 p.tentativas++;const btn=$opt("missionSearchBtn");if(btn){btn.disabled=true;btn.textContent="🎲 Investigando…"}
 const finish=()=>{const d1=rollD20(),d2=rollD20(),total=d1+d2,luck=Math.max(0,Number(state.personagem?.attributes?.sorte)||0),bonus=Math.floor(luck/4),roll=total+bonus;let narration="";
 let missionLootUid=null;
 if(id==="ervas_lago"){
  const chance=roll>=Number(EXPLORACAO.minSuccess||21),rare=Math.random()*100;
  if(chance){let itemId="erva_medicinal",qty=1;
   if(rare<Math.min(18,3+luck)){itemId="cogumelo_lunar";narration="Entre raízes encharcadas, você encontra um cogumelo lunar raro."}
   else if(rare<35){itemId="raiz_antiga";narration="Você encontra uma raiz antiga de propriedades úteis."}
   else {qty=1+(Math.random()<.35?1:0);narration="Você encontra folhas de erva medicinal entre os juncos."}
   missionLootUid="mission-found-"+Date.now();state.exploracao.achados.push({uid:missionLootUid,itemId,quantidade:qty,description:narration,missionId:id});
  }else narration="Você vasculha as margens, mas encontra apenas plantas comuns e marcas de animais. Tente outro trecho.";
 }else{
  const clueChance=Math.min(92,35+roll*2+luck);
  if(!p.alvoEncontrado&&Math.random()*100<clueChance){p.pistas=Math.min(3,p.pistas+1);narration=["Você encontra gotas viscosas numa pedra perto da estrada.","As marcas no barro indicam que algo pequeno e pesado passou por ali.","O rastro está fresco. Ao seguir as marcas, você escuta um ruído vindo da vegetação."][p.pistas-1]||"Você segue o rastro até uma área mais fechada.";
   if(p.pistas>=3){p.alvoEncontrado=true;narration+=" Ao afastar os arbustos, um slime surge diante de você! A criatura foi localizada; o combate será preparado numa próxima etapa."}
  }else narration="Você procura por mais rastros, mas o caminho se divide e as marcas desaparecem. Ainda não encontrou a criatura.";
 }
 advanceMinutes(20);state.exploracao.ultimo={d1,d2,total:roll,success:!!narration,text:narration,dia:state.dia,local:state.localAtual};explorationAnimationTimer=null;renderLocation();addChat("narrator",narration);save(true);if(missionLootUid)showLootDrop(missionLootUid);
 };
 const endAt=Date.now()+(Number(EXPLORACAO.duracaoMs)||1500);
 const tick=()=>{const b=$opt("missionSearchBtn");if(b)b.textContent="🎲 Investigando…";if(Date.now()<endAt){explorationAnimationTimer=setTimeout(tick,120);return}finish()};tick();
}
function renderLocation(){const l=current(),content=$("locationContent");if(state.localAtual==="guilda_galvorn"){renderGuildLocation(content);return}if(!l){diagnostic("../data/locais.js","Local atual não encontrado");return}state.localNovidade=false;const notice=$opt("localNotice");if(notice)notice.hidden=true;let html='<div class="section-title">PESSOAS AQUI</div>'+((l.npcs||[]).length?l.npcs.map(id=>{const n=NPCS[id];return n?'<div class="person-row" data-talk="'+id+'"><img class="slot-art portrait-img" src="'+esc(n.retrato||"img/npcs/brogar.jpg")+'" alt="'+esc(n.nome)+'" onerror="this.classList.add(\'image-fallback\')"><div class="row-copy"><b>'+esc(n.nome)+'</b><small>'+esc(n.papel||"Visitante")+' · '+stage(id)+'</small></div><button class="mini-btn">Conversar</button></div>':""}).join(""):'<p class="muted">Ninguém por aqui no momento.</p>');if(l.tipo==="ferraria"){html+='<div class="subtabs"><button data-local-tab="comprar" class="'+(localTab==="comprar"?"active":"")+'">Comprar</button><button data-local-tab="vender" class="'+(localTab==="vender"?"active":"")+'">Vender</button><button data-local-tab="consertar" class="'+(localTab==="consertar"?"active":"")+'">Consertar</button></div><div class="section-title">'+localTab.toUpperCase()+'</div>';if(localTab==="comprar")html+=(l.itens||[]).map(id=>{const it=ITENS[id];if(!it)return "";const price=priceFor(it),closed=!(l.horario||[]).includes(state.periodo),poor=state.ouro<price,repNeed=Number(it.reputacaoMinima||0),lowRep=(state.reputacao[l.reino]||0)<repNeed,reason=closed?(state.periodo==="noite"?"Fechado à noite":"Fechado neste período"):poor?"Falta ouro":lowRep?"Reputação baixa em "+l.reino:"";return '<div class="item-row '+(reason?"disabled-row":"")+'">'+itemArt(id)+'<div class="row-copy"><b>'+esc(it.nome)+'</b><small>'+esc(it.bonus)+' · '+price+' ouro'+(reason?" · "+reason:"")+'</small></div><button class="mini-btn" data-buy="'+id+'" '+(reason?"disabled":"")+'>Comprar</button></div>'}).join("")||'<p class="muted">Nenhum item cadastrado.</p>';else if(localTab==="vender")html+=state.inventario.map(x=>{const it=ITENS[x.id];return it?'<div class="item-row">'+itemArt(x.id)+'<div class="row-copy"><b>'+esc(it.nome)+' ×'+x.quantidade+'</b><small>Recebe '+it.valorVenda+' ouro</small></div><button class="mini-btn" data-sell="'+x.id+'">Vender 1</button></div>':""}).join("")||'<p class="muted">Nada aqui ainda.</p>';else html+='<p class="muted">Não há equipamento danificado para consertar.</p>'}else if(l.tipo==="guilda"){html+='<div class="section-title">QUADRO DE MISSÕES</div>'+(l.missoes||[]).map(id=>{const q=QUESTS[id],taken=state.missoes.ativas.includes(id)||state.missoes.concluidas.includes(id);return q?'<div class="quest-row"><b>'+esc(q.nome)+'</b><p>'+esc(q.descricao)+'</p><small>'+esc(q.recompensa)+'</small><p><button class="mini-btn" data-quest="'+id+'" '+(taken?"disabled":"")+'>'+(taken?"Já registrada":"Aceitar missão")+'</button></p></div>':""}).join("")+'<div class="section-title">MEMBROS</div>'+(l.npcs||[]).map(id=>'<div class="panel-card">'+esc(NPCS[id]?.nome||id)+' · '+esc(NPCS[id]?.papel||"Membro")+'</div>').join("")+'<div class="section-title">SUA PATENTE</div><div class="panel-card">'+esc(state.patente)+' · Próximo posto: Aventureiro<br><small>Complete 2 missões para avançar.</small></div>'}else if(l.tipo==="floresta"){html+=renderForestExploration()}else if(l.tipo==="regiao"&&state.missoes.ativas.some(id=>QUESTS[id]?.local?.id===state.localAtual)){html+=renderMissionArea()}else html+='<p class="muted">Os serviços deste local serão adicionados em breve.</p>';content.innerHTML=html;content.querySelectorAll("[data-talk]").forEach(b=>b.onclick=()=>talk(b.dataset.talk));content.querySelectorAll("[data-local-tab]").forEach(b=>b.onclick=()=>{localTab=b.dataset.localTab;renderLocation()});content.querySelectorAll("[data-buy]").forEach(b=>b.onclick=()=>buy(b.dataset.buy));content.querySelectorAll("[data-sell]").forEach(b=>b.onclick=()=>sell(b.dataset.sell));content.querySelectorAll("[data-quest]").forEach(b=>b.onclick=()=>acceptQuest(b.dataset.quest));content.querySelectorAll("[data-detail]").forEach(b=>b.onclick=()=>toast(ITENS[b.dataset.detail]?.bonus||"Sem detalhes"));const exploreBtn=$opt("exploreForestBtn");if(exploreBtn)exploreBtn.onclick=exploreForest;const missionBtn=$opt("missionSearchBtn");if(missionBtn)missionBtn.onclick=exploreMissionArea;const combatBtn=$opt("missionStartCombat");if(combatBtn)combatBtn.onclick=startMissionCombat;content.querySelectorAll(".collect-found").forEach(b=>b.onclick=()=>showLootDrop(b.dataset.found));content.querySelectorAll(".leave-found").forEach(b=>b.onclick=()=>leaveForestFind(b.dataset.found))}
function buy(id){const it=ITENS[id],p=priceFor(it);if(!it)return;if(!(current().horario||[]).includes(state.periodo))return toast("A ferraria está fechada neste período.");if(state.ouro<p)return toast("Ouro insuficiente.");if((state.reputacao[current().reino]||0)<Number(it.reputacaoMinima||0))return toast("Reputação insuficiente.");state.ouro-=p;addItem(id,1);addEvent("brogar","comprou_"+id,"O aventureiro comprou "+it.nome+".");changeAffinity("brogar",1);moveTime(1);addChat("system","Você comprou "+it.nome+" por "+p+" ouro. Brogar registra a negociação.");renderLocation();renderCharacter();save(true)}
function sell(id){const it=ITENS[id];if(!it||!state.inventario.some(x=>x.id===id))return;addItem(id,-1);state.ouro+=it.valorVenda;addEvent("brogar","vendeu_item","O aventureiro vendeu "+it.nome+" ao ferreiro.");changeAffinity("brogar",2);moveTime(1);addChat("system","Você vendeu "+it.nome+" e recebeu "+it.valorVenda+" ouro. Brogar se lembrará disso.");renderLocation();renderCharacter();save(true)}
function acceptQuest(id){const q=QUESTS[id];if(!q||state.missoes.ativas.includes(id)||state.missoes.concluidas.includes(id))return;state.missoes.ativas.push(id);addEvent("lyra","aceitou_"+id,"Aceitou a missão "+q.nome+".");changeAffinity("lyra",2);moveTime(1);addChat("system","Missão aceita: "+q.nome+". Local marcado no mapa: "+(q.local?.nome||"a definir")+".");renderLocation();renderCharacter();save(true)}
function openDrawer(which){drawerOpen=which;$("characterDrawer").classList.toggle("open",which==="left");$("locationDrawer").classList.toggle("open",which==="right");$("scrim").classList.add("open");if(which==="left")renderCharacter();else renderLocation()}
function closeDrawer(){$("characterDrawer").classList.remove("open");$("locationDrawer").classList.remove("open");$("scrim").classList.remove("open");drawerOpen=null}
function localDrawer(which){openDrawer("right");if(["vender","comprar","consertar"].includes(which)){localTab=which;renderLocation()}}

/* v15 — geografia e atlas interativo de Lithernia */
const MAP_PLACES=[
{id:"eldrador",name:"Eldrador",kind:"city",x:360,y:500,region:"Reino das Raízes",subtitle:"A Cidade das Copas",desc:"Uma cidade antiga erguida entre colinas verdes e árvores ancestrais. Conhecida por seus bosques sagrados, madeira rara, druidas e tradições antigas.",terrain:"Florestas antigas e terras férteis",symbol:"♜"},
{id:"galvorn",name:"Galvorn",kind:"city",x:1240,y:420,region:"Reino das Forjas",subtitle:"A Cidade do Ferro",desc:"Centro de metalurgia, comércio e guildas de aventureiros. Suas muralhas guardam oficinas, mercados e estradas que ligam o interior aos portos.",terrain:"Colinas, rios e campos",symbol:"⚒"},
{id:"moridhul",name:"Moridhul",kind:"city",x:900,y:155,region:"Reino das Encostas",subtitle:"A Fortaleza do Norte",desc:"Uma cidade fortificada nas encostas frias. Minérios profundos, fortalezas de pedra e antigas passagens montanhosas sustentam sua força.",terrain:"Montanhas frias e pinhais",symbol:"♛"},
{id:"vilarejo-olmo",name:"Vila do Olmo",kind:"village",x:245,y:555,region:"Terras de Eldrador",desc:"Pequena comunidade de agricultores, lenhadores e herbalistas junto a um rio.",terrain:"Campos e bosque"},
{id:"ponte-dourada",name:"Ponte Dourada",kind:"village",x:735,y:300,region:"Estrada Central",desc:"Entreposto de caravanas onde mercadores das três regiões negociam e descansam.",terrain:"Encontro de estradas"},
{id:"porto-cinzento",name:"Porto Cinzento",kind:"village",x:1460,y:465,region:"Costa Oriental",desc:"Porto de pesca e comércio marítimo, conhecido por marinheiros, mapas e notícias de terras distantes.",terrain:"Costa e mar aberto"},
{id:"bosque-raizes",name:"Bosque das Raízes",kind:"forest",x:190,y:405,region:"Terras de Eldrador",desc:"Mata ancestral onde raízes gigantes escondem ruínas e criaturas territoriais.",terrain:"Floresta antiga"},
{id:"mata-vidro",name:"Mata de Vidro",kind:"forest",x:610,y:170,region:"Terras Centrais",desc:"Floresta de árvores pálidas e cristais naturais. À noite, suas copas refletem a luz como vidro.",terrain:"Floresta cristalina"},
{id:"picos-velados",name:"Picos Velados",kind:"mountain",x:1280,y:185,region:"Cordilheira do Norte",desc:"Uma cadeia de montanhas geladas que esconde minas, passagens estreitas e ninhos de grandes predadores.",terrain:"Montanhas nevadas"},
{id:"serra-negra",name:"Serra Negra",kind:"mountain",x:1300,y:550,region:"Terras do Sul",desc:"Montanhas vulcânicas e pedreiras antigas. Há relatos de luzes sob a rocha durante a noite.",terrain:"Montanhas e cavernas"},
{id:"cripta-reis",name:"Cripta dos Reis",kind:"dungeon",x:965,y:245,region:"Terras Centrais",desc:"Complexo subterrâneo selado após a queda de uma dinastia. Ninguém sabe quantas câmaras ainda permanecem intactas.",terrain:"Masmorra antiga"},
{id:"torre-afogada",name:"Torre Afogada",kind:"ruin",x:480,y:590,region:"Lago das Brumas",desc:"Ruínas de uma torre parcialmente submersa. Em dias de neblina, luzes aparecem nas janelas quebradas.",terrain:"Ruínas junto ao lago"},
{id:"ilhas-lua",name:"Ilhas da Lua",kind:"island",x:560,y:690,region:"Mar das Névoas",desc:"Arquipélago distante, conhecido por correntes imprevisíveis e histórias de civilizações desaparecidas.",terrain:"Ilhas e oceano"}
];
let selectedMapPlace=null;
function missionMapPlace(id){
 const q=QUESTS[id],loc=q?.local;if(!loc)return null;
 return {id:loc.id,name:loc.nome,kind:"lake",region:loc.regiao||"Região desconhecida",desc:loc.descricao||q.descricao,terrain:loc.terreno||"Terreno não catalogado",x:Number(loc.x)*16,y:Number(loc.y)*8.8,missionId:id,missionName:q.nome};
}
function activeMissionMapPlaces(){return (state?.missoes?.ativas||[]).map(missionMapPlace).filter(Boolean)}
function mapPointForLocation(id){
 const mission=Object.values(QUESTS||{}).map(q=>missionMapPlace(q.id)).find(p=>p?.id===id);
 if(mission)return {x:mission.x,y:mission.y};
 const aliases={floresta_eldrador:"eldrador",floresta_galvorn:"galvorn",floresta_moridhul:"moridhul",guilda_galvorn:"galvorn"};
 const key=aliases[id]||id,p=AETHELIA_PLACES.find(x=>x.id===key);
 if(p)return {x:p.x,y:p.y};
 const realm=String(state?.personagem?.realmId||"eldrador").toLowerCase(),fallback=AETHELIA_PLACES.find(x=>x.id===realm);
 return fallback?{x:fallback.x,y:fallback.y}:{x:285,y:265};
}
function travelPoint(v){
 if(!v)return null;const t=Math.max(0,Math.min(1,Number(v.progresso)||0)),a=v.origem,b=v.destino,c=v.controle;
 return {x:(1-t)*(1-t)*a.x+2*(1-t)*t*c.x+t*t*b.x,y:(1-t)*(1-t)*a.y+2*(1-t)*t*c.y+t*t*b.y};
}
function getMapPlayerPosition(){return travelPoint(state?.viagem)||state?.mapPosicao||mapPointForLocation(String(state?.localAtual||""))}
function getMapRoutePath(){
 const v=state?.viagem||state?.rotaSelecionada;if(!v)return "";
 const a=v.origem,b=v.destino,c=v.controle;
 return "M"+a.x+" "+a.y+" Q"+c.x+" "+c.y+" "+b.x+" "+b.y;
}
function registerMapDestinations(){
 if(!LOCAIS)return;
 const types={city:"cidade",fortress:"fortaleza",village:"vilarejo",forest:"floresta",mountain:"montanha",lake:"regiao",swamp:"regiao",ruin:"ruina",port:"porto",island:"ilha",sea:"mar",dungeon:"masmorra"};
 for(const q of Object.values(QUESTS||{})){const loc=q.local;if(loc&&!LOCAIS[loc.id])LOCAIS[loc.id]={id:loc.id,nome:loc.nome,reino:loc.regiao||"Arredores",tipo:loc.tipo||"regiao",npcs:[],missoes:[],descricao:loc.descricao,ambientacao:loc.descricao,abertura:"O destino do contrato está diante de você. Procure os sinais relacionados à missão."};}
 for(const p of AETHELIA_PLACES){
  if(LOCAIS[p.id])continue;
  LOCAIS[p.id]={id:p.id,nome:p.name,reino:p.region,tipo:types[p.kind]||"regiao",npcs:[],missoes:[],descricao:p.desc,ambientacao:p.terrain+". "+p.desc,abertura:"Você chegou a "+p.name+". A região está registrada no atlas; seus serviços e habitantes serão desenvolvidos futuramente."};
 }
}
let mapTravelTimer=null,mapTravelLastSave=0,mapTravelLastClock=0;
function travelDurationMs(v){return Math.min(20000,Math.max(5000,Number(v.duracaoHoras||1)*650));}
function travelSummary(v){
 const remaining=Math.max(0,v.duracaoHoras-v.horasPercorridas);
 return '<div class="travel-progress"><div class="travel-progress-head"><b>✦ '+(v.emAndamento?"VIAGEM EM ANDAMENTO":"ROTA TRAÇADA")+'</b><span id="travelPercent">'+Math.round(v.progresso*100)+'%</span></div><div class="travel-meter"><span id="travelMeterFill" style="width:'+(v.progresso*100)+'%"></span></div><p><b>Destino:</b> '+esc(v.nomeDestino)+'</p><p><b>Distância:</b> '+v.distanciaKm+' km · <b>Tempo no mundo:</b> '+v.duracaoHoras+' h</p><p id="travelHours"><b>Progresso:</b> '+v.horasPercorridas+'/'+v.duracaoHoras+' h · <b>Restante:</b> '+remaining+' h</p>'+(v.emAndamento?'<p class="travel-auto-note">✦ Caminhando automaticamente…</p><button class="map-route-cancel" id="cancelTravel">Cancelar viagem</button>':'<button class="map-route-btn" id="startTravel">Iniciar viagem</button>')+'</div>';
}
function updateMapTravelDisplay(){
 const marker=$opt("mapPlayerMarker"),path=$opt("mapRoutePreview"),pos=getMapPlayerPosition(),d=getMapRoutePath();
 if(marker){marker.setAttribute("transform","translate("+pos.x+" "+pos.y+")");marker.classList.toggle("radar-active",!!state.viagem)}
 if(path){path.setAttribute("d",d);path.style.display=d?"block":"none"}
 const panel=$opt("mapTravelStatus");if(panel)panel.innerHTML=state.viagem?travelSummary({...state.viagem,emAndamento:true}):state.rotaSelecionada?travelSummary({...state.rotaSelecionada,emAndamento:false}):"";
 bindTravelButtons();
}
function updateTravelFrame(now){
 const v=state.viagem;if(!v)return;
 const duration=Number(v.duracaoRealMs)||travelDurationMs(v),elapsed=Math.max(0,now-(Number(v.inicioReal)||now));
 v.tempoRealDecorrido=Math.min(duration,elapsed);v.progresso=Math.min(1,v.tempoRealDecorrido/duration);v.horasPercorridas=v.duracaoHoras*v.progresso;
 const total=Math.floor((Number(v.inicioMinutosDia)||0)+v.duracaoHoras*60*v.progresso);
 state.dia=(Number(v.inicioDia)||state.dia)+Math.floor(total/1440);state.minutosDia=total%1440;state.periodo=periodFromMinutes(state.minutosDia);
 const marker=$opt("mapPlayerMarker"),pos=getMapPlayerPosition();if(marker){marker.setAttribute("transform","translate("+pos.x+" "+pos.y+")");marker.classList.add("radar-active")}
 const fill=$opt("travelMeterFill");if(fill)fill.style.width=(v.progresso*100)+"%";
 const percent=$opt("travelPercent");if(percent)percent.textContent=Math.floor(v.progresso*100)+"%";
 const hours=$opt("travelHours");if(hours){const left=Math.max(0,v.duracaoHoras-v.horasPercorridas);hours.innerHTML="<b>Progresso:</b> "+v.horasPercorridas.toFixed(1)+"/"+v.duracaoHoras+" h · <b>Restante:</b> "+left.toFixed(1)+" h"}
 if(now-mapTravelLastClock>1000){mapTravelLastClock=now;renderHeader()}
 if(now-mapTravelLastSave>1000){mapTravelLastSave=now;save(true)}
 if(v.progresso>=1)finishMapTravel();
}
function runMapTravel(){
 if(mapTravelTimer)clearInterval(mapTravelTimer);if(!state.viagem)return;
 if(!state.viagem.inicioReal)state.viagem.inicioReal=Date.now();
 if(!state.viagem.duracaoRealMs)state.viagem.duracaoRealMs=travelDurationMs(state.viagem);
 mapTravelTimer=setInterval(()=>updateTravelFrame(Date.now()),40);updateTravelFrame(Date.now());
}
function bindTravelButtons(){
 const start=$opt("startTravel"),cancel=$opt("cancelTravel");
 if(start)start.onclick=startMapTravel;if(cancel)cancel.onclick=cancelMapTravel;
}
function startMapTravel(){
 const r=state.rotaSelecionada;if(!r||state.viagem)return;
 state.viagem={...r,horasPercorridas:0,progresso:0,emAndamento:true,inicioReal:Date.now(),duracaoRealMs:travelDurationMs(r),inicioDia:state.dia,inicioMinutosDia:state.minutosDia};
 state.rotaSelecionada=null;mapTravelLastSave=0;mapTravelLastClock=0;save(true);updateMapTravelDisplay();runMapTravel();toast("Você começou a caminhar até "+state.viagem.nomeDestino+".");
}
function finishMapTravel(){
 const v=state.viagem;if(!v)return;if(mapTravelTimer){clearInterval(mapTravelTimer);mapTravelTimer=null}
 const destination=v.destinoId;state.viagem=null;state.rotaSelecionada=null;state.mapPosicao=null;save(true);closeWorldMap();goTo(destination);
}
function cancelMapTravel(){
 if(!state.viagem)return;updateTravelFrame(Date.now());if(mapTravelTimer){clearInterval(mapTravelTimer);mapTravelTimer=null}
 state.mapPosicao=getMapPlayerPosition();state.viagem=null;state.rotaSelecionada=null;save(true);updateMapTravelDisplay();toast("Viagem cancelada. Sua posição foi mantida.");
}
function litherniaMapSvgOriginal(){
 const pins=MAP_PLACES.map(p=>'<g class="map-place '+p.kind+'" data-map-place="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(p.name)+'"><circle class="pin" cx="'+p.x+'" cy="'+p.y+'" r="'+(p.kind==="city"?13:9)+'"/><circle cx="'+p.x+'" cy="'+p.y+'" r="3" fill="#f3dfb2"/><text x="'+(p.x+17)+'" y="'+(p.y+5)+'">'+esc(p.name)+'</text></g>').join("");
 const pos=getMapPlayerPosition();const playerPin='<g pointer-events="none"><circle cx="'+pos.x+'" cy="'+pos.y+'" r="18" fill="#2879a5" opacity=".22"/><circle cx="'+pos.x+'" cy="'+pos.y+'" r="8" fill="#236d9b" stroke="#fff4c9" stroke-width="3"/><text x="'+(pos.x+15)+'" y="'+(pos.y-13)+'" font-family="Cinzel,Georgia" font-size="13" font-weight="bold" fill="#174d70" stroke="#f3e5c4" stroke-width="4" paint-order="stroke">VOCÊ</text></g>';
 return '<svg viewBox="0 0 1000 680" role="img" aria-label="Mapa ilustrado do mundo de Lithernia" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="parchmentGrain" width="38" height="38" patternUnits="userSpaceOnUse"><circle cx="4" cy="8" r="1" fill="#9a8158" opacity=".18"/><circle cx="25" cy="26" r="1.2" fill="#8b714a" opacity=".13"/><path d="M0 35L38 31" stroke="#9d8357" stroke-width=".5" opacity=".12"/></pattern><pattern id="seaLines" width="70" height="34" patternUnits="userSpaceOnUse"><path d="M0 12q17 -8 35 0t35 0M-15 29q17 -8 35 0t35 0" fill="none" stroke="#77948b" stroke-width="1" opacity=".24"/></pattern></defs><rect width="1000" height="680" fill="#c6d0b4"/><rect width="1000" height="680" fill="url(#seaLines)"/><rect width="1000" height="680" fill="url(#parchmentGrain)"/><path class="map-land-shadow" d="M188 180L260 112 390 92 500 122 610 92 740 152 780 250 735 350 760 440 650 540 520 570 390 540 280 570 190 470 145 350Z M48 270L75 180 150 160 205 210 190 330 145 400 65 390Z M820 180L900 145 970 210 960 330 900 395 830 350 800 260Z M390 590L450 565 510 585 545 635 470 660 405 635Z"/><path class="map-land" d="M180 170L255 105 390 85 500 115 610 85 745 145 785 250 740 350 765 440 655 535 520 565 390 535 280 565 185 465 140 345Z"/><path class="map-land" d="M40 265L70 175 150 155 210 205 195 330 145 405 60 395Z"/><path class="map-land" d="M815 175L900 140 975 205 965 330 900 400 825 355 795 255Z"/><path class="map-land" d="M385 590L450 565 515 585 550 635 470 665 400 640Z"/><path d="M65 300Q210 260 320 320T560 330T900 290" fill="none" stroke="#6e9a9b" stroke-width="12" opacity=".7"/><path d="M65 300Q210 260 320 320T560 330T900 290" fill="none" stroke="#d7e4c9" stroke-width="4"/><path d="M160 120Q240 210 300 245L430 300L540 390L720 180L835 105M540 390L620 260L720 180M540 390L365 490L640 530" fill="none" stroke="#9a7040" stroke-width="5" stroke-dasharray="11 7" opacity=".75"/><path class="map-route" id="mapRoutePreview" d="'+getMapRoutePath()+'" style="'+(getMapRoutePath()?"":"display:none")+'"/><g fill="#7a755d" opacity=".85"><path d="M690 115l18 -38 18 38-18 -10zM735 130l22 -48 22 48-22 -13zM780 115l20 -42 20 42-20 -11zM820 140l17 -35 17 35-17 -9zM650 475l18 -38 18 38-18 -10zM690 490l20 -43 20 43-20 -11zM735 510l18 -38 18 38-18 -10zM770 530l20 -42 20 42-20 -11z"/></g><g fill="#59744e" opacity=".8"><path d="M105 185l15 -30 15 30-15 -8zM145 210l16 -33 16 33-16 -9zM185 175l14 -29 14 29-14 -8zM230 205l15 -31 15 31-15 -8zM410 165l15 -30 15 30-15 -8zM455 185l14 -29 14 29-14 -8zM490 160l15 -31 15 31-15 -8z"/></g><text class="map-sea-label" x="65" y="505">MAR OCIDENTAL</text><text class="map-sea-label" x="790" y="485">MAR DAS NÉVOAS</text><text class="map-sea-label" x="385" y="45">OCEANO DO NORTE</text><text class="map-region-label" x="45" y="145">CONTINENTE DE VHAL</text><text class="map-region-label" x="350" y="70">LITHERNIA CENTRAL</text><text class="map-region-label" x="830" y="120">CONTINENTE DE NYM</text><text class="map-region-label" x="410" y="665">ILHAS MERIDIONAIS</text><g transform="translate(900 75)" stroke="#654b2c" fill="none" stroke-width="3"><path d="M0 45V0M-12 15L0 0 12 15M-12 30L0 15 12 30"/><text x="0" y="63" text-anchor="middle" fill="#654b2c" stroke="none" font-family="Georgia" font-size="16">N</text></g><g fill="#4d3a26" font-family="Georgia" font-size="13"><text x="500" y="665" text-anchor="middle">MAPA-MÚNDI · CARTOGRAFIA DE LITHERNIA</text></g>'+pins+playerPin+'</svg>';
}
let activeCityId="galvorn",activeCityPlaceId=null;
function cityIsCurrentLocation(cityId){
 const city=window.CIDADES?.[cityId];if(!city)return false;
 const local=String(state?.localAtual||"");
 const accepted=Array.isArray(city.localIds)?city.localIds:[cityId,...(cityId==="galvorn"?["guilda_galvorn"]:[])];
 return accepted.includes(local);
}
function renderCityMap(cityId=activeCityId){
 const city=window.CIDADES?.[cityId];if(!city)return;
 activeCityId=cityId;activeCityPlaceId=null;
 const mapView=$("cityExplorerMapView"),placeView=$("cityExplorerPlaceView");
 placeView.hidden=true;mapView.hidden=false;
 const hotspots=city.locais.map(p=>'<button type="button" class="city-hotspot" data-city-place="'+esc(p.id)+'" style="left:'+Number(p.x)+'%;top:'+Number(p.y)+'%" aria-label="'+esc(p.nome)+'"><span class="city-hotspot-icon">'+esc(p.icone||"⌖")+'</span><span class="city-hotspot-name">'+esc(p.nome)+'</span></button>').join("");
 mapView.innerHTML='<div class="city-map-layout"><div class="city-map-frame" style="aspect-ratio:'+esc(city.proporcao||"16 / 9")+'"><img class="city-map-image" src="'+esc(city.imagem||"")+'" alt="Mapa de '+esc(city.nome)+' visto de cima" draggable="false"><div class="city-map-shade"></div><div class="city-map-heading"><span>'+esc(city.reino||"CIDADE")+'</span><b>'+esc(city.nome.toUpperCase())+'</b><small>'+esc(city.subtitulo||"")+'</small></div>'+hotspots+'</div><aside class="city-map-info" id="cityMapInfo"><div class="city-map-empty"><span>✦</span><b>Escolha uma área</b><p>Toque em um ponto do mapa para ver os detalhes e entrar no local.</p></div></aside></div>';
 const frame=mapView.querySelector(".city-map-frame"),img=frame.querySelector(".city-map-image");
 img.onerror=()=>{img.hidden=true;frame.classList.add("city-map-fallback")};
 mapView.querySelectorAll("[data-city-place]").forEach(b=>b.onclick=()=>selectCityPlace(b.dataset.cityPlace));
}
function selectCityPlace(id){
 const city=window.CIDADES?.[activeCityId],place=city?.locais.find(p=>p.id===id);if(!place)return;
 activeCityPlaceId=id;
 document.querySelectorAll(".city-hotspot").forEach(b=>b.classList.toggle("selected",b.dataset.cityPlace===id));
 const info=$("cityMapInfo");
 info.innerHTML='<div class="city-map-card"><div class="city-map-card-icon">'+esc(place.icone||"⌖")+'</div><div class="city-map-card-kicker">'+esc(city.nome)+' · ÁREA EXPLORÁVEL</div><h2>'+esc(place.nome)+'</h2><p>'+esc(place.descricao||"Você pode explorar este local.")+'</p><button class="map-route-btn" id="cityPlaceEnter" type="button">Entrar</button></div>';
 $("cityPlaceEnter").onclick=()=>enterCityPlace(id);
}
function enterCityPlace(id){
 const city=window.CIDADES?.[activeCityId],place=city?.locais.find(p=>p.id===id);if(!place)return;
 if(activeCityId==="galvorn"&&id==="guilda"){
  // A guilda é um painel do jogo principal, não uma cena separada da cidade.
  const modal=$("cityExplorer");modal.classList.remove("open");modal.setAttribute("aria-hidden","true");
  state.localAtual="guilda_galvorn";
  state.aiLocalNome="";
  state.localNovidade=false;
  state.guilda=state.guilda&&typeof state.guilda==="object"?state.guilda:{registered:false,rank:"F",reputation:0};
  renderHeader();renderCharacter();save(true);openDrawer("right");return;
 }
 $("cityExplorerMapView").hidden=true;
 const view=$("cityExplorerPlaceView");view.hidden=false;
 view.innerHTML='<div class="city-place-screen"><div class="city-place-screen-icon">'+esc(place.icone||"⌖")+'</div><div class="city-map-card-kicker">'+esc(city.nome)+'</div><h1>'+esc(place.nome)+'</h1><p>Você entrou em '+esc(place.nome)+'.</p><button id="cityPlaceBack" type="button">← Voltar</button></div>';
 $("cityPlaceBack").onclick=()=>renderCityMap(activeCityId);
}
function enterCity(cityId="galvorn"){
 const city=window.CIDADES?.[cityId];if(!city)return;
 if(!cityIsCurrentLocation(cityId)||state.viagem){toast("Você precisa estar em "+city.nome+" para entrar.");return}
 closeWorldMap();
 const modal=$("cityExplorer");modal.classList.add("open");modal.setAttribute("aria-hidden","false");
 renderCityMap(cityId);
}
function enterGalvornCity(){return enterCity("galvorn")}
function exitCity(){
 const cityId=activeCityId;
 $("cityExplorer").classList.remove("open");$("cityExplorer").setAttribute("aria-hidden","true");
 openWorldMap();showMapPlace(cityId);
}
function isPlayerAtGalvorn(){
 // A floresta inicial de Galvorn usa o mesmo ponto visual no atlas,
 // mas isso não significa que o personagem já chegou à cidade.
 // Só libera "Entrar" quando a localização real é Galvorn
 // ou um estabelecimento situado dentro da cidade.
 const local=String(state?.localAtual||"");
 return ["galvorn","guilda_galvorn"].includes(local);
}
function showMapPlace(id){
 const p=MAP_PLACES.find(x=>x.id===id);if(!p)return;selectedMapPlace=id;const modal=$("worldMap");if(modal)modal.classList.remove("map-info-hidden");
 document.querySelectorAll(".map-place").forEach(n=>n.classList.toggle("selected",n.dataset.mapPlace===id));
 const info=$("worldMapInfo"),kind={city:"Cidade principal",village:"Vilarejo",forest:"Floresta",mountain:"Cordilheira",dungeon:"Masmorra",ruin:"Ruína",island:"Arquipélago"}[p.kind]||"Local";
 const canEnterCity=p.kind==="city"&&!!window.CIDADES?.[p.id]&&cityIsCurrentLocation(p.id)&&!state.viagem;
 info.innerHTML='<div class="map-info-kicker">'+esc(p.region)+'</div><h2 class="map-info-title">'+esc(p.name)+'</h2><span class="map-info-type">'+kind+'</span>'+(p.subtitle?'<p><b>'+esc(p.subtitle)+'</b></p>':'')+'<p class="map-info-copy">'+esc(p.desc)+'</p><div class="map-info-meta"><b>Terreno:</b> '+esc(p.terrain)+'<br><b>Estado:</b> Região cartografada<br><b>Reino:</b> '+(p.kind==="city"?esc(p.name):esc(p.region))+'</div><button class="map-route-btn" id="mapTraceRoute">'+(canEnterCity?"Entrar na cidade":"Traçar rota")+'</button><div class="map-route-note" id="mapRouteNote">'+(canEnterCity?"Você chegou a "+esc(p.name)+". Entre para explorar a cidade.":"Trace uma rota para viajar até este destino.")+'</div>';
 $("mapTraceRoute").onclick=()=>canEnterCity?enterCity(p.id):traceMapRoute(p);if(state.viagem||state.rotaSelecionada)updateMapTravelDisplay();
}
function traceMapRoute(p){
 const start=getMapPlayerPosition();
 const path=$("mapRoutePreview");if(path){path.setAttribute("d","M"+start.x+" "+start.y+" Q"+((start.x+p.x)/2)+" "+(Math.min(start.y,p.y)-55)+" "+p.x+" "+p.y);path.style.display="block"}
 const note=$opt("mapRouteNote");if(note)note.textContent="Rota ilustrativa a partir da sua posição atual → "+p.name+". A distância e o tempo serão calculados quando o sistema de viagens estiver integrado.";
}
let lithMapZoom=.55;
function setLithMapZoom(next){
 const art=$("worldMapArt"),canvas=art&&art.querySelector(".lith-map-canvas");if(!canvas)return;
 const old=lithMapZoom;lithMapZoom=Math.max(.35,Math.min(3.2,next));
 const cx=(art.scrollLeft+art.clientWidth/2)/old,cy=(art.scrollTop+art.clientHeight/2)/old;
 canvas.style.zoom=String(lithMapZoom);
 art.scrollLeft=Math.max(0,cx*lithMapZoom-art.clientWidth/2);
 art.scrollTop=Math.max(0,cy*lithMapZoom-art.clientHeight/2);
}
function openWorldMap(){
 const modal=$("worldMap");modal.classList.add("open");modal.setAttribute("aria-hidden","false");$("worldMapArt").scrollTop=0;$("worldMapArt").scrollLeft=0;$("worldMapArt").innerHTML=mapSvg();selectedMapPlace=null;lithMapZoom=.75;
 const canvas=$("worldMapArt").querySelector(".lith-map-canvas");if(canvas)canvas.style.zoom=String(lithMapZoom);
 const zi=$opt("mapZoomIn"),zo=$opt("mapZoomOut"),zr=$opt("mapZoomReset");
 if(zi)zi.onclick=()=>setLithMapZoom(lithMapZoom+.2);
 if(zo)zo.onclick=()=>setLithMapZoom(lithMapZoom-.2);
 if(zr)zr.onclick=()=>setLithMapZoom(.75);
 $("worldMapInfo").innerHTML='<div class="map-info-empty"><span>✦</span><b>Escolha um local</b><p>Toque em uma cidade, região ou marco no mapa para conhecer sua história.</p></div>';
 $("worldMapArt").querySelectorAll("[data-map-place]").forEach(el=>{el.addEventListener("click",()=>showMapPlace(el.dataset.mapPlace));el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();showMapPlace(el.dataset.mapPlace)}})});
}
function closeWorldMap(){const modal=$opt("worldMap");if(modal){modal.classList.remove("open");modal.setAttribute("aria-hidden","true")}}

function wire(){const cityExit=$opt("cityExplorerClose");if(cityExit)cityExit.onclick=exitCity;const mapBtn=$opt("openMap"),mapClose=$opt("closeMap"),mapBack=$opt("mapBack");if(mapBtn)mapBtn.onclick=openWorldMap;if(mapClose)mapClose.onclick=closeWorldMap;if(mapBack)mapBack.onclick=closeWorldMap;const q=$("characterTabs");q.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{charTab=b.dataset.tab;q.querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===b));renderCharacter()});$("openCharacter").onclick=()=>openDrawer("left");$("openLocation").onclick=()=>openDrawer("right");$("scrim").onclick=closeDrawer;document.querySelectorAll("[data-close]").forEach(b=>b.onclick=closeDrawer);$("saveGame").onclick=()=>save();$("settings").onclick=()=>{const v=prompt("Velocidade do texto (8 rápido · 22 normal · 45 lento)",localStorage.getItem("lith_text_speed")||"22");if(v!==null){localStorage.setItem("lith_text_speed",String(Math.max(8,Math.min(60,Number(v)||22))));toast("Velocidade atualizada.")}};const actionForm=$opt("freeActionForm");if(actionForm)actionForm.onsubmit=e=>{e.preventDefault();startOpeningAction()};const actionInput=$opt("freeActionInput");if(actionInput)actionInput.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();startOpeningAction()}});let sx=0,sy=0;document.addEventListener("keydown",e=>{if(e.key==="Escape")closeWorldMap()});document.addEventListener("touchstart",e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});document.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>75&&Math.abs(dy)<65){if(drawerOpen&&((drawerOpen==="left"&&dx<0)||(drawerOpen==="right"&&dx>0)))closeDrawer();else if(!drawerOpen&&sx<24&&dx>75)openDrawer("left");else if(!drawerOpen&&sx>innerWidth-24&&dx< -75)openDrawer("right")}},{passive:true})}
function getClassInfo(){const p=state.personagem||{},raw=p.className||p.classeNome||p.class||p.classe||p.classId||p.classeId||"",label=typeof raw==="object"?(raw.name||raw.nome||raw.label||""):String(raw||"").trim();const key=label.toLowerCase();if(/guer|warrior|cavaleiro/.test(key))return {label:label||"Guerreiro",text:"Seu corpo ainda guarda a memória do treinamento: mãos calejadas, reflexos disciplinados e o instinto de procurar ameaças antes de baixar a guarda."};if(/mag|mage|feitice|arcan/.test(key))return {label:label||"Mago",text:"Uma energia sutil parece vibrar sob sua pele. Mesmo confuso, você sente que o mundo ao redor está cheio de forças que ainda não compreende."};if(/lad|rogue|assass|gatun/.test(key))return {label:label||"Ladino",text:"Seu primeiro impulso é observar antes de agir. Você nota sombras, rotas de fuga e pequenos sinais que poderiam passar despercebidos."};if(/arque|ranger|caçador|cacador/.test(key))return {label:label||"Arqueiro",text:"Seus sentidos procuram movimento entre os troncos. A distância, os ruídos e os espaços entre as árvores parecem fazer sentido para você."};if(/cl[eé]rig|sacer|palad|curande/.test(key))return {label:label||"Clérigo",text:"Uma calma estranha acompanha sua respiração. Por um instante, você sente uma presença protetora — ou talvez seja apenas a esperança de não estar sozinho."};return {label:label||"Aventureiro",text:"Você percebe que seus pertences e sua postura revelam hábitos de alguém que já enfrentou desafios, embora sua memória não consiga organizar essas lembranças."}}
function openingChoices(){choices([{texto:"Explorar a região",action:"explore"},{texto:"Examinar seus pertences",action:"belongings"},{texto:"Seguir o som de água",action:"water"},{texto:"Gritar por ajuda",action:"help"}])}
function startIntro(){const intro=!state.introShown;if(intro){state.introShown=true;state.openingStage="wake";save(true);const l=current(),p=state.personagem||{},hero=p.characterName||"Aventureiro",role=getClassInfo();const text="Você desperta de repente, deitado sobre a terra úmida, sem entender como chegou ali. Por alguns segundos, tudo parece distante: sua cabeça pesa, suas lembranças estão embaralhadas e a última imagem que consegue alcançar se desfaz antes de ganhar sentido. "+l.ambientacao+" "+role.text+" Você é "+hero+", "+role.label+". À sua frente, "+l.abertura+" Por enquanto, só há uma certeza: você está sozinho, em uma floresta desconhecida, e precisa decidir o que fazer.";typeLine(text,"narrator");openingChoices()}else{renderChat();if(!state.chat.length){typeLine("A floresta permanece ao seu redor. A manhã ainda ilumina a trilha, mas cada escolha pode mudar o rumo da sua jornada.","narrator");openingChoices()}else if(current().tipo==="floresta")openingChoices();else choices([{texto:"Conversar com Brogar",cena:"brogar_inicio"},{texto:"Ver os serviços do local",open:"comprar"},{texto:"Ir à Guilda dos Aventureiros",efeitos:[{tipo:"avancarTempo",valor:1},{tipo:"irPara",localId:"guilda_galvorn"}]}])}}
function resolveOpeningAction(action){const map={explore:"explorar a região",belongings:"examinar seus pertences",water:"seguir o som de água",help:"gritar por ajuda",footprints:"examinar as pegadas",trail:"seguir a trilha em direção à cidade"};resolveFreeAction(map[action]||action)}
function resolveFreeAction(raw){const text=String(raw||"").trim();if(!text)return;const q=text.toLowerCase();let reply="Você tenta "+text.charAt(0).toLowerCase()+text.slice(1)+". O silêncio da mata parece responder apenas com o farfalhar das folhas. Você não tem informações suficientes para ter certeza do que existe adiante, então precisa observar melhor o ambiente antes de se comprometer.";if(/pertence|mochila|bolsa|invent[aá]rio|equipamento/.test(q)){const gear=(state.personagem?.equipment||[]).map(x=>x.name).filter(Boolean),items=state.inventario.map(x=>(ITENS[x.id]?.nome||x.id)+" ×"+x.quantidade);reply="Você se senta por um instante e confere o que trouxe consigo. "+(gear.length?"Equipamento: "+gear.join(", ")+". ":"Você não encontra equipamento equipado. ")+(items.length?"Na mochila: "+items.join(", ")+".":"Sua mochila está vazia.")+" Tudo parece estar no lugar, embora ainda não saiba por que veio parar aqui."}else if(/a[gá]ua|riacho|rio|c[oó]rrego|som.*[aá]gua/.test(q)){reply="Você segue o murmúrio entre as árvores. O terreno desce suavemente e, após alguns minutos, revela um riacho estreito de água clara. Pequenas pedras formam uma passagem natural; marcas recentes na lama indicam que algo ou alguém esteve ali."}else if(/ajuda|grit|socorro|cham/.test(q)){reply="Você reúne o ar nos pulmões e chama por ajuda. Sua voz atravessa a mata e assusta um bando de aves. Por um momento, parece ouvir algo distante entre as árvores, mas não consegue distinguir se foi uma resposta ou apenas o eco."}else if(/pegada|rastro/.test(q)){reply="Você se ajoelha para examinar as marcas no solo. São pegadas recentes, parcialmente apagadas pelo orvalho; parecem pertencer a uma pessoa usando botas, e seguem em direção à trilha."}else if(/explor|olhar|observar|procur|investig|rastre|trilha/.test(q)){reply="Você examina a clareira e os arredores com atenção. Encontra uma trilha parcialmente coberta por folhas, algumas pegadas recentes e galhos quebrados na altura de uma pessoa. A trilha parece seguir na direção da cidade, mas também há marcas que levam para dentro da mata."}else if(/cidade|galvorn|eldrador|moridhul|estrada|caminho|sair da floresta/.test(q)){reply="Você procura sinais da cidade e encontra marcas de passagem no solo, quase escondidas pela vegetação. Segui-las parece ser a maneira mais segura de alcançar a estrada, mas a mata ainda reserva caminhos que você não conhece."}else if(/dorm|descans|sentar|deitar/.test(q)){reply="Você tenta descansar, mas o chão úmido e os sons desconhecidos não permitem relaxar por completo. A floresta parece tranquila, embora isso não signifique que seja segura."}typeLine(reply,"narrator");state.openingStage="investigating";advanceMinutes(15);choices([{texto:"Examinar as pegadas",action:"footprints"},{texto:"Seguir a trilha em direção à cidade",action:"trail"},{texto:"Aproximar-se do riacho",action:"water"},{texto:"Continuar observando a clareira",action:"explore"}]);save(true)}
function startOpeningAction(){const input=$("freeActionInput");if(!input)return;const value=input.value.trim();if(!value)return;input.value="";resolveFreeAction(value)}
function startIntroLegacy(){return startIntro()}

/* v11 — reforça a migração de salvamentos antigos sem progresso de IA. */
const MESTRE_URL = "https://lithernia-ai.mobilissued.workers.dev";
function renderHeader(){
  const l=current(), shown=state.aiLocalNome||l.nome;
  $("placeName").textContent=shown;
  $("periodLabel").textContent=PERIOD_LABEL[state.periodo]+" · Dia "+state.dia+" · "+clockText();
  $("locationIcon").textContent=ICON[l.tipo]||"⌖";
  const notice=$opt("localNotice");if(notice)notice.hidden=!state.localNovidade;
  $("sceneTitle").textContent=shown.toUpperCase();
  const scene=$("sceneArt");
  const forestScene=/floresta|bosque|mata|selva|clareira|ra[ií]zes|forest|woods/i.test(shown)||/floresta|bosque|mata|selva/i.test(l.tipo||"");
  scene.dataset.type=forestScene?"floresta":l.tipo;
  scene.style.pointerEvents="none";
  // Controlador de partículas removido; a cena não cria brasas.
  const subtitle=$opt("sceneSubtitle");if(subtitle)subtitle.textContent=state.aiLocalNome?"LOCAL DA AVENTURA":(l.reino?("ARREDORES DE "+l.reino.toUpperCase()):l.nome.toUpperCase());
  const img=$("sceneImage");if(l.imagem){img.hidden=false;img.src=l.imagem;img.alt="Ilustração de "+shown;img.onerror=()=>img.classList.add("image-fallback");img.onload=()=>img.classList.remove("image-fallback")}else{img.hidden=true;img.removeAttribute("src")}
  $("localPanelTitle").textContent=(ICON[l.tipo]||"✦")+" "+shown.toUpperCase();
}
function choices(items){
  const box=$("choices");box.innerHTML="";
  (items||[]).forEach(item=>{
    const label=typeof item==="string"?item:(item.texto||item.label||"Escolher");
    const b=document.createElement("button");b.className="choice";b.textContent=label;
    b.onclick=()=>sendToMaster(label);box.append(b);
  });
}
function setMasterBusy(busy){
  const input=$opt("freeActionInput"),send=$opt("sendAction");
  if(input)input.disabled=busy;if(send)send.disabled=busy;
  // Não bloqueia mapa, menus, imagens nem escolhas durante a resposta do Mestre.
  const form=$opt("freeActionForm");if(form)form.setAttribute("aria-busy",busy?"true":"false");
}
function getMasterFicha(){
  const p=state.personagem||{};
  return {nome:p.characterName||p.nome||"Aventureiro",raça:p.raceName||p.raca||"Humano",classe:p.className||p.classeNome||p.class||p.classe||"Aventureiro",atributos:p.attributes||p.atributos||{},equipamento:{personagem:p.equipment||p.equipamento||[],equipado:state.equipamento||{}}};
}
function compressOldHistory(oldEntries){
  const lines=oldEntries.map(x=>"Jogador: "+String(x.jogador||"").slice(0,180)+" | Mestre: "+String(x.mestre||"").slice(0,220));
  state.aiResumo=[state.aiResumo||"",...lines].filter(Boolean).join("\n").slice(-1800);
}
async function sendToMaster(rawAction){
  const action=String(rawAction||"").trim();if(!action||state.aiBusy)return;
  state.aiBusy=true;setMasterBusy(true);
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),15000);
  const wait=document.createElement("div");wait.className="bubble narrator";wait.textContent="O mestre está narrando...";wait.id="masterWaiting";$("chat").append(wait);$("chat").scrollTop=$("chat").scrollHeight;
  try{
    addChat("player",action);
    const payload={ficha:getMasterFicha(),local:state.aiLocalNome||current().nome,dia:state.dia,hora:clockText(),resumo:state.aiResumo||"",historico:Array.isArray(state.aiHistorico)?state.aiHistorico.slice(-8):[],acao:action};
    const response=await fetch(MESTRE_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),signal:controller.signal});
    let data={};try{data=await response.json()}catch(_){}
    if(data?.erro==="limite"||response.status===429)throw new Error("limite");
    if(!response.ok)throw new Error("HTTP "+response.status+(data?.mensagem?": "+data.mensagem:""));
    if(!data||typeof data.narracao!=="string"||!Array.isArray(data.escolhas))throw new Error("formato");
    addChat("narrator",data.narracao);
    state.aiHistorico=Array.isArray(state.aiHistorico)?state.aiHistorico:[];
    state.aiHistorico.push({jogador:action,mestre:data.narracao});
    state.aiInteracoes=(Number(state.aiInteracoes)||0)+1;
    if(state.aiInteracoes>=10){
      const old=state.aiHistorico.slice(0,Math.max(0,state.aiHistorico.length-8));
      if(old.length){compressOldHistory(old);state.aiHistorico=state.aiHistorico.slice(-8)}
      state.aiInteracoes=0;
    }
    const returnedLocal=String(data.local||"").trim();
    if(returnedLocal){
      const found=Object.entries(LOCAIS).find(([,v])=>String(v.nome||"").toLowerCase()===returnedLocal.toLowerCase());
      if(found){state.localAtual=found[0];state.aiLocalNome="";}else state.aiLocalNome=returnedLocal;
    }
    const minutes=Math.max(0,Math.min(1440,Math.floor(Number(data.minutos_passados)||0)));
    if(minutes)advanceMinutes(minutes);else renderHeader();
    state.aiEscolhas=data.escolhas.map(x=>String(x)).filter(Boolean).slice(0,5);
    choices(state.aiEscolhas);save(true);
  }catch(err){
    const detail=String(err?.message||"erro desconhecido");
    const message=err?.name==="AbortError"?"O Mestre demorou demais para responder. Suas ações foram liberadas; tente novamente.":detail==="limite"?"O mestre está ocupado, tente de novo em alguns segundos.":detail==="formato"?"O Mestre respondeu, mas enviou um formato inesperado.":("Falha ao falar com o Mestre: "+detail);
    addChat("system",message);
  }finally{
    clearTimeout(timeout);
    const waiting=$opt("masterWaiting");if(waiting)waiting.remove();
    state.aiBusy=false;setMasterBusy(false);save(true);
  }
}
function startIntro(){
  const initialChoices=["Explorar a região","Examinar meus pertences","Seguir o som de água","Gritar por ajuda"];
  if(!state.introShown){
    state.introShown=true;state.openingStage="wake";state.aiResumo="";state.aiHistorico=[];state.aiInteracoes=0;state.aiLocalNome="";
    save(true);choices(initialChoices);sendToMaster("começar a aventura");return;
  }
  renderChat();
  if(Array.isArray(state.aiEscolhas)&&state.aiEscolhas.length)choices(state.aiEscolhas);
  else if(!state.aiHistorico?.length){choices(initialChoices);sendToMaster("começar a aventura")}
  else choices(initialChoices);
}
function resolveOpeningAction(action){const map={explore:"Explorar a região",belongings:"Examinar meus pertences",water:"Seguir o som de água",help:"Gritar por ajuda",footprints:"Examinar as pegadas",trail:"Seguir a trilha em direção à cidade"};sendToMaster(map[action]||action)}
function resolveFreeAction(raw){sendToMaster(raw)}
function startOpeningAction(){const input=$opt("freeActionInput");if(!input)return;const value=input.value.trim();if(!value||state.aiBusy)return;input.value="";sendToMaster(value)}

async function init(){try{await loadData();let saved=null;try{saved=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){diagnostic(KEY,e)}state=normalize(saved);state.aiResumo=state.aiResumo||"";state.aiHistorico=Array.isArray(state.aiHistorico)?state.aiHistorico:[];state.aiInteracoes=Number(state.aiInteracoes)||0;state.aiEscolhas=Array.isArray(state.aiEscolhas)?state.aiEscolhas:[];state.aiLocalNome=state.aiLocalNome||"";state.aiBusy=false;wire();renderHeader();renderCharacter();renderLocation();startIntro();save(true)}catch(e){diagnostic("js/world.js · função init()",e);const chat=document.getElementById("chat"),choices=document.getElementById("choices");if(chat)chat.innerHTML='<div class="bubble narrator">A jornada não pôde ser iniciada. Veja o diagnóstico exibido na tela.</div>';if(choices)choices.innerHTML='<button class="choice" onclick="location.reload()">Tentar novamente</button>'}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>init(),{once:true});else init();

/* v16 — versão sincronizada com a barra de ação reorganizada. */


/* v17 — protótipo alternativo: mapa de Aethelia (não substitui Lithernia). */
const AETHELIA_PLACES=[
 {id:"eldrador",name:"Eldrador",kind:"city",region:"Reino das Raízes",subtitle:"A Cidade das Copas",desc:"Capital do Reino das Raízes, cercada por florestas antigas, bosques sagrados e terras férteis.",terrain:"Florestas antigas e planícies férteis"},
 {id:"vilarejo-olmo",name:"Vila do Olmo",kind:"village",region:"Reino das Raízes · Arredores de Eldrador",desc:"Pequena comunidade de agricultores, lenhadores e herbalistas junto a um curso d'água, a uma curta jornada da capital.",terrain:"Campos e bosque"},
 {id:"bosque-raizes",name:"Bosque das Raízes",kind:"forest",region:"Reino das Raízes · Arredores de Eldrador",desc:"Mata ancestral próxima à capital, onde raízes gigantes escondem ruínas e criaturas territoriais.",terrain:"Floresta antiga"},
 {id:"galvorn",name:"Galvorn",kind:"city",region:"Reino das Forjas",subtitle:"A Cidade do Ferro",desc:"Capital do Reino das Forjas, centro de metalurgia, comércio e estradas que conectam minas e oficinas.",terrain:"Colinas, rios e campos"},
 {id:"ponte-dourada",name:"Ponte Dourada",kind:"village",region:"Reino das Forjas · Arredores de Galvorn",desc:"Entreposto de caravanas e mercadores, situado nas estradas que abastecem Galvorn.",terrain:"Colinas e encontro de estradas"},
 {id:"mina-ferrovelho",name:"Mina de Ferrovelho",kind:"ruin",region:"Reino das Forjas · Arredores de Galvorn",desc:"Mina abandonada após um desabamento. Há rumores de galerias mais antigas sob os túneis conhecidos.",terrain:"Mina subterrânea"},
 {id:"moridhul",name:"Moridhul",kind:"fortress",region:"Reino das Encostas",subtitle:"A Fortaleza do Norte",desc:"Capital-fortaleza do Reino das Encostas, erguida entre montanhas frias e passagens perigosas.",terrain:"Montanhas frias e pinhais"},
 {id:"picos-velados",name:"Picos Velados",kind:"mountain",region:"Reino das Encostas · Arredores de Moridhul",desc:"Montanhas geladas próximas à fortaleza, com passagens estreitas, minas antigas e ninhos de grandes predadores.",terrain:"Montanhas nevadas"},
 {id:"ruinas-astrais",name:"Ruínas Astrais",kind:"ruin",region:"Reino das Encostas · Arredores de Moridhul",desc:"Observatório destruído de uma ordem de astrônomos. Símbolos nas pedras parecem acompanhar o movimento das estrelas.",terrain:"Planalto rochoso"},
 {id:"cripta-reis",name:"Cripta dos Reis",kind:"dungeon",region:"Terras neutras · Localização desconhecida",desc:"Masmorra antiga descoberta em uma região isolada de terra firme. Foi selada após a queda de uma dinastia; ninguém sabe quantas câmaras permanecem intactas.",terrain:"Masmorra subterrânea"}
];
function pointInAtlasPolygon(x,y,polygon){
 let inside=false;
 for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
  const xi=polygon[i][0],yi=polygon[i][1],xj=polygon[j][0],yj=polygon[j][1];
  const crosses=((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi);
  if(crosses)inside=!inside;
 }
 return inside;
}
function isAtlasLand(x,y){
 return (MAPA?.mascaraTerra||[]).some(poly=>pointInAtlasPolygon(x,y,poly.pontos||[]));
}
function nearestAtlasLand(x,y){
 let best=null,bestD=Infinity;
 for(let yy=5;yy<=95;yy+=.25)for(let xx=4;xx<=96;xx+=.25){
  if(!isAtlasLand(xx,yy))continue;
  const d=(xx-x)*(xx-x)+(yy-y)*(yy-y);
  if(d<bestD){bestD=d;best={x:xx,y:yy}}
 }
 return best||{x:50,y:50};
}
function applyAtlasCoordinates(){
 const entries=MAPA?.pontos||{};
 for(const p of AETHELIA_PLACES){
  const c=entries[p.id];if(!c)continue;
  let x=Number(c.x),y=Number(c.y);
  if(!isAtlasLand(x,y)){const fixed=nearestAtlasLand(x,y);x=fixed.x;y=fixed.y;console.warn("Ponto corrigido pela máscara de terra:",p.id,x,y)}
  p.xPct=x;p.yPct=y;
  p.x=x*(MAPA.dimensoes?.largura||1600)/100;
  p.y=y*(MAPA.dimensoes?.altura||880)/100;
  p.labelDx=Number(c.label?.dx??15);p.labelDy=Number(c.label?.dy??5);
  p.labelAnchor=c.label?.anchor||"start";
 }
}
let aetheliaMapMode=false;
function getMapPlayerPosition(){
 return travelPoint(state?.viagem)||state?.mapPosicao||mapPointForLocation(String(state?.localAtual||""));
}
const expansionSvg="<g class=\"map-new-continents\"><path d=\"M1010 80 Q1110 15 1240 40 L1390 75 1515 185 1545 330 1490 435 1400 470 1320 420 1220 455 1110 400 1035 300Z\" fill=\"#b9c39d\" stroke=\"#766747\" stroke-width=\"7\"/><path d=\"M970 520 Q1080 465 1190 510 L1300 565 1415 545 1535 625 1570 780 1485 900 1330 960 1170 920 1060 850 990 730Z\" fill=\"#c0c6a2\" stroke=\"#766747\" stroke-width=\"7\"/><path d=\"M800 760 Q875 700 955 745 L1000 850 940 965 835 985 770 895Z\" fill=\"#b5bd96\" stroke=\"#766747\" stroke-width=\"6\"/><path d=\"M1040 235 Q1160 170 1280 230 T1510 290 M1030 670 Q1180 600 1320 675 T1530 760 M850 850 Q900 820 960 860\" fill=\"none\" stroke=\"#8c7048\" stroke-width=\"4\" stroke-dasharray=\"12 9\"/><g fill=\"#74775b\" opacity=\".9\"><path d=\"M1160 120l25 -55 25 55-25 -14zM1205 140l23 -52 23 52-23 -13zM1380 170l27 -60 27 60-27 -15zM1430 195l24 -54 24 54-24 -13zM1110 790l28 -60 28 60-28 -15zM1155 810l26 -58 26 58-26 -14zM1200 830l25 -55 25 55-25 -14z\"/></g><g fill=\"#54734e\" opacity=\".85\"><path d=\"M1080 230l17 -34 17 34-17 -9zM1120 250l18 -36 18 36-18 -9zM1160 230l17 -34 17 34-17 -9z\"/></g><g fill=\"#6d5537\" font-family=\"Georgia\" font-size=\"25\" font-weight=\"bold\" letter-spacing=\"3\"><text x=\"1130\" y=\"55\">SYLVARAN</text><text x=\"1320\" y=\"535\">ZAFIRA</text><text x=\"1030\" y=\"510\">CALADORN</text><text x=\"1120\" y=\"965\">THAROK</text><text x=\"1320\" y=\"115\">SKELD</text></g><g fill=\"#617f83\" font-family=\"Georgia\" font-size=\"19\" font-style=\"italic\"><text x=\"1300\" y=\"490\">MAR DAS ILHAS LIVRES</text><text x=\"1000\" y=\"1040\">OCEANO MERIDIONAL</text><text x=\"1470\" y=\"980\">MAR DE ZAFIRA</text></g></g>";
function mapSvg(){
 const kingdomZones='<g class="map-kingdom-zones" pointer-events="none"><g class="roots-zone"><circle cx="360" cy="330" r="112"/><circle cx="360" cy="330" r="94" class="inner"/></g><g class="forges-zone"><circle cx="1120" cy="484" r="112"/><circle cx="1120" cy="484" r="94" class="inner"/></g><g class="slopes-zone"><circle cx="1232" cy="176" r="112"/><circle cx="1232" cy="176" r="94" class="inner"/></g></g><g class="map-kingdom-titles" pointer-events="none"><text class="roots-title" x="360" y="195" text-anchor="middle">REINO DAS RAÍZES</text><text class="forges-title" x="1120" y="349" text-anchor="middle">REINO DAS FORJAS</text><text class="slopes-title" x="1232" y="55" text-anchor="middle">REINO DAS ENCOSTAS</text></g><g class="map-water-labels" pointer-events="none"><text x="800" y="590" text-anchor="middle">OCEANO CENTRAL</text></g>';
 const pins=AETHELIA_PLACES.map(p=>{
  const kingdom=p.id==="eldrador"?"kingdom-roots":p.id==="galvorn"?"kingdom-forges":p.id==="moridhul"?"kingdom-slopes":"";
  const capital=!!kingdom;
  return '<g class="map-place '+p.kind+' '+kingdom+'" data-map-place="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(p.name)+'"><circle class="pin" cx="'+p.x+'" cy="'+p.y+'" r="'+(capital?19:(p.kind==="city"||p.kind==="fortress"?13:9))+'"/>'+(capital?'<circle class="capital-inner" cx="'+p.x+'" cy="'+p.y+'" r="7"/>':'<circle cx="'+p.x+'" cy="'+p.y+'" r="3" fill="#f3dfb2"/>')+'<text text-anchor="'+(p.labelAnchor||"start")+'" x="'+(p.x+(p.labelDx??15))+'" y="'+(p.y+(p.labelDy??5))+'">'+esc(p.name)+'</text></g>';
 }).join("");
 const questPins=activeMissionMapPlaces().map(p=>'<g class="map-place mission-map-pin" data-map-place="'+esc(p.id)+'" tabindex="0" role="button" aria-label="Local da missão: '+esc(p.name)+'"><circle class="pin" cx="'+p.x+'" cy="'+p.y+'" r="17"/><circle class="mission-pin-core" cx="'+p.x+'" cy="'+p.y+'" r="6"/><text text-anchor="middle" x="'+p.x+'" y="'+(p.y-24)+'">✦ MISSÃO</text><text text-anchor="middle" x="'+p.x+'" y="'+(p.y+34)+'">'+esc(p.name)+'</text></g>').join("");
 const pos=getMapPlayerPosition();
 const player='<g id="mapPlayerMarker" class="radar-marker" transform="translate('+pos.x+' '+pos.y+')" pointer-events="none"><circle class="radar-range" cx="0" cy="0" r="22"/><circle class="radar-range radar-range-inner" cx="0" cy="0" r="14"/><path class="radar-sweep" d="M0 0 L0 -22 A22 22 0 0 1 19.05 -11 Z"/><circle class="radar-core-halo" cx="0" cy="0" r="8"/><circle class="radar-core" cx="0" cy="0" r="5.5"/><circle class="radar-center" cx="0" cy="0" r="1.8"/></g>';
 const overlay='<svg viewBox="0 0 1600 880" preserveAspectRatio="none" role="img" aria-label="Atlas de Lithernia" xmlns="http://www.w3.org/2000/svg"><path class="map-route" id="mapRoutePreview" d="" style="display:none"/>'+kingdomZones+player+pins+questPins+'</svg>';
 return '<div class="lith-map-canvas"><img class="lith-map-base" src="https://www.publicdomainpictures.net/pictures/780000/velka/vintage-fantasy-map-1777007662DtI.jpg" alt="Mapa antigo de fantasia em pergaminho, com florestas e cordilheiras" draggable="false"><div class="lith-map-credit">Atlas de fantasia · Public Domain Pictures · CC0</div>'+overlay+'</div>';
}
function showMapPlace(id){
 const p=AETHELIA_PLACES.find(x=>x.id===id)||activeMissionMapPlaces().find(x=>x.id===id)||Object.values(QUESTS||{}).map(q=>missionMapPlace(q.id)).find(x=>x?.id===id);if(!p)return;selectedMapPlace=id;const modal=$("worldMap");if(modal)modal.classList.remove("map-info-hidden");
 document.querySelectorAll(".map-place").forEach(n=>n.classList.toggle("selected",n.dataset.mapPlace===id));
 const kinds={city:"Cidade principal",fortress:"Fortaleza",village:"Vilarejo",forest:"Floresta",mountain:"Cordilheira",lake:"Região lacustre",swamp:"Pântano",ruin:"Ruína",port:"Porto mercante",island:"Ilha",sea:"Mar / oceano",dungeon:"Masmorra"};
 const canEnterCity=p.kind==="city"&&!!window.CIDADES?.[p.id]&&cityIsCurrentLocation(p.id)&&!state.viagem;
 const info=$("worldMapInfo");info.innerHTML='<div class="map-info-kicker">'+(p.missionId?"✦ CONTRATO ATIVO · "+esc(p.missionName):esc(p.region))+'</div><h2 class="map-info-title">'+esc(p.name)+'</h2><span class="map-info-type">'+(p.missionId?"Local da missão":(kinds[p.kind]||"Local"))+'</span>'+(p.subtitle?'<p><b>'+esc(p.subtitle)+'</b></p>':'')+'<p class="map-info-copy">'+esc(p.desc)+'</p><div class="map-info-meta"><b>Terreno:</b> '+esc(p.terrain)+'<br><b>Região:</b> '+esc(p.region)+'</div><button class="map-route-btn" id="mapTraceRoute">'+(canEnterCity?"Entrar na cidade":"Traçar rota")+'</button><div id="mapTravelStatus">'+(canEnterCity?'<div class="map-route-note">Você chegou a '+esc(p.name)+'. Entre para explorar a cidade.</div>':'')+'</div>';
 $("mapTraceRoute").onclick=()=>canEnterCity?enterCity(p.id):traceMapRoute(p);
}
function traceMapRoute(p){
 if(state.viagem){toast("Você já está em uma viagem. Conclua ou cancele antes de traçar outra rota.");return}
 const start=getMapPlayerPosition(),destino={x:p.x,y:p.y},distancia=Math.hypot(destino.x-start.x,destino.y-start.y);if(distancia<1){toast("Você já está neste local.");return}const km=Math.max(1,Math.round(distancia*2)),horas=Math.max(1,Math.ceil(km/4));
 state.rotaSelecionada={destinoId:p.id,nomeDestino:p.name,origem:{x:start.x,y:start.y},destino,controle:{x:(start.x+destino.x)/2,y:Math.min(start.y,destino.y)-55},distanciaKm:km,duracaoHoras:horas,horasPercorridas:0,progresso:0};
 save(true);const note=$opt("mapRouteNote");if(note)note.textContent="Rota calculada: "+km+" km · aproximadamente "+horas+" horas caminhando.";
 updateMapTravelDisplay();
}
function aplicarZoomMapa(art,zoom,fx=art.clientWidth/2,fy=art.clientHeight/2){
 const canvas=art.querySelector(".lith-map-canvas");if(!canvas||!art.clientWidth)return;
 const largura=canvas.offsetWidth||art.clientWidth,altura=canvas.offsetHeight||art.clientHeight;
 const cx=(art.scrollLeft+fx)/largura,cy=(art.scrollTop+fy)/altura;
 lithMapZoom=Math.max(1,Math.min(5,zoom));
 const w=art.clientWidth*lithMapZoom,h=art.clientHeight*lithMapZoom;
 canvas.style.setProperty("width",w+"px","important");
 canvas.style.setProperty("height",h+"px","important");
 art.scrollLeft=lithMapZoom===1?0:cx*w-fx;
 art.scrollTop=lithMapZoom===1?0:cy*h-fy;
}
function bindMapTouchZoom(art){
 if(art.dataset.zoomPronto)return;art.dataset.zoomPronto="1";
 let startDistance=0,startZoom=1,lastX=0,lastY=0,mode="";
 const distance=(a,b)=>Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
 art.addEventListener("touchstart",e=>{
  if(e.touches.length===2){mode="pinch";startDistance=distance(e.touches[0],e.touches[1]);startZoom=lithMapZoom}
  else if(e.touches.length===1){mode="pan";lastX=e.touches[0].clientX;lastY=e.touches[0].clientY}
 },{passive:false});
 art.addEventListener("touchmove",e=>{
  if(mode==="pinch"&&e.touches.length===2){
   e.preventDefault();const a=e.touches[0],b=e.touches[1],r=art.getBoundingClientRect();
   aplicarZoomMapa(art,startZoom*(distance(a,b)/Math.max(1,startDistance)),(a.clientX+b.clientX)/2-r.left,(a.clientY+b.clientY)/2-r.top);
  }else if(mode==="pan"&&e.touches.length===1){
   e.preventDefault();const t=e.touches[0];
   art.scrollLeft-=t.clientX-lastX;art.scrollTop-=t.clientY-lastY;lastX=t.clientX;lastY=t.clientY;
  }
 },{passive:false});
 art.addEventListener("touchend",e=>{
  if(e.touches.length===0)mode="";
  else if(e.touches.length===1){mode="pan";lastX=e.touches[0].clientX;lastY=e.touches[0].clientY}
 },{passive:true});
 new ResizeObserver(()=>aplicarZoomMapa(art,lithMapZoom)).observe(art);
}
function openWorldMap(){
 const modal=$("worldMap");modal.classList.add("open","map-info-hidden");modal.setAttribute("aria-hidden","false");
 const art=$("worldMapArt");art.innerHTML=mapSvg();selectedMapPlace=null;lithMapZoom=1;art.scrollTop=0;art.scrollLeft=0;
 aplicarZoomMapa(art,1);
 bindMapTouchZoom(art);
 $("worldMapInfo").innerHTML="";
 art.querySelectorAll("[data-map-place]").forEach(el=>{
  el.addEventListener("click",()=>showMapPlace(el.dataset.mapPlace));
  el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();showMapPlace(el.dataset.mapPlace)}});
 });
 if(state.viagem||state.rotaSelecionada){const target=AETHELIA_PLACES.find(p=>p.id===(state.viagem||state.rotaSelecionada).destinoId);if(target)showMapPlace(target.id);updateMapTravelDisplay();if(state.viagem)runMapTravel();}
}
