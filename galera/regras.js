// Galera, fudeu: classes, raças, heróis e inimigos.
// Base: SRD 5.2.1 (CC BY 4.0, Wizards of the Coast), simplificada. 1 quadrado = 1,5 m.
export const PROF = n => 2 + Math.floor((n - 1) / 4);
export const ATR = { for: 'Força', des: 'Destreza', con: 'Constituição', int: 'Inteligência', sab: 'Sabedoria', car: 'Carisma' };
export const PERICIAS = {
  atletismo: ['Atletismo', 'for'], acrobacia: ['Acrobacia', 'des'], furtividade: ['Furtividade', 'des'], maos: ['Mãos leves', 'des'],
  historia: ['História', 'int'], investigacao: ['Investigação', 'int'], arcanismo: ['Arcanismo', 'int'], natureza: ['Natureza', 'int'],
  percepcao: ['Percepção', 'sab'], intuicao: ['Intuição', 'sab'], animais: ['Lidar com animais', 'sab'], medicina: ['Medicina', 'sab'],
  persuasao: ['Persuasão', 'car'], enganacao: ['Enganação', 'car'], intimidacao: ['Intimidação', 'car'], atuacao: ['Atuação', 'car']
};
export const CONDS = {
  caido: ['Caído', 'Quem está perto acerta mais fácil. Levantar gasta metade do movimento.'],
  medo: ['Com medo', 'Ataca com desvantagem.'], preso: ['Preso', 'Não anda, e fica fácil de acertar.'],
  veneno: ['Enjoado', 'Ataca com desvantagem.'], cego: ['Cego', 'Ataca com desvantagem, e fica fácil de acertar.'],
  atordoado: ['Atordoado', 'Perde a vez, e fica fácil de acertar.'], dormindo: ['Dormindo', 'Perde a vez. Acorda com dano.'],
  encantado: ['Encantado', 'Não ataca quem encantou.']
};
export const RACAS = {
  humano: { nome: 'Humano', traco: 'Adaptável: uma vez por capítulo, pode rolar de novo um dado ruim.' },
  elfo: { nome: 'Elfo', traco: 'Não dorme há 200 anos: nenhum efeito faz um elfo dormir.', imune: ['dormindo'] },
  anao: { nome: 'Anão', traco: 'Resistente: 1 ponto de vida a mais por nível, e metade do dano de veneno.', pv: 1, resiste: ['veneno'] },
  halfling: { nome: 'Halfling', traco: 'Sortudo: quando tira 1 no d20, rola de novo.', sorte: true },
  tiefling: { nome: 'Tiefling', traco: 'Alguém da família fez um pacto: recebe metade do dano de fogo.', resiste: ['fogo'] }
};
// poder: custo acao|bonus · tipo ataque|salva|auto|cura|buff · alc em quadrados · at atributo · dano · usos {n, por}
const cura = (n = 2, nome = 'Palavra de cura') => ({ id: 'cura', nome, desc: 'Cura um amigo à distância. Também levanta quem caiu.', custo: 'bonus', tipo: 'cura', alvo: 'aliado', alc: 8, dado: '2d4', mod: 1, usos: { n, por: 'longo' }, fx: 'cura' });
const bencao = { id: 'bencao', nome: 'Bênção', desc: 'Você e até 2 amigos perto ganham +1d4 para acertar, por 3 rodadas.', custo: 'acao', tipo: 'buff', alvo: 'si', grupo: 6, max: 3, buff: { bencao: 3 }, usos: { n: 1, por: 'longo' }, fx: 'luz' };
export const CLASSES = {
  barbaro: { nome: 'Bárbaro', pv: 12, mods: { for: 3, des: 2, con: 2, int: -1, sab: 1, car: 0 }, ca: 14, salva: ['for', 'con'], per: ['atletismo', 'intimidacao', 'percepcao', 'natureza'], poderes: [
    { id: 'machado', nome: 'Machado grande', desc: 'Um golpe lento e muito forte.', custo: 'acao', tipo: 'ataque', alc: 1, at: 'for', dado: '1d12', mod: 1, td: 'fisico', fx: 'corte' },
    { id: 'arremesso', nome: 'Arremessar machadinha', desc: 'Acerta inimigos à distância.', custo: 'acao', tipo: 'ataque', alc: 5, at: 'for', dado: '1d6', mod: 1, td: 'fisico', fx: 'flecha' },
    { id: 'furia', nome: 'Fúria', desc: 'Por 3 rodadas: +2 de dano e metade do dano físico recebido.', custo: 'bonus', tipo: 'buff', alvo: 'si', buff: { furia: 3 }, usos: { n: 2, por: 'longo' }, fx: 'fogo' }] },
  guerreiro: { nome: 'Guerreiro', pv: 10, mods: { for: 3, des: 1, con: 2, int: 0, sab: 1, car: 0 }, ca: 18, salva: ['for', 'con'], per: ['atletismo', 'percepcao', 'intimidacao', 'historia'], poderes: [
    { id: 'espada', nome: 'Espada', desc: 'Um golpe de espada.', custo: 'acao', tipo: 'ataque', alc: 1, at: 'for', dado: '1d8', mod: 1, td: 'fisico', fx: 'corte' },
    { id: 'lanca', nome: 'Arremessar lança', desc: 'Acerta inimigos à distância.', custo: 'acao', tipo: 'ataque', alc: 6, at: 'for', dado: '1d6', mod: 1, td: 'fisico', fx: 'flecha' },
    { id: 'escudada', nome: 'Escudada', desc: 'Empurra e derruba quem falhar em Força.', custo: 'bonus', tipo: 'salva', salva: 'for', alc: 1, at: 'for', dado: '', empurra: 1, cond: { caido: 1 }, usos: { n: 2, por: 'curto' }, fx: 'impacto' },
    { id: 'folego', nome: 'Retomar o fôlego', desc: 'Você recupera vida.', custo: 'bonus', tipo: 'cura', alvo: 'si', dado: '1d10', fixo: 1, usos: { n: 2, por: 'curto' }, fx: 'cura' }] },
  paladino: { nome: 'Paladino', pv: 10, mods: { for: 3, des: 0, con: 1, int: 0, sab: 0, car: 2 }, ca: 18, salva: ['sab', 'car'], per: ['atletismo', 'persuasao', 'intuicao', 'medicina'], poderes: [
    { id: 'espada', nome: 'Espada', desc: 'Um golpe de espada.', custo: 'acao', tipo: 'ataque', alc: 1, at: 'for', dado: '1d8', mod: 1, td: 'fisico', fx: 'corte' },
    { id: 'castigo', nome: 'Castigo divino', desc: 'Um golpe de espada com luz sagrada, bem mais forte.', custo: 'acao', tipo: 'ataque', alc: 1, at: 'for', dado: '1d8', extra: '2d8', mod: 1, td: 'luz', usos: { n: 2, por: 'longo' }, fx: 'luz' },
    { id: 'maos', nome: 'Mãos que curam', desc: 'Cura um amigo ao seu lado.', custo: 'bonus', tipo: 'cura', alvo: 'aliado', alc: 1, dado: '', fixo: 5, usos: { n: 1, por: 'longo' }, fx: 'cura' }] },
  monge: { nome: 'Monge', pv: 8, mods: { for: 1, des: 3, con: 2, int: 0, sab: 2, car: 0 }, ca: 15, salva: ['for', 'des'], per: ['acrobacia', 'atletismo', 'intuicao', 'furtividade'], desl: 6, poderes: [
    { id: 'bastao', nome: 'Bastão', desc: 'Um golpe de bastão com as duas mãos.', custo: 'acao', tipo: 'ataque', alc: 1, at: 'des', dado: '1d8', mod: 1, td: 'fisico', fx: 'impacto' },
    { id: 'extra', nome: 'Golpe extra', desc: 'Um segundo golpe rápido na mesma vez.', custo: 'bonus', tipo: 'ataque', alc: 1, at: 'des', dado: '1d6', mod: 1, td: 'fisico', fx: 'impacto' }] },
  ladino: { nome: 'Ladino', pv: 8, mods: { for: 0, des: 3, con: 1, int: 1, sab: 1, car: 2 }, ca: 14, salva: ['des', 'int'], per: ['furtividade', 'maos', 'enganacao', 'investigacao', 'acrobacia'], poderes: [
    { id: 'lamina', nome: 'Lâmina', desc: 'Causa +1d6 se um amigo estiver ao lado do alvo, ou se você tiver vantagem.', custo: 'acao', tipo: 'ataque', alc: 1, at: 'des', dado: '1d6', mod: 1, furtivo: '1d6', td: 'fisico', fx: 'corte' },
    { id: 'arco', nome: 'Besta de mão', desc: 'Ataque à distância. Causa +1d6 se um amigo estiver ao lado do alvo, ou se você tiver vantagem.', custo: 'acao', tipo: 'ataque', alc: 10, at: 'des', dado: '1d6', mod: 1, furtivo: '1d6', td: 'fisico', fx: 'flecha' },
    { id: 'sumir', nome: 'Esconder-se', desc: 'Seu próximo ataque tem vantagem.', custo: 'bonus', tipo: 'buff', alvo: 'si', buff: { vantagem: 1 }, fx: 'sombra' }] },
  patrulheiro: { nome: 'Patrulheiro', pv: 10, mods: { for: 1, des: 3, con: 1, int: 0, sab: 2, car: 0 }, ca: 14, salva: ['for', 'des'], per: ['percepcao', 'natureza', 'furtividade', 'animais'], poderes: [
    { id: 'arco', nome: 'Arco longo', desc: 'Acerta em qualquer ponto do mapa.', custo: 'acao', tipo: 'ataque', alc: 14, at: 'des', dado: '1d8', mod: 1, td: 'fisico', fx: 'flecha' },
    { id: 'laminas', nome: 'Lâminas', desc: 'Para inimigos que estão ao seu lado.', custo: 'acao', tipo: 'ataque', alc: 1, at: 'des', dado: '1d6', mod: 1, td: 'fisico', fx: 'corte' },
    { id: 'marca', nome: 'Marca do caçador', desc: 'Seus ataques nesse alvo causam +1d6 até ele cair.', custo: 'bonus', tipo: 'marca', alvo: 'inimigo', alc: 12, marca: '1d6', usos: { n: 2, por: 'longo' }, fx: 'mira' }] },
  bardo: { nome: 'Bardo', pv: 8, mods: { for: 0, des: 2, con: 1, int: 0, sab: 1, car: 3 }, ca: 13, salva: ['des', 'car'], per: ['atuacao', 'persuasao', 'enganacao', 'intuicao'], poderes: [
    { id: 'zombaria', nome: 'Provocação mágica', desc: 'Uma ofensa que machuca. Se o alvo falhar, o próximo ataque dele tem desvantagem.', custo: 'acao', tipo: 'salva', salva: 'sab', alc: 8, at: 'car', dado: '1d6', buffAlvo: { zoado: 1 }, td: 'mente', fx: 'som' },
    { id: 'florete', nome: 'Florete', desc: 'Um golpe rápido de espada fina.', custo: 'acao', tipo: 'ataque', alc: 1, at: 'des', dado: '1d8', mod: 1, td: 'fisico', fx: 'corte' },
    { id: 'inspirar', nome: 'Inspirar', desc: 'Um amigo soma 1d6 na próxima rolagem.', custo: 'bonus', tipo: 'buff', alvo: 'aliado', alc: 8, outro: true, buff: { inspirado: 9 }, usos: { n: 3, por: 'longo' }, fx: 'som' },
    cura(2)] },
  clerigo: { nome: 'Clérigo', pv: 8, mods: { for: 2, des: 0, con: 1, int: 0, sab: 3, car: 1 }, ca: 18, salva: ['sab', 'car'], per: ['medicina', 'intuicao', 'historia', 'persuasao'], poderes: [
    { id: 'chama', nome: 'Chama sagrada', desc: 'Uma chama de luz cai sobre o alvo, que pode tentar escapar.', custo: 'acao', tipo: 'salva', salva: 'des', alc: 10, at: 'sab', dado: '1d8', td: 'luz', fx: 'luz' },
    { id: 'maca', nome: 'Maça', desc: 'Um golpe com a maça.', custo: 'acao', tipo: 'ataque', alc: 1, at: 'for', dado: '1d6', mod: 1, td: 'fisico', fx: 'impacto' }, cura(2), bencao] },
  druida: { nome: 'Druida', pv: 8, mods: { for: 0, des: 2, con: 1, int: 1, sab: 3, car: 0 }, ca: 15, salva: ['int', 'sab'], per: ['natureza', 'animais', 'percepcao', 'medicina'], poderes: [
    { id: 'chicote', nome: 'Chicote de cipó', desc: 'Acerta à distância e puxa o alvo 2 quadrados.', custo: 'acao', tipo: 'ataque', alc: 6, at: 'sab', dado: '1d6', mod: 0, puxa: 2, td: 'fisico', fx: 'folha' },
    { id: 'enredar', nome: 'Raízes', desc: 'Prende quem estiver na área.', custo: 'acao', tipo: 'salva', salva: 'for', alvo: 'quadrado', raio: 1, alc: 8, at: 'sab', dado: '', cond: { preso: 2 }, usos: { n: 1, por: 'longo' }, fx: 'folha' }, cura(2)] },
  mago: { nome: 'Mago', pv: 6, mods: { for: -1, des: 2, con: 2, int: 3, sab: 1, car: 0 }, ca: 15, salva: ['int', 'sab'], per: ['arcanismo', 'historia', 'investigacao', 'intuicao'], poderes: [
    { id: 'raio', nome: 'Raio de fogo', desc: 'Um raio de fogo em um alvo.', custo: 'acao', tipo: 'ataque', alc: 12, at: 'int', dado: '1d10', mod: 0, td: 'fogo', fx: 'fogo' },
    { id: 'misseis', nome: 'Mísseis mágicos', desc: 'Acertam sempre, sem rolar o dado.', custo: 'acao', tipo: 'auto', alc: 12, at: 'int', dado: '3d4', fixo: 3, td: 'magia', usos: { n: 2, por: 'longo' }, fx: 'estrela' },
    { id: 'sono', nome: 'Sono', desc: 'Faz dormir quem estiver na área.', custo: 'acao', tipo: 'salva', salva: 'sab', alvo: 'quadrado', raio: 1, alc: 8, at: 'int', dado: '', cond: { dormindo: 2 }, usos: { n: 1, por: 'longo' }, fx: 'sombra' }] },
  feiticeiro: { nome: 'Feiticeiro', pv: 6, mods: { for: -1, des: 2, con: 2, int: 0, sab: 1, car: 3 }, ca: 14, salva: ['con', 'car'], per: ['arcanismo', 'enganacao', 'intimidacao', 'persuasao'], selvagem: true, poderes: [
    { id: 'gelo', nome: 'Raio de gelo', desc: 'Machuca e deixa o alvo lento.', custo: 'acao', tipo: 'ataque', alc: 10, at: 'car', dado: '1d8', mod: 0, buffAlvo: { lento: 1 }, td: 'gelo', fx: 'gelo' },
    { id: 'orbe', nome: 'Orbe cromático', desc: 'Uma esfera de energia muito forte.', custo: 'acao', tipo: 'ataque', alc: 12, at: 'car', dado: '3d8', mod: 0, td: 'magia', usos: { n: 1, por: 'longo' }, fx: 'estrela' },
    { id: 'maos', nome: 'Mãos flamejantes', desc: 'Fogo em todos os inimigos ao seu lado. Não atinge amigos.', custo: 'acao', tipo: 'salva', salva: 'des', alvo: 'volta', raio: 1, at: 'car', dado: '3d6', meio: true, td: 'fogo', usos: { n: 1, por: 'longo' }, fx: 'fogo' }] },
  bruxo: { nome: 'Bruxo', pv: 8, mods: { for: 0, des: 2, con: 1, int: 1, sab: 0, car: 3 }, ca: 13, salva: ['sab', 'car'], per: ['arcanismo', 'enganacao', 'intimidacao', 'historia'], poderes: [
    { id: 'rajada', nome: 'Rajada mística', desc: 'Um raio de energia em um alvo.', custo: 'acao', tipo: 'ataque', alc: 12, at: 'car', dado: '1d10', mod: 1, td: 'magia', fx: 'sombra' },
    { id: 'praga', nome: 'Praga', desc: 'Seus ataques nesse alvo causam +1d6 até ele cair.', custo: 'bonus', tipo: 'marca', alvo: 'inimigo', alc: 12, marca: '1d6', usos: { n: 1, por: 'curto' }, fx: 'sombra' },
    { id: 'bracos', nome: 'Braços da sombra', desc: 'Tentáculos atacam todos os inimigos ao seu lado.', custo: 'acao', tipo: 'salva', salva: 'for', alvo: 'volta', raio: 1, at: 'car', dado: '2d6', meio: true, td: 'sombra', usos: { n: 1, por: 'curto' }, fx: 'sombra' }] }
};
// assinatura: o golpe que só aquela pessoa tem. prov = ainda falta a ficha da própria pessoa.
export const HEROIS = {
  villar: { nome: 'Villar', jogador: 'Villar', raca: 'humano', classe: 'monge', frase: 'Engaaaage!', cor: '#e0a53a', renomeia: { bastao: ['Barbell', 'Um golpe giratório com o barbell.'], extra: ['Segundo golpe', 'Mais um golpe com o barbell na mesma vez.'] },
    assinatura: { id: 'engage', nome: 'Engaaaage!', desc: 'Corre até 7 quadrados, bate com o barbell e derruba.', custo: 'acao', tipo: 'investida', alc: 7, at: 'des', dado: '1d8', extra: '1d8', mod: 1, td: 'fisico', cond: { caido: 1 }, usos: { n: 1, por: 'curto' }, fx: 'impacto', fala: 'Engaaaage!' } },
  bueno: { nome: 'Aenarion', jogador: 'Bueno', raca: 'elfo', classe: 'bruxo', frase: 'Nunca mais serei insignificante', cor: '#8d4bd0',
    assinatura: { id: 'patrono', nome: 'O patrono cobra', desc: 'Causa muito dano em um alvo, mas Aenarion perde 3 de vida.', custo: 'acao', tipo: 'salva', salva: 'sab', alc: 8, at: 'car', dado: '4d6', meio: true, custoPv: 3, td: 'sombra', usos: { n: 1, por: 'curto' }, fx: 'sombra', fala: 'Nunca mais serei insignificante!' } },
  cobra: { nome: 'Cobra', jogador: 'Cobra', raca: 'humano', classe: 'patrulheiro', prov: true, cor: '#4f9a4b',
    assinatura: { id: 'mako', nome: 'Pega, Mako!', desc: 'O cachorro Mako corre, morde e tenta derrubar o alvo.', custo: 'bonus', tipo: 'ataque', alc: 8, at: 'des', dado: '1d6', mod: 1, cond: { caido: 1 }, td: 'fisico', usos: { n: 2, por: 'curto' }, fx: 'mordida', fala: 'Pega, Mako!' } },
  chuu: { nome: 'Chuu', jogador: 'Chuu', raca: 'tiefling', classe: 'feiticeiro', prov: true, cor: '#b04a8f',
    assinatura: { id: 'fofoca', nome: 'Fofoca quente', desc: 'Você revela um segredo do alvo. Todos atacam esse alvo com vantagem nesta rodada.', custo: 'bonus', tipo: 'exposto', alvo: 'inimigo', alc: 10, usos: { n: 1, por: 'curto' }, fx: 'som', fala: 'Gente, vocês não sabem da maior…' } },
  duda: { nome: 'Duda', jogador: 'Duda', raca: 'halfling', classe: 'bardo', prov: true, cor: '#9a63c9',
    assinatura: { id: 'riso', nome: 'Crise de riso', desc: 'Uma risada contagiante. Quem falhar perde a próxima vez.', custo: 'acao', tipo: 'salva', salva: 'sab', alvo: 'quadrado', raio: 1, alc: 8, at: 'car', dado: '', cond: { atordoado: 1 }, usos: { n: 1, por: 'curto' }, fx: 'som', fala: 'HAHAHAHAHAHA para, para, para!' } },
  galinha: { nome: 'Galinha', jogador: 'Galinha', raca: 'humano', classe: 'druida', prov: true, cor: '#2f8fb5',
    assinatura: { id: 'onda', nome: 'Dropa essa', desc: 'Uma onda atinge a área, causa dano e empurra 2 quadrados.', custo: 'acao', tipo: 'salva', salva: 'des', alvo: 'quadrado', raio: 1, alc: 7, at: 'sab', dado: '2d6', meio: true, empurra: 2, td: 'agua', usos: { n: 1, por: 'curto' }, fx: 'agua', fala: 'Dropa essa!' } }
};
export const COMUNS = [
  { id: 'correr', nome: 'Correr', desc: 'Você pode andar o dobro nesta rodada.', custo: 'acao', tipo: 'correr', alvo: 'si' },
  { id: 'esquivar', nome: 'Se defender', desc: 'Até a sua próxima vez, quem atacar você tem desvantagem.', custo: 'acao', tipo: 'buff', alvo: 'si', buff: { esquiva: 1 } },
  { id: 'ajudar', nome: 'Ajudar', desc: 'Dá vantagem a um amigo ao seu lado, ou levanta quem caiu.', custo: 'acao', tipo: 'ajudar', alvo: 'aliado', alc: 1, outro: true },
  { id: 'pocao', nome: 'Poção do GR', desc: 'Cura você ou um amigo ao seu lado.', custo: 'bonus', tipo: 'cura', alvo: 'aliado', alc: 1, dado: '2d4', fixo: 2, usos: { n: 1, por: 'item' }, fx: 'cura' }
];
export const INIMIGOS = {
  pombos: { nome: 'Pombos de Praça', pv: 16, ca: 11, desl: 7, mods: { for: -1, des: 2, con: 1, int: -3, sab: 0, car: -2 }, acerto: 4, dado: '1d6', fixo: 1, alc: 1, td: 'fisico', fx: 'penas', resiste: ['fisico'], truque: 'rouba', ia: 'perto', frases: ['PRRRU.', 'PRRRRRU?', 'pru.'] },
  flanelinha: { nome: 'Flanelinha Fantasma', pv: 20, ca: 12, desl: 6, mods: { for: 1, des: 2, con: 1, int: 0, sab: 1, car: 2 }, acerto: 4, dado: '1d6', fixo: 2, alc: 5, td: 'sombra', fx: 'sombra', truque: 'vigia', ia: 'longe', frases: ['Tá bem guardado, chefia!', 'Vinte reais, na moral.', 'Pode deixar que eu olho.'] },
  barraqueiro: { nome: 'Barraqueiro Militante', pv: 30, ca: 13, desl: 5, mods: { for: 3, des: 0, con: 2, int: 0, sab: 1, car: 2 }, acerto: 5, dado: '1d8', fixo: 3, alc: 1, td: 'fisico', fx: 'impacto', truque: 'guardasol', ia: 'perto', frases: ['Essa areia é minha!', 'Consumação mínima: sua alma.', 'Cadeira é à parte!'] },
  sindico: { nome: 'O Síndico', pv: 44, ca: 13, desl: 4, mods: { for: 3, des: 0, con: 3, int: 2, sab: 2, car: 3 }, acerto: 5, dado: '2d6', fixo: 1, alc: 2, td: 'fisico', fx: 'papel', truque: 'regra', ia: 'perto', chefe: true, frases: ['Está na convenção!', 'Isso vai constar em ata.', 'Multa.'] },
  // El Sombrero, ideia do Cobra: um ser de sombra que entra na sombra de quem aceita o chapéu
  sombrero: { nome: 'El Sombrero', pv: 46, escala: [.3, .2], ca: 13, desl: 6, mods: { for: 0, des: 3, con: 2, int: 2, sab: 1, car: 4 }, acerto: 5, dado: '1d8', fixo: 2, alc: 5, td: 'sombra', fx: 'sombra', resiste: [], truque: 'chapeu', ia: 'longe', chefe: true, frases: ['Este chapéu esperou a vida inteira por você.', 'Não diga não. Meu coração não aguenta.', 'Leva dois, paga três. É amor, não é desconto.', 'Você… de chapéu… meu Deus.'] },
  servo1: { nome: 'Servo Sombra', img: 'servo', tam: 1.15, pv: 16, ca: 11, desl: 5, mods: { for: 2, des: 1, con: 1, int: -2, sab: 0, car: 1 }, acerto: 4, dado: '1d8', fixo: 1, alc: 1, td: 'sombra', fx: 'sombra', ia: 'perto', frases: ['Chapéu?', 'Cliente!'] },
  servo2: { nome: 'Servo Sombra', img: 'servo', tam: .85, pv: 8, ca: 12, desl: 6, mods: { for: 0, des: 2, con: 0, int: -2, sab: 0, car: 1 }, acerto: 4, dado: '1d6', fixo: 0, alc: 1, td: 'sombra', fx: 'sombra', ia: 'perto', frases: ['chapéu?', 'cliente!'] },
  servo4: { nome: 'Servo Sombra', img: 'servo', tam: .6, pv: 4, ca: 13, desl: 7, mods: { for: -2, des: 3, con: -1, int: -2, sab: 0, car: 1 }, acerto: 4, dado: '1d4', fixo: 0, alc: 1, td: 'sombra', fx: 'sombra', ia: 'perto', frases: ['chapéu!', 'chapéu chapéu!'] }
};
export const REGRAS_SINDICO = {
  parado: ['Proibido ficar parado', 'Quem não andar leva multa.'], correr: ['Proibido correr', 'Quem andar mais de 3 quadrados leva multa.'],
  longe: ['Proibido arremessar objetos', 'Quem atacar de longe leva multa.'], colado: ['Proibida aglomeração', 'Quem terminar ao lado de um amigo leva multa.']
};
export const LUTAS = {
  calcadao: { nome: 'Pombos no calçadão', onde: 'Praia de Copacabana', nivel: 'Fácil', texto: 'Pombos agressivos e um flanelinha fantasma cercam vocês na praia.', mapa: 'calcadao', grupo: ['pombos', 'flanelinha', 'pombos'], mais: ['pombos', 'flanelinha', 'pombos'] },
  barraca: { nome: 'Consumação mínima', onde: 'Praia de Copacabana', nivel: 'Média', texto: 'Um barraqueiro quer cobrar por cada pedaço de areia. Cuidado com os guarda-sóis dele.', mapa: 'calcadao', grupo: ['barraqueiro', 'pombos'], mais: ['flanelinha', 'barraqueiro', 'pombos'] },
  assembleia: { nome: 'Assembleia extraordinária', onde: 'Um prédio sem saída', nivel: 'Difícil', texto: 'O Síndico cria uma regra nova a cada rodada. Quem desobedecer leva multa.', mapa: 'calcadao', grupo: ['sindico', 'pombos'], mais: ['pombos', 'flanelinha', 'pombos'] },
  chapeus: { nome: 'El Sombrero', onde: 'Praia de Copacabana', nivel: 'Difícil', texto: 'Um vendedor simpático demais distribui chapéus. Quem usa um deles pode perder o controle da própria sombra.', mapa: 'chapeus', grupo: ['sombrero'], mais: [], chefe: true }
};
export const MAPAS = { calcadao: { nome: 'Calçadão', w: 8, h: 12, mar: 2, bloq: [[0, 5], [7, 5], [2, 7], [5, 6]], objs: [['palmeira', 0, 5], ['palmeira', 7, 5], ['cocos', 2, 7], ['quiosque', 5, 6]] },
  chapeus: { nome: 'Calçadão', w: 8, h: 12, mar: 2, bloq: [[0, 5], [7, 5], [2, 7], [4, 2]], objs: [['palmeira', 0, 5], ['palmeira', 7, 5], ['cocos', 2, 7], ['carrocinha', 4, 2]] } };
export function ficha(id, nivel = 1, h = HEROIS[id]) {
  const c = CLASSES[h.classe], r = RACAS[h.raca], p = PROF(nivel), m = c.mods;
  const pericias = {}; for (const k in PERICIAS) pericias[k] = m[PERICIAS[k][1]] + (c.per.includes(k) ? p : 0);
  const pod = c.poderes.map(x => ({ ...x, ...(h.renomeia?.[x.id] ? { nome: h.renomeia[x.id][0], desc: h.renomeia[x.id][1] } : {}) }));
  if (h.assinatura) pod.push({ ...h.assinatura, assinatura: true });
  return { id, nome: h.nome, jogador: h.jogador, raca: h.raca, classe: h.classe, cor: h.cor, frase: h.frase || '', prov: !!h.prov, nivel, prof: p, mods: m, ca: c.ca, desl: c.desl || 6,
    pvMax: c.pv + m.con + (nivel - 1) * (Math.ceil(c.pv / 2) + 1 + m.con) + (r.pv || 0) * nivel, salva: Object.fromEntries(Object.keys(m).map(k => [k, m[k] + (c.salva.includes(k) ? p : 0)])),
    pericias, boas: c.per, traco: r.traco, resiste: r.resiste || [], imune: r.imune || [], sorte: !!r.sorte, selvagem: !!c.selvagem, poderes: [...pod, ...COMUNS] };
}
