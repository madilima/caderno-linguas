/*
  Roda das Letras — espanhol.
  Uma palavra por linha: resposta|pista|o que aparece depois (opcional).
  Cada letra aparece uma vez por nível, em ordem alfabética.
*/
export const NIVEIS = [
  { id: 'a1', nome: 'A1', tema: 'Palavras do dia a dia', pedido: 'Como se diz', palavras: `
abuela|avó
bolígrafo|caneta
calle|rua
dinero|dinheiro
escuela|escola
falda|saia
gafas|óculos
hermano|irmão
invierno|inverno
jueves|quinta-feira
kilo|quilo
lluvia|chuva
manzana|maçã
naranja|laranja
ojo|olho
perro|cachorro
queso|queijo
ropa|roupa
silla|cadeira
tienda|loja
universidad|universidade
ventana|janela
yogur|iogurte
zapato|sapato` },
  { id: 'a2', nome: 'A2', tema: 'Pretérito indefinido', pedido: 'Ayer yo…', palavras: `
anduve|andar|andar
bebí|beber|beber
conduje|conducir|dirigir
dije|decir|dizer
estuve|estar|estar
fui|ir|ir (igual ao de ser)
gané|ganar|ganhar
hice|hacer|fazer
intenté|intentar|tentar
jugué|jugar|jogar, brincar
leí|leer|ler
mentí|mentir|mentir
nací|nacer|nascer
oí|oír|ouvir
puse|poner|pôr
quise|querer|querer
recibí|recibir|receber
supe|saber|saber
tuve|tener|ter
usé|usar|usar
vine|venir|vir` },
  { id: 'b1', nome: 'B1', tema: 'Descubra pela definição', pedido: '¿Qué es?', palavras: `
aeropuerto|aquí aterrizan los aviones|aeroporto
basura|lo que tiras porque ya no sirve|lixo
cocinero|trabaja preparando comida|cozinheiro
dentista|cuida tus dientes|dentista
equipaje|las maletas que llevas de viaje|bagagem
factura|el papel que dice cuánto debes pagar|fatura, conta
guantes|los llevas en las manos cuando hace frío|luvas
huésped|persona que duerme en un hotel|hóspede
isla|tierra rodeada de agua|ilha
jardín|lugar con plantas y flores|jardim
llave|sirve para abrir la puerta|chave
mochila|la llevas en la espalda|mochila
nube|está en el cielo y trae la lluvia|nuvem
oreja|tienes dos, a los lados de la cabeza|orelha
puente|sirve para cruzar un río|ponte
quemadura|herida causada por el fuego|queimadura
regalo|lo das en un cumpleaños|presente
sueldo|dinero que recibes por tu trabajo|salário
tijeras|sirven para cortar papel|tesoura
uña|la parte dura al final del dedo|unha
vecino|vive al lado de tu casa|vizinho
yerno|el marido de tu hija|genro
zurdo|escribe con la mano izquierda|canhoto` },
  { id: 'b2', nome: 'B2', tema: 'Presente do subjuntivo', pedido: 'Ojalá él…', palavras: `
abra|abrir|abrir
busque|buscar|procurar: c vira qu
conozca|conocer|conhecer
duerma|dormir|dormir
empiece|empezar|começar: z vira c
finja|fingir|fingir: g vira j
gane|ganar|ganhar
haga|hacer|fazer
insista|insistir|insistir
juegue|jugar|jogar
llegue|llegar|chegar: g vira gu
mienta|mentir|mentir
nazca|nacer|nascer
oiga|oír|ouvir
pueda|poder|poder
quiera|querer|querer
repita|repetir|repetir
sepa|saber|saber
tenga|tener|ter
una|unir|unir
vaya|ir|ir` },
  { id: 'c1', nome: 'C1', tema: 'Vocabulário avançado', pedido: 'Se dice de…', palavras: `
agobiado|quien tiene demasiadas cosas y no puede más|sobrecarregado
bache|un agujero en la carretera o una mala época|buraco; fase ruim
chapuza|un trabajo mal hecho|serviço malfeito, gambiarra
desarrollar|hacer crecer un proyecto|desenvolver
entorno|todo lo que te rodea|ambiente, entorno
fracaso|lo contrario de éxito|fracasso
gratuito|lo que no cuesta nada|gratuito
herencia|lo que recibes cuando muere un familiar|herança
imprescindible|algo totalmente necesario|indispensável
jubilarse|dejar de trabajar por la edad|aposentar-se
lograr|conseguir lo que te propones|conseguir
madrugar|levantarse muy temprano|acordar cedo
nostalgia|la tristeza por algo del pasado|saudade, nostalgia
ocio|el tiempo libre|lazer
pereza|la falta de ganas de hacer cosas|preguiça
quejarse|decir que algo no te gusta|reclamar
rechazar|decir que no a una oferta|recusar
soborno|dinero para que alguien haga algo ilegal|suborno
trayectoria|el camino profesional de una persona|trajetória
ubicar|situar en un lugar|localizar
vergüenza|lo que sientes al hacer el ridículo|vergonha
yacimiento|un lugar con petróleo o restos antiguos|jazida; sítio arqueológico
zozobra|la inquietud y la angustia|aflição` },
];
