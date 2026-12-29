/*
  Os quizzes: o Quiz Relâmpago do painel e o quiz completo de cada idioma.
  Os dois usam o mesmo cartão de pergunta (montarPergunta).
*/
import { icone } from './icones.js';
import { XP, estado, gravarQuiz, lerQuiz, registrarResposta } from './estado.js';

// O que muda de um idioma para outro.
export const FALAS = {
  espanhol: { comecar: '¡Vamos!', proxima: 'Siguiente', deNovo: 'Jugar otra vez', quase: 'Casi…', elogios: ['¡Muy bien!', '¡Correcto!', '¡Genial!', '¡Perfecto!', '¡Eso es!'] },
  ingles: { comecar: "Let's go!", proxima: 'Next', deNovo: 'Play again', quase: 'Almost…', elogios: ['Well done!', 'Correct!', 'Nice!', 'Perfect!', 'Spot on!'] },
  italiano: { comecar: 'Andiamo!', proxima: 'Avanti', deNovo: 'Ancora una volta', quase: 'Quasi…', elogios: ['Benissimo!', 'Esatto!', 'Ottimo!', 'Perfetto!', 'Proprio così!'] },
  coreano: { comecar: '화이팅!', proxima: '다음', deNovo: '한 번 더', quase: '아쉬워요…', elogios: ['잘했어요!', '맞아요!', '대박!', '완벽해요!', '정답!'] },
  japones: { comecar: '頑張ろう!', proxima: '次へ', deNovo: 'もう一回', quase: '惜しい…', elogios: ['よくできました!', '正解!', 'すごい!', '完璧!', 'その通り!'] },
};

const bancos = new Map();
/** Carrega as perguntas de um idioma, uma vez só. */
function carregarBanco(idioma) {
  if (!bancos.has(idioma.id)) {
    const pedido = import('../quiz/' + idioma.id + '/perguntas.js');
    pedido.catch(() => bancos.delete(idioma.id));
    bancos.set(idioma.id, pedido);
  }
  return bancos.get(idioma.id);
}

export function embaralhar(lista) {
  const copia = lista.slice();
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

/** Sorteia perguntas; as que ainda não foram dominadas vêm primeiro. */
function sortear(perguntas, resolvidos, quantas) {
  const novas = embaralhar(perguntas.filter((p) => !resolvidos.includes(p.id)));
  const vistas = embaralhar(perguntas.filter((p) => resolvidos.includes(p.id)));
  const fila = novas.concat(vistas);
  return embaralhar(quantas ? fila.slice(0, quantas) : fila);
}

// ---------- ouvir a frase ----------

export function vozDe(lang) {
  if (!('speechSynthesis' in window)) return null;
  return speechSynthesis.getVoices().find((voz) => voz.lang.toLowerCase().startsWith(lang)) || null;
}
// Alguns navegadores só devolvem as vozes na segunda vez que são pedidas.
vozDe('en');

export function falar(texto, lang) {
  const voz = vozDe(lang);
  if (!voz) return;
  const fala = new SpeechSynthesisUtterance(texto);
  fala.voice = voz;
  fala.lang = voz.lang;
  fala.rate = 0.9;
  speechSynthesis.cancel();
  speechSynthesis.speak(fala);
}

/** O que vai em cada lacuna: a resposta "on / at" preenche duas. */
function preenchimento(pergunta) {
  const lacunas = pergunta.frase.split('___').length - 1;
  const partes = pergunta.opcoes[0].split(' / ');
  return partes.length === lacunas ? partes : Array(lacunas).fill(pergunta.opcoes[0]);
}

/** A frase completa, sem as dicas em português que ficam entre parênteses. */
function fraseCompleta(pergunta) {
  const partes = preenchimento(pergunta);
  return pergunta.frase.replace(/___/g, () => partes.shift()).replace(/\([^)]*\)/g, '').trim();
}

// ---------- cartão de pergunta ----------

/**
 * Desenha uma pergunta dentro de `caixa`. `aoResponder(acertou, escolhida)`
 * roda uma vez; `aoAvancar` roda no botão de seguir.
 */
function montarPergunta(caixa, { idioma, temas, pergunta, seguir, focar, aoResponder, aoAvancar }) {
  const falas = FALAS[idioma.id];
  const opcoes = embaralhar(pergunta.opcoes.map((texto, i) => ({ texto, certa: i === 0 })));
  caixa.innerHTML =
    '<div class="enunciado"><p class="enunciado__tema"></p><h3 class="frase" lang="' + idioma.lang + '"></h3></div>' +
    '<div class="opcoes" lang="' + idioma.lang + '"></div>' +
    '<div class="retorno" aria-live="polite"><p class="retorno__espera">Escolha uma resposta para ganhar XP.</p></div>' +
    '<div class="jogada"><button type="button" class="botao botao--vazado" data-ouvir hidden>' + icone('som') + 'Ouvir</button>' +
    '<button type="button" class="botao" data-seguir disabled></button></div>';
  caixa.querySelector('.enunciado__tema').textContent = temas[pergunta.tema].nome;

  // A lacuna "___" vira um traço destacado; o resto entra como texto.
  const frase = caixa.querySelector('.frase');
  pergunta.frase.split('___').forEach((pedaco, i) => {
    if (i > 0) {
      const lacuna = document.createElement('span');
      lacuna.className = 'lacuna';
      lacuna.innerHTML = '<span class="so-leitor">lacuna</span>';
      frase.appendChild(lacuna);
    }
    frase.appendChild(document.createTextNode(pedaco));
  });

  const lista = caixa.querySelector('.opcoes');
  const botaoSeguir = caixa.querySelector('[data-seguir]');
  botaoSeguir.textContent = seguir || falas.proxima;
  if (!seguir) botaoSeguir.lang = idioma.lang;
  let respondida = false;

  function responder(escolha) {
    if (respondida) return;
    respondida = true;
    const acertou = opcoes[escolha].certa;
    lista.querySelectorAll('.opcao').forEach((botao, i) => {
      botao.disabled = true;
      if (opcoes[i].certa) {
        botao.classList.add('opcao--certa');
        botao.insertAdjacentHTML('beforeend', icone('certo'));
      } else if (i === escolha) {
        botao.classList.add('opcao--errada');
        botao.insertAdjacentHTML('beforeend', icone('fechar'));
      } else botao.classList.add('opcao--apagada');
    });
    const partes = preenchimento(pergunta);
    frase.querySelectorAll('.lacuna').forEach((lacuna, i) => { lacuna.textContent = partes[i]; });

    const xp = registrarResposta(idioma, pergunta, acertou);
    const retorno = caixa.querySelector('.retorno');
    retorno.classList.add(acertou ? 'retorno--certo' : 'retorno--errado');
    retorno.innerHTML = '<p class="retorno__titulo"><strong lang="' + idioma.lang + '"></strong> <span></span></p><p></p>';
    retorno.querySelector('strong').textContent = acertou ? falas.elogios[Math.floor(Math.random() * falas.elogios.length)] : falas.quase;
    retorno.querySelector('span').textContent = acertou ? '+' + xp + ' XP' : 'A resposta é «' + pergunta.opcoes[0] + '».';
    retorno.lastChild.textContent = pergunta.explica;

    if (pergunta.frase.includes('___') && vozDe(idioma.lang)) {
      const ouvir = caixa.querySelector('[data-ouvir]');
      ouvir.hidden = false;
      ouvir.addEventListener('click', () => falar(fraseCompleta(pergunta), idioma.lang));
    }
    botaoSeguir.disabled = false;
    botaoSeguir.focus({ preventScroll: true });
    aoResponder(acertou, opcoes[escolha].texto);
  }

  opcoes.forEach((opcao, i) => {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'opcao';
    botao.innerHTML = '<span class="opcao__tecla" aria-hidden="true">' + (i + 1) + '</span><span class="opcao__texto"></span>';
    botao.lastChild.textContent = opcao.texto;
    botao.addEventListener('click', () => responder(i));
    lista.appendChild(botao);
  });
  botaoSeguir.addEventListener('click', aoAvancar);
  if (focar) lista.querySelector('button').focus({ preventScroll: true });

  return { responder, respondida: () => respondida };
}

const falhou = (caixa) => {
  caixa.innerHTML = '<p>Não foi possível carregar as perguntas. Confira a conexão e recarregue a página.</p>';
};

// ---------- Quiz Relâmpago (painel) ----------

const RAPIDAS = 3;

export async function quizRelampago(cartao, idioma, focar) {
  const caixa = cartao.querySelector('[data-pergunta]');
  const info = cartao.querySelector('[data-info]');
  let banco;
  try {
    banco = await carregarBanco(idioma);
  } catch {
    return falhou(caixa);
  }
  if (!cartao.isConnected || estado.ativo !== idioma.id) return; // a tela mudou enquanto carregava

  const perguntas = sortear(banco.PERGUNTAS, lerQuiz(idioma).resolvidos, RAPIDAS);
  let atual = 0;
  let acertos = 0;

  function desenhar(comFoco) {
    info.textContent = idioma.nome + ' • Pergunta ' + (atual + 1) + ' de ' + perguntas.length + ' • até +' + XP.pergunta + ' XP';
    const ultima = atual === perguntas.length - 1;
    montarPergunta(caixa, {
      idioma,
      temas: banco.TEMAS,
      pergunta: perguntas[atual],
      seguir: ultima ? 'Ver resultado' : 'Próxima pergunta',
      focar: comFoco,
      aoResponder: (acertou) => { if (acertou) acertos += 1; },
      aoAvancar: () => {
        if (!ultima) {
          atual += 1;
          return desenhar(true);
        }
        info.textContent = idioma.nome + ' • Rodada concluída';
        caixa.innerHTML =
          '<div class="placar"><p class="numero">' + acertos + '/' + perguntas.length + '</p><p>' +
          (acertos === perguntas.length ? 'Rodada perfeita!' : acertos ? 'Boa! Quer tentar mais três?' : 'Faz parte. Mais três para virar o jogo?') +
          '</p></div><div class="jogada"><a class="botao botao--vazado" href="#/' + idioma.id + '/quiz">Quiz completo</a>' +
          '<button type="button" class="botao">Nova rodada</button></div>';
        const botao = caixa.querySelector('button');
        botao.addEventListener('click', () => quizRelampago(cartao, idioma, true));
        botao.focus({ preventScroll: true });
      },
    });
  }
  desenhar(focar);
}

// ---------- quiz completo ----------

let teclas = null;
document.addEventListener('keydown', (evento) => {
  if (!teclas || evento.ctrlKey || evento.metaKey || evento.altKey) return;
  if (/^[1-4]$/.test(evento.key) && !teclas.respondida()) {
    evento.preventDefault();
    teclas.responder(Number(evento.key) - 1);
  }
});
/** Quem troca de tela avisa, para as teclas 1 a 4 pararem de valer. */
export const encerrarQuiz = () => { teclas = null; };

export async function quizCompleto(caixa, idioma) {
  const falas = FALAS[idioma.id];
  caixa.innerHTML = '<p class="suave">Carregando as perguntas…</p>';
  let banco;
  try {
    banco = await carregarBanco(idioma);
  } catch {
    return falhou(caixa);
  }
  if (!caixa.isConnected) return;
  const { TEMAS, PERGUNTAS } = banco;
  const chaves = Object.keys(TEMAS);
  const nomes = (lerQuiz(idioma).temas || []).filter((tema) => TEMAS[tema]);
  const marcados = new Set(nomes.length ? nomes : chaves);
  let quantas = 10;

  // ----- escolher os temas -----
  function escolher() {
    encerrarQuiz();
    const quiz = lerQuiz(idioma);
    caixa.innerHTML =
      '<h2>Escolha os temas</h2><p class="suave">Cada rodada sorteia perguntas dos temas marcados. Errou? A explicação aparece na hora.</p>' +
      '<div class="temas" role="group" aria-label="Temas"></div>' +
      '<p class="atalhos"><button type="button" class="ligacao" data-todos>Marcar todos</button><button type="button" class="ligacao" data-nenhum>Desmarcar todos</button></p>' +
      '<fieldset class="tamanho"><legend>Perguntas por rodada</legend>' +
      [[10, '10'], [20, '20'], [0, 'Todas']]
        .map(([valor, rotulo]) => '<label><input type="radio" name="tamanho" value="' + valor + '"' + (valor === quantas ? ' checked' : '') + '><span>' + rotulo + '</span></label>')
        .join('') +
      '</fieldset><p class="erro" role="alert"></p>' +
      '<div class="jogada"><button type="button" class="ligacao" data-zerar' + (quiz.resolvidos.length ? '' : ' hidden') + '>Zerar este quiz</button>' +
      '<button type="button" class="botao" data-comecar lang="' + idioma.lang + '">' + falas.comecar + '</button></div>';

    const lista = caixa.querySelector('.temas');
    for (const chave of chaves) {
      const doTema = PERGUNTAS.filter((p) => p.tema === chave);
      const feitas = doTema.filter((p) => quiz.resolvidos.includes(p.id)).length;
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'chip';
      botao.innerHTML = '<span></span><small>' + feitas + '/' + doTema.length + '</small>';
      botao.firstChild.textContent = TEMAS[chave].nome;
      botao.setAttribute('aria-pressed', marcados.has(chave));
      botao.addEventListener('click', () => {
        if (!marcados.delete(chave)) marcados.add(chave);
        botao.setAttribute('aria-pressed', marcados.has(chave));
        caixa.querySelector('.erro').textContent = '';
      });
      lista.appendChild(botao);
    }
    const pintarTodos = () => lista.querySelectorAll('button').forEach((botao, i) => botao.setAttribute('aria-pressed', marcados.has(chaves[i])));
    caixa.querySelector('[data-todos]').addEventListener('click', () => { chaves.forEach((tema) => marcados.add(tema)); pintarTodos(); });
    caixa.querySelector('[data-nenhum]').addEventListener('click', () => { marcados.clear(); pintarTodos(); });
    caixa.querySelector('[data-comecar]').addEventListener('click', () => {
      if (!marcados.size) {
        caixa.querySelector('.erro').textContent = 'Marque pelo menos um tema.';
        return;
      }
      quantas = Number(caixa.querySelector('input[name="tamanho"]:checked').value);
      comecar();
    });
    caixa.querySelector('[data-zerar]').addEventListener('click', () => {
      if (!confirm('Apagar as perguntas dominadas e o recorde do quiz de ' + idioma.nome.toLowerCase() + '? O XP delas sai do total.')) return;
      gravarQuiz(idioma, { resolvidos: [], recorde: 0, temas: [...marcados] });
      escolher();
    });
  }

  function comecar() {
    const quiz = lerQuiz(idioma);
    quiz.temas = [...marcados];
    gravarQuiz(idioma, quiz);
    jogar(sortear(PERGUNTAS.filter((p) => marcados.has(p.tema)), quiz.resolvidos, quantas));
  }

  // ----- a rodada -----
  function jogar(perguntas) {
    let atual = 0;
    let acertos = 0;
    let seguidas = 0;
    let melhor = 0;
    const erros = [];

    function desenhar() {
      const ultima = atual === perguntas.length - 1;
      caixa.innerHTML =
        '<div class="rodada__topo"><span>Pergunta ' + (atual + 1) + ' de ' + perguntas.length + '</span><span class="rodada__seguidas"></span>' +
        '<button type="button" class="ligacao" data-sair>Sair da rodada</button></div>' +
        '<div class="barra" aria-hidden="true"><i style="transform:scaleX(' + atual / perguntas.length + ')"></i></div><div></div>' +
        '<p class="suave teclado">Teclas <kbd>1</kbd> a <kbd>4</kbd> respondem, <kbd>Enter</kbd> avança.</p>';
      const mostrarSeguidas = () => {
        caixa.querySelector('.rodada__seguidas').innerHTML = seguidas >= 2 ? icone('fogo') + seguidas + ' seguidas' : '';
      };
      mostrarSeguidas();
      caixa.querySelector('[data-sair]').addEventListener('click', escolher);
      teclas = montarPergunta(caixa.children[2], {
        idioma,
        temas: TEMAS,
        pergunta: perguntas[atual],
        seguir: ultima ? 'Ver resultado' : '',
        focar: true,
        aoResponder: (acertou, escolhida) => {
          if (acertou) {
            acertos += 1;
            seguidas += 1;
            melhor = Math.max(melhor, seguidas);
          } else {
            seguidas = 0;
            erros.push({ pergunta: perguntas[atual], escolhida });
          }
          mostrarSeguidas();
        },
        aoAvancar: () => {
          if (ultima) return terminar();
          atual += 1;
          desenhar();
        },
      });
    }

    // ----- o resultado -----
    function terminar() {
      encerrarQuiz();
      const total = perguntas.length;
      const nota = Math.round((acertos / total) * 100);
      const quiz = lerQuiz(idioma);
      // O recorde só vale para rodadas de pelo menos 10 perguntas.
      const novoRecorde = total >= 10 && nota > quiz.recorde;
      if (novoRecorde) {
        quiz.recorde = nota;
        gravarQuiz(idioma, quiz);
      }
      const partes = [acertos + ' de ' + total + ' certas'];
      if (melhor >= 3) partes.push('melhor sequência: ' + melhor);
      if (novoRecorde) partes.push('novo recorde!');
      caixa.innerHTML =
        '<div class="placar"><p class="numero">' + nota + '%</p><h2 tabindex="-1">' +
        (nota === 100 ? 'Rodada perfeita!' : nota >= 80 ? 'Mandou bem!' : nota >= 60 ? 'Bom treino, falta pouco.' : 'Vale repassar a lição.') +
        '</h2><p class="suave">' + partes.join(' • ') + '</p></div><div class="revisao"></div>' +
        '<div class="jogada"><button type="button" class="ligacao" data-temas>Trocar temas</button>' +
        (erros.length ? '<button type="button" class="botao botao--vazado" data-erros>Refazer os erros</button>' : '') +
        '<button type="button" class="botao" data-de-novo lang="' + idioma.lang + '">' + falas.deNovo + '</button></div>';

      const revisao = caixa.querySelector('.revisao');
      if (erros.length) revisao.innerHTML = '<h3>Para revisar</h3>';
      for (const { pergunta, escolhida } of erros) {
        const item = document.createElement('div');
        item.className = 'revisao__item';
        item.innerHTML =
          '<strong lang="' + idioma.lang + '"></strong><p>Você marcou <span lang="' + idioma.lang + '"></span>; o certo é <b lang="' + idioma.lang + '"></b>.</p><p class="suave"></p>';
        item.querySelector('strong').textContent = pergunta.frase;
        item.querySelector('span').textContent = '«' + escolhida + '»';
        item.querySelector('b').textContent = '«' + pergunta.opcoes[0] + '»';
        item.lastChild.textContent = pergunta.explica + ' (' + TEMAS[pergunta.tema].nome + ', lição ' + TEMAS[pergunta.tema].aula + ')';
        revisao.appendChild(item);
      }
      caixa.querySelector('[data-temas]').addEventListener('click', escolher);
      caixa.querySelector('[data-de-novo]').addEventListener('click', comecar);
      caixa.querySelector('[data-erros]')?.addEventListener('click', () => jogar(embaralhar(erros.map((erro) => erro.pergunta))));
      caixa.querySelector('h2').focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    desenhar();
  }

  escolher();
}
