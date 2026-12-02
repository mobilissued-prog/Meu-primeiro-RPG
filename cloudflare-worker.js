/**
 * Lithernia — Cloudflare Worker / Gemini API
 * Configure GEMINI_API_KEY em Configurações > Variáveis e segredos como Segredo.
 */
const CORS={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Access-Control-Max-Age":"86400"};
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8",...CORS}})}
export default {async fetch(request,env){
 if(request.method==="OPTIONS")return new Response(null,{status:204,headers:CORS});
 if(request.method!=="POST")return json({erro:"metodo",mensagem:"Use POST."},405);
 if(!env.GEMINI_API_KEY)return json({erro:"configuracao",mensagem:"A chave GEMINI_API_KEY não está configurada no Worker."},500);
 let input;try{input=await request.json()}catch{return json({erro:"json",mensagem:"Pedido inválido."},400)}
 const ficha=input.ficha||{},local=String(input.local||"floresta"),dia=Number(input.dia)||1,hora=String(input.hora||"08:00"),resumo=String(input.resumo||"").slice(-1800),historico=Array.isArray(input.historico)?input.historico.slice(-8):[],acao=String(input.acao||"").slice(0,1000);
 if(!acao)return json({erro:"acao",mensagem:"A ação está vazia."},400);
 const system=`Você é o Mestre de RPG de Lithernia, fantasia medieval dark fantasy. Narre em português brasileiro, em segunda pessoa, com imersão e continuidade. Nunca escolha ações pelo jogador nem diga que ele fez algo que não declarou. Respeite ficha, raça, classe, atributos e equipamento. Não invente alterações de PV, mana, ouro, XP, inventário ou atributos: o código do jogo controla esses valores. Você controla a ficção, NPCs, ambiente, descobertas e consequências narrativas. Se a ação for "começar a aventura", abra com o personagem acordando desnorteado numa floresta pela manhã, usando nome, raça e classe fornecidos, com atmosfera e detalhes sensoriais. Dê 2 a 4 escolhas curtas e distintas que preservem a agência. Responda SOMENTE JSON válido, sem markdown, com estas propriedades: {"narracao":"texto","escolhas":["opção 1","opção 2"],"minutos_passados":15,"local":"nome do local"}. minutos_passados deve ser inteiro de 0 a 60, normalmente 10-20; não avance tempo em diálogos instantâneos. local deve ser o nome do local atual ou o novo local se o personagem realmente chegou a outro lugar. Não mude o local sem ação que justifique isso.`;
 const payload={systemInstruction:{parts:[{text:system}]},contents:[{role:"user",parts:[{text:"Contexto atual do jogo em JSON:\n"+JSON.stringify({ficha,local,dia,hora,resumo,historico,acao})}]}],generationConfig:{temperature:0.9,maxOutputTokens:900,responseMimeType:"application/json"}};
 const modelos=["gemini-3.5-flash","gemini-3.8-flash","gemini-3.5-flash-lite"];
 let upstream,body={},ultimoErro="";
 for(const modelo of modelos){
  try{
   upstream=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+modelo+":generateContent",{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":env.GEMINI_API_KEY},body:JSON.stringify(payload)});
   try{body=await upstream.json()}catch{body={}}
  }catch(err){
   ultimoErro=String(err?.message||err||"erro desconhecido").slice(0,500);
   continue;
  }
  if(upstream.ok)break;
  const status=upstream.status;
  const msg=body?.error?.message||"A Gemini recusou a solicitação sem explicar o motivo.";
  if(status===429)return json({erro:"limite",statusGemini:429,codigoGemini:body?.error?.status||"RESOURCE_EXHAUSTED",mensagem:msg},429);
  if(![500,502,503,504].includes(status))return json({erro:"gemini",statusGemini:status,codigoGemini:body?.error?.status||"sem código",mensagem:msg,modelo,detalhes:JSON.stringify(body?.error?.details||[]).slice(0,1200)},502);
  ultimoErro="HTTP "+status+" em "+modelo+": "+msg;
 }
 if(!upstream?.ok){
  return json({erro:"gemini_indisponivel",statusGemini:upstream?.status||502,mensagem:"Os modelos do Mestre estão temporariamente sobrecarregados. O sistema tentou automaticamente mais de um modelo. Tente novamente em instantes.",detalhe:ultimoErro,modelosTentados:modelos},502);
 }
 const text=body?.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("")||"";let result;
 try{result=JSON.parse(text.trim().replace(/^\x60\x60\x60(?:json)?/i,"").replace(/\x60\x60\x60$/,"").trim())}catch{return json({erro:"resposta",mensagem:"O Mestre retornou uma resposta fora do formato esperado."},502)}
 if(typeof result.narracao!=="string"||!Array.isArray(result.escolhas))return json({erro:"resposta"},502);
 return json({narracao:result.narracao,escolhas:result.escolhas.map(x=>String(x)).filter(Boolean).slice(0,4),minutos_passados:Math.max(0,Math.min(60,Math.floor(Number(result.minutos_passados)||0))),local:String(result.local||local)});
}};
