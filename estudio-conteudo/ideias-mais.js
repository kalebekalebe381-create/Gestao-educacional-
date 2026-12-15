// Festival de Prêmios (já rolando), quadros novos de stories e mais dicas e perguntas.
(function () {
  var I = window.BANCO_IDEIAS, C = window.CATEGORIAS;
  C.festival = C.festival || { nome: 'Festival de prêmios', cor: '#b8913f' };
  var DICA_F = 'Troque o que está entre colchetes pela informação real do Festival antes de gravar. Não fale de prêmio que ainda não está confirmado.';
  function f(titulo, gancho, cenas, fala, legenda) {
    I.push({ id: 'f' + String(I.length + 1).padStart(4, '0'), cat: 'festival', titulo: titulo, duracao: '15 a 30s', rosto: true, gancho: gancho, cenas: cenas, fala: fala, legenda: legenda, dica: DICA_F });
  }
  f('O Festival de Prêmios tá rolando!', '"Tá valendo! O Festival de Prêmios começou."',
    ['Barbeiro animado de frente pra câmera.', 'Mostra os prêmios em cima da bancada.', 'Fala como participa em uma frase.', 'Aponta pro link da bio.'],
    'Tá valendo! O Festival de Prêmios da Inova já começou. Tem moto elétrica, cafeteira, brindes, procedimentos e muito mais. Fez a partir de R$ 200 em serviços aqui na Inova, já gira a roleta. Corre que vai até [data].',
    'O Festival de Prêmios tá rolando! Como participar: a partir de R$ 200 em serviços aqui na Inova você já gira a roleta e concorre aos prêmios. Vai até [data].');
  f('Como participar em 15 segundos', '"Quer ganhar? Presta atenção que é rapidinho."',
    ['Texto na tela: 1, 2, 3.', 'Barbeiro mostra cada passo com a mão.', 'Prêmio aparece no final.'],
    'Pra participar do Festival é simples: um, [passo 1]. Dois, [passo 2]. Três, [passo 3]. Pronto, já tá concorrendo.',
    'Três passos e você já tá concorrendo. Salva pra não esquecer.');
  f('Prêmio do dia', '"Olha o que você pode levar pra casa."',
    ['Close do prêmio girando na mão.', 'Barbeiro fala o que é.', 'Lembra como participa.'],
    'Esse aqui é um dos prêmios do Festival: [prêmio]. Quer levar? É só fazer a partir de R$ 200 em serviços aqui na Inova e girar a roleta. Amanhã eu mostro outro.',
    'Prêmio do dia no Festival de Prêmios Inova. Qual você quer ganhar?');
  f('Unboxing dos prêmios', '"Chegaram os prêmios do Festival!"',
    ['Caixa fechada na bancada.', 'Abrindo devagar.', 'Cada prêmio aparecendo.', 'Equipe reagindo.'],
    'Chegou a caixa dos prêmios do Festival. Olha isso: a moto elétrica… a cafeteira… Quem vai levar?',
    'Os prêmios chegaram. Bora participar?');
  f('Cliente participando', '"Ele já tá concorrendo. E você?"',
    ['Cliente na cadeira mostrando o cupom/ponto (com autorização).', 'Barbeiro explica rapidinho.', 'Cliente fala qual prêmio quer.'],
    'Barbeiro: "Ele já tá participando do Festival. Qual prêmio você quer?" Cliente responde. Barbeiro: "E você, já tá participando?"',
    'Tá todo mundo participando. Falta você.');
  f('Quanto mais você vem, mais chance', '"Sabia que dá pra aumentar sua chance?"',
    ['Barbeiro de frente.', 'Mostra os cupons acumulando (na mão ou na tela).', 'Aponta pra agenda.'],
    'Cada [ação] no Festival vale [cupom]. Quanto mais você vem, mais chance tem de ganhar. Então já agenda o próximo.',
    'Mais visitas, mais chances. Agenda pelo link da bio.');
  f('Dúvidas do Festival', '"As 3 perguntas que mais recebi sobre o Festival."',
    ['Barbeiro lê cada pergunta.', 'Responde em uma frase cada.', 'Chama pra participar.'],
    'Primeira: "quem pode participar?" [resposta]. Segunda: "até quando vai?" Até [data]. Terceira: "como fico sabendo se ganhei?" [resposta]. Mais alguma dúvida? Comenta.',
    'Dúvidas do Festival respondidas. Tem outra? Comenta aí.');
  f('Traz um amigo pro Festival', '"Sozinho vale, com amigo vale mais."',
    ['Dois amigos chegando juntos.', 'Os dois cortando lado a lado.', 'Barbeiro explica a regra.'],
    'Trouxe um amigo? [regra do amigo, se tiver]. Marca aqui o parceiro que vai vir com você.',
    'Marca o amigo que vem com você no Festival.');
  f('Faltam X dias pra acabar', '"Atenção: o Festival tá acabando."',
    ['Número grande na tela.', 'Prêmios na bancada.', 'Barbeiro chama com urgência.'],
    'Faltam só [X] dias pro Festival de Prêmios acabar. Se você ainda não tá participando, é agora: a partir de R$ 200 em serviços aqui na Inova você já gira a roleta e concorre aos prêmios.',
    'Últimos dias do Festival de Prêmios. Não fica de fora.');
  f('Bastidores: separando os prêmios', '"Olha a gente separando os prêmios."',
    ['Mesa com os prêmios.', 'Equipe organizando e embalando.', 'Laço, sacola, etiqueta.'],
    'Sem fala, música animada. Texto no final: "Falta pouco pro sorteio".',
    'Tudo pronto pros ganhadores. Falta pouco!');
  f('POV: você ganhou no Festival', '"POV: o barbeiro te liga dizendo que você ganhou."',
    ['Cliente atendendo o celular.', 'Reação exagerada.', 'Chega na barbearia correndo.', 'Pega o prêmio.'],
    'Encenação. Barbeiro no telefone: "Alô? Aqui é da Inova… você ganhou no Festival!"',
    'Esse pode ser você. Participa!');
  f('Equipe fazendo torcida', '"A equipe já escolheu o prêmio favorito."',
    ['Cada barbeiro aponta pro prêmio que queria.', 'Fala uma frase engraçada.', 'Todos juntos no final.'],
    'Cada barbeiro: "Se eu pudesse participar, eu queria o [prêmio]." No final: "Mas não pode, então é seu!"',
    'Qual prêmio você escolheria? Comenta.');
  f('Sorteio ao vivo: chamada', '"Dia [data] tem sorteio ao vivo aqui no Instagram."',
    ['Barbeiro de frente.', 'Mostra a urna ou os cupons.', 'Data e hora na tela.'],
    'Dia [data], às [hora], a gente faz o sorteio ao vivo aqui no Instagram. Ativa o sininho pra não perder.',
    'Sorteio ao vivo dia [data] às [hora]. Ativa o sininho.');
  f('Ganhador recebendo o prêmio', '"Olha a reação dele!"',
    ['Ganhador entrando.', 'Equipe aplaudindo.', 'Entrega do prêmio.', 'Foto com a equipe.'],
    'Barbeiro: "Parabéns, [nome]! Você ganhou [prêmio] no Festival de Prêmios da Inova!"',
    'Parabéns ao ganhador! Obrigado a todos que participaram.');

  f('Girando a roleta', '"Ele fez R$ 200 em serviços e olha o que ganhou na roleta."',
    ['Cliente de frente pra roleta, depois do serviço.', 'Close na roleta girando (deixa o suspense).', 'Reação do cliente quando para.', 'Barbeiro fala a regra pra câmera.'],
    '"Fez a partir de R$ 200 em serviços aqui na Inova, você gira a roleta e ganha na hora: desconto ou procedimento, aqui na barbearia ou na Inova Mulher. Vem girar a sua!"',
    'Fez a partir de R$ 200 em serviços? Gira a roleta e ganha na hora! Festival de Prêmios Inova.');
  f('Presente pra ela na Inova Mulher', '"Você corta o cabelo e quem ganha é ela."',
    ['Barbeiro de frente pra câmera, tom de quem conta um segredo.', 'Mostra a roleta.', 'Corta pra fachada ou espaço da Inova Mulher.', 'Fecha com o barbeiro piscando pra câmera.'],
    '"Sabia que no nosso Festival o prêmio da roleta pode ser pra sua esposa, sua namorada ou sua mãe? Tem procedimento na Inova Mulher também. Você se cuida e ainda leva presente pra ela."',
    'Você se cuida e ela ganha também. Na roleta do Festival tem procedimento na Inova Mulher pra esposa, namorada ou mãe.');
  f('Marca quem você levaria', '"Se você ganhar na roleta, quem vai na Inova Mulher com o presente?"',
    ['Barbeiro faz a pergunta olhando pra câmera.', 'Mostra a roleta parando num procedimento da Inova Mulher.', 'Texto na tela: marca ela aqui.'],
    '"Se você tirar um procedimento da Inova Mulher na roleta, pra quem vai ser o presente? Mãe, esposa ou namorada? Marca ela aqui nos comentários."',
    'Marca aqui quem ganharia o presente da roleta. Festival de Prêmios Inova.');
  f('Reações na roleta', '"As melhores reações da roleta essa semana."',
    ['Sequência rápida de 3 a 5 clientes girando a roleta (pede autorização pra filmar).', 'Corta no momento que a roleta para.', 'Fecha com o texto: a próxima é a sua.'],
    'Sem fala, só a música e as reações. No final, texto: "Fez R$ 200 em serviços? Gira a roleta."',
    'Cada giro, uma surpresa! A partir de R$ 200 em serviços, você gira a roleta do Festival.');

  var B = window.STORY_BANCO || (window.STORY_BANCO = []);
  function grupo(t) { var g = B.find(function (x) { return x.tipo === t; }); if (!g) { g = { tipo: t, textos: [] }; B.push(g); } return g; }

  grupo('Quadros novos').textos = [
    'Barbeiro do dia: cada dia um da equipe aparece e fala o nome e a especialidade. Ex.: "Eu sou o [nome], tô na Inova há [X] anos e meu forte é [corte]."',
    'Agenda de hoje: de manhã, os horários livres com o link. Ex.: "Hoje ainda tem horário às [horários]. Clica no link e garante o seu."',
    'Adivinha o corte: foto de costas, enquete com o nome do corte e a resposta no story seguinte. Ex.: "Que corte é esse? Vota aí."',
    'Contagem do Festival: "faltam X dias" e um prêmio por dia. Ex.: "Faltam [X] dias pro fim do Festival. O prêmio de hoje é [prêmio]."',
    'Cliente da semana: repost do cliente que marcou a Inova. Ex.: "Olha quem passou por aqui essa semana! Valeu pela confiança."',
    'Erro x acerto: duas fotos lado a lado. Ex.: "O que tá errado aqui? Responde que amanhã eu conto."',
    'Produto da semana: um produto da recepção, pra que serve e quanto usar. Ex.: "Essa pomada é pra quem quer efeito seco. Usa o tamanho de um feijão."',
    'Pergunta do Junior: você responde falando pra câmera uma pergunta da caixinha. Ex.: "Me perguntaram [pergunta]. A resposta é…"'
  ];

  grupo('Festival (stories)').textos = [
    'O Festival de Prêmios tá rolando! Como participar: a partir de R$ 200 em serviços aqui na Inova você já gira a roleta e concorre aos prêmios.',
    'Prêmio do dia: [prêmio]. Quer levar?',
    'Faltam [X] dias pro fim do Festival.',
    'Enquete: qual prêmio você quer? moto elétrica ou cafeteira',
    'Caixinha: tem dúvida sobre o Festival? Pergunta aqui.',
    'Quantos cupons você já tem? (slider)',
    'Sorteio dia [data] às [hora]. Ativa o lembrete.',
    'Olha quem tá participando! (repost de cliente)',
    'Vídeo curto da roleta girando: "O que será que ele ganhou?" (resposta no story seguinte)',
    'Enquete: se você ganhasse um procedimento na Inova Mulher, dava pra quem? Mãe / Esposa / Namorada',
    'Fez R$ 200 em serviços? Gira a roleta e ganha desconto ou procedimento na hora.',
    'Presente pra ela: na roleta tem procedimento na Inova Mulher. Marca ela aqui.'
  ];

  var dr = grupo('Dica rápida'); dr.reels = true;
  dr.textos = dr.textos.concat([
    'Shampoo só na raiz. O comprimento se lava com a espuma que escorre.',
    'Condicionador no couro cabeludo deixa o cabelo oleoso. Só no comprimento.',
    'Barba: penteia todo dia na direção que ela cresce.',
    'Lâmina de barbear cega irrita a pele. Troca com frequência.',
    'Pós-barba com álcool arde e resseca. Prefere sem álcool.',
    'Cabelo crespo: hidrata mais vezes, ele resseca mais rápido.',
    'Fio branco: não arranca. Arrancar machuca a raiz.',
    'Antes de dormir, tira a pomada do cabelo.',
    'Escova de barba ajuda a espalhar o óleo e tira a pele morta.',
    'Lava a barba depois da academia. Suor parado dá coceira.',
    'Toalha de rosto é uma, toalha de cabelo é outra.',
    'Protetor solar no rosto todo dia, inclusive no inverno.',
    'Água é o melhor produto pro cabelo e pra pele. Bebe.',
    'Corte de cabelo e barba no mesmo dia combinam melhor.',
    'Cabelo oleoso? Lava com água morna, nunca quente.',
    'Pente de dente largo no cabelo molhado. Escova só no seco.',
    'Barba falhada: deixa crescer 30 dias antes de desistir.',
    'Pele oleosa também precisa de hidratante, só que leve.',
    'Esfoliação no rosto: 1 ou 2 vezes por semana, não todo dia.',
    'Boné: lava ele também. Ele guarda suor e oleosidade.',
    'Degradê crescendo? Faz só o pezinho entre um corte e outro.',
    'Cabelo seco e sem brilho? Óleo nas pontas, pouquinho.',
    'Pra o topete durar, seca com secador antes da pomada.',
    'Navalha a favor do pelo diminui o pelo encravado.',
    'Sobrancelha: tira só os pelos do meio e os soltos de baixo.',
    'Cravo: nada de espremer com a unha.',
    'Cabelo caindo muito? Procura um dermatologista cedo.',
    'Óleo de barba: 3 a 5 gotas bastam.',
    'Depois da praia, enxágua cabelo e barba com água doce.',
    'Dormiu mal? A pele mostra. Sono também é cuidado.'
  ]);

  var cp = grupo('Caixinha: perguntas pra responder'); cp.reels = true;
  cp.textos = cp.textos.concat([
    'Qual o melhor corte pra quem tem entrada?',
    'Cabelo fino: qual corte deixa com mais volume?',
    'Posso usar minoxidil na barba?',
    'Barba ou cavanhaque: o que combina comigo?',
    'Quanto tempo depois do corte posso lavar o cabelo?',
    'Como deixar o cabelo igual de quando saio da barbearia?',
    'Qual a diferença entre pomada e cera?',
    'Como tirar o frizz do cabelo?',
    'Vale a pena fazer progressiva em homem?',
    'Platinado estraga o cabelo?',
    'Como cuidar do cabelo depois de descolorir?',
    'Sobrancelha masculina fica feminina?',
    'Como fazer a barba crescer mais rápido?',
    'Tenho redemoinho. Qual corte fica bom?',
    'Cabelo cacheado: como cortar sem perder o cacho?',
    'Qual o melhor horário pra cortar sem esperar?',
    'Quanto tempo dura uma pigmentação de barba?',
    'Barboterapia dói?',
    'Pode cortar o cabelo com caspa?',
    'O que é tricologia?',
    'O que é visagismo?',
    'Que produto vocês usam aqui na barbearia?',
    'Criança de que idade já pode cortar aqui?',
    'Dá pra fazer o corte do jogador [nome]?',
    'Qual corte tá mais em alta agora?'
  ]);

  var ch = grupo('Caixinha: chamada');
  ch.textos = ch.textos.concat([
    'Manda sua dúvida sobre o Festival de Prêmios.',
    'Qual barbeiro da Inova você quer conhecer melhor?',
    'Conta aqui: qual foi o pior corte da sua vida?',
    'Que dica de cabelo ou barba você quer ver amanhã?',
    'Qual música não pode faltar aqui na barbearia?'
  ]);
})();
