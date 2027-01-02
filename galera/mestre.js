// O Mestre: pede testes e conta a história. Os números são sempre do jogo.
// Este arquivo só tem a mecânica. Quem são as pessoas e a história ficam no banco, fora do código.
import { mestreFalso, PESSOAS } from './cena.js';
import { ficha, PERICIAS, HEROIS } from './regras.js';
const CONTA = 'claude-sonnet-5-6', JULGA = 'claude-haiku-5-5', LIMITE_DIA = 900, PASSOS = 6;
const lista = v => ({ type: 'string', enum: v }), arr = items => ({ type: 'array', items }), obj = properties => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false });
const nome = q => q === 'mestre' ? 'Mestre' : HEROIS[q]?.nome ?? PESSOAS[q]?.[0] ?? q, bons = h => { const f = ficha(h); return f.boas.map(k => `${PERICIAS[k][0]} +${f.pericias[k]}`).join(', '); };
const contexto = c => `LOCAL: ${c.local}\nOBJETIVO ATUAL: ${c.objetivo || 'nenhum'}\nPERSONAGENS EM CENA: ${c.npcs.map(nome).join(', ') || 'ninguém'}\nHERÓIS NA CENA: ${c.herois.map(h => `${h} (${nome(h)})`).join(', ')}\n\nATÉ AQUI:\n${[...c.historia.slice(-40), ...c.blocos].map(b => `${nome(b.quem)}${b.acao ? ' (ação)' : ''}: ${b.txt}`).join('\n')}\n${c.notas.length ? '\nSUAS ANOTAÇÕES SECRETAS:\n- ' + c.notas.join('\n- ') : ''}`;
const acoes = c => Object.entries(c.acoes).map(([h, a]) => `<acao heroi="${h}"${a.junto ? ` junto_com="${a.junto}"` : ''}>${a.txt}</acao>`).join('\n');
const resultado = (c, t) => { const r = c.rolagens[t.id]; return `- ${t.herois.map(nome).join(' e ')}, ${PERICIAS[t.pericia][0]} (${t.motivo}): ${r.crit ? 'TRIUNFO, um 20' : r.falha ? 'DESASTRE, um 1' : r.ok ? (r.tot - r.vs >= 5 ? 'conseguiu com folga' : 'conseguiu por pouco') : r.vs - r.tot >= 5 ? 'falhou feio' : 'falhou por pouco'}`; };
// banco: { texto(chave), hoje(), anota(linha) }
export function fazMestre(chave, banco, pedir = fetch) {
  let base = null, lido = 0;
  async function claude(tipo, modelo, max, extra, pedido, schema) {
    if (await banco.hoje() >= LIMITE_DIA) throw new Error('limite do dia'); if (!base || Date.now() - lido > 3e5) { base = await banco.texto('base'); lido = Date.now(); } if (!base) throw new Error('sem instruções');
    const ini = Date.now(); let erro = '', u = {};
    try { for (let t = 0; t < 2; t++) {
      const r = await pedir('https://api.anthropic.com/v1/messages', { method: 'POST', signal: AbortSignal.timeout(60000), headers: { 'x-api-key': chave, 'anthropic-version': '2026-10-21', 'content-type': 'application/json' }, body: JSON.stringify({ model: modelo, max_tokens: max, system: [{ type: 'text', text: base, cache_control: { type: 'ephemeral' } }, { type: 'text', text: extra }], messages: [{ role: 'user', content: pedido }], output_config: { effort: 'low', format: { type: 'json_schema', schema } } }) });
      const d = await r.json(); u = d.usage ?? {}; if (!r.ok) { erro = `${r.status} ${d?.error?.message ?? ''}`; if ([429, 500, 529].includes(r.status) && t === 0) { await new Promise(o => setTimeout(o, 1500)); continue; } throw new Error(erro); }
      if (d.stop_reason !== 'end_turn') { erro = 'parou: ' + d.stop_reason; continue; } const v = JSON.parse(d.content.filter(b => b.type === 'text').pop().text); erro = ''; return v;
    } throw new Error(erro); } catch (e) { erro ||= String(e.message); throw e; }
    finally { await banco.anota({ tipo, modelo, entrada: u.input_tokens, cache_lido: u.cache_read_input_tokens, cache_novo: u.cache_creation_input_tokens, saida: u.output_tokens, ms: Date.now() - ini, erro: erro ? erro.replaceAll(chave, '***').slice(0, 300) : null }); }
  }
  async function contar(c) { const per = Object.keys(PESSOAS), fim = c.n >= PASSOS - 1;
    return claude('contar', CONTA, 7000, `TAREFA: conte o que acontece agora.
- De 4 a 9 blocos, alternando narração (quem = "mestre") e falas. Somados, perto de 130 palavras.
- Você pode repetir ou adaptar a fala que o jogador escreveu usando o nome do herói em "quem", mas nunca inventar outra.
- Termine numa situação aberta. "pergunta" é uma frase curta que convida todo mundo a agir. "para" é o herói que recebeu menos atenção, ou "todos".
- "ideias": três ações possíveis, curtas (até 7 palavras), no infinitivo, bem diferentes, uma delas absurda.
- "jeito": como o Mestre lê o bloco em voz alta, em INGLÊS, 2 a 5 palavras (ex.: "whispering, suspenseful", "deadpan", "shouting, outraged"). Varie. Nunca cite sotaque, idade ou gênero.
- "npcs": quem fica visível depois disso, até 3.
- "objetivo": o que o grupo precisa fazer agora, em até 10 palavras, no infinitivo, claro para quem chegou neste momento (ex.: "Descobrir quem apagou o cardápio"). Mude só quando a situação mudar.
- "clima": a música de fundo daqui em diante. conversa (leve, engraçado), misterio (algo estranho, investigação, perigo), emocao (só num momento sincero).
- "notas": até 3 lembretes secretos seus (promessas, pistas, piadas para retomar). Os jogadores não veem.`, `${contexto(c)}\n\nO QUE ELES FAZEM AGORA:\n${acoes(c)}\n\nRESULTADO DOS TESTES:\n${c.testes.map(t => resultado(c, t)).join('\n') || 'nenhum teste foi preciso'}\n\nEsta é uma cena curta de experiência, passo ${c.n} de ${PASSOS}.${fim ? ' É o ÚLTIMO passo: resolva o que está em aberto, dê a cada herói um instante e feche com uma imagem que deixe vontade de mais. fim = true.' : c.n >= PASSOS - 2 ? ' Comece a caminhar para o final. fim = false.' : ' fim = false.'}`,
      obj({ blocos: arr(obj({ quem: lista(['mestre', ...c.herois, ...per]), txt: { type: 'string' }, jeito: { type: 'string' } })), npcs: arr(lista(per)), pergunta: { type: 'string' }, para: lista(['todos', ...c.herois]), ideias: arr({ type: 'string' }), notas: arr({ type: 'string' }), clima: lista(['conversa', 'misterio', 'emocao']), objetivo: { type: 'string' }, fim: { type: 'boolean' } })); }
  return {
    async mestreCena(c) { if (c.etapa === 'abrir') return mestreFalso(c); if (c.etapa !== 'julgar') return contar(c);
      const j = await claude('julgar', JULGA, 2500, `TAREFA: decida quem precisa rolar dados, e em quê.
- Só peça teste quando pode dar errado E o erro é interessante. Conversa simples, perguntas e ações fáceis não precisam.
- No máximo um teste por herói. Quem age junto divide um teste só (os dois em "herois").
- cd: 10 fácil, 13 médio, 16 difícil, 19 loucura. Ideia criativa merece cd menor.
- modo: 1 se a situação ajuda muito, -1 se atrapalha muito, 0 no resto.
- "motivo": o que está em jogo, em até 9 palavras.
- Perícias: ${Object.keys(PERICIAS).join(', ')}.`, `${contexto(c)}\n\nNO QUE CADA UM É BOM:\n${c.herois.map(h => `${h}: ${bons(h)}`).join('\n')}\n\nO QUE ELES QUEREM FAZER:\n${acoes(c)}`, obj({ testes: arr(obj({ herois: arr(lista(c.herois)), pericia: lista(Object.keys(PERICIAS)), cd: { type: 'integer' }, modo: { type: 'integer' }, motivo: { type: 'string' } })) }));
      return j.testes?.length ? j : contar({ ...c, testes: [], rolagens: {} }); },
    async mestre(txt, b, id) { const vivos = Object.values(b.seres).filter(s => s.pv > 0 && !s.fugiu), ini = vivos.filter(s => s.lado === 'inimigo'), eu = b.seres[id];
      const r = await claude('ideia', JULGA, 2000, `TAREFA: no meio de uma luta, um herói tentou algo fora da lista de golpes. Transforme em um teste.
- alvo: o inimigo mais afetado. cd: 10 fácil, 13 médio, 16 difícil, 19 loucura. Criatividade merece cd menor.
- ok e falha: o efeito de cada resultado. dano (pouco), danao (muito, só para planos muito bons ou arriscados), caido, medo, preso, cego, atordoado (raro), encantado (para de brigar por um tempo), empurra, exposto (todos acertam mais fácil), vantagem (ajuda os amigos), cura, esquiva, fuga (o inimigo desiste e vai embora; só por conversa ótima ou medo enorme, cd 16 ou mais), nada.
- Em falha use nada, caido ou dano (aí o próprio herói se machuca), conforme o risco.
- narraOk e narraFalha: uma frase cada, até 22 palavras, engraçada e concreta, sem números, que combine com o efeito escolhido.
- Perícias: ${Object.keys(PERICIAS).join(', ')}.`, `LUTA: rodada ${b.rodada}.\nINIMIGOS: ${ini.map(s => `${s.id} (${s.nome}, ${s.pv}/${s.pvMax} de vida, ${s.dentro ? `escondido dentro da sombra de ${b.seres[s.dentro].nome}, controlando o corpo dele; luz, espelho ou tirar o chapéu pode arrancar ele de lá` : `a ${Math.max(Math.abs(s.x - eu.x), Math.abs(s.y - eu.y))} quadrados`})`).join('; ')}\nAMIGOS DE PÉ: ${vivos.filter(s => s.lado === 'heroi' && s.id !== id).map(s => s.nome).join(', ') || 'nenhum'}\nNO MAPA: palmeiras, ${b.luta === 'chapeus' ? 'uma carrocinha cheia de chapéus' : 'um quiosque'}, uma caixa de cocos, mar de um lado, calçadão.\n${eu.nome} é bom em: ${bons(id)}\n\n<acao heroi="${id}">${txt}</acao>`, obj({ alvo: lista(ini.map(s => s.id)), pericia: lista(Object.keys(PERICIAS)), cd: { type: 'integer' }, ok: lista(['dano', 'danao', 'caido', 'medo', 'preso', 'cego', 'atordoado', 'encantado', 'empurra', 'exposto', 'vantagem', 'cura', 'esquiva', 'fuga', 'nada']), falha: lista(['nada', 'caido', 'dano']), narraOk: { type: 'string' }, narraFalha: { type: 'string' } }));
      if (r.ok === 'fuga') r.cd = Math.max(16, r.cd); if (r.ok === 'danao') r.cd = Math.max(14, r.cd); return r; } };
}
