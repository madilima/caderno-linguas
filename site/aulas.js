/*
  O índice do caderno: quais aulas existem e em que ordem aparecem.

  Para acrescentar uma aula, crie o .md na pasta do idioma e ponha uma linha
  aqui: [arquivo sem .md, título, exemplo]. O endereço dela no site é
  #/<idioma>/<arquivo>. As perguntas do quiz ficam em quiz/<idioma>/perguntas.js,
  e `total` é quantas existem lá.
*/
export const idiomas = [
  {
    id: 'espanhol',
    nome: 'Espanhol',
    codigo: 'ES',
    lang: 'es',
    niveis: 'A1 ao C1',
    saudacao: '¡Hola!',
    resumo: 'Dos artigos ao subjuntivo, até as expressões e variedades do nível avançado.',
    quiz: { nome: '¡Olé! Quiz de espanhol', chave: 'quiz-espanhol:v1', total: 197 },
    roda: { chave: 'roda-espanhol:v1', total: 112 },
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
        nome: 'Consolidando o B1',
        aulas: [
          ['18-ser-y-estar', 'Ser e estar', 'es médica, está cansada'],
          ['19-pronombres-objeto', 'Pronomes de objeto', 'lo, la, le, se lo'],
          ['20-por-y-para', 'Por e para', 'por ti, para ti'],
          ['21-imperativo', 'Imperativo', 'ven, no vengas, dígame'],
        ],
      },
      {
        nome: 'Intermediário superior (B2)',
        aulas: [
          ['22-subjuntivo-presente', 'Presente do subjuntivo', 'quiero que vengas, ojalá llueva'],
          ['23-indicativo-o-subjuntivo', 'Indicativo ou subjuntivo', 'creo que es, no creo que sea'],
          ['24-subjuntivo-pasado-e-hipotesis', 'Subjuntivo no passado e hipóteses', 'si tuviera, si hubiera sabido'],
          ['25-estilo-indirecto', 'Discurso indireto', 'dijo que vendría'],
          ['26-perifrasis-verbales', 'Perífrases verbais', 'llevo dos años estudiando'],
          ['27-pasiva-y-se', 'Voz passiva e usos de se', 'se venden pisos, se me cayó'],
        ],
      },
      {
        nome: 'Avançado (C1)',
        aulas: [
          ['28-relativos', 'Relativos', 'que, quien, cuyo, lo que'],
          ['29-verbos-de-cambio', 'Verbos de mudança', 'ponerse, volverse, hacerse, quedarse'],
          ['30-conectores-y-argumentacion', 'Conectores e argumentação', 'sin embargo, dado que'],
          ['31-registro-y-variedades', 'Registro e variedades', 'tú, vos, usted, vosotros'],
          ['32-modismos-y-falsos-amigos', 'Expressões e falsos amigos avançados', 'meter la pata, echar de menos'],
        ],
      },
      {
        nome: 'Fala natural',
        aulas: [
          ['33-escenas-de-serie', 'Cenas de série', 'tía, es que..., ¿qué onda?, dale'],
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
    codigo: 'EN',
    lang: 'en',
    niveis: 'A1 ao C1',
    saudacao: 'Hello!',
    resumo: 'Do verbo to be ao nível avançado, com inglês técnico no caminho.',
    quiz: { nome: 'Hello, World! Quiz de inglês', chave: 'quiz-ingles:v1', total: 260 },
    roda: { chave: 'roda-ingles:v1', total: 125 },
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
      {
        nome: 'Intermediário superior (B2)',
        aulas: [
          ['intermediario-superior/22-oracoes-relativas', 'Orações relativas', 'who, which, that, whose'],
          ['intermediario-superior/23-contando-historias-no-passado', 'Contando histórias no passado', 'was doing, had done, used to'],
          ['intermediario-superior/24-wish-e-condicionais-mistas', 'Wish e condicionais mistas', 'I wish I knew'],
          ['intermediario-superior/25-discurso-indireto', 'Discurso indireto', 'she said she was busy'],
          ['intermediario-superior/26-gerundio-ou-infinitivo', 'Gerúndio ou infinitivo', 'enjoy doing, want to do'],
          ['intermediario-superior/27-modais-de-deducao', 'Modais de dedução e do passado', 'must be, should have done'],
          ['intermediario-superior/28-futuro-continuo-e-perfeito', 'Futuro contínuo e perfeito', "I'll have finished"],
        ],
      },
      {
        nome: 'Avançado (C1)',
        aulas: [
          ['avancado/29-inversao-e-enfase', 'Inversão e ênfase', 'never have I seen'],
          ['avancado/30-participios-e-passiva-avancada', 'Particípios e passiva avançada', 'having finished, is said to be'],
          ['avancado/31-conectivos-e-argumentacao', 'Conectivos e argumentação', 'although, despite, whereas'],
          ['avancado/32-registro-e-suavizacao', 'Registro e suavização', 'I was wondering if'],
          ['avancado/33-collocations-e-expressoes', 'Collocations e expressões', 'make a decision'],
        ],
      },
      {
        nome: 'Fala natural',
        aulas: [
          ['avancado/34-cenas-de-serie', 'Cenas de série', 'how\'d it go?, no worries, I\'m good'],
        ],
      },
    ],
  },
  {
    id: 'italiano',
    nome: 'Italiano',
    codigo: 'IT',
    lang: 'it',
    niveis: 'A1 ao C1',
    saudacao: 'Ciao!',
    resumo: 'Do essere e avere ao congiuntivo, com as pegadinhas de quem fala português.',
    quiz: { nome: 'Andiamo! Quiz de italiano', chave: 'quiz-italiano:v1', total: 100 },
    roda: { chave: 'roda-italiano:v1', total: 97 },
    grupos: [
      {
        nome: 'Básico (A1)',
        aulas: [
          ['README', 'Pronomes e dicas gerais', 'io, tu, lui, lei, Lei'],
          ['basico/01-essere-e-avere', 'Essere e avere', 'sono, ho, c\'è'],
          ['basico/02-artigos', 'Artigos', 'il, lo, la, un, uno, una'],
          ['basico/03-genero-plural-adjetivos', 'Gênero, plural e adjetivos', 'libro, libri, bello'],
          ['basico/04-presente', 'Presente do indicativo', 'parlo, prendo, dormo, capisco'],
          ['basico/05-preposicoes', 'Preposições', 'di, a, da, in, nel, sul'],
          ['basico/06-numeros-horas-datas', 'Números, horas e datas', 'uno, le tre e mezza, il primo maggio'],
        ],
      },
      {
        nome: 'Pré-intermediário (A2)',
        aulas: [
          ['pre-intermediario/07-passato-prossimo', 'Passato prossimo', 'ho mangiato, sono andata'],
          ['pre-intermediario/08-possessivos-demonstrativos', 'Possessivos e demonstrativos', 'il mio, questo, quello'],
          ['pre-intermediario/09-reflexivos-e-piacere', 'Reflexivos e piacere', 'mi alzo, mi piace'],
          ['pre-intermediario/10-pronomes-diretos-indiretos', 'Pronomes diretos e indiretos', 'lo, la, gli, le, me lo'],
          ['pre-intermediario/11-modais-e-imperativo', 'Modais e imperativo', 'devo, posso, voglio, vieni!'],
        ],
      },
      {
        nome: 'Intermediário (B1)',
        aulas: [
          ['intermediario/12-imperfetto', 'Imperfetto', 'parlavo, ero, mentre dormivo'],
          ['intermediario/13-futuro-e-condicional', 'Futuro e condicional', 'andrò, vorrei, avrei dovuto'],
          ['intermediario/14-ci-e-ne', 'As partículas ci e ne', 'ci vado, ne ho due'],
          ['intermediario/15-relativos-e-comparativos', 'Relativos e comparativos', 'che, cui, più di'],
        ],
      },
      {
        nome: 'Avançado (B2 e C1)',
        aulas: [
          ['avancado/16-congiuntivo', 'Congiuntivo presente e passado', 'credo che sia, benché abbia'],
          ['avancado/17-periodo-ipotetico', 'Congiuntivo imperfeito e hipóteses', 'se avessi, se fossi stata'],
          ['avancado/18-passiva-e-si-impessoal', 'Voz passiva e si impessoal', 'è stato scritto, si mangia bene'],
          ['avancado/19-passato-remoto-e-discurso-indireto', 'Passato remoto e discurso indireto', 'fu, disse, ha detto che'],
          ['avancado/20-conectivos-registro-expressoes', 'Conectivos, registro e expressões', 'tuttavia, anzi, in bocca al lupo'],
        ],
      },
      {
        nome: 'Fala natural',
        aulas: [
          ['avancado/21-cenas-de-serie', 'Cenas de série', 'vabbè, dai, boh, figurati'],
        ],
      },
    ],
  },
  {
    id: 'coreano',
    nome: 'Coreano',
    codigo: 'KO',
    lang: 'ko',
    niveis: 'A1 ao C1',
    saudacao: '안녕하세요!',
    resumo: 'Começa pelo hangul e vai até a escrita formal e os provérbios.',
    quiz: { nome: 'Hwaiting! Quiz de coreano', chave: 'quiz-coreano:v1', total: 100 },
    roda: { chave: 'roda-coreano:v1', total: 52 },
    grupos: [
      {
        nome: 'Básico (TOPIK 1)',
        aulas: [
          ['README', 'Como o coreano funciona', '저, 우리, 안녕하세요'],
          ['basico/01-hangul', 'Hangul: vogais e consoantes', '한글'],
          ['basico/02-batchim-e-pronuncia', 'Batchim e pronúncia', '받침'],
          ['basico/03-cumprimentos-e-ser', 'Cumprimentos e "ser"', '안녕하세요, 이에요/예요'],
          ['basico/04-particulas', 'Partículas', '은/는, 이/가, 을/를'],
          ['basico/05-presente', 'Presente', '가요, 먹어요, 해요'],
          ['basico/06-existir-e-lugares', 'Ter, existir e lugares', '있어요, 없어요, 에, 에서'],
          ['basico/07-numeros-horas-contadores', 'Números, horas e contadores', '하나, 일, 세 시 삼십 분'],
        ],
      },
      {
        nome: 'Pré-intermediário (TOPIK 2)',
        aulas: [
          ['pre-intermediario/08-passado-e-futuro', 'Passado e futuro', '먹었어요, 갈 거예요'],
          ['pre-intermediario/09-negacao-e-perguntas', 'Negação e perguntas', '안, 못, 뭐, 왜'],
          ['pre-intermediario/10-querer-poder-dever', 'Querer, poder e dever', '고 싶어요, (으)ㄹ 수 있어요, 아/어야 해요'],
          ['pre-intermediario/11-ligando-frases', 'Ligando frases', '고, 아서/어서, 지만, (으)니까'],
          ['pre-intermediario/12-adjetivos-e-modificadores', 'Adjetivos e modificadores', '예쁜 꽃, 먹는 사람, 갈 곳'],
        ],
      },
      {
        nome: 'Intermediário (TOPIK 3 e 4)',
        aulas: [
          ['intermediario/13-honorifico-e-niveis-de-fala', 'Honorífico e níveis de fala', '(으)시, 습니다, 반말'],
          ['intermediario/14-condicao-e-tempo', 'Condição e tempo', '(으)면, (으)ㄹ 때, 기 전에'],
          ['intermediario/15-experiencia-e-mudanca', 'Experiência, tentativa e mudança', '아/어 보다, 아/어지다, 게 되다'],
          ['intermediario/16-suposicao-e-opiniao', 'Suposição e opinião', '것 같아요, (으)ㄹ까요, 나 봐요, 는데'],
          ['intermediario/17-discurso-indireto', 'Discurso indireto', '다고 해요, 냐고, 라고, 자고'],
        ],
      },
      {
        nome: 'Avançado (TOPIK 5 e 6)',
        aulas: [
          ['avancado/18-passiva-e-causativa', 'Passiva e causativa', '보이다, 먹이다, 게 하다'],
          ['avancado/19-terminacoes-com-nuance', 'Terminações com nuance', '거든요, 잖아요, 더라고요, 네요'],
          ['avancado/20-escrita-formal-e-proverbios', 'Escrita formal, sino-coreano e provérbios', '한다, 한자어, 속담'],
        ],
      },
      {
        nome: 'Fala natural',
        aulas: [
          ['avancado/21-cenas-de-serie', 'Cenas de série', '야, 헐, 말도 마, 그치?'],
        ],
      },
    ],
  },
  {
    id: 'japones',
    nome: 'Japonês',
    codigo: 'JP',
    lang: 'ja',
    niveis: 'N5 ao N1',
    saudacao: 'こんにちは!',
    resumo: 'Hiragana, katakana e kanji primeiro; depois, das partículas ao keigo.',
    quiz: { nome: 'Ganbatte! Quiz de japonês', chave: 'quiz-japones:v1', total: 100 },
    roda: { chave: 'roda-japones:v1', total: 73 },
    grupos: [
      {
        nome: 'Básico (N5)',
        aulas: [
          ['README', 'Como o japonês funciona', '私, です, ます'],
          ['basico/01-hiragana', 'Hiragana', 'ひらがな'],
          ['basico/02-katakana', 'Katakana', 'カタカナ'],
          ['basico/03-cumprimentos-e-desu', 'Cumprimentos e です', 'はじめまして, 〜です'],
          ['basico/04-particulas', 'Partículas', 'は, が, を, に, で, へ, と'],
          ['basico/05-verbos-masu', 'Verbos na forma ます', '食べます, 行きました'],
          ['basico/06-adjetivos', 'Adjetivos い e な', '高い, きれいな'],
          ['basico/07-existir-e-apontar', 'Existir e apontar', 'あります, います, これ, ここ'],
          ['basico/08-numeros-horas-contadores', 'Números, horas e contadores', '一, 三時半, 二つ'],
        ],
      },
      {
        nome: 'Pré-intermediário (N4)',
        aulas: [
          ['pre-intermediario/09-kanji', 'Kanji: como funciona e como estudar', '漢字'],
          ['pre-intermediario/10-forma-te', 'Forma て', '食べて, 食べています, 食べてください'],
          ['pre-intermediario/11-forma-simples', 'Forma simples', '食べる, 食べない, 食べた'],
          ['pre-intermediario/12-querer-poder-dever', 'Querer, poder e dever', '食べたい, 食べられる, 食べなければならない'],
          ['pre-intermediario/13-ligando-frases', 'Ligando frases', 'から, ので, けど, とき, たり'],
        ],
      },
      {
        nome: 'Intermediário (N3)',
        aulas: [
          ['intermediario/14-condicionais', 'Condicionais', 'と, ば, たら, なら'],
          ['intermediario/15-dar-receber-auxiliares', 'Dar, receber e auxiliares', 'あげる, くれる, もらう, てしまう'],
          ['intermediario/16-passiva-e-causativa', 'Passiva e causativa', '食べられる, 食べさせる, 食べさせられる'],
          ['intermediario/17-suposicao-e-citacao', 'Suposição e citação', 'と思う, と言う, そうだ, ようだ, らしい'],
        ],
      },
      {
        nome: 'Avançado (N2 e N1)',
        aulas: [
          ['avancado/18-keigo', 'Keigo: a linguagem de respeito', '敬語'],
          ['avancado/19-estruturas-avancadas', 'Estruturas avançadas', 'わけ, もの, こと, によって, ばかり'],
          ['avancado/20-escrita-formal-e-proverbios', 'Escrita formal, conectivos e provérbios', 'である, しかし, 四字熟語'],
        ],
      },
      {
        nome: 'Fala natural',
        aulas: [
          ['avancado/21-cenas-de-serie', 'Cenas de série', 'マジで, なんでもない, 〜じゃん'],
        ],
      },
    ],
  },
];
