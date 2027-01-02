// Motor de combate: puro, sem tela e sem rede. O celular e o servidor usam o mesmo arquivo.
import { ficha, INIMIGOS, LUTAS, MAPAS, REGRAS_SINDICO, PERICIAS, CONDS, ATR } from './regras.js';
const PARADO = ['atordoado', 'dormindo'];
export const dist = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
export const vivos = (b, lado) => Object.values(b.seres).filter(s => s.pv > 0 && !s.fugiu && (!lado || s.lado === lado));
const d = (r, n) => 1 + Math.floor(r() * n);
export function rolar(r, txt, crit) { // '2d6' -> {t, ds}
  const ds = []; if (txt) for (const p of txt.split('+')) { const [n, f] = p.split('d').map(Number); for (let i = 0; i < n * (crit ? 2 : 1); i++) ds.push([d(r, f), f]); }
  return { t: ds.reduce((a, x) => a + x[0], 0), ds: ds.map(x => x[0]) };
}
const ev = (b, e) => { b.ev.push({ ...e, i: ++b.seq }); };
const bloqueado = (b, x, y) => x < 0 || y < (b.mar || 0) || x >= b.w || y >= b.h || b.bloq.some(q => q[0] === x && q[1] === y);
const quem = (b, x, y) => Object.values(b.seres).find(s => s.x === x && s.y === y && !s.fugiu && (s.pv > 0 || s.lado === 'heroi'));
export function visao(b, a, c) { // linha reta: só parede atrapalha
  const n = dist(a, c); for (let i = 1; i < n; i++) { const x = Math.round(a.x + (c.x - a.x) * i / n), y = Math.round(a.y + (c.y - a.y) * i / n); if (b.bloq.some(q => q[0] === x && q[1] === y)) return false; } return true;
}
export function novaBatalha(ids, luta, { nivel = 1, usos = {}, pv = {}, rng = Math.random, fichas } = {}) {
  const L = LUTAS[luta], M = MAPAS[L.mapa], b = { v: 1, luta, mapa: L.mapa, w: M.w, h: M.h, bloq: M.bloq, mar: M.mar || 0, rodada: 1, fase: 'herois', fim: null, seres: {}, zonas: [], regra: null, ev: [], seq: 0 };
  const col = [3, 4, 2, 5, 1, 6];
  ids.forEach((id, i) => { const f = fichas?.[id] || ficha(id, nivel); b.seres[id] = { ...f, lado: 'heroi', x: col[i % 6], y: 10 + (i > 3 ? 1 : 0), pv: pv[id] ?? f.pvMax, usos: { ...usos[id] }, conds: {}, buffs: {}, mov: f.desl, acao: 1, bonus: 1, pronto: false, feito: {} }; });
  const n = Math.max(1, ids.length), g = [...L.grupo.slice(0, n < 2 ? 1 : n < 3 ? Math.max(1, L.grupo.length - 1) : 9), ...L.mais.slice(0, Math.max(0, n - 3))], ps = [[3, 3], [1, 4], [6, 4], [4, 2], [2, 2], [5, 3], [0, 3]], ct = {};
  g.forEach((t, i) => { const q = INIMIGOS[t]; ct[t] = (ct[t] || 0) + 1; const k = t + ct[t], f = (q.escala ? q.escala[0] + n * q.escala[1] : q.chefe ? .5 + n * .15 : n < 3 ? .7 : 1) * (n === 1 ? .6 : 1), pvM = Math.round(q.pv * f);
    b.seres[k] = { id: k, tipo: t, lado: 'inimigo', nome: q.nome + (g.filter(z => z === t).length > 1 ? ' ' + ct[t] : ''), x: ps[i][0], y: ps[i][1], pv: pvM, pvMax: pvM, ca: q.ca, desl: q.desl, mods: q.mods, salva: q.mods, resiste: q.resiste || [], imune: [], conds: {}, buffs: {}, feito: {}, chefe: !!q.chefe }; });
  ev(b, { t: 'rodada', r: 1 }); anunciar(b, rng); return b;
}
// ---- El Sombrero ----
const FORA = -99, chapeleiro = b => Object.values(b.seres).find(s => s.tipo === 'sombrero' && s.pv > 0);
const livre = (b, c, max = 3) => { for (let n = 1; n <= max; n++) for (let y = c.y - n; y <= c.y + n; y++) for (let x = c.x - n; x <= c.x + n; x++) if (dist(c, { x, y }) === n && !bloqueado(b, x, y) && !quem(b, x, y)) return [x, y]; return null; };
function sair(b, s, pego, r = Math.random) { const h = b.seres[s.dentro]; if (!h) return; const p = livre(b, h, 9) || [3, 3]; delete h.chapeu; s.dentro = null; [s.x, s.y] = p; if (pego) s.buffs.exposto = 1; ev(b, { t: 'saida', id: s.id, alvo: h.id, x: s.x, y: s.y, pego: !!pego }); if (pego) { devolver(b, s); ferir(b, s, rolar(r, '2d8').t, 'luz'); } }
function devolver(b, s) { if (!s.saque?.length) return; for (const [h, p] of s.saque) { const q = b.seres[h]; if (q && q.usos[p] > 0) q.usos[p]--; } ev(b, { t: 'devolve', id: s.id, alvos: [...new Set(s.saque.map(x => x[0]))] }); s.saque = []; }
function chapeu(b, r, s, hs) { const op = hs.filter(h => !h.chapeu).sort((a, c) => dist(s, a) - dist(s, c)); if (!op.length) return; const h = op[Math.floor(r() * Math.min(2, op.length))]; ev(b, { t: 'oferta', id: s.id, alvo: h.id }); const R = d20(b, r, h, { bonus: h.salva.sab, vs: 13, motivo: 'Recusar o chapéu', tipo: 'salva' }); if (!R.ok) h.chapeu = 1; ev(b, { t: 'chapeu', id: h.id, ok: !R.ok }); }
// quanto mais servos, menores eles são
function servos(b, r, s) { const n = [1, 2, 4][Math.floor(r() * 3)], hs = vivos(b, 'heroi').length, t = 'servo' + n, q = INIMIGOS[t], novos = []; for (let i = 0; i < n; i++) { const p = livre(b, s, 4); if (!p) break; const k = t + '_' + (b.ns = (b.ns || 0) + 1), pv = Math.max(2, Math.round(q.pv * (hs < 3 ? .6 : hs > 4 ? 1.25 : 1))); b.seres[k] = { id: k, tipo: t, lado: 'inimigo', nome: q.nome + (n > 1 ? ' ' + (i + 1) : ''), x: p[0], y: p[1], pv, pvMax: pv, ca: q.ca, desl: q.desl, mods: q.mods, salva: q.mods, resiste: [], imune: [], conds: {}, buffs: {}, feito: {}, chefe: false, novo: b.rodada }; novos.push(structuredClone(b.seres[k])); } if (novos.length) ev(b, { t: 'servos', id: s.id, seres: novos }); }
// a sombra puxa o corpo: o hospedeiro anda até um amigo e bate nele
function controlar(b, r, s, h) { ev(b, { t: 'controla', id: s.id, alvo: h.id }); const R = d20(b, r, h, { bonus: h.salva.car, vs: 15, motivo: 'Resistir à própria sombra', tipo: 'salva' }); if (R.ok) return; const am = vivos(b, 'heroi').filter(x => x.id !== h.id); if (!am.length) { ferir(b, h, d(r, 4) + 1, 'sombra', false, s); return; }
  const m = h.mov; h.mov = 5; const A = alcance(b, h.id); h.mov = m; const ops = [[h.x, h.y, 0], ...Object.keys(A).map(k => [...k.split(',').map(Number), A[k].c])]; let mel = null; for (const o of ops) for (const q of am) { const n = dist({ x: o[0], y: o[1] }, q); if (n >= 1 && (!mel || Math.max(1, n) * 20 + o[2] < mel.v)) mel = { o, q, v: Math.max(1, n) * 20 + o[2], n }; }
  if (mel.o[2] > 0) { const cam = caminho(A, mel.o[0] + ',' + mel.o[1]); h.x = mel.o[0]; h.y = mel.o[1]; ev(b, { t: 'mover', id: h.id, cam }); } if (dist(h, mel.q) === 1) atacar(b, r, { ...h, buffs: {}, lado: 'inimigo', selvagem: false }, mel.q, { nome: 'Puxado pela sombra', dado: '1d12', fixo: 4, alc: 1, td: 'fisico', fx: 'impacto', tipo: 'ataque' }, 7); }
function sombrero(b, r, s) { const hs = vivos(b, 'heroi'); // devolve true se já gastou a vez
  if (s.dentro) { const h = b.seres[s.dentro]; if (h.pv <= 0 || !h.chapeu) { sair(b, s); return true; } if (b.rodada - s.entrou >= 3) { sair(b, s); return false; } if (s.pv < s.pvMax) curar(b, s, d(r, 8) + 4); controlar(b, r, s, h); return true; }
  const com = hs.filter(h => h.chapeu); if (com.length && !(s.folga > b.rodada)) { const h = com.sort((a, c) => dist(s, a) - dist(s, c))[0]; s.dentro = h.id; s.entrou = b.rodada; s.folga = b.rodada + 4; s.conds = {}; ev(b, { t: 'entra', id: s.id, alvo: h.id }); s.x = FORA; s.y = FORA; controlar(b, r, s, h); return true; }
  const meus = vivos(b, 'inimigo').filter(x => x.tipo.startsWith('servo')).length, c = s.leva || 0; if (!meus && c < 3 && (b.rodada > 1 || hs.length > 2)) { s.leva = c + 1; servos(b, r, s); if (hs.length > 3 && !b.fim) servos(b, r, s); if (hs.length > 4) servos(b, r, s); } chapeu(b, r, s, hs); return false; }
// tirar o chapéu: gasta a ação de quem está de chapéu ou de um amigo ao lado
export const podeTirar = (b, id) => { const s = b.seres[id]; return !s || s.pv <= 0 || s.pronto || (!s.acao && !s.bonus) || b.fase !== 'herois' || PARADO.some(c => s.conds[c]) ? [] : vivos(b, 'heroi').filter(h => h.chapeu && (h.id === id || dist(h, s) === 1)).map(h => h.id); };
function anunciar(b, r) { const s = vivos(b, 'inimigo').find(x => INIMIGOS[x.tipo].truque === 'regra'); if (!s) { b.regra = null; return; }
  const op = Object.keys(REGRAS_SINDICO).filter(k => k !== b.regra && (k !== 'colado' || vivos(b, 'heroi').length > 1)); b.regra = op[Math.floor(r() * op.length)]; ev(b, { t: 'regra', id: s.id, regra: b.regra }); }
export function alcance(b, id) { // quadrados onde dá para parar: {'x,y': {c, de}}
  const s = b.seres[id], out = {}; if (!s || s.pv <= 0) return out; const ini = s.x + ',' + s.y, max = s.conds.preso ? 0 : s.mov, vis = { [ini]: { c: 0, de: null } }; let fila = [[s.x, s.y]];
  while (fila.length) { const prox = []; for (const [x, y] of fila) { const c = vis[x + ',' + y].c; if (c >= max) continue;
    for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0], [1, -1], [1, 1], [-1, 1], [-1, -1]]) { const X = x + dx, Y = y + dy, k = X + ',' + Y; if (vis[k] || bloqueado(b, X, Y)) continue; const q = quem(b, X, Y); if (q && q.lado !== s.lado && q.pv > 0) continue; vis[k] = { c: c + 1, de: x + ',' + y }; prox.push([X, Y]); } } fila = prox; }
  for (const k in vis) { const [x, y] = k.split(',').map(Number); if (k !== ini && !quem(b, x, y)) out[k] = vis[k]; } Object.defineProperty(out, '_v', { value: vis, enumerable: false }); return out;
}
function caminho(a, k) { const p = []; while (k) { p.unshift(k.split(',').map(Number)); k = a._v[k].de; } return p; }
export const gasto = (s, p) => p.usos ? p.usos.n - (s.usos[p.id] || 0) : Infinity;
export function podeUsar(b, id, p) {
  const s = b.seres[id]; if (b.fim || b.fase !== 'herois') return 'Espere a sua vez.'; if (!s || s.pv <= 0) return 'Você está caído.'; if (s.pronto) return 'Você já terminou.';
  if (PARADO.some(c => s.conds[c])) return 'Você perdeu a vez.'; if (!s[p.custo]) return p.custo === 'acao' ? 'Você já usou a ação.' : 'Você já usou o bônus.'; if (gasto(s, p) <= 0) return p.usos.por === 'item' ? 'Acabou.' : 'Sem usos. Volta depois de um descanso.'; return '';
}
export function alvos(b, id, p) { // {ids:[...]} ou {quads:[...]} ou {si:true}
  const s = b.seres[id], al = p.alvo || 'inimigo';
  if (al === 'si' || al === 'volta') return { si: true };
  if (al === 'quadrado') { const q = []; for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) if (!bloqueado(b, x, y) && dist(s, { x, y }) <= p.alc && visao(b, s, { x, y })) q.push([x, y]); return { quads: q }; }
  if (al === 'aliado') return { ids: Object.values(b.seres).filter(q => q.lado === s.lado && dist(s, q) <= p.alc && !(p.outro && q.id === id)).map(q => q.id) };
  if (p.tipo === 'investida') { const a = alcance(b, id.toString()), m = s.mov; s.mov = p.alc; const A = alcance(b, id); s.mov = m; return { ids: vivos(b, 'inimigo').filter(q => dist(s, q) === 1 || Object.keys(A).some(k => { const [x, y] = k.split(',').map(Number); return dist({ x, y }, q) === 1; })).map(q => q.id) }; }
  return { ids: vivos(b, s.lado === 'heroi' ? 'inimigo' : 'heroi').filter(q => dist(s, q) <= p.alc && visao(b, s, q)).map(q => q.id) };
}
function d20(b, r, s, { van = 0, des = 0, bonus = 0, vs, motivo, tipo }) {
  let a = d(r, 20), c = null; const m = van > 0 && des <= 0 ? 1 : des > 0 && van <= 0 ? -1 : 0; if (m) c = d(r, 20);
  let n = c === null ? a : m > 0 ? Math.max(a, c) : Math.min(a, c), sorte = false; if (n === 1 && s.sorte) { n = d(r, 20); sorte = true; }
  let ex = 0; const ks = []; if (s.buffs.bencao && tipo !== 'pericia') { const q = d(r, 4); ex += q; ks.push(['Bênção', q]); } if (s.buffs.inspirado) { const q = d(r, 6); ex += q; ks.push(['Inspiração', q]); delete s.buffs.inspirado; }
  const tot = n + bonus + ex, ok = tipo === 'ataque' ? n === 20 || (n !== 1 && tot >= vs) : tot >= vs;
  const e = { t: 'd20', id: s.id, n, par: c === null ? null : [a, c], modo: m, bonus, ex: ks, tot, vs, ok, crit: n === 20, falha: n === 1, motivo, tipo, sorte }; ev(b, e); return e;
}
function vantagens(b, s, q, longe) { let van = 0, des = 0; const c = q.conds, k = s.conds;
  if (c.caido) longe ? des++ : van++; if (c.preso || c.cego || c.atordoado || c.dormindo) van++; if (q.buffs.exposto) van++; if (q.buffs.esquiva) des++;
  if (k.medo || k.veneno || k.cego || k.preso || k.caido) des++; if (s.buffs.vantagem) { van++; delete s.buffs.vantagem; } if (s.buffs.zoado) { des++; delete s.buffs.zoado; }
  if (longe && vivos(b, s.lado === 'heroi' ? 'inimigo' : 'heroi').some(x => dist(x, s) === 1 && !PARADO.some(z => x.conds[z]))) des++; return { van, des }; }
function ferir(b, q, n, td, crit, de) {
  if (q.pv <= 0) return; if (q.resiste.includes(td) || (q.buffs.furia && td === 'fisico')) n = Math.floor(n / 2); n = Math.max(0, n); q.pv = Math.max(0, q.pv - n);
  ev(b, { t: 'dano', id: q.id, n, td, crit: !!crit, pv: q.pv, de: de?.id }); if (q.conds.dormindo && n > 0) { delete q.conds.dormindo; ev(b, { t: 'condfim', id: q.id, c: 'dormindo' }); }
  if (q.pv <= 0) { q.conds = {}; q.buffs = {}; if (q.lado === 'heroi') { q.pronto = true; q.caiu = (q.caiu || 0) + 1; } ev(b, { t: 'cai', id: q.id, lado: q.lado }); if (q.tipo === 'sombrero') { devolver(b, q); for (const x of vivos(b, 'inimigo').filter(x => x.tipo.startsWith('servo'))) { x.pv = 0; ev(b, { t: 'cai', id: x.id, lado: 'inimigo' }); } for (const h of Object.values(b.seres)) delete h.chapeu; } const z = q.lado === 'heroi' && chapeleiro(b); if (q.lado === 'heroi') { if (z?.dentro === q.id) sair(b, z); delete q.chapeu; } conferir(b); }
}
function curar(b, q, n, s) { const era = q.pv; q.pv = Math.min(q.pvMax, q.pv + n); ev(b, { t: 'cura', id: q.id, n: q.pv - era, pv: q.pv, de: s?.id, levantou: era <= 0 }); if (era <= 0) { q.conds = { caido: 1 }; q.pronto = b.fase === 'herois' ? false : true; q.mov = q.desl; q.acao = q.acaoUsada === b.rodada ? 0 : 1; q.bonus = q.acao; } }
function condicao(b, q, c, t, de) { if (q.pv <= 0 || q.imune.includes(c)) { if (q.pv > 0) ev(b, { t: 'imune', id: q.id, c }); return; } if (q.chefe && PARADO.includes(c)) c = 'caido'; q.conds[c] = Math.max(q.conds[c] || 0, t); ev(b, { t: 'cond', id: q.id, c, de: de?.id }); }
function empurrar(b, de, q, n) { const dx = Math.sign(q.x - de.x), dy = Math.sign(q.y - de.y), cam = []; for (let i = 0; i < n; i++) { const x = q.x + (dx || (dy ? 0 : 1)), y = q.y + dy; if (bloqueado(b, x, y) || quem(b, x, y)) break; q.x = x; q.y = y; cam.push([x, y]); } if (cam.length) ev(b, { t: 'empurra', id: q.id, cam }); }
function puxar(b, de, q, n) { const cam = []; for (let i = 0; i < n && dist(de, q) > 1; i++) { const x = q.x + Math.sign(de.x - q.x), y = q.y + Math.sign(de.y - q.y); if (bloqueado(b, x, y) || quem(b, x, y)) break; q.x = x; q.y = y; cam.push([x, y]); } if (cam.length) ev(b, { t: 'empurra', id: q.id, cam }); }
function efeitos(b, r, s, q, p) { if (q.pv <= 0) return; if (p.cond) for (const c in p.cond) condicao(b, q, c, p.cond[c], s); if (p.buffAlvo) { Object.assign(q.buffs, p.buffAlvo); for (const k in p.buffAlvo) ev(b, { t: 'marca', id: q.id, k }); } if (p.empurra) empurrar(b, s, q, p.empurra); if (p.puxa) puxar(b, s, q, p.puxa); }
function atacar(b, r, s, q, p, bonus) {
  const longe = (p.alc || 1) > 2 && p.tipo !== 'investida' && p.fx !== 'mordida', { van, des } = vantagens(b, s, q, longe), R = d20(b, r, s, { van, des, bonus, vs: q.ca, motivo: p.nome, tipo: 'ataque' });
  ev(b, { t: 'golpe', id: s.id, alvo: q.id, fx: p.fx, ok: R.ok, nome: p.nome });
  if (R.ok) { const crit = R.crit || (q.conds.dormindo && !longe); let n = rolar(r, [p.dado, p.extra].filter(Boolean).join('+'), crit).t + (p.mod ? s.mods[p.at] : 0) + (p.fixo || 0);
    if (s.buffs.furia && p.td === 'fisico') n += 2; if (q.marcas?.[s.id]) n += rolar(r, q.marcas[s.id], crit).t; if (p.furtivo && (van > des || vivos(b, s.lado).some(x => x.id !== s.id && dist(x, q) === 1))) n += rolar(r, p.furtivo, crit).t;
    ferir(b, q, Math.max(1, n), p.td, crit, s);
    if (p.cond && q.pv > 0) { const S = d20(b, r, q, { bonus: q.salva.for, vs: 8 + s.prof + s.mods[p.at], motivo: 'Ficar em pé', tipo: 'salva' }); if (!S.ok) efeitos(b, r, s, q, p); } else efeitos(b, r, s, q, p); }
  if (s.selvagem && (R.falha || R.crit)) surto(b, r, s); return R;
}
function surto(b, r, s) { const k = Math.floor(r() * 4); ev(b, { t: 'surto', id: s.id, k }); if (k === 0) curar(b, s, 4, s); if (k === 1) for (const q of vivos(b, 'inimigo').filter(q => dist(q, s) <= 2)) ferir(b, q, d(r, 6), 'magia', false, s); if (k === 2) s.buffs.vantagem = 1; if (k === 3) for (const q of vivos(b).filter(q => q.id !== s.id && dist(q, s) === 1)) empurrar(b, s, q, 2); }
function salvas(b, r, s, qs, p) { const cd = 8 + s.prof + s.mods[p.at], D = p.dado ? rolar(r, p.dado).t + (p.mod ? s.mods[p.at] : 0) : 0;
  for (const q of qs) { const R = d20(b, r, q, { bonus: q.salva[p.salva], vs: cd, motivo: 'Escapar: ' + p.nome, tipo: 'salva', des: p.salva === 'des' && q.conds.preso ? 1 : 0 }); if (p.dado && (!R.ok || p.meio)) ferir(b, q, R.ok ? Math.floor(D / 2) : D, p.td, false, s); if (!R.ok) efeitos(b, r, s, q, p); } }
function conferir(b) { if (b.fim) return; if (!vivos(b, 'inimigo').length) b.fim = 'vitoria'; else if (!vivos(b, 'heroi').length) b.fim = 'derrota'; if (b.fim) { b.fase = 'fim'; ev(b, { t: 'fim', r: b.fim }); } }
const erro = m => { throw Object.assign(new Error(m), { regra: true }); };
// Único jeito de mudar a batalha. cmd: {c:'mover',x,y} {c:'usar',p,alvo|x,y} {c:'pronto'} {c:'voltar'} {c:'ideia',pericia,cd,alvo,ok,falha,texto} {c:'inimigos'}
export function aplicar(b, id, cmd, r = Math.random) {
  b.ev = []; const s = Object.hasOwn(b.seres, id) ? b.seres[id] : null;
  if (cmd.c === 'inimigos') { if (b.fase !== 'herois' && b.fase !== 'inimigos') erro('A luta acabou.'); inimigos(b, r); return b; }
  if (b.fim) erro('A luta acabou.'); if (b.fase !== 'herois') erro('Espere a sua vez.'); if (!s || s.lado !== 'heroi') erro('Herói desconhecido.');
  if (cmd.c === 'pronto') { s.pronto = true; ev(b, { t: 'pronto', id }); } else if (cmd.c === 'voltar') { if (s.pv > 0) s.pronto = false; }
  else if (cmd.c === 'mover') { if (s.pv <= 0) erro('Você está caído.'); if (s.pronto) erro('Você já terminou.'); if (PARADO.some(c => s.conds[c])) erro('Você perdeu a vez.');
    if (s.conds.caido) { const m = Math.ceil(s.desl / 2); if (s.mov < m) erro('Falta movimento para levantar.'); s.mov -= m; delete s.conds.caido; ev(b, { t: 'condfim', id, c: 'caido' }); }
    const A = alcance(b, id), k = cmd.x + ',' + cmd.y; if (!A[k]) erro('Não dá para chegar aí.'); const cam = caminho(A, k); s.mov -= A[k].c; s.feito.andou = (s.feito.andou || 0) + A[k].c; s.x = cmd.x; s.y = cmd.y; ev(b, { t: 'mover', id, cam }); }
  else if (cmd.c === 'usar') { const p = s.poderes.find(p => p.id === cmd.p); if (!p) erro('Poder desconhecido.'); const m = podeUsar(b, id, p); if (m) erro(m); usar(b, r, s, p, cmd); }
  else if (cmd.c === 'ideia') ideia(b, r, s, cmd); else if (cmd.c === 'tirar') { if (!podeTirar(b, id).includes(cmd.alvo)) erro('Chegue mais perto para tirar o chapéu.'); const h = b.seres[cmd.alvo], z = chapeleiro(b); if (s.bonus) s.bonus = 0; else { s.acao = 0; s.acaoUsada = b.rodada; } delete h.chapeu; ev(b, { t: 'tirou', id, alvo: h.id }); if (z?.dentro === h.id) sair(b, z, true, r); conferir(b); } else erro('Comando desconhecido.');
  if (!b.fim && vivos(b, 'heroi').every(h => h.pronto || PARADO.some(c => h.conds[c]))) b.todos = true; else b.todos = false; return b;
}
function usar(b, r, s, p, cmd) {
  const A = alvos(b, s.id, p), q = cmd.alvo ? b.seres[cmd.alvo] : null, al = p.alvo || 'inimigo'; if (A.ids && !A.ids.includes(cmd.alvo)) erro('Esse alvo está fora do alcance.'); if (A.quads && !A.quads.some(z => z[0] === cmd.x && z[1] === cmd.y)) erro('Fora do alcance.');
  if (p.tipo === 'cura' && q && q.pv >= q.pvMax) erro('Já está com a vida cheia.');
  s[p.custo] = 0; if (p.custo === 'acao') s.acaoUsada = b.rodada; if (p.usos) s.usos[p.id] = (s.usos[p.id] || 0) + 1; if (p.fala) ev(b, { t: 'fala', id: s.id, txt: p.fala });
  const area = al === 'volta' ? vivos(b, 'inimigo').filter(z => dist(z, s) <= p.raio) : al === 'quadrado' ? vivos(b, 'inimigo').filter(z => dist(z, { x: cmd.x, y: cmd.y }) <= p.raio) : null;
  const ofensivo = ['ataque', 'salva', 'auto', 'investida'].includes(p.tipo); if (ofensivo && (p.alc || 0) > 2 && p.tipo !== 'investida') s.feito.longe = true;
  if (p.tipo === 'investida') { if (dist(s, q) > 1) { const m = s.mov; s.mov = p.alc; const al2 = alcance(b, s.id); s.mov = m; const k = Object.keys(al2).filter(k => { const [x, y] = k.split(',').map(Number); return dist({ x, y }, q) === 1; }).sort((a, c) => al2[a].c - al2[c].c)[0]; const cam = caminho(al2, k);[s.x, s.y] = k.split(',').map(Number); s.feito.andou = (s.feito.andou || 0) + al2[k].c; ev(b, { t: 'mover', id: s.id, cam, rapido: true }); } atacar(b, r, s, q, p, s.prof + s.mods[p.at]); }
  else if (p.tipo === 'ataque') atacar(b, r, s, q, p, s.prof + s.mods[p.at]);
  else if (p.tipo === 'auto') { ev(b, { t: 'golpe', id: s.id, alvo: q.id, fx: p.fx, ok: true, nome: p.nome }); ferir(b, q, rolar(r, p.dado).t + (p.fixo || 0), p.td, false, s); }
  else if (p.tipo === 'salva') { const qs = area || [q]; ev(b, { t: 'area', id: s.id, x: al === 'quadrado' ? cmd.x : al === 'volta' ? s.x : q.x, y: al === 'quadrado' ? cmd.y : al === 'volta' ? s.y : q.y, raio: area ? p.raio : 0, fx: p.fx, nome: p.nome, alvos: qs.map(z => z.id) }); if (p.custoPv) { s.pv = Math.max(1, s.pv - p.custoPv); ev(b, { t: 'dano', id: s.id, n: p.custoPv, td: 'sombra', pv: s.pv, proprio: true }); } salvas(b, r, s, qs, p); }
  else if (p.tipo === 'cura') { const z = al === 'si' ? s : q; curar(b, z, rolar(r, p.dado).t + (p.fixo || 0) + (p.mod ? Math.max(0, ...['sab', 'car', 'int'].map(a => s.mods[a])) : 0), s); }
  else if (p.tipo === 'buff') { const zs = p.grupo ? [s, ...vivos(b, 'heroi').filter(z => z.id !== s.id && dist(z, s) <= p.grupo)].slice(0, p.max) : [al === 'si' ? s : q]; for (const z of zs) { Object.assign(z.buffs, p.buff); ev(b, { t: 'buff', id: z.id, k: Object.keys(p.buff)[0], de: s.id, fx: p.fx }); } }
  else if (p.tipo === 'marca') { (q.marcas ||= {})[s.id] = p.marca; ev(b, { t: 'marca', id: q.id, k: 'marcado', de: s.id }); } else if (p.tipo === 'exposto') { q.buffs.exposto = 1; ev(b, { t: 'marca', id: q.id, k: 'exposto', de: s.id }); }
  else if (p.tipo === 'correr') { s.mov += s.desl; ev(b, { t: 'buff', id: s.id, k: 'correr' }); } else if (p.tipo === 'ajudar') { if (q.pv <= 0) curar(b, q, 1, s); else { q.buffs.vantagem = 1; ev(b, { t: 'buff', id: q.id, k: 'vantagem', de: s.id }); } } conferir(b);
}
// Ação digitada. O Mestre só escolhe da lista; os números são do jogo.
export const EFEITOS = ['nada', 'dano', 'danao', 'caido', 'medo', 'preso', 'cego', 'atordoado', 'encantado', 'empurra', 'exposto', 'vantagem', 'cura', 'esquiva', 'fuga'];
function ideia(b, r, s, c) {
  if (s.pv <= 0) erro('Você está caído.'); if (s.pronto) erro('Você já terminou.'); if (!s.acao) erro('Você já usou a ação.'); if (PARADO.some(k => s.conds[k])) erro('Você perdeu a vez.');
  const P = PERICIAS[c.pericia] ? c.pericia : 'atletismo', cd = Math.min(20, Math.max(8, c.cd | 0 || 12)), q = b.seres[c.alvo] && b.seres[c.alvo].pv > 0 ? b.seres[c.alvo] : vivos(b, 'inimigo').sort((x, y) => dist(x, s) - dist(y, s))[0];
  s.acao = 0; s.acaoUsada = b.rodada; if (c.texto) ev(b, { t: 'ideia', id: s.id, txt: String(c.texto).slice(0, 240) });
  const van = s.buffs.vantagem ? 1 : 0; delete s.buffs.vantagem; const R = d20(b, r, s, { van, bonus: s.pericias[P], vs: cd, motivo: PERICIAS[P][0], tipo: 'pericia' }), z = chapeleiro(b); if (R.ok && z?.dentro) { delete b.seres[z.dentro].chapeu; sair(b, z, true, r); if (q === z || dist(q, s) > 20) { conferir(b); return; } } const e = R.ok ? c.ok : c.falha, E = EFEITOS.includes(e) ? e : 'nada'; efeitoIdeia(b, r, s, q, E, R); conferir(b); }
function efeitoIdeia(b, r, s, q, e, R) { const alvo = R.ok ? q : s;
  if (e === 'dano') ferir(b, alvo, rolar(r, R.ok ? '2d6' : '1d4', R.crit && R.ok).t, 'magia', R.crit && R.ok, s); else if (e === 'danao') ferir(b, alvo, rolar(r, R.ok ? '3d8' : '1d6', R.crit && R.ok).t, 'magia', R.crit && R.ok, s);
  else if (CONDS[e]) condicao(b, alvo, e, 1, s); else if (e === 'empurra') empurrar(b, s, q, 3); else if (e === 'exposto') { q.buffs.exposto = 1; ev(b, { t: 'marca', id: q.id, k: 'exposto', de: s.id }); } else if (e === 'vantagem') for (const h of vivos(b, 'heroi').filter(h => h.id !== s.id)) { h.buffs.vantagem = 1; ev(b, { t: 'buff', id: h.id, k: 'vantagem', de: s.id }); }
  else if (e === 'cura') curar(b, s, rolar(r, '1d8').t + 2, s); else if (e === 'esquiva') { s.buffs.esquiva = 1; ev(b, { t: 'buff', id: s.id, k: 'esquiva' }); } else if (e === 'fuga' && R.ok && !q.chefe) { q.fugiu = true; ev(b, { t: 'foge', id: q.id }); } else if (e === 'fuga' && R.ok) condicao(b, q, 'medo', 1, s); }
// Sem o Mestre (treino): adivinha a perícia e o efeito pelas palavras.
export function adivinhar(txt) { const t = txt.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), tem = (...w) => w.some(x => t.includes(x));
  if (tem('convenc', 'convers', 'negoci', 'pergunt', 'desculp', 'amig', 'suborn', 'pag')) return { pericia: 'persuasao', cd: 14, ok: 'encantado', falha: 'nada' }; if (tem('mint', 'engan', 'fing', 'disfarc', 'menti')) return { pericia: 'enganacao', cd: 13, ok: 'exposto', falha: 'nada' };
  if (tem('grit', 'amea', 'assust', 'intimid', 'xing')) return { pericia: 'intimidacao', cd: 13, ok: 'medo', falha: 'nada' }; if (tem('danc', 'cant', 'sambo', 'samba', 'piada', 'trocadilho', 'tocar', 'toco')) return { pericia: 'atuacao', cd: 13, ok: 'vantagem', falha: 'nada' };
  if (tem('escond', 'sorrat', 'silenci')) return { pericia: 'furtividade', cd: 12, ok: 'esquiva', falha: 'nada' }; if (tem('areia', 'olho', 'cega', 'po ')) return { pericia: 'maos', cd: 12, ok: 'cego', falha: 'nada' };
  if (tem('pul', 'salt', 'balanc', 'escorreg', 'pendur', 'lustre')) return { pericia: 'acrobacia', cd: 14, ok: 'danao', falha: 'caido' }; if (tem('amarr', 'prend', 'segur', 'agarr', 'rede', 'canga')) return { pericia: 'atletismo', cd: 13, ok: 'preso', falha: 'nada' };
  if (tem('derrub', 'rasteira')) return { pericia: 'atletismo', cd: 12, ok: 'caido', falha: 'caido' }; if (tem('empurr', 'chut', 'arrast')) return { pericia: 'atletismo', cd: 12, ok: 'empurra', falha: 'nada' }; if (tem('cachorro', 'gato', 'pombo', 'bicho', 'milho', 'pao')) return { pericia: 'animais', cd: 13, ok: 'fuga', falha: 'nada' };
  if (tem('olh', 'procur', 'observ', 'analis')) return { pericia: 'percepcao', cd: 11, ok: 'exposto', falha: 'nada' }; if (tem('magia', 'feitic', 'ritual')) return { pericia: 'arcanismo', cd: 14, ok: 'atordoado', falha: 'dano' }; return { pericia: 'atletismo', cd: 13, ok: 'dano', falha: 'nada' }; }
// ---- vez dos inimigos ----
function inimigos(b, r) {
  b.fase = 'inimigos'; b.todos = false; ev(b, { t: 'vez', lado: 'inimigo' });
  if (b.regra) for (const h of vivos(b, 'heroi')) { if (b.fim) break; const f = h.feito, q = { parado: !f.andou, correr: (f.andou || 0) > 3, longe: !!f.longe, colado: vivos(b, 'heroi').some(x => x.id !== h.id && dist(x, h) === 1) }[b.regra]; if (q && !PARADO.some(c => h.conds[c])) { ev(b, { t: 'multa', id: h.id, regra: b.regra }); ferir(b, h, d(r, 6), 'papel'); } }
  for (const z of b.zonas) for (const h of vivos(b, 'heroi')) if (!b.fim && z.q.some(k => k[0] === h.x && k[1] === h.y)) { ev(b, { t: 'zona', id: h.id, z: z.t }); ferir(b, h, d(r, 4) + 1, 'papel'); }
  for (const s of vivos(b, 'inimigo').sort((a, c) => (c.chefe | 0) - (a.chefe | 0))) { if (b.fim) break; if (s.pv <= 0 || s.novo === b.rodada) continue; vez(b, r, s); passar(b, s); }
  if (!b.fim) { b.rodada++; b.fase = 'herois'; for (const h of Object.values(b.seres).filter(x => x.lado === 'heroi')) { const perdeu = PARADO.some(c => h.conds[c]); if (h.pv > 0 && !perdeu) { h.pronto = false; h.acao = 1; h.bonus = 1; } else if (h.pv > 0) { h.pronto = true; } h.mov = Math.max(1, h.desl - (h.buffs.lento ? 2 : 0)); h.perdeu = perdeu; h.feito = {}; delete h.buffs.esquiva; passar(b, h); } for (const s of vivos(b, 'inimigo')) delete s.buffs.exposto; b.zonas = b.zonas.filter(z => --z.v > 0); ev(b, { t: 'rodada', r: b.rodada }); anunciar(b, r);
    if (vivos(b, 'heroi').every(h => h.pronto)) b.todos = true; }
}
function passar(b, s) { for (const c in s.conds) if (!(c === 'caido')) { if (--s.conds[c] <= 0) { delete s.conds[c]; ev(b, { t: 'condfim', id: s.id, c }); } } for (const k of ['bencao', 'furia', 'lento']) if (s.buffs[k] && --s.buffs[k] <= 0) delete s.buffs[k]; }
function vez(b, r, s) {
  const I = INIMIGOS[s.tipo]; if (PARADO.some(c => s.conds[c])) { ev(b, { t: 'perdeu', id: s.id }); return; } if (s.conds.encantado) { ev(b, { t: 'hesita', id: s.id }); return; }
  s.mov = Math.max(1, s.desl - (s.buffs.lento ? 3 : 0)); if (s.conds.caido) { s.mov = Math.ceil(s.mov / 2); delete s.conds.caido; ev(b, { t: 'condfim', id: s.id, c: 'caido' }); }
  const hs = vivos(b, 'heroi'); if (!hs.length) return; if (!s.dentro && r() < .35) ev(b, { t: 'fala', id: s.id, txt: I.frases[Math.floor(r() * I.frases.length)] });
  if (I.truque === 'guardasol' && b.rodada % 2 === 1) { const h = hs[Math.floor(r() * hs.length)], q = []; for (let i = -1; i < 1; i++) for (let j = -1; j < 1; j++) if (!bloqueado(b, h.x + i, h.y + j)) q.push([h.x + i, h.y + j]); b.zonas.push({ t: 'guardasol', q, v: 3 }); ev(b, { t: 'zonanova', id: s.id, z: 'guardasol', q }); }
  if (I.truque === 'chapeu' && (sombrero(b, r, s) || b.fim)) return;
  // alvo: perto, mas espalha os golpes em vez de massacrar uma pessoa só
  const nota = h => dist(s, h) + (b.visado?.[h.id] || 0) * 2.2 + r() * 1.5; const alvo = hs.slice().sort((a, c) => nota(a) - nota(c))[0]; const A = alcance(b, s.id), ops = [[s.x, s.y, 0], ...Object.keys(A).map(k => [...k.split(',').map(Number), A[k].c])];
  const bom = ops.filter(o => dist({ x: o[0], y: o[1] }, alvo) <= I.alc && visao(b, { x: o[0], y: o[1] }, alvo)); let ir;
  if (bom.length) ir = bom.sort((a, c) => I.ia === 'longe' ? Math.min(...hs.map(h => dist({ x: c[0], y: c[1] }, h))) - Math.min(...hs.map(h => dist({ x: a[0], y: a[1] }, h))) || a[2] - c[2] : a[2] - c[2])[0]; else ir = ops.sort((a, c) => dist({ x: a[0], y: a[1] }, alvo) - dist({ x: c[0], y: c[1] }, alvo) || a[2] - c[2])[0];
  if (ir[2] > 0) { const cam = caminho(A, ir[0] + ',' + ir[1]); s.x = ir[0]; s.y = ir[1]; ev(b, { t: 'mover', id: s.id, cam }); }
  if (I.truque === 'vigia') for (const h of hs) if (!h.feito.andou && dist(s, h) <= 5 && h.pv > 0 && !b.fim && r() < .6) { ev(b, { t: 'vigia', id: s.id, alvo: h.id }); ferir(b, h, d(r, 4), 'sombra', false, s); break; }
  if (b.fim || alvo.pv <= 0) return; if (dist(s, alvo) <= I.alc && visao(b, s, alvo)) { (b.visado ||= {})[alvo.id] = (b.visado[alvo.id] || 0) + 1; const fraco = s.tipo === 'pombos' && s.pv <= s.pvMax / 2; const R = atacar(b, r, { ...s, prof: 2, mods: s.mods, buffs: s.buffs, conds: s.conds }, alvo, { nome: I.nome, dado: fraco ? '1d4' : I.dado, fixo: I.fixo, alc: I.alc, td: I.td, fx: I.fx, tipo: 'ataque' }, I.acerto);
    if (R.ok && I.truque === 'rouba' && alvo.pv > 0 && !(alvo.usos.pocao) && r() < .3) { alvo.usos.pocao = 1; ev(b, { t: 'roubo', id: s.id, alvo: alvo.id, o: 'a poção' }); }
    if (R.ok && I.truque === 'chapeu' && alvo.pv > 0) { const p = alvo.poderes.filter(p => p.usos && gasto(alvo, p) > 0).sort(() => r() - .5)[0]; if (p) { alvo.usos[p.id] = (alvo.usos[p.id] || 0) + 1; (s.saque ||= []).push([alvo.id, p.id]); ev(b, { t: 'roubo', id: s.id, alvo: alvo.id, o: p.usos.por === 'item' ? 'a poção' : `um uso de ${p.nome}` }); } } }
}
// Aplica o comando e, se todo mundo terminou, já faz a vez dos inimigos. Junta os eventos.
export function jogar(b, id, cmd, r = Math.random) { aplicar(b, id, cmd, r); let evs = b.ev, n = 0; while (b.todos && !b.fim && n++ < 6) { aplicar(b, id, { c: 'inimigos' }, r); evs = evs.concat(b.ev); } b.ev = evs; return b; }
