/*
  Roda das Letras: uma pista para cada letra, até dar a volta na roda.

  As palavras ficam em roda/<idioma>.js, um tema por nível. Dá para jogar
  escrevendo (em coreano e japonês, montando com as sílabas) ou falando em voz
  alta: a resposta aparece e quem joga marca se acertou.
*/
import { icone } from './icones.js';
import { XP, gravarRoda, lerRoda, registrarLetra } from './estado.js';
import { FALAS, embaralhar, falar, vozDe } from './quiz.js';

const TEMPO = { escrever: 25, falar: 6 }; // segundos por letra
const CHANCES = 2;
const CONSOANTES = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';

const escapar = (texto) =>
  String(texto).replace(/[&<>"]/g, (letra) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[letra]);
const simples = (texto) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** O que vai na roda: A, あ ou, em coreano, a consoante da primeira sílaba. */
function letraDe(resposta, lang) {
  if (lang === 'ko') return CONSOANTES[Math.floor((resposta.charCodeAt(0) - 0xac00) / 588)];
  return lang === 'ja' ? resposta[0] : simples(resposta[0]).toUpperCase();
}

const lerPalavras = (nivel, lang) =>
  nivel.palavras.trim().split('\n').map((linha) => {
    const [resposta, pista, nota = ''] = linha.split('|');
    return { id: nivel.id + ':' + resposta, resposta, pista, nota, letra: letraDe(resposta, lang) };
  });

/** Quem apresenta a roda. O rosto muda com data-humor no elemento de fora. */
const ROBO =
  '<svg class="robo" viewBox="0 0 96 96" aria-hidden="true"><path class="robo__antena" d="M48 20V9"/><circle class="robo__luz" cx="48" cy="8" r="5"/>' +
  '<rect class="robo__corpo" x="28" y="70" width="40" height="22" rx="9"/><rect class="robo__cabeca" x="14" y="20" width="68" height="50" rx="17"/>' +
  '<rect class="robo__visor" x="22" y="29" width="52" height="32" rx="11"/><g class="robo__rosto">' +
  '<path class="robo__calmo" d="M36 40v5M60 40v5M42 53h12"/><path class="robo__feliz" d="M32 44q4-6 8 0M56 44q4-6 8 0M40 50q8 8 16 0"/>' +
  '<path class="robo__triste" d="M33 40l6 4M63 40l-6 4M42 55q6-5 12 0"/></g></svg>';

let parar = null; // desliga o relógio da rodada em andamento
export function encerrarRoda() {
  if (parar) parar();
  parar = null;
}

export async function rodaDasLetras(caixa, idioma) {
  const { lang } = idioma;
  const sinais = lang === 'ko' || lang === 'ja'; // sem teclado próprio: monta com peças
  const falas = FALAS[idioma.id];
  caixa.innerHTML = '<p class="suave">Carregando as palavras…</p>';
  let niveis;
  try {
    ({ NIVEIS: niveis } = await import('../roda/' + idioma.id + '.js'));
  } catch {
    if (caixa.isConnected) caixa.innerHTML = '<p>Não foi possível carregar as palavras. Confira a conexão e recarregue a página.</p>';
    return;
  }
  if (!caixa.isConnected) return;

  // ---------- escolha do nível ----------

  function escolher(focar) {
    encerrarRoda();
    const salvo = lerRoda(idioma);
    const opcao = (valor, texto) =>
      '<label><input type="radio" name="modo" value="' + valor + '"' + (salvo.modo === valor ? ' checked' : '') + '><span>' + texto + '</span></label>';
    caixa.innerHTML =
      '<h2 tabindex="-1">Escolha o nível</h2><p class="suave">Uma pista para cada letra. Dá para completar a volta?</p>' +
      '<fieldset class="tamanho"><legend>Como responder</legend>' + opcao('escrever', sinais ? 'Montar a palavra' : 'Escrever') + opcao('falar', 'Falar em voz alta') + '</fieldset>' +
      '<label class="relogio"><input type="checkbox"' + (salvo.relogio ? ' checked' : '') + '> Contra o relógio</label>' +
      '<ul class="niveis">' +
      niveis.map((nivel, i) => {
        const palavras = lerPalavras(nivel, lang);
        const recorde = Math.min(palavras.length, salvo.recordes[nivel.id] || 0);
        return (
          '<li><button type="button" class="nivel" data-nivel="' + i + '"><b class="nivel__nome">' + nivel.nome + '</b>' +
          '<span class="nivel__tema">' + nivel.tema + '</span><span class="suave">' + palavras.length + ' letras' +
          (recorde ? ' • recorde ' + recorde + '/' + palavras.length : '') + '</span></button></li>'
        );
      }).join('') + '</ul>';
    caixa.querySelector('.niveis').addEventListener('click', (evento) => {
      const botao = evento.target.closest('[data-nivel]');
      if (!botao) return;
      const modo = caixa.querySelector('[name="modo"]:checked').value;
      const relogio = caixa.querySelector('.relogio input').checked;
      gravarRoda(idioma, { ...lerRoda(idioma), modo, relogio });
      const nivel = niveis[botao.dataset.nivel];
      jogar(nivel, lerPalavras(nivel, lang), { modo, relogio });
    });
    if (focar) caixa.querySelector('h2').focus();
  }

  // ---------- uma volta na roda ----------

  function jogar(nivel, rodada, jeito) {
    encerrarRoda();
    const todas = lerPalavras(nivel, lang);
    const completa = rodada.length === todas.length;
    const resultado = []; // true ou false, na ordem da rodada
    let xp = 0;
    let atual = 0;

    caixa.innerHTML =
      '<div class="rodada__topo"><span><b class="nivel__nome">' + nivel.nome + '</b> ' + nivel.tema + '</span>' +
      '<button type="button" class="ligacao" data-sair>Sair da roda</button></div>' +
      '<div class="palco' + (jeito.modo === 'escrever' && !sinais ? ' palco--teclado' : '') + '"><div class="roda" aria-hidden="true" lang="' + lang + '" style="--total:' + rodada.length + '"><ol>' +
      rodada.map(({ letra }, i) => '<li style="--i:' + i + '"><span>' + letra + '</span></li>').join('') +
      '</ol><p class="roda__centro"><b></b><small></small></p></div>' +
      '<div class="mesa"><div class="pista"></div><div class="apresenta" data-humor="calmo">' + ROBO +
      '<p class="balao" role="status"></p></div></div></div>';
    caixa.querySelector('[data-sair]').addEventListener('click', () => escolher(true));
    const mesa = caixa.querySelector('.pista');
    const apresenta = caixa.querySelector('.apresenta');
    const balao = caixa.querySelector('.balao');
    const centro = caixa.querySelector('.roda__centro');
    const casas = [...caixa.querySelectorAll('.roda li')];
    const dizer = (texto, humor, emIdioma) => {
      balao.textContent = texto;
      balao.lang = emIdioma ? lang : 'pt-BR';
      apresenta.dataset.humor = humor;
    };

    /** Conta os segundos no centro da roda; com a aba escondida, espera. */
    function contar(aoAcabar) {
      encerrarRoda();
      const visor = centro.querySelector('small');
      visor.textContent = '';
      if (!jeito.relogio) return;
      let resta = TEMPO[jeito.modo];
      visor.textContent = resta;
      const relogio = setInterval(() => {
        if (document.hidden) return;
        resta -= 1;
        visor.textContent = resta;
        if (resta <= 0) {
          encerrarRoda();
          aoAcabar();
        }
      }, 1000);
      parar = () => clearInterval(relogio);
    }

    function mostrarLetra() {
      const palavra = rodada[atual];
      const letras = [...palavra.resposta];
      const dada = lang === 'ko' ? 0 : 1; // em coreano a roda dá só a consoante, não a sílaba
      casas.forEach((casa, i) => { casa.className = i < resultado.length ? (resultado[i] ? 'certa' : 'errada') : i === atual ? 'atual' : ''; });
      centro.querySelector('b').textContent = palavra.letra;
      mesa.innerHTML =
        '<p class="pista__numero">Pista ' + (atual + 1) + ' de ' + rodada.length + '</p>' +
        '<p class="suave" lang="' + (/^(Como|Passado|Particípio|Forma) /.test(nivel.pedido) ? 'pt-BR' : lang) + '">' + escapar(nivel.pedido) + '</p>' +
        '<h3 class="pista__texto" tabindex="-1">' + escapar(palavra.pista) + '</h3>' +
        '<div class="letras" aria-hidden="true" lang="' + lang + '">' + letras.map((letra, i) => '<span' + (i < dada ? ' class="dada"' : '') + '>' + (i < dada ? escapar(letra) : '') + '</span>').join('') + '</div>' +
        '<p class="nota"></p><div class="acao"></div>';
      const quadros = [...mesa.querySelectorAll('.letras span')];
      const acao = mesa.querySelector('.acao');
      const descricao = letras.length + (lang === 'ko' ? ' sílabas' : lang === 'ja' ? ' kana' : ' letras') + ', começa com ' + palavra.letra;
      let acabou = false;

      function revelar(acertou, aviso) {
        if (acabou) return;
        acabou = true;
        encerrarRoda();
        centro.querySelector('small').textContent = '';
        quadros.forEach((quadro, i) => { quadro.textContent = letras[i]; quadro.className = acertou === null ? 'dada' : acertou ? 'certa' : 'errada'; });
        const nota = mesa.querySelector('.nota');
        nota.innerHTML = '<span class="so-leitor">Resposta: <span lang="' + lang + '">' + escapar(palavra.resposta) + '</span>. </span>' + escapar(palavra.nota);
        mesa.querySelector('.letras__campo, .pecas')?.remove();
        acao.innerHTML = '';
        if (vozDe(lang)) {
          const ouvir = botao('Ouvir', true, () => falar(palavra.resposta, lang));
          ouvir.insertAdjacentHTML('afterbegin', icone('som'));
        }
        if (acertou === null) {
          dizer('Você acertou?', 'calmo');
          botao('Errei', true, () => concluir(false, true));
          botao('Acertei', false, () => concluir(true, true)).focus();
        } else {
          if (acertou) dizer(falas.elogios[Math.floor(Math.random() * falas.elogios.length)], 'feliz', true);
          else dizer(aviso || 'Era esta. Na próxima vai!', 'triste');
          concluir(acertou, false);
        }
      }

      function concluir(acertou, seguir) {
        resultado[atual] = acertou;
        casas[atual].className = acertou ? 'certa' : 'errada';
        xp += registrarLetra(idioma, palavra.id, acertou, jeito.modo === 'escrever');
        const avancar = () => {
          atual += 1;
          if (atual < rodada.length) mostrarLetra();
          else fim();
        };
        if (seguir) avancar();
        else botao(atual + 1 < rodada.length ? 'Próxima letra' : 'Ver o resultado', false, avancar).focus({ preventScroll: true });
      }

      function botao(texto, vazado, aoClicar) {
        const novo = document.createElement('button');
        novo.type = 'button';
        novo.className = 'botao' + (vazado ? ' botao--vazado' : '');
        novo.textContent = texto;
        novo.addEventListener('click', aoClicar);
        acao.append(novo);
        return novo;
      }

      let chances = CHANCES;
      /** Confere a palavra completa; devolve true se ainda dá para tentar. */
      function conferir(tentativa) {
        if (simples(tentativa) === simples(palavra.resposta)) {
          revelar(true);
          return false;
        }
        chances -= 1;
        if (!chances) {
          revelar(false);
          return false;
        }
        dizer('Quase! Mais uma chance.', 'calmo');
        const letrasNaTela = mesa.querySelector('.letras');
        letrasNaTela.classList.remove('treme');
        void letrasNaTela.offsetWidth; // reinicia a animação
        letrasNaTela.classList.add('treme');
        return true;
      }

      const pintar = (escritas) =>
        quadros.forEach((quadro, i) => {
          if (i < dada) return;
          quadro.textContent = escritas[i - dada] || '';
          quadro.className = i - dada === escritas.length ? 'vez' : '';
        });

      dizer(atual ? '' : jeito.modo === 'falar' ? 'Diga em voz alta!' : sinais ? 'Toque nas peças!' : 'É só digitar!', 'calmo');
      if (jeito.modo === 'falar') {
        botao('Mostrar a resposta', false, () => revelar(null)).focus({ preventScroll: true });
        mesa.querySelector('h3').insertAdjacentHTML('beforeend', '<span class="so-leitor">, ' + descricao + '</span>');
        contar(() => revelar(null));
      } else {
        if (sinais) montar();
        else escrever();
        botao('Não sei', true, () => revelar(false));
        contar(() => revelar(false, 'O tempo acabou!'));
      }

      function escrever() {
        const campo = document.createElement('input');
        Object.assign(campo, { className: 'letras__campo', type: 'text', autocomplete: 'off', autocapitalize: 'none', spellcheck: false, lang });
        campo.setAttribute('autocorrect', 'off');
        campo.setAttribute('aria-label', 'Complete a palavra: ' + descricao + '. A primeira letra já está escrita');
        mesa.querySelector('.letras').after(campo);
        const falta = letras.length - dada;
        const inteira = simples(palavra.resposta);
        const ler = () => {
          let texto = [...campo.value.normalize('NFC').replace(/[^\p{L}]/gu, '')];
          // Quem digita a palavra inteira repete a primeira letra, que já está lá.
          // Em "lluvia" o primeiro L digitado é ambíguo: só o segundo mostra que é repetição.
          const digitado = simples(texto.join(''));
          if (digitado && inteira.startsWith(digitado) && !inteira.slice(1).startsWith(digitado)) texto = texto.slice(1);
          texto = texto.slice(0, falta);
          campo.value = texto.join('');
          pintar(texto);
          if (texto.length === falta && conferir(letras[0] + texto.join(''))) {
            campo.value = '';
            pintar([]);
          }
        };
        // Durante a composição de um acento (´ + a) o texto ainda não está pronto.
        campo.addEventListener('input', (evento) => { if (!evento.isComposing) ler(); });
        campo.addEventListener('compositionend', ler);
        pintar([]);
        campo.focus({ preventScroll: true });
      }

      function montar() {
        const precisa = letras.slice(dada);
        const outras = embaralhar([...new Set(todas.flatMap((outra) => [...outra.resposta]))].filter((peca) => !letras.includes(peca)));
        const pecas = embaralhar([...precisa, ...outras.slice(0, Math.max(3, 8 - precisa.length))]);
        const postas = []; // índices das peças já usadas
        const grade = document.createElement('div');
        grade.className = 'pecas';
        grade.lang = lang;
        grade.setAttribute('role', 'group');
        grade.setAttribute('aria-label', 'Peças: ' + descricao);
        grade.innerHTML = pecas.map((peca, i) => '<button type="button" data-peca="' + i + '">' + peca + '</button>').join('');
        mesa.querySelector('.letras').after(grade);
        const apagar = botao('Apagar', true, () => {
          postas.pop();
          atualizar();
        });
        const atualizar = () => {
          grade.querySelectorAll('button').forEach((peca, i) => peca.classList.toggle('usada', postas.includes(i)));
          apagar.disabled = !postas.length;
          pintar(postas.map((i) => pecas[i]));
        };
        grade.addEventListener('click', (evento) => {
          const i = Number(evento.target.closest('[data-peca]')?.dataset.peca ?? -1);
          if (i < 0 || acabou || postas.includes(i)) return;
          postas.push(i);
          atualizar();
          if (postas.length < precisa.length) return;
          if (conferir(letras.slice(0, dada).join('') + postas.map((n) => pecas[n]).join(''))) {
            postas.length = 0;
            atualizar();
          }
        });
        atualizar();
        mesa.querySelector('h3').focus({ preventScroll: true });
      }
    }

    // ---------- resultado ----------

    function fim() {
      encerrarRoda();
      const certas = resultado.filter(Boolean).length;
      const erros = rodada.filter((_, i) => !resultado[i]);
      const salvo = lerRoda(idioma);
      const novo = completa && certas > (salvo.recordes[nivel.id] || 0);
      if (novo) gravarRoda(idioma, { ...salvo, recordes: { ...salvo.recordes, [nivel.id]: certas } });
      caixa.innerHTML =
        '<div class="placar"><p class="numero">' + certas + '/' + rodada.length + '</p><h2 tabindex="-1">' +
        (!erros.length ? 'Volta completa!' : certas >= rodada.length * 0.7 ? 'Quase a roda toda!' : 'Boa volta. A próxima vai mais longe!') +
        '</h2><p class="suave">' + nivel.nome + ' • ' + nivel.tema + ' • +' + xp + ' XP' + (novo ? ' • novo recorde!' : '') + '</p></div>' +
        (erros.length
          ? '<div class="revisao"><h3>Para rever</h3>' +
            erros.map((erro) => '<div class="revisao__item"><b lang="' + lang + '">' + escapar(erro.resposta) + '</b> ' + escapar(erro.pista) + (erro.nota ? ' <span class="suave">' + escapar(erro.nota) + '</span>' : '') + '</div>').join('') + '</div>'
          : '') +
        '<div class="jogada"><button type="button" class="ligacao" data-niveis>Trocar de nível</button>' +
        (erros.length ? '<button type="button" class="botao botao--vazado" data-erros>Refazer os erros</button>' : '') +
        '<button type="button" class="botao" data-de-novo lang="' + lang + '">' + falas.deNovo + '</button></div>';
      caixa.querySelector('[data-niveis]').addEventListener('click', () => escolher(true));
      caixa.querySelector('[data-erros]')?.addEventListener('click', () => jogar(nivel, erros, jeito));
      caixa.querySelector('[data-de-novo]').addEventListener('click', () => jogar(nivel, todas, jeito));
      caixa.querySelector('h2').focus();
    }

    mostrarLetra();
    // No celular o jogo começa no alto da tela, para caber junto com o teclado.
    if (matchMedia('(max-width: 48rem)').matches) caixa.scrollIntoView();
  }

  escolher(false);
}
