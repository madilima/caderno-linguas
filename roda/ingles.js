/*
  Roda das Letras — inglês.
  Uma palavra por linha: resposta|pista|o que aparece depois (opcional).
  Cada letra aparece uma vez por nível, em ordem alfabética.
*/
export const NIVEIS = [
  { id: 'a1', nome: 'A1', tema: 'Palavras do dia a dia', pedido: 'Como se diz', palavras: `
apple|maçã
book|livro
cat|gato
dog|cachorro
egg|ovo
fish|peixe
girl|menina
house|casa
ice|gelo
job|emprego
key|chave
leg|perna
moon|lua
night|noite
orange|laranja
pen|caneta
queen|rainha
rain|chuva
shoe|sapato
tree|árvore
umbrella|guarda-chuva
village|vila, povoado
water|água
xylophone|xilofone
yellow|amarelo
zoo|zoológico` },
  { id: 'a2', nome: 'A2', tema: 'Verbos no passado', pedido: 'Passado de', palavras: `
ate|eat|comer
broke|break|quebrar
chose|choose|escolher
drove|drive|dirigir
enjoyed|enjoy|curtir
forgot|forget|esquecer
grew|grow|crescer
heard|hear|ouvir
invited|invite|convidar
joined|join|entrar, participar
knew|know|saber, conhecer
left|leave|sair, deixar
met|meet|encontrar, conhecer
needed|need|precisar
opened|open|abrir
paid|pay|pagar
quit|quit|largar, parar: não muda no passado
rode|ride|andar de (bicicleta, cavalo)
spoke|speak|falar
taught|teach|ensinar
understood|understand|entender
visited|visit|visitar
wrote|write|escrever
yelled|yell|gritar
zipped|zip|fechar o zíper: dobra o p` },
  { id: 'b1', nome: 'B1', tema: 'Descubra pela definição', pedido: 'What is it?', palavras: `
airport|planes land here|aeroporto
bridge|you cross a river on it|ponte
customer|a person who buys things in a shop|cliente
dentist|this person takes care of your teeth|dentista
engine|the part that makes a car move|motor
flight|a trip by plane|voo
guest|someone you invite to your home|convidado, hóspede
healthy|good for your body|saudável
island|land with water all around it|ilha
jealous|unhappy because someone has what you want|com inveja, com ciúme
knife|you cut food with it|faca
luggage|the bags you take on a trip|bagagem
mirror|you see yourself in it|espelho
neighbor|a person who lives next door|vizinho (no Reino Unido, neighbour)
oven|you bake a cake in it|forno
pocket|you keep your phone in it, in your jeans|bolso
quiet|with very little noise|silencioso
receipt|a paper that shows what you paid|recibo
shy|nervous with people you don't know|tímido
tool|a hammer is one|ferramenta
useful|it helps you do something|útil
view|what you see from a window|vista
weather|sun, rain, wind or snow|tempo, clima
yesterday|the day before today|ontem
zone|an area with its own rules|zona` },
  { id: 'b2', nome: 'B2', tema: 'Adjetivos fortes', pedido: 'One word for', palavras: `
astonished|very surprised|pasmo
boiling|very hot|fervendo
crucial|extremely important|crucial
delighted|very pleased|encantado
exhausted|very tired|exausto
furious|very angry|furioso
gorgeous|very beautiful|lindíssimo
hilarious|very funny|hilário
icy|extremely cold|gelado
joyful|full of happiness|alegre
keen|very interested|muito interessado (keen on)
lousy|very bad (informal)|péssimo
miserable|very unhappy|infeliz: não é "miserável, pobre"
numb|unable to feel anything|dormente
outstanding|extremely good|excepcional
petrified|very frightened|petrificado de medo
quaint|pretty and old-fashioned|pitoresco
ridiculous|very silly|ridículo
starving|very hungry|morto de fome
tiny|very small|minúsculo
unforgettable|impossible to forget|inesquecível
vast|extremely large|vasto
weird|very strange|esquisito
yummy|very tasty (informal)|gostoso` },
  { id: 'c1', nome: 'C1', tema: 'Vocabulário avançado', pedido: 'Which word means', palavras: `
albeit|although (formal)|embora
blunt|honest in a way that may hurt|direto demais
cumbersome|large, heavy and hard to use|desajeitado, trabalhoso
daunting|so difficult that you are afraid to start|intimidador
elusive|hard to find or catch|difícil de achar
flawless|without any mistakes|impecável
gullible|easily tricked|ingênuo
hindsight|understanding an event only after it happened|visão em retrospecto (in hindsight)
inevitable|impossible to avoid|inevitável
jeopardize|to put something at risk|pôr em risco
knack|a natural skill|jeito, talento
leverage|to use something to gain an advantage|aproveitar, alavancar
meticulous|very careful about every detail|meticuloso
nuance|a very small difference in meaning|nuance
overlook|to fail to notice|deixar passar
pledge|a serious promise|compromisso
quirky|unusual in an interesting way|peculiar
reluctant|not very willing to do something|relutante
scarce|hard to get because there is not enough|escasso
thrive|to grow and do very well|prosperar
undermine|to weaken little by little|minar
versatile|good at many different things|versátil
withhold|to refuse to give, as with information|reter, omitir
yearn|to want something very much|ansiar (yearn for)
zenith|the highest point|auge` },
];
