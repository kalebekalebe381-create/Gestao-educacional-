// Dicas curtas de tratamento (vídeos de 10 a 15s) + banco de stories (dica rápida, caixinha, enquete, quiz).
(function () {
  var I = window.BANCO_IDEIAS;
  var dicas = [
    ['Água quente estraga o corte', 'Água quente no banho resseca o fio e deixa o couro cabeludo mais oleoso.', 'Lava com água morna e termina com um pouco de água fria.'],
    ['Não esfrega a toalha no cabelo', 'Esfregar a toalha quebra o fio e arma o cabelo.', 'Aperta a toalha de leve, sem esfregar.'],
    ['Óleo de barba vai na pele', 'Muita gente passa o óleo só no pelo e a coceira continua.', 'Passa o óleo na pele embaixo da barba, com a ponta dos dedos.'],
    ['Barba tem shampoo próprio', 'Shampoo de cabelo resseca a pele do rosto.', 'Usa shampoo de barba duas ou três vezes por semana.'],
    ['Cabeça raspada também pega sol', 'Couro cabeludo raspado queima fácil no sol.', 'Usa protetor solar na cabeça ou boné quando for ficar no sol.'],
    ['Pós-barba com água fria', 'Depois de fazer a barba, o poro fica aberto e a pele irritada.', 'Lava com água fria e passa um pós-barba sem álcool.'],
    ['Hidratação a cada 15 dias', 'Sol, boné e secador ressecam qualquer cabelo.', 'Uma hidratação a cada 15 dias já muda a textura do fio.'],
    ['Caspa: para de coçar', 'Coçar com a unha machuca o couro e piora a caspa.', 'Shampoo próprio, massagem com a ponta dos dedos e, se não melhorar, dermatologista.'],
    ['Pelo encravado na barba', 'Pelo encravado vem de pele morta tampando o poro.', 'Esfoliação leve uma ou duas vezes por semana e navalha a favor do pelo.'],
    ['Pomada: tamanho de um feijão', 'Produto demais deixa o cabelo pesado e com cara de sujo.', 'Pega o tamanho de um grão de feijão e espalha na mão toda antes.'],
    ['Não dorme de cabelo molhado', 'Dormir com o cabelo molhado abafa o couro e dá mau cheiro e caspa.', 'Seca bem a raiz antes de deitar, nem que seja no jato frio.'],
    ['Piscina e mar: enxágua depois', 'Cloro e sal ressecam e mudam a cor do fio.', 'Enxágua com água doce logo depois e passa um condicionador.'],
    ['Barba coçando no começo', 'Na segunda e terceira semana a barba coça e muita gente desiste.', 'Óleo todo dia e paciência: depois do primeiro mês para de coçar.'],
    ['Secador: termina no frio', 'Secador muito quente e muito perto queima o fio.', 'Deixa a um palmo de distância e termina com o jato frio pra fixar.'],
    ['Detox do couro cabeludo', 'Resto de pomada e oleosidade acumulam e o cabelo perde volume.', 'Um detox a cada 15 dias limpa a raiz. Aqui na Inova a gente faz.'],
    ['Boné apertado e suado', 'Boné apertado e suado o dia todo abafa o couro cabeludo.', 'Deixa o boné respirar, lava ele com frequência e não usa com cabelo molhado.']
  ];
  dicas.forEach(function (d, n) {
    I.push({
      id: 't' + String(n + 1).padStart(3, '0'), cat: 'servico', titulo: 'Dica rápida: ' + d[0], duracao: '10 a 15s', rosto: true,
      gancho: '"' + d[0] + '."',
      cenas: ['Barbeiro de frente pra câmera, já falando a primeira frase (sem "oi, tudo bem").', 'Mostra o problema (gesto, produto ou close).', 'Mostra o jeito certo.', 'Fecha apontando pra legenda.'],
      fala: d[1] + ' ' + d[2] + ' Salva essa dica.',
      legenda: d[0] + '. Salva e manda pra quem precisa. Dúvida? Pergunta aqui.',
      dica: 'Vídeo bem curto, uma dica só. Dá pra gravar várias no mesmo dia, uma com cada barbeiro.'
    });
  });

  // Banco de stories: textos prontos pra copiar.
  window.STORY_BANCO = [
    { tipo: 'Dica rápida', textos: [
      'Água quente resseca o fio. Lava o cabelo com água morna.',
      'Pomada: o tamanho de um grão de feijão já basta.',
      'Óleo de barba vai na pele, não só no pelo.',
      'Seca o cabelo apertando a toalha, sem esfregar.',
      'Pezinho a cada 15 dias deixa o corte bonito por mais tempo.',
      'Termina o secador com jato frio pra fixar.',
      'Barba coçando no começo é normal. Óleo e paciência.',
      'Depois da piscina, enxágua o cabelo com água doce.',
      'Pra festa, corta 2 ou 3 dias antes. O corte assenta.',
      'Hidratação a cada 15 dias. Sim, homem também.'
    ] },
    { tipo: 'Caixinha: chamada', textos: [
      'Pergunta qualquer coisa sobre cabelo e barba que eu respondo aqui.',
      'Qual corte você quer ver a gente fazendo?',
      'Qual sua maior dúvida sobre barba?',
      'Manda uma foto do corte que você quer que eu te digo se combina com você.',
      'O que você quer ver mais aqui nos stories?'
    ] },
    { tipo: 'Caixinha: perguntas pra responder', textos: [
      'De quanto em quanto tempo devo cortar o degradê?',
      'Qual corte combina com rosto redondo?',
      'Minha barba é falhada, tem jeito?',
      'Pomada, cera ou gel: qual usar?',
      'Lavar o cabelo todo dia faz mal?',
      'Boné deixa careca?',
      'Como faço o corte durar mais?',
      'Quanto tempo leva pra barba ficar cheia?',
      'Homem precisa fazer hidratação?',
      'O que é barboterapia?',
      'Como acabar com a caspa?',
      'Pelo encravado na barba: o que fazer?',
      'Posso pintar a barba em casa?',
      'Qual a diferença entre low, mid e high fade?',
      'Precisa agendar ou pode chegar?',
      'Vocês cortam cabelo de criança?',
      'Como funciona o curso de barbeiro?'
    ] },
    { tipo: 'Enquete', textos: [
      'Degradê baixo ou degradê alto?',
      'Barba cheia ou barba baixinha?',
      'Pomada com brilho ou efeito seco?',
      'Cabelo curto ou cabelo médio?',
      'Corta de manhã ou à noite?',
      'Sobrancelha: faz ou não faz?',
      'Corte do Natal: muda o visual ou mantém?',
      'Navalhado ou na máquina?',
      'Bigode: sim ou não?',
      'Cliente fiel de um barbeiro só ou testa todos?'
    ] },
    { tipo: 'Quiz', textos: [
      'Quanto tempo dura um degradê bonito? (7 dias / 15 dias / 30 dias). Resposta: 15 dias.',
      'Raspar a barba faz ela engrossar? (Verdade / Mito). Resposta: Mito.',
      'Cortar o cabelo faz crescer mais rápido? (Verdade / Mito). Resposta: Mito.',
      'Quanto a barba cresce por mês? (1 cm / 3 cm / 5 cm). Resposta: 1 cm.',
      'Qual desses é o corte mais pedido aqui? (Low fade / Social / Buzz cut). Resposta: [colocar o real].'
    ] },
    { tipo: 'Bastidores', textos: [
      'Bom dia! Bancada pronta, café passado. Bora começar.',
      'Agenda de hoje tá assim (print da agenda, sem nome de cliente).',
      'Olha quem chegou! (equipe chegando)',
      'O som que tá tocando aqui agora.',
      'Fim de expediente. Quantos cortes você acha que saíram hoje?'
    ] }
  ];
})();
