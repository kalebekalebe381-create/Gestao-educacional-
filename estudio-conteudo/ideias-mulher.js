// Inova Mulher (salão feminino): ideias de vídeo, quadros fixos de stories e banco de stories.
// Ideias com publico:'mulher' só aparecem quando o app está no Inova Mulher.
(function () {
  var I = window.BANCO_IDEIAS, C = window.CATEGORIAS;
  C.m_cabelo = { nome: 'Cabelo', cor: '#a0526b' };
  C.m_unhas = { nome: 'Unhas', cor: '#c46d8a' };
  C.m_olhar = { nome: 'Sobrancelha e cílios', cor: '#7b5ea7' };
  C.m_pele = { nome: 'Pele e estética', cor: '#3f8f86' };
  C.m_dica = { nome: 'Dica rápida', cor: '#b08a3e' };
  C.m_festival = { nome: 'Festival e presente', cor: '#b8913f' };
  C.m_trend = { nome: 'Trend e humor', cor: '#6a7fb5' };
  C.m_bastidor = { nome: 'Bastidores e equipe', cor: '#8a6a55' };
  var DICA = 'Antes de gravar, confirme se o salão faz esse serviço. Se não fizer, esconda a ideia. Não fale preço nem promessa de resultado.';
  var n = 0;
  function m(cat, titulo, dur, gancho, cenas, fala, legenda, rosto) {
    n++;
    I.push({ id: 'm' + String(n).padStart(3, '0'), publico: 'mulher', cat: cat, titulo: titulo, duracao: dur, rosto: rosto !== false, gancho: gancho, cenas: cenas, fala: fala, legenda: legenda, dica: DICA });
  }

  // Cabelo
  m('m_cabelo', 'Antes e depois da escova', '10 a 15s', '"Ela chegou assim…"',
    ['Cliente de costas, cabelo como chegou.', 'Corte seco na hora da virada (estalo de dedo).', 'Cabelo pronto, girando devagar.', 'Sorriso da cliente no espelho.'],
    'Sem fala. Só música em alta e o texto: "Ela chegou assim… e saiu assim."', 'Do jeito que chegou pro jeito que saiu. Agenda o seu horário no link da bio.', false);
  m('m_cabelo', 'Hidratação, nutrição ou reconstrução?', '20 a 30s', '"Você sabe qual dessas o seu cabelo precisa?"',
    ['Profissional de frente pra câmera com três potes na bancada.', 'Aponta um por um enquanto explica.', 'Fecha chamando pra avaliação.'],
    '"Hidratação devolve água, nutrição devolve óleo e reconstrução devolve massa. Não sabe qual o seu precisa? Vem fazer uma avaliação aqui no Inova Mulher."', 'Hidratação, nutrição ou reconstrução? Salva pra não esquecer.');
  m('m_cabelo', '3 erros que estragam a escova', '20 a 30s', '"Para de fazer isso depois da escova."',
    ['Profissional conta nos dedos.', 'Mostra cada erro com gesto ou produto.', 'Fecha com a escova pronta.'],
    '"Primeiro: dormir com o cabelo preso apertado. Segundo: academia sem prender direito. Terceiro: passar a mão toda hora. Faz o contrário e sua escova dura muito mais."', 'Salva e manda pra amiga que vive refazendo a escova.');
  m('m_cabelo', 'Corte que muda o rosto', '15 a 20s', '"Um corte e parece outra pessoa."',
    ['Cliente com o cabelo antes.', 'Cenas rápidas da tesoura.', 'Resultado de frente e de lado.'],
    '"Às vezes não precisa mudar a cor, só o corte. Olha a diferença que fez nela."', 'Às vezes é só o corte. Bora mudar?');
  m('m_cabelo', 'Ponta seca: corta ou trata?', '15 a 20s', '"Ponta seca não volta. Sabia?"',
    ['Close na ponta do cabelo.', 'Profissional explica olhando pra câmera.', 'Mostra a tesoura tirando só um pouquinho.'],
    '"Ponta seca e espigada não tem tratamento que recupere. O certo é tirar só o necessário e cuidar do resto pra não voltar."', 'Tirar um pouquinho agora evita cortar muito depois.');
  m('m_cabelo', 'Cor do momento', '10 a 15s', '"A cor que mais saiu essa semana."',
    ['Mecha ou cabelo pronto na luz natural.', 'Mão passando no cabelo pra mostrar o brilho.', 'Texto com o nome da cor.'],
    'Sem fala. Texto: "A queridinha da semana: [nome da cor]."', 'Qual cor você faria? Comenta aqui.', false);
  m('m_cabelo', 'Como lavar o cabelo do jeito certo', '20 a 30s', '"Você lava o cabelo errado e nem sabe."',
    ['Profissional no lavatório.', 'Mostra shampoo só na raiz, massagem com a ponta dos dedos.', 'Condicionador só do meio pras pontas.'],
    '"Shampoo é pra raiz, com a ponta dos dedos, sem unha. Condicionador é do meio pras pontas. E termina com água fria."', 'Salva pra lembrar no próximo banho.');

  // Unhas
  m('m_unhas', 'Unha do mês', '10 a 15s', '"A unha que mais pediram esse mês."',
    ['Close da mão girando devagar.', 'Detalhe da cor e do acabamento.', 'Texto com o nome da cor.'],
    'Sem fala. Texto: "A unha do mês aqui no Inova Mulher."', 'Qual você faria? 1, 2 ou 3? Comenta.', false);
  m('m_unhas', 'Processo de unha em 15 segundos', '15s', '"Do começo ao fim em 15 segundos."',
    ['Cortes rápidos: lixa, cutícula, base, cor, finalização.', 'Termina com a mão pronta.'],
    'Sem fala, só música acelerada.', 'Cada detalhe faz diferença. Agenda a sua no link da bio.', false);
  m('m_unhas', 'Como fazer o esmalte durar mais', '20 a 30s', '"Seu esmalte descasca em 2 dias? Olha isso."',
    ['Manicure de frente pra câmera.', 'Mostra luva, óleo de cutícula e top coat.', 'Fecha com a mão pronta.'],
    '"Luva pra lavar louça, óleo de cutícula todo dia e uma camada de brilho no meio da semana. Assim dura muito mais."', 'Salva e testa essa semana.');
  m('m_unhas', 'Cutícula: tira ou não tira?', '15 a 20s', '"Essa é a pergunta que mais recebo."',
    ['Manicure responde olhando pra câmera.', 'Mostra o cuidado com o alicate.'],
    '"Cutícula protege a unha. A gente tira só o excesso com cuidado e hidrata. Sem machucar."', 'Manda pra amiga que tira a cutícula até sangrar.');

  // Sobrancelha e cílios
  m('m_olhar', 'Sobrancelha: antes e depois', '10 a 15s', '"Repara no olhar dela."',
    ['Close do olhar antes.', 'Cenas rápidas do design.', 'Close do olhar depois, piscando pra câmera.'],
    'Sem fala. Texto: "Sobrancelha muda o rosto inteiro."', 'Sobrancelha muda tudo. Agenda a sua.', false);
  m('m_olhar', 'Não tira a sobrancelha em casa', '15 a 20s', '"Para de tirar a sobrancelha em casa!"',
    ['Profissional faz cara de susto pra câmera.', 'Explica com a pinça na mão.'],
    '"Quando você tira em casa, tira fio que não devia e ela demora meses pra crescer de novo. Deixa com a gente."', 'Marca aquela amiga que tira a sobrancelha sozinha.');
  m('m_olhar', 'Cílios: o que muda no dia a dia', '15 a 20s', '"Acordar já pronta existe."',
    ['Cliente acordando, sem maquiagem, com os cílios feitos.', 'Close do olhar.', 'Texto final.'],
    '"Com os cílios feitos você acorda, lava o rosto e já tá pronta. Economiza tempo de manhã."', 'Quem aí quer acordar pronta?');

  // Pele e estética
  m('m_pele', 'Limpeza de pele: o que acontece', '20 a 30s', '"O que acontece numa limpeza de pele?"',
    ['Cenas rápidas das etapas (com autorização da cliente).', 'Profissional explica por cima.', 'Pele final.'],
    '"Limpa, esfolia, extrai com cuidado e acalma a pele no final. Sai leve."', 'Sua pele tá pedindo? Agenda no link da bio.');
  m('m_pele', 'Protetor solar todo dia', '15 a 20s', '"Mesmo nublado? Mesmo."',
    ['Profissional de frente pra câmera, mostra o protetor.', 'Mostra a quantidade certa (dois dedos).'],
    '"Protetor todo dia, mesmo nublado e mesmo dentro de casa. A quantidade certa é dois dedos pro rosto."', 'Salva pra não esquecer.');
  m('m_pele', 'Skincare de manhã em 3 passos', '20 a 30s', '"Só três passos. Sem complicar."',
    ['Bancada com três produtos.', 'Mostra um por um.'],
    '"Limpar, hidratar e proteger. Só isso já muda a sua pele."', 'Simples assim. Salva aí.');

  // Dica rápida (série)
  m('m_dica', 'Dica rápida: escova durar mais', '10 a 15s', '"Quer que a escova dure a semana?"',
    ['Profissional falando a dica de frente.', 'Mostra a touca de cetim.'],
    '"Dorme com touca ou fronha de cetim. Sua escova agradece."', 'Dica rápida do Inova Mulher.');
  m('m_dica', 'Dica rápida: secador termina no frio', '10 a 15s', '"Sabe o botão de ar frio do secador?"',
    ['Mostra o botão do secador.', 'Seca a mecha e termina no frio.'],
    '"Termina sempre no ar frio. Fecha a cutícula e dá brilho."', 'Dica rápida do Inova Mulher.');
  m('m_dica', 'Dica rápida: óleo só nas pontas', '10 a 15s', '"Óleo na raiz? Não!"',
    ['Mostra a gota de óleo na mão.', 'Passa só nas pontas.'],
    '"Óleo é só do meio pras pontas. Na raiz deixa o cabelo pesado."', 'Dica rápida do Inova Mulher.');
  m('m_dica', 'Dica rápida: protetor térmico', '10 a 15s', '"Chapinha sem protetor é queimar o cabelo."',
    ['Mostra o spray.', 'Aplica antes da chapinha.'],
    '"Antes de chapinha e secador, protetor térmico. Sempre."', 'Dica rápida do Inova Mulher.');
  m('m_dica', 'Dica rápida: lixa num sentido só', '10 a 15s', '"Você lixa a unha errado."',
    ['Close da lixa indo num sentido só.'],
    '"Lixa sempre num sentido só. Vai e volta abre a unha."', 'Dica rápida do Inova Mulher.');
  m('m_dica', 'Dica rápida: maquiagem antes de dormir', '10 a 15s', '"Nunca, jamais, dorme de maquiagem."',
    ['Profissional faz o gesto de "não" pra câmera.', 'Mostra o demaquilante.'],
    '"Dormir de maquiagem entope o poro. Tira sempre, nem que seja com água micelar."', 'Dica rápida do Inova Mulher.');

  // Festival e presente (ligado à roleta da barbearia)
  m('m_festival', 'Ele girou a roleta e o presente é seu', '15 a 20s', '"Seu marido cortou o cabelo… e quem ganhou foi você."',
    ['Profissional de frente pra câmera, tom de quem conta um segredo.', 'Mostra a roleta da barbearia.', 'Corta pra cliente sendo atendida no salão.'],
    '"No Festival de Prêmios da Inova, quando ele faz a partir de R$ 200 em serviços na barbearia, gira a roleta. E o prêmio pode ser um procedimento aqui no Inova Mulher pra você."', 'Manda esse vídeo pra ele. Festival de Prêmios Inova.');
  m('m_festival', 'Manda pro seu namorado', '10 a 15s', '"Mulheres, mandem esse vídeo pra ele."',
    ['Profissional apontando pra câmera.', 'Texto grande: manda pra ele.'],
    '"Se ele fizer a partir de R$ 200 em serviços na Inova Barbearia, gira a roleta e pode ganhar procedimento aqui pra você. Manda pra ele, vai."', 'Marca ele aqui. Festival de Prêmios Inova.');
  m('m_festival', 'Ganhadora da roleta chegando', '15 a 20s', '"Ela veio buscar o presente que ganhou na roleta."',
    ['Cliente chegando com o cupom ou o voucher.', 'Atendimento.', 'Resultado e sorriso.'],
    '"Ela ganhou na roleta da Inova e veio buscar aqui no Inova Mulher. Olha como ficou."', 'Presente da roleta entregue! Festival de Prêmios Inova.');
  m('m_festival', 'Casal Inova', '15 a 20s', '"Ele na barbearia, ela no salão."',
    ['Ele cortando na barbearia.', 'Ela sendo atendida no salão.', 'Os dois juntos no final.'],
    'Sem fala. Texto: "Ele na barbearia. Ela no Inova Mulher. Os dois prontos."', 'Programa de casal: cada um se cuidando no seu espaço.', false);

  // Trend e humor
  m('m_trend', 'POV: chegou dizendo "só as pontinhas"', '10 a 15s', '"POV: ela disse só as pontinhas."',
    ['Profissional olhando pra câmera, desconfiada.', 'Cliente fazendo gesto de "só um pouquinho".', 'Corta pra profissional rindo.'],
    'Sem fala, com áudio em alta.', 'Quem nunca? Marca a amiga que fala "só as pontinhas".', true);
  m('m_trend', 'Tipos de cliente no salão', '20 a 30s', '"Os tipos de cliente que todo salão tem."',
    ['Equipe faz cada tipo: a que dorme, a que conta a vida, a que mostra foto da internet.', 'Texto com o nome de cada tipo.'],
    'Cada uma faz um tipo de cliente, em tom de brincadeira.', 'Qual delas é você? Comenta.');
  m('m_trend', 'O que ela pediu x o que ela mostrou', '10 a 15s', '"Ela pediu discreto… e mostrou isso."',
    ['Foto de referência bem exagerada no celular.', 'Profissional olhando pra câmera.', 'Resultado final.'],
    'Sem fala, só áudio em alta.', 'A gente faz o que a foto mostra. Rs.', false);

  // Bastidores e equipe
  m('m_bastidor', 'Conheça a equipe', '15 a 20s', '"Quem cuida de você aqui no Inova Mulher."',
    ['Cada profissional aparece em 2 segundos, dizendo nome e especialidade.'],
    '"Eu sou a [nome] e cuido de [especialidade]." (uma de cada vez)', 'Essa é a nossa equipe. Já conhece todas?');
  m('m_bastidor', 'Abrindo o salão', '10 a 15s', '"Bom dia do Inova Mulher."',
    ['Luz acendendo, bancada sendo arrumada, café.', 'Porta abrindo.'],
    'Sem fala, só música calma.', 'Mais um dia pra cuidar de você. Ainda tem horário hoje, link na bio.', false);
  m('m_bastidor', 'Por que escolhi essa profissão', '20 a 30s', '"Eu nunca imaginei que ia trabalhar com isso."',
    ['Profissional sentada, falando com calma.', 'Cenas dela atendendo.'],
    '"Eu escolhi isso porque [motivo]. O que eu mais gosto é ver a cliente se olhando no espelho no final."', 'Feito com amor. Conheça quem cuida de você.');

  // Quadros fixos dos stories (um por dia)
  window.STORIES_M = [
    { dow: 1, nome: 'Bom dia, Inova Mulher', oque: 'Abertura da semana: salão arrumado, café, e os horários livres.', ex: 'Bom dia! Semana começando. Ainda tem horário na terça e na quarta, é só chamar no link.', fig: 'Link de agendamento' },
    { dow: 2, nome: 'Dica da Profissional', oque: 'Uma profissional dá 1 dica rápida de cabelo, unha ou pele.', ex: 'Dica de terça: termina a escova no ar frio do secador. Dá brilho e dura mais.', fig: 'Caixinha: "Manda sua dúvida"' },
    { dow: 3, nome: 'Qual você faria?', oque: 'Duas fotos (cor, unha ou corte) e uma enquete.', ex: 'Nude ou vermelho? Vota aí.', fig: 'Enquete' },
    { dow: 4, nome: 'Antes e Depois', oque: 'A transformação da semana.', ex: 'Olha como ela chegou… e como saiu!', fig: 'Slider de emoji' },
    { dow: 5, nome: 'Sextou, se cuida', oque: 'Horários livres pro sábado e chamada pro fim de semana.', ex: 'Sextou! Sábado ainda tem horário às [horários]. Garanta o seu.', fig: 'Link + contagem regressiva' },
    { dow: 6, nome: 'Bastidores do sábado', oque: 'Correria do salão: equipe, clientes, música.', ex: 'Sábado é assim aqui no Inova Mulher.', fig: 'Música' },
    { dow: 0, nome: 'Mais lindas da semana', oque: 'Sequência com os melhores resultados da semana.', ex: 'Os resultados mais lindos da semana. Segunda tem mais!', fig: 'Quiz: "Qual foi a mais linda?"' }
  ];

  // Banco de stories
  window.STORY_BANCO_M = [
    { tipo: 'Dica rápida', reels: true, textos: [
      'Dorme com fronha de cetim: o cabelo amanhece menos armado.',
      'Termina a escova no ar frio: fecha a cutícula e dá brilho.',
      'Óleo só do meio pras pontas. Na raiz pesa.',
      'Protetor térmico antes de chapinha e secador. Sempre.',
      'Shampoo na raiz, condicionador nas pontas.',
      'Não esfrega a toalha no cabelo: aperta de leve.',
      'Água muito quente resseca o fio. Lava com água morna.',
      'Lixa a unha num sentido só.',
      'Óleo de cutícula todo dia faz o esmalte durar mais.',
      'Luva pra lavar louça salva o esmalte.',
      'Não tira a sobrancelha em casa entre uma visita e outra.',
      'Protetor solar todo dia, mesmo nublado.',
      'Nunca dorme de maquiagem.',
      'Troca a fronha toda semana: ajuda a pele.',
      'Hidratação no cabelo a cada 15 dias já muda a textura.',
      'Escova de cabelo também precisa ser lavada.'
    ] },
    { tipo: 'Caixinha: chamada', textos: [
      'Qual a sua maior dúvida sobre cabelo? Manda aqui.',
      'Pergunta o que quiser sobre unha.',
      'Tem dúvida de qual tratamento fazer? Me conta como tá seu cabelo.',
      'Qual procedimento você tem vontade de fazer e ainda não fez?',
      'Me conta: qual o seu maior erro de beleza? Rs.'
    ] },
    { tipo: 'Caixinha: perguntas pra responder', reels: true, textos: [
      'Hidratação, nutrição ou reconstrução: qual eu faço?',
      'De quanto em quanto tempo devo cortar as pontas?',
      'Posso lavar o cabelo todo dia?',
      'Progressiva estraga o cabelo?',
      'Qual a diferença entre luzes e mechas?',
      'Quanto tempo dura a escova?',
      'Posso pintar o cabelo depois da progressiva?',
      'Cutícula tem que tirar?',
      'Por que meu esmalte descasca tão rápido?',
      'Quanto tempo dura o design de sobrancelha?',
      'Limpeza de pele dói?',
      'Qual cor de unha combina com tudo?'
    ] },
    { tipo: 'Enquete', textos: [
      'Unha curtinha ou comprida?',
      'Nude ou vermelho?',
      'Cabelo liso ou com ondas?',
      'Loira ou morena?',
      'Franja: ama ou odeia?',
      'Escova ou cabelo natural?'
    ] },
    { tipo: 'Quiz', textos: [
      'O que dá mais brilho ao cabelo? Ar quente / Ar frio (certo: ar frio)',
      'Condicionador vai na raiz? Sim / Não (certo: não)',
      'Protetor solar só em dia de sol? Sim / Não (certo: não)'
    ] },
    { tipo: 'Festival (roleta)', textos: [
      'Mulheres: se ele fizer a partir de R$ 200 em serviços na Inova Barbearia, gira a roleta e o prêmio pode ser pra você aqui no Inova Mulher.',
      'Enquete: você já mandou ele cortar o cabelo na Inova essa semana? Sim / Vou mandar agora',
      'Manda esse story pra ele. Rs.',
      'Olha quem veio buscar o presente que ganhou na roleta!'
    ] },
    { tipo: 'Bastidores', textos: [
      'Café passado, salão pronto. Bom dia!',
      'Olha a correria de hoje.',
      'Equipe reunida antes de abrir.',
      'Música do dia no salão: [música]. Qual você colocaria?'
    ] }
  ];
})();
