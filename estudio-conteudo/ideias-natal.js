// Ideias de Natal, Ano Novo e Festival de Prêmios (cada uma com exemplo do que falar).
(function () {
  var C = window.CATEGORIAS;
  C.natal = { nome: 'Natal e Ano Novo', cor: '#c0392b' };
  C.festival = { nome: 'Festival de prêmios', cor: '#b8913f' };
  var I = window.BANCO_IDEIAS;
  var L = [
 {
  "cat": "festival",
  "titulo": "Vem aí o Festival de Prêmios",
  "gancho": "\"Tem prêmio chegando na Inova!\"",
  "cenas": [
   "Barbeiro fala animado: vai ter Festival de Prêmios",
   "Mostra os prêmios (ou caixa fechada de suspense)",
   "Fala a data: [data do festival]"
  ],
  "fala": "\"Atenção, clientes Inova! Chegou o nosso Festival de Prêmios! Tem moto elétrica, cafeteira, brindes, procedimentos e muito mais. A partir de R$ 200 em serviços você já gira a roleta e concorre aos prêmios. Vem pra Inova!\"",
  "legenda": "Fica ligado e ativa o sininho.",
  "dica": "Troque o que está entre colchetes pela informação real do Festival antes de gravar."
 },
 {
  "cat": "natal",
  "titulo": "Corte pra confraternização",
  "gancho": "\"Festa de fim de ano chegando e o cabelo assim?\"",
  "cenas": [
   "Cliente com cabelo grande",
   "Corte rápido",
   "Resultado pronto pra festa"
  ],
  "fala": "\"Confraternização da firma chegando e o cabelo desse jeito? Senta aqui que em 30 minutos você tá pronto pra festa.\"",
  "legenda": "Últimos horários de dezembro no link da bio.",
  "dica": "Grave na semana antes do Natal e poste perto da data. Use as decorações da barbearia no fundo."
 },
 {
  "cat": "festival",
  "titulo": "Como participar do Festival de Prêmios",
  "gancho": "\"Quer ganhar? Presta atenção.\"",
  "cenas": [
   "Barbeiro explica a regra: a partir de R$ 200 em serviços na Inova, já gira a roleta",
   "Mostra os prêmios de novo"
  ],
  "fala": "\"Pra participar do Festival de Prêmios é muito simples: a partir de R$ 200 em serviços aqui na Inova, você já gira a roleta e concorre aos prêmios. Tem moto elétrica, cafeteira, brindes e procedimentos. Bora?\"",
  "legenda": "Corre que ainda dá tempo.",
  "dica": "Troque o que está entre colchetes pela informação real do Festival antes de gravar."
 },
 {
  "cat": "natal",
  "titulo": "Equipe de gorro de Natal",
  "gancho": "\"Quem é o Papai Noel da Inova?\"",
  "cenas": [
   "Cada barbeiro aparece de gorro, 2 s cada",
   "Todos juntos no final",
   "Texto: votem nos comentários"
  ],
  "fala": "\"Quem você acha que é o Papai Noel da Inova? Comenta aí!\" (cada barbeiro aparece de gorro fazendo uma pose)",
  "legenda": "Comenta quem é o Papai Noel.",
  "dica": "Grave na semana antes do Natal e poste perto da data. Use as decorações da barbearia no fundo."
 },
 {
  "cat": "natal",
  "titulo": "Corte pra ceia: quando marcar",
  "gancho": "\"Vai cortar pro Natal? Escuta isso.\"",
  "cenas": [
   "Barbeiro: não deixa pra última hora",
   "O ideal é cortar 2 ou 3 dias antes",
   "Mostra a agenda enchendo"
  ],
  "fala": "\"Vai cortar pro Natal? Não deixa pra última hora, porque a agenda lota. O ideal é cortar dois ou três dias antes, que o corte assenta e fica natural na foto da ceia.\"",
  "legenda": "Garanta seu horário no link da bio.",
  "dica": "Grave na semana antes do Natal e poste perto da data. Use as decorações da barbearia no fundo."
 },
 {
  "cat": "natal",
  "titulo": "Mensagem de Natal da equipe",
  "gancho": "\"Feliz Natal da família Inova!\"",
  "cenas": [
   "Equipe reunida de gorro",
   "Cada um fala uma palavra: paz, saúde, família…",
   "Todos: feliz Natal!"
  ],
  "fala": "\"Aqui é a equipe Inova e a gente quer te desejar…\" (cada um uma palavra) \"…paz… saúde… família… e muito estilo! Feliz Natal!\"",
  "legenda": "Obrigado por esse ano com a gente.",
  "dica": "Grave na semana antes do Natal e poste perto da data. Use as decorações da barbearia no fundo."
 },
 {
  "cat": "natal",
  "titulo": "Natal: bastidores da semana",
  "gancho": "\"A semana mais corrida do ano em 15 segundos.\"",
  "cenas": [
   "Agenda lotada",
   "Cortes acelerados de vários clientes",
   "Equipe cansada e feliz no fim do dia"
  ],
  "fala": "(Sem fala.) Texto na tela: \"A semana mais corrida do ano\" e no final \"Feliz Natal de toda a equipe Inova\".",
  "legenda": "Feliz Natal!",
  "dica": "Grave na semana antes do Natal e poste perto da data. Use as decorações da barbearia no fundo."
 },
 {
  "cat": "natal",
  "titulo": "O cliente depois da ceia",
  "gancho": "\"Cliente chegando na barbearia dia 26…\"",
  "cenas": [
   "Cliente entra devagar, com a mão na barriga",
   "Senta e cochila na cadeira",
   "Barbeiro olha pra câmera"
  ],
  "fala": "(Encenação, sem fala ou com uma frase.) Cliente: \"Faz devagar hoje que eu tô cheio da ceia…\"",
  "legenda": "Marca quem comeu demais.",
  "dica": "Grave na semana antes do Natal e poste perto da data. Use as decorações da barbearia no fundo."
 },
 {
  "cat": "festival",
  "titulo": "Contagem regressiva do Festival",
  "gancho": "\"Faltam poucos dias pro Festival de Prêmios!\"",
  "cenas": [
   "Mostra um prêmio de cada vez",
   "Texto: faltam [X] dias",
   "Barbeiro: você está participando?"
  ],
  "fala": "\"Faltam só [X] dias pro nosso Festival de Prêmios! Olha esse prêmio aqui… Você já tá participando? Corre!\"",
  "legenda": "Não fica de fora.",
  "dica": "Troque o que está entre colchetes pela informação real do Festival antes de gravar."
 },
 {
  "cat": "natal",
  "titulo": "Visual pra virada: 3 opções",
  "gancho": "\"Qual desses você vai usar na virada?\"",
  "cenas": [
   "Barbeiro mostra 3 cortes (fotos ou clientes)",
   "Fala em 1 frase pra quem cada um combina",
   "Pergunta qual é o seu"
  ],
  "fala": "\"Pra virada eu indico três: o degradê clássico, que combina com todo mundo; o social, mais alinhado; e o [corte], pra quem quer ousar. Qual é o seu? Comenta 1, 2 ou 3.\"",
  "legenda": "Comenta 1, 2 ou 3.",
  "dica": "Grave na semana antes do Natal e poste perto da data. Use as decorações da barbearia no fundo."
 },
 {
  "cat": "natal",
  "titulo": "Retrospectiva 2026",
  "gancho": "\"2026 passou assim na Inova…\"",
  "cenas": [
   "Fotos e vídeos curtos do ano em sequência rápida",
   "Equipe junta no final",
   "Texto: obrigado, 2026"
  ],
  "fala": "\"2026 foi um ano incrível aqui na Inova. Obrigado a cada cliente e a cada aluno que esteve com a gente. Que venha 2027!\"",
  "legenda": "Feliz ano novo!",
  "dica": "Grave na semana antes do Natal e poste perto da data. Use as decorações da barbearia no fundo."
 },
 {
  "cat": "natal",
  "titulo": "Feliz 2027",
  "gancho": "\"Feliz 2027 da família Inova!\"",
  "cenas": [
   "Equipe faz contagem 3, 2, 1",
   "Todos gritam feliz ano novo"
  ],
  "fala": "\"Três, dois, um… Feliz 2027!\" (equipe toda junta)",
  "legenda": "Que 2027 seja de muito estilo.",
  "dica": "Grave na semana antes do Natal e poste perto da data. Use as decorações da barbearia no fundo."
 },
 {
  "cat": "natal",
  "titulo": "Primeiro corte do ano",
  "gancho": "\"O primeiro corte de 2027 na Inova.\"",
  "cenas": [
   "Cliente sentando",
   "Corte rápido",
   "Resultado e aperto de mão"
  ],
  "fala": "\"Primeiro corte do ano aqui na Inova! Começa o ano do jeito certo: com o visual em dia.\"",
  "legenda": "Comece o ano no estilo: link na bio.",
  "dica": "Grave na semana antes do Natal e poste perto da data. Use as decorações da barbearia no fundo."
 },
 {
  "cat": "festival",
  "titulo": "Ganhadores do Festival de Prêmios",
  "gancho": "\"Chegou a hora: quem ganhou?\"",
  "cenas": [
   "Barbeiro com os nomes na mão",
   "Anuncia cada ganhador",
   "Reação de quem ganhou (se der pra gravar)"
  ],
  "fala": "\"Chegou a hora! Os ganhadores do Festival de Prêmios são… [nome 1], [nome 2], [nome 3]! Parabéns! Passa aqui pra retirar seu prêmio.\"",
  "legenda": "Parabéns! Vem mais por aí.",
  "dica": "Troque o que está entre colchetes pela informação real do Festival antes de gravar."
 }
];
  L.forEach(function (o, n) { o.id = 'n' + String(n + 1).padStart(3, '0'); o.duracao = '15 a 30s'; o.rosto = true; I.push(o); });
})();
