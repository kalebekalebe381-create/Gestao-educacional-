// Roteiros e falas revisados (dez/2026).
// Carrega depois de todos os arquivos de ideias e antes do app.js.
// Troca falas que eram só instrução ("barbeiro explica…") por texto pronto pra falar,
// deixa o começo mais forte e acrescenta a nota de edição de cada vídeo.
(function () {
  var I = window.BANCO_IDEIAS || [];
  var CTA = 'Agenda pelo link da bio.';

  // ===================== EDIÇÃO: nota padrão por categoria =====================
  window.EDICAO_CAT = {
    didatico: 'Corte seco a cada passo. Número do passo na tela (1, 2, 3). Punch-in leve (zoom de 7%) nos detalhes. Resultado final girando a cadeira.',
    servico: 'Texto curto em cada passo. Close nas mãos e no produto. Antes e depois no mesmo enquadramento.',
    camera: 'Cortar todas as pausas e respiros. Punch-in alternado a cada frase pra esconder o corte. Legenda do começo ao fim.',
    antesdepois: 'Antes e depois no mesmo enquadramento. Corte seco na batida da música. Segura o resultado 2 segundos.',
    trend: 'Ritmo rápido, planos de 2 a 3s. Texto grande no começo. Usar o áudio em alta da semana.',
    viral: 'Ritmo rápido, planos de 2 a 3s. Texto grande no começo. Usar o áudio em alta da semana.',
    bastidores: 'Planos de 1 a 2s. Música leve. Horário ou texto curto na tela quando ajudar.',
    cliente: 'Deixa o som real da fala do cliente. Legenda nas falas. Corta pro resultado no ponto alto.',
    dicas: 'Número de cada dica na tela. Corte seco entre as dicas. Final com "salva esse vídeo".',
    detalhes: 'Sem legenda de fala. Som real alto (ASMR), música bem baixa ou nenhuma. Câmera lenta nos detalhes.',
    equipe: 'Nome do barbeiro na tela nos primeiros segundos. Cortes rápidos entre as falas.',
    curso: 'Nome do Instituto Inova na tela. Mostrar aluno praticando. Final com chamada pra turma.',
    venda: 'Informação principal em texto grande (horário, combo). Final com o logo e a chamada.',
    produto: 'Close no rótulo do produto. Texto com o nome e pra quem é.',
    estilo: 'Nome de cada corte na tela. Transição na batida.',
    curiosidade: 'Texto "VERDADE" ou "MITO" grande na tela. Corte seco na resposta.',
    serie: 'Mesma vinheta de abertura em todos os episódios (nome do quadro + número).',
    festival: 'Logo do Festival de Prêmios no começo. Prêmio em destaque na tela. Final com a regra: "a partir de R$ 200 em serviços".',
    natal: 'Pode usar um detalhe de Natal discreto (gorro, luz). Fonte e cores do padrão, sem enfeitar demais.',
    evento: 'Data e local do evento sempre na tela. Final com o logo.'
  };

  // ===================== DIDÁTICO: como fazer cada corte =====================
  // [corte]: [pra quem é, 3 passos falados, como pedir pro barbeiro, quanto dura]
  var CORTES = {
    'Low fade': ['pra quem quer um degradê discreto, que funciona no trabalho e no fim de semana', ['começo bem rente, só na nuca e perto da orelha', 'subo com o pente 1 e o 1,5, com a alavanca abrindo aos poucos', 'e apago a marca da transição pra ficar sem degrau'], 'degradê baixo, começando no 0,5', 'uns 15 dias'],
    'Mid fade': ['pra quem quer o degradê mais pedido, nem discreto demais nem marcado demais', ['marco a linha guia na altura da têmpora', 'subo com pente 1 e 2', 'e faço a transição com a alavanca até sumir a linha'], 'degradê médio, na altura da têmpora', 'de 15 a 20 dias'],
    'High fade': ['pra quem quer um visual mais marcante, com a lateral quase toda raspada', ['passo o zero até o alto da lateral', 'faço o blend rápido perto do topo', 'e deixo o topo com volume pra fazer contraste'], 'degradê alto, com a lateral bem baixa', 'uns 15 dias'],
    'Taper fade': ['pra quem não quer raspar a lateral, só deixar o acabamento limpo', ['deixo a lateral com volume', 'disfarço só o pezinho e a costeleta com pente baixo', 'e limpo o contorno com o trimmer'], 'taper, disfarçado só no pezinho e na costeleta', 'até 3 semanas'],
    'Navalhado': ['pra quem gosta do degradê que começa na pele', ['passo a máquina zero na base', 'espuma, estico a pele e passo a navalha', 'e faço a transição pro pente 1 sem marcar'], 'navalhado, com o degradê começando na pele', 'de 7 a 10 dias, porque começa na pele'],
    'Corte social': ['pra quem quer um corte que não tem erro, no trabalho ou numa entrevista', ['tesoura no topo pra manter o comprimento', 'pente 2 ou 3 na lateral', 'e acabamento limpo no pezinho'], 'social na tesoura, pente 2 na lateral', 'de 3 a 4 semanas'],
    'Buzz cut': ['pra quem quer praticidade: acorda e já tá pronto', ['escolho um pente só pra cabeça inteira', 'passo em todas as direções pra ficar igual', 'e marco bem o contorno da testa e da nuca'], 'buzz cut no pente que você quiser, com contorno marcado', 'umas 2 semanas'],
    'Mullet moderno': ['pra quem quer um visual diferente, com personalidade', ['faço o degradê na lateral', 'deixo a nuca com comprimento', 'e acerto a nuca na tesoura pra ficar leve'], 'mullet com degradê na lateral e nuca preservada', 'uns 20 dias'],
    'Corte texturizado': ['pra quem quer o topo com movimento, sem cara de "penteado"', ['corto o topo com o cabelo seco', 'picoto com a tesoura pra tirar peso', 'e finalizo com pomada matte, com os dedos'], 'texturizado no topo, finalizado com matte', 'de 3 a 4 semanas'],
    'Crop francês': ['pra quem quer um corte moderno que disfarça testa grande e entradas', ['deixo a franja curta e reta na tesoura', 'faço o fade na lateral', 'e dou textura no topo'], 'crop francês com franja curta e fade baixo', 'uns 20 dias'],
    'Corte infantil': ['pra pai e mãe que têm medo do choro na cadeira', ['deixo a criança à vontade antes de ligar a máquina', 'uso máquina silenciosa e vou devagar', 'e distraio com conversa, desenho ou vídeo'], 'o corte que a criança gosta, com paciência', 'de 3 a 4 semanas'],
    'Barba desenhada': ['pra quem quer a barba com contorno, que muda o formato do rosto', ['marco a linha da bochecha', 'faço o pescoço dois dedos acima do pomo de Adão', 'e finalizo o contorno na navalha'], 'barba desenhada, com pescoço dois dedos acima do pomo', 'de 7 a 10 dias no contorno'],
    'Pezinho perfeito': ['pra quem quer o acabamento limpo que faz o corte parecer novo', ['faço a linha reta com o trimmer', 'acerto a costeleta dos dois lados igual', 'e limpo com a navalha'], 'pezinho reto, ou arredondado se preferir', 'uma semana, e dá pra vir só fazer o pezinho'],
    'Freestyle / risquinho': ['pra quem quer um detalhe diferente no corte', ['marco o desenho com lápis branco', 'passo o trimmer em ângulo seguindo a marca', 'e limpo o contorno na navalha'], 'risquinho ou desenho, mostrando a referência', 'uns 10 dias'],
    'Platinado / nevou': ['pra quem quer o nevou sem estragar o cabelo', ['protejo o couro cabeludo antes', 'aplico o descolorante em camadas e acompanho o tom', 'e passo o matizador pra tirar o amarelo'], 'platinado, avisando se o cabelo já tem química', 'de 3 a 4 semanas até a raiz aparecer'],
    'Pigmentação de barba': ['pra quem tem barba falhada e quer ela cheia na foto', ['escolho o pigmento na cor certa do fio', 'aplico com escovinha só onde tem falha', 'e tiro o excesso pra ficar natural'], 'pigmentação de barba, na cor do seu fio', 'alguns dias, depois é só refazer'],
    'Sobrancelha masculina': ['pra quem quer a sobrancelha limpa sem ficar com cara de feita', ['tiro só os pelos do meio', 'limpo os soltos de baixo', 'e não afino, pra continuar natural'], 'só limpar, sem afinar', 'de 2 a 3 semanas'],
    'Corte em cabelo cacheado': ['pra quem tem cacho e sempre sai com ele armado ou sem forma', ['corto o cabelo seco, cacho por cacho', 'respeito o encolhimento do cacho', 'e faço um fade baixo na lateral'], 'corte a seco no cacho, com fade baixo', 'de 3 a 4 semanas']
  };
  function didaticoCorte(i, nome) {
    var c = CORTES[nome]; if (!c) return;
    i.gancho = '"Esse é o ' + nome.toLowerCase() + '. Olha o passo a passo pra sair igual."';
    i.cenas = [
      'Barbeiro de frente pra câmera, cliente sentado atrás, fala o começo (3s).',
      'Antes: cliente de frente e de lado (2s).',
      'Passo 1 em plano fechado: ' + c[1][0] + '.',
      'Passo 2 em plano fechado: ' + c[1][1] + '.',
      'Passo 3 em plano fechado: ' + c[1][2].replace(/^e /, '') + '.',
      'Giro da cadeira: frente, lado e costas.',
      'Barbeiro aponta pra câmera e fala o final.'
    ];
    i.fala = 'Esse é o ' + nome.toLowerCase() + ', ' + c[0] + '. Ó como eu faço. Primeiro, ' + c[1][0] + '. Depois, ' + c[1][1] + '. E por último, ' + c[1][2].replace(/^e /, '') + '. Quer igual? Chega na barbearia e pede assim: "' + c[2] + '". E ele dura bonito ' + c[3] + '. Salva esse vídeo pra mostrar pro seu barbeiro, ou vem fazer aqui com a gente na Inova.';
    i.legenda = nome + ': o passo a passo. Pede assim: "' + c[2] + '". Salva pra mostrar e agenda pelo link da bio.';
    i.edicao = 'Texto "PASSO 1", "PASSO 2", "PASSO 3" na tela. Nome do corte grande nos 2 primeiros segundos. Punch-in no detalhe de cada passo. Final: giro da cadeira em câmera lenta.';
  }

  // ===================== DIDÁTICO: erro comum de cada corte =====================
  var ERROS = {
    'Low fade': ['começar a linha do pente 0,5 alta demais', 'fica parecendo um degrau na lateral', 'começar bem rente e subir aos poucos'],
    'Mid fade': ['deixar uma faixa escura no meio da transição', 'parece que o degradê ficou manchado', 'passar o pente intermediário com a alavanca no meio'],
    'Taper fade': ['subir o disfarce além do pezinho', 'aí deixou de ser taper e virou outro corte', 'disfarçar só nas pontas e manter o volume'],
    'Navalhado': ['passar a navalha sem esticar a pele', 'machuca e ainda deixa falha', 'esticar a pele com a outra mão e ir a favor do pelo'],
    'Corte texturizado': ['picotar o topo com o cabelo molhado', 'molhado parece certo e seca torto', 'conferir a textura com o cabelo seco'],
    'Barba desenhada': ['subir demais a linha do pescoço', 'o rosto fica parecendo mais gordo', 'deixar dois dedos acima do pomo de Adão'],
    'Freestyle': ['fazer o desenho sem marcar antes', 'um traço torto não tem volta', 'marcar com lápis branco antes de passar a máquina'],
    'Corte em cabelo cacheado': ['esticar o cacho pra cortar', 'quando o cacho volta, ele encolhe e fica curto demais', 'cortar seco, do jeito que ele fica no dia a dia']
  };
  function erroCorte(i, nome) {
    var e = ERROS[nome]; if (!e) return;
    i.gancho = '"Se o seu ' + nome.toLowerCase() + ' fica estranho, o erro é esse aqui."';
    i.fala = 'Se o seu ' + nome.toLowerCase() + ' fica estranho, presta atenção. O erro mais comum é ' + e[0] + '. Resultado: ' + e[1] + '. O certo é ' + e[2] + '. Parece detalhe, mas é isso que separa um corte bom de um corte que você esconde no boné. Salva esse vídeo, e se for barbeiro, manda pro parceiro.';
    i.edicao = 'Texto "ERRADO" (vermelho) e "CERTO" (verde) grandes na tela. Corte seco entre um e outro. Resultado final girando a cadeira.';
  }

  // ===================== DIDÁTICO: pra que serve cada ferramenta =====================
  var FERR = {
    'máquina de corte': 'Essa aqui é a base de todo degradê. Os pentes vão do 0,5 ao 4, e essa alavanca aqui do lado faz o meio-termo entre um pente e outro. É ela que deixa a transição suave, sem degrau.',
    'trimmer (acabamento)': 'Esse é o trimmer, a máquina de acabamento. A lâmina é fininha, pra contorno, pezinho e desenho. Ele não serve pra tirar volume. Se alguém passar trimmer na cabeça inteira, desconfia.',
    'navalha': 'Essa é a navalha. É ela que deixa a pele lisinha no contorno e no navalhado. E repara: lâmina nova em todo cliente, aberta na sua frente. Isso é higiene, não é luxo.',
    'tesoura fio navalha': 'Essa é a tesoura fio navalha. Ela corta e desfia ao mesmo tempo. É ela que deixa o topo com movimento, sem aquele corte "de cuia".',
    'shaver': 'Esse é o shaver. Ele faz o efeito "na pele" sem precisar da navalha. É ótimo pra quem tem pele sensível e sempre fica irritado depois do navalhado.',
    'secador e escova': 'Secador e escova. Muita gente acha que é só pra secar, mas é aqui que eu dou direção e volume pro cabelo. Faz muita diferença no resultado final.',
    'pente de corte': 'O pente parece simples, mas é ele que deixa o corte reto. O lado de dentes finos é pra conferir, o de dentes grossos é pra pentear.',
    'borrifador': 'O borrifador. Um pouco de água ajuda a tesoura a deslizar. Mas encharcar demais engana o comprimento: molhado parece maior do que é.'
  };
  function ferramenta(i, nome) {
    if (!FERR[nome]) return;
    i.gancho = '"Você sabe pra que serve isso aqui? Quase ninguém sabe."';
    i.fala = FERR[nome] + ' Qual ferramenta você quer que eu explique agora? Comenta aí.';
    i.edicao = 'Nome da ferramenta grande na tela no começo. Close bem de perto com luz lateral. Pode ser sem rosto, só as mãos.';
  }

  // ===================== DICAS: qual corte pedir =====================
  function qualCorte(i, perfil) {
    var m = /precisa de atenção\. (.*) A minha indicação: (.*)\.$/.exec(i.fala || ''); if (!m) return;
    i.gancho = '"Tem ' + perfil + '? Não pede qualquer corte. Escuta isso."';
    i.fala = 'Se você tem ' + perfil + ', presta atenção, porque não é qualquer corte que fica bom. ' + m[1] + ' Então, na próxima vez que sentar na cadeira, pede assim: ' + m[2].toLowerCase() + '. Salva esse vídeo e manda pro parceiro que também tem ' + perfil + '.';
    i.edicao = 'Texto com o perfil ("' + perfil + '") nos 2 primeiros segundos. Seta ou círculo apontando o detalhe. No final, o nome do corte indicado grande na tela.';
  }

  // ===================== SERVIÇOS: passo a passo e erro comum =====================
  function passoServico(i, nome) {
    var prob = (/"Tem (.*)\? Esse serviço resolve\."/.exec(i.gancho || '') || [])[1];
    var freq = (/Faça (.*)\. Salva/.exec(i.legenda || '') || [])[1];
    var passos = (i.cenas || []).map(function (c) { var x = /^Passo \d+: (.*)\. Plano fechado/.exec(c); return x && x[1]; }).filter(Boolean);
    if (!prob || !passos.length) return;
    var low = function (s) { return s.charAt(0).toLowerCase() + s.slice(1); };
    i.gancho = '"Tá com ' + prob + '? Olha o que resolve."';
    i.fala = 'Tá com ' + prob + '? Então esse vídeo é pra você. O serviço que resolve é ' + nome.toLowerCase() + ', e funciona assim. ' +
      passos.map(function (p, n) { return (n === 0 ? 'Primeiro: ' : n === passos.length - 1 ? 'Pra fechar: ' : 'Depois: ') + low(p) + '.'; }).join(' ') +
      (freq ? ' O ideal é fazer ' + freq + '.' : '') + ' Quer fazer com quem entende? Agenda o seu aqui na Inova. E salva esse vídeo pra não esquecer.';
    i.edicao = 'Texto "PASSO 1, 2, 3…" na tela em cada etapa. Close nas mãos e no produto. Mostra o resultado no começo (1s) e de novo no final.';
  }
  function erroServico(i, nome) {
    var m = /é (.*)\. O certo é seguir o passo a passo e fazer (.*)\. Manda/.exec(i.fala || ''); if (!m) return;
    i.gancho = '"Se você faz ' + nome.toLowerCase() + ', para de fazer isso."';
    i.fala = 'Se você faz ' + nome.toLowerCase() + ', para de fazer isso agora. O erro que eu mais vejo é ' + m[1] + '. Parece pouca coisa, mas é isso que estraga o resultado. O certo é seguir o passo a passo e repetir ' + m[2] + '. Comenta "eu" se você já errou assim, e salva pra não errar mais.';
    i.edicao = 'Texto "ERRADO" e "CERTO" grandes na tela. Barbeiro sério no começo, corte seco direto pro erro.';
  }

  // ===================== Roteiros escritos à mão (por título) =====================
  // Vale pras ideias do banco principal (ids b…). Campos: gancho, cenas, fala, legenda, edicao.
  var T = {
    // ----- ANTES E DEPOIS -----
    'Antes e depois no estalo': { fala: 'Sem fala no vídeo. Texto na tela no começo: "Do tô precisando…" e depois do estalo: "…pro tô no estilo". Se quiser falar: "Ó o antes… (estala) e o depois. Quer sair assim? Agenda aqui na Inova."', edicao: 'Corte seco EXATAMENTE no estalo. Mesmo enquadramento no antes e no depois. Música com batida forte bem no estalo.' },
    'Transformação de cabelo grande': { fala: 'Narração: "Ele chegou aqui com oito meses sem cortar. Pediu pra ficar arrumado sem perder o estilo. Primeiro eu tirei o volume, depois fiz o degradê e acertei o topo. Olha como saiu." No final, pergunta pro cliente: "E aí, valeu a pena?"', edicao: 'Primeira tesourada em câmera lenta. Timelapse do meio do corte (acelera 4x). Reação no espelho com o som real.' },
    'Barba: do abandono ao alinhado': { fala: 'Sem fala, só o som da navalha. Texto no começo: "Dá pra salvar?" e no final: "Dá sim." Se quiser falar no final: "Barba sem forma tem jeito. É só desenhar no formato do rosto."', edicao: 'Mesmo ângulo de perfil no antes e no depois. Som da navalha alto, música baixa.' },
    'Três cortes, um cliente': { fala: 'Barbeiro: "Ele não sabia qual corte fazer. Separei três opções: o um, mais baixo; o dois, com degradê médio; e o três, mais alto e marcado. Ele escolheu o dois. E você, qual seria? Comenta 1, 2 ou 3."', edicao: 'Mostra as 3 referências com número grande (1, 2, 3). Resultado final com o número escolhido na tela.' },
    'Antes e depois em carrossel de vídeo': { fala: 'Sem fala. Texto no começo: "Resumo da semana na Inova". No final: "Qual ficou mais brabo? Comenta o número."', edicao: 'Tela dividida (antes à esquerda, depois à direita), 3s cada cliente, com número 1 a 5 no canto. Final com o logo.' },
    'Transformação do noivo': { fala: 'Barbeiro: "Esse aqui casa amanhã. Então hoje é dia de capricho: corte, barba desenhada e toalha quente." No final, pro noivo: "E aí, tá pronto pro grande dia?" Noivo responde do jeito dele.', edicao: 'Texto "Ele casa amanhã" no começo. Música romântica leve. Final com o noivo ajeitando a gola.' },
    'Cabelo de 6 meses sem cortar': { fala: 'Cliente no começo: "Seis meses sem cortar." Barbeiro: "Então bora." No final, o cliente se olha e fala do jeito dele (ex.: "Parece outra pessoa.").', edicao: 'Primeira passada da máquina em câmera lenta. Corte acelerado no meio. Antes e depois lado a lado no final.' },
    'Volta pro trabalho de segunda': { fala: 'Sem fala. Texto: "Segunda-feira tem que chegar assim." Se quiser falar no final: "Semana nova, visual em dia. Os horários de segunda tão no link da bio."', edicao: 'Música confiante. Plano final do cliente saindo pela porta em câmera lenta.' },
    'Mudança radical: do grande ao zero': { fala: 'Barbeiro: "Certeza?" Cliente: "Pode passar." (primeira passada da máquina) No final, barbeiro: "Coragem ou loucura? Comenta aí."', edicao: 'Pausa de meio segundo antes da primeira passada (suspense). Som real da máquina nessa hora.' },
    'Barba: do quadrado ao desenhado': { fala: 'Sem fala. Texto: "A barba muda o formato do rosto." Se quiser falar: "Mesma barba, outro formato. Repara como o rosto muda."', edicao: 'Mesmo perfil e mesma luz no antes e no depois. Corte seco na batida.' },

    // ----- TREND / HUMOR -----
    'Tipos de cliente na barbearia': { gancho: '"Os 5 tipos de cliente que toda barbearia tem. Qual é você?"', fala: 'Cada barbeiro faz um tipo, com uma fala curta. Tipo 1, o dorminhoco: (fecha o olho e ronca). Tipo 2, o da foto: "Faz igual desse jogador aqui." Tipo 3, o do celular: (cabeça baixa, não levanta nem pra pentear). Tipo 4, o que conta a vida: "Aí minha sogra falou…". Tipo 5, o "faz o que achar melhor": "Faz o que você quiser." (depois) "Ih, ficou curto, hein?" Final, todos juntos: "Qual desses é você?"', edicao: 'Número e nome do tipo grandes na tela (1. O DORMINHOCO…). Cada tipo com 3 a 5s. Áudio engraçado em alta de fundo.' },
    'Barbeiro reage a corte feito em casa': { fala: 'Cliente tira o boné devagar. Barbeiro: "Irmão… quem fez isso?" Cliente: "Eu mesmo." Barbeiro: "Senta aí que a gente resolve." No final: "Corte em casa? Deixa com quem entende."', edicao: 'Zoom rápido na cara do barbeiro na reação. Timelapse do conserto. Texto "SALVO" no final.' },
    'Áudio em alta + transição de cadeira': { fala: 'Sem fala, só o áudio da trend. Texto no começo: "Ritmo de sexta na Inova".', edicao: 'Cada giro da cadeira bate exatamente na batida da música. Um cliente diferente em cada giro.' },
    'Pergunta pro cliente: quanto você pagaria?': { fala: 'Videomaker, com o microfone: "Esse corte ficou brabo. Quanto você acha que vale?" Cliente responde. Barbeiro: "Errou! Aqui na Inova é [valor do corte]. Vem conferir." (só use o valor confirmado pela recepção)', edicao: 'Valor que o cliente chutou na tela. Depois o valor real com um efeito de "revelação". Confirmar o preço antes de postar.' },
    'Expectativa x realidade do barbeiro': { fala: 'Sem fala. Texto: "Barbeiro na expectativa" (câmera lenta, música épica) e "Barbeiro na realidade" (varrendo cabelo, café frio). Se quiser uma fala no final: "Mas a gente ama, viu?"', edicao: 'Contraste: música épica na expectativa, corta seco pro silêncio na realidade.' },
    'POV: o cliente que diz "só aparar"': { fala: 'Cliente: "Só uma aparadinha, tá?" Barbeiro olha pra câmera. Corte. Cliente: "Tira mais um pouquinho." Corte. "Mais um pouquinho…" Corte. "Pode tirar mais." Final: cliente quase careca, rindo: "Ficou bom, né?"', edicao: 'Texto "POV: o cliente fala que é só pra aparar". Cada pedido com um corte seco e o cabelo mais curto.' },
    'Coisas que o barbeiro escuta todo dia': { gancho: '"Coisas que eu escuto todo dia na cadeira:"', fala: 'Barbeiro repete cada frase com cara de desconfiado: "Só tira as pontas." … "Deixa igual da última vez." (mas a última vez foi há três meses) … "Faz o que você achar melhor." … "Não deixa muito curto, não." … "Ah, pode passar a zero." No final: "Qual dessas você já falou? Seja sincero."', edicao: 'Cada frase em texto grande, 2s cada. Zoom na cara do barbeiro na reação.' },
    'Barbeiro adivinha a profissão do cliente': { fala: 'Barbeiro: "Pelo corte, eu adivinho sua profissão. Deixa eu ver… degradê alinhado, barba no capricho… você é… advogado?" Cliente responde. Se errar: "Errei feio! Mas o corte eu acerto." Se acertar: "Falei! Quarenta e oito clientes, quarenta e oito acertos."', edicao: 'Pausa de suspense antes do palpite. Texto "ACERTOU" ou "ERROU" grande no final.' },
    'O cliente que dorme na cadeira': { fala: 'Sem fala. Texto: "O maior elogio pra um barbeiro." No final, cliente acordando: "Já acabou?"', edicao: 'Áudio calmo. Barbeiro fazendo sinal de silêncio pra câmera.' },
    'Quando o cliente pede o corte do jogador': { fala: 'Cliente mostra o celular: "Faz esse aqui." Barbeiro respira fundo: "Bora." No final: "Ficou igual? Qual jogador vocês querem que eu faça no próximo?"', edicao: 'Só citar o nome do jogador, sem usar foto dele. Resultado com som de torcida.' },
    'Barbeiro responde comentário': { fala: 'Barbeiro lê o comentário em voz alta: "[pergunta do seguidor]". "Boa pergunta. A resposta é: [resposta em 2 frases]. Tem outra dúvida? Comenta que eu respondo no próximo vídeo."', edicao: 'Print do comentário (balão do Instagram) no canto da tela. Usar "responder com vídeo" do Instagram.' },
    'Antes da barbearia x depois da barbearia': { fala: 'Sem fala, só o áudio em alta. Textos: "Eu antes da Inova" / "Eu depois da Inova".', edicao: 'Corte de transição exatamente na batida. Antes em câmera normal, depois em câmera lenta.' },
    'Teste: barbeiro de olhos vendados': { fala: 'Barbeiro: "Hoje eu vou fazer o pezinho de olhos vendados. Ele confia." Cliente: "Confio… eu acho." Equipe torcendo. No final, tira a venda: "E aí, ficou bom ou não ficou?"', edicao: 'Suspense na hora de tirar a venda. Só pezinho, segurança primeiro.' },

    // ----- BASTIDORES -----
    'Abrindo a barbearia às 8h': { fala: 'Sem fala, música calma. Se quiser falar no final: "Bom dia! Mais um dia de Inova começando. Já garantiu o seu horário?"', edicao: 'Planos de 1 a 2s. Horário "8:00" no canto. Final com o primeiro cliente entrando.' },
    'Limpando e esterilizando as ferramentas': { fala: 'Barbeiro: "Você sabe como suas ferramentas são limpas? Aqui é assim: a máquina é limpa depois de cada cliente, e a lâmina da navalha é nova, aberta na sua frente. Higiene não é detalhe, é respeito com você."', edicao: 'Close na lâmina nova saindo do pacote. Texto "Lâmina nova em todo cliente".' },
    'Um dia na Inova em 30 segundos': { fala: 'Sem fala, relógio na tela mudando. Se quiser fechar com fala: "Esse foi um dia na Inova. Amanhã tem mais."', edicao: 'Horário em cada cena (8h, 10h, 12h…). Ritmo rápido, música animada.' },
    'A playlist da barbearia': { fala: 'Barbeiro: "O que toca aqui na Inova? Cada um tem a sua." Cada barbeiro fala a música dele numa frase: "A minha é [música], não pode faltar." Final: "E a sua, qual é? Manda nos comentários."', edicao: 'Nome de cada barbeiro e música na tela. Trecho curto de cada música (se tiver direito de uso).' },
    'Montando o setup do dia': { fala: 'Sem fala. Texto no final: "Setup pronto. Bora trabalhar."', edicao: 'Stop motion: uma foto ou clipe curto a cada ferramenta. Câmera de cima.' },
    'Fechando a barbearia depois de um dia cheio': { fala: 'Sem fala, música calma. Texto no final: "Hoje saíram [X] cortes. Obrigado, Brasília."', edicao: 'Contador do dia no final. Luz apagando como último plano.' },
    'Chegou material novo': { fala: 'Barbeiro abre a caixa: "Chegou novidade… ó isso aqui. [nome do produto]. Serve pra [pra que serve]. Já já tá na bancada pra você testar."', edicao: 'Unboxing com som real da caixa. Nome do produto na tela.' },
    'O que tem na bancada do barbeiro': { fala: 'Barbeiro: "O que tem na minha bancada? Ó: máquina, que faz o degradê. Trimmer, pro acabamento. Navalha, com lâmina nova pra cada cliente. Tesoura, pro topo. E pomada, pra finalizar. Qual desses você não sabia pra que servia?"', edicao: 'Câmera de cima. Nome de cada item aparecendo quando ele aponta.' },
    'Café da equipe antes de abrir': { fala: 'Conversa natural da equipe. No final, todos juntos: "Bom dia! Bora!"', edicao: 'Luz natural da manhã. Planos curtos, música leve.' },
    'Treino da equipe fora do horário': { fala: 'Sem fala. Texto: "Enquanto você dorme, a gente treina." Se quiser falar: "Aqui ninguém para de aprender. É por isso que o seu corte sai assim."', edicao: 'Luz baixa, clima de noite. Final com o corte pronto em close.' },
    'Sábado lotado na Inova': { fala: 'Sem fala, música agitada. Texto: "Sábado aqui é assim." Final: "Agenda antes pelo link da bio."', edicao: 'Timelapse do salão cheio. Texto da chamada nos 2 últimos segundos.' },

    // ----- CLIENTE -----
    'Depoimento: por que você corta aqui?': { fala: 'Pergunta pro cliente: "Há quanto tempo você corta aqui? E por que você volta?" Deixa ele falar à vontade. Fecha com o barbeiro: "Obrigado pela confiança, irmão."', edicao: 'Usar só os 10 melhores segundos. Legenda na fala do cliente. Só falas reais, com autorização.' },
    'Reação do cliente no espelho': { fala: 'Barbeiro, antes de virar a cadeira: "Pronto. Preparado?" Vira a cadeira. Deixa o cliente reagir do jeito dele, sem combinar.', edicao: 'Som real da reação. Zoom leve no rosto do cliente na hora.' },
    'Pai e filho cortando juntos': { fala: 'Barbeiro: "Tradição que passa de pai pra filho." Pergunta pro pai: "Desde quando você corta aqui?" Pai responde do jeito dele. No final, os dois juntos no espelho.', edicao: 'Texto "Tal pai, tal filho". Foto final dos dois congelada por 1s.' },
    'Primeiro corte de cabelo do bebê': { fala: 'Narração: "Primeiro corte do [nome] aqui na Inova. Com calma, com carinho, e com a mecha guardada pra família." No final, os pais: "Obrigado!"', edicao: 'Música leve. Close na mecha guardada no saquinho. Autorização dos pais antes.' },
    'Cliente fiel: 100º corte': { fala: 'Barbeiro: "Esse aqui é o centésimo corte dele com a gente. Ele vem desde [ano]. Já passou por [um fato que ele topar contar]. Obrigado pela confiança, irmão. Esse aqui é pra você." (entrega o brinde)', edicao: 'Texto "100º corte" grande no começo. Momento da entrega em câmera lenta.' },
    'Cliente explica o corte que pediu': { fala: 'Cliente: "Eu pedi assim: [o que pediu]." Corte acontecendo. No final, barbeiro: "E aí, nota de zero a dez?" Cliente dá a nota.', edicao: 'Segura a nota pro último segundo. Nota grande na tela.' },
    'Primeira vez na Inova': { fala: 'Barbeiro: "Primeira vez dele aqui." No final: "E aí, volta?" Cliente responde do jeito dele.', edicao: 'Texto "Primeira vez na Inova". Resposta do cliente com legenda.' },
    'Amigos que cortam juntos': { fala: 'Barbeiro: "Os parceiros vieram juntos." No final, com os dois lado a lado: "Quem ficou melhor? Comenta aí." Deixa eles brincarem entre si.', edicao: 'Lado a lado no final com número 1 e 2.' },
    'Cliente de longe que vem só pra cortar aqui': { fala: 'Barbeiro: "De onde você vem?" Cliente: "De [cidade]." Barbeiro: "E vem só pra cortar aqui?" Cliente responde do jeito dele. Final: "Obrigado pela confiança!"', edicao: 'Texto com a cidade e a distância (se ele souber). Só fala real.' },
    'Pergunta rápida: qual o seu corte favorito?': { fala: 'Videomaker: "Pergunta rápida: qual o seu corte favorito?" Cada cliente responde em uma palavra.', edicao: 'Um cliente a cada 2s, nome do corte na tela. Monta no sábado com as respostas da semana.' },

    // ----- DICAS -----
    'Qual corte combina com seu rosto?': { gancho: '"Seu rosto é redondo, quadrado ou oval? Cada um pede um corte diferente."', fala: 'Seu rosto é redondo, quadrado ou oval? Porque cada um pede um corte. Rosto redondo: volume no topo e lateral baixa, pra alongar. Quadrado: corte mais curto e texturizado, pra suavizar. E oval é o sortudo, quase tudo combina. Não sabe qual é o seu? Senta aqui que a gente avalia. Salva esse vídeo.', edicao: 'Desenho do formato do rosto (círculo, quadrado, oval) na tela em cada parte.' },
    '3 erros que estragam o corte em casa': { gancho: '"Você tá estragando seu corte em casa e nem sabe."', fala: 'Você tá estragando seu corte em casa e nem sabe. Erro um: lavar com água muito quente. Resseca e o cabelo fica armado. Erro dois: secar esfregando a toalha. Arrepia tudo. O certo é apertar. Erro três: produto demais. Pomada é do tamanho de um grão de feijão. Qual desses você faz? Comenta o número.', edicao: 'Número grande (1, 2, 3) em cada erro. "ERRADO" e "CERTO" na tela.' },
    'Pomada, cera ou gel: qual usar?': { fala: 'Pomada, cera ou gel? A diferença em vinte segundos. Pomada com brilho: penteado mais clássico. Pomada matte: efeito seco e natural, é a que eu mais indico. Cera: fixação forte, pra cabelo médio. E gel, só se você quer o efeito molhado. Na dúvida, pergunta aqui pra gente qual combina com seu cabelo.', edicao: 'Nome do produto na tela em cada parte. Close no resultado de cada um.' },
    'De quanto em quanto tempo cortar?': { fala: 'Quanto tempo um corte fica bonito? Fade: de quinze em quinze dias, porque ele começa quase na pele. Social: de três a quatro semanas. Barba: o contorno pede manutenção toda semana. Quer facilitar? Já sai daqui com o próximo horário marcado.', edicao: 'Tempo de cada um em texto grande (15 dias / 3 a 4 semanas / 1 semana).' },
    'Como cuidar da barba em casa': { gancho: '"Barba bonita começa em casa. São só 4 passos."', fala: 'Barba bonita começa em casa, e são só quatro passos. Um: lava com shampoo de barba, não com sabonete. Dois: seca com a toalha sem esfregar. Três: óleo na pele e no pelo, todo dia. Quatro: penteia na direção do crescimento. Contorno, deixa pro barbeiro. Salva e testa amanhã.', edicao: 'Pode ser só mãos e produtos. Número do passo na tela.' },
    'Como lavar o cabelo do jeito certo': { fala: 'Você lava o cabelo errado, e nem sabe. Pouco shampoo, uma moeda já basta. Massagem com a ponta dos dedos, sem unha. E água morna, nunca quente, porque água quente resseca e ainda aumenta a oleosidade. Salva e manda pro parceiro.', edicao: 'Gravar no lavatório com luz quente. Texto com cada dica.' },
    'Como fazer o corte durar mais': { fala: 'Seu corte some em uma semana? Faz essas três coisas. Um: seca sem esfregar a toalha. Dois: usa o produto certo, na quantidade certa. Três: volta pra fazer o pezinho entre um corte e outro. Isso dá mais uns dias de corte bonito. Qual dessas você não faz?', edicao: 'Número de cada dica na tela. Final mostrando o pezinho limpo.' },
    'Caspa: o que fazer': { fala: 'Caspa não é falta de lavar. É oleosidade e um fungo que todo mundo tem no couro cabeludo. Usa um shampoo próprio pra caspa, água morna e não coça com a unha. Se em um mês não melhorar, procura um dermatologista. Salva essa.', edicao: 'Pode ser só mãos e produto. Sem expor o cliente.' },
    'Como pentear o topo em 30 segundos': { fala: 'Acordou e o cabelo tá assim? Olha. Um pouco de água. Pomada do tamanho de um grão de feijão, espalhada na mão toda. Dedos de trás pra frente, e depois dá a forma. Pronto. Trinta segundos e você tá arrumado.', edicao: 'Cronômetro na tela contando os 30 segundos.' },
    'O que levar pro barbeiro entender o corte': { fala: 'Nunca mais sai da barbearia com o corte errado. Leva foto de frente, de lado e de trás. Fala o tamanho do pente, se souber. E o mais importante: fala o que você NÃO quer. Isso ajuda mais do que você pensa. Manda pro parceiro que sempre sai reclamando.', edicao: 'No final, foto de referência e resultado lado a lado.' },

    // ----- EQUIPE -----
    'Conheça o barbeiro': { fala: 'Barbeiro: "Fala, pessoal! Eu sou o [nome], tô há [X] anos na profissão e meu forte é [corte ou especialidade]. O que eu mais gosto é quando o cliente se olha no espelho e fala: é isso. Quer cortar comigo? Agenda pelo link da bio."', edicao: 'Nome do barbeiro na tela (padrão de nome). Imagens dele fazendo a especialidade.' },
    'Por que eu virei barbeiro': { fala: 'Barbeiro: "Eu não ia ser barbeiro. Eu [o que fazia antes ou queria ser]. Aí [o momento que mudou: alguém que te ensinou, um primeiro corte]. Hoje, cada cliente que sai daqui melhor do que entrou me lembra por que eu fiquei." (fala com suas palavras, o roteiro é só guia)', edicao: 'Música emocional leve. Foto antiga dele, se tiver. Nome na tela.' },
    'Desafio: mesmo cliente, dois barbeiros': { fala: 'Barbeiro 1: "Desafio aceito." Barbeiro 2: "Mesmo pedido, mesmo tempo." Os dois juntos: "Vocês decidem: 1 ou 2? Comenta aí."', edicao: 'Cronômetro na tela. Resultado lado a lado com número 1 e 2.' },
    'Ferramenta favorita de cada barbeiro': { fala: 'Cada barbeiro: "Se eu só pudesse usar uma ferramenta, seria a [ferramenta], porque [motivo em uma frase]." Final: "E se você fosse barbeiro, qual seria a sua?"', edicao: 'Nome do barbeiro e da ferramenta na tela em cada um.' },
    '5 perguntas rápidas pro barbeiro': { fala: 'Videomaker pergunta rápido, barbeiro responde rápido: "Corte favorito?" … "Música no trabalho?" … "Cliente mais difícil?" … "Ferramenta que não vive sem?" … "Por que a Inova?"', edicao: 'Pergunta em texto, resposta com legenda. Ritmo de 3s por pergunta.' },
    'Barbeiro conta o corte mais difícil que já fez': { fala: 'Barbeiro: "O corte mais difícil da minha vida foi [conta em uma frase o que aconteceu]. Eu pensei: [o que passou na sua cabeça]. No final, [como terminou]. E aí, quem aqui já viveu algo assim?"', edicao: 'Cortar no ponto alto da história. Foto do corte, se tiver.' },
    'Aniversário de barbeiro': { fala: 'Equipe canta parabéns. Barbeiro: "Valeu, família! E obrigado a cada cliente que senta na minha cadeira."', edicao: 'Texto "Hoje é o dia do [nome]". Música de parabéns.' },
    'A evolução do barbeiro': { fala: 'Barbeiro: "Esse foi o meu primeiro corte. [reage rindo] E esse é o meu corte hoje. O que mudou? Treino, muito treino. Se você tá começando, não desiste."', edicao: 'Texto "Primeiro corte" e "Hoje" com o ano. Pode puxar pro curso do Instituto no final.' },
    'Quem é quem na Inova': { fala: 'Cada barbeiro, 2 segundos: "Eu sou o [nome], especialista em [corte]." Final, todos: "Escolhe o seu e agenda pelo link da bio."', edicao: 'Nome e especialidade de cada um na tela (padrão de nome). Fixar no perfil.' },

    // ----- CURSOS -----
    'POV: primeiro dia no curso de barbeiro': { fala: 'Sem fala no começo. No final, o aluno: "Achei que ia ser difícil, mas o professor explica de um jeito que você entende. Já tô querendo o próximo módulo."', edicao: 'Texto "POV: seu primeiro dia no curso". Final com "Matrículas abertas · Instituto Inova".' },
    'Do aluno ao profissional': { fala: 'Narração: "Ele não sabia pegar numa máquina. Olha ele agora." Ex-aluno: "Hoje eu trabalho em [lugar] e [uma conquista dele]. Tudo começou aqui no Instituto Inova."', edicao: 'Vídeo antigo com texto "Dia 1" e atual com "Hoje".' },
    'Erro de iniciante que o professor corrige': { fala: 'Professor: "Esse é o erro que todo iniciante comete: [erro]. Repara aqui. O certo é [como fazer certo]. Parece pouco, mas muda o corte inteiro. Quer aprender do jeito certo? Instituto Inova."', edicao: '"ERRADO" e "CERTO" na tela. Close no detalhe corrigido.' },
    'Formatura da turma': { fala: 'Professor: "Mais uma turma pronta pro mercado. Parabéns a cada um de vocês." Alunos juntos: "Instituto Inova!"', edicao: 'Momento da capa pra cima em câmera lenta. Final com data da próxima turma.' },
    'Quanto ganha um barbeiro?': { fala: 'Professor: "Quanto ganha um barbeiro? Depende de três coisas: técnica, clientela e especialização. Quem começa, começa de baixo. Quem treina, atende bem e tem cliente fiel, cresce. E cada especialização, como barba, química ou visagismo, aumenta o valor do seu serviço. Quer começar do jeito certo? Fala com a gente."', edicao: 'Não colocar valores na tela sem o dono aprovar. Texto com as 3 palavras: técnica, clientela, especialização.' },
    'Primeiro corte do aluno em cliente real': { fala: 'Aluno, antes: "Tô nervoso." No final, aluno: "Deu tudo certo. O professor ficou do lado o tempo todo." Cliente: "Aprovado!"', edicao: 'Mostra a emoção. Texto "Primeiro cliente de verdade".' },
    'O que você aprende no curso': { fala: 'Professor: "O que você aprende no nosso curso? Degradê do zero. Tesoura. Barba. Acabamento. E atendimento, que é o que faz o cliente voltar. Próxima turma em [data]. Link na bio."', edicao: 'Lista aparecendo na tela item por item, com cena da aula de cada um.' },
    'Professor corrige ao vivo': { fala: 'Professor: "Olha a diferença de um ajuste. Aqui tava [problema]. Eu só [o ajuste]. Pronto. Detalhe que muda tudo."', edicao: 'Antes e depois do ajuste em close, lado a lado.' },
    'Depoimento de ex-aluno trabalhando': { fala: 'Ex-aluno: "Eu fiz o curso aqui no Instituto Inova em [ano]. Antes eu [o que fazia]. Hoje [onde trabalha ou o que conquistou]. O curso mudou minha vida porque [motivo]."', edicao: 'Nome e "ex-aluno Instituto Inova" na tela.' },
    'Kit do aluno': { fala: 'Narração: "O que vem no kit do aluno? [item 1], [item 2], [item 3]… tudo que você precisa pra começar."', edicao: 'Nome de cada item na tela. Se não tiver kit, mostrar o material da aula.' },

    // ----- AGENDA / VENDA -----
    'Horários livres de hoje': { fala: 'Sem fala. Texto: "Sobrou horário hoje!" e a lista dos horários. Se quiser falar: "Sobrou horário hoje, ó: [horários]. Chama no direct ou no WhatsApp."', edicao: 'Horários em texto grande. Postar de manhã.' },
    'Combo do mês': { fala: 'Barbeiro: "Corte, barba e sobrancelha juntos, num horário só. Esse mês o combo tá valendo a pena, hein: [valor confirmado]. Agenda pelo link da bio."', edicao: 'Valor só depois de confirmar com o dono. Os 3 serviços em sequência rápida.' },
    'Tour pela barbearia': { fala: 'Narração: "Vem conhecer a Inova. Aqui é a recepção… aqui as nossas cadeiras… aqui a área de espera… e essa é a equipe. Te esperamos. Endereço na bio."', edicao: 'Câmera andando devagar e estável. Nome de cada espaço na tela. Fixar no perfil.' },
    'Vale-presente': { fala: 'Sem fala. Texto: "Não sabe o que dar de presente? Dá um corte." Se quiser falar: "Presente que todo homem usa. Pede o seu vale-presente na recepção."', edicao: 'Close nas mãos entregando o cartão.' },
    'Última vaga de hoje': { fala: 'Barbeiro aponta pra cadeira: "Sobrou uma vaga hoje, às [hora]. Quem chamar primeiro leva. Chama no WhatsApp."', edicao: 'Horário grande na tela. Postar também nos stories.' },
    'Plano mensal / assinatura': { fala: 'Barbeiro: "Corte o mês inteiro pagando um valor só. Funciona assim: [como funciona em uma frase]. Você nunca mais fica com o cabelo grande. Quer saber mais? Chama no direct." (só se a barbearia tiver o plano)', edicao: 'Confirmar valores antes. Texto com o nome do plano.' },
    'Promoção de dia fraco': { fala: 'Barbeiro: "Terça aqui tem condição especial: [condição confirmada]. Bora? Agenda pelo link da bio."', edicao: 'Dia da semana grande na tela. Confirmar a promoção antes.' },
    'Indica um amigo': { fala: 'Barbeiro: "Indicou, ganhou. Traz um amigo e você ganha [benefício confirmado]. Marca aqui o parceiro que vem com você."', edicao: 'Regra da indicação em texto curto. Só postar com a regra confirmada.' },
    'Como agendar em 10 segundos': { fala: 'Narração: "Agendar aqui é assim, ó: link da bio, escolhe o barbeiro, escolhe o horário… confirmado. Dez segundos."', edicao: 'Gravação da tela do celular. Cronômetro no canto.' },

    // ----- PRODUTOS -----
    'Produto da semana': { fala: 'Barbeiro: "Esse aqui resolve [problema]. É pra quem tem [tipo de cabelo ou barba]. Usa assim: [como usar em uma frase]. Tem aqui na recepção."', edicao: 'Close no rótulo. Nome do produto na tela.' },
    'Quanto de pomada usar': { fala: 'Você usa pomada demais. Ó: isso aqui é demais. Isso aqui é o certo, do tamanho de um grão de feijão. Espalha na mão toda antes de passar, pra não empelotar. Menos é mais.', edicao: '"ERRADO" e "CERTO" na tela. Close no dedo com o produto.' },
    'Minoxidil na barba: verdade ou mito': { fala: 'Minoxidil faz a barba crescer? Muita gente usa, mas é um remédio. Pode ter efeito colateral e não funciona igual pra todo mundo. Antes de usar, procura um dermatologista. Enquanto isso, o desenho certo já disfarça muita falha.', edicao: 'Texto "Procure um dermatologista" na tela. Não prometer resultado.' },
    'Kit presente': { fala: 'Sem fala. Texto: "Presente pronto pra quem tem barba." Se quiser falar: "Kit presente montado aqui na Inova. Pede na recepção."', edicao: 'Câmera de cima montando a caixa. Laço no final.' },
    'Shampoo de barba x shampoo de cabelo': { fala: 'Pode lavar a barba com shampoo comum? Até pode, mas a pele do rosto é mais sensível que o couro cabeludo. O shampoo de barba limpa sem ressecar e sem dar coceira. Sua barba agradece.', edicao: 'Dois frascos lado a lado com nome na tela.' },

    // ----- ESTILO -----
    'Cortes em alta neste mês': { fala: 'Narração: "Os três cortes mais pedidos do mês aqui na Inova. Em terceiro: [corte]. Em segundo: [corte]. E o primeiro… [corte]. Qual desses você faria?"', edicao: 'Número 3, 2, 1 grande na tela. Suspense antes do primeiro.' },
    'Corte + barba que combinam': { fala: 'Barbeiro: "Esse corte com essa barba não tem erro. Por quê? [corte] deixa [efeito], e a barba [formato] equilibra o rosto. Salva pra mostrar no seu próximo corte."', edicao: 'Frente e lado. Nome do corte e da barba na tela.' },
    'Look completo pro fim de semana': { fala: 'Sem fala, música de festa. Texto: "Sexta à noite começa aqui."', edicao: 'Postar sexta à tarde. Ritmo rápido.' },
    'Cortes clássicos que nunca saem de moda': { fala: 'Narração: "Esses cortes nunca saem de moda. O social. O degradê clássico. E o pompadour. Clássico é clássico."', edicao: 'Luz quente, música mais antiga. Nome de cada corte na tela.' },
    'Tendências de corte para o próximo ano': { fala: 'Barbeiro: "O que vai bombar no ano que vem? Minha aposta: um, [corte]. Dois, [corte]. Três, [corte]. Concorda? Comenta a sua aposta."', edicao: 'Exemplo de cada corte com número na tela.' },

    // ----- SÉRIES -----
    'Quadro: Corte da semana': { fala: 'Narração: "Corte da semana na Inova: [nome do corte], feito pelo [barbeiro]. Gostou? Vota no próximo nos comentários."', edicao: 'Mesma vinheta toda semana. Nome do corte e do barbeiro na tela.' },
    'Quadro: Verdade ou mito': { fala: 'Barbeiro: "Verdade ou mito, episódio [número]. A pergunta de hoje é: [pergunta]. E a resposta é… [verdade ou mito]. Porque [explicação em uma frase]. Manda a próxima pergunta aqui."', edicao: 'Vinheta fixa. "VERDADE" ou "MITO" grande na tela.' },
    'Quadro: Desafio de 15 minutos': { fala: 'Barbeiro: "Corte completo em quinze minutos. Valendo!" … No final: "Deu tempo? Qual barbeiro vocês querem ver no próximo desafio?"', edicao: 'Cronômetro grande na tela o tempo todo. Corte acelerado.' },
    'Quadro: Pergunta do cliente': { fala: 'Cliente pergunta na cadeira: "[pergunta real]". Barbeiro: "[resposta em duas frases]". Final: "Tem alguma dúvida? Pergunta aqui."', edicao: 'Vinheta fixa. Pergunta em texto.' },
    'Quadro: Antes e depois de sexta': { fala: 'Sem fala. Texto: "Sextou com transformação." Final: "Qual nota?"', edicao: 'Vinheta fixa. Corte seco na batida.' },
    'Quadro: Um dia com o barbeiro': { fala: 'Barbeiro narra: "Hoje vocês vão passar o dia comigo. … Primeiro cliente. … Hora do almoço. … A tarde aqui é corrida. … E fechou. Até amanhã!"', edicao: 'Horário na tela em cada parte. Nome do barbeiro no começo.' }
  };

  // ===================== Por id (arquivos do repositório) =====================
  var ID = {
    // ----- Cronograma (c…): falas completas no lugar de "Exemplo do que falar" -----
    c001: { fala: 'Ele chegou assim… (pausa) e olha como saiu. Degradê, acabamento na navalha e o topo no capricho. Quer sair assim também? Agenda pelo link da bio.' },
    c002: { fala: 'Você sabe a diferença entre low, mid e high fade? Low fade começa baixinho, perto da orelha: discreto. Mid fade fica na altura da têmpora: é o mais pedido. High fade sobe quase até o topo: visual mais marcante. E o seu, qual é? Comenta LOW, MID ou HIGH.' },
    c003: { fala: 'Esse foi o corte que mais saiu aqui na Inova esse mês: [nome do corte]. Combina com [pra quem é], e fica bonito por [tempo]. Salva pra mostrar pro seu barbeiro.' },
    c004: { fala: 'O segredo de uma barba alinhada tá em três passos. Um: penteia e define a linha da bochecha. Dois: o pescoço, dois dedos acima do pomo de Adão. Três: toalha quente e navalha no contorno. Pronto. Marca aquele amigo que precisa ver isso.' },
    c005: { fala: 'Sua barba é falhada? Assiste até o fim. A falha não some, mas o desenho certo valoriza onde a barba é cheia e disfarça o resto. Em casa: óleo e pente todo dia. Quer que a gente avalie a sua? Manda BARBA no direct.' },
    c006: { fala: 'Isso aqui não é só fazer a barba. É toalha quente pra abrir os poros, navalha devagar, toalha fria pra fechar e óleo no final. Você entra cansado e sai outra pessoa. Agenda sua barboterapia pelo link da bio.' },
    c007: { fala: 'Seu cabelo tá ressecado e você nem percebe. Três sinais: sem brilho, arrepiado e com as pontas ásperas. A hidratação devolve a água do fio em quinze minutos. Pede junto com o seu próximo corte.' },
    c008: { fala: 'Você tá estragando seu corte e não sabe. Um: água muito quente. Dois: pomada demais. Três: passar de trinta dias pra voltar. Qual desses você faz? Comenta o número.' },
    c009: { fala: 'Pomada, cera ou gel? Cada um serve pra uma coisa. Pomada: efeito natural, brilho médio. Cera: fixação forte e efeito seco. Gel: brilho e efeito molhado. Na dúvida, pergunta pra gente qual combina com seu cabelo. Salva pra não esquecer.' },
    c010: { fala: 'Quanto tempo dura um degradê de verdade? Bonito mesmo, de quinze a vinte dias. Depois disso, a transição some e parece que o cabelo cresceu torto. Por isso: já sai daqui com o retorno agendado.' },
    c011: { fala: 'Nunca mais sai da cadeira arrependido. Leva uma foto de referência. Fala o tamanho que você quer manter. Conta sua rotina: trabalho, academia, quanto tempo você arruma o cabelo. E pergunta o que combina com seu rosto. Manda pro amigo que sempre sai reclamando.' },
    c012: { fala: 'Você sabia que o poste de barbeiro tem a ver com sangue? Na Idade Média, barbeiro também fazia pequenas cirurgias. O vermelho e o branco lembravam o sangue e as faixas. Hoje é estilo, cuidado e biossegurança. Segue pra mais curiosidades.' },
    c013: { fala: 'O formato do seu rosto decide o corte que fica bom. Isso se chama visagismo. Rosto redondo pede volume em cima. Quadrado pede um corte que suaviza. Oval combina com quase tudo. Pede a avaliação de visagismo no seu próximo corte.' },
    c014: { fala: 'Por que tanta gente troca de barbearia e vem pra cá? Primeiro: a conversa antes do corte. Segundo: o material aberto na sua frente. Terceiro: técnica de quem treina toda semana. E quarto: [diferencial principal]. Vem conhecer. Agenda pelo link da bio.' },
    c015: { fala: 'Você já reparou nisso quando senta na nossa cadeira? O material é aberto na sua frente, e a lâmina é nova. Sua saúde vem antes do corte. Exija isso em qualquer barbearia.' },
    c016: { fala: 'Espera a reação dele no final… (gira a cadeira, deixa o som real da reação) Marca alguém que merece sair assim.' },
    c017: { fala: 'A gente perguntou pros clientes por que eles voltam. (respostas reais dos clientes) Seja o próximo. Agenda pelo link da bio.' },
    c018: { fala: 'Esse aqui corta com a gente há [X] anos. (frase real dele sobre a Inova) Obrigado pela confiança, irmão. Isso aqui é família.' },
    c019: { fala: 'Ninguém acreditava que isso ia dar certo. [Como começou, em uma frase]. Hoje são [X] anos, uma equipe inteira e um instituto formando barbeiros. E isso é só o começo. Conta pra gente: desde quando você é cliente?' },
    c020: { fala: 'Um dia na vida de um barbeiro da Inova. Sete da manhã, porta aberta. Café e bancada pronta. Primeiro cliente. A correria do meio do dia. E o último cliente, já de noite. Você aguentaria? Comenta.' },
    c021: { fala: 'Bom dia! Bora abrir a Inova? Já garantiu o seu horário de hoje? Toca no link.' },
    c022: { fala: 'Tipos de cliente que todo barbeiro já atendeu. O que dorme na cadeira. O que fala sem parar. O que pede "só um dedinho" e sai careca. E o que mostra a foto do jogador. Marca o amigo que é o terceiro.' },
    c023: { fala: 'Pergunta rápida: barba ou cara limpa? Vota aí na enquete. Amanhã eu mostro o resultado.' },
    c024: { fala: 'Você já conhece quem cuida do seu visual? (barbeiro) "Eu sou o [nome], tô na Inova há [X] anos. O corte que eu mais gosto é [corte]. E a dica que eu sempre dou é [dica]." Agenda com ele pelo link da bio.' },
    c025: { fala: 'Desafio: quem faz o melhor degradê da equipe? Mesmo pedido, mesmo tempo. Vocês decidem. Vota nos comentários: 1 ou 2.' },
    c026: { fala: 'Se você tá começando a semana desanimado, escuta isso. Você não precisa estar motivado pra começar. Precisa começar. Arruma a cama, toma um banho, cuida do visual. A autoestima vem junto. Boa semana. Manda pra alguém que precisa ouvir isso.' },
    c027: { fala: 'Ainda dá tempo! Hoje ainda tem horário às [horários]. Toca no link e garante o seu.' },
    c028: { fala: 'O combo que deixa você pronto pra qualquer ocasião: corte, barba com toalha quente e finalização. Tudo num horário só. Agenda o combo pelo link da bio.' },
    c029: { fala: 'Se você quer viver de barbearia, começa por aqui. Técnica se aprende com método e com prática, e é isso que a gente faz no Instituto Inova. A próxima turma tá com vagas abertas. Manda CURSO no direct.' },
    c030: { fala: 'Isso é o que acontece numa aula do Instituto Inova. Demonstração, prática e correção de perto. Quem sai daqui sai sabendo fazer. Quer estar na próxima turma? Link na bio.' },
    c031: { fala: 'Vem conhecer a Inova em vinte segundos. Entrada. Recepção. Nossas cadeiras. O espaço de espera. A sala do Instituto. E a equipe. Te esperamos. Link na bio.' },
    c032: { fala: 'Hoje é o nosso dia. (cada barbeiro) "Eu sou o [nome] e corto há [X] anos." Obrigado a cada cliente que senta na nossa cadeira. Deixa um parabéns pro seu barbeiro.' },
    c033: { fala: 'Ela cuidou de você a vida toda. Que tal retribuir? Tem vale-presente e cuidado pra ela no Inova Mulher. Fala com a gente no direct.' },
    c034: { fala: 'Vai sair com ela hoje desse jeito? (cara no espelho) Calma, ainda dá tempo. Últimos horários no link da bio.' },
    c035: { fala: 'Tem tradição que passa de pai pra filho. E começa na mesma cadeira. Traz o seu pai. Agenda pelo link da bio. Feliz Dia dos Pais.' },
    c036: { fala: 'Hoje é dia de quem tem barba, e de quem quer ter. Dica do dia: óleo na pele e no pelo, todo dia. Comenta o seu estilo de barba.' },
    c037: { fala: 'Sem você, nada disso existiria. Obrigado por cada corte, cada indicação e cada volta. Hoje o dia é seu. Passa aqui.' },
    c038: { fala: 'Você cuida da barba toda semana. E da saúde? Novembro Azul é o mês de lembrar: procura um médico e faz seus exames. Manda pra um amigo que vive adiando.' },
    c039: { fala: 'Ser homem também é se cuidar. Dormir bem, cuidar da pele, cuidar do visual. Isso também é força. Marca um amigo.' },
    c040: { fala: 'Black Friday na barbearia? Sim, e só hoje: [oferta confirmada] até [horário]. Garante no link da bio antes que acabe.' },
    c041: { fala: 'Foto de família na ceia? Chega pronto. A agenda de fim de ano lota rápido, então já garante o seu horário. Confere os horários no link da bio. Feliz Natal da família Inova!' },
    c043: { fala: 'Sem fala, só o som real da máquina. Texto na tela: "Assiste com som 🔊". Se quiser fechar falando: "Esse barulhinho é o som de um degradê bem feito."', edicao: 'Sem música. Som da máquina alto. Câmera lenta na transição.' },
    c044: { fala: 'Cliente: "Só dá uma aparadinha, tá?" Barbeiro olha pra câmera com a máquina sem pente na mão. Cliente arregala o olho. Corte pro resultado: ficou ótimo. Texto no final: "Confia no barbeiro."' },
    c046: { fala: 'Sem fala, só encenação. Texto: "Barbeiro às 8h de segunda" (chegando se arrastando, café na mão) e depois "Barbeiro quando o primeiro cliente entra" (sorrisão, máquina na mão).' },
    c048: { fala: 'Barbeiro: "Esse aqui corta com a gente há [X] anos. Já vi ele [um fato: casar, mudar de emprego, virar pai]." Cliente: "[uma frase real dele sobre a Inova]". Barbeiro: "Obrigado pela confiança, irmão."' },
    c049: { fala: 'Sem fala. Texto: "Quando o cliente não larga o celular…" Barbeiro tenta virar a cabeça dele pra fazer a lateral, ele vira de volta pro celular. No final, barbeiro olha pra câmera.' },

    // ----- Festival: regras já confirmadas (R$ 200 em serviços → gira a roleta) -----
    f0002: { fala: 'Pra participar do Festival é simples. Um: faz a partir de R$ 200 em serviços aqui na Inova. Dois: gira a roleta e ganha na hora desconto ou procedimento, aqui ou na Inova Mulher. Três: pronto, você tá concorrendo aos prêmios, como a moto elétrica e a cafeteira. Agenda pelo link da bio.' },
    f0006: { fala: 'Quanto mais você vem, mais chance tem. A cada R$ 200 em serviços aqui na Inova, você gira a roleta e concorre aos prêmios do Festival. [Confirmar se acumula: "cada R$ 200 vale um giro"]. Então já agenda o próximo.' },
    f0007: { fala: 'As três dúvidas que mais chegam sobre o Festival. Primeira: "como participo?" A partir de R$ 200 em serviços aqui na Inova você gira a roleta. Segunda: "o que dá pra ganhar?" Desconto e procedimento na hora, aqui ou na Inova Mulher, e concorre a prêmios como a moto elétrica e a cafeteira. Terceira: "até quando vai?" Até [data]. Mais alguma? Manda no direct.' },
    f0008: { fala: 'Vem com o parceiro! Cada um que fizer a partir de R$ 200 em serviços gira a roleta e concorre aos prêmios. [Se tiver regra de indicação, falar aqui]. Marca aqui o amigo que vem com você.' },

    // ----- Instagram (virais) -----
    v007: { fala: 'Cliente tira o boné devagar. Barbeiro: "Quem fez isso?" Cliente: "Eu… com a máquina do meu primo." Barbeiro respira fundo: "Relaxa. Senta aí que aqui a gente resolve." Final: corte pronto, os dois olhando pra câmera.' },
    v013: { fala: 'Barbeiro 1: "Mesmo pedido…" Barbeiro 2: "…dois barbeiros." Os dois juntos, no final: "Vota aí: 1 ou 2?"' },
    v015: { fala: 'Barbeiro mostra o celular: "A IA mostrou esse corte aqui." (pausa) "Bonito, né? Só que a IA não corta." (corte pro resultado real) "A Inova fez de verdade."' },
    v020: { fala: 'Cada barbeiro faz um tipo em 3 segundos. O perfeccionista: "Só mais um detalhe…" (meia hora depois). O falante: "E aí, o jogo ontem?" O DJ: canta alto enquanto corta. O silencioso: só olha e acena. Final, todos: "Qual é o seu barbeiro?"' },

    // ----- Inova Mulher (m…) -----
    m009: { fala: 'Sem fala, só música acelerada. Texto no começo: "Unha do zero ao pronto em 15 segundos". Se quiser falar no final: "Gostou? Agenda pelo link da bio."' },
    m015: { fala: 'Limpeza de pele, o que acontece? Primeiro a gente limpa e esfolia. Depois abre os poros e faz a extração com cuidado. E no final, máscara calmante e protetor. Você sai com a pele leve. Uma vez por mês já faz diferença.' },
    m017: { fala: 'Skincare de manhã em três passos. Um: limpa o rosto com um sabonete suave. Dois: hidratante, mesmo se a pele for oleosa. Três: protetor solar, todo dia. Só isso já muda a sua pele. Salva e começa amanhã.' },
    m028: { fala: 'Sem fala, com áudio em alta. Texto: "POV: ela chegou dizendo só as pontinhas…" Cliente mostra os dedos: "Só isso aqui." Corte pro resultado: corte novo, ela amando. Final: "Confia na profissional."' },
    m029: { fala: 'Cada profissional faz um tipo, em tom de brincadeira. A que mostra 10 fotos diferentes: "Quero um pouco de cada." A do celular: "Pode fazer, tô só respondendo aqui." A que não decide a cor: "Nude… não, vermelho… não, nude." A que dorme no lavatório. Final: "Qual delas é você?"' },
    m030: { fala: 'Sem fala, só áudio em alta. Texto: "O que ela pediu" (foto de referência) x "O que ela mostrou" (foto totalmente diferente). Final: profissional rindo pra câmera e o resultado lindo.' },
    m031: { fala: 'Cada profissional, uma de cada vez: "Oi! Eu sou a [nome] e cuido de [especialidade]. O que eu mais amo é [uma frase]." Final, todas juntas: "Agenda com a gente pelo link da bio."' },
    m032: { fala: 'Sem fala, só música calma. Texto no final: "Bom dia! Mais um dia de Inova Mulher." Se quiser falar: "Bom dia, meninas! Bora começar?"' },
    m033: { fala: 'Profissional: "Eu escolhi essa profissão porque [motivo]. No começo [um desafio]. Mas o que eu mais gosto é ver a cliente se olhando no espelho no final e sorrindo. É isso que me faz continuar." (fala com suas palavras, o roteiro é só guia)' }
  };

  // ===================== Aplica =====================
  I.forEach(function (i) {
    var t = i.titulo || '', m;
    var porBanco = /^b\d/.test(i.id || '');
    if (porBanco) {
      if (i.cat === 'didatico' && (m = /^Como fazer: (.*)$/.exec(t))) didaticoCorte(i, m[1]);
      else if (i.cat === 'didatico' && (m = /^Erro comum: (.*)$/.exec(t))) erroCorte(i, m[1]);
      else if (i.cat === 'didatico' && (m = /^Pra que serve: (.*)$/.exec(t))) ferramenta(i, m[1]);
      else if (i.cat === 'dicas' && (m = /^Qual corte pedir se você tem (.*)$/.exec(t))) qualCorte(i, m[1]);
      else if (i.cat === 'servico' && (m = /^Passo a passo: (.*)$/.exec(t))) passoServico(i, m[1]);
      else if (i.cat === 'servico' && (m = /^Erro comum: (.*)$/.exec(t))) erroServico(i, m[1]);
      if (T[t]) Object.keys(T[t]).forEach(function (k) { i[k] = T[t][k]; });
    }
    if (ID[i.id]) Object.keys(ID[i.id]).forEach(function (k) { i[k] = ID[i.id][k]; });
  });
})();
