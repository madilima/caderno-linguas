/*
  O índice do caderno: quais aulas existem e em que ordem aparecem.

  Para acrescentar uma aula, crie o .md na pasta do idioma e ponha uma linha
  aqui: [arquivo sem .md, título, exemplo]. O endereço dela no site é
  #/<idioma>/<arquivo>.
*/
export const idiomas = [
  {
    id: 'espanhol',
    nome: 'Espanhol',
    lang: 'es',
    saudacao: '¡Hola!',
    resumo: 'Gramática do A1 ao B1, dos artigos ao condicional.',
    quiz: { nome: '¡Olé! Quiz de espanhol', endereco: 'quiz/espanhol/index.html', chave: 'quiz-espanhol:v1', total: 107 },
    grupos: [
      {
        nome: 'Primeiros passos',
        aulas: [
          ['README', 'Pronomes e dicas gerais', 'yo, tú, usted, vos'],
          ['01-articulo-indeterminado', 'Artigo indeterminado', 'un, una, unos, unas'],
          ['02-articulo-determinado', 'Artigo determinado', 'el, la, los, las'],
          ['03-demostrativos', 'Demonstrativos', 'este, ese, aquel'],
          ['04-posesivos', 'Possessivos', 'mi, tu, su'],
          ['05-numeros-cardinales', 'Números, horas e telefone', 'uno, dos, tres'],
          ['06-indefinidos', 'Indefinidos', 'mucho, poco, bastante'],
        ],
      },
      {
        nome: 'Presente',
        aulas: [
          ['07-presente-verbos-regulares', 'Verbos regulares', 'hablo, como, vivo'],
          ['08-verbos-reflexivos', 'Verbos reflexivos', 'me levanto, te duchas'],
          ['09-verbos-gustar', 'Verbos como gustar', 'me gusta, me duele'],
        ],
      },
      {
        nome: 'Passados',
        aulas: [
          ['10-preterito-indefinido', 'Pretérito indefinido', 'ayer comí, fui, hice'],
          ['11-preterito-perfecto', 'Pretérito perfecto', 'hoy he comido'],
          ['12-preterito-imperfecto', 'Pretérito imperfecto', 'antes iba, era niña'],
          ['13-pluscuamperfecto', 'Pluscuamperfecto', 'ya se había ido'],
        ],
      },
      {
        nome: 'Futuro, condicional e obrigação',
        aulas: [
          ['14-ir-a-infinitivo', 'Ir a + infinitivo', 'voy a salir'],
          ['15-futuro-simple', 'Futuro simple', 'mañana lloverá'],
          ['16-condicional-simple', 'Condicional simple', 'me gustaría, deberías'],
          ['17-tener-que-hay-que', 'Obrigação', 'tener que, hay que'],
        ],
      },
      {
        nome: 'Fichas de aula',
        aulas: [
          ['preterito_indefinido_regulares', 'Ficha: indefinido dos verbos regulares', 'ayer comí con Paula'],
          ['gabarito-fichas', 'Gabarito das fichas', ''],
        ],
      },
    ],
  },
  {
    id: 'ingles',
    nome: 'Inglês',
    lang: 'en',
    saudacao: 'Hello!',
    resumo: 'Do verbo to be ao inglês técnico de quem programa.',
    quiz: { nome: 'Hello, World! Quiz de inglês', endereco: 'quiz/ingles/index.html', chave: 'quiz-ingles:v1', total: 164 },
    grupos: [
      {
        nome: 'Básico (A1)',
        aulas: [
          ['README', 'Pronomes e dicas gerais', 'I, you, he, she, it'],
          ['basico/01-verbo-to-be', 'Verbo to be', 'I am, you are, she is'],
          ['basico/02-artigos', 'Artigos', 'a, an, the'],
          ['basico/03-plural-e-demonstrativos', 'Plural e demonstrativos', 'this, that, these, those'],
          ['basico/04-possessivos', 'Possessivos', 'my, your, mine'],
          ['basico/05-numeros-horas-datas', 'Números, horas e datas', 'half past ten'],
          ['basico/06-presente-simples', 'Presente simples', 'I work, she works'],
          ['basico/07-there-is-e-preposicoes', 'There is e preposições', 'in, on, at'],
        ],
      },
      {
        nome: 'Pré-intermediário (A2)',
        aulas: [
          ['pre-intermediario/08-presente-continuo', 'Presente contínuo', "I'm working"],
          ['pre-intermediario/09-passado-simples', 'Passado simples', 'worked, went, did'],
          ['pre-intermediario/10-futuro-will-going-to', 'Futuro', 'will, going to'],
          ['pre-intermediario/11-comparativos-superlativos', 'Comparativos e superlativos', 'faster, the fastest'],
          ['pre-intermediario/12-modais', 'Modais', 'can, must, should'],
          ['pre-intermediario/13-quantificadores', 'Contáveis e quantificadores', 'some, any, much, many'],
        ],
      },
      {
        nome: 'Intermediário (B1)',
        aulas: [
          ['intermediario/14-present-perfect', 'Present perfect', 'I have worked'],
          ['intermediario/15-condicionais', 'Condicionais', 'if I were you'],
          ['intermediario/16-voz-passiva', 'Voz passiva', 'the bug was fixed'],
          ['intermediario/17-phrasal-verbs', 'Phrasal verbs', 'set up, look into'],
        ],
      },
      {
        nome: 'Inglês técnico',
        aulas: [
          ['tecnico/18-vocabulario-de-programacao', 'Vocabulário de programação', 'actually, library, support'],
          ['tecnico/19-documentacao-e-erros', 'Documentação e mensagens de erro', 'deprecated, unexpected token'],
          ['tecnico/20-commits-e-pull-requests', 'Commits e pull requests', 'fix, add, LGTM'],
          ['tecnico/21-reunioes-e-entrevistas', 'Reuniões e entrevistas', 'I worked on, I got stuck'],
        ],
      },
    ],
  },
];
