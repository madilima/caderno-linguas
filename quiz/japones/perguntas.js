/*
  Banco de perguntas do Quiz de Japonês.

  Cada pergunta:
    id       identificador fixo (o progresso salvo usa esse id; não renumere)
    tema     chave de TEMAS
    frase    o enunciado; "___" marca a lacuna
    opcoes   4 alternativas; a primeira é a certa (o jogo embaralha)
    explica  explicação curta, mostrada depois da resposta

  As regras estão nas aulas de japones/ (o número da aula aparece em TEMAS).
*/
export const TEMAS = {
  hiragana: { nome: "Hiragana", aula: "01" },
  katakana: { nome: "Katakana", aula: "02" },
  desu: { nome: "Cumprimentos e です", aula: "03" },
  particulas: { nome: "Partículas", aula: "04" },
  masu: { nome: "Verbos com ます", aula: "05" },
  adjetivos: { nome: "Adjetivos", aula: "06" },
  existir: { nome: "Existir e apontar", aula: "07" },
  numeros: { nome: "Números, horas e contadores", aula: "08" },
  kanji: { nome: "Kanji", aula: "09" },
  te: { nome: "Forma て", aula: "10" },
  simples: { nome: "Forma simples", aula: "11" },
  querer: { nome: "Querer, poder, dever", aula: "12" },
  ligando: { nome: "Ligando frases", aula: "13" },
  condicionais: { nome: "Condicionais", aula: "14" },
  dar: { nome: "Dar, receber e auxiliares", aula: "15" },
  passiva: { nome: "Passiva e causativa", aula: "16" },
  suposicao: { nome: "Suposição e citação", aula: "17" },
  keigo: { nome: "Keigo", aula: "18" },
  avancadas: { nome: "Estruturas avançadas", aula: "19" },
  formal: { nome: "Escrita formal e provérbios", aula: "20" },
};

export const PERGUNTAS = [
  // ----- Hiragana -----
  { id: "hiragana-1", tema: "hiragana", frase: "Como se lê ね?", opcoes: ["ne", "re", "wa", "nu"], explica: "ね tem o laço no fim: ne." },
  { id: "hiragana-2", tema: "hiragana", frase: "Como se lê し?", opcoes: ["shi", "chi", "tsu", "si"], explica: "し é \"shi\"." },
  { id: "hiragana-3", tema: "hiragana", frase: "Qual se lê \"chi\"?", opcoes: ["ち", "さ", "き", "ら"], explica: "ち = chi; さ = sa." },
  { id: "hiragana-4", tema: "hiragana", frase: "Como se lê きょう (hoje)?", opcoes: ["kyō", "kiyō", "kyo", "kiyu"], explica: "ょ pequeno junta, e う alonga." },
  { id: "hiragana-5", tema: "hiragana", frase: "Como se lê a partícula は?", opcoes: ["wa", "ha", "ba", "a"], explica: "Como partícula, は se lê wa." },

  // ----- Katakana -----
  { id: "katakana-1", tema: "katakana", frase: "O que é コーヒー?", opcoes: ["café", "cópia", "coca", "cozinha"], explica: "Kōhī: café." },
  { id: "katakana-2", tema: "katakana", frase: "Como se escreve \"tsu\"?", opcoes: ["ツ", "シ", "ソ", "ン"], explica: "ツ tem os traços alinhados em cima." },
  { id: "katakana-3", tema: "katakana", frase: "O que é レストラン?", opcoes: ["restaurante", "estresse", "registro", "restante"], explica: "Resutoran: restaurante." },
  { id: "katakana-4", tema: "katakana", frase: "O traço ー indica:", opcoes: ["vogal longa", "pausa", "pergunta", "plural"], explica: "No katakana, ー alonga a vogal." },
  { id: "katakana-5", tema: "katakana", frase: "Para que serve o katakana?", opcoes: ["palavras estrangeiras", "terminações de verbo", "partículas", "números"], explica: "Nomes e palavras de fora vão em katakana." },

  // ----- Cumprimentos e です -----
  { id: "desu-1", tema: "desu", frase: "私___マリアです。", opcoes: ["は", "を", "に", "で"], explica: "Assunto da frase: は." },
  { id: "desu-2", tema: "desu", frase: "これは何です___。", opcoes: ["か", "ね", "よ", "の"], explica: "Pergunta: か no fim." },
  { id: "desu-3", tema: "desu", frase: "私___本 (meu livro)", opcoes: ["の", "は", "が", "を"], explica: "Posse: の entre os nomes." },
  { id: "desu-4", tema: "desu", frase: "学生___。 (não sou estudante)", opcoes: ["じゃないです", "ません", "ないです", "くないです"], explica: "Negativa de です: じゃないです ou ではありません." },
  { id: "desu-5", tema: "desu", frase: "私___ブラジル人です。 (também)", opcoes: ["も", "と", "や", "を"], explica: "も substitui は: \"também\"." },

  // ----- Partículas -----
  { id: "particulas-1", tema: "particulas", frase: "水___飲みます。", opcoes: ["を", "が", "に", "で"], explica: "Objeto direto: を." },
  { id: "particulas-2", tema: "particulas", frase: "図書館___勉強します。", opcoes: ["で", "に", "を", "へ"], explica: "Lugar da ação: で." },
  { id: "particulas-3", tema: "particulas", frase: "7時___起きます。", opcoes: ["に", "で", "を", "へ"], explica: "Hora marcada: に." },
  { id: "particulas-4", tema: "particulas", frase: "コーヒー___好きです。", opcoes: ["が", "を", "に", "で"], explica: "好き pede が." },
  { id: "particulas-5", tema: "particulas", frase: "バス___行きます。", opcoes: ["で", "に", "を", "と"], explica: "Meio de transporte: で." },

  // ----- Verbos com ます -----
  { id: "masu-1", tema: "masu", frase: "飲む com ます:", opcoes: ["飲みます", "飲むます", "飲ます", "飲めます"], explica: "Grupo 1: u vira i." },
  { id: "masu-2", tema: "masu", frase: "食べる com ます:", opcoes: ["食べます", "食べります", "食べるます", "食びます"], explica: "Grupo 2: tira る." },
  { id: "masu-3", tema: "masu", frase: "昨日映画を___。 (vi)", opcoes: ["見ました", "見ます", "見ません", "見ましょう"], explica: "Passado polido: ました." },
  { id: "masu-4", tema: "masu", frase: "コーヒーはあまり___。", opcoes: ["飲みません", "飲みます", "飲みました", "飲む"], explica: "あまり pede verbo negativo." },
  { id: "masu-5", tema: "masu", frase: "帰る com ます:", opcoes: ["帰ります", "帰ます", "帰えます", "帰るます"], explica: "帰る é do grupo 1, apesar do -eru." },

  // ----- Adjetivos -----
  { id: "adjetivos-1", tema: "adjetivos", frase: "高い no passado:", opcoes: ["高かったです", "高いでした", "高いだった", "高くでした"], explica: "Adjetivo い: かったです." },
  { id: "adjetivos-2", tema: "adjetivos", frase: "___花 (flor bonita)", opcoes: ["きれいな", "きれい", "きれく", "きれいの"], explica: "きれい é do tipo な." },
  { id: "adjetivos-3", tema: "adjetivos", frase: "いい na negativa:", opcoes: ["よくないです", "いくないです", "いいじゃないです", "いいくないです"], explica: "いい conjuga como よい." },
  { id: "adjetivos-4", tema: "adjetivos", frase: "この店は___おいしいです。 (barato e)", opcoes: ["安くて", "安いで", "安いと", "安くで"], explica: "Ligar adjetivo い: くて." },
  { id: "adjetivos-5", tema: "adjetivos", frase: "電車はバス___速いです。 (do que)", opcoes: ["より", "ほど", "まで", "から"], explica: "Comparação: A は B より." },

  // ----- Existir e apontar -----
  { id: "existir-1", tema: "existir", frase: "猫が___。", opcoes: ["います", "あります", "です", "します"], explica: "Seres vivos que se movem: いる." },
  { id: "existir-2", tema: "existir", frase: "明日テストが___。", opcoes: ["あります", "います", "なります", "いらっしゃいます"], explica: "Eventos e coisas: ある." },
  { id: "existir-3", tema: "existir", frase: "___本は私のです。 (este)", opcoes: ["この", "これ", "ここ", "こちら"], explica: "Antes de nome: この." },
  { id: "existir-4", tema: "existir", frase: "本は机の___にあります。 (em cima)", opcoes: ["上", "下", "中", "前"], explica: "上（うえ）: em cima." },
  { id: "existir-5", tema: "existir", frase: "トイレは___ですか。", opcoes: ["どこ", "だれ", "いつ", "なに"], explica: "どこ: onde." },

  // ----- Números, horas e contadores -----
  { id: "numeros-1", tema: "numeros", frase: "Como se lê 4時?", opcoes: ["よじ", "よんじ", "しじ", "よつじ"], explica: "4 horas é irregular: よじ." },
  { id: "numeros-2", tema: "numeros", frase: "\"Duas pessoas\":", opcoes: ["ふたり", "ににん", "ふたつ", "にじん"], explica: "1 e 2 pessoas: ひとり, ふたり." },
  { id: "numeros-3", tema: "numeros", frase: "紙を三___ください。 (folhas)", opcoes: ["枚", "本", "匹", "冊"], explica: "Coisas planas: 枚（まい）." },
  { id: "numeros-4", tema: "numeros", frase: "Como se lê 300?", opcoes: ["さんびゃく", "さんひゃく", "さんぴゃく", "みひゃく"], explica: "Mudança de som: さんびゃく." },
  { id: "numeros-5", tema: "numeros", frase: "10.000 em japonês:", opcoes: ["一万", "十千", "百百", "千十"], explica: "O japonês conta em blocos de 10 mil: 一万（いちまん）." },

  // ----- Kanji -----
  { id: "kanji-1", tema: "kanji", frase: "O que significa 火山?", opcoes: ["vulcão", "montanha nevada", "incêndio", "ilha"], explica: "火 (fogo) + 山 (montanha)." },
  { id: "kanji-2", tema: "kanji", frase: "O radical 氵 indica:", opcoes: ["água", "fogo", "árvore", "mão"], explica: "Como em 海 e 泳ぐ." },
  { id: "kanji-3", tema: "kanji", frase: "Como se lê 水 sozinho?", opcoes: ["みず", "すい", "ひ", "かわ"], explica: "Sozinho usa a leitura kun: みず." },
  { id: "kanji-4", tema: "kanji", frase: "Como se lê 日本人?", opcoes: ["にほんじん", "にほんひと", "ひほんじん", "にちほんにん"], explica: "Em nacionalidades, 人 é じん." },
  { id: "kanji-5", tema: "kanji", frase: "O que significa 外国人?", opcoes: ["estrangeiro", "turista", "vizinho", "cidadão"], explica: "外 (fora) + 国 (país) + 人 (pessoa)." },

  // ----- Forma て -----
  { id: "te-1", tema: "te", frase: "書く na forma て:", opcoes: ["書いて", "書って", "書きて", "書んで"], explica: "く vira いて." },
  { id: "te-2", tema: "te", frase: "飲む na forma て:", opcoes: ["飲んで", "飲みて", "飲って", "飲いて"], explica: "む, ぶ e ぬ viram んで." },
  { id: "te-3", tema: "te", frase: "行く na forma て:", opcoes: ["行って", "行いて", "行きて", "行んで"], explica: "Exceção: 行って." },
  { id: "te-4", tema: "te", frase: "東京に___います。 (moro)", opcoes: ["住んで", "住みて", "住む", "住って"], explica: "Morar é estado: 住んでいます." },
  { id: "te-5", tema: "te", frase: "写真を撮っても___ですか。", opcoes: ["いい", "いけない", "だめ", "ください"], explica: "Pedir permissão: てもいいですか." },

  // ----- Forma simples -----
  { id: "simples-1", tema: "simples", frase: "買う no negativo simples:", opcoes: ["買わない", "買あない", "買いない", "買うない"], explica: "う vira わ + ない." },
  { id: "simples-2", tema: "simples", frase: "読む no passado simples:", opcoes: ["読んだ", "読みた", "読った", "読むた"], explica: "Igual à forma て: 読んで, 読んだ." },
  { id: "simples-3", tema: "simples", frase: "昨日___本 (que comprei)", opcoes: ["買った", "買いました", "買って", "買うの"], explica: "Antes do nome usa-se a forma simples." },
  { id: "simples-4", tema: "simples", frase: "日本に___ことがあります。 (já fui)", opcoes: ["行った", "行く", "行って", "行きます"], explica: "Experiência: たことがある." },
  { id: "simples-5", tema: "simples", frase: "ある no negativo simples:", opcoes: ["ない", "あらない", "あない", "いない"], explica: "O negativo de ある é ない." },

  // ----- Querer, poder, dever -----
  { id: "querer-1", tema: "querer", frase: "日本へ行き___です。 (quero ir)", opcoes: ["たい", "ほしい", "たく", "そう"], explica: "Querer fazer: たい." },
  { id: "querer-2", tema: "querer", frase: "漢字が___。 (consigo ler)", opcoes: ["読めます", "読みます", "読まれます", "読ませます"], explica: "Potencial do grupo 1: e + る." },
  { id: "querer-3", tema: "querer", frase: "もう行か___。 (tenho que ir)", opcoes: ["なければなりません", "なくてもいいです", "ないでください", "ないほうがいいです"], explica: "Obrigação: なければならない." },
  { id: "querer-4", tema: "querer", frase: "薬を飲ん___ほうがいいですよ。", opcoes: ["だ", "で", "む", "でいる"], explica: "Conselho usa o passado: 飲んだほうがいい." },
  { id: "querer-5", tema: "querer", frase: "明日来___いいです。 (não precisa)", opcoes: ["なくても", "なければ", "ないで", "ては"], explica: "Não ser necessário: なくてもいい." },

  // ----- Ligando frases -----
  { id: "ligando-1", tema: "ligando", frase: "忙しい___、行きません。 (porque)", opcoes: ["から", "けど", "のに", "まで"], explica: "Causa: から ou ので." },
  { id: "ligando-2", tema: "ligando", frase: "勉強した___、落ちました。 (apesar de)", opcoes: ["のに", "ので", "から", "とき"], explica: "Frustração: のに." },
  { id: "ligando-3", tema: "ligando", frase: "音楽を聞き___勉強します。", opcoes: ["ながら", "たり", "から", "まえに"], explica: "Duas ações ao mesmo tempo: ながら." },
  { id: "ligando-4", tema: "ligando", frase: "___前に、本を読みます。 (antes de dormir)", opcoes: ["寝る", "寝た", "寝て", "寝ます"], explica: "前に pede a forma de dicionário." },
  { id: "ligando-5", tema: "ligando", frase: "金曜日___出してください。 (prazo)", opcoes: ["までに", "まで", "から", "あいだ"], explica: "Prazo final: までに." },

  // ----- Condicionais -----
  { id: "condicionais-1", tema: "condicionais", frase: "春になる___、桜が咲きます。", opcoes: ["と", "なら", "のに", "ても"], explica: "Consequência natural: と." },
  { id: "condicionais-2", tema: "condicionais", frase: "駅に着い___、電話してください。", opcoes: ["たら", "と", "ば", "なら"], explica: "Pedido depois da condição: たら." },
  { id: "condicionais-3", tema: "condicionais", frase: "安い com ば:", opcoes: ["安ければ", "安いければ", "安くば", "安いば"], explica: "い vira ければ." },
  { id: "condicionais-4", tema: "condicionais", frase: "京都に行く___、秋がいいですよ。", opcoes: ["なら", "と", "たら", "ても"], explica: "Conselho sobre o assunto do outro: なら." },
  { id: "condicionais-5", tema: "condicionais", frase: "もっと勉強すれば___。 (devia ter)", opcoes: ["よかった", "いい", "いく", "だめ"], explica: "Arrependimento: ばよかった." },

  // ----- Dar, receber e auxiliares -----
  { id: "dar-1", tema: "dar", frase: "友達が私に本を___。", opcoes: ["くれました", "あげました", "もらいました", "やりました"], explica: "Alguém dá para mim: くれる." },
  { id: "dar-2", tema: "dar", frase: "私は友達に本を___。 (ganhei)", opcoes: ["もらいました", "くれました", "いました", "くださいました"], explica: "Eu recebo: もらう." },
  { id: "dar-3", tema: "dar", frase: "財布を忘れ___。 (que pena)", opcoes: ["てしまいました", "ておきました", "てみました", "てありました"], explica: "Lamento: てしまう." },
  { id: "dar-4", tema: "dar", frase: "ホテルを予約し___。 (de antemão)", opcoes: ["ておきます", "てしまいます", "てみます", "てくれます"], explica: "Deixar pronto: ておく." },
  { id: "dar-5", tema: "dar", frase: "ドアが___。 (se abriu)", opcoes: ["開きました", "開けました", "開けます", "開けています"], explica: "Intransitivo: 開く." },

  // ----- Passiva e causativa -----
  { id: "passiva-1", tema: "passiva", frase: "褒める na passiva:", opcoes: ["褒められる", "褒めされる", "褒めれる", "褒めさせる"], explica: "Grupo 2: られる." },
  { id: "passiva-2", tema: "passiva", frase: "書く na passiva:", opcoes: ["書かれる", "書きれる", "書けられる", "書かせる"], explica: "Grupo 1: a + れる." },
  { id: "passiva-3", tema: "passiva", frase: "弟___ケーキを食べられた。", opcoes: ["に", "が", "を", "で"], explica: "Quem causa o incômodo leva に." },
  { id: "passiva-4", tema: "passiva", frase: "食べる na causativa:", opcoes: ["食べさせる", "食べられる", "食べらせる", "食べせる"], explica: "Grupo 2: させる." },
  { id: "passiva-5", tema: "passiva", frase: "私に払わ___ください。 (deixe-me)", opcoes: ["せて", "れて", "て", "せられて"], explica: "Pedir permissão: causativa + てください." },

  // ----- Suposição e citação -----
  { id: "suposicao-1", tema: "suposicao", frase: "明日は雨___と思います。", opcoes: ["だ", "です", "な", "の"], explica: "Nome + だ + と思う." },
  { id: "suposicao-2", tema: "suposicao", frase: "(vendo o bolo) わあ、___！", opcoes: ["おいしそう", "おいしいそう", "おいしいらしい", "おいしかったそう"], explica: "Aparência: tira o い e põe そう." },
  { id: "suposicao-3", tema: "suposicao", frase: "ニュースによると、雨が___そうです。", opcoes: ["降る", "降り", "降って", "降りの"], explica: "Ouvi dizer: forma simples + そうだ." },
  { id: "suposicao-4", tema: "suposicao", frase: "もう着いた___です。 (há motivos)", opcoes: ["はず", "こと", "もの", "まま"], explica: "Certeza lógica: はずだ." },
  { id: "suposicao-5", tema: "suposicao", frase: "遅れる___しれません。 (talvez)", opcoes: ["かも", "はず", "そう", "よう"], explica: "Talvez: かもしれない." },

  // ----- Keigo -----
  { id: "keigo-1", tema: "keigo", frase: "Respeitoso de 食べる (o cliente come):", opcoes: ["召し上がる", "いただく", "食べさせる", "参る"], explica: "尊敬語: 召し上がる." },
  { id: "keigo-2", tema: "keigo", frase: "Humilde de 言う (eu digo):", opcoes: ["申す", "おっしゃる", "言われる", "なさる"], explica: "謙譲語: 申す, como em マリアと申します." },
  { id: "keigo-3", tema: "keigo", frase: "こちらで___ください。 (aguarde)", opcoes: ["お待ち", "お待って", "待ち", "ご待ち"], explica: "お + ます sem ます + ください." },
  { id: "keigo-4", tema: "keigo", frase: "明日、御社に___。 (vou aí)", opcoes: ["伺います", "いらっしゃいます", "おいでになります", "行かれます"], explica: "Eu vou, com humildade: 伺う." },
  { id: "keigo-5", tema: "keigo", frase: "\"Entendido\" para um cliente:", opcoes: ["かしこまりました", "了解です", "わかった", "オッケーです"], explica: "かしこまりました é a forma mais respeitosa." },

  // ----- Estruturas avançadas -----
  { id: "avancadas-1", tema: "avancadas", frase: "千円___ない。 (só)", opcoes: ["しか", "だけ", "ばかり", "さえ"], explica: "しか exige verbo negativo." },
  { id: "avancadas-2", tema: "avancadas", frase: "国___習慣が違う。 (conforme)", opcoes: ["によって", "によると", "について", "にとって"], explica: "Conforme: によって." },
  { id: "avancadas-3", tema: "avancadas", frase: "私___大切なことだ。 (para mim)", opcoes: ["にとって", "に対して", "について", "として"], explica: "Ponto de vista: にとって." },
  { id: "avancadas-4", tema: "avancadas", frase: "ゲーム___している。 (só faz isso)", opcoes: ["ばかり", "しか", "さえ", "ほど"], explica: "Crítica: ばかり." },
  { id: "avancadas-5", tema: "avancadas", frase: "来月、転勤する___。 (decidiram)", opcoes: ["ことになった", "ことにした", "ことがある", "ことはない"], explica: "Decisão de outros: ことになる." },

  // ----- Escrita formal e provérbios -----
  { id: "formal-1", tema: "formal", frase: "でも em um texto formal:", opcoes: ["しかし", "だから", "ちなみに", "それで"], explica: "しかし ou だが." },
  { id: "formal-2", tema: "formal", frase: "学生です no estilo である:", opcoes: ["学生である", "学生だである", "学生ですある", "学生のある"], explica: "である substitui です." },
  { id: "formal-3", tema: "formal", frase: "猿も木から落ちる quer dizer:", opcoes: ["Todo mundo erra", "Macacos sobem em árvores", "Cuidado com a altura", "Quem espera alcança"], explica: "Até o macaco cai da árvore." },
  { id: "formal-4", tema: "formal", frase: "十人十色 quer dizer:", opcoes: ["cada um com seu gosto", "dez pessoas iguais", "muitas cores", "trabalho em equipe"], explica: "Dez pessoas, dez cores." },
  { id: "formal-5", tema: "formal", frase: "高いものが良い___。 (nem sempre)", opcoes: ["とは限らない", "べきである", "に違いない", "と言える"], explica: "Nem sempre: とは限らない." },
];
