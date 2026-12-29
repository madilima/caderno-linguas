/*
  O progresso de quem estuda, guardado só neste navegador (localStorage).

  'caderno-linguas:v1':
    { lidas:  { 'espanhol/01-…': '2026-12-29' },   lição concluída e em que dia
      ultima: 'espanhol/01-…',                      última lição aberta
      ativo:  'espanhol',                           idioma escolhido no painel
      dias:   { '2026-12-29': 45 },                 XP ganho em cada dia de estudo
      treino: 12,                                   XP de perguntas repetidas
      meta:   50 }                                  meta diária de XP

  'quiz-<idioma>:v1':
    { resolvidos: [ids já acertados], recorde: melhor % numa rodada, temas: [temas marcados] }

  'roda-<idioma>:v1':
    { resolvidos: [palavras já escritas], recordes: { a2: 18 }, modo: 'escrever' ou 'falar', relogio: true }

  O XP total é calculado a partir disso, então não tem como sair do lugar.
*/
import { idiomas } from './aulas.js';

export const XP = { licao: 20, pergunta: 5, repetida: 1, porNivel: 250 };
export const METAS = [30, 50, 100, 150];
const CHAVE = 'caderno-linguas:v1';

function ler(chave) {
  try {
    const salvo = JSON.parse(localStorage.getItem(chave));
    return salvo && typeof salvo === 'object' ? salvo : {};
  } catch {
    return {};
  }
}

function gravar(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    /* navegação privada: o caderno funciona, só não lembra */
  }
}

const objeto = (valor) => (valor && typeof valor === 'object' && !Array.isArray(valor) ? valor : {});
const numero = (valor, padrao) => (Number.isFinite(valor) && valor >= 0 ? valor : padrao);

const salvo = ler(CHAVE);
export const estado = {
  lidas: objeto(salvo.lidas),
  ultima: typeof salvo.ultima === 'string' ? salvo.ultima : null,
  ativo: salvo.ativo,
  dias: objeto(salvo.dias),
  treino: numero(salvo.treino, 0),
  meta: METAS.includes(salvo.meta) ? salvo.meta : 50,
};

const existe = (id) => idiomas.some((idioma) => idioma.id === id);
if (!existe(estado.ativo)) {
  const daUltima = (estado.ultima || '').split('/')[0];
  estado.ativo = existe(daUltima) ? daUltima : 'ingles';
}

// Quem mostra números na tela se inscreve aqui para redesenhar.
const ouvintes = [];
export const aoMudar = (funcao) => ouvintes.push(funcao);

export function salvar() {
  gravar(CHAVE, estado);
  ouvintes.forEach((funcao) => funcao());
}

// ---------- dias ----------

/** 2026-12-29, no horário de quem está usando. */
export const chaveDoDia = (data = new Date()) =>
  data.getFullYear() + '-' + String(data.getMonth() + 1).padStart(2, '0') + '-' + String(data.getDate()).padStart(2, '0');

function somarHoje(xp) {
  const hoje = chaveDoDia();
  estado.dias[hoje] = Math.max(0, numero(estado.dias[hoje], 0) + xp);
}

export const xpDeHoje = () => numero(estado.dias[chaveDoDia()], 0);

/** Dias seguidos de estudo até hoje (ou até ontem, se hoje ainda não teve). */
export function sequencia() {
  const dia = new Date();
  if (!(chaveDoDia(dia) in estado.dias)) dia.setDate(dia.getDate() - 1);
  let total = 0;
  while (chaveDoDia(dia) in estado.dias) {
    total += 1;
    dia.setDate(dia.getDate() - 1);
  }
  return total;
}

// ---------- lições ----------

export const foiLida = (id) => Boolean(estado.lidas[id]);

export function alternarLida(id) {
  if (estado.lidas[id]) {
    const hoje = chaveDoDia();
    // Desfazer no mesmo dia devolve o XP; se nada mais foi feito, o dia não conta.
    if (estado.lidas[id] === hoje) {
      somarHoje(-XP.licao);
      if (!estado.dias[hoje]) delete estado.dias[hoje];
    }
    delete estado.lidas[id];
  } else {
    estado.lidas[id] = chaveDoDia();
    somarHoje(XP.licao);
  }
  salvar();
}

// ---------- quizzes ----------

export function lerQuiz(idioma) {
  const quiz = ler(idioma.quiz.chave);
  return {
    resolvidos: Array.isArray(quiz.resolvidos) ? quiz.resolvidos : [],
    recorde: Math.min(100, numero(quiz.recorde, 0)),
    temas: Array.isArray(quiz.temas) ? quiz.temas : null,
  };
}

export function gravarQuiz(idioma, quiz) {
  gravar(idioma.quiz.chave, quiz);
  salvar();
}

/** Registra uma resposta e devolve quanto XP ela rendeu. */
export function registrarResposta(idioma, pergunta, acertou) {
  const quiz = lerQuiz(idioma);
  let xp = 0;
  if (acertou && !quiz.resolvidos.includes(pergunta.id)) {
    quiz.resolvidos.push(pergunta.id);
    xp = XP.pergunta;
  } else if (acertou) {
    xp = XP.repetida;
    estado.treino += xp;
  }
  somarHoje(xp); // errar também conta como dia de estudo
  gravarQuiz(idioma, quiz);
  return xp;
}

// ---------- Roda das Letras ----------

export function lerRoda(idioma) {
  const roda = ler(idioma.roda.chave);
  return {
    resolvidos: Array.isArray(roda.resolvidos) ? roda.resolvidos : [],
    recordes: objeto(roda.recordes),
    modo: roda.modo === 'falar' ? 'falar' : 'escrever',
    relogio: roda.relogio !== false,
  };
}

export function gravarRoda(idioma, roda) {
  gravar(idioma.roda.chave, roda);
  salvar();
}

/** Palavra nova escrita vale como pergunta nova; repetida ou só falada, como treino. */
export function registrarLetra(idioma, id, acertou, escrita) {
  const roda = lerRoda(idioma);
  let xp = 0;
  if (acertou && escrita && !roda.resolvidos.includes(id)) {
    roda.resolvidos.push(id);
    xp = XP.pergunta;
  } else if (acertou) {
    xp = XP.repetida;
    estado.treino += xp;
  }
  somarHoje(xp);
  gravarRoda(idioma, roda);
  return xp;
}

// ---------- totais ----------

export const letrasDominadas = (idioma) => Math.min(idioma.roda.total, lerRoda(idioma).resolvidos.length);

export const dominadas = (idioma) => Math.min(idioma.quiz.total, lerQuiz(idioma).resolvidos.length);

export function xpTotal() {
  const ids = new Set(idiomas.flatMap((idioma) => idioma.aulas.map((aula) => aula.id)));
  const licoes = Object.keys(estado.lidas).filter((id) => ids.has(id)).length;
  const perguntas = idiomas.reduce((soma, idioma) => soma + dominadas(idioma) + letrasDominadas(idioma), 0);
  return licoes * XP.licao + perguntas * XP.pergunta + estado.treino;
}
