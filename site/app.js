/*
  Caderno de Línguas — as telas.

  Três telas, escolhidas pelo endereço depois do #:
    #/                         os dois idiomas
    #/espanhol                 as aulas de um idioma
    #/espanhol/01-articulo-…   uma aula, lida direto do arquivo .md

  O progresso fica no localStorage, na chave 'caderno-linguas:v1':
    { lidas: { 'espanhol/01-…': true }, ultima: 'espanhol/01-…' }
*/
import { idiomas } from './aulas.js';
import { converter } from './markdown.js';

const CHAVE = 'caderno-linguas:v1';
const principal = document.getElementById('conteudo');

const escapar = (texto) =>
  String(texto).replace(/[&<>"]/g, (letra) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[letra]);

// Todas as aulas em uma lista só por idioma, já com o endereço de cada uma.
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

// ---------- progresso ----------

function ler(chave) {
  try {
    return JSON.parse(localStorage.getItem(chave)) || {};
  } catch {
    return {};
  }
}

const estado = { lidas: {}, ultima: null, ...ler(CHAVE) };

function salvar() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(estado));
  } catch {
    /* navegação privada: o caderno funciona, só não lembra */
  }
}

const lidasDe = (idioma) => idioma.aulas.filter((aula) => estado.lidas[aula.id]).length;

/** A próxima aula de um idioma: a última aberta, se ficou pela metade, ou a primeira não lida. */
function continuar(idioma) {
  const ultima = aulaPorId.get(estado.ultima);
  if (ultima && ultima.idioma === idioma && !estado.lidas[ultima.aula.id]) return ultima.aula;
  return idioma.aulas.find((aula) => !estado.lidas[aula.id]) || idioma.aulas[0];
}

function acertosDoQuiz(idioma) {
  const resolvidos = ler(idioma.quiz.chave).resolvidos;
  return resolvidos ? Object.keys(resolvidos).length : 0;
}

// ---------- telas ----------

function telaInicio() {
  principal.innerHTML =
    '<div class="abertura"><h1 tabindex="-1">Caderno de Línguas</h1>' +
    '<p>Os meus resumos de espanhol e inglês, com dicas para quem fala português, exercícios com gabarito e quiz.</p></div>' +
    '<div class="capas">' +
    idiomas
      .map((idioma) => {
        const lidas = lidasDe(idioma);
        const proxima = continuar(idioma);
        return (
          '<section class="capa" data-idioma="' + idioma.id + '" aria-labelledby="capa-' + idioma.id + '">' +
          '<p class="capa__saudacao" lang="' + idioma.lang + '">' + idioma.saudacao + '</p>' +
          '<h2 id="capa-' + idioma.id + '">' + idioma.nome + '</h2>' +
          '<p>' + idioma.resumo + '</p>' +
          '<p class="capa__placar">' + lidas + ' de ' + idioma.aulas.length + ' aulas lidas<br>' +
          acertosDoQuiz(idioma) + ' de ' + idioma.quiz.total + ' perguntas do quiz dominadas</p>' +
          '<p class="capa__acoes">' +
          '<a class="botao" href="#/' + proxima.id + '">' + (lidas ? 'Continuar: ' : 'Começar: ') + escapar(proxima.titulo) + '</a>' +
          '<a class="capa__link" href="#/' + idioma.id + '">Ver as aulas</a>' +
          '<a class="capa__link" href="' + idioma.quiz.endereco + '">Fazer o quiz</a></p></section>'
        );
      })
      .join('') +
    '</div>';
}

function telaIdioma(idioma) {
  const lidas = lidasDe(idioma);
  principal.innerHTML =
    '<div class="pagina"><header class="cabeca"><h1 tabindex="-1">' + idioma.nome + '</h1><p>' + idioma.resumo + '</p>' +
    '<label class="progresso">' + lidas + ' de ' + idioma.aulas.length + ' aulas lidas' +
    '<progress max="' + idioma.aulas.length + '" value="' + lidas + '"></progress></label></header>' +
    '<div class="grupos">' +
    idioma.grupos
      .map(
        (grupo) =>
          '<section class="grupo"><h2>' + grupo.nome + '</h2><ul>' +
          grupo.aulas
            .map(
              (aula) =>
                '<li><a href="#/' + aula.id + '"' + (estado.lidas[aula.id] ? ' class="lida"' : '') + '>' +
                '<span class="aula__titulo">' + escapar(aula.titulo) + '</span>' +
                (aula.exemplo ? '<span class="aula__exemplo" lang="' + idioma.lang + '">' + escapar(aula.exemplo) + '</span>' : '') +
                (estado.lidas[aula.id] ? '<span class="aula__estado">Lida</span>' : '') +
                '</a></li>',
            )
            .join('') +
          '</ul></section>',
      )
      .join('') +
    '</div><aside class="convite"><div><h2>' + idioma.quiz.nome + '</h2><p>' + idioma.quiz.total +
    ' perguntas sobre estas aulas, com a explicação da regra a cada resposta.</p></div>' +
    '<a class="botao" href="' + idioma.quiz.endereco + '">Fazer o quiz</a></aside></div>';
}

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
      '<div class="pagina"><h1 tabindex="-1">Não foi possível abrir a aula</h1><p>Confira a conexão e recarregue a página. ' +
      'Se você abriu o arquivo direto da pasta, o caderno precisa de um servidor: veja o README.</p>' +
      '<p><a href="#/' + idioma.id + '">Voltar para ' + idioma.nome + '</a></p></div>';
    return;
  }
  if (vez !== pedido) return; // outra aula foi aberta enquanto esta carregava

  const { html, indice } = converter(texto, { links: resolverLinks(texto, aula.id) });
  const posicao = idioma.aulas.indexOf(aula);
  const anterior = idioma.aulas[posicao - 1];
  const proxima = idioma.aulas[posicao + 1];
  const secoes = indice.filter((item) => item.nivel === 2);

  principal.innerHTML =
    '<div class="pagina aula"><nav class="caminho" aria-label="Você está em"><a href="#/' + idioma.id + '">' + idioma.nome +
    '</a> <span aria-hidden="true">/</span> ' + aula.grupo + '</nav>' +
    (secoes.length > 1
      ? '<details class="sumario"><summary>Nesta aula</summary><ul>' +
        secoes.map((item) => '<li><a href="#/' + aula.id + '?s=' + item.apelido + '">' + escapar(item.texto) + '</a></li>').join('') +
        '</ul></details>'
      : '') +
    '<article class="texto">' + html + '</article>' +
    '<div class="marcar"><button type="button" class="botao" id="marcar"></button></div>' +
    '<nav class="vizinhas" aria-label="Outras aulas">' +
    (anterior ? '<a href="#/' + anterior.id + '"><small>Anterior</small>' + escapar(anterior.titulo) + '</a>' : '<span></span>') +
    (proxima ? '<a href="#/' + proxima.id + '"><small>Próxima</small>' + escapar(proxima.titulo) + '</a>' : '') +
    '</nav></div>';

  // "Artigos — a, an, the": o que vem depois do travessão é exemplo, não título.
  const titulo = principal.querySelector('.texto h1');
  if (titulo) {
    titulo.tabIndex = -1;
    const [nome, ...resto] = titulo.innerHTML.split(' — ');
    if (resto.length) titulo.innerHTML = nome + '<span class="texto__exemplo">' + resto.join(' — ') + '</span>';
  }

  const botao = document.getElementById('marcar');
  const pintar = () => {
    const lida = Boolean(estado.lidas[aula.id]);
    botao.textContent = lida ? 'Aula lida (desmarcar)' : 'Marcar como lida';
    botao.classList.toggle('botao--feito', lida);
  };
  botao.addEventListener('click', () => {
    if (estado.lidas[aula.id]) delete estado.lidas[aula.id];
    else estado.lidas[aula.id] = true;
    salvar();
    pintar();
  });
  pintar();

  estado.ultima = aula.id;
  salvar();
}

// ---------- navegação ----------

let aberta = null;

async function abrir() {
  // O link "Pular para o conteúdo" usa um # comum, que não é endereço de tela.
  if (location.hash && !location.hash.startsWith('#/')) return;

  const [caminho, busca] = decodeURIComponent(location.hash.slice(2)).split('?');
  const secao = new URLSearchParams(busca).get('s');
  const achada = aulaPorId.get(caminho);
  const idioma = achada ? achada.idioma : idiomas.find((item) => item.id === caminho);

  if (caminho !== aberta || !secao) {
    const primeira = aberta === null;
    aberta = caminho;
    document.body.dataset.idioma = idioma ? idioma.id : '';
    document.title = (achada ? achada.aula.titulo + ' · ' : '') + (idioma ? idioma.nome + ' · ' : '') + 'Caderno de Línguas';
    document.querySelectorAll('[data-aba]').forEach((aba) => {
      if (idioma && aba.dataset.aba === idioma.id) aba.setAttribute('aria-current', 'true');
      else aba.removeAttribute('aria-current');
    });

    pedido += 1;
    if (achada) await telaAula(achada);
    else if (idioma) telaIdioma(idioma);
    else telaInicio();
    if (aberta !== caminho) return;

    if (!secao) {
      window.scrollTo(0, 0);
      // Leva o leitor de tela para o título novo; na primeira carga não rouba o foco.
      if (!primeira) principal.querySelector('h1')?.focus({ preventScroll: true });
    }
  }
  if (secao) document.getElementById(secao)?.scrollIntoView();
}

document.getElementById('pular').addEventListener('click', (evento) => {
  evento.preventDefault();
  principal.focus();
});
window.addEventListener('hashchange', abrir);
abrir();
