/*
  Roda das Letras — coreano. A roda usa a consoante inicial da primeira sílaba.
  Uma palavra por linha: resposta|pista|o que aparece depois (opcional).
  Cada consoante aparece uma vez por nível, na ordem do dicionário.
*/
export const NIVEIS = [
  { id: 'topik1', nome: 'TOPIK 1', tema: 'Palavras do dia a dia', pedido: 'Como se diz', palavras: `
가방|bolsa, mochila
나무|árvore
도서관|biblioteca
라면|lámen
머리|cabeça, cabelo
바다|mar
사과|maçã
아침|manhã
지하철|metrô
친구|amigo
커피|café
토요일|sábado
포도|uva
학교|escola` },
  { id: 'topik2', nome: 'TOPIK 2', tema: 'Passado com 요', pedido: 'Passado de', palavras: `
걸었어요|걷다|andar: ㄷ vira ㄹ
놀았어요|놀다|divertir-se
들었어요|듣다|ouvir: ㄷ vira ㄹ
마셨어요|마시다|beber
배웠어요|배우다|aprender
샀어요|사다|comprar
왔어요|오다|vir
좋아했어요|좋아하다|gostar
추웠어요|춥다|estar frio: ㅂ vira 우
켰어요|켜다|ligar (a luz)
탔어요|타다|pegar (ônibus, metrô)
팔았어요|팔다|vender
힘들었어요|힘들다|ser difícil, cansativo` },
  { id: 'topik34', nome: 'TOPIK 3 e 4', tema: 'Ideias e experiências', pedido: 'Como se diz', palavras: `
경험|experiência
노력|esforço
도전|desafio
미래|futuro
변화|mudança
성격|personalidade
약속|promessa, compromisso
준비|preparação
추억|lembrança querida
크기|tamanho
특징|característica
표현|expressão
환경|meio ambiente` },
  { id: 'topik56', nome: 'TOPIK 5 e 6', tema: 'Notícias e debates', pedido: 'Como se diz', palavras: `
갈등|conflito
논의|discussão de um tema
대책|medida contra um problema
모순|contradição
부담|peso, sobrecarga
신뢰|confiança
영향력|poder de influência
지속|continuidade
추세|tendência
타협|acordo em que os dois cedem
편견|preconceito
효율|eficiência` },
];
