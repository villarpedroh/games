// Como o Mestre interpreta cada um. É sempre a mesma voz, mudando o jeito, como numa mesa de verdade.
const MESTRE = 'a warm game master telling a story to close friends at the table, mischievous, dry humour, lively pace';
const JEITOS = {
  murillo: 'a jolly bar owner who loves his own terrible puns, amused with himself', paula: 'a short, furious bar boss, loud and impatient, comedic', gr: 'extremely calm and kind, slow and dreamy', leo: 'a focused programmer, quick and a bit nerdy', enzo: 'very serious, quiet and dry', barbosa: 'cheerful, as if calling from far away',
  sindico: 'a pompous, offended building manager, nasal and bureaucratic', flanelinha: 'an eerie whispering ghost, oddly friendly', barraqueiro: 'a beach vendor shouting his prices, rough and loud', sombrero: 'a veteran soap opera leading man selling hats as if declaring eternal love, velvety, long dramatic pauses, comedic', servo: 'a tiny greedy echo, breathy and fast', pombos: 'many nervous little voices, fast and jittery' };
export const jeitoOk = j => String(j ?? '').toLowerCase().replace(/[^a-z ,'-]/g, '').trim().slice(0, 60);
export const estilo = b => { const j = jeitoOk(b.jeito), base = b.quem === 'mestre' || !b.quem ? MESTRE : JEITOS[b.quem] ? `a game master playing a character: ${JEITOS[b.quem]}` : 'a game master speaking for one of the heroes, bold and playful'; return j ? `${base}; right now ${j}` : base; };
// o que é lido em voz alta
export const falado = t => String(t ?? '').replace(/[“”"«»*_#]/g, '').replace(/\s+/g, ' ').trim().slice(0, 700);
