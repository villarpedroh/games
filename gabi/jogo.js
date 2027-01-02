// O palco: mostra a cena, conta a história e dirige dado, invocação e luta. O que acontece vem sempre do servidor.
import * as som from './som.js';
import * as mic from './mic.js';
import { pede, acompanha, atual } from './rede.js';
import { controles, D20 } from './controles.js';
const A = '/gabi/', dorme = ms => new Promise(o => setTimeout(o, ms)), sorte = v => v[Math.floor(Math.random() * v.length)];
const $ = (t, c, h = '') => { const e = document.createElement(t); if (c) e.className = c; if (t === 'button') e.type = 'button'; e.innerHTML = h; return e; };
// altura na tela e largura/altura de cada desenho
const G = { gabi_casaco: [47, .701], gabi_roupao: [49, .699], pedro: [66, .392], pedro_chapeu: [73, .459], bibi: [61, .372], victor: [66, .349], ana: [62, .514], mamae: [62, .455], papai: [67, .633], ursinho: [25, 1.004], ursa: [74, .603], soneca: [37, .833], dahu: [34, .993], luvinha: [23, .755] };
const NOMES = { pedro: /\bPedro\b/gi, bibi: /\bBibi\b/gi, victor: /\bVictor\b/gi, ana: /\bAna\b/gi, mamae: /\bMamãe/gi, papai: /\bPapai\b/gi, ursinho: /\bursinho\b/gi, ursa: /\bUrsa\b/gi, soneca: /\bSoneca\b/gi, dahu: /\bdahu\b/gi, luvinha: /\bluvinha\b/gi, gabi: /\bGabi\b|\bvocê\b/gi };
const ESTRELA = '<svg viewBox="0 0 100 100"><path d="M50 6l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 38l31-4z" fill="#ffc93c" stroke="#352a5c" stroke-width="5" stroke-linejoin="round"/><circle cx="41" cy="48" r="4" fill="#352a5c"/><circle cx="59" cy="48" r="4" fill="#352a5c"/><path d="M42 59q8 8 16 0" fill="none" stroke="#352a5c" stroke-width="4" stroke-linecap="round"/></svg>';
const RODA = '<svg viewBox="0 0 400 400"><g fill="none" stroke="#ffe08a" stroke-width="5"><circle cx="200" cy="200" r="190"/><circle cx="200" cy="200" r="168" stroke-dasharray="3 15" stroke-width="9" stroke-linecap="round"/></g><g fill="none" stroke="#ff8ac5" stroke-width="5" stroke-linejoin="round"><path d="M200 52l42 92 100 12-74 68 20 99-88-50-88 50 20-99-74-68 100-12z"/><circle cx="200" cy="200" r="58"/></g></svg>';

// ---------- desenhos inventados na hora: tira o fundo branco ----------
const recortes = new Map();
const recorta = id => { if (!recortes.has(id)) recortes.set(id, (async () => {
  const b = await pede('midia', { id }, 60000), i = new Image(); i.src = URL.createObjectURL(b); await i.decode();
  const S = 720, k = S / Math.max(i.width, i.height), w = Math.round(i.width * k), h = Math.round(i.height * k), c = Object.assign(document.createElement('canvas'), { width: w, height: h }), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0, w, h); URL.revokeObjectURL(i.src);
  const d = x.getImageData(0, 0, w, h), p = d.data, f = new Uint8Array(w * h), q = []; const claro = n => Math.min(p[n * 4], p[n * 4 + 1], p[n * 4 + 2]) > 234, poe = n => { if (!f[n] && claro(n)) { f[n] = 1; q.push(n); } };
  for (let a = 0; a < w; a++) { poe(a); poe((h - 1) * w + a); } for (let a = 0; a < h; a++) { poe(a * w); poe(a * w + w - 1); }
  while (q.length) { const n = q.pop(), a = n % w; if (a) poe(n - 1); if (a < w - 1) poe(n + 1); if (n >= w) poe(n - w); if (n < w * (h - 1)) poe(n + w); }
  let x0 = w, x1 = 0, y0 = h, y1 = 0; for (let n = 0; n < w * h; n++) { const a = n % w, y = (n - a) / w; if (f[n]) { p[n * 4 + 3] = 0; continue; } const viz = (a && f[n - 1]) + (a < w - 1 && f[n + 1]) + (y && f[n - w]) + (y < h - 1 && f[n + w]); if (viz) p[n * 4 + 3] = viz > 2 ? 0 : 150; x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (x1 <= x0) throw new Error('vazio'); x.putImageData(d, 0, 0); const o = Object.assign(document.createElement('canvas'), { width: x1 - x0 + 1, height: y1 - y0 + 1 }); o.getContext('2d').drawImage(c, -x0, -y0);
  const url = await new Promise(ok => o.toBlob(v => ok(URL.createObjectURL(v)), 'image/png')); return { url, asp: o.width / o.height };
})().catch(e => { recortes.delete(id); throw e; })); return recortes.get(id); };

export async function joga(el, { aoFim } = {}) {
  el.hidden = false; el.className = 'jogo aqui'; el.replaceChildren();
  const mundo = $('div', 'mundo'), palco = $('div', 'palco'), pensa = $('div', 'pensa', ESTRELA), disse = $('p', 'disse'), legenda = $('p', 'legenda'), magia = $('div', 'magia', `<div class="roda">${RODA}</div>`), arena = $('div', 'arena'), luzes = $('div', 'luzes'), ctl = $('div', 'ctl some'), canto = $('div', 'cantinho'), vez = $('div', 'vez', '🎤'), cartao = $('div', 'cartao', '<div>Capítulo 1</div>');
  disse.hidden = legenda.hidden = true; mundo.append(palco); el.append(mundo, pensa, disse, legenda, magia, arena, luzes, vez, ctl, canto, cartao);
  let E = null, vivo = true; const espera = new Set(), ate = f => new Promise(ok => { const t = () => { if (!vivo || f(E)) { espera.delete(t); ok(E); } }; espera.add(t); t(); });
  const rede = acompanha(e => { if (!e) { vivo = false; } else { E = e; if (e.controle && el.classList.contains('aqui')) canto.querySelector('.painel')?.remove(); el.classList.toggle('aqui', !e.controle); if (e.controle) ctl.classList.add('some'); } [...espera].forEach(t => t()); });
  const C = controles(ctl, { local: true, manda: (op, d) => rede.manda(op, d), repete: () => repete(), falhou: () => naoOuvi(), comeca: () => { som.cala(); som.volume(0, .08); }, acabou: () => { som.acorda(); som.volume(.3, .5); } });
  const mostraCtl = () => { C.mostra(E); ctl.classList.toggle('some', !!E.controle); vez.textContent = { dado: '🎲', luta: '📣' }[E.etapa] || '🎤'; vez.classList.toggle('vai', !!E.controle); }, tiraCtl = () => { ctl.classList.add('some'); vez.classList.remove('vai'); };
  const fixa = {}, linha = n => fixa[n] ||= som.baixa(`${A}falas/${n}.mp3`).then(b => som.abreSom(b.slice(0))).catch(() => { delete fixa[n]; return null; });
  const diz = async n => { const b = await linha(n); if (!b || !vivo) return; som.volume(.12, .15); await som.toca(b).fim; som.volume(.3, .6); };
  const naoOuvi = async () => { await diz('f10'); };
  // ---------- cenário ----------
  let lugar = ''; const fundo = async nome => { if (nome === lugar) return; lugar = nome; const i = new Image(); i.className = 'lugar'; i.alt = ''; i.src = `${A}fundo/${nome}.webp`; try { await i.decode(); } catch { /* entra quando chegar */ } const velhos = [...mundo.querySelectorAll('.lugar')]; mundo.insertBefore(i, palco); i.animate([{ opacity: 0 }, { opacity: 1 }], { duration: velhos.length ? 1100 : 10, fill: 'forwards' }); setTimeout(() => velhos.forEach(v => v.remove()), 1200); };
  const bonecos = new Map();
  const desenhoDe = async k => { if (!k.startsWith('inv')) return { url: `${A}gente/${k}.webp`, asp: G[k][1], h: G[k][0] }; const a = E.album[k.slice(3) - 1]; if (!a) return null; const r = await recorta(a.img).catch(() => null); return r && { ...r, h: Math.min(44, 46 / r.asp) }; };
  async function gente(cena, rapido) {
    const ds = (await Promise.all(cena.map(async k => [k, await desenhoDe(k)]))).filter(([k, d]) => d && (G[k] || k.startsWith('inv')));
    const W = innerWidth, H = innerHeight, u = Math.min(H, W * .625) / 100, aqui = !E.controle, tam = aqui ? .9 : 1.04, larg = ds.reduce((s, [, d]) => s + d.h * d.asp * .9, 0) * u * tam, esc = Math.min(1, W * .9 / larg) * tam;
    const tot = larg / tam * esc, vao = Math.max(0, Math.min((W * .9 - tot) / (ds.length + 1), u * 9)); let x = W / 2 - (tot + vao * (ds.length - 1)) / 2;
    const vale = new Set(ds.map(([k]) => k)); for (const [k, b] of bonecos) if (!vale.has(k)) { b.classList.add('fora'); setTimeout(() => b.remove(), 520); bonecos.delete(k); }
    ds.forEach(([k, d], i) => { const w = d.h * d.asp * .9 * u * esc; let b = bonecos.get(k); const novo = !b; if (novo) { b = $('div', 'gente', `<div><img alt=""></div>`); b.style.setProperty('--d', `-${(i * .7).toFixed(1)}s`); b.querySelector('img').src = d.url; bonecos.set(k, b); palco.append(b); if (!rapido) { b.classList.add('entra'); b.style.animationDelay = `${i * .09}s`; setTimeout(() => b.classList.remove('entra'), 900 + i * 90); } } b.style.setProperty('--h', `${d.h * u * esc}px`); b.style.left = `${x + w / 2}px`; b.style.zIndex = k.startsWith('gabi') ? 20 : 30 - Math.round(d.h / 4); x += w + vao; });
  }
  const pula = k => { const b = bonecos.get(k) || (k === 'gabi' && (bonecos.get('gabi_roupao') || bonecos.get('gabi_casaco'))) || (k === 'pedro' && bonecos.get('pedro_chapeu')); if (!b || b.classList.contains('pula')) return; b.classList.add('pula'); setTimeout(() => b.classList.remove('pula'), 1300); };
  const cor = v => { mundo.style.filter = v > .03 ? `grayscale(${v}) brightness(${1 - v * .08})` : 'none'; };
  const trilha = e => som.musica(`${A}musica/${e.etapa === 'luta' ? 'luta' : e.passo <= 1 && e.fundo === 'chale' ? 'carrossel' : e.fundo === 'cabine' || e.fundo === 'porta' || e.cinza > .7 ? 'misterio' : 'canto'}.mp3`, .3);
  const veste = async (e, rapido) => { trilha(e); cor(e.cinza); await fundo(e.fundo); await gente(e.cena, rapido); };
  let rt; const ajusta = () => { clearTimeout(rt); rt = setTimeout(() => E && gente(E.cena, true), 150); }; addEventListener('resize', ajusta);
  const poeira = (x, y, n, cs = ['✨', '⭐', '💫']) => { for (let i = 0; i < n; i++) { const p = $('span', 'pozinho'); p.textContent = sorte(cs); p.style.left = x + '%'; p.style.top = y + '%'; el.append(p); const a = Math.random() * 6.3, r = 12 + Math.random() * 30; p.animate([{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * r}vh),calc(-50% + ${Math.sin(a) * r - 6}vh)) scale(${.6 + Math.random()}) rotate(${Math.random() * 300 - 150}deg)`, opacity: 1, offset: .7 }, { opacity: 0, transform: `translate(calc(-50% + ${Math.cos(a) * r * 1.2}vh),calc(-50% + ${Math.sin(a) * r + 10}vh)) scale(.5)` }], { duration: 1300 + Math.random() * 900, easing: 'cubic-bezier(.1,.7,.4,1)' }).onfinish = () => p.remove(); } };
  const clarao = () => { luzes.classList.remove('vai'); void luzes.offsetWidth; luzes.classList.add('vai'); };
  // ---------- narração ----------
  const falas = new Map(), falaDe = f => { if (!falas.has(f.id)) falas.set(f.id, (async () => { for (let t = 0; t < 2; t++) try { const b = await pede('midia', { id: f.id }, 50000); return await som.abreSom(await b.arrayBuffer()); } catch (x) { if (x.s === 404) break; } return null; })()); return falas.get(f.id); };
  let filler = Promise.resolve(), repetindo = false;
  async function bloco(f, e, b) {
    if (!b) { legenda.textContent = f.txt; legenda.hidden = false; await dorme(Math.max(2600, f.txt.split(' ').length * 430)); legenda.hidden = true; return; }
    som.volume(.1, .25); const t = som.toca(b), nomes = { ...NOMES }; if (e.dahu) nomes.dahu = new RegExp(`\\bdahu\\b|${e.dahu.replace(/[^\p{L}\p{N} ]/gu, '')}`, 'giu'); e.album.forEach((a, i) => { const n = a.nome.replace(/[^\p{L}\p{N} ]/gu, '').trim(); if (n) nomes[`inv${i + 1}`] = new RegExp(n, 'giu'); });
    const ts = []; for (const k in nomes) for (const m of f.txt.matchAll(nomes[k])) ts.push(setTimeout(() => pula(k), m.index / f.txt.length * t.dura * 1000)); await t.fim; ts.forEach(clearTimeout);
  }
  async function narra(e) { for (const f of e.fala) { const b = await falaDe(f); if (!vivo) return; await bloco(f, e, b); await dorme(220); } som.volume(.3, .8); }
  async function repete() { if (repetindo) return; repetindo = true; const e = E; C.trava(); tiraCtl(); await narra({ ...e, fala: e.fala.slice(-1) }); C.solta(); repetindo = false; if (E.etapa === 'ouvindo') ctl.classList.toggle('some', !!E.controle); }
  let ultimo = '';
  async function pensando(e) {
    tiraCtl(); pensa.classList.add('vai'); som.volume(.42, .8); if (e.disse) { disse.textContent = e.disse; disse.hidden = false; }
    if (e.disse && e.rodada) { let n; do n = sorte(['f1', 'f2', 'f3', 'f4']); while (n === ultimo); ultimo = n; filler = dorme(450).then(() => diz(n)); }
    const ini = Date.now(), vigia = setInterval(() => { if (Date.now() - ini > 62000) rede.manda('destrava').catch(() => {}); }, 8000); await ate(x => x.etapa !== 'pensando'); clearInterval(vigia);
    if (E.etapa === 'contando') { E.fala.forEach(falaDe); await Promise.all([falaDe(E.fala[0]), filler]); } pensa.classList.remove('vai'); disse.hidden = true;
  }
  async function contando(e) {
    tiraCtl(); e.fala.forEach(falaDe); pensa.classList.add('vai'); await falaDe(e.fala[0]); pensa.classList.remove('vai'); await veste(e); if (!cartao.classList.contains('sai')) { cartao.classList.add('sai'); await dorme(700); }
    await narra(e); for (let t = 0; t < 6 && vivo; t++) { try { await rede.manda('pronto', { n: e.rodada }); break; } catch { await dorme(1200); } } await ate(x => x.etapa !== 'contando' || x.rodada !== e.rodada);
  }
  // ---------- dado ----------
  async function dado(e) {
    mostraCtl(); const antes = e.dado?.id; await ate(x => x.etapa !== 'dado'); tiraCtl(); if (!E.dado || E.dado.id === antes && E.disse) return;
    const d = $('i', 'd20 rolou', D20), t = d.querySelector('text'), N = E.dado.n; el.append(d); d.animate([{ transform: 'translate(-60vw,-30vh) rotate(-1080deg) scale(.5)' }, { transform: 'translate(0,0) rotate(0) scale(1.15)', offset: .8 }, { transform: 'scale(1)' }], { duration: 1900, easing: 'cubic-bezier(.2,.6,.3,1)' });
    for (let i = 0; i < 13; i++) { t.textContent = 1 + Math.floor(Math.random() * 20); som.tambor(.16, 120 + i * 8); await dorme(80 + i * 10); } t.textContent = N; d.animate([{ transform: 'none' }, { transform: 'scale(1.18)' }, { transform: 'none' }], { duration: 420 });
    if (N === 20) { clarao(); som.festa(); poeira(50, 42, 44, ['✨', '🌟', '🎉', '💖', '🌈']); } else if (N > 10) { som.festa(); poeira(50, 42, N); } else if (N === 1) { som.some(6); setTimeout(() => som.some(2), 350); poeira(50, 42, 14, ['💨', '🙈', '💫']); } else som.some(3); await dorme(2000); await d.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(1.5)' }], { duration: 400, fill: 'forwards' }).finished; d.remove();
  }
  // ---------- invocação ----------
  async function invocando() {
    tiraCtl(); magia.classList.add('vai'); som.musica(`${A}musica/misterio.mp3`, .3); if (!E.invoca.q) await diz('f9');
    for (let q = E.invoca?.q ?? 3; q < 3 && E.etapa === 'invocando' && vivo; q = E.invoca?.q ?? 3) { await diz(['f5', 'f6', 'f7'][q]); mostraCtl(); await ate(x => x.etapa !== 'invocando' || x.invoca.q > q); tiraCtl(); som.nota(q * 2, .2); poeira(50, 62, 12); await dorme(500); }
    let r = null, n = 0, bate = setInterval(() => { som.tambor(.14 + Math.min(.2, n++ * .012), 80); if (n % 3 === 0) poeira(50, 64, 3); }, 420);
    while (E.etapa === 'invocando' && vivo) { try { r = await rede.manda('revela'); if (!r.espera) break; } catch { /* tenta de novo */ } await dorme(1300); }
    clearInterval(bate); const d = r?.img ? await recorta(r.img).catch(() => null) : null;
    if (d) { await diz('f8'); clarao(); som.festa(); const i = new Image(); i.className = 'surge'; i.alt = ''; i.src = d.url; if (d.asp > 1.3) i.style.height = `calc(var(--u)*${Math.round(74 / d.asp)})`; magia.append(i); poeira(50, 45, 34, ['✨', '⭐', '💖', '🌟']); i.animate([{ transform: 'scale(0) rotate(-25deg)' }, { transform: 'scale(1.15) rotate(5deg)', offset: .6 }, { transform: 'none' }], { duration: 900, easing: 'ease-out' }); await dorme(900); i.animate([{ transform: 'none' }, { transform: 'scale(1.05,.95)' }, { transform: 'translateY(-4%)' }, { transform: 'none' }], { duration: 1100, iterations: 3 }); await dorme(2900); setTimeout(() => i.remove(), 800); }
    magia.classList.remove('vai');
  }
  // ---------- luta ----------
  async function luta() {
    tiraCtl(); trilha({ etapa: 'luta' }); const u = 'calc(var(--u)*'; arena.innerHTML = `<div class="luva"><img src="${A}gente/luva.webp" alt=""><img src="${A}gente/luva_cor.webp" alt=""></div>`; const L = arena.firstChild;
    const poe = (k, x, h) => { const d = $('div', 'heroi', `<img alt="" src="${A}gente/${k}.webp">`); d.style.cssText = `--x:${x}%;--h:${u}${h})`; arena.append(d); return d; };
    const g = poe(E.cena.includes('gabi_casaco') ? 'gabi_casaco' : 'gabi_roupao', 30, 46), dh = poe('dahu', 13, 30); L.style.setProperty('--cor', E.luta?.cor || 0); arena.classList.add('vai'); el.classList.add('lutando'); tocaLinhas();
    let visto = E.luta?.ult?.n || 0, avisou = false; if (!visto) { await diz('l01'); } await diz('l02');
    while (vivo) {
      if (E.etapa === 'luta') { C.solta(); mostraCtl(); } await ate(x => x.luta?.ult?.n > visto || !['luta'].includes(x.etapa)); tiraCtl(); const U = E.luta?.ult; if (!U || U.n <= visto) break; visto = U.n;
      const vai = (o, x = 62) => o.animate([{ transform: 'none' }, { transform: 'translateY(-14%) rotate(-5deg)', offset: .25 }, { transform: `translate(${(x - 30) * .9}vw,-6%) rotate(12deg)`, offset: .55 }, { transform: 'none' }], { duration: 1300, easing: 'ease-in-out' });
      const joga = (ic, n) => { for (let i = 0; i < n; i++) setTimeout(() => { const p = $('span', 'pozinho'); p.textContent = sorte(ic); el.append(p); p.style.cssText = 'left:32%;top:48%'; p.animate([{ transform: 'translate(0,0) scale(.5)' }, { transform: `translate(${20 + Math.random() * 6}vw,${-12 - Math.random() * 14}vh) scale(1.2) rotate(200deg)` }, { transform: `translate(${34 + Math.random() * 8}vw,${Math.random() * 20 - 12}vh) scale(.8) rotate(420deg)`, opacity: .2 }], { duration: 850 }).onfinish = () => p.remove(); }, i * 70); };
      let fala; if (U.tipo === 'voz') { g.animate([{ transform: 'none' }, { transform: 'scale(1.12,.9)' }, { transform: 'translateY(-10%) scale(.95,1.1)' }, { transform: 'none' }], { duration: 700 }); joga(['🎵', '🎶', '⭐', '💗'], U.fraco ? 2 : 8 + Math.round(U.forca * 14)); fala = U.fraco ? 'l12' : U.n % 2 ? 'l03' : 'l04'; }
      else if (U.tipo === 'dahu') { vai(dh, 82); fala = 'l05'; } else { const chapeu = U.quem === 'pedro' && E.chapeu, q = poe(chapeu ? 'pedro_chapeu' : U.quem, 47, G[U.quem][0] * .86); q.animate([{ transform: 'translateX(-70vw)' }, { transform: 'translateX(3vw)', offset: .7 }, { transform: 'none' }], { duration: 800, easing: 'ease-out' }); setTimeout(() => joga({ pedro: ['✏️', '⭐'], bibi: ['😂', '🧡'], victor: ['🍫'], ana: ['🌸', '💨'], mamae: ['🎵', '💙'], papai: ['🎿', '❄️'] }[U.quem], 9), 750); fala = { pedro: 'l06', bibi: 'l07', victor: 'l08', ana: 'l09', mamae: 'l10', papai: 'l11' }[U.quem]; fala && setTimeout(() => q.animate([{ transform: 'none' }, { transform: 'translateX(-80vw)' }], { duration: 700, easing: 'ease-in' }).onfinish = () => q.remove(), 5200); }
      setTimeout(() => { if (!U.fraco) { L.classList.remove('apanha'); void L.offsetWidth; L.classList.add('apanha'); som.tambor(.34, 70); } L.style.setProperty('--cor', E.luta?.cor ?? 100); [0, 2, 4, 6].slice(0, 1 + Math.ceil((E.luta?.cor ?? 100) / 30)).forEach((i, k) => setTimeout(() => som.nota(i, .14), k * 90)); poeira(74, 45, 8); }, U.tipo === 'familia' ? 1500 : 750);
      await diz(fala); if (E.etapa === 'luta' && E.luta.cor >= 62 && !avisou) { avisou = true; await diz('l13'); }
    }
  }
  const tocaLinhas = () => ['l01', 'l02', 'l03', 'l04', 'l05', 'l12', 'l13', 'l14'].forEach(linha);
  async function vitoria() {
    tiraCtl(); if (!arena.firstChild) { await luta0(); } const L = arena.querySelector('.luva'); L.style.setProperty('--cor', 100); som.musica(`${A}musica/canto.mp3`, .3); await dorme(500);
    await L.animate([{ transform: 'none' }, { transform: 'scale(1.1) rotate(8deg)' }, { transform: 'scale(.1) rotate(1080deg)' }], { duration: 1700, easing: 'cubic-bezier(.5,0,.8,.6)', fill: 'forwards' }).finished; clarao(); som.festa(); L.style.visibility = 'hidden';
    const p = $('div', 'heroi', `<img alt="" src="${A}gente/luvinha.webp">`); p.style.cssText = '--x:68%;--h:calc(var(--u)*30)'; arena.append(p); p.animate([{ transform: 'scale(0)' }, { transform: 'scale(1.2)' }, { transform: 'none' }], { duration: 700 }); poeira(68, 50, 30, ['✨', '💗', '⭐', '🎉', '🌈']); poeira(35, 45, 14, ['🎉', '⭐']);
    const pediu = (async () => { for (let t = 0; t < 6 && vivo; t++) try { return await rede.manda('venceu'); } catch { await dorme(1200); } })(); await diz('l14'); await pediu; arena.classList.remove('vai'); el.classList.remove('lutando'); setTimeout(() => arena.replaceChildren(), 700); await ate(x => x.etapa !== 'vitoria');
  }
  const luta0 = async () => { arena.innerHTML = `<div class="luva"><img src="${A}gente/luva.webp" alt=""><img src="${A}gente/luva_cor.webp" alt=""></div>`; arena.classList.add('vai'); el.classList.add('lutando'); await dorme(600); };
  // ---------- fim do capítulo ----------
  async function fim(e) {
    tiraCtl(); await dorme(900); som.festa(); const f = $('div', 'fim', '<h1>Fim do capítulo 1</h1><div class="figurinhas"></div><p></p><p>Missão de amanhã: 🔍 🩷 ❄️</p>'), a = f.querySelector('.figurinhas'), figs = [[A + 'gente/gabi_roupao.webp', 'Gabi']]; if (e.dahu) figs.push([A + 'gente/dahu.webp', e.dahu]); figs.push([A + 'gente/luvinha.webp', 'Luvinha']);
    for (const c of e.album.slice(-4)) { const r = await recorta(c.img).catch(() => null); if (r) figs.push([r.url, c.nome]); } figs.forEach(([s, n], i) => { const g = $('figure', '', '<img alt=""><figcaption></figcaption>'); g.style.setProperty('--g', `${[-3, 2, -1, 3, -2, 1][i % 6]}deg`); g.firstChild.src = s; g.lastChild.textContent = n; a.append(g); });
    const p = f.querySelector('p'); if (e.palavra) p.textContent = `Palavra mágica: ${e.palavra}!`; else p.remove(); el.append(f); poeira(50, 40, 40, ['🎉', '⭐', '💗', '✨', '🌈']); aoFim?.();
  }
  // ---------- controle em outro aparelho ----------
  const bt = $('button', '', 'Controle'); bt.onclick = async () => { const p = canto.querySelector('.painel'); if (p) { p.remove(); return; } canto.append(await painelControle(E, liga => rede.manda('controle', { liga }))); }; canto.append(bt);
  // ---------- direção ----------
  let trava; const acorda = async () => { try { trava = await navigator.wakeLock?.request('screen'); } catch { /* sem isso */ } }; acorda(); const volta = () => { if (!document.hidden) acorda(); }; document.addEventListener('visibilitychange', volta);
  ['f1', 'f2', 'f3', 'f4', 'f10'].forEach(linha); await ate(Boolean); let tent = 0;
  try { while (vivo) {
    const e = E; if (e.etapa !== 'inicio' && e.etapa !== 'contando' && !lugar) { await veste(e, true); cartao.classList.add('sai'); }
    if (e.etapa === 'inicio') { if (tent++ > 4) { legenda.textContent = 'O livro não abriu. Confira a internet e toque na tela.'; legenda.hidden = false; cartao.classList.add('sai'); await new Promise(o => el.addEventListener('click', o, { once: true })); legenda.hidden = true; tent = 0; } await rede.manda('comeca').catch(() => dorme(2500)); await dorme(200); }
    else if (e.etapa === 'pensando') await pensando(e); else if (e.etapa === 'contando') await contando(e); else if (e.etapa === 'dado') await dado(e); else if (e.etapa === 'invocando') await invocando(); else if (e.etapa === 'luta') await luta(); else if (e.etapa === 'vitoria') await vitoria(); else if (e.etapa === 'fim') { await fim(e); break; }
    else { som.volume(.3); C.solta(); mostraCtl(); const er = e.erro; await ate(x => x.etapa !== 'ouvindo' || x.erro !== er || !!x.controle !== !!e.controle); if (!!E.controle !== !!e.controle) gente(E.cena, true); }
  } } catch (x) { console.error(x); location.reload(); }
  rede.para(); removeEventListener('resize', ajusta); document.removeEventListener('visibilitychange', volta); trava?.release?.().catch?.(() => {}); return vivo;
}
// painel com o QR para usar outro aparelho como controle
export async function painelControle(e, liga) {
  const p = $('div', 'painel'); p.onclick = ev => ev.stopPropagation(); if (!window.QRG) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/rabisco/vendor/qrcode.min.js'; s.onload = ok; s.onerror = no; document.head.append(s); }).catch(() => {});
  const s = atual(), link = `${location.origin}/gabi/controle/#${s.codigo}.${s.token}`; p.innerHTML = '<div></div><p>Aponte a câmera do iPad ou do celular para usá-lo como controle.</p>'; try { const q = window.QRG.default(0, 'M'); q.addData(link); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; p.firstChild.innerHTML = `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges" role="img" aria-label="Código para o controle"><path d="${d}" fill="#1c1530"/></svg>`; } catch { p.firstChild.textContent = link; }
  if (e?.controle) { const b = $('button', '', 'Usar esta tela'); b.onclick = () => { liga(false); p.remove(); }; p.append(b); } return p;
}
