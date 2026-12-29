/*
  Banco de perguntas do Quiz de Italiano.

  Cada pergunta:
    id       identificador fixo (o progresso salvo usa esse id; não renumere)
    tema     chave de TEMAS
    frase    o enunciado; "___" marca a lacuna
    opcoes   4 alternativas; a primeira é a certa (o jogo embaralha)
    explica  explicação curta, mostrada depois da resposta

  As regras estão nas aulas de italiano/ (o número da aula aparece em TEMAS).
*/
export const TEMAS = {
  essere: { nome: "Essere e avere", aula: "01" },
  artigos: { nome: "Artigos", aula: "02" },
  plural: { nome: "Gênero, plural e adjetivos", aula: "03" },
  presente: { nome: "Presente", aula: "04" },
  preposicoes: { nome: "Preposições", aula: "05" },
  numeros: { nome: "Números, horas e datas", aula: "06" },
  passato: { nome: "Passato prossimo", aula: "07" },
  possessivos: { nome: "Possessivos e demonstrativos", aula: "08" },
  piacere: { nome: "Reflexivos e piacere", aula: "09" },
  pronomi: { nome: "Pronomes diretos e indiretos", aula: "10" },
  modais: { nome: "Modais e imperativo", aula: "11" },
  imperfetto: { nome: "Imperfetto", aula: "12" },
  futuro: { nome: "Futuro e condizionale", aula: "13" },
  cine: { nome: "Ci e ne", aula: "14" },
  relativos: { nome: "Relativos e comparativos", aula: "15" },
  congiuntivo: { nome: "Congiuntivo", aula: "16" },
  ipotetico: { nome: "Período hipotético", aula: "17" },
  passiva: { nome: "Passiva e si impessoal", aula: "18" },
  remoto: { nome: "Passato remoto e discurso indireto", aula: "19" },
  conectivos: { nome: "Conectivos e expressões", aula: "20" },
};

export const PERGUNTAS = [
  // ----- Essere e avere -----
  { id: "essere-1", tema: "essere", frase: "Io ___ brasiliana.", opcoes: ["sono", "ho", "sei", "è"], explica: "\"Ser\" com io: sono." },
  { id: "essere-2", tema: "essere", frase: "Marco ___ trent'anni.", opcoes: ["ha", "è", "fa", "sta"], explica: "Idade usa avere: ha trent'anni." },
  { id: "essere-3", tema: "essere", frase: "Noi ___ stanchi.", opcoes: ["siamo", "abbiamo", "sono", "siete"], explica: "Estado com noi: siamo." },
  { id: "essere-4", tema: "essere", frase: "Ragazzi, ___ fame?", opcoes: ["avete", "siete", "hanno", "avere"], explica: "Fome usa avere: avere fame. Com voi: avete." },
  { id: "essere-5", tema: "essere", frase: "Loro ___ due gatti.", opcoes: ["hanno", "sono", "anno", "avete"], explica: "Hanno, com h. \"Anno\" é \"ano\"." },

  // ----- Artigos -----
  { id: "artigos-1", tema: "artigos", frase: "___ studente è in classe.", opcoes: ["Lo", "Il", "L'", "La"], explica: "Antes de s + consoante usa-se lo." },
  { id: "artigos-2", tema: "artigos", frase: "___ amica di Anna è simpatica.", opcoes: ["L'", "La", "Lo", "Il"], explica: "Antes de vogal, la vira l'." },
  { id: "artigos-3", tema: "artigos", frase: "___ zaini sono nuovi.", opcoes: ["Gli", "I", "Le", "Lo"], explica: "O plural de lo é gli: lo zaino, gli zaini." },
  { id: "artigos-4", tema: "artigos", frase: "Vorrei ___ acqua frizzante.", opcoes: ["un'", "un", "una", "uno"], explica: "Feminino antes de vogal: un' com apóstrofo." },
  { id: "artigos-5", tema: "artigos", frase: "___ libri sono sul tavolo.", opcoes: ["I", "Gli", "Le", "Il"], explica: "O plural de il é i: il libro, i libri." },

  // ----- Gênero, plural e adjetivos -----
  { id: "plural-1", tema: "plural", frase: "Una pizza, due ___.", opcoes: ["pizze", "pizzi", "pizzas", "pizza"], explica: "Feminino em -a faz plural em -e." },
  { id: "plural-2", tema: "plural", frase: "Un caffè, due ___.", opcoes: ["caffè", "caffi", "caffe", "caffès"], explica: "Palavras com acento no fim não mudam." },
  { id: "plural-3", tema: "plural", frase: "Le ragazze sono ___.", opcoes: ["italiane", "italiani", "italiana", "italiano"], explica: "Feminino plural: italiane." },
  { id: "plural-4", tema: "plural", frase: "Un amico, due ___.", opcoes: ["amici", "amichi", "amicos", "amice"], explica: "Exceção frequente: amico, amici." },
  { id: "plural-5", tema: "plural", frase: "La macchina è ___.", opcoes: ["verde", "verda", "verdo", "verdi"], explica: "Adjetivos em -e servem para masculino e feminino no singular." },

  // ----- Presente -----
  { id: "presente-1", tema: "presente", frase: "Tu ___ italiano molto bene.", opcoes: ["parli", "parla", "parlo", "parlate"], explica: "Verbos em -are com tu: -i." },
  { id: "presente-2", tema: "presente", frase: "Anna ___ un libro.", opcoes: ["legge", "legga", "leggi", "leggono"], explica: "Verbos em -ere na 3ª pessoa: -e." },
  { id: "presente-3", tema: "presente", frase: "Io ___ l'inglese.", opcoes: ["capisco", "capisci", "capisce", "capiamo"], explica: "Capire recebe -isc-: capisco." },
  { id: "presente-4", tema: "presente", frase: "Stasera noi ___ al cinema.", opcoes: ["andiamo", "vadiamo", "vanno", "andate"], explica: "Andare com noi: andiamo." },
  { id: "presente-5", tema: "presente", frase: "Che cosa ___ domani, ragazzi?", opcoes: ["fate", "fai", "fanno", "facete"], explica: "Fare com voi: fate." },

  // ----- Preposições -----
  { id: "preposicoes-1", tema: "preposicoes", frase: "Vado ___ Roma.", opcoes: ["a", "in", "da", "di"], explica: "Cidade usa a." },
  { id: "preposicoes-2", tema: "preposicoes", frase: "Vivo ___ Italia.", opcoes: ["in", "a", "nella", "da"], explica: "País usa in, em geral sem artigo." },
  { id: "preposicoes-3", tema: "preposicoes", frase: "Il libro è ___ tavolo.", opcoes: ["sul", "su il", "nel il", "al"], explica: "su + il = sul." },
  { id: "preposicoes-4", tema: "preposicoes", frase: "Stasera vado ___ medico.", opcoes: ["dal", "al", "nel", "in"], explica: "\"Ao médico\" é da + pessoa: dal medico." },
  { id: "preposicoes-5", tema: "preposicoes", frase: "Studio italiano ___ due anni.", opcoes: ["da", "per", "fa", "di"], explica: "Ação que continua: presente + da." },

  // ----- Números, horas e datas -----
  { id: "numeros-1", tema: "numeros", frase: "Sono ___ tre e mezza.", opcoes: ["le", "i", "la", "gli"], explica: "Horas usam o artigo feminino plural: sono le tre." },
  { id: "numeros-2", tema: "numeros", frase: "21 em italiano:", opcoes: ["ventuno", "ventiuno", "venteuno", "ventouno"], explica: "Venti perde o i antes de uno e otto." },
  { id: "numeros-3", tema: "numeros", frase: "___ l'una.", opcoes: ["È", "Sono", "Ha", "Fa"], explica: "Com l'una o verbo fica no singular." },
  { id: "numeros-4", tema: "numeros", frase: "2000 em italiano:", opcoes: ["duemila", "duemille", "due mille", "duamila"], explica: "O plural de mille é mila." },
  { id: "numeros-5", tema: "numeros", frase: "Oggi è ___ maggio. (dia 1º)", opcoes: ["il primo", "l'uno", "il uno", "primo di"], explica: "O dia 1º é il primo; os outros usam o número comum." },

  // ----- Passato prossimo -----
  { id: "passato-1", tema: "passato", frase: "Ieri ___ una pizza.", opcoes: ["ho mangiato", "sono mangiato", "mangiavo", "ho mangiata"], explica: "Mangiare usa avere: ho mangiato." },
  { id: "passato-2", tema: "passato", frase: "Maria ___ a Milano.", opcoes: ["è andata", "ha andato", "è andato", "ha andata"], explica: "Andare usa essere, e o particípio concorda com Maria." },
  { id: "passato-3", tema: "passato", frase: "Hai ___ il film?", opcoes: ["visto", "veduto il", "visso", "vedo"], explica: "Particípio irregular de vedere: visto." },
  { id: "passato-4", tema: "passato", frase: "Noi ___ tardi. (ragazzi)", opcoes: ["siamo arrivati", "abbiamo arrivato", "siamo arrivato", "abbiamo arrivati"], explica: "Arrivare usa essere e concorda: arrivati." },
  { id: "passato-5", tema: "passato", frase: "Che cosa hai ___ ieri?", opcoes: ["fatto", "facuto", "faciuto", "fato"], explica: "Particípio de fare: fatto, com dois t." },

  // ----- Possessivos e demonstrativos -----
  { id: "possessivos-1", tema: "possessivos", frase: "___ macchina è rossa.", opcoes: ["La mia", "Mia", "Il mio", "Le mie"], explica: "Em italiano o possessivo leva artigo: la mia macchina." },
  { id: "possessivos-2", tema: "possessivos", frase: "___ fratello si chiama Luca.", opcoes: ["Mio", "Il mio", "Lo mio", "La mia"], explica: "Parente no singular dispensa o artigo: mio fratello." },
  { id: "possessivos-3", tema: "possessivos", frase: "___ genitori abitano a Napoli.", opcoes: ["I miei", "Miei", "I mii", "Gli miei"], explica: "Plural leva artigo: i miei genitori." },
  { id: "possessivos-4", tema: "possessivos", frase: "___ ragazzo laggiù è Paolo.", opcoes: ["Quel", "Quello", "Quella", "Quell'"], explica: "Quello segue o artigo: il ragazzo, quel ragazzo." },
  { id: "possessivos-5", tema: "possessivos", frase: "Loro vendono ___ casa.", opcoes: ["la loro", "loro", "la sua", "le loro"], explica: "Loro não muda e sempre leva artigo." },

  // ----- Reflexivos e piacere -----
  { id: "piacere-1", tema: "piacere", frase: "Mi ___ i gatti.", opcoes: ["piacciono", "piace", "piaccio", "piacere"], explica: "O que agrada está no plural: piacciono." },
  { id: "piacere-2", tema: "piacere", frase: "Io ___ alle sette.", opcoes: ["mi alzo", "alzo", "mi alza", "si alzo"], explica: "Alzarsi com io: mi alzo." },
  { id: "piacere-3", tema: "piacere", frase: "Ieri Anna ___ tardi.", opcoes: ["si è svegliata", "si ha svegliato", "è svegliata", "si è svegliato"], explica: "Reflexivos usam essere, e o particípio concorda." },
  { id: "piacere-4", tema: "piacere", frase: "Ti è ___ il film?", opcoes: ["piaciuto", "piaciuta", "piacciuto", "piace"], explica: "Concorda com il film: piaciuto." },
  { id: "piacere-5", tema: "piacere", frase: "A me non piace il caffè. — ___.", opcoes: ["Neanche a me", "Anche a me", "Neanche io", "Anche io"], explica: "Concordar com uma negativa de piacere: neanche a me." },

  // ----- Pronomes diretos e indiretos -----
  { id: "pronomi-1", tema: "pronomi", frase: "Conosci Marta? — Sì, ___ conosco.", opcoes: ["la", "le", "lo", "gli"], explica: "Objeto direto feminino: la." },
  { id: "pronomi-2", tema: "pronomi", frase: "Telefoni a Marco? — Sì, ___ telefono.", opcoes: ["gli", "lo", "le", "ci"], explica: "Telefonare a alguém: indireto masculino, gli." },
  { id: "pronomi-3", tema: "pronomi", frase: "Le chiavi? ___ ho perse.", opcoes: ["Le", "Li", "Gli", "La"], explica: "Direto feminino plural: le, e o particípio concorda." },
  { id: "pronomi-4", tema: "pronomi", frase: "Mi dai il libro? — Sì, ___ do subito.", opcoes: ["te lo", "ti lo", "lo ti", "te li"], explica: "ti + lo = te lo." },
  { id: "pronomi-5", tema: "pronomi", frase: "Dai il regalo a Lucia? — Sì, ___ do.", opcoes: ["glielo", "le lo", "gli lo", "la lo"], explica: "gli ou le + lo = glielo." },

  // ----- Modais e imperativo -----
  { id: "modais-1", tema: "modais", frase: "Non ___ venire, devo lavorare.", opcoes: ["posso", "so", "voglio", "può"], explica: "Possibilidade com io: posso." },
  { id: "modais-2", tema: "modais", frase: "Mia figlia ___ nuotare. (= ela aprendeu)", opcoes: ["sa", "può", "conosce", "deve"], explica: "Habilidade usa sapere." },
  { id: "modais-3", tema: "modais", frase: "(a um amigo) ___ la porta!", opcoes: ["Apri", "Apra", "Apre", "Aprire"], explica: "Imperativo de tu em -ire: apri." },
  { id: "modais-4", tema: "modais", frase: "(a um amigo) Non ___!", opcoes: ["parlare", "parla", "parli", "parlate"], explica: "Negativo com tu: non + infinitivo." },
  { id: "modais-5", tema: "modais", frase: "(a um desconhecido) Mi ___, dov'è la stazione?", opcoes: ["scusi", "scusa", "scuse", "scusate"], explica: "Formal (Lei): scusi." },

  // ----- Imperfetto -----
  { id: "imperfetto-1", tema: "imperfetto", frase: "Da bambina ___ al mare ogni estate.", opcoes: ["andavo", "sono andata", "andai", "vado"], explica: "Hábito no passado: imperfetto." },
  { id: "imperfetto-2", tema: "imperfetto", frase: "Mentre ___, è suonato il telefono.", opcoes: ["dormivo", "ho dormito", "dormii", "dormo"], explica: "A ação de fundo fica no imperfetto." },
  { id: "imperfetto-3", tema: "imperfetto", frase: "Quando ero piccolo, noi ___ a Torino.", opcoes: ["abitavamo", "abbiamo abitato", "abitiamo", "abitavano"], explica: "Situação que durava: abitavamo." },
  { id: "imperfetto-4", tema: "imperfetto", frase: "Ieri ___ un film bellissimo.", opcoes: ["ho visto", "vedevo", "vedo", "avevo"], explica: "Ação única e concluída: passato prossimo." },
  { id: "imperfetto-5", tema: "imperfetto", frase: "Che tempo ___ ieri?", opcoes: ["faceva", "fava", "facevo", "farà"], explica: "Descrição do tempo: faceva." },

  // ----- Futuro e condizionale -----
  { id: "futuro-1", tema: "futuro", frase: "Domani ___ a trovare la nonna.", opcoes: ["andrò", "anderò", "andarò", "andrei"], explica: "Andare perde a vogal: andrò." },
  { id: "futuro-2", tema: "futuro", frase: "(pedido educado) ___ un caffè, per favore.", opcoes: ["Vorrei", "Voglio", "Vorrò", "Vorresti"], explica: "Pedido educado: vorrei." },
  { id: "futuro-3", tema: "futuro", frase: "Che ore sono? — ___ le otto.", opcoes: ["Saranno", "Sarebbero", "Sono state", "Erano"], explica: "O futuro exprime suposição: \"devem ser\"." },
  { id: "futuro-4", tema: "futuro", frase: "Al posto tuo, io ___ di più.", opcoes: ["studierei", "studierò", "studio", "studiassi"], explica: "Conselho: condizionale." },
  { id: "futuro-5", tema: "futuro", frase: "(a um amigo) Mi ___ aiutare?", opcoes: ["potresti", "potessi", "potesti", "potrebbero"], explica: "Pedido educado com tu: potresti." },

  // ----- Ci e ne -----
  { id: "cine-1", tema: "cine", frase: "Vai spesso a Roma? — Sì, ___ vado ogni mese.", opcoes: ["ci", "ne", "la", "lo"], explica: "Ci substitui um lugar." },
  { id: "cine-2", tema: "cine", frase: "Quanti caffè bevi? — ___ bevo tre.", opcoes: ["Ne", "Ci", "Li", "Le"], explica: "Ne substitui a quantidade: \"deles\"." },
  { id: "cine-3", tema: "cine", frase: "Non ___ credo!", opcoes: ["ci", "ne", "la", "gli"], explica: "Credere a qualcosa: ci." },
  { id: "cine-4", tema: "cine", frase: "Che ___ pensi?", opcoes: ["ne", "ci", "lo", "te"], explica: "Pensare di (opinião): ne." },
  { id: "cine-5", tema: "cine", frase: "Quanto tempo ___ vuole?", opcoes: ["ci", "ne", "si", "lo"], explica: "Volerci = \"ser preciso\" (tempo): ci vuole." },

  // ----- Relativos e comparativos -----
  { id: "relativos-1", tema: "relativos", frase: "Il ragazzo ___ parla è mio cugino.", opcoes: ["che", "chi", "cui", "quale"], explica: "Sujeito ou objeto: che." },
  { id: "relativos-2", tema: "relativos", frase: "La città in ___ vivo è bella.", opcoes: ["cui", "che", "chi", "quale"], explica: "Depois de preposição: cui." },
  { id: "relativos-3", tema: "relativos", frase: "Roma è più grande ___ Firenze.", opcoes: ["di", "che", "da", "come"], explica: "Comparar dois nomes: più... di." },
  { id: "relativos-4", tema: "relativos", frase: "È più bello viaggiare ___ lavorare.", opcoes: ["che", "di", "da", "quanto"], explica: "Comparar dois verbos: più... che." },
  { id: "relativos-5", tema: "relativos", frase: "Questo vino è ___ di quello. (= melhor)", opcoes: ["migliore", "più migliore", "meglio", "ottimo"], explica: "Adjetivo: migliore. Meglio é advérbio." },

  // ----- Congiuntivo -----
  { id: "congiuntivo-1", tema: "congiuntivo", frase: "Penso che Luca ___ a casa.", opcoes: ["sia", "è", "siano", "essere"], explica: "Opinião com penso che pede congiuntivo: sia." },
  { id: "congiuntivo-2", tema: "congiuntivo", frase: "Voglio che tu ___ la verità.", opcoes: ["dica", "dici", "dirai", "dire"], explica: "Desejo com voglio che: dica." },
  { id: "congiuntivo-3", tema: "congiuntivo", frase: "Benché ___ tardi, usciamo.", opcoes: ["sia", "è", "era", "sarebbe"], explica: "Benché pede congiuntivo." },
  { id: "congiuntivo-4", tema: "congiuntivo", frase: "Spero ___ vincere.", opcoes: ["di", "che", "a", "per"], explica: "Mesmo sujeito: di + infinitivo." },
  { id: "congiuntivo-5", tema: "congiuntivo", frase: "Credevo che tu ___ francese.", opcoes: ["fossi", "sia", "sei", "sarai"], explica: "Verbo principal no passado: congiuntivo imperfetto." },

  // ----- Período hipotético -----
  { id: "ipotetico-1", tema: "ipotetico", frase: "Se ___ ricco, viaggerei sempre.", opcoes: ["fossi", "sarei", "ero", "sia"], explica: "Hipótese: se + congiuntivo imperfetto." },
  { id: "ipotetico-2", tema: "ipotetico", frase: "Se avessi tempo, ___ con te.", opcoes: ["verrei", "venissi", "verrò", "vengo"], explica: "A consequência fica no condizionale." },
  { id: "ipotetico-3", tema: "ipotetico", frase: "Se domani piove, ___ a casa.", opcoes: ["resto", "resterei", "restassi", "restavo"], explica: "Hipótese real: presente ou futuro." },
  { id: "ipotetico-4", tema: "ipotetico", frase: "Se avessi studiato, ___ l'esame.", opcoes: ["avrei passato", "avessi passato", "passerò", "ho passato"], explica: "Passado irreal: condizionale passato." },
  { id: "ipotetico-5", tema: "ipotetico", frase: "Se lo ___ prima, ti avrei chiamato.", opcoes: ["avessi saputo", "avrei saputo", "saprei", "ho saputo"], explica: "Depois de se: congiuntivo trapassato." },

  // ----- Passiva e si impessoal -----
  { id: "passiva-1", tema: "passiva", frase: "Il libro ___ da Eco nel 1980.", opcoes: ["è stato scritto", "ha stato scritto", "è scritto stato", "ha scritto"], explica: "Passiva: essere + particípio." },
  { id: "passiva-2", tema: "passiva", frase: "In Italia si ___ molta pasta.", opcoes: ["mangia", "mangiano", "mangi", "mangiate"], explica: "Com nome singular, o verbo fica no singular." },
  { id: "passiva-3", tema: "passiva", frase: "Qui si ___ molte lingue.", opcoes: ["parlano", "parla", "parlate", "parlare"], explica: "O verbo concorda com molte lingue." },
  { id: "passiva-4", tema: "passiva", frase: "Questo lavoro ___ fatto subito. (= tem que ser)", opcoes: ["va", "viene", "è", "ha"], explica: "Andare + particípio indica dever." },
  { id: "passiva-5", tema: "passiva", frase: "La cena ___ servita alle otto.", opcoes: ["viene", "hanno", "ha", "fa"], explica: "Venire + particípio: passiva de ação." },

  // ----- Passato remoto e discurso indireto -----
  { id: "remoto-1", tema: "remoto", frase: "Dante ___ a Firenze nel 1265.", opcoes: ["nacque", "nascò", "nacquero", "nasca"], explica: "Passato remoto de nascere: nacque." },
  { id: "remoto-2", tema: "remoto", frase: "Garibaldi ___ in Sicilia con mille uomini.", opcoes: ["andò", "andé", "andarono", "andrà"], explica: "Andare, 3ª pessoa: andò." },
  { id: "remoto-3", tema: "remoto", frase: "Ha detto che ___ stanco.", opcoes: ["era", "fui", "sia", "fosse stato"], explica: "Direto \"sono stanco\": no passado vira era." },
  { id: "remoto-4", tema: "remoto", frase: "Mi ha chiesto ___ volevo un caffè.", opcoes: ["se", "che", "di", "cosa"], explica: "Pergunta de sim ou não: se." },
  { id: "remoto-5", tema: "remoto", frase: "Ha detto che ___ il giorno dopo.", opcoes: ["sarebbe venuto", "verrà", "venisse", "verrebbe"], explica: "Futuro no passado: condizionale passato." },

  // ----- Conectivos e expressões -----
  { id: "conectivos-1", tema: "conectivos", frase: "È tardi, ___ dobbiamo andare.", opcoes: ["quindi", "però", "sebbene", "tuttavia"], explica: "Consequência: quindi." },
  { id: "conectivos-2", tema: "conectivos", frase: "In bocca al lupo! — ___!", opcoes: ["Crepi", "Grazie", "Prego", "Salute"], explica: "A resposta tradicional é crepi (il lupo)." },
  { id: "conectivos-3", tema: "conectivos", frase: "Costa molto; ___, è di ottima qualità.", opcoes: ["tuttavia", "quindi", "perciò", "infatti"], explica: "Contraste formal: tuttavia." },
  { id: "conectivos-4", tema: "conectivos", frase: "\"Non vedo l'ora\" significa:", opcoes: ["Estou ansiosa por isso", "Não vi as horas", "Estou atrasada", "Não tenho tempo"], explica: "Expressão para algo que você espera com vontade." },
  { id: "conectivos-5", tema: "conectivos", frase: "(e-mail formal) ___ saluti,", opcoes: ["Distinti", "Ciao", "Belli", "Bacio"], explica: "Despedida formal: distinti saluti ou cordiali saluti." },
];
