/*
  Banco de perguntas do Quiz de Espanhol.

  Cada pergunta:
    id       identificador fixo (o progresso salvo usa esse id; não renumere)
    tema     chave de TEMAS
    frase    o enunciado; "___" marca a lacuna
    opcoes   4 alternativas; a primeira é a certa (o jogo embaralha)
    explica  explicação curta, mostrada depois da resposta

  As regras estão nas aulas de espanhol/ (o número da aula aparece em TEMAS).
*/
export const TEMAS = {
  articulos: { nome: 'Artigos', aula: '01 e 02' },
  demostrativos: { nome: 'Demonstrativos e possessivos', aula: '03 e 04' },
  presente: { nome: 'Presente', aula: '07' },
  reflexivos: { nome: 'Verbos reflexivos', aula: '08' },
  gustar: { nome: 'Verbos como gustar', aula: '09' },
  indefinido: { nome: 'Pretérito indefinido', aula: '10' },
  perfecto: { nome: 'Pretérito perfecto', aula: '11' },
  imperfecto: { nome: 'Pretérito imperfecto', aula: '12' },
  pluscuamperfecto: { nome: 'Pluscuamperfecto', aula: '13' },
  ira: { nome: 'Ir a + infinitivo', aula: '14' },
  futuro: { nome: 'Futuro simple', aula: '15' },
  condicional: { nome: 'Condicional', aula: '16' },
  obligacion: { nome: 'Tener que / hay que', aula: '17' },
  serestar: { nome: "Ser e estar", aula: '18' },
  objeto: { nome: "Pronomes de objeto", aula: '19' },
  porpara: { nome: "Por e para", aula: '20' },
  imperativo: { nome: "Imperativo", aula: '21' },
  subjpresente: { nome: "Presente do subjuntivo", aula: '22' },
  modo: { nome: "Indicativo ou subjuntivo", aula: '23' },
  hipotesis: { nome: "Subjuntivo passado e hipóteses", aula: '24' },
  indirecto: { nome: "Discurso indireto", aula: '25' },
  perifrasis: { nome: "Perífrases verbais", aula: '26' },
  se: { nome: "Passiva e usos de se", aula: '27' },
  relativos: { nome: "Relativos", aula: '28' },
  cambio: { nome: "Verbos de mudança", aula: '29' },
  conectores: { nome: "Conectores e argumentação", aula: '30' },
  registro: { nome: "Registro e variedades", aula: '31' },
  modismos: { nome: "Expressões e falsos amigos", aula: '32' },
  vocabulario: { nome: 'Falsos amigos e gênero', aula: 'README' },
};

export const PERGUNTAS = [
  // ----- Artigos -----
  { id: 'art-1', tema: 'articulos', frase: 'Tengo ___ amiga en Sevilla.', opcoes: ['una', 'un', 'uno', 'la'], explica: '"Amiga" é feminino singular: una.' },
  { id: 'art-2', tema: 'articulos', frase: '___ agua está muy fría.', opcoes: ['El', 'La', 'Lo', 'Los'], explica: '"Agua" é feminina, mas começa com a tônico: el agua (e "el agua fría").' },
  { id: 'art-3', tema: 'articulos', frase: 'Vamos ___ cine esta noche.', opcoes: ['al', 'a el', 'a lo', 'el'], explica: 'a + el vira "al" (contração obrigatória).' },
  { id: 'art-4', tema: 'articulos', frase: 'Son ___ tres y media.', opcoes: ['las', 'los', 'la', 'a las'], explica: 'Horas usam o artigo feminino: son las tres (horas).' },
  { id: 'art-5', tema: 'articulos', frase: 'Vengo ___ mercado.', opcoes: ['del', 'de el', 'de lo', 'do'], explica: 'de + el vira "del". "Do" é português.' },
  { id: 'art-6', tema: 'articulos', frase: '___ lunes tengo clase de yoga. (= toda segunda)', opcoes: ['Los', 'En los', 'Las', 'Unos'], explica: 'Dias da semana repetidos: "los lunes", sem preposição.' },
  { id: 'art-7', tema: 'articulos', frase: 'Mi hermana es ___ profesora.', opcoes: ['(sem artigo)', 'una', 'la', 'un'], explica: 'Profissão depois de "ser" não leva artigo: "Es profesora".' },
  { id: 'art-8', tema: 'articulos', frase: '¿Dónde están ___ llaves?', opcoes: ['las', 'los', 'les', 'unas'], explica: '"Llaves" é feminino plural e já sabemos quais são: las.' },

  // ----- Demonstrativos e possessivos -----
  { id: 'dem-1', tema: 'demostrativos', frase: '___ libro que tengo en la mano es mío. (perto de mim)', opcoes: ['Este', 'Ese', 'Aquel', 'Esto'], explica: 'Perto de quem fala: este.' },
  { id: 'dem-2', tema: 'demostrativos', frase: '¿Ves ___ montañas de allá lejos?', opcoes: ['aquellas', 'esas', 'estas', 'aquellos'], explica: 'Longe dos dois: aquel/aquella; "montañas" é feminino plural.' },
  { id: 'dem-3', tema: 'demostrativos', frase: '¿Qué es ___? (algo que não sei o que é)', opcoes: ['esto', 'este', 'esta', 'estos'], explica: 'Para algo desconhecido usa-se o neutro: esto, eso, aquello.' },
  { id: 'dem-4', tema: 'demostrativos', frase: 'Ana vive con ___ padres.', opcoes: ['sus', 'su', 'suyos', 'los sus'], explica: 'Possessivo antes do substantivo plural: sus padres.' },
  { id: 'dem-5', tema: 'demostrativos', frase: '¿Es ___ coche? —Sí, es ___.', opcoes: ['tu / mío', 'tú / mi', 'tu / mi', 'tuyo / mío'], explica: 'Antes do substantivo: tu. Sozinho, depois de "es": mío.' },
  { id: 'dem-6', tema: 'demostrativos', frase: 'Estos son ___ hijos. (de nós)', opcoes: ['nuestros', 'nuestro', 'nuestras', 'nosotros'], explica: '"Nuestro" concorda com a coisa possuída: hijos → nuestros.' },
  { id: 'dem-7', tema: 'demostrativos', frase: 'Qual frase está certa?', opcoes: ['Mi casa es grande.', 'La mi casa es grande.', 'Mía casa es grande.', 'Mí casa es grande.'], explica: 'Em espanhol o possessivo antes do substantivo não leva artigo: mi casa.' },

  // ----- Presente -----
  { id: 'pre-1', tema: 'presente', frase: 'Nosotros ___ en una oficina. (trabajar)', opcoes: ['trabajamos', 'trabajemos', 'trabajáis', 'trabajan'], explica: '-ar, nosotros: -amos.' },
  { id: 'pre-2', tema: 'presente', frase: '¿Vosotros ___ carne? (comer)', opcoes: ['coméis', 'comáis', 'comís', 'comen'], explica: '-er, vosotros: -éis → coméis.' },
  { id: 'pre-3', tema: 'presente', frase: 'Ellos ___ en Lima. (vivir)', opcoes: ['viven', 'vivan', 'vivien', 'vivimos'], explica: '-ir, ellos: -en → viven.' },
  { id: 'pre-4', tema: 'presente', frase: 'Tú ___ muy bien. (cantar)', opcoes: ['cantas', 'cantes', 'cantás', 'canta'], explica: 'Tú: -as. "Cantás" é a forma do voseo (Argentina), com "vos".' },
  { id: 'pre-5', tema: 'presente', frase: 'Usted ___ español muy bien. (hablar)', opcoes: ['habla', 'hablas', 'hablan', 'hablás'], explica: '"Usted" conjuga como él/ella: habla.' },
  { id: 'pre-6', tema: 'presente', frase: 'Mis amigos y yo ___ mucho. (leer)', opcoes: ['leemos', 'leen', 'leímos', 'lemos'], explica: '"Mis amigos y yo" = nosotros: leemos.' },
  { id: 'pre-7', tema: 'presente', frase: 'Ella ___ cartas a su abuela. (escribir)', opcoes: ['escribe', 'escriba', 'escrive', 'escribí'], explica: '-ir, ella: -e. Em espanhol é com b: escribir.' },

  // ----- Reflexivos -----
  { id: 'ref-1', tema: 'reflexivos', frase: 'Yo ___ a las siete.', opcoes: ['me levanto', 'levanto', 'se levanto', 'me levanta'], explica: 'O reflexivo é obrigatório: me levanto.' },
  { id: 'ref-2', tema: 'reflexivos', frase: '¿A qué hora ___ tú?', opcoes: ['te acuestas', 'te acostas', 'se acuesta', 'acuestas'], explica: 'Acostarse é o → ue: te acuestas.' },
  { id: 'ref-3', tema: 'reflexivos', frase: 'Lourdes ___ a su bebé.', opcoes: ['baña', 'se baña', 'te baña', 'se bañan'], explica: 'Ela dá banho em outra pessoa: sem pronome reflexivo.' },
  { id: 'ref-4', tema: 'reflexivos', frase: 'Los niños ___ solos.', opcoes: ['se visten', 'se vesten', 'nos vestimos', 'visten'], explica: 'Vestirse é e → i: se visten.' },
  { id: 'ref-5', tema: 'reflexivos', frase: 'Tengo que ___ temprano mañana.', opcoes: ['levantarme', 'levantarse', 'me levantar', 'levantar'], explica: 'No infinitivo o pronome concorda com a pessoa: levantarme.' },
  { id: 'ref-6', tema: 'reflexivos', frase: 'Siempre ___ la cara con agua fría.', opcoes: ['me lavo', 'lavo mi', 'me lavo mi', 'lavo'], explica: 'Parte do corpo: reflexivo + artigo (me lavo la cara), não possessivo.' },
  { id: 'ref-7', tema: 'reflexivos', frase: '¿Te ___ de mí? (lembrar-se)', opcoes: ['acuerdas', 'despiertas', 'acordas', 'recuerdas'], explica: 'Acordarse de = lembrar-se de. "Acordar" do sono é despertarse.' },
  { id: 'ref-8', tema: 'reflexivos', frase: 'En las fiestas nosotros ___ mucho.', opcoes: ['nos divertimos', 'nos divertemos', 'nos diviertimos', 'se divierten'], explica: 'Nosotros não muda a vogal (verbo bota): nos divertimos.' },

  // ----- Gustar -----
  { id: 'gus-1', tema: 'gustar', frase: 'Me ___ los gatos.', opcoes: ['gustan', 'gusta', 'gusto', 'gustas'], explica: 'O verbo concorda com o que agrada: los gatos (plural) → gustan.' },
  { id: 'gus-2', tema: 'gustar', frase: 'A mis padres ___ viajar.', opcoes: ['les gusta', 'le gustan', 'les gustan', 'gustan'], explica: 'A ellos → les. Infinitivo → gusta (singular).' },
  { id: 'gus-3', tema: 'gustar', frase: 'Me ___ bailar y cantar.', opcoes: ['gusta', 'gustan', 'gusto', 'gustamos'], explica: 'Vários infinitivos continuam no singular: me gusta bailar y cantar.' },
  { id: 'gus-4', tema: 'gustar', frase: 'A mí me encanta el fútbol. —A mí ___.', opcoes: ['también', 'tampoco', 'sí', 'no'], explica: 'Concordar com frase afirmativa: también.' },
  { id: 'gus-5', tema: 'gustar', frase: 'No me gusta el café. —A mí ___.', opcoes: ['tampoco', 'también', 'sí', 'ni'], explica: 'Concordar com frase negativa: tampoco.' },
  { id: 'gus-6', tema: 'gustar', frase: 'A Luisa ___ las muelas.', opcoes: ['le duelen', 'le duele', 'la duelen', 'se duelen'], explica: 'Doler funciona como gustar: le + duelen (las muelas, plural).' },
  { id: 'gus-7', tema: 'gustar', frase: 'Esta chaqueta te ___ corta.', opcoes: ['queda', 'quedas', 'quedan', 'quedo'], explica: 'Quedar (ficar, roupa) funciona como gustar: la chaqueta → queda.' },
  { id: 'gus-8', tema: 'gustar', frase: '¿Os ___ las naranjas?', opcoes: ['gustan', 'gusta', 'gustáis', 'gustamos'], explica: 'Las naranjas (plural) → gustan; "os" é a vosotros.' },

  // ----- Pretérito indefinido -----
  { id: 'ind-1', tema: 'indefinido', frase: 'Ayer ___ con Paula. (comer, yo)', opcoes: ['comí', 'como', 'comía', 'he comido'], explica: '"Ayer" pede indefinido. -er, yo: -í.' },
  { id: 'ind-2', tema: 'indefinido', frase: '¿Qué ___ el fin de semana pasado? (hacer, tú)', opcoes: ['hiciste', 'hicistes', 'haciste', 'hizo'], explica: 'Hacer → hic-; tú: -iste, sem -s final.' },
  { id: 'ind-3', tema: 'indefinido', frase: 'El año pasado ___ a París. (ir, yo)', opcoes: ['fui', 'iba', 'fue', 'he ido'], explica: 'Ir no indefinido: fui, fuiste, fue...' },
  { id: 'ind-4', tema: 'indefinido', frase: 'Hace tres años ___ en Perú. (estar, nosotros)', opcoes: ['estuvimos', 'estamos', 'estábamos', 'estuvemos'], explica: 'Estar → estuv- + imos.' },
  { id: 'ind-5', tema: 'indefinido', frase: 'Ellos no ___ la verdad. (decir)', opcoes: ['dijeron', 'dijieron', 'decieron', 'dicieron'], explica: 'Raiz com j perde o i: dijeron (como trajeron).' },
  { id: 'ind-6', tema: 'indefinido', frase: 'Mi abuela ___ la siesta. (dormir)', opcoes: ['durmió', 'dormió', 'durmía', 'dormí'], explica: 'Dormir muda o → u na 3ª pessoa: durmió, durmieron.' },
  { id: 'ind-7', tema: 'indefinido', frase: 'Ella ___ el periódico. (leer)', opcoes: ['leyó', 'leió', 'leó', 'lió'], explica: 'Vogal + -er/-ir: i vira y na 3ª pessoa: leyó.' },
  { id: 'ind-8', tema: 'indefinido', frase: 'Yo ___ tarde a clase. (llegar)', opcoes: ['llegué', 'llegé', 'llegó', 'llege'], explica: '-gar → -gué no yo, para manter o som do g.' },
  { id: 'ind-9', tema: 'indefinido', frase: 'Carmen ___ una ensalada. (pedir)', opcoes: ['pidió', 'pedió', 'pedí', 'pidío'], explica: 'Pedir muda e → i na 3ª pessoa: pidió.' },
  { id: 'ind-10', tema: 'indefinido', frase: 'Frida Kahlo ___ en 1907. (nacer)', opcoes: ['nació', 'nacía', 'ha nacido', 'nacíó'], explica: 'Data concreta e fato terminado: nació.' },

  // ----- Pretérito perfecto -----
  { id: 'per-1', tema: 'perfecto', frase: 'Hoy ___ mucho. (trabajar, yo)', opcoes: ['he trabajado', 'he trabajada', 'tengo trabajado', 'trabajaba'], explica: '"Hoy" é período aberto: pretérito perfecto (haber + particípio).' },
  { id: 'per-2', tema: 'perfecto', frase: '¿___ alguna vez en Lisboa? (estar, tú)', opcoes: ['Has estado', 'Has estada', 'Estabas', 'Tienes estado'], explica: 'Experiência de vida com "alguna vez": perfecto.' },
  { id: 'per-3', tema: 'perfecto', frase: 'Particípio de "escribir":', opcoes: ['escrito', 'escribido', 'escrivido', 'escrebido'], explica: 'Irregular: escrito.' },
  { id: 'per-4', tema: 'perfecto', frase: 'Particípio de "volver":', opcoes: ['vuelto', 'volvido', 'voltado', 'vuelvido'], explica: 'Irregular: vuelto (e devolver → devuelto).' },
  { id: 'per-5', tema: 'perfecto', frase: 'Qual está certa?', opcoes: ['Ya he comido.', 'He ya comido.', 'He comido ya no.', 'Ya tengo comido.'], explica: '"Haber" e particípio não se separam; "ya" vai antes ou no fim.' },
  { id: 'per-6', tema: 'perfecto', frase: '¿Lo ___? (ver, vosotros)', opcoes: ['habéis visto', 'habéis vido', 'habéis veído', 'han visto'], explica: 'Ver → visto. Vosotros: habéis.' },
  { id: 'per-7', tema: 'perfecto', frase: 'Esta semana ___ dos veces. (llover)', opcoes: ['ha llovido', 'llovía', 'he llovido', 'ha llovida'], explica: '"Esta semana" ainda não acabou: perfecto. Llover é impessoal: ha.' },
  { id: 'per-8', tema: 'perfecto', frase: 'Ayer ___ al banco. (ir, yo)', opcoes: ['fui', 'he ido', 'iba', 'había ido'], explica: '"Ayer" é período fechado: indefinido, não perfecto.' },

  // ----- Pretérito imperfecto -----
  { id: 'imp-1', tema: 'imperfecto', frase: 'De niña ___ en la calle. (jugar, yo)', opcoes: ['jugaba', 'jugué', 'jugaría', 'he jugado'], explica: 'Hábito no passado: imperfecto.' },
  { id: 'imp-2', tema: 'imperfecto', frase: 'Mi abuelo ___ alto y delgado. (ser)', opcoes: ['era', 'fue', 'estaba', 'sería'], explica: 'Descrição no passado: imperfecto. Ser: era.' },
  { id: 'imp-3', tema: 'imperfecto', frase: 'Antes nosotros ___ a la playa en agosto. (ir)', opcoes: ['íbamos', 'ibamos', 'fuimos', 'iríamos'], explica: 'Hábito: imperfecto. Ir: íbamos, com acento.' },
  { id: 'imp-4', tema: 'imperfecto', frase: 'Como ___ mucho, no salimos. (llover)', opcoes: ['llovía', 'llovió', 'ha llovido', 'lloverá'], explica: 'Circunstância/causa de outra ação passada: imperfecto.' },
  { id: 'imp-5', tema: 'imperfecto', frase: 'Antonio ___ en París hasta 1998. (vivir)', opcoes: ['vivió', 'vivía', 'vivirá', 'vive'], explica: 'Duração delimitada (hasta 1998): indefinido.' },
  { id: 'imp-6', tema: 'imperfecto', frase: '¿___ dibujos animados de pequeño? (ver, tú)', opcoes: ['Veías', 'Vías', 'Viste', 'Verías'], explica: 'Ver é irregular no imperfecto: veía, veías...' },
  { id: 'imp-7', tema: 'imperfecto', frase: 'Yo ___ cuando sonó el teléfono. (dormir)', opcoes: ['dormía', 'dormí', 'durmió', 'dormiré'], explica: 'Ação em andamento interrompida por outra: imperfecto + indefinido.' },
  { id: 'imp-8', tema: 'imperfecto', frase: 'Cuando Luisa ___ 10 años, le regalaron una muñeca. (tener)', opcoes: ['tenía', 'tuvo', 'tiene', 'tendría'], explica: 'Idade no passado: imperfecto.' },

  // ----- Pluscuamperfecto -----
  { id: 'plu-1', tema: 'pluscuamperfecto', frase: 'Cuando llegué, la película ya ___. (empezar)', opcoes: ['había empezado', 'ha empezado', 'empezaba', 'empezó'], explica: 'Ação anterior a outra passada: había + particípio.' },
  { id: 'plu-2', tema: 'pluscuamperfecto', frase: 'Antes de este viaje, nunca ___ la nieve. (ver, ellos)', opcoes: ['habían visto', 'habían vido', 'han visto', 'veían'], explica: 'Experiência anterior a um momento passado. Ver → visto.' },
  { id: 'plu-3', tema: 'pluscuamperfecto', frase: 'Rosa no estaba: ___. (salir)', opcoes: ['había salido', 'tenía salido', 'habría salido', 'salía'], explica: 'O auxiliar é sempre haber: había salido.' },
  { id: 'plu-4', tema: 'pluscuamperfecto', frase: 'Estaba cansada porque ___ mucho. (trabajar, yo)', opcoes: ['había trabajado', 'he trabajado', 'trabajaré', 'habré trabajado'], explica: 'Causa anterior a um estado passado: pluscuamperfecto.' },
  { id: 'plu-5', tema: 'pluscuamperfecto', frase: 'Cuando la policía llegó, los ladrones ya ___.', opcoes: ['se habían escapado', 'habían se escapado', 'se han escapado', 'escaparon ya'], explica: 'O pronome vai antes de haber: se habían escapado.' },
  { id: 'plu-6', tema: 'pluscuamperfecto', frase: 'Mi marido ___ la tesis antes de conocerme. (hacer)', opcoes: ['había hecho', 'había hacido', 'ha hecho', 'hizo ya'], explica: 'Hacer → hecho.' },

  // ----- Ir a + infinitivo -----
  { id: 'ira-1', tema: 'ira', frase: 'Este fin de semana ___ a mis padres.', opcoes: ['voy a ver', 'voy ver', 'vaya a ver', 'voy de ver'], explica: 'Ir + a + infinitivo: a preposição "a" é obrigatória.' },
  { id: 'ira-2', tema: 'ira', frase: 'Mira esas nubes: ___ llover.', opcoes: ['va a', 'van a', 'vas a', 'va'], explica: 'Llover é impessoal: va a llover.' },
  { id: 'ira-3', tema: 'ira', frase: 'Qual está certa?', opcoes: ['Me voy a duchar.', 'Voy a me duchar.', 'Voy me a duchar.', 'Voy a duchar me.'], explica: 'O pronome vai antes de "ir" ou grudado no infinitivo (voy a ducharme).' },
  { id: 'ira-4', tema: 'ira', frase: 'Hace calor, ___ la ventana.', opcoes: ['voy a abrir', 'abriré mañana', 'iba a abrir', 'voy abrir'], explica: 'Decisão do momento: ir a + infinitivo.' },
  { id: 'ira-5', tema: 'ira', frase: '¿Vosotros ___ de vacaciones este año?', opcoes: ['vais a ir', 'vais ir', 'vayáis a ir', 'van a ir'], explica: 'Vosotros: vais a + infinitivo.' },
  { id: 'ira-6', tema: 'ira', frase: 'Mi hermano ___ este verano.', opcoes: ['va a casarse', 'va a se casar', 'se va casar', 'va casarse'], explica: 'Pronome grudado no infinitivo (ou "se va a casar").' },

  // ----- Futuro simple -----
  { id: 'fut-1', tema: 'futuro', frase: 'Mañana ___ en el sur. (llover)', opcoes: ['lloverá', 'llovería', 'llovió', 'llueva'], explica: 'Previsão: futuro simple.' },
  { id: 'fut-2', tema: 'futuro', frase: 'Te lo ___ mañana. (decir, yo)', opcoes: ['diré', 'deciré', 'diría', 'dijeré'], explica: 'Decir tem raiz irregular no futuro: dir- → diré.' },
  { id: 'fut-3', tema: 'futuro', frase: '¿___ a mi fiesta? (venir, tú)', opcoes: ['Vendrás', 'Venirás', 'Venderás', 'Vendrías'], explica: 'Venir → vendr-: vendrás.' },
  { id: 'fut-4', tema: 'futuro', frase: 'Nosotros ___ la cena esta noche. (hacer)', opcoes: ['haremos', 'haceremos', 'haríamos', 'hacemos'], explica: 'Hacer → har-: haremos.' },
  { id: 'fut-5', tema: 'futuro', frase: 'Dentro de 50 años no ___ tantas guerras. (haber)', opcoes: ['habrá', 'haberá', 'habrán', 'hay'], explica: '"Hay" no futuro é "habrá" (sempre singular).' },
  { id: 'fut-6', tema: 'futuro', frase: '¿Has llamado a tus padres? —No, ___ luego.', opcoes: ['los llamaré', 'llamaré los', 'les llamaría', 'los llamé'], explica: 'Promessa: futuro, com o pronome antes do verbo.' },
  { id: 'fut-7', tema: 'futuro', frase: 'Ellos ___ temprano. (salir)', opcoes: ['saldrán', 'salirán', 'saldrían', 'salgarán'], explica: 'Salir → saldr-: saldrán.' },

  // ----- Condicional -----
  { id: 'con-1', tema: 'condicional', frase: 'Me ___ visitar México. (encantar)', opcoes: ['encantaría', 'encanta', 'encantaba', 'encantó'], explica: 'Desejo: condicional.' },
  { id: 'con-2', tema: 'condicional', frase: 'Está buena, pero ___ mejor con menos sal. (estar)', opcoes: ['estaría', 'estará', 'estaba', 'está'], explica: 'Possibilidade teórica: condicional.' },
  { id: 'con-3', tema: 'condicional', frase: '___ dormir más, Raúl. (deber, tú)', opcoes: ['Deberías', 'Debías', 'Deberás', 'Debes de'], explica: 'Conselho: deberías + infinitivo.' },
  { id: 'con-4', tema: 'condicional', frase: 'Yo que tú, no ___ nada. (decir)', opcoes: ['diría', 'deciría', 'diré', 'decía'], explica: 'Decir → dir- também no condicional: diría.' },
  { id: 'con-5', tema: 'condicional', frase: '¿___ abrir la ventana, por favor? (poder, usted)', opcoes: ['Podría', 'Podrías', 'Podía', 'Poderá'], explica: 'Pedido educado: podría (usted).' },
  { id: 'con-6', tema: 'condicional', frase: 'Me ___ ser actor. (Ainda não sou; é um sonho.)', opcoes: ['gustaría', 'gusta', 'gustó', 'gustaba'], explica: 'Desejo irreal: gustaría. "Me gusta ser actor" = já sou.' },
  { id: 'con-7', tema: 'condicional', frase: 'Juan dijo que ___ las entradas. (sacar)', opcoes: ['sacaría', 'sacará', 'sacaba', 'saque'], explica: 'Futuro visto do passado: condicional.' },
  { id: 'con-8', tema: 'condicional', frase: 'Nosotros ___ cenar en casa. (preferir, no condicional)', opcoes: ['preferiríamos', 'preferíamos', 'prefiriríamos', 'preferimos'], explica: 'Infinitivo inteiro + -íamos: preferiríamos.' },

  // ----- Obrigação -----
  { id: 'obl-1', tema: 'obligacion', frase: 'En la biblioteca ___ hablar bajo.', opcoes: ['hay que', 'tengo que', 'hay de', 'hay'], explica: 'Regra geral, para todo mundo: hay que.' },
  { id: 'obl-2', tema: 'obligacion', frase: 'Hoy ___ hacer muchas cosas. (yo)', opcoes: ['tengo que', 'hay que', 'tengo de', 'tengo'], explica: 'Obrigação pessoal: tener que.' },
  { id: 'obl-3', tema: 'obligacion', frase: 'Si quieres aprobar, ___ estudiar más.', opcoes: ['tienes que', 'hay que', 'tienes', 'tienes de'], explica: 'Obrigação de "tú": tienes que.' },
  { id: 'obl-4', tema: 'obligacion', frase: 'Vosotros dos ___ colocar el sofá.', opcoes: ['tenéis que', 'tienen que', 'hay que', 'tenéis'], explica: 'Vosotros: tenéis que.' },
  { id: 'obl-5', tema: 'obligacion', frase: 'No ___ traer nada a la fiesta. (não precisa)', opcoes: ['hace falta', 'hay', 'tiene', 'falta que'], explica: '"No hace falta" + infinitivo = não precisa.' },
  { id: 'obl-6', tema: 'obligacion', frase: 'En Japón ___ quitarse los zapatos al entrar en casa.', opcoes: ['hay que', 'hayn que', 'tienen', 'hay de'], explica: '"Hay que" é impessoal e nunca muda.' },

  // ----- Ser e estar -----
  { id: "serestar-1", tema: "serestar", frase: "¿Dónde ___ el baño?", opcoes: ["está", "es", "hay", "son"], explica: "Localização de lugares: estar, mesmo que o português use \"é\"." },
  { id: "serestar-2", tema: "serestar", frase: "La reunión ___ en la sala 3.", opcoes: ["es", "está", "hay", "son"], explica: "Evento que acontece: ser." },
  { id: "serestar-3", tema: "serestar", frase: "¡Date prisa! ¿Ya ___ lista?", opcoes: ["estás", "eres", "es", "estar"], explica: "Estar listo = estar pronto. Ser listo = ser inteligente." },
  { id: "serestar-4", tema: "serestar", frase: "Este profesor ___ aburrido: todos se duermen. (= é chato)", opcoes: ["es", "está", "son", "estar"], explica: "Ser aburrido = ser chato. Estar aburrido = estar entediado." },
  { id: "serestar-5", tema: "serestar", frase: "No comas esa manzana, ___ verde. (= não madura)", opcoes: ["está", "es", "son", "ser"], explica: "Estar verde = não estar maduro." },
  { id: "serestar-6", tema: "serestar", frase: "Estoy de acuerdo ___ que hay que cambiar.", opcoes: ["en", "de", "para", "a"], explica: "Estar de acuerdo en que + frase." },

  // ----- Pronomes de objeto -----
  { id: "objeto-1", tema: "objeto", frase: "¿Conoces a Laura? —Sí, ___ conozco.", opcoes: ["la", "le", "lo", "se"], explica: "Objeto direto feminino: la." },
  { id: "objeto-2", tema: "objeto", frase: "¿Le diste el libro a Ana? —Sí, ___ di.", opcoes: ["se lo", "le lo", "lo le", "se le"], explica: "Le + lo vira se lo." },
  { id: "objeto-3", tema: "objeto", frase: "Veo ___ mi hermano todos los días.", opcoes: ["a", "(nada)", "al", "en"], explica: "Pessoa como objeto direto leva a." },
  { id: "objeto-4", tema: "objeto", frase: "¡No ___! (isso, a mim)", opcoes: ["me lo digas", "dígasmelo", "me lo di", "lo me digas"], explica: "No negativo, os pronomes vão antes, com o indireto primeiro." },
  { id: "objeto-5", tema: "objeto", frase: "Voy a ___. (o carro)", opcoes: ["comprarlo", "lo comprar", "comprarle", "compro lo"], explica: "Com infinitivo, o pronome vai colado no fim." },
  { id: "objeto-6", tema: "objeto", frase: "___ di las llaves a mis padres.", opcoes: ["Les", "Los", "Se", "Las"], explica: "O objeto indireto aparece repetido: les... a mis padres." },

  // ----- Por e para -----
  { id: "porpara-1", tema: "porpara", frase: "Gracias ___ tu ayuda.", opcoes: ["por", "para", "de", "con"], explica: "Agradecer por um motivo: por." },
  { id: "porpara-2", tema: "porpara", frase: "Necesito el informe ___ el lunes. (prazo)", opcoes: ["para", "por", "en", "a"], explica: "Prazo: para." },
  { id: "porpara-3", tema: "porpara", frase: "Paseamos ___ el parque.", opcoes: ["por", "para", "a", "de"], explica: "Lugar por onde se passa: por." },
  { id: "porpara-4", tema: "porpara", frase: "Lo compré ___ veinte euros.", opcoes: ["por", "para", "de", "con"], explica: "Preço, troca: por." },
  { id: "porpara-5", tema: "porpara", frase: "Lleva paraguas ___ si acaso.", opcoes: ["por", "para", "en", "con"], explica: "Expressão fixa: por si acaso." },
  { id: "porpara-6", tema: "porpara", frase: "¿___ no viniste?", opcoes: ["Por qué", "Porque", "Porqué", "Para que"], explica: "Pergunta: por qué, separado e com acento." },

  // ----- Imperativo -----
  { id: "imperativo-1", tema: "imperativo", frase: "(tú) ___ la mesa, por favor.", opcoes: ["Pon", "Pone", "Ponga", "Pones"], explica: "Imperativo irregular de poner com tú: pon." },
  { id: "imperativo-2", tema: "imperativo", frase: "(tú) No ___ tarde.", opcoes: ["llegues", "llega", "llegas", "llegue"], explica: "O negativo usa o subjuntivo: no llegues." },
  { id: "imperativo-3", tema: "imperativo", frase: "(usted) ___ un momento, por favor.", opcoes: ["Espere", "Espera", "Esperes", "Esperad"], explica: "Com usted: espere." },
  { id: "imperativo-4", tema: "imperativo", frase: "(tú) ___ aquí ahora mismo.", opcoes: ["Ven", "Viene", "Vengas", "Vienes"], explica: "Imperativo de venir com tú: ven." },
  { id: "imperativo-5", tema: "imperativo", frase: "(vosotros) ___ la verdad.", opcoes: ["Decid", "Decir", "Digáis", "Dicen"], explica: "Vosotros: troca o -r por -d." },
  { id: "imperativo-6", tema: "imperativo", frase: "(usted) ___, ¿dónde está la estación?", opcoes: ["Perdone", "Perdona", "Perdonas", "Perdonad"], explica: "Formal: perdone." },

  // ----- Presente do subjuntivo -----
  { id: "subjpresente-1", tema: "subjpresente", frase: "Quiero que ___ conmigo. (tú)", opcoes: ["vengas", "vienes", "venir", "vendrás"], explica: "Desejo sobre outra pessoa: subjuntivo." },
  { id: "subjpresente-2", tema: "subjpresente", frase: "Ojalá ___ sol mañana.", opcoes: ["haga", "hace", "hará", "hacer"], explica: "Ojalá sempre pede subjuntivo." },
  { id: "subjpresente-3", tema: "subjpresente", frase: "Es importante que ___ bien. (vosotros)", opcoes: ["durmáis", "dormís", "dormáis", "dormir"], explica: "Verbos em -ir mudam também em vosotros: durmáis." },
  { id: "subjpresente-4", tema: "subjpresente", frase: "Quiero ___ médica. (eu mesma)", opcoes: ["ser", "que sea", "sea", "que soy"], explica: "Mesmo sujeito: infinitivo." },
  { id: "subjpresente-5", tema: "subjpresente", frase: "Me alegra que ___ aquí. (tú)", opcoes: ["estés", "estás", "estar", "estarás"], explica: "Sentimento: subjuntivo." },
  { id: "subjpresente-6", tema: "subjpresente", frase: "Dice mi madre que ___ a cenar ya. (ordem, tú)", opcoes: ["vengas", "vienes", "vendrás", "venir"], explica: "Decir que + ordem pede subjuntivo." },

  // ----- Indicativo ou subjuntivo -----
  { id: "modo-1", tema: "modo", frase: "No creo que ___ verdad.", opcoes: ["sea", "es", "será", "ser"], explica: "Opinião negada: subjuntivo." },
  { id: "modo-2", tema: "modo", frase: "Creo que ___ razón. (tú)", opcoes: ["tienes", "tengas", "tener", "tuvieras"], explica: "Opinião afirmada: indicativo." },
  { id: "modo-3", tema: "modo", frase: "Cuando ___ a casa, te llamaré.", opcoes: ["llegue", "llego", "llegaré", "llegar"], explica: "Cuando + futuro pede presente do subjuntivo." },
  { id: "modo-4", tema: "modo", frase: "A lo mejor ___ mañana.", opcoes: ["viene", "venga", "venir", "viniera"], explica: "A lo mejor pede indicativo." },
  { id: "modo-5", tema: "modo", frase: "Te lo explico para que lo ___.", opcoes: ["entiendas", "entiendes", "entender", "entenderás"], explica: "Para que: sempre subjuntivo." },
  { id: "modo-6", tema: "modo", frase: "No hay nadie que ___ la respuesta.", opcoes: ["sepa", "sabe", "sabrá", "saber"], explica: "Algo que não existe: subjuntivo." },

  // ----- Subjuntivo passado e hipóteses -----
  { id: "hipotesis-1", tema: "hipotesis", frase: "Si ___ dinero, viajaría más.", opcoes: ["tuviera", "tendría", "tengo", "tenga"], explica: "Hipótese irreal: si + imperfeito do subjuntivo." },
  { id: "hipotesis-2", tema: "hipotesis", frase: "Si mañana ___, nos quedamos en casa.", opcoes: ["llueve", "llueva", "lloverá", "lloviera"], explica: "Condição real: presente do indicativo." },
  { id: "hipotesis-3", tema: "hipotesis", frase: "Si lo hubiera sabido, te ___.", opcoes: ["habría llamado", "habré llamado", "llamaré", "llame"], explica: "Passado impossível: habría + particípio." },
  { id: "hipotesis-4", tema: "hipotesis", frase: "Quería que tú me ___.", opcoes: ["ayudaras", "ayudas", "ayudes", "ayudarías"], explica: "Verbo principal no passado: imperfeito do subjuntivo." },
  { id: "hipotesis-5", tema: "hipotesis", frase: "Habla como si ___ el jefe.", opcoes: ["fuera", "es", "sea", "sería"], explica: "Como si pede imperfeito do subjuntivo." },
  { id: "hipotesis-6", tema: "hipotesis", frase: "Si hubiera estudiado medicina, ahora ___ médica.", opcoes: ["sería", "fuera sido", "seré", "soy"], explica: "Causa no passado, efeito agora: condicional." },

  // ----- Discurso indireto -----
  { id: "indirecto-1", tema: "indirecto", frase: "\"Estoy cansado.\" → Dijo que ___ cansado.", opcoes: ["estaba", "estar", "esté", "estaría"], explica: "Presente vira imperfecto." },
  { id: "indirecto-2", tema: "indirecto", frase: "\"Te llamaré.\" → Dijo que me ___.", opcoes: ["llamaría", "llamaré", "llamara", "llamó"], explica: "Futuro vira condicional." },
  { id: "indirecto-3", tema: "indirecto", frase: "Me preguntó ___ tenía hermanos.", opcoes: ["si", "que", "qué", "sí"], explica: "Pergunta de sim ou não: si, sem acento." },
  { id: "indirecto-4", tema: "indirecto", frase: "Me pidió que ___ un momento.", opcoes: ["esperara", "esperaba", "esperar", "esperaré"], explica: "Pedido no passado: imperfeito do subjuntivo." },
  { id: "indirecto-5", tema: "indirecto", frase: "\"Compré un coche.\" → Dijo que ___ un coche.", opcoes: ["había comprado", "compraba", "compraría", "haya comprado"], explica: "Indefinido vira pluscuamperfecto." },
  { id: "indirecto-6", tema: "indirecto", frase: "\"Lo haré mañana.\" → Dijo que lo haría ___.", opcoes: ["al día siguiente", "ayer", "el día anterior", "hoy"], explica: "Mañana vira al día siguiente." },

  // ----- Perífrases verbais -----
  { id: "perifrasis-1", tema: "perifrasis", frase: "___ dos años estudiando español.", opcoes: ["Llevo", "Hago", "Soy", "Estoy"], explica: "Llevar + tempo + gerúndio." },
  { id: "perifrasis-2", tema: "perifrasis", frase: "___ de llegar, dame un minuto.", opcoes: ["Acabo", "Vuelvo", "Suelo", "Sigo"], explica: "Acabar de = ter feito agora mesmo." },
  { id: "perifrasis-3", tema: "perifrasis", frase: "Los domingos ___ comer con mi familia. (costumo)", opcoes: ["suelo", "acostumbro de", "dejo de", "llevo"], explica: "Soler = costumar." },
  { id: "perifrasis-4", tema: "perifrasis", frase: "Me llamó ayer y hoy ha vuelto ___ llamar.", opcoes: ["a", "de", "por", "en"], explica: "Volver a = fazer de novo." },
  { id: "perifrasis-5", tema: "perifrasis", frase: "Quiero dejar ___ fumar.", opcoes: ["de", "a", "por", "en"], explica: "Dejar de = parar de." },
  { id: "perifrasis-6", tema: "perifrasis", frase: "Juan ya no estudia, pero Ana ___ estudiando.", opcoes: ["sigue", "suele", "vuelve", "deja"], explica: "Seguir + gerúndio = continuar." },

  // ----- Passiva e usos de se -----
  { id: "se-1", tema: "se", frase: "Se ___ pisos.", opcoes: ["venden", "vende", "vender", "vendes"], explica: "No se passivo, o verbo concorda: venden pisos." },
  { id: "se-2", tema: "se", frase: "___ las llaves en casa. (sem querer, eu)", opcoes: ["Se me olvidaron", "Me se olvidaron", "Se me olvidó", "Me olvidaron"], explica: "Se + me + verbo concordando com las llaves." },
  { id: "se-3", tema: "se", frase: "La novela fue ___ por Cervantes.", opcoes: ["escrita", "escrito", "escribida", "escribiendo"], explica: "O particípio concorda com la novela." },
  { id: "se-4", tema: "se", frase: "La gente ___ mucho en esta ciudad.", opcoes: ["corre", "corren", "corremos", "correr"], explica: "La gente pede verbo no singular." },
  { id: "se-5", tema: "se", frase: "Es tarde, ___. (vou embora)", opcoes: ["me voy", "voy", "se va", "me quedo"], explica: "Ir embora = irse." },
  { id: "se-6", tema: "se", frase: "En España se ___ tarde.", opcoes: ["cena", "cenan", "cenamos", "cenar"], explica: "Se impessoal: verbo no singular." },

  // ----- Relativos -----
  { id: "relativos-1", tema: "relativos", frase: "No entiendo ___ dices.", opcoes: ["lo que", "el que", "que lo", "lo cual"], explica: "\"O que\" (uma ideia) = lo que." },
  { id: "relativos-2", tema: "relativos", frase: "La chica con ___ salgo es de Cuba.", opcoes: ["la que", "que la", "cuya", "lo que"], explica: "Preposição + artigo + que: con la que." },
  { id: "relativos-3", tema: "relativos", frase: "Es un escritor ___ novelas son famosas.", opcoes: ["cuyas", "cuyo", "cuyas las", "que"], explica: "Cuyo concorda com o que vem depois: cuyas novelas." },
  { id: "relativos-4", tema: "relativos", frase: "Llegó tarde, ___ me molestó.", opcoes: ["lo cual", "el cual", "cuyo", "quien"], explica: "Retoma a frase inteira: lo cual." },
  { id: "relativos-5", tema: "relativos", frase: "___ bueno es que tenemos tiempo.", opcoes: ["Lo", "El", "La", "Los"], explica: "Lo + adjetivo = \"a parte boa\"." },
  { id: "relativos-6", tema: "relativos", frase: "Fue en Lima ___ nos conocimos.", opcoes: ["donde", "cuando", "quien", "cual"], explica: "Ênfase em um lugar: donde." },

  // ----- Verbos de mudança -----
  { id: "cambio-1", tema: "cambio", frase: "Me ___ nervioso antes de los exámenes.", opcoes: ["pongo", "hago", "convierto", "quedo"], explica: "Mudança de humor passageira: ponerse." },
  { id: "cambio-2", tema: "cambio", frase: "Estudió mucho y se ___ médica.", opcoes: ["hizo", "puso", "quedó", "convirtió"], explica: "Profissão, com esforço: hacerse." },
  { id: "cambio-3", tema: "cambio", frase: "Se ___ viudo muy joven.", opcoes: ["quedó", "puso", "hizo", "convirtió"], explica: "Resultado de uma perda: quedarse." },
  { id: "cambio-4", tema: "cambio", frase: "El pueblo se convirtió ___ una gran ciudad.", opcoes: ["en", "a", "de", "por"], explica: "Convertirse en + substantivo." },
  { id: "cambio-5", tema: "cambio", frase: "Con los años se ha ___ muy desconfiado.", opcoes: ["vuelto", "puesto", "llegado", "convertido"], explica: "Mudança de caráter: volverse." },
  { id: "cambio-6", tema: "cambio", frase: "¿___ a las ocho en la plaza? (combinar encontro)", opcoes: ["Quedamos", "Nos quedamos", "Nos ponemos", "Quedarse"], explica: "Combinar = quedar, sem se." },

  // ----- Conectores e argumentação -----
  { id: "conectores-1", tema: "conectores", frase: "No es médico, ___ enfermero.", opcoes: ["sino", "pero", "si no", "sino que"], explica: "Corrigir uma negação: sino." },
  { id: "conectores-2", tema: "conectores", frase: "No me llamó, ___ me escribió.", opcoes: ["sino que", "sino", "pero que", "si no"], explica: "Com verbo conjugado: sino que." },
  { id: "conectores-3", tema: "conectores", frase: "Es muy caro; de ahí que poca gente lo ___.", opcoes: ["compre", "compra", "comprará", "comprar"], explica: "De ahí que pede subjuntivo." },
  { id: "conectores-4", tema: "conectores", frase: "\"Todavía\" significa:", opcoes: ["ainda", "todavia, porém", "toda vez", "contudo"], explica: "Todavía = ainda. Todavia = sin embargo." },
  { id: "conectores-5", tema: "conectores", frase: "___ yo cocino, tú pones la mesa. (enquanto)", opcoes: ["Mientras", "En cuanto", "Entretanto", "Hasta"], explica: "Enquanto = mientras. En cuanto = assim que." },
  { id: "conectores-6", tema: "conectores", frase: "A pesar ___ que llovía, salimos.", opcoes: ["de", "a", "en", "por"], explica: "A pesar de que." },

  // ----- Registro e variedades -----
  { id: "registro-1", tema: "registro", frase: "(Argentina) ¿Vos de dónde ___?", opcoes: ["sos", "eres", "es", "sois"], explica: "Ser com vos: sos." },
  { id: "registro-2", tema: "registro", frase: "¿Usted ___ algo más?", opcoes: ["desea", "deseas", "deseáis", "desead"], explica: "Usted usa a 3ª pessoa." },
  { id: "registro-3", tema: "registro", frase: "Le agradecería que me ___ la información.", opcoes: ["enviara", "envía", "enviaría", "enviar"], explica: "Agradecería que + imperfeito do subjuntivo." },
  { id: "registro-4", tema: "registro", frase: "Qual é a despedida formal?", opcoes: ["Atentamente,", "Un beso,", "Hasta luego, tío", "¡Dale!"], explica: "Atentamente ou Un cordial saludo encerram e-mails formais." },
  { id: "registro-5", tema: "registro", frase: "Na Espanha, \"ordenador\" é:", opcoes: ["computador", "chefe", "arquivo", "organizador"], explica: "Na América diz-se computadora." },
  { id: "registro-6", tema: "registro", frase: "Forma mais educada de pedir:", opcoes: ["Quisiera un café.", "Quiero un café.", "Dame un café.", "Un café, ya."], explica: "Quisiera e quería suavizam o pedido." },

  // ----- Expressões e falsos amigos -----
  { id: "modismos-1", tema: "modismos", frase: "\"Meter la pata\" significa:", opcoes: ["dar uma mancada", "chutar", "correr", "ajudar"], explica: "Meter la pata = cometer uma gafe." },
  { id: "modismos-2", tema: "modismos", frase: "\"Ser pan comido\" significa:", opcoes: ["ser muito fácil", "ter muita fome", "ser velho", "estar acabado"], explica: "Equivale a \"ser moleza\"." },
  { id: "modismos-3", tema: "modismos", frase: "Vamos a ___ un proyecto nuevo.", opcoes: ["desarrollar", "desenvolver", "desenrollar", "arrollar"], explica: "Desenvolver = desarrollar. Desenvolver, em espanhol, é desembrulhar." },
  { id: "modismos-4", tema: "modismos", frase: "Mañana ___ 30 años.", opcoes: ["cumplo", "hago", "completo", "soy"], explica: "Fazer aniversário = cumplir años." },
  { id: "modismos-5", tema: "modismos", frase: "Te ___ de menos.", opcoes: ["echo", "hago", "tengo", "siento"], explica: "Sentir falta = echar de menos." },
  { id: "modismos-6", tema: "modismos", frase: "\"Acordarse\" significa:", opcoes: ["lembrar-se", "acordar", "combinar", "adormecer"], explica: "Acordar (do sono) = despertarse." },

  // ----- Vocabulário: falsos amigos e gênero -----
  { id: 'voc-1', tema: 'vocabulario', frase: '"Exquisito" significa:', opcoes: ['delicioso', 'esquisito', 'caro', 'raro'], explica: 'Exquisito = delicioso. Esquisito em espanhol é "raro".' },
  { id: 'voc-2', tema: 'vocabulario', frase: '"Embarazada" significa:', opcoes: ['grávida', 'envergonhada', 'embaraçada', 'cansada'], explica: 'Embarazada = grávida. Envergonhada = avergonzada.' },
  { id: 'voc-3', tema: 'vocabulario', frase: '"Oficina" significa:', opcoes: ['escritório', 'oficina mecânica', 'fábrica', 'loja'], explica: 'Oficina = escritório. Oficina mecânica = taller.' },
  { id: 'voc-4', tema: 'vocabulario', frase: '"Apellido" significa:', opcoes: ['sobrenome', 'apelido', 'nome', 'apodo'], explica: 'Apellido = sobrenome. Apelido = apodo.' },
  { id: 'voc-5', tema: 'vocabulario', frase: '"Pronto" significa:', opcoes: ['logo, cedo', 'pronto, preparado', 'rápido', 'agora mesmo'], explica: 'Pronto = logo. "Pronto" (preparado) = listo.' },
  { id: 'voc-6', tema: 'vocabulario', frase: '"Rato" significa:', opcoes: ['momento, tempinho', 'rato (animal)', 'ratoeira', 'bagunça'], explica: 'Rato = um momento. O animal é ratón.' },
  { id: 'voc-7', tema: 'vocabulario', frase: 'Qual está certa?', opcoes: ['el viaje', 'la viaje', 'el viaja', 'la viaja'], explica: 'Palavras em -aje são masculinas: el viaje, el mensaje.' },
  { id: 'voc-8', tema: 'vocabulario', frase: 'Qual está certa?', opcoes: ['la leche', 'el leche', 'lo leche', 'la leite'], explica: 'Leche é feminino em espanhol: la leche.' },
  { id: 'voc-9', tema: 'vocabulario', frase: '"Cena" significa:', opcoes: ['jantar', 'cena de filme', 'almoço', 'ceia de Natal'], explica: 'Cena = jantar. Cena de filme = escena.' },
  { id: 'voc-10', tema: 'vocabulario', frase: '"Largo" significa:', opcoes: ['comprido', 'largo', 'gordo', 'grande'], explica: 'Largo = comprido. Largo (em português) = ancho.' },
];
