// Conversa com o servidor do jogo. Cada sala tem um código e uma chave, guardados só neste aparelho.
const U = location.hostname === 'localhost' ? '/api' : 'https://tvynuhbqsxbhtewusepu.supabase.co/functions/v1/gabi';
let sala = null;
export const guarda = { le(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, poe(k, v) { try { v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k); } catch { /* sem memória, segue o jogo */ } } };
export const usa = s => { sala = s; };
export const atual = () => sala;
export async function pede(op, mais = {}, ms = 45000) {
  const r = await fetch(U, { method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout ? AbortSignal.timeout(ms) : undefined, body: JSON.stringify({ op, ...(sala && op !== 'criar' ? { codigo: sala.codigo, token: sala.token } : {}), ...mais }) });
  if (!r.ok) { let m = ''; try { m = (await r.json()).erro; } catch { /* sem texto */ } throw Object.assign(new Error(m || 'rede'), { s: r.status }); }
  return /json/.test(r.headers.get('content-type') || '') ? r.json() : r.blob();
}
// acompanha a sala: chama faz(estado) a cada mudança
export function acompanha(faz) {
  let v = 0, vivo = true, t, e = null; const recebe = r => { if (r?.estado && r.v > v) { v = r.v; e = r.estado; faz(e); } return r; };
  const olha = async () => { if (!vivo) return; try { recebe(await pede('ve', { v }, 12000)); } catch (x) { if (x.s === 404) { vivo = false; faz(null); return; } } t = setTimeout(olha, document.hidden ? 4000 : e?.etapa === 'pensando' ? 600 : 1000); };
  olha(); return { recebe, para() { vivo = false; clearTimeout(t); }, manda: async (op, m, ms) => recebe(await pede(op, m, ms)) };
}
