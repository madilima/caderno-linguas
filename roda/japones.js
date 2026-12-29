/*
  Roda das Letras — japonês. A roda usa o primeiro kana da resposta.
  Uma palavra por linha: resposta em kana|pista|o que aparece depois (opcional).
  Cada kana aparece uma vez por nível, na ordem あいうえお.
*/
export const NIVEIS = [
  { id: 'n5', nome: 'N5', tema: 'Palavras do dia a dia', pedido: 'Como se diz', palavras: `
あめ|chuva|雨
いぬ|cachorro|犬
うみ|mar|海
えき|estação|駅
おかね|dinheiro|お金
かさ|guarda-chuva|傘
くるま|carro|車
さかな|peixe|魚
しんぶん|jornal|新聞
たまご|ovo|卵
つくえ|mesa, escrivaninha|机
てがみ|carta|手紙
なつ|verão|夏
ひと|pessoa|人
ふゆ|inverno|冬
みず|água|水
やま|montanha|山
りんご|maçã|em geral só em kana
わたし|eu|私` },
  { id: 'n4', nome: 'N4', tema: 'Forma て', pedido: 'Forma て de', palavras: `
あらって|あらう|洗って, lavar
いって|いく|行って, ir: é a exceção
うたって|うたう|歌って, cantar
えらんで|えらぶ|選んで, escolher
おきて|おきる|起きて, acordar
かいて|かく|書いて, escrever
きて|くる|来て, vir
して|する|fazer
たべて|たべる|食べて, comer
つかって|つかう|使って, usar
とって|とる|撮って, tirar (foto)
のんで|のむ|飲んで, beber
はなして|はなす|話して, falar
まって|まつ|待って, esperar
みて|みる|見て, ver
よんで|よむ|読んで, ler
わすれて|わすれる|忘れて, esquecer` },
  { id: 'n3', nome: 'N3', tema: 'Ideias e experiências', pedido: 'Como se diz', palavras: `
いけん|opinião|意見
うわさ|boato|噂
えいきょう|influência|影響
おもいで|lembrança|思い出
かんきょう|meio ambiente|環境
きかい|oportunidade|機会
けいけん|experiência|経験
さいふ|carteira|財布
しゅうかん|costume, hábito|習慣
せいこう|sucesso|成功
ちょうせん|desafio|挑戦
つごう|conveniência (de horário)|都合
どりょく|esforço|努力
なみだ|lágrima|涙
ぶんか|cultura|文化
まちがい|erro|間違い
みらい|futuro|未来
ゆめ|sonho|夢
りゆう|motivo|理由` },
  { id: 'n2n1', nome: 'N2 e N1', tema: 'Notícias e debates', pedido: 'Como se diz', palavras: `
あいまい|vago, ambíguo|曖昧
いよく|vontade, motivação|意欲
おせん|poluição|汚染
かくご|estar pronto para o pior|覚悟
くふう|solução engenhosa|工夫
けいこう|tendência|傾向
こうりつ|eficiência|効率
さべつ|discriminação|差別
しんらい|confiança|信頼
たいさく|medida contra um problema|対策
つうやく|intérprete, interpretação|通訳
とくちょう|característica|特徴
なっとく|aceitar por se convencer|納得
ふたん|peso, encargo|負担
へんけん|preconceito|偏見
むじゅん|contradição|矛盾
ようやく|resumo|要約
りんり|ética|倫理` },
];
