// Ideias em alta (dez/2026): formatos que mais engajam no Instagram, adaptados pra Inova.
// Ideias próprias, só inspiradas no formato da trend. Áudio: use o que estiver em alta no Reels na hora de postar.
(function () {
  var I = window.BANCO_IDEIAS, C = window.CATEGORIAS;
  C.viral = { nome: 'Instagram', cor: '#e0563b' };
  C.m_viral = { nome: 'Instagram', cor: '#e0563b' };
  var DICA = 'Use um áudio que esteja em alta no Reels na semana (veja em "Usar áudio" nos reels que aparecem pra você). Grave em pé, luz de frente, e corte tudo que não for engraçado. Mostre cliente só com autorização.';
  var n = 0;
  var BUSCA = ["trend será barbearia", "eu acho chique homem barbearia", "corte 2016 vs 2026 barbearia", "estalo antes e depois barbearia", "asmr degradê barbearia", "reação cliente espelho barbearia", "corte feito em casa barbeiro conserta", "lista de natal barbeiro humor", "referência do cliente barbeiro humor", "faz o que você achar melhor barbeiro", "tira só um dedinho barbeiro", "responde rápido barbeiro", "duelo de barbeiros", "barbeiro narrando futebol", "corte com ia barbearia trend", "expectativa realidade barbearia natal", "cliente que não conversa barbeiro humor", "pai e filho corte barbearia", "ano novo corte novo barbearia", "tipos de barbeiro humor", "trend será salão de beleza", "eu acho chique mulher salão", "corte com ia chanel salão", "revelação da cor cabelo reação", "estalo antes e depois cabelo salão", "sobrancelha 2016 vs 2026", "lista de natal manicure humor", "trend das cores unhas amigas", "expectativa realidade cabelo festa", "penteados rápidos réveillon", "faz o que achar melhor cabeleireira", "mãe e filha salão de beleza", "asmr lavatório salão", "responde rápido cabeleireira", "unhas réveillon", "tipos de cliente salão de beleza humor"];
  function v(pub, titulo, dur, gancho, cenas, fala, legenda, rosto) {
    n++;
    I.push({ busca: BUSCA[n - 1], id: 'v' + String(n).padStart(3, '0'), publico: pub || undefined, cat: pub ? 'm_viral' : 'viral', titulo: titulo, duracao: dur, rosto: rosto !== false, gancho: gancho, cenas: cenas, fala: fala, legenda: legenda, dica: DICA });
  }
  var B = '', M = 'mulher';

  // ---------- Barbearia ----------
  v(B, 'Trend do "Será?"', '10 a 15s', '"Ele marcou horário na véspera de Natal… Será?"',
    ['Barbeiro olhando de lado pra câmera, com cara de fofoca.', 'Texto na tela com a "fofoca".', 'Corta pro cliente sentando na cadeira, inocente.'],
    'Sem fala, só o áudio da trend. Textos: "Ele pediu pra caprichar porque vai conhecer a sogra… Será?" / "Pediu o mesmo corte do ex da namorada… Será?"', 'Será? 👀 Marca aquele amigo que só corta o cabelo quando tem evento.');
  v(B, '"Eu acho chique"', '15 a 20s', '"Eu acho chique homem que…"',
    ['Barbeiro falando de frente, tom sério de quem dá opinião.', 'Cada frase com uma cena de apoio rápida.'],
    '"Eu acho chique homem que marca horário antes de vir. Que usa pomada na medida certa. Que não deixa a barba crescer torta. E que tira o boné pra cortar."', 'Eu acho chique. E você, o que acha chique num homem? Comenta.');
  v(B, '2016 x 2026', '10 a 15s', '"O corte que você usava em 2016…"',
    ['Foto ou encenação do corte de 2016 (topete lateral, risquinho, luzes).', 'Estalo de dedo.', 'Mesmo cliente com o corte de 2026.'],
    'Sem fala. Textos: "2016" / "2026". Áudio nostálgico em alta.', 'Confessa: qual desses você já usou? 😂');
  v(B, 'Estalo do antes e depois', '8 a 12s', '"Ele chegou assim…"',
    ['Cliente parado de frente, cabelo e barba como chegou.', 'Ele estala os dedos.', 'Corte seco: mesmo enquadramento, cabelo e barba prontos.'],
    'Sem fala. Só o estalo e a música.', 'Um estalo e pronto. Agenda o seu no link da bio.', false);
  v(B, 'ASMR do degradê', '15 a 25s', '"Aumenta o som."',
    ['Close na máquina passando no degradê, sem música.', 'Close na navalha no acabamento.', 'Close no pincel tirando os fios.'],
    'Sem fala e sem música. Só o som da máquina, da navalha e da tesoura.', 'Aumenta o volume 🎧 Esse som é terapia.', false);
  v(B, 'A reação no espelho', '10 a 15s', '"Olha a cara dele quando se viu."',
    ['Câmera no rosto do cliente (com autorização) antes de virar a cadeira.', 'Barbeiro vira a cadeira pro espelho.', 'Reação real.'],
    'Sem fala, deixa o som ambiente da reação.', 'Essa reação não tem preço 🔥');
  v(B, 'Corte feito em casa? A gente resolve', '15 a 20s', '"Ele tentou cortar em casa…"',
    ['Cliente de costas, mostrando o corte torto (com bom humor e autorização).', 'Barbeiro faz cara de "deixa comigo".', 'Resultado final.'],
    '"Ele tentou cortar em casa com a máquina do primo. Relaxa, aqui a gente resolve."', 'Marca o amigo que corta o cabelo sozinho 😂');
  v(B, 'Lista de Natal do barbeiro', '15 a 20s', '"Minha lista de Natal como barbeiro:"',
    ['Barbeiro segurando uma lista de papel bem comprida.', 'Lê cada item olhando pra câmera.', 'Fecha rindo.'],
    '"Querido Papai Noel: cliente que chega no horário. Cliente que não fala só as pontinhas. Cliente que lava o cabelo antes. E um cliente que diz: faz o que você achar melhor."', 'Qual pedido você acrescentaria? 🎅');
  v(B, 'O que ele pediu x a foto que mostrou', '10 a 15s', '"Ele pediu um corte discreto… e mostrou essa foto."',
    ['Barbeiro olhando o celular do cliente.', 'Close na tela com a referência exagerada (pode ser desenho ou foto de jogador).', 'Barbeiro olha pra câmera em silêncio.'],
    'Sem fala, só o áudio de suspense em alta.', 'Discreto, né? 😅');
  v(B, 'POV: "faz o que você achar melhor"', '10 a 15s', '"POV: o cliente fala as palavras mágicas."',
    ['Cliente sentando: "Faz o que você achar melhor."', 'Barbeiro com olhar de artista, estalando os dedos.', 'Resultado caprichado.'],
    'Cliente: "Faz o que você achar melhor." Barbeiro sorri pra câmera.', 'A frase que todo barbeiro quer ouvir ✂️');
  v(B, '"Tira só um dedinho"', '8 a 12s', '"Ele pediu pra tirar só um dedinho."',
    ['Barbeiro mede com o dedo.', 'Depois mede com a mão inteira, bem sério.', 'Cliente olha assustado pra câmera.'],
    'Sem fala, só expressão e áudio em alta.', 'Qual é o tamanho do seu "dedinho"? 😂');
  v(B, 'Responde rápido', '15 a 20s', '"5 perguntas em 15 segundos."',
    ['Alguém atrás da câmera faz as perguntas rápido.', 'Barbeiro responde sem pensar.'],
    'Perguntas: "Degradê ou social?" "Pomada ou gel?" "Barba ou sem barba?" "Cliente que mais fala?" "Corte mais pedido?" (respostas dele de verdade).', 'Responde você também nos comentários 👇');
  v(B, 'Duelo de barbeiros', '20 a 30s', '"Mesmo pedido, dois barbeiros. Qual ficou melhor?"',
    ['Dois barbeiros, cada um com um cliente, mesmo pedido.', 'Cenas intercaladas dos dois cortando.', 'Resultados lado a lado: "1 ou 2?"'],
    '"Mesmo pedido, dois barbeiros. Vota aí: 1 ou 2?"', 'Vota nos comentários: 1 ou 2? 🔥');
  v(B, 'Narração de futebol', '15 a 20s', '"E ele vai pro degradê…"',
    ['Um barbeiro corta enquanto outro narra igual locutor de futebol.', 'Close nos momentos "de gol" (acabamento, risquinho).', 'Comemoração no final.'],
    '"Pega a máquina, vai pro lado… é degradêêê! Que acabamento, minha gente!"', 'Golaço ⚽ Marca seu barbeiro favorito.');
  v(B, 'Trend do corte com IA, feita de verdade', '15 a 20s', '"Todo mundo testando corte com IA… a gente fez de verdade."',
    ['Print ou tela do app de IA com o corte simulado (se tiver).', 'Corte acontecendo de verdade na cadeira.', 'Resultado real lado a lado com a imagem da IA.'],
    '"A IA mostrou. A Inova fez de verdade."', 'IA mostra, a Inova faz ✂️ Qual corte você testaria?');
  v(B, 'Expectativa x realidade: véspera de Natal', '10 a 15s', '"Véspera de Natal na barbearia: expectativa x realidade."',
    ['Expectativa: barbeiro tranquilo tomando café.', 'Realidade: barbearia cheia, barbeiros correndo, fila (em ritmo acelerado).'],
    'Sem fala. Textos: "Expectativa" / "Realidade".', 'Marca seu horário antes que acabe 😅 Link na bio.');
  v(B, 'Cliente que não quer conversa', '8 a 12s', '"Tipo de cliente: o que só quer silêncio."',
    ['Barbeiro tenta puxar papo três vezes.', 'Cliente responde só "uhum".', 'Barbeiro olha pra câmera e respeita.'],
    'Barbeiro: "E aí, e o jogo?" Cliente: "Uhum." Barbeiro: "Vai viajar no fim de ano?" Cliente: "Uhum."', 'Você é o que conversa ou o do "uhum"? 😂');
  v(B, 'Pai e filho, mesmo corte', '15 a 20s', '"Pai e filho, mesmo corte pro Natal."',
    ['Pai e filho chegando juntos.', 'Cenas dos dois na cadeira.', 'Os dois de frente pro espelho, iguais.'],
    'Sem fala, música leve. Texto: "Tal pai, tal filho."', 'Tal pai, tal filho 🎄 Marca alguém que vai trazer o filho.');
  v(B, 'Ano novo, corte novo', '8 a 12s', '"2026 indo embora…"',
    ['Cliente com o corte antigo, texto "2026".', 'Estalo ou virada de cadeira.', 'Corte novo, texto "2027".'],
    'Sem fala. Textos: "2026" / "2027".', 'Ano novo, corte novo. Agenda o seu pro réveillon.');
  v(B, 'Tipos de barbeiro', '20 a 30s', '"Os tipos de barbeiro que existem."',
    ['Cada barbeiro da equipe interpreta um tipo: o perfeccionista, o que canta, o que conta piada, o rápido.', 'Texto com o nome de cada tipo.'],
    'Cada um faz o seu tipo em 3 segundos.', 'Qual deles é o seu barbeiro? 😂');

  // ---------- Inova Mulher ----------
  v(M, 'Trend do "Será?"', '10 a 15s', '"Ela pediu só pra retocar a raiz… Será?"',
    ['Profissional olhando de lado pra câmera, cara de fofoca.', 'Texto com a "fofoca".', 'Cliente sentada, sorrindo.'],
    'Sem fala, só o áudio da trend. Textos: "Ela disse que vai só na ceia da família… Será?" / "Ela disse que não vai mudar nada… Será?"', 'Será? 👀 Marca a amiga que sempre diz "só um retoque".');
  v(M, '"Eu acho chique"', '15 a 20s', '"Eu acho chique mulher que…"',
    ['Profissional falando de frente, tom de opinião.', 'Cenas de apoio rápidas pra cada frase.'],
    '"Eu acho chique unha curtinha e bem feita. Sobrancelha natural. Cabelo hidratado sem precisar de chapinha. E protetor solar todo dia."', 'Eu acho chique. E você? Comenta o seu.');
  v(M, 'Trend do corte com IA, feita de verdade', '15 a 20s', '"Ela testou o chanel na IA… e veio fazer de verdade."',
    ['Tela do app com o corte simulado (se tiver).', 'Corte acontecendo.', 'Resultado real ao lado da imagem.'],
    '"A IA mostrou. Aqui a gente faz de verdade."', 'Chanel, bob ou pixie: qual você faria? 💇‍♀️');
  v(M, 'Revelação da cor', '10 a 15s', '"A hora que ela viu a cor nova."',
    ['Cliente de olhos fechados ou de costas pro espelho.', 'Profissional vira a cadeira.', 'Reação real.'],
    'Sem fala, só a reação.', 'Essa reação 😍 Qual cor você faria?');
  v(M, 'Estalo do antes e depois', '8 a 12s', '"Ela chegou assim…"',
    ['Cliente parada, como chegou.', 'Estalo de dedo.', 'Mesmo enquadramento, pronta.'],
    'Sem fala, só o estalo e a música.', 'Um estalo e pronto ✨ Agenda no link da bio.', false);
  v(M, '2016 x 2026: sobrancelha', '10 a 15s', '"A sobrancelha de 2016…"',
    ['Encenação da sobrancelha fina e marcada de 2016.', 'Estalo.', 'Sobrancelha natural de 2026.'],
    'Sem fala. Textos: "2016" / "2026".', 'Confessa: você já teve a de 2016? 😂');
  v(M, 'Lista de Natal da manicure', '15 a 20s', '"Minha lista de Natal como manicure:"',
    ['Manicure com uma lista bem comprida.', 'Lê cada item olhando pra câmera.'],
    '"Querido Papai Noel: cliente que não mexe no celular com a unha molhada. Que não escolhe a cor depois de começar. E que não diz: tira só um pouquinho da cutícula."', 'Qual pedido você colocaria? 🎅💅');
  v(M, 'Trend das cores: unha de cada amiga', '15 a 20s', '"Cada amiga escolheu uma cor."',
    ['Várias mãos, cada uma com uma cor.', 'Texto com o nome de cada amiga ou da cor.'],
    'Sem fala, música alegre.', 'Qual cor seria a sua? Marca as amigas 💅');
  v(M, 'Expectativa x realidade: cabelo pra festa', '10 a 15s', '"Cabelo pra festa de fim de ano: expectativa x realidade."',
    ['Expectativa: tentando fazer em casa (com humor).', 'Realidade: chega no salão e sai pronta.'],
    'Sem fala. Textos: "Fazendo em casa" / "Fazendo no Inova Mulher".', 'Deixa com a gente 😅 Agenda pro réveillon.');
  v(M, '3 penteados rápidos pro réveillon', '20 a 30s', '"3 penteados pra virada em menos de 5 minutos."',
    ['Um penteado de cada vez, acelerado.', 'Resultado de cada um girando devagar.'],
    'Profissional fala o nome de cada um: "Rabo alto com volume, coque baixo e semi-preso com onda."', 'Salva pra usar na virada ✨');
  v(M, 'POV: "faz o que você achar melhor"', '10 a 15s', '"POV: a cliente confia em você."',
    ['Cliente: "Faz o que você achar melhor."', 'Profissional com olhar de artista.', 'Resultado.'],
    'Cliente: "Faz o que você achar melhor."', 'A frase mais linda do salão 😍');
  v(M, 'Mãe e filha no salão', '15 a 20s', '"Mãe e filha, programa de fim de ano."',
    ['As duas chegando juntas.', 'Cenas das duas sendo atendidas.', 'Foto juntas no final.'],
    'Sem fala, música leve. Texto: "Programa de mãe e filha."', 'Marca sua mãe aqui 💕');
  v(M, 'ASMR no lavatório', '15 a 20s', '"Aumenta o som e relaxa."',
    ['Close na água no lavatório.', 'Massagem no couro cabeludo.', 'Toalha enrolando o cabelo.'],
    'Sem fala e sem música, só o som.', 'Esse é o melhor momento do salão, né? 🎧');
  v(M, 'Responde rápido', '15 a 20s', '"5 perguntas em 15 segundos."',
    ['Alguém atrás da câmera pergunta rápido.', 'Profissional responde sem pensar.'],
    'Perguntas: "Unha curta ou comprida?" "Loira ou morena?" "Liso ou cacheado?" "Nude ou vermelho?" "Pedido mais difícil?" (respostas dela de verdade).', 'Responde você também 👇');
  v(M, 'Unha pra virada do ano', '10 a 15s', '"A unha pra virada já tá escolhida?"',
    ['Mão girando com unha dourada, branca ou prata.', 'Detalhe do acabamento.'],
    'Sem fala. Texto: "Branco, dourado ou prata?"', 'Qual vai ser a sua pra 2027? ✨', false);
  v(M, 'Tipos de cliente no salão (parte 2)', '20 a 30s', '"Mais tipos de cliente que todo salão tem."',
    ['A que chega com 10 fotos de referência.', 'A que pede "igual da novela".', 'A que dorme no lavatório.'],
    'Cada profissional faz um tipo em 3 segundos.', 'Qual delas é você? 😂');
})();
