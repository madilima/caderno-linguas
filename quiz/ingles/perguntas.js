/*
  Banco de perguntas do Quiz de Inglês (Hello, World!).

  Cada pergunta:
    id       identificador fixo (o progresso salvo usa esse id; não renumere)
    tema     chave de TEMAS
    frase    o enunciado; "___" marca a lacuna
    opcoes   4 alternativas; a primeira é a certa (o jogo embaralha)
    explica  explicação curta, mostrada depois da resposta

  As regras estão nas aulas de ingles/ (o número da aula aparece em TEMAS).
*/
export const TEMAS = {
  tobe: { nome: 'Verbo to be', aula: '01' },
  artigos: { nome: 'Artigos', aula: '02' },
  plural: { nome: 'Plural e demonstrativos', aula: '03' },
  possessivos: { nome: 'Possessivos', aula: '04' },
  numeros: { nome: 'Números, horas e datas', aula: '05' },
  presente: { nome: 'Presente simples', aula: '06' },
  thereis: { nome: 'There is e preposições', aula: '07' },
  continuo: { nome: 'Presente contínuo', aula: '08' },
  passado: { nome: 'Passado simples', aula: '09' },
  futuro: { nome: 'Futuro: will e going to', aula: '10' },
  comparativos: { nome: 'Comparativos e superlativos', aula: '11' },
  modais: { nome: 'Modais', aula: '12' },
  quantificadores: { nome: 'Some, any, much, many', aula: '13' },
  perfect: { nome: 'Present perfect', aula: '14' },
  condicionais: { nome: 'Condicionais', aula: '15' },
  passiva: { nome: 'Voz passiva', aula: '16' },
  phrasal: { nome: 'Phrasal verbs', aula: '17' },
  vocabulario: { nome: 'Vocabulário de programação', aula: '18' },
  documentacao: { nome: 'Documentação e erros', aula: '19' },
  commits: { nome: 'Commits, PRs e code review', aula: '20' },
  reunioes: { nome: 'Reuniões e entrevistas', aula: '21' },
  relativas: { nome: 'Orações relativas', aula: '22' },
  narrativa: { nome: 'Passado: was doing, had done', aula: '23' },
  wish: { nome: 'Wish e condicionais mistas', aula: '24' },
  indireto: { nome: 'Discurso indireto', aula: '25' },
  gerundio: { nome: 'Gerúndio ou infinitivo', aula: '26' },
  deducao: { nome: 'Modais de dedução', aula: '27' },
  futuroperfeito: { nome: 'Futuro contínuo e perfeito', aula: '28' },
  inversao: { nome: 'Inversão e ênfase', aula: '29' },
  participios: { nome: 'Particípios e passiva avançada', aula: '30' },
  conectivos: { nome: 'Conectivos e argumentação', aula: '31' },
  registro: { nome: 'Registro e suavização', aula: '32' },
  collocations: { nome: 'Collocations e expressões', aula: '33' },
  falsos: { nome: 'Falsos cognatos', aula: 'README' },
};

export const PERGUNTAS = [
  // ----- Verbo to be -----
  { id: 'be-1', tema: 'tobe', frase: 'I ___ 25 years old.', opcoes: ['am', 'have', 'is', 'are'], explica: 'Idade em inglês é com to be: I am 25. "I have 25 years" é português traduzido.' },
  { id: 'be-2', tema: 'tobe', frase: 'The tests ___ green.', opcoes: ['are', 'is', 'am', 'be'], explica: '"The tests" é plural (they): are.' },
  { id: 'be-3', tema: 'tobe', frase: '___ raining again.', opcoes: ["It's", 'Is', "It", 'Are'], explica: 'O sujeito nunca some em inglês: It is (It\'s) raining.' },
  { id: 'be-4', tema: 'tobe', frase: '—Are you ready? —Yes, ___.', opcoes: ['I am', "I'm", 'I are', 'am I'], explica: 'Resposta curta afirmativa não usa contração: Yes, I am.' },
  { id: 'be-5', tema: 'tobe', frase: 'Estou com fome.', opcoes: ["I'm hungry.", 'I have hungry.', "I'm with hunger.", 'I am with hungry.'], explica: 'Fome, sede, frio e calor usam to be: I\'m hungry / thirsty / cold.' },
  { id: 'be-6', tema: 'tobe', frase: 'She ___ a back-end developer.', opcoes: ["'s", "'re", 'have', 'are'], explica: 'He/she/it → is (contração \'s).' },
  { id: 'be-7', tema: 'tobe', frase: 'Qual é a negativa certa de "I am ready"?', opcoes: ["I'm not ready.", "I amn't ready.", "I don't ready.", "I'm no ready."], explica: 'Não existe "amn\'t": use I\'m not.' },

  // ----- Artigos -----
  { id: 'art-1', tema: 'artigos', frase: 'I got ___ error when I ran the script.', opcoes: ['an', 'a', 'the', '(nada)'], explica: '"Error" começa com som de vogal: an error.' },
  { id: 'art-2', tema: 'artigos', frase: 'Every request goes through ___ API gateway.', opcoes: ['an', 'a', 'one', '(nada)'], explica: 'A regra é pelo som: API se lê /ei-pi-ai/, som de vogal → an.' },
  { id: 'art-3', tema: 'artigos', frase: 'Each ___ has its own password.', opcoes: ['user', 'an user', 'users', 'the users'], explica: '"Each" pede singular sem artigo. E lembre: user começa com som /iú/, então seria "a user", não "an user".' },
  { id: 'art-4', tema: 'artigos', frase: '___ is short.', opcoes: ['Life', 'The life', 'A life', 'The Life'], explica: 'Falando em geral, sem artigo: Life is short.' },
  { id: 'art-5', tema: 'artigos', frase: 'She works as ___ data analyst.', opcoes: ['a', 'an', 'the', '(nada)'], explica: 'Profissão leva a/an: She is a data analyst.' },
  { id: 'art-6', tema: 'artigos', frase: 'The meeting lasted ___ hour.', opcoes: ['an', 'a', 'one the', '(nada)'], explica: 'O h de "hour" é mudo; o som começa com vogal: an hour.' },
  { id: 'art-7', tema: 'artigos', frase: 'I like ___ music, but I hate ___ noise in the office.', opcoes: ['(nada) / the', 'the / the', 'a / a', 'the / (nada)'], explica: 'Música em geral: sem artigo. O barulho específico do escritório: the.' },
  { id: 'art-8', tema: 'artigos', frase: 'I study ___ English twice ___ week.', opcoes: ['(nada) / a', 'the / a', 'the / the', '(nada) / the'], explica: 'Idiomas não levam artigo; "por semana" = a week.' },

  // ----- Plural e demonstrativos -----
  { id: 'pl-1', tema: 'plural', frase: 'Plural de "query":', opcoes: ['queries', 'querys', 'queryes', 'query'], explica: 'Consoante + y → ies: queries, libraries.' },
  { id: 'pl-2', tema: 'plural', frase: 'Plural de "branch":', opcoes: ['branches', 'branchs', 'branchies', 'branch'], explica: 'Terminou em ch, sh, s, x, z → + es.' },
  { id: 'pl-3', tema: 'plural', frase: 'Thanks for the ___!', opcoes: ['feedback', 'feedbacks', 'feedbackes', 'a feedback'], explica: 'Feedback é incontável: não tem plural nem a/an.' },
  { id: 'pl-4', tema: 'plural', frase: 'Many ___ use this library.', opcoes: ['people', 'peoples', 'persons people', 'person'], explica: 'Plural de person é people (e people já é plural).' },
  { id: 'pl-5', tema: 'plural', frase: '___ files here are temporary. (perto de mim)', opcoes: ['These', 'Those', 'This', 'That'], explica: 'Perto + plural: these.' },
  { id: 'pl-6', tema: 'plural', frase: 'I have two ___ meetings today.', opcoes: ['important', 'importants', 'importantes', 'importanties'], explica: 'Adjetivo não vai para o plural em inglês.' },
  { id: 'pl-7', tema: 'plural', frase: 'Ao telefone: "Oi, aqui é a Ana."', opcoes: ['Hi, this is Ana.', 'Hi, here is Ana.', "Hi, I'm here Ana.", 'Hi, that is Ana.'], explica: 'Para se apresentar ao telefone ou em chamada: This is Ana.' },

  // ----- Possessivos -----
  { id: 'pos-1', tema: 'possessivos', frase: 'Ana forgot ___ password.', opcoes: ['her', 'his', 'she', 'its'], explica: 'O possessivo concorda com o dono (Ana → her).' },
  { id: 'pos-2', tema: 'possessivos', frase: 'O carro do meu pai.', opcoes: ["My father's car", 'The car of my father', 'My father car', "My fathers' car"], explica: 'Genitivo: o dono vem primeiro + \'s.' },
  { id: 'pos-3', tema: 'possessivos', frase: 'The company changed ___ logo.', opcoes: ['its', "it's", 'his', 'their'], explica: 'Its = dele/dela (coisa). It\'s = it is.' },
  { id: 'pos-4', tema: 'possessivos', frase: 'Is this pen ___?', opcoes: ['yours', 'your', "your's", 'you'], explica: 'Sem substantivo depois, usa-se o pronome: yours, mine, hers.' },
  { id: 'pos-5', tema: 'possessivos', frase: 'The house of my parents (os dois):', opcoes: ["my parents' house", "my parent's house", "my parents's house", 'my parents house'], explica: 'Plural terminado em s ganha só o apóstrofo: parents\'.' },
  { id: 'pos-6', tema: 'possessivos', frase: '___ welcome!', opcoes: ["You're", 'Your', 'Yours', 'You'], explica: 'You\'re = you are. Your = seu.' },
  { id: 'pos-7', tema: 'possessivos', frase: '___ laptop is this? —It\'s Leo\'s.', opcoes: ['Whose', "Who's", 'Who', 'Which'], explica: 'Whose = de quem. Who\'s = who is.' },

  // ----- Números, horas e datas -----
  { id: 'num-1', tema: 'numeros', frase: 'Como se escreve 40?', opcoes: ['forty', 'fourty', 'fourteen', 'fourthy'], explica: 'Forty, sem u (apesar de four).' },
  { id: 'num-2', tema: 'numeros', frase: '3:45 (forma tradicional):', opcoes: ['a quarter to four', 'a quarter past three', 'a quarter to three', 'half past three'], explica: 'Passou da meia hora, conta o que falta: quarter to four.' },
  { id: 'num-3', tema: 'numeros', frase: 'Nos EUA, 03/04/2026 é:', opcoes: ['4 de março', '3 de abril', '3 de março', '4 de abril'], explica: 'Nos EUA o mês vem primeiro: March 4th.' },
  { id: 'num-4', tema: 'numeros', frase: 'The release is ___ Friday ___ 10 a.m.', opcoes: ['on / at', 'in / at', 'at / on', 'on / in'], explica: 'Dias: on. Horas: at.' },
  { id: 'num-5', tema: 'numeros', frase: '"1,500" em inglês é:', opcoes: ['mil e quinhentos', 'um vírgula cinco', 'quinze mil', 'cento e cinquenta'], explica: 'Em inglês a vírgula separa milhares e o ponto é decimal.' },
  { id: 'num-6', tema: 'numeros', frase: 'I was born ___ 1998.', opcoes: ['in', 'on', 'at', 'of'], explica: 'Anos, meses e estações: in.' },
  { id: 'num-7', tema: 'numeros', frase: 'Ordinal de 12:', opcoes: ['twelfth', 'twelveth', 'twelfeth', 'twelvth'], explica: 'Twelve → twelfth (o ve vira f).' },

  // ----- Presente simples -----
  { id: 'pre-1', tema: 'presente', frase: 'She ___ tests for every feature.', opcoes: ['writes', 'write', 'writing', 'is write'], explica: 'He/she/it: o verbo ganha -s.' },
  { id: 'pre-2', tema: 'presente', frase: 'He ___ like meetings.', opcoes: ["doesn't", "don't", 'not', "isn't"], explica: 'Negativa na 3ª pessoa: doesn\'t + verbo.' },
  { id: 'pre-3', tema: 'presente', frase: 'Does the script ___ every night?', opcoes: ['run', 'runs', 'running', 'ran'], explica: 'Depois de does, o verbo volta para a forma base: Does it run?' },
  { id: 'pre-4', tema: 'presente', frase: 'This method ___ the encoding.', opcoes: ['fixes', 'fixs', 'fix', 'fixies'], explica: 'Termina em x → + es: fixes.' },
  { id: 'pre-5', tema: 'presente', frase: 'O que essa função faz?', opcoes: ['What does this function do?', 'What this function does?', 'What do this function do?', 'What does this function does?'], explica: 'Pergunta: What + does + sujeito + verbo base.' },
  { id: 'pre-6', tema: 'presente', frase: 'Qual está certa?', opcoes: ['She is always late.', 'She always is late.', 'Always she is late.', 'She is late always.'], explica: 'Advérbio de frequência vem depois de to be.' },
  { id: 'pre-7', tema: 'presente', frase: 'My cat ___ me code.', opcoes: ['watches', 'watchs', 'watch', 'watchies'], explica: 'Termina em ch → + es.' },
  { id: 'pre-8', tema: 'presente', frase: 'She ___ two monitors.', opcoes: ['has', 'haves', 'have', 'is have'], explica: 'Have é irregular na 3ª pessoa: has.' },

  // ----- There is e preposições -----
  { id: 'th-1', tema: 'thereis', frase: '___ a problem in the code.', opcoes: ["There's", 'Have', 'Has', "It's have"], explica: 'Para "tem" no sentido de existir: there is.' },
  { id: 'th-2', tema: 'thereis', frase: '___ two open pull requests.', opcoes: ['There are', 'There is', 'Have', 'It has'], explica: 'Plural: there are.' },
  { id: 'th-3', tema: 'thereis', frase: '___ any questions?', opcoes: ['Are there', 'Is there', 'There are', 'Have'], explica: 'Pergunta: inverte → Are there...?' },
  { id: 'th-4', tema: 'thereis', frase: 'The bug is ___ line 42.', opcoes: ['on', 'in', 'at', 'of'], explica: 'Linha, página e superfície: on.' },
  { id: 'th-5', tema: 'thereis', frase: 'The config file is ___ the src folder.', opcoes: ['in', 'on', 'at', 'into'], explica: 'Dentro de pasta, arquivo, repositório: in.' },
  { id: 'th-6', tema: 'thereis', frase: "I'm ___ work right now.", opcoes: ['at', 'in', 'on', 'to'], explica: 'Expressões fixas: at work, at home.' },
  { id: 'th-7', tema: 'thereis', frase: 'I saw your post ___ LinkedIn.', opcoes: ['on', 'in', 'at', 'by'], explica: 'Plataformas e redes: on.' },

  // ----- Presente contínuo -----
  { id: 'con-1', tema: 'continuo', frase: "I can't talk now, I ___.", opcoes: ["'m driving", 'drive', 'driving', "'m drive"], explica: 'Agora, neste momento: to be + -ing.' },
  { id: 'con-2', tema: 'continuo', frase: '-ing de "commit":', opcoes: ['committing', 'commiting', 'commitng', 'commitying'], explica: 'Sílaba final forte com consoante-vogal-consoante: dobra o t.' },
  { id: 'con-3', tema: 'continuo', frase: '-ing de "write":', opcoes: ['writing', 'writting', 'writeing', 'writng'], explica: 'Tira o e mudo; um t só.' },
  { id: 'con-4', tema: 'continuo', frase: 'I ___ this error.', opcoes: ["don't understand", "'m not understanding", 'not understand', "'m not understand"], explica: 'Understand é verbo de estado: não vai para o contínuo.' },
  { id: 'con-5', tema: 'continuo', frase: 'Where ___ going?', opcoes: ['are you', 'you are', 'do you', 'you'], explica: 'Pergunta: o to be vem antes do sujeito.' },
  { id: 'con-6', tema: 'continuo', frase: 'Water ___ at 100 °C.', opcoes: ['boils', 'is boiling', 'boiling', 'boil'], explica: 'Fato geral: presente simples.' },
  { id: 'con-7', tema: 'continuo', frase: 'We ___ the database this week.', opcoes: ["'re migrating", 'migrate', 'migrates', "'re migrate"], explica: 'Período atual, temporário: presente contínuo.' },

  // ----- Passado simples -----
  { id: 'pas-1', tema: 'passado', frase: "I didn't ___ to the office yesterday.", opcoes: ['go', 'went', 'gone', 'going'], explica: 'Depois de didn\'t, o verbo volta para a forma base.' },
  { id: 'pas-2', tema: 'passado', frase: 'Did you ___ my message?', opcoes: ['see', 'saw', 'seen', 'sees'], explica: 'Did + verbo base: Did you see?' },
  { id: 'pas-3', tema: 'passado', frase: 'Passado de "build":', opcoes: ['built', 'builded', 'build', 'builted'], explica: 'Irregular: build → built.' },
  { id: 'pas-4', tema: 'passado', frase: 'Passado de "stop":', opcoes: ['stopped', 'stoped', 'stopt', 'stopping'], explica: 'Consoante-vogal-consoante: dobra o p.' },
  { id: 'pas-5', tema: 'passado', frase: 'Who ___ the build?', opcoes: ['broke', 'did break', 'breaked', 'did broke'], explica: 'Pergunta sobre o sujeito não usa did: Who broke...?' },
  { id: 'pas-6', tema: 'passado', frase: 'What ___?', opcoes: ['happened', 'did happen', 'did happened', 'happen'], explica: 'Mesmo caso: pergunta sobre o sujeito, sem did.' },
  { id: 'pas-7', tema: 'passado', frase: 'Comecei a programar há três anos.', opcoes: ['I started coding three years ago.', 'I started coding before three years.', 'I start coding three years ago.', 'I have started coding three years ago.'], explica: 'Há X tempo = X ago, com passado simples.' },
  { id: 'pas-8', tema: 'passado', frase: 'Como se pronuncia o -ed de "worked"?', opcoes: ['/t/ ("workt")', '/ɪd/ ("work-id")', '/d/ ("workd" com d forte)', 'não se pronuncia'], explica: 'Depois de som surdo (k, p, s, sh, ch) o -ed soa /t/. /ɪd/ só depois de t ou d.' },
  { id: 'pas-9', tema: 'passado', frase: 'The servers ___ down for two hours.', opcoes: ['were', 'was', 'did', 'are been'], explica: 'Plural no passado de to be: were.' },

  // ----- Futuro -----
  { id: 'fut-1', tema: 'futuro', frase: '—The build failed! —OK, I ___ check it.', opcoes: ["'ll", "'m going to", "'m", 'will to'], explica: 'Decisão na hora: will.' },
  { id: 'fut-2', tema: 'futuro', frase: 'I ___ start a master\'s degree next year. (já decidi)', opcoes: ["'m going to", "'ll", 'go', 'will to'], explica: 'Plano já decidido: going to.' },
  { id: 'fut-3', tema: 'futuro', frase: "I'll call you when I ___.", opcoes: ['finish', 'will finish', 'finished', "'ll finish"], explica: 'Depois de when, if, as soon as: presente, nunca will.' },
  { id: 'fut-4', tema: 'futuro', frase: 'Look at the disk usage! The server ___ crash.', opcoes: ["is going to", 'will to', 'goes', 'is going'], explica: 'Previsão com evidência agora: going to.' },
  { id: 'fut-5', tema: 'futuro', frase: 'She ___ present the demo.', opcoes: ['will', 'wills', 'will to', 'is will'], explica: 'Will + verbo base, igual para todas as pessoas.' },
  { id: 'fut-6', tema: 'futuro', frase: "We'll deploy as soon as the tests ___.", opcoes: ['pass', 'will pass', 'passed', 'passing'], explica: 'Oração de tempo (as soon as) fica no presente.' },
  { id: 'fut-7', tema: 'futuro', frase: 'Na fala, "going to" vira:', opcoes: ['gonna', 'wanna', 'gotta', 'goin'], explica: 'Gonna = going to. (Wanna = want to; gotta = have got to.)' },

  // ----- Comparativos e superlativos -----
  { id: 'cmp-1', tema: 'comparativos', frase: 'Go is ___ than Python.', opcoes: ['faster', 'more fast', 'fastest', 'more faster'], explica: 'Uma sílaba: + er. Nunca "more" junto com -er.' },
  { id: 'cmp-2', tema: 'comparativos', frase: 'This is ___ bug I\'ve ever seen.', opcoes: ['the worst', 'the baddest', 'the most bad', 'worse'], explica: 'Bad → worse → the worst.' },
  { id: 'cmp-3', tema: 'comparativos', frase: 'Postgres is ___ than our old setup.', opcoes: ['more reliable', 'reliabler', 'most reliable', 'more reliabler'], explica: 'Adjetivo longo: more + adjetivo.' },
  { id: 'cmp-4', tema: 'comparativos', frase: 'Python is ___ than Java.', opcoes: ['easier', 'more easy', 'easyer', 'more easier'], explica: 'Duas sílabas terminando em y: y → ier.' },
  { id: 'cmp-5', tema: 'comparativos', frase: "It's ___ faster now.", opcoes: ['much', 'very', 'more', 'most'], explica: 'Para intensificar comparativo: much / a lot / far. Nunca very.' },
  { id: 'cmp-6', tema: 'comparativos', frase: 'This laptop is ___ fast ___ mine.', opcoes: ['as / as', 'so / than', 'as / than', 'more / as'], explica: 'Igualdade: as ... as.' },
  { id: 'cmp-7', tema: 'comparativos', frase: 'The more you practice, ___.', opcoes: ['the better you get', 'better you get', 'the more good you get', 'you get the better'], explica: 'Quanto mais..., mais...: the + comparativo, the + comparativo.' },

  // ----- Modais -----
  { id: 'mod-1', tema: 'modais', frase: 'You ___ push to main. It\'s forbidden.', opcoes: ["mustn't", "don't have to", "needn't", "shouldn't have"], explica: 'Proibição: mustn\'t.' },
  { id: 'mod-2', tema: 'modais', frase: 'You ___ come to the meeting. It\'s optional.', opcoes: ["don't have to", "mustn't", "can't", "musn't"], explica: 'Sem obrigação: don\'t have to (não precisa).' },
  { id: 'mod-3', tema: 'modais', frase: 'She ___ speak three languages.', opcoes: ['can', 'cans', 'can to', 'is can'], explica: 'Modal não leva -s nem to.' },
  { id: 'mod-4', tema: 'modais', frase: '___ explain this function?', opcoes: ['Can you', 'Do you can', 'You can', 'Can you to'], explica: 'Pergunta com modal: sem do.' },
  { id: 'mod-5', tema: 'modais', frase: 'Yesterday I ___ work late.', opcoes: ['had to', 'must', 'have to', 'musted'], explica: 'Must não tem passado: use had to.' },
  { id: 'mod-6', tema: 'modais', frase: "It ___ be a DNS issue. I'm not sure.", opcoes: ['might', 'must to', 'should to', 'can to'], explica: 'Possibilidade incerta: might / may / could.' },
  { id: 'mod-7', tema: 'modais', frase: 'Pedido mais educado:', opcoes: ['Would you mind reviewing my PR?', 'Review my PR.', 'You review my PR?', 'Can you to review my PR?'], explica: 'Would you mind + -ing é o pedido mais formal.' },
  { id: 'mod-8', tema: 'modais', frase: 'Você deveria ter feito backup.', opcoes: ['You should have made a backup.', 'You should made a backup.', 'You must made a backup.', 'You should to have made a backup.'], explica: 'Crítica ao passado: should have + particípio.' },

  // ----- Quantificadores -----
  { id: 'qt-1', tema: 'quantificadores', frase: 'How ___ time do you need?', opcoes: ['much', 'many', 'lot', 'few'], explica: 'Time é incontável: how much.' },
  { id: 'qt-2', tema: 'quantificadores', frase: 'How ___ users signed up?', opcoes: ['many', 'much', 'lot of', 'little'], explica: 'Users é contável: how many.' },
  { id: 'qt-3', tema: 'quantificadores', frase: 'Do you have ___ questions?', opcoes: ['any', 'some', 'no', 'a'], explica: 'Pergunta comum: any.' },
  { id: 'qt-4', tema: 'quantificadores', frase: 'I need ___ advice.', opcoes: ['some', 'an', 'many', 'a few'], explica: 'Advice é incontável: some advice / a piece of advice.' },
  { id: 'qt-5', tema: 'quantificadores', frase: 'Qual está certa?', opcoes: ["I don't know anything.", "I don't know nothing.", "I know anything.", "I don't know something."], explica: 'Inglês não aceita dupla negação: don\'t + anything, ou know nothing.' },
  { id: 'qt-6', tema: 'quantificadores', frase: 'The new version has ___ bugs.', opcoes: ['fewer', 'less', 'little', 'much'], explica: 'Contável: fewer. Less é para incontável (less traffic).' },
  { id: 'qt-7', tema: 'quantificadores', frase: 'I have ___ minutes. What\'s up?', opcoes: ['a few', 'a little', 'much', 'few of'], explica: 'Alguns (contável, sentido positivo): a few.' },

  // ----- Present perfect -----
  { id: 'pp-1', tema: 'perfect', frase: 'I ___ here since 2020.', opcoes: ["'ve worked", 'work', 'worked', "'m working"], explica: 'Começou no passado e continua: present perfect + since.' },
  { id: 'pp-2', tema: 'perfect', frase: 'I ___ him yesterday.', opcoes: ['saw', 'have seen', 'have saw', 'seen'], explica: 'Tempo definido (yesterday): passado simples.' },
  { id: 'pp-3', tema: 'perfect', frase: '___ you ever used Docker?', opcoes: ['Have', 'Did', 'Do', 'Are'], explica: 'Experiência de vida: Have you ever...?' },
  { id: 'pp-4', tema: 'perfect', frase: "I've lived here ___ five years.", opcoes: ['for', 'since', 'during', 'ago'], explica: 'Período: for. Ponto inicial: since.' },
  { id: 'pp-5', tema: 'perfect', frase: 'Particípio de "write":', opcoes: ['written', 'wrote', 'writed', 'writen'], explica: 'Write → wrote → written (dois t).' },
  { id: 'pp-6', tema: 'perfect', frase: "I haven't reviewed it ___.", opcoes: ['yet', 'already', 'just', 'ever'], explica: 'Ainda não = negativa + yet, no fim.' },
  { id: 'pp-7', tema: 'perfect', frase: "I've ___ pushed the fix.", opcoes: ['just', 'yet', 'ago', 'since'], explica: 'Acabei de = have just + particípio.' },
  { id: 'pp-8', tema: 'perfect', frase: 'Particípio de "be":', opcoes: ['been', 'was', 'be', 'being'], explica: 'Be → was/were → been.' },

  // ----- Condicionais -----
  { id: 'cd-1', tema: 'condicionais', frase: 'If the tests ___, we\'ll deploy today.', opcoes: ['pass', 'will pass', 'passed', 'would pass'], explica: 'First conditional: if + presente, will + verbo.' },
  { id: 'cd-2', tema: 'condicionais', frase: 'If I ___ you, I\'d accept the offer.', opcoes: ['were', 'am', 'would be', 'will be'], explica: 'Conselho: If I were you...' },
  { id: 'cd-3', tema: 'condicionais', frase: 'If I had more time, I ___ Rust.', opcoes: ['would learn', 'will learn', 'learn', 'would learned'], explica: 'Second conditional: if + passado, would + verbo.' },
  { id: 'cd-4', tema: 'condicionais', frase: 'If I had known, I ___ you.', opcoes: ['would have helped', 'would help', 'will help', 'would helped'], explica: 'Third conditional: would have + particípio.' },
  { id: 'cd-5', tema: 'condicionais', frase: 'If you divide by zero, Python ___ an exception.', opcoes: ['raises', 'would raise', 'raised', 'will raised'], explica: 'Zero conditional (fato): presente nos dois lados.' },
  { id: 'cd-6', tema: 'condicionais', frase: '___ you hurry, you\'ll miss the meeting.', opcoes: ['Unless', 'If', 'When', 'Except'], explica: 'Unless = if not: a menos que você se apresse.' },
  { id: 'cd-7', tema: 'condicionais', frase: 'If we ___ it, we wouldn\'t have broken production.', opcoes: ['had tested', 'tested', 'have tested', 'would test'], explica: 'Third conditional: if + had + particípio.' },
  { id: 'cd-8', tema: 'condicionais', frase: 'If I ___ money, I would buy a new laptop.', opcoes: ['had', 'would have', 'have', 'will have'], explica: 'Nunca would na oração com if: if I had...' },

  // ----- Voz passiva -----
  { id: 'vp-1', tema: 'passiva', frase: 'The bug ___ yesterday.', opcoes: ['was fixed', 'fixed', 'was fix', 'is fixed'], explica: 'Passado na passiva: was/were + particípio.' },
  { id: 'vp-2', tema: 'passiva', frase: 'Your changes have ___.', opcoes: ['been saved', 'saved', 'be saved', 'being saved'], explica: 'Present perfect na passiva: have been + particípio.' },
  { id: 'vp-3', tema: 'passiva', frase: 'This method ___ in v3.', opcoes: ['will be removed', 'will removed', 'will be remove', 'is remove'], explica: 'Futuro na passiva: will be + particípio.' },
  { id: 'vp-4', tema: 'passiva', frase: 'The servers ___ right now.', opcoes: ['are being updated', 'are updated', 'being updated', 'are updating'], explica: 'Agora, na passiva: am/is/are being + particípio.' },
  { id: 'vp-5', tema: 'passiva', frase: 'Nasci em 1995.', opcoes: ['I was born in 1995.', 'I born in 1995.', 'I am born in 1995.', 'I borned in 1995.'], explica: 'Nascer em inglês é passiva: I was born.' },
  { id: 'vp-6', tema: 'passiva', frase: 'The password ___ changed.', opcoes: ['must be', 'must', 'must to be', 'must been'], explica: 'Modal na passiva: modal + be + particípio.' },
  { id: 'vp-7', tema: 'passiva', frase: 'This field is ___.', opcoes: ['required', 'require', 'requiring', 'requires'], explica: 'Mensagem típica de formulário: is required = é obrigatório.' },

  // ----- Phrasal verbs -----
  { id: 'ph-1', tema: 'phrasal', frase: 'The deploy broke everything. We need to ___.', opcoes: ['roll back', 'roll out', 'back up', 'set up'], explica: 'Roll back = reverter. Roll out = liberar aos poucos.' },
  { id: 'ph-2', tema: 'phrasal', frase: "I can't ___ why the test fails.", opcoes: ['figure out', 'give up', 'look after', 'put off'], explica: 'Figure out = entender, descobrir pensando.' },
  { id: 'ph-3', tema: 'phrasal', frase: 'We ___ disk space.', opcoes: ['ran out of', 'ran into', 'ran over', 'ran up'], explica: 'Run out of = ficar sem.' },
  { id: 'ph-4', tema: 'phrasal', frase: 'The TV is on. Can you ___?', opcoes: ['turn it off', 'turn off it', 'turn it of', 'off turn it'], explica: 'Com pronome, ele fica no meio: turn it off.' },
  { id: 'ph-5', tema: 'phrasal', frase: 'Faça login com seu e-mail.', opcoes: ['Log in with your email.', 'Login with your email.', 'Log on your email.', 'Make login with your email.'], explica: 'Verbo: log in (separado). Login junto é substantivo: the login page.' },
  { id: 'ph-6', tema: 'phrasal', frase: "I'll ___ the issue and get back to you.", opcoes: ['look into', 'look for', 'look like', 'look up to'], explica: 'Look into = investigar.' },
  { id: 'ph-7', tema: 'phrasal', frase: 'Can we ___ the meeting until Friday?', opcoes: ['put off', 'call off', 'put on', 'take off'], explica: 'Put off = adiar. Call off = cancelar.' },
  { id: 'ph-8', tema: 'phrasal', frase: 'She ___ a great solution.', opcoes: ['came up with', 'came across to', 'came in with', 'came over'], explica: 'Come up with = ter (uma ideia), propor.' },

  // ----- Vocabulário de programação -----
  { id: 'voc-1', tema: 'vocabulario', frase: '"Edge case" significa:', opcoes: ['caso de borda, situação extrema', 'caso de uso principal', 'erro de compilação', 'teste de integração'], explica: 'Edge case = situação no limite: lista vazia, número negativo, campo nulo.' },
  { id: 'voc-2', tema: 'vocabulario', frase: '"Workaround" significa:', opcoes: ['solução paliativa, gambiarra', 'hora extra', 'fluxo de trabalho', 'reunião de equipe'], explica: 'Workaround = contorna o problema sem resolvê-lo de vez.' },
  { id: 'voc-3', tema: 'vocabulario', frase: 'Como se chamam { }?', opcoes: ['curly braces', 'square brackets', 'parentheses', 'angle brackets'], explica: '{ } curly braces, [ ] square brackets, ( ) parentheses, < > angle brackets.' },
  { id: 'voc-4', tema: 'vocabulario', frase: 'Como se chama ";"?', opcoes: ['semicolon', 'colon', 'comma', 'dot'], explica: '; semicolon. : colon. , comma.' },
  { id: 'voc-5', tema: 'vocabulario', frase: 'The method ___ an exception if the input is empty.', opcoes: ['throws', 'launches', 'shoots', 'treats'], explica: 'Lançar exceção: throw (Java, JS) ou raise (Python).' },
  { id: 'voc-6', tema: 'vocabulario', frase: "Don't forget to ___ the error.", opcoes: ['handle', 'treat', 'manage up', 'deal'], explica: 'Tratar erro = handle. "Treat" é tratar uma pessoa ou doença.' },
  { id: 'voc-7', tema: 'vocabulario', frase: '"Deprecated" significa:', opcoes: ['obsoleto, vai ser removido', 'desvalorizado', 'com defeito', 'protegido'], explica: 'Deprecated = ainda funciona, mas não deve mais ser usado.' },
  { id: 'voc-8', tema: 'vocabulario', frase: 'Como se lê "x <= y"?', opcoes: ['x is less than or equal to y', 'x is lower equal y', 'x arrow y', 'x is smaller as y'], explica: '<= less than or equal to; >= greater than or equal to.' },

  // ----- Documentação e erros -----
  { id: 'doc-1', tema: 'documentacao', frase: '"If omitted, defaults to 30 seconds." significa:', opcoes: ['Se não for informado, o valor padrão é 30 s.', 'Se der erro, espera 30 s.', 'O mínimo é 30 s.', 'Depois de 30 s o valor é apagado.'], explica: 'Omitted = não informado; defaults to = o padrão é.' },
  { id: 'doc-2', tema: 'documentacao', frase: '"Breaking change" é:', opcoes: ['mudança que quebra compatibilidade', 'pausa no desenvolvimento', 'correção urgente', 'mudança só de estilo'], explica: 'Breaking change exige ajustar o código de quem usa.' },
  { id: 'doc-3', tema: 'documentacao', frase: '"Address already in use" quer dizer:', opcoes: ['a porta já está ocupada por outro processo', 'o e-mail já existe', 'o endereço é inválido', 'o servidor está sem internet'], explica: 'Outra coisa está escutando naquela porta.' },
  { id: 'doc-4', tema: 'documentacao', frase: '403 Forbidden significa:', opcoes: ['autenticado, mas sem permissão', 'não autenticado', 'página não encontrada', 'erro no servidor'], explica: '401 = não autenticado; 403 = sem permissão; 404 = não encontrado; 500 = erro no servidor.' },
  { id: 'doc-5', tema: 'documentacao', frase: '"e.g." significa:', opcoes: ['por exemplo', 'isto é', 'etcétera', 'veja abaixo'], explica: 'e.g. = por exemplo. i.e. = isto é.' },
  { id: 'doc-6', tema: 'documentacao', frase: 'No stack trace, onde o erro aconteceu?', opcoes: ['na primeira linha com "at"', 'na última linha', 'na linha "Caused by"', 'em nenhuma: só no log'], explica: 'A linha "at" de cima é onde quebrou; as de baixo são quem chamou.' },
  { id: 'doc-7', tema: 'documentacao', frase: '"As of version 4.0, this option has been removed." significa:', opcoes: ['A partir da 4.0, a opção não existe mais.', 'Até a 4.0, a opção existia só em beta.', 'A opção será removida na 4.0.', 'A opção foi movida para a 4.0.'], explica: 'As of = a partir de; has been removed = foi removida.' },

  // ----- Commits, PRs e code review -----
  { id: 'cm-1', tema: 'commits', frase: 'Melhor mensagem de commit:', opcoes: ['Fix null check in user service', 'Fixed bug', 'fixing stuff.', 'I fixed the null check'], explica: 'Imperativo, curta, maiúscula e sem ponto final.' },
  { id: 'cm-2', tema: 'commits', frase: 'Prefixo para "atualizar a versão de uma dependência":', opcoes: ['chore', 'feat', 'fix', 'docs'], explica: 'Manutenção (dependências, build, config): chore.' },
  { id: 'cm-3', tema: 'commits', frase: '"LGTM" significa:', opcoes: ['Looks good to me — aprovado', 'Let\'s get the meeting', 'Last good tested merge', 'Leave General To Me'], explica: 'LGTM é o "pode subir" do code review.' },
  { id: 'cm-4', tema: 'commits', frase: '"Nit:" no começo de um comentário indica:', opcoes: ['detalhe pequeno e opcional', 'erro grave', 'pergunta para o autor', 'algo já corrigido'], explica: 'Nit (nitpick) = detalhe que não impede o merge.' },
  { id: 'cm-5', tema: 'commits', frase: 'Comentário mais gentil num review:', opcoes: ['Could we extract this into a function? It would be easier to test.', 'This is wrong.', 'Change this.', 'Why did you do this?'], explica: 'Sugira em forma de pergunta e explique o motivo.' },
  { id: 'cm-6', tema: 'commits', frase: 'Respondendo a quem achou um bug no seu PR:', opcoes: ['Good catch! Fixed.', 'Good fish! Fixed.', 'Nice try.', 'Well catched!'], explica: 'Good catch = bem observado.' },
  { id: 'cm-7', tema: 'commits', frase: 'Para fechar a issue 42 ao fazer o merge, escreva no PR:', opcoes: ['Closes #42', 'Closed by 42', 'Finish 42', 'Close the 42'], explica: 'Closes / Fixes #42 fecham a issue automaticamente no GitHub.' },

  // ----- Reuniões e entrevistas -----
  { id: 're-1', tema: 'reunioes', frase: 'Na daily: "Estou bloqueada esperando as credenciais."', opcoes: ["I'm blocked waiting for the credentials.", "I'm stuck of the credentials.", 'I have a block in the credentials.', "I'm blocking the credentials."], explica: 'Blocked by / waiting for = impedimento.' },
  { id: 're-2', tema: 'reunioes', frase: 'Na chamada, a pessoa está sem som. Você diz:', opcoes: ["You're on mute.", "You're muted on.", 'You are in mute.', "You're without sound."], explica: 'On mute = no mudo.' },
  { id: 're-3', tema: 'reunioes', frase: 'Não entendeu. Forma educada:', opcoes: ['Sorry, could you repeat that?', 'Repeat.', 'What?', 'Again.'], explica: 'Pedir para repetir é normal — de forma educada.' },
  { id: 're-4', tema: 'reunioes', frase: 'Trabalho na empresa desde 2023.', opcoes: ["I've been at the company since 2023.", "I'm in the company since 2023.", 'I work in the company since 2023.', 'I am working at the company since 2023.'], explica: 'Desde + ainda trabalho: present perfect.' },
  { id: 're-5', tema: 'reunioes', frase: 'Sou formada em Ciência da Computação.', opcoes: ['I have a degree in Computer Science.', "I'm formed in Computer Science.", "I'm graduated of Computer Science.", 'I formed Computer Science.'], explica: '"Formed" é falso amigo aqui: have a degree in / graduated in.' },
  { id: 're-6', tema: 'reunioes', frase: 'Encerrando um e-mail:', opcoes: ['Let me know if you have any questions.', 'Any doubt, call me.', 'Waiting your answer.', 'I stay to your disposition.'], explica: 'As outras são português traduzido ao pé da letra.' },
  { id: 're-7', tema: 'reunioes', frase: 'Na entrevista técnica: "Deixa eu explicar minha solução."', opcoes: ['Let me walk you through my solution.', 'Let me explain you my solution.', 'Leave me explain my solution.', 'Let me to explain my solution.'], explica: 'Walk someone through = explicar passo a passo. Explain não aceita "explain you".' },

  // ----- Orações relativas (B2) -----
  { id: 'rel-1', tema: 'relativas', frase: 'The developer ___ fixed the bug is on vacation.', opcoes: ['who', 'which', 'whose', 'what'], explica: 'Pessoa como sujeito: who (ou that).' },
  { id: 'rel-2', tema: 'relativas', frase: 'I work with a designer ___ portfolio is amazing.', opcoes: ['whose', 'who', "who's", 'that'], explica: 'Whose = cujo, cuja. Who\'s = who is.' },
  { id: 'rel-3', tema: 'relativas', frase: 'My laptop, ___ is only a year old, has stopped working.', opcoes: ['which', 'that', 'what', 'who'], explica: 'Informação extra entre vírgulas não aceita that: use which.' },
  { id: 'rel-4', tema: 'relativas', frase: 'Em qual frase o "that" pode sair?', opcoes: ['The book that I bought is good.', 'The book that won the prize is good.', 'The script that runs at night failed.', 'The person that called is my boss.'], explica: 'O pronome só pode sair quando é objeto, ou seja, quando vem um sujeito depois dele (I bought).' },
  { id: 'rel-5', tema: 'relativas', frase: 'The tests passed on the first try, ___ surprised everyone.', opcoes: ['which', 'what', 'that', 'it'], explica: 'Para retomar a frase inteira ("o que"), use vírgula + which.' },
  { id: 'rel-6', tema: 'relativas', frase: 'Qual está certa?', opcoes: ['The movie we watched was great.', 'The movie that we watched it was great.', 'The movie which we watched it was great.', 'The movie what we watched was great.'], explica: 'O pronome relativo já é o objeto: não repita com it.' },
  { id: 'rel-7', tema: 'relativas', frase: 'Versão formal de "the project I\'m working on":', opcoes: ["the project on which I'm working", "the project on that I'm working", "the project on what I'm working", "the project which on I'm working"], explica: 'Depois de preposição vem which (coisas) ou whom (pessoas), nunca that.' },
  { id: 'rel-8', tema: 'relativas', frase: '___ I need is more time.', opcoes: ['What', 'That', 'Which', 'The what'], explica: 'What = "aquilo que", sem nada antes.' },

  // ----- Contando histórias no passado (B2) -----
  { id: 'nar-1', tema: 'narrativa', frase: 'I ___ lunch when the server crashed.', opcoes: ['was having', 'had', 'have had', 'am having'], explica: 'Ação longa em andamento, interrompida por outra: past continuous.' },
  { id: 'nar-2', tema: 'narrativa', frase: 'When I arrived, the meeting ___, so I missed the beginning.', opcoes: ['had already started', 'has already started', 'already starts', 'was already start'], explica: 'O "passado do passado": had + particípio.' },
  { id: 'nar-3', tema: 'narrativa', frase: 'Eu morava em Recife (não moro mais).', opcoes: ['I used to live in Recife.', 'I use to live in Recife.', 'I would live in Recife.', 'I was used to live in Recife.'], explica: 'Estado passado que acabou: used to. Would só serve para hábitos (ações).' },
  { id: 'nar-4', tema: 'narrativa', frase: "She's a nurse, so she's used ___ at night.", opcoes: ['to working', 'to work', 'working', 'work'], explica: 'Be used to (estar acostumado a) + -ing.' },
  { id: 'nar-5', tema: 'narrativa', frase: 'Did you ___ play any sports as a child?', opcoes: ['use to', 'used to', 'using to', 'be used to'], explica: 'Com did, o d some: Did you use to...?' },
  { id: 'nar-6', tema: 'narrativa', frase: 'They ___ for two hours when the bus finally came.', opcoes: ['had been waiting', 'have been waiting', 'are waiting', 'have waited'], explica: 'Duração até um ponto do passado: had been + -ing.' },
  { id: 'nar-7', tema: 'narrativa', frase: '"When she arrived, we had left." O que aconteceu?', opcoes: ['Saímos antes de ela chegar.', 'Saímos assim que ela chegou.', 'Ela chegou e saiu conosco.', 'Ela saiu antes de nós.'], explica: 'Had left aconteceu antes de arrived. Com "we left", teríamos saído depois.' },
  { id: 'nar-8', tema: 'narrativa', frase: 'Eu costumo correr às segundas.', opcoes: ['I usually run on Mondays.', 'I use to run on Mondays.', 'I used to run on Mondays.', "I'm used to run on Mondays."], explica: 'Hábito do presente: usually. Used to só fala do passado.' },

  // ----- Wish e condicionais mistas (B2) -----
  { id: 'wi-1', tema: 'wish', frase: 'I wish I ___ more free time these days.', opcoes: ['had', 'have', 'will have', 'would have'], explica: 'Lamentar o presente: wish + passado simples.' },
  { id: 'wi-2', tema: 'wish', frase: 'I failed the exam. I wish I ___ harder.', opcoes: ['had studied', 'studied', 'have studied', 'would study'], explica: 'Lamentar o passado: wish + had + particípio.' },
  { id: 'wi-3', tema: 'wish', frase: 'I ___ you get the job!', opcoes: ['hope', 'wish', 'want', 'would'], explica: 'É possível e você torce por isso: hope. Wish é para o irreal.' },
  { id: 'wi-4', tema: 'wish', frase: 'If I had taken that job, I ___ in Berlin now.', opcoes: ['would be living', 'would have lived', 'will live', 'had lived'], explica: 'Condicional mista: causa no passado, consequência agora (would + verbo).' },
  { id: 'wi-5', tema: 'wish', frase: "It's time we ___ this library. It's five years old.", opcoes: ['updated', 'update', 'will update', 'to update'], explica: "It's time + sujeito + passado." },
  { id: 'wi-6', tema: 'wish', frase: "I'd rather you ___ anyone about this.", opcoes: ["didn't tell", "don't tell", 'not tell', "won't tell"], explica: "I'd rather + outra pessoa + passado." },
  { id: 'wi-7', tema: 'wish', frase: 'Take an umbrella ___ it rains.', opcoes: ['in case', 'unless', 'as long as', 'otherwise'], explica: 'In case = para o caso de, por precaução.' },
  { id: 'wi-8', tema: 'wish', frase: 'É melhor você fazer backup (aviso).', opcoes: ["You'd better back it up.", 'You better to back it up.', "You'd better to back it up.", "You're better back it up."], explica: "Had better + verbo sem to: You'd better back it up." },

  // ----- Discurso indireto (B2) -----
  { id: 'ind-1', tema: 'indireto', frase: '"I am busy." → She said she ___ busy.', opcoes: ['was', 'is being', 'has been', 'be'], explica: 'O tempo recua um passo: am → was.' },
  { id: 'ind-2', tema: 'indireto', frase: 'He ___ me that the build was broken.', opcoes: ['told', 'said', 'spoke', 'explained'], explica: 'Tell exige a pessoa logo depois: told me. Say, não.' },
  { id: 'ind-3', tema: 'indireto', frase: 'Could you tell me where ___?', opcoes: ['the documentation is', 'is the documentation', 'does the documentation is', 'the documentation does'], explica: 'Pergunta dentro de outra frase tem ordem de afirmação.' },
  { id: 'ind-4', tema: 'indireto', frase: '"Do you use Docker?" → She asked me ___ Docker.', opcoes: ['if I used', 'did I use', 'that I used', 'if did I use'], explica: 'Pergunta de sim ou não: if / whether + ordem de afirmação.' },
  { id: 'ind-5', tema: 'indireto', frase: `"Don't touch the database!" → She told us ___ the database.`, opcoes: ['not to touch', "don't touch", 'to not touching', "that don't touch"], explica: 'Ordem negativa: told + pessoa + not to + verbo.' },
  { id: 'ind-6', tema: 'indireto', frase: 'He suggested ___ a cache.', opcoes: ['using', 'to use', 'me to use', 'use to'], explica: 'Suggest + -ing.' },
  { id: 'ind-7', tema: 'indireto', frase: '"I will call you tomorrow." → Na semana passada, he said he ___.', opcoes: ['would call me the next day', 'will call me tomorrow', 'would call me tomorrow', 'called me the next day'], explica: 'Will → would; tomorrow → the next day, porque o dia já passou.' },
  { id: 'ind-8', tema: 'indireto', frase: 'Me explica isso?', opcoes: ['Can you explain this to me?', 'Can you explain me this?', 'Can you explain to me about this it?', 'Can you explain for me this?'], explica: 'Explain something to someone, nunca "explain me".' },

  // ----- Gerúndio ou infinitivo (B2) -----
  { id: 'ger-1', tema: 'gerundio', frase: 'I look forward to ___ from you.', opcoes: ['hearing', 'hear', 'heard', 'be hearing'], explica: 'Aqui to é preposição, então vem -ing.' },
  { id: 'ger-2', tema: 'gerundio', frase: 'We decided ___ the app in TypeScript.', opcoes: ['to rewrite', 'rewriting', 'rewrite', 'for rewrite'], explica: 'Decide + to + verbo.' },
  { id: 'ger-3', tema: 'gerundio', frase: 'Try to avoid ___ global variables.', opcoes: ['using', 'to use', 'use', 'to using'], explica: 'Avoid + -ing.' },
  { id: 'ger-4', tema: 'gerundio', frase: '"He stopped to smoke" significa:', opcoes: ['Parou o que fazia para fumar.', 'Parou de fumar.', 'Quase fumou.', 'Nunca fumou.'], explica: 'Stop to do = parar para fazer. Parar de fumar = stop smoking.' },
  { id: 'ger-5', tema: 'gerundio', frase: 'My boss wants ___ on Saturday.', opcoes: ['me to work', 'that I work', 'I work', 'me working to'], explica: 'Want + pessoa + to + verbo.' },
  { id: 'ger-6', tema: 'gerundio', frase: 'I opened the logs ___ the error.', opcoes: ['to find', 'for find', 'for to find', 'finding for'], explica: 'Finalidade ("para"): to + verbo.' },
  { id: 'ger-7', tema: 'gerundio', frase: 'Thanks for ___ me.', opcoes: ['helping', 'help', 'to help', 'helped'], explica: 'Depois de preposição, sempre -ing.' },
  { id: 'ger-8', tema: 'gerundio', frase: 'Remember ___ the door when you leave.', opcoes: ['to lock', 'locking', 'lock', 'locked'], explica: 'Lembrar de fazer: remember to do. Remember doing = lembrar do que já fez.' },

  // ----- Modais de dedução (B2) -----
  { id: 'ded-1', tema: 'deducao', frase: "She's not answering and her calendar is full. She ___ in a meeting.", opcoes: ['must be', "can't be", 'must to be', 'should have'], explica: 'Quase certeza que sim: must be.' },
  { id: 'ded-2', tema: 'deducao', frase: "That ___ Leo. He's in Japan this week.", opcoes: ["can't be", "mustn't be", 'must be', "needn't be"], explica: "Quase certeza que não: can't be. Mustn't é proibição." },
  { id: 'ded-3', tema: 'deducao', frase: 'Production is down again. We ___ more tests before the release.', opcoes: ['should have written', 'should wrote', 'must have written', 'should has written'], explica: 'Crítica ao que não foi feito: should have + particípio.' },
  { id: 'ded-4', tema: 'deducao', frase: 'The street is wet. It ___ last night.', opcoes: ['must have rained', 'must rained', 'should have rained', 'must has rained'], explica: 'Dedução sobre o passado: must have + particípio.' },
  { id: 'ded-5', tema: 'deducao', frase: "I'm not sure where my keys are. I ___ them at the office.", opcoes: ['might have left', 'might left', "can't have left", 'must to leave'], explica: 'Talvez, no passado: might have + particípio.' },
  { id: 'ded-6', tema: 'deducao', frase: 'Relatando um bug: "O botão deveria salvar o formulário."', opcoes: ['The button is supposed to save the form.', 'The button is suppose save the form.', 'The button must have saved the form.', 'The button had better save the form.'], explica: 'Be supposed to = era para, deveria.' },
  { id: 'ded-7', tema: 'deducao', frase: "I shouldn't have deleted that file. Isso quer dizer que:", opcoes: ['apaguei e me arrependi', 'não apaguei o arquivo', 'não posso apagar o arquivo', 'talvez eu tenha apagado'], explica: "Shouldn't have + particípio: foi feito, e não devia." },
  { id: 'ded-8', tema: 'deducao', frase: 'Qual está escrita corretamente?', opcoes: ['You should have told me.', 'You should of told me.', 'You should have tell me.', 'You should had told me.'], explica: "Should've soa como \"should of\", mas a escrita certa é should have + particípio." },

  // ----- Futuro contínuo e perfeito (B2) -----
  { id: 'fp-1', tema: 'futuroperfeito', frase: "Don't call at 9. We ___ dinner.", opcoes: ["'ll be having", "'ll have had", 'have had', 'had'], explica: 'Ação em andamento em um momento futuro: will be + -ing.' },
  { id: 'fp-2', tema: 'futuroperfeito', frase: 'By Friday, I ___ the report. You can read it over the weekend.', opcoes: ['will have finished', 'will be finishing', 'have finished', 'will have finish'], explica: 'Pronto antes de um prazo: will have + particípio.' },
  { id: 'fp-3', tema: 'futuroperfeito', frase: 'Please send me the file ___ Friday. (prazo)', opcoes: ['by', 'until', 'since', 'for'], explica: 'By = prazo. Until = duração (até lá, continua).' },
  { id: 'fp-4', tema: 'futuroperfeito', frase: "I'll be on vacation ___ Monday, so I can't reply before then.", opcoes: ['until', 'by', 'since', 'in'], explica: 'Situação que continua até um ponto: until.' },
  { id: 'fp-5', tema: 'futuroperfeito', frase: "By the time you ___, I'll have left.", opcoes: ['arrive', 'will arrive', 'arrived', 'will have arrived'], explica: 'Depois de by the time e when, o verbo fica no presente.' },
  { id: 'fp-6', tema: 'futuroperfeito', frase: 'A reunião está prestes a começar.', opcoes: ['The meeting is about to start.', 'The meeting is around to start.', 'The meeting is about starting to.', 'The meeting is near to starting.'], explica: 'Be about to + verbo = estar prestes a.' },
  { id: 'fp-7', tema: 'futuroperfeito', frase: 'Eu ia te ligar, mas esqueci.', opcoes: ['I was going to call you, but I forgot.', 'I would going to call you, but I forgot.', 'I went to call you, but I forgot.', 'I will call you, but I forgot.'], explica: 'Plano que não aconteceu: was going to.' },
  { id: 'fp-8', tema: 'futuroperfeito', frase: 'In May, she ___ here for ten years.', opcoes: ['will have been working', 'will be working', 'is working', 'has been working'], explica: 'Duração até um ponto do futuro: will have been + -ing.' },

  // ----- Inversão e ênfase (C1) -----
  { id: 'inv-1', tema: 'inversao', frase: 'Never ___ such clean code.', opcoes: ['have I seen', 'I have seen', 'I saw', 'have seen I'], explica: 'Never no começo pede inversão: auxiliar + sujeito.' },
  { id: 'inv-2', tema: 'inversao', frase: 'Not only ___, but it also deleted the logs.', opcoes: ['did it fail', 'it failed', 'it did fail', 'did it failed'], explica: 'Not only + did + sujeito + verbo na forma base.' },
  { id: 'inv-3', tema: 'inversao', frase: '___ any questions, please let me know.', opcoes: ['Should you have', 'You should have', 'If you should to have', 'Had you have'], explica: 'Condicional formal sem if: Should you have... = If you have...' },
  { id: 'inv-4', tema: 'inversao', frase: '"Had I known, I would have called" é o mesmo que:', opcoes: ['If I had known, I would have called.', 'If I know, I will call.', 'I knew, so I called.', 'Because I knew, I called.'], explica: 'A inversão com had substitui if I had...' },
  { id: 'inv-5', tema: 'inversao', frase: 'Only when I read the logs ___ the problem.', opcoes: ['did I understand', 'I understood', 'I did understand', 'understood I'], explica: 'Com only when, a inversão fica na oração principal.' },
  { id: 'inv-6', tema: 'inversao', frase: 'Foi a Ana que corrigiu o bug.', opcoes: ['It was Ana who fixed the bug.', 'Was Ana who fixed the bug.', 'Ana it was that fixed the bug.', 'It was Ana which fixed the bug.'], explica: 'Cleft sentence: It was + pessoa + who/that. O it é obrigatório.' },
  { id: 'inv-7', tema: 'inversao', frase: '—You never sent the file! —I ___ it. Check your spam folder.', opcoes: ['did send', 'do sent', 'did sent', 'was send'], explica: 'Do/does/did + verbo na forma base dá ênfase: mandei, sim.' },
  { id: 'inv-8', tema: 'inversao', frase: 'No sooner had we deployed ___ the site went down.', opcoes: ['than', 'when', 'that', 'then'], explica: 'No sooner... than. Já hardly combina com when.' },

  // ----- Particípios e passiva avançada (C1) -----
  { id: 'par-1', tema: 'participios', frase: '___ in Rust, the tool is very fast.', opcoes: ['Written', 'Writing', 'Having written', 'Wrote'], explica: 'Sentido passivo (foi escrita): particípio.' },
  { id: 'par-2', tema: 'participios', frase: '___ the tests, she opened the pull request.', opcoes: ['Having finished', 'Having finish', 'Finished', 'Have finished'], explica: 'Ação anterior do mesmo sujeito: having + particípio.' },
  { id: 'par-3', tema: 'participios', frase: '"a file that contains the settings", mais curto:', opcoes: ['a file containing the settings', 'a file contained the settings', 'a file contains the settings', 'a file to containing the settings'], explica: 'Relativa ativa encurtada: -ing.' },
  { id: 'par-4', tema: 'participios', frase: 'The data ___ in 2024 shows a clear trend.', opcoes: ['collected', 'collecting', 'was collected', 'that collected'], explica: 'Relativa passiva encurtada: the data (that was) collected.' },
  { id: 'par-5', tema: 'participios', frase: 'The hackers are believed ___ the data last week.', opcoes: ['to have stolen', 'to steal', 'that stole', 'having stole'], explica: 'Fato anterior: are believed + to have + particípio.' },
  { id: 'par-6', tema: 'participios', frase: 'Qual frase tem o particípio "solto" (errado)?', opcoes: ['Walking to work, the rain started.', 'Walking to work, I saw an accident.', 'Walking to work, she called her mom.', 'Walking to work, we got wet.'], explica: 'O sujeito escondido tem de ser o da oração principal, e a chuva não anda.' },
  { id: 'par-7', tema: 'participios', frase: 'I hate ___ during meetings.', opcoes: ['being interrupted', 'be interrupted', 'being interrupting', 'been interrupted'], explica: 'Hate + -ing na passiva: being + particípio.' },
  { id: 'par-8', tema: 'participios', frase: 'O arquivo parece ter sido apagado.', opcoes: ['The file seems to have been deleted.', 'The file seems to have deleted.', 'The file seems that was deleted.', 'The file seems having deleted.'], explica: 'Passiva anterior: to have been + particípio.' },

  // ----- Conectivos e argumentação (C1) -----
  { id: 'cn-1', tema: 'conectivos', frase: '___ the delay, we finished on time.', opcoes: ['Despite', 'Although', 'Despite of', 'However'], explica: 'Despite + substantivo, sem of. Although pede sujeito + verbo.' },
  { id: 'cn-2', tema: 'conectivos', frase: '___ it was late, we kept working.', opcoes: ['Although', 'Despite', 'In spite of', 'Nevertheless'], explica: 'Although + sujeito + verbo.' },
  { id: 'cn-3', tema: 'conectivos', frase: 'Qual está pontuada corretamente?', opcoes: ["It's risky; however, it might work.", "It's risky, however, it might work.", "It's risky however it might work.", "It's risky, however it might work."], explica: 'However liga duas frases com ponto ou ponto e vírgula antes, e vírgula depois.' },
  { id: 'cn-4', tema: 'conectivos', frase: 'The flight was canceled ___ a storm.', opcoes: ['due to', 'because', 'since', 'although'], explica: 'Antes de substantivo: due to / because of. Because pede uma frase.' },
  { id: 'cn-5', tema: 'conectivos', frase: 'Por outro lado, o suporte é limitado.', opcoes: ['On the other hand, support is limited.', 'In the other hand, support is limited.', 'By the other side, support is limited.', 'For other side, support is limited.'], explica: 'A expressão fixa é on the other hand.' },
  { id: 'cn-6', tema: 'conectivos', frase: 'She prefers Python, ___ he prefers Java.', opcoes: ['whereas', 'despite', 'therefore', 'due to'], explica: 'Whereas contrasta dois fatos: "enquanto", "ao passo que".' },
  { id: 'cn-7', tema: 'conectivos', frase: 'Write it down ___ you don\'t forget.', opcoes: ['so that', 'in order to', 'so as to', 'due to'], explica: 'Finalidade + sujeito e verbo: so that. In order to pede só o verbo.' },
  { id: 'cn-8', tema: 'conectivos', frase: '"Admittedly, the migration takes time." Quem escreve está:', opcoes: ['reconhecendo um ponto contrário', 'dando um exemplo', 'concluindo o texto', 'negando o problema'], explica: 'Admittedly = é verdade que, admito que. Em geral vem um "that said" depois.' },

  // ----- Registro e suavização (C1) -----
  { id: 'reg-1', tema: 'registro', frase: 'Qual é o pedido mais educado?', opcoes: ['I was wondering if you could help me.', 'I want you to help me.', 'Help me, please.', 'Can you help me?'], explica: 'O passado cria distância e suaviza: I was wondering if you could...' },
  { id: 'reg-2', tema: 'registro', frase: '—Would you mind closing the window? Você aceita dizendo:', opcoes: ['No, not at all.', 'Yes, I would.', 'Yes, I mind.', 'No, I will not.'], explica: 'A pergunta é "você se importaria?". Aceitar é dizer que não se importa.' },
  { id: 'reg-3', tema: 'registro', frase: 'Would you mind ___ that?', opcoes: ['repeating', 'to repeat', 'repeat', 'repeated to'], explica: 'Mind + -ing.' },
  { id: 'reg-4', tema: 'registro', frase: 'Qual conclusão é a mais cautelosa?', opcoes: ['The data suggests that users may prefer dark mode.', 'The data proves that users prefer dark mode.', 'All users prefer dark mode.', 'Users definitely prefer dark mode.'], explica: 'Suggest + may não afirmam mais do que os dados mostram.' },
  { id: 'reg-5', tema: 'registro', frase: 'Versão formal de "ask for more information":', opcoes: ['request further information', 'get more info', 'want more stuff', 'find out more things'], explica: 'Ask for → request; more → further.' },
  { id: 'reg-6', tema: 'registro', frase: 'Jeito educado de discordar em uma reunião:', opcoes: ["I'm not sure I agree. Could it be slow?", "You're wrong. It's slow.", 'I am not agree with you.', "That's a bad idea."], explica: 'Suavize e explique o motivo. E é "I don\'t agree", nunca "I am not agree".' },
  { id: 'reg-7', tema: 'registro', frase: '___, the issue is still open. (até onde eu sei)', opcoes: ['As far as I know', 'Until where I know', 'As long as I know', 'So far I know'], explica: 'Expressão fixa: as far as I know (AFAIK).' },
  { id: 'reg-8', tema: 'registro', frase: 'If a user forgets ___ password, they can reset it.', opcoes: ['their', 'its', 'your', 'theirs'], explica: 'They/their no singular, para uma pessoa sem gênero definido.' },

  // ----- Collocations e expressões (C1) -----
  { id: 'col-1', tema: 'collocations', frase: 'We need to ___ a decision today.', opcoes: ['make', 'do', 'have', 'put'], explica: 'Make a decision, e não "do".' },
  { id: 'col-2', tema: 'collocations', frase: 'Posso fazer uma pergunta?', opcoes: ['Can I ask a question?', 'Can I make a question?', 'Can I do a question?', 'Can I put a question to ask?'], explica: 'Ask a question. "Make a question" é português traduzido.' },
  { id: 'col-3', tema: 'collocations', frase: "Be careful: the ___ rain made the road dangerous.", opcoes: ['heavy', 'strong', 'hard', 'big'], explica: 'Chuva forte = heavy rain. Strong combina com coffee, wind, accent.' },
  { id: 'col-4', tema: 'collocations', frase: 'We worked all weekend to ___ the deadline.', opcoes: ['meet', 'do', 'catch', 'reach to'], explica: 'Cumprir um prazo = meet a deadline. Perder = miss.' },
  { id: 'col-5', tema: 'collocations', frase: '"Keep me in the loop" significa:', opcoes: ['me mantenha informado', 'me deixe em paz', 'repita o processo', 'me espere na entrada'], explica: 'In the loop = por dentro do que está acontecendo.' },
  { id: 'col-6', tema: 'collocations', frase: 'The price depends ___ the size.', opcoes: ['on', 'of', 'from', 'in'], explica: 'Depend on. "Depend of" é português traduzido.' },
  { id: 'col-7', tema: 'collocations', frase: '"We\'re back to square one" significa:', opcoes: ['voltamos à estaca zero', 'voltamos ao escritório', 'ficamos em primeiro lugar', 'fechamos o acordo'], explica: 'Back to square one = começar tudo de novo.' },
  { id: 'col-8', tema: 'collocations', frase: 'Você tem razão.', opcoes: ["You're right.", 'You have reason.', 'You have right.', "You're with reason."], explica: 'Ter razão = be right.' },

  // ----- Falsos cognatos -----
  { id: 'fc-1', tema: 'falsos', frase: '"Actually" significa:', opcoes: ['na verdade', 'atualmente', 'realmente atual', 'atualizado'], explica: 'Atualmente = currently / nowadays.' },
  { id: 'fc-2', tema: 'falsos', frase: '"Library" significa:', opcoes: ['biblioteca', 'livraria', 'livro', 'libreto'], explica: 'Livraria = bookstore.' },
  { id: 'fc-3', tema: 'falsos', frase: '"Pretend" significa:', opcoes: ['fingir', 'pretender', 'prender', 'apresentar'], explica: 'Pretender = intend / plan.' },
  { id: 'fc-4', tema: 'falsos', frase: '"Push" significa:', opcoes: ['empurrar', 'puxar', 'apertar a mão', 'parar'], explica: 'Puxar = pull. (git push envia, git pull puxa.)' },
  { id: 'fc-5', tema: 'falsos', frase: '"Parents" significa:', opcoes: ['pai e mãe', 'parentes', 'padrinhos', 'parceiros'], explica: 'Parentes = relatives.' },
  { id: 'fc-6', tema: 'falsos', frase: '"Eventually" significa:', opcoes: ['no fim das contas, com o tempo', 'eventualmente, às vezes', 'por acaso', 'imediatamente'], explica: 'Às vezes = occasionally / sometimes.' },
  { id: 'fc-7', tema: 'falsos', frase: '"Realize" significa:', opcoes: ['perceber', 'realizar', 'reler', 'relaxar'], explica: 'Realizar = accomplish / carry out.' },
  { id: 'fc-8', tema: 'falsos', frase: '"College" significa:', opcoes: ['faculdade', 'colégio', 'colega', 'coleção'], explica: 'Colégio = high school / school.' },
];
