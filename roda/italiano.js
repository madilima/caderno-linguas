/*
  Roda das Letras — italiano.
  Uma palavra por linha: resposta|pista|o que aparece depois (opcional).
  Cada letra aparece uma vez por nível, em ordem alfabética.
*/
export const NIVEIS = [
  { id: 'a1', nome: 'A1', tema: 'Palavras do dia a dia', pedido: 'Como se diz', palavras: `
acqua|água
bicchiere|copo
cane|cachorro
domenica|domingo
estate|verão
fiore|flor
gatto|gato
hotel|hotel
inverno|inverno
libro|livro
mela|maçã
neve|neve
occhio|olho
pane|pão
quaderno|caderno
ragazza|moça
sedia|cadeira
tavolo|mesa
uovo|ovo
vino|vinho
zucchero|açúcar` },
  { id: 'a2', nome: 'A2', tema: 'Particípios do passato prossimo', pedido: 'Particípio de', palavras: `
aperto|aprire|abrir
bevuto|bere|beber
chiuso|chiudere|fechar
detto|dire|dizer
entrato|entrare|entrar (com essere)
fatto|fare|fazer
giocato|giocare|jogar, brincar
invitato|invitare|convidar
letto|leggere|ler
messo|mettere|pôr
nato|nascere|nascer (com essere)
offerto|offrire|oferecer
preso|prendere|pegar
rotto|rompere|quebrar
scritto|scrivere|escrever
tradotto|tradurre|traduzir
uscito|uscire|sair (com essere)
vissuto|vivere|viver` },
  { id: 'b1', nome: 'B1', tema: 'Descubra pela definição', pedido: "Che cos'è?", palavras: `
aeroporto|ci atterrano gli aerei|aeroporto
biglietto|ti serve per salire sul treno|bilhete
cuoco|prepara i piatti in un ristorante|cozinheiro
dentista|cura i denti|dentista
edicola|ci compri i giornali|banca de jornal
forno|ci cuoci la pizza|forno
guanti|li metti alle mani quando fa freddo|luvas
isola|terra circondata dal mare|ilha
lavatrice|lava i vestiti|máquina de lavar
mancia|i soldi in più che lasci al cameriere|gorjeta
nipote|il figlio di tuo fratello|sobrinho (e também neto)
ombrello|ti serve quando piove|guarda-chuva
ponte|serve per attraversare un fiume|ponte
quadro|lo appendi al muro|quadro
ricetta|spiega come cucinare un piatto|receita
stipendio|i soldi che ricevi ogni mese per il lavoro|salário
tramonto|quando il sole scende|pôr do sol
unghia|è alla fine del dito|unha
valigia|ci metti i vestiti quando viaggi|mala
zaino|lo porti sulle spalle|mochila` },
  { id: 'b2', nome: 'B2', tema: 'Congiuntivo presente', pedido: 'Spero che lui…', palavras: `
abbia|avere|ter
beva|bere|beber
capisca|capire|entender
dica|dire|dizer
esca|uscire|sair
faccia|fare|fazer
giochi|giocare|jogar: entra um h
insista|insistere|insistir
legga|leggere|ler
muoia|morire|morrer
nasca|nascere|nascer
offra|offrire|oferecer
possa|potere|poder
rimanga|rimanere|ficar
sappia|sapere|saber
tenga|tenere|segurar, manter
unisca|unire|unir
voglia|volere|querer` },
  { id: 'c1', nome: 'C1', tema: 'Vocabulário avançado', pedido: 'La parola per', palavras: `
affidabile|una persona di cui ti puoi fidare|confiável
bugiardo|chi non dice la verità|mentiroso
cavarsela|uscire bene da una situazione difficile|virar-se, safar-se
diffidente|chi non si fida di nessuno|desconfiado
eredità|quello che ricevi quando muore un parente|herança
fallimento|il contrario di successo|fracasso; falência
gettare|buttare via|jogar fora
indispensabile|una cosa assolutamente necessaria|indispensável
lamentarsi|dire che qualcosa non va bene|reclamar
malinconia|una tristezza dolce e leggera|melancolia
nascondere|mettere dove nessuno può vedere|esconder
ostacolo|quello che ti impedisce di andare avanti|obstáculo
pigrizia|la poca voglia di fare le cose|preguiça
quotidiano|una cosa di tutti i giorni|cotidiano; jornal
raggiungere|arrivare a un obiettivo|alcançar
sfida|una prova difficile da affrontare|desafio
trascurare|non curare abbastanza|descuidar
umiltà|il contrario di superbia|humildade
vergogna|quello che provi dopo una figuraccia|vergonha
zittire|far smettere di parlare|calar alguém` },
];
