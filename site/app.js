/*
  Caderno de Línguas — as telas.

  O endereço depois do # escolhe a tela:
    #/                         painel
    #/arena                    os jogos de todos os idiomas
    #/espanhol                 a trilha de um idioma
    #/espanhol/quiz            o quiz de um idioma
    #/espanhol/roda            a Roda das Letras de um idioma
    #/espanhol/01-articulo-…   uma lição, lida direto do arquivo .md

  O progresso fica em estado.js, os quizzes em quiz.js e a Roda das Letras em roda.js.
*/
import { idiomas } from './aulas.js';
import { converter } from './markdown.js';
import { icone } from './icones.js';

// Todas as lições em uma lista só por idioma, já com o endereço de cada uma.
idiomas.forEach((idioma) => {
  idioma.grupos = idioma.grupos.map((grupo) => ({
    nome: grupo.nome,
    aulas: grupo.aulas.map(([arquivo, titulo, exemplo]) => ({
      id: idioma.id + '/' + arquivo, titulo, exemplo, grupo: grupo.nome,
    })),
  }));
  idioma.aulas = idioma.grupos.flatMap((grupo) => grupo.aulas);
});
const aulaPorId = new Map(idiomas.flatMap((idioma) => idioma.aulas.map((aula) => [aula.id, { idioma, aula }])));
const idiomaPorId = new Map(idiomas.map((idioma) => [idioma.id, idioma]));

import {
  METAS, XP, alternarLida, aoMudar, chaveDoDia, dominadas, estado, foiLida, lerQuiz, letrasDominadas, salvar, sequencia, xpDeHoje, xpTotal,
} from './estado.js';
import { encerrarQuiz, quizCompleto, quizRelampago } from './quiz.js';
import { encerrarRoda, rodaDasLetras } from './roda.js';

const $ = (id) => document.getElementById(id);
const principal = $('conteudo');

const escapar = (texto) =>
  String(texto).replace(/[&<>"]/g, (letra) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[letra]);
const plural = (n, um, varios) => n + ' ' + (n === 1 ? um : varios);

const lidasDe = (idioma) => idioma.aulas.filter((aula) => foiLida(aula.id)).length;
const porcento = (parte, todo) => Math.round((parte / todo) * 100);
const barra = (parte, todo) => '<span class="barra" aria-hidden="true"><i style="transform:scaleX(' + Math.min(1, parte / todo) + ')"></i></span>';

/** A próxima lição: a última aberta, se ficou pela metade, ou a primeira não concluída. */
function continuar(idioma) {
  const ultima = aulaPorId.get(estado.ultima);
  if (ultima && ultima.idioma === idioma && !foiLida(ultima.aula.id)) return ultima.aula;
  return idioma.aulas.find((aula) => !foiLida(aula.id)) || idioma.aulas[0];
}

// ---------- trilho da esquerda ----------

function desenharTrilho() {
  const link = (endereco, conteudo) => {
    const aqui = endereco === '#/' + (aberta || '') || (aberta || '').startsWith(endereco.slice(2) + '/');
    return '<a href="' + endereco + '"' + (aqui ? ' aria-current="page"' : '') + '>' + conteudo + '</a>';
  };
  $('navegacao').innerHTML =
    link('#/', icone('painel') + 'Painel') +
    link('#/arena', icone('arena') + 'Arena de Jogos') +
    '<p>Idiomas</p>' +
    idiomas
      .map((idioma) => link('#/' + idioma.id, '<b data-idioma="' + idioma.id + '">' + idioma.codigo + '</b>' + idioma.nome + '<small>' + porcento(lidasDe(idioma), idioma.aulas.length) + '%</small>'))
      .join('');
}

function desenharMeta() {
  const hoje = xpDeHoje();
  $('meta').innerHTML =
    '<p class="meta__titulo">Meta diária ' + icone('fogo') + '</p>' +
    '<p>' + hoje + ' / ' + estado.meta + ' XP hoje</p>' + barra(hoje, estado.meta) +
    '<label>Meta <select>' +
    METAS.map((meta) => '<option' + (meta === estado.meta ? ' selected' : '') + ' value="' + meta + '">' + meta + ' XP</option>').join('') +
    '</select></label>';
  $('meta').querySelector('select').addEventListener('change', (evento) => {
    estado.meta = Number(evento.target.value);
    salvar();
    $('meta').querySelector('select').focus();
  });
}

// ---------- painel da direita ----------

let mes = null; // primeiro dia do mês mostrado no calendário

function calendario() {
  const hoje = new Date();
  if (!mes) mes = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
  const nome = mes.toLocaleDateString('pt-BR', { month: 'long' });
  const outroAno = mes.getFullYear() !== hoje.getFullYear() ? ' ' + mes.getFullYear() : '';
  const dia = new Date(mes);
  dia.setDate(1 - ((mes.getDay() + 6) % 7)); // volta até a segunda-feira
  let semanas = '';
  do {
    semanas += '<tr>';
    for (let i = 0; i < 7; i++) {
      const chave = chaveDoDia(dia);
      const estudou = chave in estado.dias;
      const classes = [
        dia.getMonth() !== mes.getMonth() && 'fora',
        estudou && 'estudou',
        chave === chaveDoDia(hoje) && 'hoje',
      ].filter(Boolean).join(' ');
      semanas += '<td><span class="' + classes + '"' + (estudou ? ' title="' + estado.dias[chave] + ' XP"' : '') + '>' + dia.getDate() +
        (estudou ? '<span class="so-leitor">, dia de estudo</span>' : '') + '</span></td>';
      dia.setDate(dia.getDate() + 1);
    }
    semanas += '</tr>';
  } while (dia.getMonth() === mes.getMonth());
  return (
    '<section class="cartao calendario"><header><h2>' + nome[0].toUpperCase() + nome.slice(1) + outroAno + '</h2>' +
    '<button type="button" data-mes="-1" aria-label="Mês anterior">' + icone('antes') + '</button>' +
    '<button type="button" data-mes="1" aria-label="Próximo mês">' + icone('depois') + '</button></header>' +
    '<table><thead><tr>' +
    [['S', 'segunda'], ['T', 'terça'], ['Q', 'quarta'], ['Q', 'quinta'], ['S', 'sexta'], ['S', 'sábado'], ['D', 'domingo']]
      .map(([letra, inteiro]) => '<th scope="col"><abbr title="' + inteiro + '">' + letra + '</abbr></th>').join('') +
    '</tr></thead><tbody>' + semanas + '</tbody></table></section>'
  );
}

let sumario = ''; // "Nesta lição", só na tela de lição

function desenharPainel() {
  const total = xpTotal();
  const nivel = Math.floor(total / XP.porNivel) + 1;
  const dias = sequencia();
  $('painel').innerHTML =
    sumario +
    '<section class="cartao"><h2>Nível ' + nivel + '</h2><p class="suave">Faltam ' + (nivel * XP.porNivel - total) + ' XP para o nível ' + (nivel + 1) + '</p>' +
    barra(total % XP.porNivel, XP.porNivel) +
    '<dl class="numeros"><div><dt>XP total</dt><dd class="numero">' + total.toLocaleString('pt-BR') + '</dd></div>' +
    '<div><dt>Sequência</dt><dd class="numero numero--rosa">' + plural(dias, 'dia', 'dias') + '</dd></div></dl></section>' +
    calendario() +
    '<section class="cartao dominio"><h2>Perguntas dominadas</h2><ul>' +
    idiomas
      .map((idioma) => '<li data-idioma="' + idioma.id + '"><a href="#/' + idioma.id + '/quiz"><b>' + idioma.codigo + '</b><span>' + idioma.nome + '</span><small>' + dominadas(idioma) + ' de ' + idioma.quiz.total + '</small>' + barra(dominadas(idioma), idioma.quiz.total) + '</a></li>')
      .join('') +
    '</ul></section>';
}

$('painel').addEventListener('click', (evento) => {
  const botao = evento.target.closest('[data-mes]');
  if (!botao) return;
  mes = new Date(mes.getFullYear(), mes.getMonth() + Number(botao.dataset.mes), 1);
  desenharPainel();
  $('painel').querySelector('[data-mes="' + botao.dataset.mes + '"]').focus();
});

function desenharLaterais() {
  desenharTrilho();
  desenharMeta();
  desenharPainel();
}

// ---------- painel inicial ----------

const semAcento = (texto) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function ligarBusca() {
  const campo = $('busca');
  const lista = $('achados');
  campo.addEventListener('input', () => {
    const termo = semAcento(campo.value.trim());
    if (!termo) {
      lista.hidden = true;
      return;
    }
    const achados = [...aulaPorId.values()]
      .filter(({ idioma, aula }) => semAcento([aula.titulo, aula.exemplo, aula.grupo, idioma.nome].join(' ')).includes(termo))
      .slice(0, 8);
    lista.innerHTML = achados.length
      ? achados
          .map(({ idioma, aula }) => '<li data-idioma="' + idioma.id + '"><a href="#/' + aula.id + '"><b>' + idioma.codigo + '</b><span>' + escapar(aula.titulo) + '<small lang="' + idioma.lang + '">' + escapar(aula.exemplo) + '</small></span></a></li>')
          .join('')
      : '<li class="achados__nada">Nenhuma lição com esse nome.</li>';
    lista.hidden = false;
  });
  campo.closest('.busca').addEventListener('keydown', (evento) => {
    if (evento.key !== 'Escape') return;
    campo.value = '';
    lista.hidden = true;
    campo.focus();
  });
}

const cartaoDeIdioma = (idioma) => {
  const lidas = lidasDe(idioma);
  const ativo = idioma.id === estado.ativo;
  return (
    '<li class="idioma' + (ativo ? ' idioma--ativo' : '') + '" data-idioma="' + idioma.id + '">' +
    '<p class="idioma__topo"><b>' + idioma.codigo + '</b>' +
    '<button type="button" data-ativar="' + idioma.id + '" aria-pressed="' + ativo + '" aria-label="' + (ativo ? idioma.nome + ', idioma ativo' : 'Escolher ' + idioma.nome) + '">' + (ativo ? 'Ativo' : 'Escolher') + '</button></p>' +
    '<h3><a href="#/' + idioma.id + '">' + idioma.nome + '</a></h3>' +
    '<p class="suave">' + idioma.niveis + ' • ' + porcento(lidas, idioma.aulas.length) + '%</p>' + barra(lidas, idioma.aulas.length) + '</li>'
  );
};

const cartaoDeQuiz = (idioma) => {
  const feitas = dominadas(idioma);
  const { recorde } = lerQuiz(idioma);
  return (
    '<li class="jogo" data-idioma="' + idioma.id + '"><p class="jogo__arte" aria-hidden="true"><span lang="' + idioma.lang + '">' + idioma.saudacao + '</span></p>' +
    '<div class="jogo__corpo"><h3>' + idioma.quiz.nome + '</h3>' +
    '<p class="suave">' + feitas + ' de ' + idioma.quiz.total + ' perguntas dominadas' + (recorde ? ' • recorde ' + recorde + '%' : '') + '</p>' + barra(feitas, idioma.quiz.total) +
    '<a class="botao botao--vazado" href="#/' + idioma.id + '/quiz">' + (feitas ? 'Continuar o quiz' : 'Iniciar quiz') + '</a></div></li>'
  );
};

const cartaoDeRoda = (idioma) => {
  const feitas = letrasDominadas(idioma);
  return (
    '<li class="jogo jogo--roda" data-idioma="' + idioma.id + '"><p class="jogo__arte" aria-hidden="true"><span>' + idioma.codigo + '</span></p>' +
    '<div class="jogo__corpo"><h3>Roda das Letras: ' + idioma.nome.toLowerCase() + '</h3>' +
    '<p class="suave">' + feitas + ' de ' + idioma.roda.total + ' palavras dominadas</p>' + barra(feitas, idioma.roda.total) +
    '<a class="botao botao--vazado" href="#/' + idioma.id + '/roda">' + (feitas ? 'Continuar' : 'Girar a roda') + '</a></div></li>'
  );
};

function telaInicio(focarEm) {
  const ativo = idiomaPorId.get(estado.ativo);
  const proxima = continuar(ativo);
  const completo = lidasDe(ativo) === ativo.aulas.length;
  principal.innerHTML =
    '<header class="abertura"><div><h1 tabindex="-1">Olá! Bora treinar?</h1>' +
    '<p class="suave">Idioma ativo: <b data-idioma="' + ativo.id + '">' + ativo.nome + '</b></p></div>' +
    '<div class="busca" role="search">' + icone('busca') + '<input type="search" id="busca" placeholder="Buscar lição…" aria-label="Buscar lição" autocomplete="off"><ul id="achados" hidden></ul></div></header>' +
    '<section><h2>Escolha seu idioma</h2><ul class="idiomas">' + idiomas.map(cartaoDeIdioma).join('') + '</ul></section>' +
    '<section class="cartao proxima" data-idioma="' + ativo.id + '"><span class="selo">' + icone('livro') + '</span>' +
    '<div><p class="rotulo">' + (completo ? 'Trilha completa! Que tal revisar?' : 'Próxima lição • +' + XP.licao + ' XP') + '</p><h2>' + escapar(proxima.titulo) + '</h2>' +
    '<p class="suave" lang="' + ativo.lang + '">' + escapar(proxima.exemplo) + '</p></div>' +
    '<a class="botao" href="#/' + proxima.id + '">' + (lidasDe(ativo) ? 'Continuar trilha' : 'Começar trilha') + '</a></section>' +
    '<section class="cartao relampago" id="relampago" data-idioma="' + ativo.id + '"><header><span class="selo selo--rosa">' + icone('raio') + '</span>' +
    '<div><h2>Quiz Relâmpago</h2><p class="rotulo rotulo--rosa" data-info>' + ativo.nome + '</p></div></header><div data-pergunta></div></section>' +
    '<section><header class="linha"><h2>Arena de Jogos</h2><a href="#/arena">Abrir a arena</a></header><ul class="jogos">' +
    cartaoDeQuiz(ativo) + cartaoDeRoda(ativo) + cartaoDeQuiz(idiomas.find((idioma) => idioma !== ativo)) + '</ul></section>';

  ligarBusca();
  principal.querySelector('.idiomas').addEventListener('click', (evento) => {
    const botao = evento.target.closest('[data-ativar]');
    if (!botao || botao.dataset.ativar === estado.ativo) return;
    estado.ativo = botao.dataset.ativar;
    salvar();
    telaInicio(botao.dataset.ativar);
  });
  if (focarEm) principal.querySelector('[data-ativar="' + focarEm + '"]').focus({ preventScroll: true });
  quizRelampago($('relampago'), ativo, false);
}

function telaArena() {
  principal.innerHTML =
    '<header class="cabeca"><h1 tabindex="-1">Arena de Jogos</h1><p class="suave">Cada pergunta ou palavra nova que você acerta vale ' + XP.pergunta + ' XP.</p></header>' +
    '<section><header class="linha"><h2>Roda das Letras</h2><span class="suave">Uma pista para cada letra, em todos os níveis</span></header><ul class="jogos">' + idiomas.map(cartaoDeRoda).join('') + '</ul></section>' +
    '<section><header class="linha"><h2>Quizzes</h2><span class="suave">Errou? A regra aparece na hora</span></header><ul class="jogos">' + idiomas.map(cartaoDeQuiz).join('') + '</ul></section>';
}

// ---------- um idioma ----------

const cabecaDoIdioma = (idioma, aba) =>
  '<header class="cabeca"><p class="cabeca__saudacao" lang="' + idioma.lang + '">' + idioma.saudacao + '</p><h1 tabindex="-1">' + (aba === 'quiz' ? idioma.quiz.nome : aba === 'roda' ? 'Roda das Letras' : idioma.nome) + '</h1>' +
  '<p class="suave">' + (aba === 'quiz' ? idioma.quiz.total + ' perguntas sobre as lições, com a regra explicada a cada resposta.' : aba === 'roda' ? idioma.roda.total + ' palavras em ' + idioma.nome.toLowerCase() + ', com um tema para cada nível.' : idioma.resumo) + '</p></header>' +
  '<nav class="abas" aria-label="' + idioma.nome + '"><a href="#/' + idioma.id + '"' + (aba === 'trilha' ? ' aria-current="page"' : '') + '>' + icone('livro') + 'Trilha</a>' +
  '<a href="#/' + idioma.id + '/quiz"' + (aba === 'quiz' ? ' aria-current="page"' : '') + '>' + icone('arena') + 'Quiz</a>' +
  '<a href="#/' + idioma.id + '/roda"' + (aba === 'roda' ? ' aria-current="page"' : '') + '>' + icone('roda') + 'Roda</a></nav>';

function telaIdioma(idioma) {
  const lidas = lidasDe(idioma);
  const proxima = continuar(idioma);
  let numero = -1; // a página de introdução é a 0, para as outras baterem com o número do arquivo
  principal.innerHTML =
    cabecaDoIdioma(idioma, 'trilha') +
    '<section class="cartao resumo"><p><b class="numero">' + porcento(lidas, idioma.aulas.length) + '%</b> ' + lidas + ' de ' + plural(idioma.aulas.length, 'lição concluída', 'lições concluídas') + '</p>' +
    barra(lidas, idioma.aulas.length) + '<a class="botao" href="#/' + proxima.id + '">' + (lidas ? 'Continuar trilha' : 'Começar trilha') + '</a></section>' +
    idioma.grupos
      .map((grupo) => {
        const feitas = grupo.aulas.filter((aula) => foiLida(aula.id)).length;
        return (
          '<section class="grupo"><header class="linha"><h2>' + grupo.nome + '</h2><span class="suave">' + feitas + ' de ' + grupo.aulas.length + '</span></header><ol>' +
          grupo.aulas
            .map((aula) => {
              numero += 1;
              const lida = foiLida(aula.id);
              const atual = aula === proxima && !lida;
              return (
                '<li><a href="#/' + aula.id + '" class="licao' + (lida ? ' licao--lida' : atual ? ' licao--atual' : '') + '">' +
                '<span class="licao__marca">' + (lida ? icone('certo') : numero) + '</span>' +
                '<span class="licao__texto"><b>' + escapar(aula.titulo) + '</b>' + (aula.exemplo ? '<span lang="' + idioma.lang + '">' + escapar(aula.exemplo) + '</span>' : '') + '</span>' +
                (lida ? '<span class="so-leitor">Concluída</span>' : atual ? '<span class="licao__aviso">Próxima</span>' : '') + '</a></li>'
              );
            })
            .join('') +
          '</ol></section>'
        );
      })
      .join('');
}

function telaQuiz(idioma) {
  principal.innerHTML = cabecaDoIdioma(idioma, 'quiz') + '<section class="cartao rodada"></section>';
  quizCompleto(principal.querySelector('.rodada'), idioma);
}

function telaRoda(idioma) {
  principal.innerHTML = cabecaDoIdioma(idioma, 'roda') + '<section class="cartao rodada"></section>';
  rodaDasLetras(principal.querySelector('.rodada'), idioma);
}

// ---------- uma lição ----------

/** Os links entre arquivos .md viram endereços do caderno. */
function resolverLinks(texto, id) {
  const base = 'https://caderno/' + id + '.md';
  const links = {};
  for (const [, destino] of texto.matchAll(/\]\(([^)\s]+\.md)(?:#[^)\s]*)?\)/g)) {
    const alvo = decodeURIComponent(new URL(destino, base).pathname).slice(1).replace(/\.md$/, '');
    if (aulaPorId.has(alvo)) links[destino] = '#/' + alvo;
  }
  return links;
}

const ESCRITA = /[\u1100-\u11ff\u3000-\u318f\u3400-\u9fff\uac00-\ud7a3\uff00-\uffef]+/g;
const FURIGANA = /([\u3400-\u9fff々]+)（([\u3040-\u30ff]+)）/g;

/**
 * Marca o que está em japonês ou coreano com o idioma certo (as fontes e o
 * leitor de tela dependem disso) e põe a leitura em cima do kanji: 食（た）べる.
 */
function marcarEscrita(raiz, lang) {
  const nos = [];
  const passeio = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  while (passeio.nextNode()) nos.push(passeio.currentNode);
  for (const no of nos) {
    const texto = no.data;
    if (texto.search(ESCRITA) < 0) continue;
    const molde = document.createElement('template');
    molde.innerHTML = escapar(texto).replace(ESCRITA, (trecho) =>
      '<span lang="' + lang + '">' + (lang === 'ja' ? trecho.replace(FURIGANA, '<ruby>$1<rp>（</rp><rt>$2</rt><rp>）</rp></ruby>') : trecho) + '</span>');
    no.replaceWith(molde.content);
  }
}

let pedido = 0;

async function telaAula({ idioma, aula }) {
  const vez = ++pedido;
  let texto;
  try {
    const resposta = await fetch(aula.id + '.md');
    if (!resposta.ok) throw new Error(resposta.status);
    texto = await resposta.text();
  } catch {
    if (vez !== pedido) return;
    principal.innerHTML =
      '<h1 tabindex="-1">Não foi possível abrir a lição</h1><p>Confira a conexão e recarregue a página. ' +
      'Se você abriu o arquivo direto da pasta, o caderno precisa de um servidor: veja o README.</p>' +
      '<p><a href="#/' + idioma.id + '">Voltar para ' + idioma.nome + '</a></p>';
    return;
  }
  if (vez !== pedido) return; // outra lição foi aberta enquanto esta carregava

  const { html, indice } = converter(texto, { links: resolverLinks(texto, aula.id) });
  const posicao = idioma.aulas.indexOf(aula);
  const anterior = idioma.aulas[posicao - 1];
  const proxima = idioma.aulas[posicao + 1];
  const secoes = indice.filter((item) => item.nivel === 2);
  const itens = secoes.map((item) => '<li><a href="#/' + aula.id + '?s=' + item.apelido + '">' + escapar(item.texto) + '</a></li>').join('');

  principal.innerHTML =
    '<nav class="caminho" aria-label="Você está em"><a href="#/' + idioma.id + '">' + idioma.nome + '</a> <span aria-hidden="true">/</span> ' + aula.grupo + '</nav>' +
    (secoes.length > 1 ? '<details class="sumario"><summary>Nesta lição</summary><ul>' + itens + '</ul></details>' : '') +
    '<article class="texto">' + html + '</article>' +
    '<div class="marcar cartao"><p></p><button type="button" class="botao" id="marcar"></button></div>' +
    '<nav class="vizinhas" aria-label="Outras lições">' +
    (anterior ? '<a href="#/' + anterior.id + '"><small>Anterior</small>' + escapar(anterior.titulo) + '</a>' : '<span></span>') +
    (proxima ? '<a href="#/' + proxima.id + '"><small>Próxima</small>' + escapar(proxima.titulo) + '</a>' : '<a href="#/' + idioma.id + '/quiz"><small>Agora</small>Fazer o quiz</a>') +
    '</nav>';

  // "Artigos — a, an, the": o que vem depois do travessão é exemplo, não título.
  const titulo = principal.querySelector('.texto h1');
  if (titulo) {
    titulo.tabIndex = -1;
    const [nome, ...resto] = titulo.innerHTML.split(' — ');
    if (resto.length) titulo.innerHTML = nome + '<span class="texto__exemplo">' + resto.join(' — ') + '</span>';
  }
  if (idioma.lang === 'ja' || idioma.lang === 'ko') marcarEscrita(principal.querySelector('.texto'), idioma.lang);

  if (secoes.length > 1) sumario = '<nav class="cartao nesta" aria-label="Nesta lição"><h2>Nesta lição</h2><ul>' + itens + '</ul></nav>';

  const botao = $('marcar');
  const pintar = () => {
    const lida = foiLida(aula.id);
    botao.previousSibling.innerHTML = lida ? '<b>Lição concluída.</b> Dá para desmarcar se quiser refazer.' : 'Terminou a leitura e os exercícios?';
    botao.textContent = lida ? 'Desmarcar' : 'Concluir lição • +' + XP.licao + ' XP';
    botao.classList.toggle('botao--vazado', lida);
  };
  botao.addEventListener('click', () => {
    alternarLida(aula.id);
    pintar();
  });
  pintar();

  estado.ultima = aula.id;
  estado.ativo = idioma.id;
  salvar();
}

// ---------- menu no celular ----------

const estreita = matchMedia('(max-width: 60rem)');

function menu(abrir) {
  document.body.classList.toggle('menu-aberto', abrir);
  $('veu').hidden = !abrir;
  $('trilho').inert = estreita.matches && !abrir;
  $('abrir-menu').setAttribute('aria-expanded', abrir);
  $('abrir-menu').setAttribute('aria-label', abrir ? 'Fechar o menu' : 'Abrir o menu');
  $('abrir-menu').innerHTML = icone(abrir ? 'fechar' : 'menu');
}
$('abrir-menu').addEventListener('click', () => menu(!document.body.classList.contains('menu-aberto')));
$('veu').addEventListener('click', () => menu(false));
$('trilho').addEventListener('click', (evento) => { if (evento.target.closest('a')) menu(false); });
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && document.body.classList.contains('menu-aberto')) {
    menu(false);
    $('abrir-menu').focus();
  }
});
estreita.addEventListener('change', () => menu(false));

// ---------- navegação ----------

let aberta = null;

async function abrir() {
  // O link "Pular para o conteúdo" usa um # comum, que não é endereço de tela.
  if (location.hash && !location.hash.startsWith('#/')) return;

  const [caminho, busca] = decodeURIComponent(location.hash.slice(2)).split('?');
  const secao = new URLSearchParams(busca).get('s');
  const achada = aulaPorId.get(caminho);
  const doIdioma = idiomaPorId.get(caminho.replace(/\/(quiz|roda)$/, ''));
  const idioma = achada ? achada.idioma : doIdioma;

  if (caminho !== aberta || !secao) {
    const primeira = aberta === null;
    aberta = caminho;
    pedido += 1;
    sumario = '';
    encerrarQuiz();
    encerrarRoda();
    if (document.body.classList.contains('menu-aberto')) menu(false);
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    document.body.dataset.idioma = idioma ? idioma.id : '';
    const nome = achada ? achada.aula.titulo : caminho === 'arena' ? 'Arena de Jogos' : idioma && caminho.endsWith('/quiz') ? 'Quiz' : idioma && caminho.endsWith('/roda') ? 'Roda das Letras' : '';
    document.title = [nome, idioma && idioma.nome, 'Caderno de Línguas'].filter(Boolean).join(' · ');

    if (achada) await telaAula(achada);
    else if (idioma && caminho.endsWith('/quiz')) telaQuiz(idioma);
    else if (idioma && caminho.endsWith('/roda')) telaRoda(idioma);
    else if (idioma) telaIdioma(idioma);
    else if (caminho === 'arena') telaArena();
    else telaInicio();
    if (aberta !== caminho) return;
    desenharLaterais();

    if (!secao) {
      window.scrollTo(0, 0);
      // Leva o leitor de tela para o título novo; na primeira carga não rouba o foco.
      if (!primeira) principal.querySelector('h1')?.focus({ preventScroll: true });
    }
  }
  if (secao) document.getElementById(secao)?.scrollIntoView();
}

$('pular').addEventListener('click', (evento) => {
  evento.preventDefault();
  principal.focus();
});
aoMudar(desenharLaterais);
menu(false);
window.addEventListener('hashchange', abrir);
abrir();
