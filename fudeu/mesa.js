// A mesa: quem está jogando, com qual herói, e a luta em andamento. Roda no servidor.
// banco: { pegar(codigo) -> {v, estado, tokens} | null, criar(codigo, linha) -> bool, trocar(codigo, v, linha) -> bool, hoje() -> n }
import { novaBatalha, jogar, adivinhar } from './motor.js';
import { HEROIS, LUTAS } from './regras.js';
const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ', AUSENTE = 60e3, MAX = 8, GUARDA = 160;
const nega = (m, s = 400) => { throw Object.assign(new Error(m), { regra: true, status: s }); };
const alea = (n, abc) => { const u = crypto.getRandomValues(new Uint8Array(n)); return [...u].map(x => abc[x % abc.length]).join(''); };
const hash = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(x => x.toString(16).padStart(2, '0')).join('');
const limpo = (t, n) => String(t ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, n);
function publico(l, jid, agora) { const e = l.estado; return { v: l.v, codigo: e.codigo, eu: jid, dono: e.dono === jid, tela: e.tela, jogadores: Object.fromEntries(Object.entries(e.jogadores).map(([k, j]) => [k, { nome: j.nome, heroi: j.heroi, aqui: agora - j.visto < 20e3 }])), luta: e.luta ? { ...e.luta, ev: [] } : null }; }
// quem este jogador pode controlar: o próprio herói, os que ninguém pegou e os de quem sumiu
export function podeControlar(e, jid, id, agora = Date.now()) { const d = Object.entries(e.jogadores).find(([, j]) => j.heroi === id); return !d || d[0] === jid || agora - d[1].visto > AUSENTE; }
export async function tratar(p, banco, { mestre, agora = Date.now, rng = Math.random } = {}) {
  const T = agora(), op = p.op;
  if (op === 'criar') { if (await banco.hoje() >= 150) nega('Muitas mesas hoje. Tente amanhã.', 429); const token = alea(32, LETRAS + 'abcdefghijkmnpqrstuvwxyz23456789'), jid = alea(8, LETRAS), th = await hash(token); for (let i = 0; i < 6; i++) { const codigo = alea(4, LETRAS), l = { v: 1, estado: { codigo, dono: jid, tela: 'sala', jogadores: { [jid]: { nome: limpo(p.nome, 20) || 'Alguém', heroi: null, visto: T } }, luta: null, evs: [] }, tokens: { [th]: jid } }; if (await banco.criar(codigo, l)) return { token, mesa: publico(l, jid, T) }; } nega('Não deu para criar. Tente de novo.', 503); }
  const codigo = String(p.codigo || '').toUpperCase(); if (!/^[A-Z]{4}$/.test(codigo)) nega('Código com 4 letras.'); const th = p.token ? await hash(String(p.token)) : null;
  // o Mestre pensa antes, para não segurar a mesa enquanto isso
  let ideia = null; if (op === 'cmd' && p.cmd?.c === 'ideia') { const txt = limpo(p.cmd.texto, 240); if (!txt) nega('Escreva alguma coisa.'); const l = await banco.pegar(codigo); if (!l || !l.tokens[th]) nega('Mesa não encontrada.', 404); const h = l.estado.luta?.seres?.[p.id]; if (!h || !h.acao || h.pronto || h.pv <= 0) nega('Você já usou a ação.'); ideia = { ...adivinhar(txt), texto: txt }; if (mestre) try { ideia = { ...ideia, ...await mestre(txt, l.estado.luta, p.id) }; } catch { /* sem Mestre: fica o palpite */ } }
  for (let t = 0; t < 7; t++) {
    const l = await banco.pegar(codigo); if (!l) nega('Mesa não encontrada.', 404); const e = l.estado, v = l.v; let jid = th && l.tokens[th], novo = null, mudou = false, token;
    if (op === 'entrar' && !jid) { if (Object.keys(e.jogadores).length >= 24) nega('A mesa está cheia.'); token = alea(32, LETRAS + 'abcdefghijkmnpqrstuvwxyz23456789'); jid = alea(8, LETRAS); l.tokens[await hash(token)] = jid; e.jogadores[jid] = { nome: limpo(p.nome, 20) || 'Alguém', heroi: null, visto: T }; mudou = true; }
    if (!jid) nega('Entre na mesa de novo.', 401); const eu = e.jogadores[jid]; if (T - eu.visto > 8e3) { eu.visto = T; mudou = true; }
    if (op === 'heroi') { const h = p.heroi; if (h) { if (!Object.hasOwn(HEROIS, h)) nega('Herói desconhecido.'); const d = Object.entries(e.jogadores).find(([k, j]) => k !== jid && j.heroi === h); if (d) { if (T - d[1].visto < AUSENTE) nega(`${d[1].nome} já pegou esse.`); d[1].heroi = null; } eu.heroi = h; } else eu.heroi = null; eu.visto = T; mudou = true; }
    else if (op === 'comecar') { if (!Object.hasOwn(LUTAS, p.luta)) nega('Luta desconhecida.'); if (e.tela === 'luta' && e.luta && !e.luta.fim) nega('Já tem uma luta rolando.'); const ids = [...new Set((Array.isArray(p.herois) ? p.herois.slice(0, 20) : []).filter(h => Object.hasOwn(HEROIS, h)))].slice(0, MAX); for (const j of Object.values(e.jogadores)) if (j.heroi && T - j.visto < AUSENTE && !ids.includes(j.heroi)) ids.push(j.heroi); if (!ids.length) nega('Escolham pelo menos um herói.'); e.luta = novaBatalha(ids.slice(0, 6), p.luta, { rng }); e.luta.partida = alea(6, LETRAS); e.evs = e.luta.ev; e.luta.ev = []; e.tela = 'luta'; mudou = true; }
    else if (op === 'cmd') { if (e.tela !== 'luta' || !e.luta) nega('Não tem luta agora.'); if (!podeControlar(e, jid, p.id, T)) nega('Esse herói é de outra pessoa.'); const c = p.cmd || {}; if (!['mover', 'usar', 'pronto', 'voltar', 'ideia'].includes(c.c)) nega('Comando desconhecido.'); jogar(e.luta, String(p.id), ideia ? { c: 'ideia', ...ideia } : { c: c.c, x: Number(c.x), y: Number(c.y), p: c.p, alvo: c.alvo }, rng); if (ideia?.narra) e.luta.ev.push({ n: ++e.luta.seq, t: 'mestre', txt: limpo(ideia.narra, 300) }); e.evs = e.evs.concat(e.luta.ev).slice(-GUARDA); e.luta.ev = []; mudou = true; }
    else if (op === 'sala') { if (e.luta && !e.luta.fim && e.dono !== jid) nega('Só quem criou a mesa pode encerrar a luta.'); e.tela = 'sala'; e.luta = null; e.evs = []; mudou = true; }
    else if (op === 'sair') { eu.heroi = null; eu.visto = 0; mudou = true; } else if (op !== 'ver' && op !== 'entrar') nega('Pedido desconhecido.');
    if (mudou) { l.v = v + 1; if (!await banco.trocar(codigo, v, l)) { await new Promise(o => setTimeout(o, 25 + Math.random() * 90)); continue; } }
    if (op === 'ver' && p.v === l.v) return { igual: true }; const m = publico(l, jid, T); if (m.luta) m.luta.ev = e.evs.filter(x => x.n > (p.partida === m.luta.partida ? p.seq | 0 : 0)); return { ...(token ? { token } : {}), mesa: m };
  } nega('Muita gente ao mesmo tempo. Tente de novo.', 409);
}
