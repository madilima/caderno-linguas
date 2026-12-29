/*
  Banco de perguntas do Quiz de Coreano.

  Cada pergunta:
    id       identificador fixo (o progresso salvo usa esse id; não renumere)
    tema     chave de TEMAS
    frase    o enunciado; "___" marca a lacuna
    opcoes   4 alternativas; a primeira é a certa (o jogo embaralha)
    explica  explicação curta, mostrada depois da resposta

  As regras estão nas aulas de coreano/ (o número da aula aparece em TEMAS).
*/
export const TEMAS = {
  hangul: { nome: "Hangul", aula: "01" },
  batchim: { nome: "Batchim e pronúncia", aula: "02" },
  ser: { nome: "Cumprimentos e ser", aula: "03" },
  particulas: { nome: "Partículas", aula: "04" },
  presente: { nome: "Presente", aula: "05" },
  existir: { nome: "Existir e lugares", aula: "06" },
  numeros: { nome: "Números, horas e contadores", aula: "07" },
  tempos: { nome: "Passado e futuro", aula: "08" },
  negacao: { nome: "Negação e perguntas", aula: "09" },
  querer: { nome: "Querer, poder, dever", aula: "10" },
  ligando: { nome: "Ligando frases", aula: "11" },
  modificadores: { nome: "Adjetivos e modificadores", aula: "12" },
  honorifico: { nome: "Honorífico e níveis", aula: "13" },
  condicao: { nome: "Condição e tempo", aula: "14" },
  experiencia: { nome: "Experiência e mudança", aula: "15" },
  suposicao: { nome: "Suposição e opinião", aula: "16" },
  indireto: { nome: "Discurso indireto", aula: "17" },
  causativa: { nome: "Passiva e causativa", aula: "18" },
  nuance: { nome: "Terminações com nuance", aula: "19" },
  formal: { nome: "Escrita formal e provérbios", aula: "20" },
};

export const PERGUNTAS = [
  // ----- Hangul -----
  { id: "hangul-1", tema: "hangul", frase: "Que som tem ㅏ?", opcoes: ["a", "o", "u", "i"], explica: "O traço curto aponta para a direita: a." },
  { id: "hangul-2", tema: "hangul", frase: "Qual sílaba se lê \"na\"?", opcoes: ["나", "너", "노", "가"], explica: "ㄴ (n) + ㅏ (a) = 나." },
  { id: "hangul-3", tema: "hangul", frase: "Como se lê 고?", opcoes: ["go", "geo", "gu", "no"], explica: "ㄱ + ㅗ = go." },
  { id: "hangul-4", tema: "hangul", frase: "Qual é a versão aspirada de ㄱ?", opcoes: ["ㅋ", "ㄲ", "ㄴ", "ㅎ"], explica: "O traço a mais marca o ar: ㅋ." },
  { id: "hangul-5", tema: "hangul", frase: "Que som tem ㅇ no começo da sílaba?", opcoes: ["nenhum", "ng", "n", "h"], explica: "No começo é mudo; embaixo vale ng." },

  // ----- Batchim e pronúncia -----
  { id: "batchim-1", tema: "batchim", frase: "Em 한국, qual é o batchim da primeira sílaba?", opcoes: ["ㄴ", "ㅎ", "ㄱ", "ㅏ"], explica: "Batchim é a consoante de baixo: 한 termina em ㄴ." },
  { id: "batchim-2", tema: "batchim", frase: "Como se pronuncia 음악 (música)?", opcoes: ["으막", "음악 (separado)", "음각", "은악"], explica: "O batchim passa para a vogal seguinte: 으막." },
  { id: "batchim-3", tema: "batchim", frase: "Como se pronuncia 감사합니다?", opcoes: ["감사함니다", "감사합미다", "감사하니다", "감사한이다"], explica: "ㅂ antes de ㄴ vira ㅁ." },
  { id: "batchim-4", tema: "batchim", frase: "Que som tem o batchim ㅅ em 옷 (roupa)?", opcoes: ["t", "s", "sh", "nenhum"], explica: "No fim da sílaba, ㅅ soa como um t preso." },
  { id: "batchim-5", tema: "batchim", frase: "Como se pronuncia 있어요?", opcoes: ["이써요", "읻어요", "이어요", "인어요"], explica: "ㅆ passa para a vogal: 이써요." },

  // ----- Cumprimentos e ser -----
  { id: "ser-1", tema: "ser", frase: "저는 학생___.", opcoes: ["이에요", "예요", "가요", "있어요"], explica: "Depois de consoante: 이에요." },
  { id: "ser-2", tema: "ser", frase: "저는 마리아___.", opcoes: ["예요", "이에요", "이요", "해요"], explica: "Depois de vogal: 예요." },
  { id: "ser-3", tema: "ser", frase: "저는 학생이 ___.", opcoes: ["아니에요", "안 이에요", "없어요", "못 해요"], explica: "\"Não ser\" é 아니에요." },
  { id: "ser-4", tema: "ser", frase: "Para quem fica, ao ir embora, diga:", opcoes: ["안녕히 계세요", "안녕히 가세요", "안녕하세요", "어서 오세요"], explica: "Você sai e a pessoa fica: 계세요." },
  { id: "ser-5", tema: "ser", frase: "\"Obrigada\" (polido):", opcoes: ["감사합니다", "미안합니다", "실례합니다", "반갑습니다"], explica: "감사합니다 ou 고맙습니다." },

  // ----- Partículas -----
  { id: "particulas-1", tema: "particulas", frase: "저___ 브라질 사람이에요.", opcoes: ["는", "은", "가", "를"], explica: "저 termina em vogal: 는." },
  { id: "particulas-2", tema: "particulas", frase: "빵___ 먹어요.", opcoes: ["을", "를", "이", "에"], explica: "Objeto depois de consoante: 을." },
  { id: "particulas-3", tema: "particulas", frase: "학교___ 가요.", opcoes: ["에", "에서", "이", "하고"], explica: "Destino: 에." },
  { id: "particulas-4", tema: "particulas", frase: "도서관___ 공부해요.", opcoes: ["에서", "에", "을", "이"], explica: "Lugar onde a ação acontece: 에서." },
  { id: "particulas-5", tema: "particulas", frase: "친구___ 영화를 봐요. (com um amigo)", opcoes: ["하고", "에", "를", "부터"], explica: "\"Com\": 하고, 와/과 ou (이)랑." },

  // ----- Presente -----
  { id: "presente-1", tema: "presente", frase: "가다 no presente polido:", opcoes: ["가요", "가어요", "가다요", "갔어요"], explica: "가 + 아요 contrai em 가요." },
  { id: "presente-2", tema: "presente", frase: "먹다 no presente polido:", opcoes: ["먹어요", "먹아요", "먹요", "먹해요"], explica: "Raiz sem ㅏ/ㅗ: 어요." },
  { id: "presente-3", tema: "presente", frase: "공부하다 no presente polido:", opcoes: ["공부해요", "공부하요", "공부아요", "공부하어요"], explica: "하다 vira 해요." },
  { id: "presente-4", tema: "presente", frase: "마시다 no presente polido:", opcoes: ["마셔요", "마시요", "마사요", "마시아요"], explica: "ㅣ + 어 contrai em ㅕ." },
  { id: "presente-5", tema: "presente", frase: "듣다 (ouvir) no presente polido:", opcoes: ["들어요", "듣어요", "드어요", "들아요"], explica: "ㄷ irregular vira ㄹ antes de vogal." },

  // ----- Existir e lugares -----
  { id: "existir-1", tema: "existir", frase: "시간이 ___. (não tenho tempo)", opcoes: ["없어요", "아니에요", "안 있어요", "못 있어요"], explica: "O contrário de 있어요 é 없어요." },
  { id: "existir-2", tema: "existir", frase: "고양이가 의자 ___에 있어요. (embaixo)", opcoes: ["밑", "위", "옆", "앞"], explica: "밑 ou 아래: embaixo." },
  { id: "existir-3", tema: "existir", frase: "화장실이 ___ 있어요?", opcoes: ["어디에", "누구", "언제", "뭐"], explica: "\"Onde\": 어디에." },
  { id: "existir-4", tema: "existir", frase: "___ 책은 제 거예요. (perto de mim)", opcoes: ["이", "저", "그것", "여기"], explica: "이 + nome: este." },
  { id: "existir-5", tema: "existir", frase: "은행은 역 ___에 있어요. (ao lado)", opcoes: ["옆", "안", "뒤", "위"], explica: "옆: ao lado." },

  // ----- Números, horas e contadores -----
  { id: "numeros-1", tema: "numeros", frase: "Três horas:", opcoes: ["세 시", "삼 시", "셋 시", "석 시간"], explica: "Hora usa o número nativo, na forma curta: 세 시." },
  { id: "numeros-2", tema: "numeros", frase: "Dez minutos:", opcoes: ["십 분", "열 분", "십 시", "열 시"], explica: "Minutos usam o número sino-coreano." },
  { id: "numeros-3", tema: "numeros", frase: "고양이 두 ___", opcoes: ["마리", "명", "권", "개월"], explica: "Contador de animais: 마리." },
  { id: "numeros-4", tema: "numeros", frase: "커피 한 ___ 주세요.", opcoes: ["잔", "명", "마리", "권"], explica: "Xícaras e copos: 잔." },
  { id: "numeros-5", tema: "numeros", frase: "\"20 anos de idade\" com 살:", opcoes: ["스무 살", "이십 살", "스물 살", "두십 살"], explica: "스물 vira 스무 antes do contador." },

  // ----- Passado e futuro -----
  { id: "tempos-1", tema: "tempos", frase: "어제 영화를 ___.", opcoes: ["봤어요", "봐요", "볼 거예요", "보았다요"], explica: "보다 no passado: 봤어요." },
  { id: "tempos-2", tema: "tempos", frase: "내일 친구를 ___.", opcoes: ["만날 거예요", "만났어요", "만나었어요", "만났을 거예요"], explica: "Plano futuro: (으)ㄹ 거예요." },
  { id: "tempos-3", tema: "tempos", frase: "하다 no passado:", opcoes: ["했어요", "하았어요", "핬어요", "하었어요"], explica: "하다 vira 했어요." },
  { id: "tempos-4", tema: "tempos", frase: "제가 ___! (deixa que eu faço)", opcoes: ["할게요", "했어요", "할까 봐요", "하네요"], explica: "Promessa ou oferta na hora: (으)ㄹ게요." },
  { id: "tempos-5", tema: "tempos", frase: "지금 뭐 하___ 있어요?", opcoes: ["고", "어", "면", "지"], explica: "Ação em andamento: 고 있어요." },

  // ----- Negação e perguntas -----
  { id: "negacao-1", tema: "negacao", frase: "저는 고기를 ___ 먹어요. (não como)", opcoes: ["안", "못", "아니", "없"], explica: "Escolha própria: 안." },
  { id: "negacao-2", tema: "negacao", frase: "바빠서 ___ 갔어요. (não pude ir)", opcoes: ["못", "안", "없", "아니"], explica: "Impossibilidade: 못." },
  { id: "negacao-3", tema: "negacao", frase: "공부 ___. (não estudo)", opcoes: ["안 해요", "안이에요", "아니에요", "안 있어요"], explica: "Nome + 하다: 안 fica no meio." },
  { id: "negacao-4", tema: "negacao", frase: "여기에서 사진을 찍___ 마세요.", opcoes: ["지", "고", "서", "면"], explica: "Proibição: 지 마세요." },
  { id: "negacao-5", tema: "negacao", frase: "___ 울어요? (por que)", opcoes: ["왜", "언제", "누가", "어디"], explica: "왜: por que." },

  // ----- Querer, poder, dever -----
  { id: "querer-1", tema: "querer", frase: "한국에 가___ 싶어요.", opcoes: ["고", "서", "지", "면"], explica: "Querer: 고 싶다." },
  { id: "querer-2", tema: "querer", frase: "한국어를 할 ___ 있어요.", opcoes: ["수", "줄이", "것", "때"], explica: "Poder: (으)ㄹ 수 있다." },
  { id: "querer-3", tema: "querer", frase: "내일 일찍 일어나___ 해요.", opcoes: ["야", "고", "서", "면"], explica: "Ter que: 아/어야 해요." },
  { id: "querer-4", tema: "querer", frase: "창문을 열어___ 돼요? (posso?)", opcoes: ["도", "야", "서", "고"], explica: "Permissão: 아/어도 돼요." },
  { id: "querer-5", tema: "querer", frase: "여기에서 담배를 피우___ 안 돼요.", opcoes: ["면", "도", "고", "지"], explica: "Proibição: (으)면 안 돼요." },

  // ----- Ligando frases -----
  { id: "ligando-1", tema: "ligando", frase: "비가 와___ 안 갔어요. (porque)", opcoes: ["서", "고", "지만", "면서"], explica: "Causa: 아/어서." },
  { id: "ligando-2", tema: "ligando", frase: "비싸___ 좋아요. (mas)", opcoes: ["지만", "서", "고", "니까"], explica: "Contraste: 지만." },
  { id: "ligando-3", tema: "ligando", frase: "음악을 들으___ 공부해요. (enquanto)", opcoes: ["면서", "니까", "지만", "려고"], explica: "Ao mesmo tempo: (으)면서." },
  { id: "ligando-4", tema: "ligando", frase: "추우___ 문을 닫으세요. (porque + ordem)", opcoes: ["니까", "서", "지만", "고"], explica: "Com ordem, a causa é (으)니까, não 아/어서." },
  { id: "ligando-5", tema: "ligando", frase: "영화를 보___ 가요. (para ver)", opcoes: ["러", "서", "면", "지만"], explica: "Ir para fazer algo: (으)러 가다." },

  // ----- Adjetivos e modificadores -----
  { id: "modificadores-1", tema: "modificadores", frase: "___ 꽃 (flor bonita)", opcoes: ["예쁜", "예쁘는", "예쁘", "예뻐요"], explica: "Adjetivo antes do nome: (으)ㄴ." },
  { id: "modificadores-2", tema: "modificadores", frase: "지금 ___ 책 (o livro que leio)", opcoes: ["읽는", "읽은", "읽을", "읽다"], explica: "Presente de verbo: 는." },
  { id: "modificadores-3", tema: "modificadores", frase: "어제 ___ 영화 (o filme que vi)", opcoes: ["본", "보는", "볼", "봤는"], explica: "Passado de verbo: (으)ㄴ." },
  { id: "modificadores-4", tema: "modificadores", frase: "내일 ___ 사람 (quem vou encontrar)", opcoes: ["만날", "만난", "만나는", "만났"], explica: "Futuro: (으)ㄹ." },
  { id: "modificadores-5", tema: "modificadores", frase: "춥다 antes de 날씨:", opcoes: ["추운", "춥은", "추은", "춥는"], explica: "ㅂ irregular: 추운." },

  // ----- Honorífico e níveis -----
  { id: "honorifico-1", tema: "honorifico", frase: "할머니가 ___. (está dormindo, com respeito)", opcoes: ["주무세요", "자세요", "잤어요", "자요"], explica: "O verbo especial de 자다 é 주무시다." },
  { id: "honorifico-2", tema: "honorifico", frase: "선생님, 식사 ___?", opcoes: ["하셨어요", "했어", "했니", "한다"], explica: "Com professor: honorífico 하셨어요." },
  { id: "honorifico-3", tema: "honorifico", frase: "(a um amigo) 어디 ___?", opcoes: ["가", "가십니까", "가세요", "갑니다"], explica: "반말: tira-se o 요." },
  { id: "honorifico-4", tema: "honorifico", frase: "가다 no estilo formal:", opcoes: ["갑니다", "가습니다", "가요", "간다"], explica: "Vogal + ㅂ니다." },
  { id: "honorifico-5", tema: "honorifico", frase: "할머니께 선물을 ___.", opcoes: ["드렸어요", "줬어요", "주셨어요", "받으셨어요"], explica: "\"Dar\" a alguém respeitado: 드리다." },

  // ----- Condição e tempo -----
  { id: "condicao-1", tema: "condicao", frase: "시간이 있___ 같이 가요. (se)", opcoes: ["으면", "어서", "지만", "고"], explica: "Condição: (으)면." },
  { id: "condicao-2", tema: "condicao", frase: "자기 ___에 이를 닦아요. (antes)", opcoes: ["전", "후", "때", "동안"], explica: "Antes de: 기 전에." },
  { id: "condicao-3", tema: "condicao", frase: "어렸을 ___ 브라질에 살았어요.", opcoes: ["때", "면", "후", "전"], explica: "\"Quando\": (으)ㄹ 때." },
  { id: "condicao-4", tema: "condicao", frase: "밥을 먹은 ___ 커피를 마셔요. (depois)", opcoes: ["후에", "전에", "동안", "때문에"], explica: "Depois de: (으)ㄴ 후에." },
  { id: "condicao-5", tema: "condicao", frase: "비가 와___ 갈 거예요. (mesmo que)", opcoes: ["도", "서", "야", "면"], explica: "Mesmo que: 아/어도." },

  // ----- Experiência e mudança -----
  { id: "experiencia-1", tema: "experiencia", frase: "한국에 간 ___ 있어요. (já fui)", opcoes: ["적이", "수", "것이", "때"], explica: "Experiência: (으)ㄴ 적이 있다." },
  { id: "experiencia-2", tema: "experiencia", frase: "이 옷을 입어 ___. (experimente)", opcoes: ["보세요", "주세요", "있어요", "버려요"], explica: "Experimentar: 아/어 보다." },
  { id: "experiencia-3", tema: "experiencia", frase: "날씨가 추워___. (esfriou)", opcoes: ["졌어요", "됐어요", "봤어요", "줬어요"], explica: "Adjetivo + 아/어지다: mudança." },
  { id: "experiencia-4", tema: "experiencia", frase: "한국 음식을 좋아하___ 됐어요.", opcoes: ["게", "서", "고", "지"], explica: "Verbo + 게 되다: passar a." },
  { id: "experiencia-5", tema: "experiencia", frase: "문이 열려 ___. (está aberta)", opcoes: ["있어요", "고 있어요", "봐요", "줘요"], explica: "Estado que continua: 아/어 있다." },

  // ----- Suposição e opinião -----
  { id: "suposicao-1", tema: "suposicao", frase: "내일 비가 ___ 것 같아요. (acho que vai)", opcoes: ["올", "온", "오는", "왔"], explica: "Futuro com 것 같다: (으)ㄹ." },
  { id: "suposicao-2", tema: "suposicao", frase: "같이 점심 먹을___?", opcoes: ["까요", "게요", "네요", "거든요"], explica: "Convite: (으)ㄹ까요?" },
  { id: "suposicao-3", tema: "suposicao", frase: "한국어를 배우___ 어려워요. (contexto)", opcoes: ["는데", "은데", "인데", "ㄴ데"], explica: "Verbo no presente: 는데." },
  { id: "suposicao-4", tema: "suposicao", frase: "늦을___ 몰라요. (talvez)", opcoes: ["지도", "까", "수", "것"], explica: "Talvez: (으)ㄹ지도 모르다." },
  { id: "suposicao-5", tema: "suposicao", frase: "밖에 비가 오___ 봐요. (deve estar)", opcoes: ["나", "게", "고", "지"], explica: "Suposição por indício: 나 보다." },

  // ----- Discurso indireto -----
  { id: "indireto-1", tema: "indireto", frase: "마리아가 내일 ___ 했어요. (disse que vem)", opcoes: ["온다고", "오다고", "오라고", "오자고"], explica: "Afirmação com verbo: ㄴ/는다고." },
  { id: "indireto-2", tema: "indireto", frase: "의사가 물을 많이 마시___ 했어요. (mandou)", opcoes: ["라고", "자고", "냐고", "다고"], explica: "Ordem: (으)라고." },
  { id: "indireto-3", tema: "indireto", frase: "친구가 같이 가___ 했어요. (sugeriu)", opcoes: ["자고", "라고", "냐고", "다고"], explica: "Convite: 자고." },
  { id: "indireto-4", tema: "indireto", frase: "브라질 사람___ 했어요.", opcoes: ["이라고", "다고", "는다고", "자고"], explica: "Nome: (이)라고." },
  { id: "indireto-5", tema: "indireto", frase: "내일 비가 온___. (dizem que)", opcoes: ["대요", "래요", "재요", "냬요"], explica: "Forma curta de 다고 해요: 대요." },

  // ----- Passiva e causativa -----
  { id: "causativa-1", tema: "causativa", frase: "산이 ___. (dá para ver)", opcoes: ["보여요", "봐요", "봤어요", "보아요"], explica: "Passiva de 보다: 보이다." },
  { id: "causativa-2", tema: "causativa", frase: "문이 ___. (se fechou)", opcoes: ["닫혔어요", "닫았어요", "닫어요", "닫겼어요"], explica: "Passiva de 닫다: 닫히다." },
  { id: "causativa-3", tema: "causativa", frase: "아이에게 밥을 ___. (dei de comer)", opcoes: ["먹였어요", "먹었어요", "먹혔어요", "먹어졌어요"], explica: "Causativa de 먹다: 먹이다." },
  { id: "causativa-4", tema: "causativa", frase: "전화가 ___. (a ligação caiu)", opcoes: ["끊겼어요", "끊었어요", "끊였어요", "끊어요"], explica: "Passiva de 끊다: 끊기다." },
  { id: "causativa-5", tema: "causativa", frase: "아기를 ___. (pus para dormir)", opcoes: ["재웠어요", "잤어요", "자였어요", "잠겼어요"], explica: "Causativa de 자다: 재우다." },

  // ----- Terminações com nuance -----
  { id: "nuance-1", tema: "nuance", frase: "와, 한국어 정말 잘하시___! (surpresa)", opcoes: ["네요", "거든요", "잖아요", "을까요"], explica: "Descoberta na hora: 네요." },
  { id: "nuance-2", tema: "nuance", frase: "오늘 일요일이___. (você sabe disso)", opcoes: ["잖아요", "거든요", "네요", "군"], explica: "Informação que os dois conhecem: 잖아요." },
  { id: "nuance-3", tema: "nuance", frase: "못 가요. 약속이 있___. (é que...)", opcoes: ["거든요", "잖아요", "네요", "을까요"], explica: "Motivo novo para quem ouve: 거든요." },
  { id: "nuance-4", tema: "nuance", frase: "배울___ 재미있어요. (quanto mais)", opcoes: ["수록", "때", "텐데", "뿐"], explica: "Quanto mais: (으)ㄹ수록." },
  { id: "nuance-5", tema: "nuance", frase: "넘어질 ___ 했어요. (quase caí)", opcoes: ["뻔", "척", "줄", "만"], explica: "Quase: (으)ㄹ 뻔하다." },

  // ----- Escrita formal e provérbios -----
  { id: "formal-1", tema: "formal", frase: "먹다 no estilo escrito (한다체):", opcoes: ["먹는다", "먹다요", "먹은다", "먹습니다"], explica: "Verbo com consoante: 는다." },
  { id: "formal-2", tema: "formal", frase: "Conectivo formal para \"portanto\":", opcoes: ["따라서", "그러나", "또한", "한편"], explica: "따라서 = portanto; 그러나 = no entanto." },
  { id: "formal-3", tema: "formal", frase: "뉴스에 ___ 인구가 감소하고 있다.", opcoes: ["따르면", "대해", "통해", "인해"], explica: "\"Segundo\": 에 따르면." },
  { id: "formal-4", tema: "formal", frase: "시작이 반이다 quer dizer:", opcoes: ["Começar já é meio caminho andado", "Falta metade", "O começo é o fim", "Dividir ao meio"], explica: "Ao pé da letra: o começo é metade." },
  { id: "formal-5", tema: "formal", frase: "발이 넓다 quer dizer:", opcoes: ["conhecer muita gente", "ter pé grande", "andar muito", "ser exigente"], explica: "Ter o \"pé largo\" é ter muitos contatos." },
];
