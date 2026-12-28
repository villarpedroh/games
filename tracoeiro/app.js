/* Traçoeiro: everyone shares one drawing and one word, except one person who is
   faking it. Runs on the same connection layer as Rabisco (../rabisco/net.js):
   phones talk to each other, and one of them, the host, runs the game. */
{
/* ---------- text ---------- */
const T={
pt:{yourname:'Seu nome',nameph:'Nome',yourcol:'Sua tinta',create:'Criar sala',tojoin:'Tenho um código',joincode:c=>`Entrar na ${c}`,other:'English',all:'Voltar aos jogos',
back:'Voltar',entercode:'Digite o código da sala',codehelp:'São 4 letras. Estão na tela de quem criou a sala, embaixo do QR code.',retry:'Tentar de novo',
joining:c=>`Entrando na ${c}`,joinwait:'Só um segundo.',opening:'Abrindo a sala',none:c=>`Não achei a sala ${c}`,nonep:'Confira as letras com quem criou a sala. A sala precisa estar aberta no celular dessa pessoa.',
blocked:'A conexão não passou',blockedp:'Coloque os dois celulares no mesmo Wi-Fi e tire a VPN, se tiver. Continuo tentando.',offline:'Você está sem internet',offlinep:'Ligue o Wi-Fi ou os dados móveis. Continuo tentando.',full:'A sala está cheia',fullp:'Cabem 12 pessoas por sala.',nonet:'O jogo não carregou inteiro. Confira a internet e recarregue a página.',
sndon:'Som ligado',sndoff:'Som desligado',menu:'Menu',leave:'Sair do jogo',lang:'Idioma',close:'Fechar',
reconn:'Reconectando…',waitfor:n=>`Esperando ${n} voltar`,newhost:'Agora é você quem comanda a sala',needname:'Escreva seu nome primeiro',
tag:'Todo mundo desenha junto. Um está fingindo.',
scan:'Aponte a câmera para entrar',ortype:'ou digite',invite:'Mandar link',invitemsg:'Vem jogar Traçoeiro! Sala',copied:'Link copiado',change:'Mudar',yourband:'Trocar tinta',host:'abriu a sala',gone:'reconectando',
start:n=>`Começar com ${n}`,need:n=>n===1?'Falta mais 1 pessoa':`Faltam mais ${n} pessoas`,hoststarts:n=>`${n} começa o jogo`,setline:s=>`${s.r} rodadas, ${s.l===1?'1 traço':s.l+' traços'} cada, ${s.w==='en'?'inglês':'português'}, ${['fácil','misturado','difícil'][s.d]}`,
settings:'Como vai ser o jogo',rounds:'Rodadas',laps:'Traços de cada pessoa por desenho',words:'Palavras em',diff:'Palavras',d:['Fáceis','Misturadas','Difíceis'],hint:'O traçoeiro sabe a categoria',yes:'Sabe',no:'Não sabe',cats:'Categorias',done:'Pronto',
hold:'Segure para abrir',holdp:'Ninguém pode ver sua tela. Um de vocês é o traçoeiro.',again1:'Segure para abrir de novo',gotit:'Já decorei',waitall:n=>`Esperando ${n}`,
word:'A palavra é',imp:'Você é o traçoeiro. Sua única dica:',impno:'Você é o traçoeiro. Disfarça.',peek:'Segure para ver a palavra',
turn:'Sua vez: um traço só',isdraw:n=>`Vez de ${n}`,line:(a,b)=>`Traço ${a} de ${b}`,then:n=>`Depois: ${n}`,thenme:'Você é o próximo traço',thenvote:'Depois: votação',short:'Muito curto. Faça um traço maior.',
who:'Quem é o traçoeiro?',votep:'Em cada folheto, os traços de uma pessoa. Toque para acusar.',voted:n=>`Você acusou ${n}.`,left:n=>`Falta votar: ${n}`,closing:'Fechando a votação',
caught:n=>`Pegaram ${n}!`,caughtp:'Última chance: se acertar a palavra, rouba a rodada.',youcaught:'Te pegaram!',youguess:'Qual era a palavra? Você tem uma chance.',guessph:'Seu palpite',send:'É essa',
was:n=>`O traçoeiro era ${n}.`,wasme:'O traçoeiro era você.',esc:'Escapou da votação.',steal:'Foi pego, mas acertou a palavra!',lost:g=>g?`Foi pego e chutou “${g}”.`:'Foi pego e não acertou.',next:'Próxima rodada',scores:'Placar final',nextin:'A próxima rodada já vem',
voids:'O traçoeiro saiu. Nova rodada.',watch:'Você entra na próxima rodada',round:(a,b)=>`Rodada ${a} de ${b}`,
won:'ganhou o jogo.',again:'Jogar de novo',againby:n=>`${n} pode começar outra`,save:'Guardar',nextd:'Próximo',by:n=>`Traçoeiro: ${n}`,saved:'Imagem guardada',pt:'pts',
how:'Como se joga',rules:['Todo mundo recebe a mesma palavra, menos uma pessoa: o traçoeiro.','Na sua vez, faça um traço só no desenho de todos. Mostre que você sabe a palavra, sem entregar demais.','No fim, conversem e votem em quem estava fingindo. Se der empate, ninguém é acusado.','Se o traçoeiro for pego, ainda pode roubar a rodada acertando a palavra.','Votou certo: +1. Pegaram e o traçoeiro errou: +1 para o grupo. Traçoeiro escapou: +3. Roubou: +2.'],
tvline:'Mostrar na TV',tvon:'TV conectada',tvh:'O desenho também na TV',tv1:'Na TV, ou num computador ligado nela, abra',tv2:'e digite',tv3:'A palavra nunca aparece na TV antes do fim da rodada.',how2:'Como faz',
tvscan:'Aponte a câmera do celular para jogar',tvnone:'Quem entrar aparece aqui',tvhave:'Já tem uma sala no celular? Digite o código:',tvsound:'Clique ou aperte OK para ligar o som',tvmute:'TV conectada, mas sem som. Clique nela uma vez.',music:'Música na TV',on:'Ligada',off:'Desligada',sure:'Toque de novo para sair',votes:'Os votos',talk:'Conversem primeiro',talkp:'Quem desenhou estranho? A votação já abre.',openv:'Abrir a votação',soon:'A votação já abre',skip:n=>`Pular a vez de ${n}`,stop:'Encerrar o jogo',sure2:'Toque de novo para encerrar',nv:n=>n===1?'1 voto':`${n} votos`,most:n=>`${n} levou mais votos.`,even:'Empate! Ninguém é acusado.',novote:'Ninguém votou.',and:'E o traçoeiro era',hv:'votos',hp:'pontos',tie:'Empate!',nobody:'Empate geral.',tvstart:n=>`${n} começa pelo celular`,
tvcard:'Olhem o celular',tvcardp:'Um de vocês é o traçoeiro.',tvvote:'Conversem e votem no celular.',
cn:['Azul','Vermelho','Amarelo','Rosa','Verde','Laranja','Roxo','Céu','Marrom','Menta','Vinho','Grafite']},
en:{yourname:'Your name',nameph:'Name',yourcol:'Your ink',create:'Start a room',tojoin:'Join with code',joincode:c=>`Join ${c}`,other:'Português',all:'Back to games',
back:'Back',entercode:'Type the room code',codehelp:'It’s 4 letters, next to the QR code on the phone that started the room.',retry:'Try again',
joining:c=>`Joining ${c}`,joinwait:'One second.',opening:'Opening the room',none:c=>`There’s no room ${c}`,nonep:'Check the letters with whoever started it. The room has to be open on their phone.',
blocked:'The phones can’t connect',blockedp:'Put both phones on the same Wi-Fi, and turn off any VPN. Still trying.',offline:'You’re offline',offlinep:'Turn on Wi-Fi or mobile data. Still trying.',full:'The room is full',fullp:'A room fits 12 people.',nonet:'The game didn’t load completely. Check your internet and reload the page.',
sndon:'Sound on',sndoff:'Sound off',menu:'Menu',leave:'Leave the game',lang:'Language',close:'Close',
reconn:'Reconnecting…',waitfor:n=>`Waiting for ${n} to come back`,newhost:'You’re running the room now',needname:'Type your name first',
tag:'Everyone draws together. One of you is faking it.',
scan:'Point your camera here to join',ortype:'or type',invite:'Send link',invitemsg:'Come play Traçoeiro! Room',copied:'Link copied',change:'Change',yourband:'Change ink',host:'started the room',gone:'reconnecting',
start:n=>`Start with ${n}`,need:n=>`Waiting for ${n} more`,hoststarts:n=>`${n} starts the game`,setline:s=>`${s.r} rounds, ${s.l===1?'1 line':s.l+' lines'} each, ${s.w==='en'?'English':'Portuguese'}, ${['easy','mixed','hard'][s.d]}`,
settings:'Set up the game',rounds:'Rounds',laps:'Lines each person draws per picture',words:'Words in',diff:'Words',d:['Easy','Mixed','Hard'],hint:'The traçoeiro knows the category',yes:'Yes',no:'No',cats:'Categories',done:'Done',
hold:'Hold to open',holdp:'Don’t let anyone see your screen. One of you is the traçoeiro.',again1:'Hold to open again',gotit:'Got it',waitall:n=>`Waiting for ${n}`,
word:'The word is',imp:'You’re the traçoeiro. Your only clue:',impno:'You’re the traçoeiro. Act natural.',peek:'Hold to see the word',
turn:'Your turn: one line',isdraw:n=>`${n}’s turn`,line:(a,b)=>`Line ${a} of ${b}`,then:n=>`Next: ${n}`,thenme:'You’re next',thenvote:'Next: the vote',short:'Too short. Make a longer line.',
who:'Who’s the traçoeiro?',votep:'Each sheet shows one person’s lines. Tap one to accuse.',voted:n=>`You accused ${n}.`,left:n=>`Still to vote: ${n}`,closing:'Closing the vote',
caught:n=>`You caught ${n}!`,caughtp:'One last chance: guessing the word steals the round.',youcaught:'They caught you!',youguess:'What was the word? You get one guess.',guessph:'Your guess',send:'That’s it',
was:n=>`The traçoeiro was ${n}.`,wasme:'The traçoeiro was you.',esc:'They got away with it.',steal:'Caught, but guessed the word!',lost:g=>g?`Caught, and guessed “${g}”.`:'Caught, and didn’t get the word.',next:'Next round',scores:'Final scores',nextin:'Next round coming up',
voids:'The traçoeiro left. New round.',watch:'You’re in from the next round',round:(a,b)=>`Round ${a} of ${b}`,
won:'won the game.',again:'Play again',againby:n=>`${n} can start another`,save:'Save',nextd:'Next',by:n=>`Traçoeiro: ${n}`,saved:'Picture saved',pt:'pts',
how:'How to play',rules:['Everyone gets the same word, except one person: the traçoeiro, the traitor.','On your turn, add one line to the shared drawing. Show you know the word without giving it away.','At the end, talk it over and vote for who was faking. If it’s a tie, nobody is accused.','A traçoeiro who gets caught can still steal the round by guessing the word.','Right vote: +1. Caught and guessed wrong: +1 for the group. Got away: +3. Stole it: +2.'],
tvline:'Show on a TV',tvon:'TV connected',tvh:'Put the drawing on a TV too',tv1:'On the TV, or a computer plugged into it, open',tv2:'and type',tv3:'The word never shows on the TV before the round is over.',how2:'How',
tvscan:'Point your phone’s camera here to play',tvnone:'Players show up here',tvhave:'Already have a room on a phone? Type its code:',tvsound:'Click or press OK to turn on the sound',tvmute:'TV connected, but silent. Click on it once.',music:'Music on the TV',on:'On',off:'Off',sure:'Tap again to leave',votes:'The votes',talk:'Talk it over first',talkp:'Whose lines look off? Voting opens in a moment.',openv:'Open the vote',soon:'Voting opens soon',skip:n=>`Skip ${n}’s turn`,stop:'End the game',sure2:'Tap again to end it',nv:n=>n===1?'1 vote':`${n} votes`,most:n=>`${n} got the most votes.`,even:'It’s a tie! Nobody is accused.',novote:'Nobody voted.',and:'And the traçoeiro was',hv:'votes',hp:'points',tie:'It’s a tie!',nobody:'All tied.',tvstart:n=>`${n} starts it from their phone`,
tvcard:'Look at your phone',tvcardp:'One of you is the traçoeiro.',tvvote:'Talk it over, then vote on your phone.',
cn:['Blue','Red','Yellow','Pink','Green','Orange','Purple','Sky','Brown','Mint','Wine','Graphite']}
};
/* ---------- helpers ---------- */
const $=id=>document.getElementById(id);
const store=s=>({get(k){try{return s().getItem(k)}catch(e){return null}},set(k,v){try{s().setItem(k,v)}catch(e){}}});
const ls=store(()=>localStorage),ss=store(()=>sessionStorage);
const rid=n=>{const a='abcdefghjkmnpqrstuvwxyz23456789';let s='';for(let i=0;i<n;i++)s+=a[Math.random()*a.length|0];return s};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean=(s,n)=>typeof s==='string'?s.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u206f]/g,'').replace(/\s+/g,' ').trim().slice(0,n):'';
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const lev=(a,b)=>{if(Math.abs(a.length-b.length)>1)return 9;const d=[];for(let i=0;i<=a.length;i++){d[i]=[i];for(let j=1;j<=b.length;j++)d[i][j]=i?Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)):j}return d[a.length][b.length]};
const bytes=o=>new TextEncoder().encode(JSON.stringify(o)).length;
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const put=(el,h)=>{if(el._h!==h){el._h=h;el.innerHTML=h;return true}return false};       // only touch the page when something changed
const text=(el,s)=>{if(el._h!==s){el._h=s;el.textContent=s;return true}return false};
/* set a line of type as large as it fits */
function fit(el,max,min){if(!el.clientWidth)return;el.style.fontSize=max+'px';const w=el.clientWidth-parseFloat(getComputedStyle(el).paddingLeft)-parseFloat(getComputedStyle(el).paddingRight);const r=document.createRange();r.selectNodeContents(el);const n=r.getBoundingClientRect().width;if(n>w&&n)el.style.fontSize=Math.max(min||20,Math.floor(max*w/n*.985))+'px'}
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

/* ---------- colour ---------- */
const PC=[['#2545c4',1],['#cc3321',1],['#f2c230',0],['#f4a9c4',0],['#1d6b4f',1],['#f08a24',0],['#6b3fa0',1],['#8ccbec',0],['#6e4323',1],['#a5dcb8',0],['#7d1f45',1],['#3c4248',1]];
const mix=(h,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
const pc=i=>{const [c,l]=PC[(i|0)%PC.length]||PC[0];return{c,f:l?'#ffffff':'#1a1a1a',d:mix(c,l?.7:.86),e:mix(c,l?.5:.3)}};
const paintIn=i=>{const k=pc(i);return `background:${k.c};color:${k.f}`};
/* the paper everything is printed on */
const PAPER={pink:'#f29db2',yellow:'#f4cd46',teal:'#86cbb9',orange:'#f0904c'};
let paperOn='';
function dress(p){if(paperOn===p)return;paperOn=p;document.documentElement.style.setProperty('--c',PAPER[p]);$('tc').content=PAPER[p]}
const MIN=3,TURN=25000,TALK=30000,COUNT0=900,COUNT1=650;          // the votes land one by one: when the first comes, and the gap
const inkOf=i=>{const [c,l]=PC[(i|0)%PC.length]||PC[0];return l?c:mix(c,.74)};      // pale colours a little deeper, to read on white paper
let L=ls.get('rb.lang')||((navigator.language||'').toLowerCase().startsWith('pt')?'pt':'en');if(!T[L])L='en';
const tx=(k,...a)=>{const v=T[L][k];return typeof v==='function'?v(...a):v};
const me={pid:ls.get('rb.pid')||rid(10),n:clean(ls.get('rb.name')||'',12),c:(+(ls.get('rb.col2')||(Math.random()*PC.length|0))|0)%PC.length};
ls.set('rb.pid',me.pid);ls.set('rb.col2',me.c);            // keep the colour through a refresh, even a random one

const TV=!!window.RB_TV||/[?&]tv\b/.test(location.search);   // this screen is the room's TV, not a player
/* ---------- state ---------- */
let R=null,code='',unsub=[],kept=null;                              // kept: this phone's copy of the game, saved in case the page reloads
let isHost=false,hs=null,lateAt=0,goneAt=new Map();      // host-only
let st=null,lastSt=null,hostSeen=0,joinedAt=0,localEnd=0,lastRemSent=-1,lastTick=0;
let myP={},screen='home',joinMode='',tvOn=false,tvSnd=false;                    // tvSnd: the TV is making the noise, so phones stay quiet
let ink=new Map(),inkG=-1,liveInk=null,cur=null,mineK=[],missAt=0;   // the drawing: line number -> points
let seen=false,sent='',vote='',playT=0,playing=false;
let gallery=[];                                                  // [{gn,w,n,c,items:[{c,x,p}]}], x marks the faker's lines
const cv=$('cv');

/* ---------- language ---------- */
function applyLang(){
 document.documentElement.lang=L==='pt'?'pt-BR':'en';
 document.querySelectorAll('[data-t]').forEach(e=>{const v=T[L][e.dataset.t];if(typeof v==='string')e.textContent=v});
 $('name').placeholder=tx('nameph');$('guess').placeholder=tx('guessph');$('guess').setAttribute('aria-label',tx('guessph'));
 $('hlang').textContent=tx('other');$('hall').textContent=tx('all');$('hlang').lang=L==='pt'?'en':'pt-BR';
 $('code').setAttribute('aria-label',tx('entercode'));$('gm').setAttribute('aria-label',tx('menu'));cv.setAttribute('aria-label',L==='pt'?'Desenho':'Drawing');
 renderMute();renderHome();if(TV)document.title='Traçoeiro TV';render();if(screen==='join')renderJoin();
}
function setLang(l){L=l;ls.set('rb.lang',L);applyLang()}

/* ---------- toast ---------- */
let toastT=0;
function toast(m){const e=$('toast');e.textContent=m;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>e.hidden=true,2600)}

/* ---------- screens ---------- */
function show(s){
 if(screen!==s){screen=s;scrollTo(0,0)}
 for(const id of ['home','join','room','game','end','tv'])$(id).hidden=id!==s;
 document.body.dataset.s=s;
 if(s==='home')fit($('logo'),130,50);if(['home','join','room'].includes(s))dress('pink')
 if(s==='game')requestAnimationFrame(redraw);
 awake();
}
let lock=null;
async function awake(){                                  // a phone that falls asleep drops out of the room, so keep it on while playing
 const want=['room','game','tv'].includes(screen)&&document.visibilityState==='visible';
 try{if(want&&!lock&&navigator.wakeLock){lock=await navigator.wakeLock.request('screen');lock.addEventListener('release',()=>{lock=null})}else if(!want&&lock){lock.release();lock=null}}catch(e){lock=null}
}
document.addEventListener('visibilitychange',awake);

/* ---------- home ---------- */
const linkCode=()=>{const m=/^#r-([a-z]{4})$/i.exec(location.hash);return m?m[1].toUpperCase():''};
function renderHome(){
 $('inkb').lastElementChild.style.background=PC[me.c][0];
 put($('cols'),PC.map((c,i)=>`<button type="button" data-c="${i}" style="background:${c[0]}" aria-label="${esc(T[L].cn[i])}" aria-pressed="${i===me.c}"></button>`).join(''));
 const c=linkCode();$('hb2').hidden=!!c;$('joinlink').hidden=!c;if(c)$('joinlink').textContent=tx('joincode',c);
}
$('cols').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;me.c=+b.dataset.c;ls.set('rb.col2',me.c);renderHome();$('dink').close()};
$('inkb').onclick=()=>$('dink').showModal();$('inkok').onclick=()=>$('dink').close();$('dink').onclick=e=>{if(e.target===$('dink'))$('dink').close()};
$('hlang').onclick=()=>setLang(L==='pt'?'en':'pt');
$('name').value=me.n;
const nameFit=()=>{const l=[...$('name').value].length;$('name').style.fontSize=l>9?Math.max(30,Math.floor(50*9.5/l))+'px':''};$('name').addEventListener('input',nameFit);nameFit();
$('name').addEventListener('keydown',e=>{if(e.key==='Enter')$('name').blur()});
function nameOk(){const n=clean($('name').value,12);if(!n){toast(tx('needname'));$('name').focus();return false}me.n=n;ls.set('rb.name',n);return true}
function newCode(){let c='';const a='ABCDEFGHJKLMNPRSTUVWXYZ';for(let i=0;i<4;i++)c+=a[Math.random()*a.length|0];return c}
$('create').onclick=()=>{if(nameOk())enter(newCode(),'create')};
$('tojoin').onclick=()=>{if(!nameOk())return;joinMode='type';$('code').value='';show('join');renderJoin();$('code').focus()};
$('joinlink').onclick=()=>{if(nameOk())enter(linkCode(),'join')};

/* ---------- joining ---------- */
function renderJoin(){
 const s=joinMode;$('jtype').hidden=s!=='type';$('jretry').hidden=!['none','full'].includes(s);
 text($('jh'),s==='type'?tx('entercode'):s==='opening'?tx('opening'):s==='connecting'?tx('joining',code):s==='none'?tx('none',code):tx(s));
 text($('jp'),s==='type'?tx('codehelp'):s==='opening'||s==='connecting'?tx('joinwait'):tx(s+'p'));
 if(s==='type')renderCode();
}
function renderCode(){const v=[...$('code').value.toUpperCase().replace(/[^A-Z]/g,'')];put($('cslots'),'<div class="sl" style="justify-content:flex-start">'+[0,1,2,3].map(i=>`<span class="s${v[i]?' on':i===v.length?' now':''}" style="max-width:84px">${esc(v[i]||'')}</span>`).join('')+'</div>')}
$('code').addEventListener('input',()=>{const v=$('code').value.toUpperCase().replace(/[^A-Z]/g,'');if($('code').value!==v)$('code').value=v;renderCode();if(v.length===4){$('code').blur();enter(v,'join')}});
$('jback').onclick=()=>{if(joinMode==='type')show('home');else leave()};
$('jretry').onclick=()=>{if(joinMode==='none'){const c=code;leave(true).then(()=>{joinMode='type';$('code').value='';show('join');renderJoin();$('code').focus();void c})}else enter(code,'join')};

async function enter(c,mode){
 if(!window.rabiscoNet){toast(tx('nonet'));return}
 if(R)await leave(true);
 code=c;R=window.rabiscoNet.join(c.toLowerCase(),mode);
 if(mode==='create')ss.set('tr.host',c);
 try{history.replaceState(null,'','#r-'+c.toLowerCase())}catch(e){try{location.hash='r-'+c.toLowerCase()}catch(_){}}
 st=null;lastSt=null;hostSeen=0;joinedAt=Date.now();isHost=false;hs=null;goneAt=new Map();gallery=[];
 try{const k=JSON.parse(ss.get('tr.gal')||'null');if(k&&k.code===c)gallery=k.g.map(d=>({...d,items:d.items.map(([c,x,p])=>({c,x,p:dec(p)||[]}))}))}catch(e){}
 try{const k=JSON.parse(ss.get('tr.last')||'null');if(!TV&&k&&k.code===c&&Date.now()-k.at<9e5&&validSt(k.h)){lastSt=k.h;kept=k}}catch(e){}
 joinMode=mode==='join'?'connecting':'opening';if(TV)renderTV();else{show('join');renderJoin()}
 resetRound(-1);myP=TV?{tv:1,...(actx?.state==='running'?{au:1}:{})}:{pid:me.pid,n:me.n,c:me.c};
 R.presence(myP).catch(()=>{});
 unsub=[R.onPeers(onPeers),R.on('ink',onInk),R.on('want',onWant),R.onConnection(onConn),R.onStatus(onStatus),R.onMoved(()=>{isHost=false;hs=null;lastSt=null;setP({h:null})})];   // rejoining the bigger half of a split room: its game is the real one
 if(mode==='create'&&!TV)becomeHost(null,true);
}
function onStatus(s){
 if(TV){if(s==='taken')enter(newCode(),'create');else if(['none','full'].includes(s)){toast(tx(s==='none'?'none':'full',code));enter(newCode(),'create')}else renderTV();return}
 if(s==='taken'){enter(newCode(),'create');return}
 if(!st&&['none','blocked','offline','full'].includes(s)){joinMode=s;show('join');renderJoin()}
 else if(s==='in')render();
}
let connT=0;
function onConn(v){document.body.dataset.net=v?'on':'off';clearTimeout(connT);if(v){renderNet();return}connT=setTimeout(renderNet,1500)}
function renderNet(){
 const n=$('net');let m='';
 if(R&&st&&!R.connected())m=tx('reconn');
 else if(st?.hd){const p=st.pl.find(x=>x.id===st.hd);m=tx('waitfor',p?p.n:'…')}
 n.hidden=!m;if(m)text(n,m);
}
async function leave(quiet){
 clearTimeout(connT);unsub.forEach(u=>{try{u()}catch(e){}});unsub=[];
 const r=R;R=null;isHost=false;hs=null;st=null;$('net').hidden=true;
 for(const d of ['dset','dmenu'])if($(d).open)$(d).close();
 if(r){try{await r.leave()}catch(e){}}
 if(quiet)return;
 ss.set('tr.host','');ss.set('tr.last','');kept=null;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
 renderHome();show('home');
}
function shareBase(){return window.RB_BASE||location.origin+location.pathname}
function link(){return shareBase()+'#r-'+code.toLowerCase()}
$('inv').onclick=()=>{const url=link();
 if(navigator.share){navigator.share({title:'Traçoeiro',text:tx('invitemsg')+' '+code,url}).catch(()=>{});return}
 try{navigator.clipboard.writeText(url).then(()=>toast(tx('copied')),()=>toast(url))}catch(e){toast(url)}};
function setP(patch){for(const k in patch){if(patch[k]===null)delete myP[k];else myP[k]=patch[k]}if(R)R.presence(patch).catch(()=>{})}
/* ---------- host election & state sync ---------- */
function validSt(h){return h&&typeof h==='object'&&typeof h.ph==='string'&&Array.isArray(h.pl)&&Array.isArray(h.ord)&&Array.isArray(h.vt)&&typeof h.gn==='number'}
const live=h=>validSt(h)&&h.ep>=(lastSt?.ep|0);                                   // a brand-new empty room never replaces a game that's under way
function onPeers(){
 if(!R)return;
 const ps=R.peers();let best=null;
 for(const p of ps){const h=p.presence?.h;if(!live(h))continue;
  if(!best||h.ep>best.h.ep||(h.ep===best.h.ep&&p.peer<best.peer))best={peer:p.peer,h,isMe:p.isMe}}
 if(isHost&&best&&!best.isMe){isHost=false;hs=null;setP({h:null})}
 if(best){hostSeen=Date.now();if(!isHost)setSt(best.h)}
 collect();if(isHost)hostSync();render();
}
function setSt(h){
 const prev=st;
 if(prev&&prev.ph==='reveal'&&(h.gn!==prev.gn||h.ph!=='reveal'))keep(prev);
 if(prev&&h.ph==='card'&&h.rd===1&&prev.ph!=='card'){gallery=[];saveGal()}
 st=h;lastSt=h;
 if(h.gn!==inkG){resetRound(h.gn);if(kept?.h.gn===h.gn){for(const [i,p] of kept.ink){const q=dec(p);if(q?.length)ink.set(i,q)}mineK=[...ink].filter(([i])=>turnOf(i)===me.pid).map(([i,p])=>[i,enc(p)]);if(mineK.length)setP({k:[h.gn,mineK]})}kept=null}
 remember();
 if(!prev||prev.rem!==h.rem||prev.ph!==h.ph||prev.ti!==h.ti)localEnd=Date.now()+(+h.rem||0);
 if(!prev||prev.ph!==h.ph||prev.ti!==h.ti){liveInk=null;if(cur&&!myTurn())cur=null;look(false);redraw()}
 events(prev,h);
}
let remT=0;function remember(){if(!TV&&!remT)remT=setTimeout(()=>{remT=0;if(R&&st&&code)ss.set('tr.last',JSON.stringify({code,at:Date.now(),h:lastSt,ink:[...ink].map(([i,p])=>[i,enc(p)])}))},400)}
function resetRound(g){inkG=g;ink=new Map();liveInk=null;cur=null;mineK=[];missAt=0;seen=false;vote='';playing=false;cancelAnimationFrame(playT);$('guess').value='';setP({k:null,ok:null,v:null,gs:null});redraw()}
setInterval(()=>{
 if(!R)return;
 if(isHost){hostTick();return}
 const now=Date.now();
 if(!R.connected()){hostSeen=now;joinedAt=now;return}
 if(R.peers().some(p=>live(p.presence?.h)))hostSeen=now;       // a quiet host is still a host
 if(TV)return;                                                     // the TV watches, it never runs the game
 if(now-Math.max(hostSeen,joinedAt)>(lastSt?2500:1200)){
  // no host: the lowest peer label among players takes over
  const ps=R.peers().filter(p=>p.presence&&typeof p.presence.pid==='string');
  ps.sort((a,b)=>a.peer<b.peer?-1:1);
  if(!ps.length||ps[0].isMe){const had=!!lastSt;becomeHost(lastSt);if(had)toast(tx('newhost'))}
 }
},500);
function freshState(){return {v:1,ep:0,ph:'lobby',set:{r:4,l:2,w:L,d:0,h:1,c:[0,1,2,3,4,5,6]},pl:[],rd:0,gn:0,ord:[],im:'',w:-1,ti:0,sk:[],out:[],ry:[],vt:[],gs:'',res:'',rem:0,tot:0,used:[]}}
function becomeHost(prev,create){
 const ok=prev&&validSt(prev);
 hs=ok?JSON.parse(JSON.stringify(prev)):freshState();
 hs.ep=ok?(hs.ep|0)+1:create?1:0;isHost=true;lastTick=Date.now();lateAt=0;
 hostSync();publish();
}
function freeCol(want,pid){const t=new Set(hs.pl.filter(p=>p.id!==pid).map(p=>p.c));if(!t.has(want))return want;for(let i=1;i<PC.length;i++){const k=(want+i)%PC.length;if(!t.has(k))return k}return want}
const hp=id=>hs.pl.find(p=>p.id===id),turnId=()=>hs.ord[hs.ti%hs.ord.length];
function ownName(n,pid){const t=new Set(hs.pl.filter(p=>p.id!==pid).map(p=>p.n)),i0=hs.pl.findIndex(p=>p.id===pid);if(!t.has(n)||(i0>=0&&hs.pl.findIndex(p=>p.n===n)===i0))return n;for(let i=2;;i++){const k=n.slice(0,10)+' '+i;if(!t.has(k))return k}}
const inGame=()=>hs.ord.filter(id=>hp(id)?.a&&!hs.out.includes(id));          // players who still count this round
function hostSync(){
 if(!isHost||!R)return;
 const present=new Map(),now=Date.now();
 for(const p of R.peers()){const pr=p.presence;if(pr&&typeof pr.pid==='string'&&/^[a-z0-9]{4,16}$/.test(pr.pid))present.set(pr.pid,pr)}
 present.set(me.pid,myP);                                                      // count me even before my presence echoes back
 let changed=false;
 for(const [pid,pr] of present){
  let pl=hp(pid);const n=ownName(clean(pr.n,12)||'?',pid),c=Math.abs(+pr.c|0)%PC.length;
  if(!pl){if(hs.pl.length>=12)continue;hs.pl.push({id:pid,n,c:freeCol(c,pid),k:c,s:0,tp:0,a:1});changed=true}
  else{
   if(pl.k!==c){pl.k=c;const t=freeCol(c,pid);if(hs.ph==='lobby')pl.c=t;changed=true}
   if(pl.n!==n||!pl.a){pl.n=n;pl.a=1;changed=true}
   if(hs.out.includes(pid)){hs.out=hs.out.filter(x=>x!==pid);changed=true}
  }
  goneAt.delete(pid);
 }
 for(const pl of hs.pl)if(!present.has(pl.id)){if(pl.a){pl.a=0;changed=true}if(!goneAt.has(pl.id))goneAt.set(pl.id,now)}
 if(hs.ph==='lobby'){const k=hs.pl.length;hs.pl=hs.pl.filter(p=>p.a||now-(goneAt.get(p.id)||0)<12000);if(k!==hs.pl.length)changed=true}
 for(const [pid,pr] of present){
  if(!hs.ord.includes(pid))continue;
  if(hs.ph==='card'&&pr.ok===hs.gn&&!hs.ry.includes(pid)){hs.ry.push(pid);changed=true}
  if(hs.ph==='vote'&&Array.isArray(pr.v)&&pr.v[0]===hs.gn&&pr.v[1]!==pid&&hs.ord.includes(pr.v[1])){const o=hs.vt.find(v=>v[0]===pid);if(!o){hs.vt.push([pid,pr.v[1]]);changed=true}else if(o[1]!==pr.v[1]){o[1]=pr.v[1];changed=true}}
  if(hs.ph==='guess'&&pid===hs.im&&Array.isArray(pr.gs)&&pr.gs[0]===hs.gn){hs.gs=clean(pr.gs[1],40);if(hs.gs){finish(isWord(hs.gs)?'steal':'lost');changed=true}}
 }
 if(hs.ph==='draw'){const id=hs.ord[hs.ti%hs.ord.length],k=present.get(id)?.k;if(Array.isArray(k)&&k[0]===hs.gn&&Array.isArray(k[1])&&k[1].some(x=>x[0]===hs.ti)){advance();changed=true}}
 if(changed)publish();
}
function hostTick(){
 const now=Date.now(),dt=Math.min(2000,now-lastTick);lastTick=now;
 collect();hostSync();if(!isHost||['lobby','end'].includes(hs.ph))return;
 // Someone dropped out. The clock only stops when the game needs something from that person right now; after 15 seconds they're out of the round.
 const gone=hs.ord.filter(id=>!hp(id)?.a&&!hs.out.includes(id)),late=gone.find(id=>now-(goneAt.get(id)||now)>15000);
 const need=hs.ph==='card'?gone.find(id=>!hs.ry.includes(id)):hs.ph==='draw'?gone.find(id=>id===turnId()):hs.ph==='vote'?gone.find(id=>!hs.vt.some(v=>v[0]===id)):hs.ph==='guess'?gone.find(id=>id===hs.im):'';
 if(late&&['card','draw','talk','vote'].includes(hs.ph)){
  hs.out.push(late);delete hs.hd;
  if(inGame().length<MIN&&hs.ph!=='vote'){endGame();return publish()}
  if(late===hs.im&&hs.ph!=='vote'){hs.rd--;hs.vd=(hs.vd|0)+1;newRound();return publish()}
  publish();
 }else if(late&&late===hs.im&&hs.ph==='guess'){delete hs.hd;finish('lost');return publish()}      // walking out after getting caught doesn't save anybody
 if(need&&need!==late){if(hs.hd!==need){hs.hd=need;publish()}return}
 if(hs.hd){delete hs.hd;publish()}
 hs.rem=Math.max(0,hs.rem-dt);const on=inGame();
 if(hs.ph==='card'){if(hs.rem<=0||on.every(id=>hs.ry.includes(id))){setPh('draw',TURN);return publish()}}
 else if(hs.ph==='draw'){
  if(hs.rem>0)lateAt=0;else if(!lateAt)lateAt=now;                             // a line finished right at zero still counts
  if(hs.out.includes(hs.ord[hs.ti%hs.ord.length])||(lateAt&&now-lateAt>1300)){hs.sk.push(hs.ti);advance();return publish()}
 }else if(hs.ph==='talk'){if(hs.rem<=0){setPh('vote',120000);return publish()}
 }else if(hs.ph==='vote'){
  if(on.every(id=>hs.vt.some(v=>v[0]===id))&&hs.rem>3000){hs.rem=3000;hs.tot=3000;return publish()}
  if(hs.rem<=0){setPh('count',COUNT0+hs.vt.length*COUNT1+3200);return publish()}
 }else if(hs.ph==='count'){if(hs.rem<=0){countVotes();return publish()}}
 else if(hs.ph==='guess'){if(hs.rem<=0){finish('lost');return publish()}}
 else if(hs.ph==='reveal'&&hs.rem<=0){newRound();return publish()}
 if(Math.ceil(hs.rem/1000)!==lastRemSent)publish();
}
function publish(){
 if(!isHost||!R)return;
 lastRemSent=Math.ceil(hs.rem/1000);
 while(bytes({...myP,h:hs})>3900&&hs.used.length)hs.used.splice(0,5);
 const snap=JSON.parse(JSON.stringify(hs));
 setP({h:snap});setSt(snap);render();
}
function setPh(p,ms){hs.ph=p;hs.rem=hs.tot=ms;lateAt=0}
const wordOf=(h,i)=>WORDS[i]?.[h.set.w==='en'?1:0]||'';
const isWord=t=>[0,1].some(k=>{const w=norm(WORDS[hs.w]?.[k]||''),g=norm(t),g2=norm(t.trim().replace(/^(o|a|os|as|um|uma|the|an?)\s+/i,''));return w&&[g,g2].some(x=>x===w||(w.length>=5&&lev(x,w)===1))});
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function pickWord(){
 const d=hs.set.d,all=WORDS.map((w,i)=>i).filter(i=>hs.set.c.includes(WORDS[i][2])&&(d===1||WORDS[i][3]===(d===2?1:0)));
 const fresh=all.filter(i=>!hs.used.includes(i)),src=fresh.length?fresh:all;return src[Math.random()*src.length|0]??0;
}
function pickFaker(act){
 const w=act.map(id=>Math.pow(.55,hp(id).f|0)*(id===hs.li?.35:1));let x=Math.random()*w.reduce((a,b)=>a+b,0),i=0;
 while(i<act.length-1&&(x-=w[i])>0)i++;
 const p=hp(act[i]);p.f=(p.f|0)+1;hs.li=p.id;return p.id;                       // less likely again, but never impossible, so nobody can rule them out
}
function newRound(){
 const act=hs.pl.filter(p=>p.a).map(p=>p.id);
 if(act.length<MIN||hs.rd>=hs.set.r)return endGame();
 hs.rd++;hs.gn++;hs.im=pickFaker(act);hs.ord=shuffle(act);
 if(hs.ord[0]===hs.im)shuffle(hs.ord);                                         // starting blind is brutal: make it rare, but never impossible
 hs.w=pickWord();hs.used.push(hs.w);hs.ti=0;hs.sk=[];hs.out=[];hs.ry=[];hs.vt=[];hs.gs='';hs.res='';hs.pl.forEach(p=>p.tp=0);setPh('card',30000);
}
function advance(){hs.ti++;if(hs.ti>=hs.ord.length*hs.set.l)setPh('talk',TALK);else setPh('draw',TURN)}
const votesFor=(h,id)=>h.vt.filter(v=>v[1]===id).length;
function accused(h){const n={};for(const [,t] of h.vt)n[t]=(n[t]|0)+1;const top=Math.max(0,...Object.values(n)),lead=Object.keys(n).filter(k=>n[k]===top);return lead.length===1?lead[0]:''}
function countVotes(){
 if(accused(hs)===hs.im)setPh('guess',45000);else finish('esc');         // a tie lets them slip away
}
function finish(res){
 hs.res=res;const add=(id,k)=>{const p=hp(id);if(p){p.s+=k;p.tp+=k}};
 for(const [v,t] of hs.vt)if(t===hs.im)add(v,1);
 if(res==='lost')hs.ord.forEach(id=>id!==hs.im&&add(id,1));else add(hs.im,res==='esc'?3:2);
 setPh('reveal',25000);
}
function endGame(){hs.ph='end';hs.rem=0;hs.ord=[];hs.im=''}
function startGame(){hs.pl=hs.pl.filter(p=>p.a);if(hs.pl.length<MIN)return;hs.pl.forEach(p=>{p.s=0;p.tp=0;p.f=0});hs.rd=0;newRound();publish()}
$('start').onclick=()=>{if(isHost)startGame()};
function toLobby(){hs.pl=hs.pl.filter(p=>p.a);hs.pl.forEach(p=>{p.s=0;p.tp=0});hs.ph='lobby';hs.rd=0;hs.ord=[];hs.im='';delete hs.hd;publish()}
$('again').onclick=()=>{if(isHost)toLobby()};
function stopGame(){if(hs.rd<=1&&hs.ph!=='reveal')toLobby();else{delete hs.hd;endGame();publish()}}      // nothing scored yet: straight back to the room
$('nextb').onclick=()=>{if(!isHost)return;if(hs.ph==='reveal'){newRound();publish()}else if(hs.ph==='talk'){setPh('vote',120000);publish()}};

/* ---------- the drawing ---------- */
const player=id=>st?.pl.find(p=>p.id===id);
const pname=id=>player(id)?.n||'?';
const turnOf=i=>st.ord[i%st.ord.length];
const myTurn=()=>!!st&&st.ph==='draw'&&turnOf(st.ti)===me.pid&&!mineK.some(k=>k[0]===st.ti);
const b36=n=>Math.max(0,Math.min(999,n|0)).toString(36).padStart(2,'0');
const enc=p=>p.map(([x,y])=>b36(x)+b36(y)).join('');
function dec(s){if(typeof s!=='string'||s.length%4||s.length>2000)return null;const o=[];for(let i=0;i<s.length;i+=4){const x=parseInt(s.slice(i,i+2),36),y=parseInt(s.slice(i+2,i+4),36);if(!(x>=0&&x<=999&&y>=0&&y<=999))return null;o.push([x,y])}return o}
/* keep a line's shape in few points, so a whole game fits in small messages */
function slim(p){
 const cut=(a,b,e,o)=>{let m=0,k=0;const [x,y]=p[a],dx=p[b][0]-x,dy=p[b][1]-y,l=Math.hypot(dx,dy)||1;for(let i=a+1;i<b;i++){const d=dx||dy?Math.abs(dy*(p[i][0]-x)-dx*(p[i][1]-y))/l:Math.hypot(p[i][0]-x,p[i][1]-y);if(d>m){m=d;k=i}}if(m>e){cut(a,k,e,o);cut(k,b,e,o)}else o.push(p[b])};
 for(let e=1.5;;e*=1.4){const o=[p[0]];cut(0,p.length-1,e,o);if(o.length<=95)return o}
}
const len=p=>{let s=0;for(let i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return s};
function collect(){                                                             // finished lines travel in each player's presence
 if(!st||!R||!st.ord.length)return;
 for(const q of R.peers()){const k=q.presence?.k;if(!Array.isArray(k)||k[0]!==st.gn||!Array.isArray(k[1]))continue;
  for(const x of k[1])if(Array.isArray(x)&&Number.isInteger(x[0])&&x[0]>=0&&x[0]<=st.ti&&turnOf(x[0])===q.presence.pid&&!ink.has(x[0])&&!st.sk.includes(x[0])){const p=dec(x[1]);if(p?.length){ink.set(x[0],p);redraw()}}}
 const miss=[];for(let i=0;i<st.ti;i++)if(!ink.has(i)&&!st.sk.includes(i))miss.push(i);
 if(!miss.length)missAt=0;else if(!missAt)missAt=Date.now();else if(Date.now()-missAt>900){missAt=Date.now();for(const i of miss.slice(0,8))R.emit('want',{g:st.gn,i}).catch(()=>{})}
}
setInterval(collect,500);
function onWant(m){if(m.isMe||!st||(!isHost&&!validSt(R?.peers().find(p=>p.peer===m.peer)?.presence?.h)))return;const d=m.data;if(d?.g===st.gn&&ink.has(d.i))R.emit('ink',{g:st.gn,i:d.i,p:enc(ink.get(d.i)),f:1}).catch(()=>{})}
function onInk(m){
 if(m.isMe||!st)return;const d=m.data;if(!d||d.g!==st.gn||!Number.isInteger(d.i)||d.i<0)return;
 const who=R?.peers().find(p=>p.peer===m.peer)?.presence,p=dec(d.p);if(!who||!p?.length)return;
 if(d.f){if((isHost||validSt(who.h))&&d.i<st.ti&&!ink.has(d.i)){ink.set(d.i,p);redraw()}return}
 if(d.i===st.ti&&who.pid===turnOf(st.ti)){liveInk={i:d.i,p};redraw()}
}
function pt(e){const r=cv.getBoundingClientRect(),q=(v,a,s)=>Math.max(0,Math.min(999,Math.round((v-a)/s*999)));return[q(e.clientX,r.left,r.width),q(e.clientY,r.top,r.height)]}
cv.addEventListener('pointerdown',e=>{if(!myTurn()||cur)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}cur={id:e.pointerId,p:[pt(e)]};redraw()});
cv.addEventListener('pointermove',e=>{
 if(!cur||e.pointerId!==cur.id)return;e.preventDefault();
 let list=e.getCoalescedEvents?e.getCoalescedEvents():[];if(!list.length)list=[e];
 for(const ev of list){const q=pt(ev),l=cur.p[cur.p.length-1];if(Math.hypot(q[0]-l[0],q[1]-l[1])>=4)cur.p.push(q)}
 sendLive();redraw();
});
function lift(e){if(!cur||(e&&e.pointerId!==cur.id))return;const p=cur.p;cur=null;
 if(!myTurn()){redraw();return}
 if(len(p)<50){toast(tx('short'));redraw();return}
 const s=slim(p);ink.set(st.ti,s);mineK.push([st.ti,enc(s)]);setP({k:[st.gn,mineK]});sfx('pop');redraw();render();if(isHost)hostSync()}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(ev,lift);
cv.addEventListener('touchstart',e=>{if(myTurn())e.preventDefault()},{passive:false});
let liveT=0;function sendLive(){if(liveT)return;liveT=setTimeout(()=>{liveT=0;if(cur&&R&&st&&cur.p.length>1)R.emit('ink',{g:st.gn,i:st.ti,p:enc(slim(cur.p))}).catch(()=>{})},70)}

function drawLine(g,p,c,a,n,w=17){
 const N=n===undefined?p.length:Math.min(p.length,n);if(N<1)return;
 g.globalAlpha=a;g.strokeStyle=g.fillStyle=c;g.lineWidth=w;
 if(N===1){g.beginPath();g.arc(p[0][0],p[0][1],w/2,0,7);g.fill();g.globalAlpha=1;return}
 g.beginPath();g.moveTo(p[0][0],p[0][1]);
 for(let i=1;i<N-1;i++)g.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);
 g.lineTo(p[N-1][0],p[N-1][1]);g.stroke();g.globalAlpha=1;
}
function paintItems(c,items,px,o={}){                                            // o.upto: replay position, o.dim(item): how faint
 if(c.width!==px)c.width=c.height=px;const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.fillStyle='#fffaf0';g.fillRect(0,0,px,px);
 g.setTransform(px/1000,0,0,px/1000,0,0);g.lineCap=g.lineJoin='round';let left=o.upto??Infinity;
 for(const s of items){if(left<=0)break;drawLine(g,s.p,inkOf(s.c),o.dim?o.dim(s):1,left,o.w);left-=s.p.length}
}
const items=()=>[...ink.keys()].sort((a,b)=>a-b).map(i=>({c:player(turnOf(i))?.c??0,who:turnOf(i),x:turnOf(i)===st.im?1:0,p:ink.get(i)}));
const canvas=()=>TV?$('tvcv'):cv;
const pxOf=c=>Math.round((c.getBoundingClientRect().width||0)*Math.min(devicePixelRatio||1,2.5));
let rq=0;function redraw(){if(!rq)rq=requestAnimationFrame(()=>{rq=0;paint()})}
function paint(){
 if(playing)return;if(st?.ph==='vote'&&!TV){thumbs(items());return}
 const c=canvas(),px=pxOf(c);if(!px)return;
 if(!st||!st.ord.length){paintItems(c,[],px);return}
 const it=items();if(st.ph==='draw'){if(cur)it.push({c:player(me.pid)?.c??0,p:cur.p});else if(liveInk&&!ink.has(liveInk.i))it.push({c:player(turnOf(liveInk.i))?.c??0,p:liveInk.p})}
 const hot=st.ph==='reveal'&&playedG===st.gn?st.im:'';
 paintItems(c,it,px,hot?{dim:s=>s.who===hot?1:.16}:{});
}
function thumbs(it){for(const b of $('sus').querySelectorAll('[data-p]')){const c=b.querySelector('canvas'),px=pxOf(c);if(px)paintItems(c,it,px,{w:26,dim:s=>s.who===b.dataset.p?1:.1})}}
new ResizeObserver(redraw).observe($('sq'));new ResizeObserver(()=>{if(st?.ph==='vote'&&!TV){$('sus')._k='';render()}}).observe($('sus'));new ResizeObserver(redraw).observe($('tvcv').parentNode);
/* play a drawing back line by line, then leave only the faker's lines standing */
function replay(c,it,done){
 cancelAnimationFrame(playT);const px=pxOf(c)||800,total=it.reduce((a,s)=>a+s.p.length,0),dur=Math.min(7000,900+it.length*520),t0=performance.now();
 if(calm()||!total){paintItems(c,it,px,{dim:s=>s.x?1:.16});done&&done();return}
 const step=t=>{const e=t-t0,q=Math.min(1,e/dur);
  if(q<1)paintItems(c,it,px,{upto:Math.ceil(total*q)});else{const f=Math.max(0,Math.min(1,(e-dur-700)/500));paintItems(c,it,px,{dim:s=>s.x?1:1-.84*f});if(f>=1){done&&done();return}}
  playT=requestAnimationFrame(step)};playT=requestAnimationFrame(step);
}

/* ---------- the secret ---------- */
function look(on){
 const s=$('secret'),[p,b]=s.firstElementChild.children;on=on&&!!st&&['card','draw'].includes(st.ph)&&st.ord.includes(me.pid);
 if(!on){s.hidden=true;p.textContent=b.textContent='';return}
 const imp=st.im===me.pid,cat=CATS[WORDS[st.w]?.[2]],k=L==='pt'?0:1;
 p.textContent=imp?tx(st.set.h?'imp':'impno'):tx('word');b.textContent=(imp?(st.set.h?cat?.[k]:'???'):wordOf(st,st.w)).toLowerCase();
 s.hidden=false;fit(b,120,30);if(st.ph==='card'&&!seen){seen=true;render()}
}
for(const id of ['cover','peek']){const b=$(id);
 b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}look(true)});
 for(const ev of ['pointerup','pointercancel','lostpointercapture','blur'])b.addEventListener(ev,()=>look(false));
 b.addEventListener('contextmenu',e=>e.preventDefault());b.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
 b.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();look(true)}});b.addEventListener('keyup',()=>look(false))}
$('ready').onclick=()=>{if(!st)return;setP({ok:st.gn});if(isHost)hostSync();render()};
$('sus').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||!st||st.ph!=='vote')return;vote=b.dataset.p;setP({v:[st.gn,vote]});sfx('pop');if(isHost)hostSync();render();redraw()};
$('lf').onsubmit=e=>{e.preventDefault();const t=clean($('guess').value,40);if(!t||st?.ph!=='guess')return;$('guess').blur();setP({gs:[st.gn,t]});if(isHost)hostSync()};

/* ---------- render ---------- */
function hostPid(){if(isHost)return me.pid;if(!R)return'';let best=null;for(const p of R.peers()){const h=p.presence?.h;if(validSt(h)&&(!best||h.ep>best.ep||(h.ep===best.ep&&p.peer<best.peer)))best={ep:h.ep,peer:p.peer,pid:p.presence.pid}}return best?.pid||''}
const names=a=>a.slice(0,3).map(pname).join(', ')+(a.length>3?` +${a.length-3}`:'');
function render(){
 if(TV){renderTV();return}
 if(!R||!st||(!R.connected()&&screen==='join'))return;
 if(!player(me.pid)&&st.pl.length>=12){joinMode='full';if(screen!=='join')show('join');renderJoin();return}
 renderNet();tvOn=R.peers().some(p=>p.presence?.tv);tvSnd=R.peers().some(p=>p.presence?.tv&&p.presence.au);
 const t=st.ph==='lobby'?'room':st.ph==='end'?'end':'game';
 if(screen!==t){if(!$('view').hidden)closeView();show(t)}
 if(t==='room')renderRoom();else if(t==='end')renderEnd();else renderGame();
 if(st.ph!=='lobby'&&$('dset').open)$('dset').close();if(menuOn&&$('dmenu').open)renderMenu();
}
function renderRoom(){
 dress('pink');if(text($('bigcode'),code))$('qr').innerHTML=qrSvg(link());
 const ul=$('plist'),h=hostPid(),keepIds=new Set();{const n=st.pl.length;ul.style.setProperty('--pc',n>6?2:1);ul.style.setProperty('--ph',n<4?'66px':n<6?'56px':n<9?'50px':'46px');ul.style.setProperty('--ps',n<4?'42px':n<6?'36px':'27px')}
 for(const p of st.pl){
  keepIds.add(p.id);let li=ul.querySelector(`[data-id="${CSS.escape(p.id)}"]`);if(!li){li=document.createElement('li');li.dataset.id=p.id;ul.append(li)}
  li.style.cssText=paintIn(p.c);li.className=p.a?'':'off';
  put(li,`<span class="n">${esc(p.n)}</span>`+(!p.a?`<span>${esc(tx('gone'))}</span>`:p.id===me.pid?`<button type="button" id="mycol">${esc(tx('yourband'))}</button>`:p.id===h?`<span>${esc(tx('host'))}</span>`:'<span></span>'));
 }
 for(const li of [...ul.children])if(!keepIds.has(li.dataset.id))li.remove();
 text($('settxt'),tx('setline',st.set));$('setch').hidden=!isHost;$('setline').disabled=!isHost;
 text($('tvtxt'),tx(!tvOn?'tvline':tvSnd?'tvon':'tvmute'));$('tvhow').hidden=tvOn;$('tvline').classList.toggle('on',tvOn);
 const n=st.pl.filter(p=>p.a).length,b=$('start');b.disabled=!isHost||n<MIN;text(b,n<MIN?tx('need',MIN-n):!isHost?tx('hoststarts',pname(h)):tx('start',n));
 if($('dset').open)renderSet();
}
$('plist').onclick=e=>{
 if(!e.target.closest('#mycol')||!st)return;const mine=player(me.pid);let k=mine?mine.c:me.c;const taken=new Set(st.pl.filter(p=>p.id!==me.pid).map(p=>p.c));
 for(let i=1;i<=PC.length;i++){const t=(k+i)%PC.length;if(!taken.has(t)){k=t;break}}me.c=k;ls.set('rb.col2',k);renderHome();setP({c:k});if(isHost)hostSync();
};
function renderSet(){
 const s=st.set,g=(k,vals,now,lab)=>`<div><p class="lab w9">${esc(lab)}</p><div class="seg">${vals.map(([v,t])=>`<button type="button" data-s="${k}" data-v="${v}" aria-pressed="${Array.isArray(now)?now.includes(v):now===v}">${esc(t)}</button>`).join('')}</div></div>`;
 put($('dset'),`<div class="sh"><h2>${esc(tx('settings'))}</h2>`+g('r',[2,3,4,5,6,8].map(v=>[v,v]),s.r,tx('rounds'))+g('l',[1,2,3].map(v=>[v,v]),s.l,tx('laps'))+g('w',[['pt','Português'],['en','English']],s.w,tx('words'))+g('d',T[L].d.map((t,i)=>[i,t]),s.d,tx('diff'))+g('h',[[1,tx('yes')],[0,tx('no')]],s.h,tx('hint'))+g('m',[[1,tx('on')],[0,tx('off')]],s.m??1,tx('music'))+g('c',CATS.map((c,i)=>[i,L==='pt'?c[0]:c[1]]),s.c,tx('cats'))+`</div><button type="button" class="cta blk" data-x style="width:100%">${esc(tx('done'))}</button>`);
}
$('setline').onclick=()=>{if(!isHost)return;renderSet();$('dset').showModal()};
$('dset').onclick=e=>{
 if(e.target===$('dset')||e.target.closest('[data-x]')){$('dset').close();return}
 const b=e.target.closest('[data-s]');if(!b||!isHost)return;const k=b.dataset.s,v=k==='w'?b.dataset.v:+b.dataset.v;
 if(k==='c'){const c=new Set(hs.set.c);if(c.has(v)){if(c.size>1)c.delete(v)}else c.add(v);hs.set.c=[...c].sort((a,b)=>a-b)}else hs.set[k]=v;
 publish();$('dset').querySelector(`[data-s="${k}"][data-v="${b.dataset.v}"]`)?.focus({preventScroll:true});
};
let quitAsk=false,stopAsk=false,menuOn=false,skipTi=-1;
function renderMenu(){menuOn=true;const run=isHost&&!['lobby','end'].includes(hs.ph),sk=run&&hs.ph==='draw';skipTi=sk?hs.ti:-1;put($('dmenu'),`<div class="sh"><div class="menu">${sk?`<button type="button" data-m="k">${esc(tx('skip',pname(turnId())))}</button>`:''}${run?`<button type="button" data-m="e">${esc(tx(stopAsk?'sure2':'stop'))}</button>`:''}<button type="button" data-m="s"><span>${esc(tx(muted?'sndoff':'sndon'))}</span><u>${esc(tx('change'))}</u></button><button type="button" data-m="l"><span>${L==='pt'?'Português':'English'}</span><u>${esc(tx('change'))}</u></button>${isHost&&tvOn?`<button type="button" data-m="t"><span>${esc(tx('music'))}: ${esc(tx(hs.set.m===0?'off':'on').toLowerCase())}</span><u>${esc(tx('change'))}</u></button>`:''}<button type="button" data-m="q">${esc(tx(quitAsk?'sure':'leave'))}</button></div><h2>${esc(tx('how'))}</h2><ol>${T[L].rules.map(r=>`<li>${esc(r)}</li>`).join('')}</ol></div><button type="button" class="cta blk" data-m="x" style="width:100%">${esc(tx('close'))}</button>`)}
$('gm').onclick=()=>{quitAsk=stopAsk=false;renderMenu();$('dmenu').showModal()};
$('dmenu').addEventListener('close',()=>{menuOn=false});
$('dmenu').onclick=e=>{const m=e.target===$('dmenu')?'x':e.target.closest('[data-m]')?.dataset.m;if(m==='s'){setMute(!muted);renderMenu()}else if(m==='l'){setLang(L==='pt'?'en':'pt');renderMenu()}else if(m==='k'){if(isHost&&hs.ph==='draw'&&hs.ti===skipTi){hs.sk.push(hs.ti);advance();delete hs.hd;publish()}$('dmenu').close()}else if(m==='e'&&isHost){if(!stopAsk){stopAsk=true;renderMenu();return}$('dmenu').close();stopGame()}else if(m==='t'&&isHost){hs.set.m=hs.set.m===0?1:0;publish();renderMenu()}else if(m==='q'){if(!quitAsk){quitAsk=true;renderMenu();return}$('dmenu').close();leave()}else if(m==='x')$('dmenu').close()};
const nice=()=>shareBase().replace(/^https?:\/\/(www\.)?/,'').replace(/(index\.html)?$/,'');
$('tvline').onclick=()=>{if(tvOn)return;$('dmenu')._h=null;put($('dmenu'),`<div class="sh"><h2>${esc(tx('tvh'))}</h2><p class="tvs">${esc(tx('tv1'))} <b>${esc(nice())}tv</b> ${esc(tx('tv2'))} <b>${esc(code)}</b></p><p>${esc(tx('tv3'))}</p></div><button type="button" class="cta blk" data-m="x" style="width:100%">${esc(tx('done'))}</button>`);$('dmenu').showModal()};

const hush=()=>st.ph==='reveal'&&st.res==='esc'&&shownG!==st.gn;                  // they got away: nobody knows who it was until the drawing has played back
function result(){if(hush())return tx('and')+'…';return tx(st.im===me.pid&&!TV?'wasme':'was',pname(st.im))+' '+(st.res==='lost'?tx('lost',st.gs):tx(st.res||'esc'))}
function renderGame(){
 const ph=st.ph,inIt=st.ord.includes(me.pid),total=st.ord.length*st.set.l,g=$('game'),im=st.im===me.pid;
 dress({card:'yellow',draw:'teal',talk:'orange',vote:'orange',count:'orange',guess:'yellow',reveal:'pink'}[ph]||'pink');if(g.dataset.ph!==ph){g.dataset.ph=ph;requestAnimationFrame(redraw)}
 g.classList.toggle('mine',myTurn());text($('gw'),ph==='draw'?tx('line',st.ti+1,total):tx('round',st.rd,st.set.r));
 // the title changes with each part of the game
 const ttl=ph==='draw'?(turnOf(st.ti)===me.pid?tx('turn'):tx('isdraw',pname(turnOf(st.ti)))):ph==='talk'?tx('talk'):ph==='vote'?tx('who'):ph==='count'?tx('votes'):ph==='reveal'?wordOf(st,st.w):'',T1=$('ttl');
 T1.hidden=!ttl;if(ttl&&text(T1,ttl))fit(T1,ph==='reveal'?(st.pl.length>5?76:innerHeight<680?84:112):innerHeight<620?42:54,24);
 const show=(id,v)=>{$(id).hidden=!v};
 show('stage',['card','draw','talk','reveal'].includes(ph));show('sqw',ph!=='card');$('stage').classList.toggle('peg',ph==='card');show('cover',ph==='card');show('ready',ph==='card');show('ord',ph==='draw'||ph==='talk');show('sus',ph==='vote');show('tally',ph==='count');show('last',ph==='guess');const big=ph==='reveal'&&st.pl.length>5&&scoreG!==st.gn;g.classList.toggle('bigpic',big);show('rrows',ph==='reveal'&&!big);show('nextb',ph==='reveal'||ph==='talk');       // a crowd: the drawing gets the whole screen while it plays back, then the scores
 show('peek',ph==='draw'&&inIt);
 text($('peek'),tx('peek'));let note='';
 if(ph==='card'){
  const ok=st.ry.includes(me.pid)||myP.ok===st.gn,cb=$('cover'),left=st.ord.filter(id=>player(id)?.a&&!st.ry.includes(id));
  cb.disabled=!inIt;text(cb.children[0],inIt?tx(seen?'again1':'hold'):tx('watch'));note=inIt?tx('holdp'):'';
  $('ready').disabled=!seen||ok||!inIt;text($('ready'),ok||!inIt?tx('waitall',names(left)||'…'):tx('gotit'));
 }else if(ph==='draw'){
  const nx=st.ti+1<total?turnOf(st.ti+1):'';note=!inIt?tx('watch'):!nx?tx('thenvote'):nx===me.pid?tx('thenme'):tx('then',pname(nx));
  $('ord').classList.toggle('many',st.ord.length>6);put($('ord'),st.ord.map((id,i)=>`<span class="${i===st.ti%st.ord.length?'now':''}${player(id)?.a?'':' off'}" style="${paintIn(player(id)?.c)}">${esc(pname(id))}</span>`).join(''));
 }else if(ph==='talk'){
  note=tx('talkp');$('ord').classList.toggle('many',st.ord.length>6);put($('ord'),st.ord.map(id=>`<span class="${player(id)?.a?'':'off'}" style="${paintIn(player(id)?.c)}">${esc(pname(id))}</span>`).join(''));
  $('nextb').disabled=!isHost;text($('nextb'),tx(isHost?'openv':'soon'));
 }else if(ph==='vote'){
  const left=st.ord.filter(id=>player(id)?.a&&!st.out.includes(id)&&!st.vt.some(v=>v[0]===id));if(!vote){const v=st.vt.find(v=>v[0]===me.pid);if(v)vote=v[1]}
  note=!inIt?tx('watch'):!vote?tx('votep'):tx('voted',pname(vote))+' '+(left.length?tx('left',names(left)):tx('closing'));
  hang(st.ord.filter(id=>id!==me.pid),inIt);
 }else if(ph==='count'){note=tally($('tally'))||'\u00a0';
 }else if(ph==='guess'){
  if(text($('lh'),im?tx('youcaught'):tx('caught',pname(st.im)))||!$('last')._on)fit($('lh'),92,36);$('last')._on=1;text($('lp'),tx(im?'youguess':'caughtp'));$('lf').hidden=!im;$('lart').hidden=im&&innerHeight<700;
 }else if(ph==='reveal'){
  note=result();rows($('rrows'),st.pl.filter(p=>p.a||p.s||p.tp),true);
  $('nextb').disabled=!isHost;text($('nextb'),st.rd>=st.set.r?tx('scores'):isHost?tx('next'):tx('nextin'));
 }
 if(ph!=='guess')$('last')._on=0;
 $('note').hidden=!note;text($('note'),note);
 startReplay();tickTimer();
}
/* hang the suspects on strings, as big as they fit */
const HORNS='<span class="h"><svg viewBox="0 0 160 40" preserveAspectRatio="none"><path class="k" d="M34 40C10 32 4 14 14 0C22 16 38 24 58 30L56 40ZM126 40C150 32 156 14 146 0C138 16 122 24 102 30L104 40Z"/></svg></span>';
function hang(ids,can){
 const el=$('sus'),W=el.clientWidth-20,H=el.clientHeight,n=ids.length;if(!W||!H)return;
 const key=ids.map(id=>id+pname(id)).join()+W+H+can;
 if(el._k!==key){el._k=key;
  let best={z:0};for(let c=2;c<=4;c++){const rw=Math.ceil(n/c),nh=c===2?40:c===3?32:26,z=Math.floor(Math.min((W-12*(c-1))/c-10,(H-24*(rw-1)-14)/rw-nh-14));if(z>best.z)best={z,c,rw,nh}}
  const {z,c,rw,nh}=best;el.style.setProperty('--z',Math.min(z,210)+'px');el.style.setProperty('--nh',nh+'px');
  el.innerHTML=[...Array(rw)].map((_,i)=>`<div class="ln"><svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M-1 3Q50 17 101 3" vector-effect="non-scaling-stroke"/></svg>${ids.slice(i*c,i*c+c).map((id,j)=>`<button type="button" data-p="${id}" ${can?'':'disabled'} style="--r:${[-1.5,1.3,-.8,1.6][(i+j)%4]}deg">${HORNS}<canvas aria-hidden="true"></canvas><b>${esc(pname(id))}</b></button>`).join('')}</div>`).join('');redraw()}
 for(const b of el.querySelectorAll('[data-p]'))b.setAttribute('aria-pressed',vote===b.dataset.p);
}
function startReplay(){if(st.ph==='reveal'){if(playedG!==st.gn){playedG=st.gn;playing=true;setTimeout(()=>{if(st?.ph!=='reveal'){playing=false;return}replay(canvas(),items(),()=>{playing=false;shown()})},350)}}else if(playing){playing=false;cancelAnimationFrame(playT)}}
let playedG=-1,shownG=-1,scoreG=-1;
function shown(){if(shownG===st?.gn)return;shownG=st.gn;sfx(st.res==='lost'?'got':'esc');render();const g=st.gn;setTimeout(()=>{scoreG=g;if(st?.ph==='reveal')render()},3000)}
/* the votes, landing one at a time on whoever they accuse */
let landed=-1,landG=-1;
const landing=()=>Math.max(0,Math.min(st.vt.length,Math.floor((st.tot-Math.max(0,localEnd-Date.now())-COUNT0)/COUNT1)+1));
function tally(el){
 const k=landing(),all=k>=st.vt.length&&(st.tot-Math.max(0,localEnd-Date.now()))>COUNT0+st.vt.length*COUNT1,on=st.vt.slice(0,k),top=all?accused(st):'';
 const ids=st.ord.length>6?[...new Set(on.map(x=>x[1]))]:st.ord;if(TV)lay(el,ids.length);else el.style.setProperty('--n',Math.max(3,ids.length));      // a big group: only the accused, as the votes come in
 if(landG!==st.gn){landG=st.gn;landed=k}else if(k>landed){landed=k;sfx('stamp')}
 const h=ids.map(id=>{const p=player(id),v=on.filter(x=>x[1]===id);return `<li class="${all&&!v.length?'off':''}${top===id?' most':''}" style="${paintIn(p?.c)}"><span class="n">${esc(pname(id))}</span><span class="vs${v.length>8?' v9':v.length>4?' v5':''}">${v.map(x=>`<i style="${paintIn(player(x[0])?.c)}">${esc(pname(x[0]))}</i>`).join('')}</span><span class="t">${v.length||''}</span></li>`}).join('');
 if(el._h!==h){el._h=h;                                                           // keep the rows and only add what's new, so a landed vote doesn't jump again
  if(el._g!==st.gn||el.children.length>ids.length){el._g=st.gn;el.innerHTML=h}else{const d=document.createElement('ul');d.innerHTML=h;[...d.children].forEach((n,i)=>{const o=el.children[i];if(!o){el.append(n);return}o.className=n.className;o.children[1].className=n.children[1].className;o.children[2].textContent=n.children[2].textContent;for(let j=o.children[1].children.length;j<n.children[1].children.length;)o.children[1].append(n.children[1].children[j])})}}
 return !all?'':!st.vt.length?tx('novote'):top?tx('most',pname(top)):tx('even');
}
const row=(p,plus)=>`<span class="n">${esc(p.n)}</span>`+(plus?`<span class="v">${st.ord.includes(p.id)?votesFor(st,p.id):''}</span><span class="p">${!hush()&&p.tp?'+'+(p.tp|0):''}</span>`:'')+`<span class="t">${(p.s|0)-(plus&&hush()?p.tp|0:0)}</span>`;
const order=pl=>[...pl].sort((a,b)=>hush()?(b.s-b.tp)-(a.s-a.tp):b.s-a.s);
const heads=two=>`<li class="hd"><span class="n"></span><span class="v">${esc(tx('hv'))}</span><span class="t">${esc(tx('hp'))}</span></li>`.repeat(two?2:1);
function rows(el,pl,plus){
 const n0=pl.length,two=n0>5&&el.id==='rrows',n=two?Math.ceil(n0/2):n0;el.classList.toggle('two2',two);el.style.setProperty('--rc',two?2:1);el.style.setProperty('--rh',(n<=4?40:n<=7?33:26)-(innerHeight<620&&n>3?5:0)+'px');
 put(el,(plus?heads(two):'')+order(pl).map(p=>`<li style="${paintIn(p.c)}">${row(p,plus)}</li>`).join(''));
}
let lastSec=-1;
function tickTimer(){
 if(!st||!['game','tv'].includes(screen)||['lobby','end'].includes(st.ph))return;
 const left=st.hd?+st.rem||0:Math.max(0,localEnd-Date.now()),tot=st.tot||1,sec=Math.ceil(left/1000),f=Math.max(0,Math.min(1,left/tot)).toFixed(4);
 if(st.ph==='draw'&&!st.hd&&left<150&&cur)lift();                                  // time's up mid-line: it counts as it is
 if(st.ph==='guess'&&!st.hd&&left<350&&st.im===me.pid&&sent!==st.gn&&clean($('guess').value,40)){sent=st.gn;$('lf').requestSubmit()}
 if(st.ph==='vote'&&!st.hd&&sec<=5&&sec>0&&sec!==lastSec&&st.tot>5000)sfx('tick');if(st.ph==='draw'&&sec<=5&&sec>0&&sec!==lastSec&&(TV||myTurn()))sfx('tick');lastSec=sec;
 if(TV){for(const e of document.querySelectorAll('.tvsec'))text(e,['reveal','count'].includes(st.ph)?'':String(sec));return}
 text($('secs'),['reveal','count'].includes(st.ph)?'':String(sec));{const t=.1+.79*f,y=2*(3*(1-t)**2+34*t*(1-t)+3*t*t);$('secs').style.cssText=`left:${(t*100).toFixed(2)}%;top:${y.toFixed(1)}px`}$('cord').classList.toggle('low',st.ph==='draw'&&left<6000);
}
setInterval(()=>{if(R&&st?.ph==='count')render();else tickTimer()},100);

/* keep the last guess above the keyboard */
const vv=window.visualViewport;
function layout(){const s=document.documentElement.style;s.setProperty('--vh',(vv?vv.height:innerHeight)+'px');s.setProperty('--vt',(screen==='game'&&vv?vv.offsetTop:0)+'px')}
if(vv){vv.addEventListener('resize',layout);vv.addEventListener('scroll',layout)}
addEventListener('resize',()=>{layout();$('ttl')._h=$('ewho')._h=$('lh')._h=$('tvt')._h=null;if(screen==='home')fit($('logo'),130,50);render();redraw()});

/* ---------- drawings to keep ---------- */
function saveGal(){ss.set('tr.gal',JSON.stringify({code,g:gallery.map(d=>({...d,items:d.items.map(s=>[s.c,s.x,enc(s.p)])}))}))}
function keep(h){const it=items().map(({c,x,p})=>({c,x,p}));if(!it.length||gallery.some(d=>d.gn===h.gn))return;const p=h.pl.find(q=>q.id===h.im);gallery.push({gn:h.gn,w:wordOf(h,h.w),n:p?p.n:'?',c:p?p.c:0,items:it});saveGal()}
function winner(){const top=Math.max(...st.pl.map(p=>p.s)),w=st.pl.filter(p=>p.s===top);return w.length===1?[w[0].n,tx('won')]:w.length===2?[w.map(p=>p.n).join(' + '),tx('tie')]:[tx('tie'),w.length===st.pl.length?'':names(w.map(p=>p.id))]}
function renderEnd(){
 const r=[...st.pl].sort((a,b)=>b.s-a.s),win=r[0];if(!win)return;dress('yellow');
 const [nm,sub]=winner();if(text($('ewho'),nm))fit($('ewho'),120,34);text($('esub'),sub);rows($('erows'),r);
 const G=$('gal'),key=gallery.map(d=>d.gn).join()+L;
 if(G._k!==key){G._k=key;G.innerHTML=gallery.map((d,i)=>`<button type="button" data-i="${i}"><canvas aria-hidden="true"></canvas><span class="cap"><b>${esc(d.w)}</b>${esc(tx('by',d.n))}</span></button>`).join('');G.querySelectorAll('canvas').forEach((c,i)=>paintItems(c,gallery[i].items,420))}
 $('again').hidden=!isHost;$('endnote').hidden=isHost;text($('endnote'),tx('againby',pname(hostPid())));
}
$('gal').onclick=e=>{const b=e.target.closest('[data-i]');if(b){back=document.activeElement;$('view').hidden=false;document.body.style.overflow='hidden';showDrawing(+b.dataset.i);$('vback').focus({preventScroll:true})}};
let vi=0,back=null;
function closeView(){cancelAnimationFrame(playT);$('view').hidden=true;document.body.style.overflow='';back?.focus?.({preventScroll:true})}
function showDrawing(i){
 vi=(i+gallery.length)%gallery.length;const d=gallery[vi];
 text($('vword'),d.w);fit($('vword'),104,34);text($('vby'),tx('by',d.n));$('vnext').hidden=gallery.length<2;const f=document.createElement('div'),c=document.createElement('canvas');f.className='fr';f.append(c);$('vp').replaceChildren(f);replay(c,d.items);
}
$('vback').onclick=closeView;$('vnext').onclick=()=>showDrawing(vi+1);
$('view').addEventListener('keydown',e=>{if(e.key==='Escape')closeView();else if(e.key==='ArrowRight')showDrawing(vi+1);else if(e.key==='ArrowLeft')showDrawing(vi-1)});
const FONT='Londrina,"Arial Narrow",sans-serif';
function label(g,s,x,y,max,size,w){g.font=`${w||900} ${size}px ${FONT}`;const m=g.measureText(s).width;if(m>max)g.font=`${w||900} ${Math.floor(size*max/m)}px ${FONT}`;g.fillText(s,x,y)}
$('vsave').onclick=async()=>{
 const d=gallery[vi],c=document.createElement('canvas'),g=c.getContext('2d'),p=document.createElement('canvas');c.width=1080;c.height=1350;
 g.fillStyle=PAPER.pink;g.fillRect(0,0,1080,1350);g.fillStyle='#141414';g.textAlign='center';g.textBaseline='alphabetic';label(g,d.w,540,176,980,190);
 g.beginPath();[[56,232],[330,226],[700,234],[1024,227],[1018,620],[1025,1196],[690,1190],[340,1198],[55,1191],[62,700]].forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x,y));g.closePath();g.fill();
 paintItems(p,d.items,932);g.drawImage(p,74,246);g.fillStyle='#141414';g.textAlign='left';label(g,tx('by',d.n),60,1290,600,64,400);g.textAlign='right';label(g,'traçoeiro',1020,1290,330,74);
 const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob)return;const f=new File([blob],'tracoeiro-'+norm(d.w)+'.png',{type:'image/png'});
 try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e?.name==='AbortError')return}
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=f.name;document.body.append(a);a.click();a.remove();toast(tx('saved'));setTimeout(()=>URL.revokeObjectURL(url),20000);
};

/* ---------- sounds (made in the browser, no files) ---------- */
let actx=null,muted=ls.get('rb.mute')==='1';
const SPK='<path d="M3 9h5l6-5v16l-6-5H3z" fill="currentColor"/>';
function unlockAudio(){
 try{if(!actx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;actx=new AC();if(TV)tvAudio()}
  if(actx.state!=='running')actx.resume().catch(()=>{});
  const b=actx.createBuffer(1,1,22050),s=actx.createBufferSource();s.buffer=b;s.connect(actx.destination);s.start(0)}catch(e){}   // a silent blip lets iPhone Safari start audio from this tap
}
for(const ev of ['pointerdown','keydown','touchend','click'])addEventListener(ev,()=>{if(actx?.state!=='running')unlockAudio()},true);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&actx&&actx.state!=='running')actx.resume().catch(()=>{})});
function tone(f,at,dur,type,vol,to){
 const t=actx.currentTime+at,o=actx.createOscillator(),g=actx.createGain();
 o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.15,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 o.connect(g);g.connect(actx.destination);o.start(t);o.stop(t+dur+.03);
}
const SFX={
 turn:()=>{tone(392,0,.12,'square',.07);tone(523,.12,.12,'square',.07);tone(784,.24,.35,'square',.08)},
 card:()=>{tone(196,0,.3,'triangle',.16);tone(185,.28,.5,'triangle',.16)},
 vote:()=>[330,311,294,277].forEach((f,i)=>tone(f,i*.16,i===3?.6:.15,'triangle',.17)),
 got:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.08,i===3?.45:.2,'triangle',.2)),
 esc:()=>[392,370,349,330,196].forEach((f,i)=>tone(f,i*.11,i===4?.7:.12,'sawtooth',.06)),
 end:()=>[523,523,659,784,659,784].forEach((f,i)=>tone(f,i*.13,i===5?.7:.15,'triangle',.18)),
 open:()=>{tone(392,0,.12,'triangle',.14);tone(587,.13,.3,'triangle',.16)},
 stamp:()=>tone(150,0,.12,'square',.09,70),
 join:()=>tone(600,0,.12,'sine',.1,950),tick:()=>tone(1250,0,.05,'square',.04),pop:()=>tone(420,0,.09,'sine',.09,760)
};
function sfx(k){if(TV){tvPlay(k);return}if(tvSnd&&!['turn','pop'].includes(k))return;if(muted||!actx||actx.state!=='running')return;try{SFX[k]()}catch(e){}}
function events(prev,h){
 if(TV&&prev&&h.ph==='draw'&&prev.ti!==h.ti&&h.ti%h.ord.length===0)setTimeout(()=>sfx('turn'),180);
 if(!prev)return;let k='';const mine=h.ph==='draw'&&h.ord[h.ti%h.ord.length]===me.pid;
 if(h.pl.length>prev.pl.length&&h.ph==='lobby')k='join';
 if((h.vd|0)>(prev.vd|0))toast(tx('voids'));
 if(prev.ph!==h.ph||prev.gn!==h.gn)k={card:'card',talk:'vote',vote:'open',end:'end'}[h.ph]||k;
 if(mine&&!TV&&(prev.ti!==h.ti||prev.ph!==h.ph)){k='turn';buzz([60,50,60])}else if(h.ph==='draw'&&prev.ph==='draw'&&prev.ti!==h.ti&&TV)k='pop';
 if(k)sfx(k);
}
function renderMute(){const b=$('hsnd');b.innerHTML=`<svg viewBox="0 0 26 24" aria-hidden="true">${SPK}${muted?'<path d="M17 8.500l7 7M24 8.500l-7 7" stroke="currentColor" stroke-width="3"/>':'<path d="M17 8q3.500 4 0 8M20.500 4.500q6 7.500 0 15" fill="none" stroke="currentColor" stroke-width="3"/>'}</svg>`;b.setAttribute('aria-label',tx(muted?'sndoff':'sndon'))}
/* ---------- the TV's music and effects (files in som/, made by som/music.py) ---------- */
const TUNE={lobby:'sala',card:'carta',draw:'traco',talk:'voto',vote:'voto',guess:'palpite',reveal:'rufo',end:'fim'};
const HIT={join:'entrou',card:'votacao',vote:'votacao',open:'vez',turn:'vez',pop:'linha',stamp:'carimbo',tick:'tique',got:'pegou',esc:'escapou',end:'pegou'};
const buf={};let bus=null,tune=null,tuneK='';
function tvAudio(){
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}   // an iPad on silent still plays
 actx.onstatechange=()=>{setP({au:actx.state==='running'?1:null});tvMusic();renderTV()};
 bus=actx.createGain();bus.connect(actx.destination);
 (async()=>{for(const f of [...new Set(['sala',...Object.values(HIT),'carta','traco','traco2','voto','rufo','palpite','fim'])]){
  for(let i=0;i<3&&!buf[f];i++)try{const b=await (await fetch(`som/${f}.mp3?v=1`)).arrayBuffer();buf[f]=await new Promise((y,n)=>actx.decodeAudioData(b,y,n))}catch(e){await new Promise(y=>setTimeout(y,1500))}
  tvMusic()}})();
}
function tvPlay(k){const b=buf[HIT[k]];if(!b||actx?.state!=='running')return;const s=actx.createBufferSource();s.buffer=b;s.connect(bus);s.start()}
function loopOf(f,at){const s=actx.createBufferSource(),g=actx.createGain();s.buffer=buf[f];s.loop=true;s.loopStart=.25;s.loopEnd=buf[f].duration-.25;g.gain.value=0;s.connect(g);g.connect(bus);s.start(at,.25);return{s,g}}
const glide=(g,v,t)=>{const n=actx.currentTime;g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(g.gain.value,n);g.gain.linearRampToValueAtTime(v,n+t)};
/* which tune, by part of the game. While drawing, a second band joins in for the last lap */
function tvMusic(){
 if(!TV||!actx||actx.state!=='running')return;
 const ph=!st||!st.pl.some(p=>p.a)?'lobby':st.ph;let k=ph==='count'?'':TUNE[ph]||'';if(ph==='reveal'&&shownG===st.gn)k='sala';if(st?.set.m===0)k='';if(k&&!buf[k])return;
 if(k!==tuneK){tuneK=k;
  if(tune)for(const x of tune){glide(x.g,0,.5);x.s.stop(actx.currentTime+.6)}tune=null;
  if(k){const at=actx.currentTime+.05;tune=[loopOf(k,at)];if(k==='traco'&&buf.traco2)tune.push(loopOf('traco2',at));glide(tune[0].g,ph==='reveal'&&k==='sala'?.4:.8,.6)}}
 if(tune?.[1])glide(tune[1].g,ph==='draw'&&st.ti>=st.ord.length*(st.set.l-1)&&st.ti*2>=st.ord.length?.8:0,1.5);
}
function setMute(v){muted=v;ls.set('rb.mute',muted?'1':'0');renderMute();unlockAudio();if(!muted)setTimeout(()=>sfx('pop'),60)}
$('hsnd').onclick=()=>setMute(!muted);
/* ---------- the TV ---------- */
const qrSvg=u=>{const q=QRG.default(0,'M');q.addData(u);q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x} ${y}h1v1h-1z`;return `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="QR code ${code}"><path d="${d}" fill="#1a1a1a"/></svg>`};
function bootTV(){
 show('tv');addEventListener('keydown',e=>{if(e.target.id!=='tvcode'&&/^[a-z]$/i.test(e.key)&&!e.metaKey&&!e.ctrlKey&&(!st||st.ph==='lobby'))$('tvcode').focus();unlockAudio();setTimeout(renderTV,300)});
 let idle=0;const seenMouse=()=>{document.body.classList.add('mouse');clearTimeout(idle);idle=setTimeout(()=>document.body.classList.remove('mouse'),2500)};addEventListener('mousemove',seenMouse);
 addEventListener('click',e=>{if(e.target.id==='tvcode')return;if(matchMedia('(hover:hover)').matches&&!document.fullscreenElement)document.documentElement.requestFullscreen?.().catch(()=>{});setTimeout(renderTV,300)});unlockAudio();
 $('tvcode').addEventListener('input',()=>{const i=$('tvcode'),v=i.value.toUpperCase().replace(/[^A-Z]/g,'');i.value=v;if(v.length===4){i.value='';i.blur();if(v!==code)enter(v,'join')}});
 const c=linkCode(),had=ss.get('tr.tv');if(c&&c!==had)enter(c,'join');else if(had)enter(had,'back');else enter(newCode(),'create');
}
function lay(el,n,extra){const duo=n>6;el.classList.toggle('duo',duo);el.style.setProperty('--n',Math.max(1,duo?Math.ceil(n/2):n)+(extra||0))}   // more than six people: two columns
function bands(el,pl,f){lay(el,pl.length);put(el,pl.map(p=>{const [off,end]=f(p);return `<li class="${off?'off':''}" style="${paintIn(p.c)}"><span class="n">${esc(p.n)}</span>${end||''}</li>`}).join(''))}
function renderTV(){
 if(screen!=='tv')show('tv');if(!R)return;
 $('tv').style.setProperty('--px',Math.min(innerWidth/100,innerHeight/56.25)+'px');if(R.connected())ss.set('tr.tv',code);renderNet();
 document.body.classList.toggle('nosnd',!($('tvsnd').hidden=actx?.state==='running'));text($('tvsnd'),tx('tvsound'));
 const ph=st&&st.pl.some(p=>p.a)?st.ph:'lobby';for(const e of $('tv').children)if(e.dataset.l)e.hidden=e.dataset.l!==(ph==='lobby'?'lobby':'play');
 if(ph==='lobby'){
  dress('pink');text($('tvscan'),tx('tvscan'));if(text($('tvbig'),code))$('tvqr').innerHTML=qrSvg(link());text($('tvor'),tx('ortype'));text($('tvurl'),nice().replace(/\/$/,''));
  const pl=st?.pl||[],n=pl.filter(p=>p.a).length;bands($('tvpl'),pl,p=>[!p.a]);$('tvart').hidden=pl.length>2;$('tvpl').hidden=!pl.length;
  text($('tvfoot'),!pl.length?'':n<MIN?tx('need',MIN-n):tx('tvstart',pname(hostPid())));$('tvhave').hidden=pl.length>0;text($('tvhl'),tx('tvhave'));$('tvcode').setAttribute('aria-label',tx('entercode'));
  tvMusic();return;
 }
 const by=order(st.pl.filter(p=>p.a||p.s||p.tp)),inR=st.ord.map(player).filter(Boolean);let t='',s='';
 dress({card:'yellow',draw:'teal',talk:'orange',vote:'orange',count:'orange',guess:'yellow',reveal:'pink',end:'yellow'}[ph]||'pink');if(ph==='end')[t,s]=winner();
 if(ph==='card'){t=tx('tvcard');s=tx('tvcardp');bands($('tvb'),inR,p=>[!st.ry.includes(p.id)])}
 else if(ph==='draw'){t=pname(turnOf(st.ti));s=tx('line',st.ti+1,st.ord.length*st.set.l);bands($('tvb'),inR,p=>[p.id!==turnOf(st.ti)])}
 else if(ph==='talk'){t=tx('talk');s=tx('talkp');bands($('tvb'),inR,p=>[!p.a])}
 else if(ph==='vote'){t=tx('who');s=tx('tvvote');bands($('tvb'),inR,p=>[!st.vt.some(v=>v[0]===p.id)])}
 else if(ph==='count'){t=tx('votes');s=tally($('tvb'));for(const e of document.querySelectorAll('.tvsec'))text(e,'')}
 else if(ph==='guess'){t=tx('caught',pname(st.im));s=tx('caughtp');bands($('tvb'),inR,p=>{const n=st.vt.filter(v=>v[1]===p.id).length;return[!n,n?`<span class="p">${esc(tx('nv',n))}</span>`:'']})}
 else if(ph==='reveal'){t=wordOf(st,st.w);s=result();lay($('tvb'),by.length,.6);put($('tvb'),heads(by.length>6)+by.map(p=>`<li style="${paintIn(p.c)}">${row(p,true)}</li>`).join(''))}
 else bands($('tvb'),by,p=>[0,`<span class="t">${p.s|0}</span>`]);
 $('tv').classList.toggle('solo',ph==='card');if(text($('tvt'),t))fit($('tvt'),(parseFloat($('tv').style.getPropertyValue('--px'))||10)*(ph==='card'?17:12),20);text($('tvs'),s);
 if(ph==='end'){if(tvEndG!==st.gn&&gallery.length){tvEndG=st.gn;tvShow(0)}for(const e of document.querySelectorAll('.tvsec'))text(e,'')}
 else{startReplay();if(ph!=='count')tickTimer()}
 tvMusic();
}
let tvEndG=-1;
function tvShow(i){if(st?.ph!=='end'||!gallery.length)return;playing=true;replay($('tvcv'),gallery[i%gallery.length].items,()=>setTimeout(()=>{if(st?.ph==='end')tvShow(i+1);else playing=false},2500))}

/* ---------- start ---------- */
layout();applyLang();
if(TV)bootTV();else{show('home');document.fonts?.ready.then(()=>{if(screen==='home')fit($('logo'),130,50)});const c=linkCode();if(c&&me.n)enter(c,ss.get('tr.host')===c?'back':'join')}
}
