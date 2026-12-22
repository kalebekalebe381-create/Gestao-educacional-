(function () {
  'use strict';
  var CHAVE = 'estudioConteudo.v1';
  var STATUS = [
    ['planejado', 'Planejado'], ['enviado', 'Roteiro enviado'], ['gravado', 'Gravado'],
    ['editado', 'Editado'], ['postado', 'Postado']
  ];
  var HORAS = ['12:00', '18:00', '20:30'];
  var RODIZIO = window.RODIZIO || ['didatico', 'antesdepois', 'trend', 'detalhes', 'dicas', 'didatico', 'bastidores', 'cliente', 'curiosidade', 'equipe', 'antesdepois', 'curso', 'trend', 'produto', 'didatico', 'estilo', 'serie', 'venda'];
  var TIPOS_EVENTO = ['Festival de prêmios', 'Curso', 'Aula', 'Workshop', 'Aniversário da barbearia', 'Data comemorativa', 'Outro'];
  var SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

  // ---------- dados ----------
  var D = carregar();
  function novoEstado() {
    return { clienteAtual: 'c1', clientes: [{ id: 'c1', nome: 'Inova Barbearia', postsPorDia: 2 }], posts: [], ideiasProprias: [], eventos: [], equipe: [], escondidas: [], favoritas: [] };
  }
  function carregar() {
    try { var d = JSON.parse(localStorage.getItem(CHAVE)); if (d && d.clientes) return d; } catch (e) {}
    return novoEstado();
  }
  (function () {
    if (D.equipeInicial) return;
    D.equipe = D.equipe || [];
    if (!D.equipe.some(function (e) { return e.cliente === 'c1'; })) {
      ['Luckas', 'Eduardo', 'Ramses', 'Antonio', 'Wemdel', 'Sanglard', 'Joao', 'Wemerson'].forEach(function (n, k) {
        D.equipe.push({ id: 'eq' + k + Date.now().toString(36), cliente: 'c1', nome: n, whats: '', rosto: true, especialidade: '' });
      });
    }
    D.equipeInicial = 1;
    try { localStorage.setItem(CHAVE, JSON.stringify(D)); } catch (e) {}
  })();
  function garanteMulher() {
    if (D.mulherOk || D.clientes.some(function (c) { return c.tipo === 'mulher'; })) { D.mulherOk = 1; return; }
    D.clientes.push({ id: 'cm', nome: 'Inova Mulher', tipo: 'mulher', postsPorDia: 1 }); D.mulherOk = 1;
    try { localStorage.setItem(CHAVE, JSON.stringify(D)); } catch (e) {}
  }
  garanteMulher();
  // posts ainda não gravados recebem o roteiro revisado (se você não editou o roteiro)
  (function () {
    var banco = {}; (window.BANCO_IDEIAS || []).forEach(function (i) { banco[i.id] = i; });
    var mudou = 0;
    (D.posts || []).forEach(function (p) {
      var i = p.ideia, b = i && banco[i.origem];
      if (!b || i.mexido || i.revisao === 2 || ['planejado', 'enviado'].indexOf(p.status) < 0 || i.titulo !== b.titulo) return;
      ['gancho', 'cenas', 'fala', 'legenda', 'edicao'].forEach(function (k) { if (b[k] !== undefined) i[k] = b[k]; });
      i.revisao = 2; mudou = 1;
    });
    if (mudou) localStorage.setItem(CHAVE, JSON.stringify(D));
  })();
  function ehMulher() { var c = cli(); return c.tipo === 'mulher'; }
  function prof(pl) { return ehMulher() ? (pl ? 'profissionais' : 'profissional') : (pl ? 'barbeiros' : 'barbeiro'); }
  function trocaTermos(root) {
    if (!root || !ehMulher()) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, M = { barbeiros: 'profissionais', Barbeiros: 'Profissionais', BARBEIROS: 'PROFISSIONAIS', barbeiro: 'profissional', Barbeiro: 'Profissional', BARBEIRO: 'PROFISSIONAL' };
    while ((n = w.nextNode())) if (/barbeiro/i.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/barbeiros?|BARBEIROS?/gi, function (x) { return M[x] || x; });
    $$('option', root).forEach(function (o) { if (/barbeiro/i.test(o.textContent)) o.textContent = o.textContent.replace(/barbeiros?/gi, function (x) { return M[x] || x; }); });
  }
  function salvar() { localStorage.setItem(CHAVE, JSON.stringify(D)); agendarNuvem(); }

  // ---------- nuvem (cópia automática no Supabase) ----------
  var NUVEM_URL = 'https://aqlajwprfrszlfowyxrv.supabase.co/rest/v1/rpc/', NUVEM_CHAVE = 'sb_publishable_WV16iIgQgiw4wX1N653LYA_MLCrLPjM';
  var nuvem = (function () { try { return JSON.parse(localStorage.getItem(CHAVE + '.nuvem')) || {}; } catch (e) { return {}; } })();
  function guardaNuvem() { localStorage.setItem(CHAVE + '.nuvem', JSON.stringify(nuvem)); }
  function novoCodigo() {
    var abc = 'abcdefghjkmnpqrstuvwxyz23456789', a = new Uint8Array(20), t = '';
    crypto.getRandomValues(a);
    for (var k = 0; k < 20; k++) { if (k && k % 5 === 0) t += '-'; t += abc[a[k] % abc.length]; }
    return t;
  }
  function rpc(nome, corpo, keep) {
    return fetch(NUVEM_URL + nome, { method: 'POST', keepalive: !!keep, headers: { apikey: NUVEM_CHAVE, Authorization: 'Bearer ' + NUVEM_CHAVE, 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  }
  var timerNuvem = 0, nuvemPendente = false;
  function agendarNuvem() { if (!nuvem.codigo) return; nuvemPendente = true; clearTimeout(timerNuvem); timerNuvem = setTimeout(enviarNuvem, 3000); }
  function enviarNuvem(keep) {
    if (!nuvem.codigo || !nuvemPendente) return Promise.resolve();
    nuvemPendente = false; clearTimeout(timerNuvem);
    var corpo = JSON.stringify(D);
    if (keep && corpo.length > 60000) keep = false;
    return rpc('estudio_salvar', { p_codigo: nuvem.codigo, p_dados: D }, keep)
      .then(function () { nuvem.ultimo = new Date().toISOString(); nuvem.erro = ''; guardaNuvem(); atualizaNuvemTela(); })
      .catch(function () { nuvemPendente = true; nuvem.erro = 'sem internet'; guardaNuvem(); atualizaNuvemTela(); });
  }
  function atualizaNuvemTela() { var el = document.getElementById('nuvemStatus'); if (el) el.textContent = textoNuvem(); }
  function textoNuvem() {
    if (nuvem.erro && nuvemPendente) return 'Sem internet agora. Salvo no celular, e vai pra nuvem quando a conexão voltar.';
    if (!nuvem.ultimo) return 'Salvando pela primeira vez...';
    var d = new Date(nuvem.ultimo);
    return 'Último salvamento: ' + (iso(d) === hojeIso() ? 'hoje' : dataCurta(iso(d))) + ' às ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  function ativarNuvem() {
    if (nuvem.codigo || !window.fetch || !window.crypto) return;
    nuvem.codigo = novoCodigo(); guardaNuvem(); nuvemPendente = true; enviarNuvem();
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') enviarNuvem(true); });
  window.addEventListener('online', function () { if (nuvemPendente) enviarNuvem(); });
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function cli() { return D.clientes.find(function (c) { return c.id === D.clienteAtual; }) || D.clientes[0]; }
  function doCliente(lista) { return lista.filter(function (x) { return x.cliente === D.clienteAtual; }); }
  function posts() { return doCliente(D.posts); }
  function equipe() { return doCliente(D.equipe); }
  function eventos() { return doCliente(D.eventos); }
  function todasIdeias() {
    var mu = ehMulher();
    return window.BANCO_IDEIAS.filter(function (i) { return (i.publico === 'mulher') === mu; }).concat(doCliente(D.ideiasProprias)).filter(function (i) { return D.escondidas.indexOf(i.id) < 0; });
  }
  function acharIdeia(id) { return window.BANCO_IDEIAS.concat(D.ideiasProprias).find(function (i) { return i.id === id; }); }

  // ---------- datas ----------
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function hojeIso() { return iso(new Date()); }
  function deIso(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function somaDias(s, n) { var d = deIso(s); d.setDate(d.getDate() + n); return iso(d); }
  function dataBonita(s) { if (!s) return 'sem data'; var d = deIso(s); return SEMANA[d.getDay()] + ', ' + d.getDate() + ' de ' + MESES[d.getMonth()]; }
  function dataCurta(s) { if (!s) return 'sem data'; var d = deIso(s); return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0'); }

  // ---------- util ----------
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function aviso(t) { var a = $('#aviso'); a.textContent = t; a.classList.add('mostra'); clearTimeout(aviso.t); aviso.t = setTimeout(function () { a.classList.remove('mostra'); }, 2200); }
  var PADRAO_CAMPOS = [
    ['nomeTela', 'Nome na tela', 'Use {nome} pro nome de quem gravou'],
    ['fonte', 'Fonte', ''],
    ['legenda', 'Legenda (texto falado na tela)', ''],
    ['cores', 'Cores', ''],
    ['capa', 'Capa do reels', ''],
    ['musica', 'Música', ''],
    ['final', 'Final do vídeo', ''],
    ['formato', 'Formato e cortes', ''],
    ['whatsEditor', 'WhatsApp de quem edita', 'Ex.: 61 99999-9999']
  ];
  function padraoBase() {
    var m = ehMulher(), marca = m ? 'Inova Mulher' : 'Inova Barbearia';
    return {
      nomeTela: '{nome} · ' + marca,
      fonte: 'Inter SemiBold em tudo (títulos e capa em Inter Bold). Nunca misturar com outra fonte.',
      legenda: 'Minimalista: 2 a 4 palavras por vez, sem ponto final. Cinza claro #C4C4C4 ou branco, sem caixa, sem emoji e sem efeito. No terço de baixo, acima da legenda do Instagram.',
      cores: m ? 'Vinho, rosé, branco e preto do Inova Mulher. Nada de outras cores.' : 'Preto, branco, cinza e azul-turquesa da Inova. Nada de outras cores.',
      capa: 'Frame bonito do próprio vídeo + título de 2 a 4 palavras em Inter Bold branco, centralizado. Logo pequeno no canto de baixo.',
      musica: 'Áudio em alta do Instagram ou trilha da biblioteca da empresa (ex.: Good For You). Quando tiver fala, música bem baixa.',
      final: 'Últimos 2 segundos: logo ' + marca + ' + "Agenda pelo link da bio".',
      formato: 'Vertical 9:16, 1080x1920, 30 fps. Começa direto no gancho (sem "oi, tudo bem"), corta pausas e respiros, punch-in leve pra esconder os cortes.',
      whatsEditor: ''
    };
  }
  function padrao() {
    D.padrao = D.padrao || {}; var b = padraoBase(), s = D.padrao[cli().id] || {};
    Object.keys(s).forEach(function (k) { if (s[k] !== undefined && s[k] !== '') b[k] = s[k]; });
    return b;
  }
  function nomeNaTela(nome) { return padrao().nomeTela.replace(/\{nome\}/g, nome || '[nome]'); }
  function edicaoDe(i) {
    var E = window.EDICAO_CAT || {}, c = (i.cat || '').replace(/^m_/, '');
    var alias = { cabelo: 'servico', unhas: 'servico', olhar: 'servico', pele: 'servico', dica: 'dicas', bastidor: 'bastidores', viral: 'trend' };
    return i.edicao || E[i.cat] || E[c] || E[alias[c]] || E.camera || '';
  }
  function textoPadrao() {
    var P = padrao(), t = '*PADRÃO DE EDIÇÃO · ' + (ehMulher() ? 'INOVA MULHER' : 'INOVA BARBEARIA') + '*\n';
    PADRAO_CAMPOS.forEach(function (c) { if (c[0] !== 'whatsEditor' && P[c[0]]) t += '\n*' + c[1] + ':* ' + (c[0] === 'nomeTela' ? nomeNaTela('[nome]') : P[c[0]]); });
    return t + '\n';
  }
  function textoEditor(p) {
    var i = p.ideia, b = equipe().find(function (e) { return e.id === p.barbeiro; });
    var t = '*EDIÇÃO DE REELS*\n*' + i.titulo + '*\n\n';
    if (b) t += 'Nome na tela: ' + nomeNaTela(b.nome) + '\n';
    t += 'Duração: ' + (i.duracao || '15 a 30s') + '\nTexto da capa: ' + capaDe(i) + '\n';
    t += '\n*Edição deste vídeo*\n' + edicaoDe(i) + '\n';
    t += '\n*Começo (primeiros 3 segundos)*\n' + (i.gancho || '') + '\n';
    if (i.cenas && i.cenas.length) { t += '\n*Ordem das cenas*\n'; i.cenas.forEach(function (c, n) { t += (n + 1) + '. ' + c + '\n'; }); }
    if (i.fala) t += '\n*Fala*\n' + i.fala + '\n';
    if (i.legenda) t += '\n*Legenda do post*\n' + i.legenda + '\n';
    return t + '\n' + textoPadrao();
  }
  function cat(c) { return window.CATEGORIAS[c] || { nome: c, cor: '#888' }; }
  function copiar(t) {
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { aviso('Copiado!'); }, function () { prompt('Copie:', t); });
    else prompt('Copie:', t);
  }
  function statusNome(s) { var x = STATUS.find(function (y) { return y[0] === s; }); return x ? x[1] : s; }
  function postsDoDia(dia) { return posts().filter(function (p) { return p.data === dia; }).sort(function (a, b) { return (a.hora || '').localeCompare(b.hora || ''); }); }
  function copiaIdeia(i) { return JSON.parse(JSON.stringify({ origem: i.id, cat: i.cat, titulo: i.titulo, duracao: i.duracao, rosto: i.rosto, gancho: i.gancho, cenas: i.cenas || [], fala: i.fala, anotacao: i.anotacao || '', legenda: i.legenda, dica: i.dica, edicao: i.edicao || '' })); }

  // ---------- sugestão automática ----------
  function usos(id) { return posts().filter(function (p) { return p.ideia.origem === id; }).length; }
  function sugerir(catPreferida, evitar) {
    var pool = todasIdeias().filter(function (i) { return !i.rascunho && !i.pauta && (evitar || []).indexOf(i.id) < 0; });
    var naCat = pool.filter(function (i) { return i.cat === catPreferida; });
    if (naCat.length) pool = naCat;
    var min = Infinity;
    pool.forEach(function (i) { var u = usos(i.id) - (D.favoritas.indexOf(i.id) >= 0 ? 0.5 : 0); i._u = u; if (u < min) min = u; });
    var melhores = pool.filter(function (i) { return i._u === min; });
    return melhores[Math.floor(Math.random() * melhores.length)];
  }
  function criarPost(dia, ideia, hora, extra) {
    var p = { id: uid(), cliente: D.clienteAtual, data: dia, hora: hora || '', status: 'planejado', barbeiro: '', ideia: copiaIdeia(ideia), notas: '' };
    if (extra) Object.keys(extra).forEach(function (k) { p[k] = extra[k]; });
    if (/^Dica rápida\s*:/i.test(p.ideia.titulo || '') && !p.registrado) {
      if (!D.serie) D.serie = {};
      var n = (D.serie[D.clienteAtual] || 0) + 1; D.serie[D.clienteAtual] = n; p.serieN = n;
      var base = p.ideia.titulo.replace(/^Dica rápida\s*:\s*/i, '');
      p.ideia.capa = capaDe(p.ideia);
      p.ideia.titulo = 'Dica Inova #' + n + ': ' + base;
      if (p.ideia.fala) p.ideia.fala = 'Dica Inova número ' + n + '. ' + p.ideia.fala;
      if (p.ideia.legenda) p.ideia.legenda = 'Dica Inova #' + n + ' | ' + p.ideia.legenda;
    }
    D.posts.push(p);
    return p;
  }
  function capaDe(i) {
    if (i.capa) return i.capa;
    var t = String(i.titulo || '').replace(/^(Dica Inova #\d+|Dica rápida|Como fazer|Passo a passo|Reels|Quadro)\s*:\s*/i, '').replace(/[.!]+$/, '');
    var w = t.split(/\s+/); if (w.length > 6) t = w.slice(0, 6).join(' ') + '…';
    return t.toUpperCase();
  }
  function preencherDia(dia, contador) {
    var lista = postsDoDia(dia);
    var meta = cli().postsPorDia || 2;
    var feitos = 0;
    var usadasHoje = lista.map(function (p) { return p.ideia.origem; });
    for (var s = lista.length; s < meta; s++) {
      var c = RODIZIO[(contador.n++) % RODIZIO.length];
      var i = sugerir(c, usadasHoje);
      if (!i) break;
      usadasHoje.push(i.id);
      var horasLivres = HORAS.filter(function (h) { return !lista.some(function (p) { return p.hora === h; }); });
      var p = criarPost(dia, i, horasLivres[0] || HORAS[s % 3]);
      lista.push(p);
      feitos++;
    }
    return feitos;
  }
  function preencherDias(inicio, qtd) {
    var contador = { n: Math.floor(Math.random() * RODIZIO.length) }, total = 0;
    for (var k = 0; k < qtd; k++) total += preencherDia(somaDias(inicio, k), contador);
    salvar();
    return total;
  }

  // ---------- texto pro WhatsApp ----------
  function textoRoteiro(p) {
    var i = p.ideia, b = equipe().find(function (e) { return e.id === p.barbeiro; });
    var t = '*ROTEIRO DE REELS*\n*' + i.titulo + '*\n\n';
    if (b) t += (ehMulher() ? 'Profissional: ' : 'Barbeiro: ') + b.nome + '\n';
    return t + corpoRoteiro(p) + '\nQualquer dúvida me chama!';
  }
  function corpoRoteiro(p) {
    var i = p.ideia, t = '';
    if (p.dataGravacao || p.data) t += 'Gravação: ' + dataBonita(p.dataGravacao || p.data) + (p.horaGravacao ? ' às ' + p.horaGravacao : '') + '\n';
    t += 'Duração: ' + (i.duracao || '15 a 30s') + '\n';
    t += 'Texto da capa: ' + capaDe(i) + '\n';
    if (i.rosto === false) t += 'Só mãos e detalhes, sem aparecer o rosto\n';
    t += '\n*Começo (primeiros 3 segundos)*\n' + i.gancho + '\n';
    if (i.cenas && i.cenas.length) { t += '\n*Cenas*\n'; i.cenas.forEach(function (c, n) { t += (n + 1) + '. ' + c + '\n'; }); }
    if (i.fala) t += '\n*O que falar*\n' + i.fala + '\n';
    if (p.notas) t += '\n*Observação*\n' + p.notas + '\n';
    return t;
  }
  function abrirUrlWhats(num, texto) {
    num = (num || '').replace(/\D/g, ''); if (num && num.length <= 11) num = '55' + num;
    window.open('https://wa.me/' + num + '?text=' + encodeURIComponent(texto), '_blank');
  }
  function roteirosDaSemana() {
    var h = hojeIso(), fim = somaDias(h, 6);
    return posts().filter(function (p) { return p.data >= h && p.data <= fim && (p.status === 'planejado' || p.status === 'enviado'); })
      .sort(function (x, y) { return ((x.dataGravacao || x.data) + (x.horaGravacao || '')).localeCompare((y.dataGravacao || y.data) + (y.horaGravacao || '')); });
  }
  function folhaBarbeiros() {
    var lista = roteirosDaSemana(), semB = lista.filter(function (p) { return !p.barbeiro; }).length;
    var grupos = equipe().map(function (e) { return { b: e, ps: lista.filter(function (p) { return p.barbeiro === e.id; }) }; }).filter(function (g) { return g.ps.length; });
    abrirFolha('<h2>Roteiros da semana</h2><div class="sub">Manda todos os roteiros de cada barbeiro numa mensagem só.</div>' +
      (grupos.length ? grupos.map(function (g) {
        var novos = g.ps.filter(function (p) { return p.status === 'planejado'; }).length;
        return '<div class="card"><div class="titulo">' + esc(g.b.nome) + '</div><div class="meta"><span>' + g.ps.length + ' roteiro(s)</span>' + (novos ? '<span class="chip st-planejado">' + novos + ' ainda não enviado(s)</span>' : '<span class="chip st-enviado">tudo enviado</span>') + (g.b.whats ? '' : '<span>sem WhatsApp cadastrado</span>') + '</div>' +
          '<button class="btn whats" data-wb="' + g.b.id + '" style="margin-top:10px">Mandar no WhatsApp</button></div>';
      }).join('') : '<div class="card vazio">' + (equipe().length ? 'Nenhum roteiro com barbeiro definido nos próximos 7 dias.' : 'Cadastre a equipe em Ajustes primeiro.') + '</div>') +
      (semB ? '<div class="sub" style="margin-top:10px">' + semB + ' roteiro(s) da semana ainda sem barbeiro. Abra o post e escolha quem vai gravar.</div>' : ''),
      function (r) {
        $$('[data-wb]', r).forEach(function (el) {
          el.onclick = function () {
            var g = grupos.find(function (x) { return x.b.id === el.dataset.wb; }); if (!g) return;
            var t = '*ROTEIROS DA SEMANA*\n' + (ehMulher() ? 'Profissional: ' : 'Barbeiro: ') + g.b.nome + '\n' + g.ps.length + ' vídeo(s) pra gravar\n';
            g.ps.forEach(function (p, n) { t += '\n----------\n*' + (n + 1) + ') ' + p.ideia.titulo + '*\n' + corpoRoteiro(p); });
            t += '\nQualquer dúvida me chama!';
            g.ps.forEach(function (p) { if (p.status === 'planejado') p.status = 'enviado'; });
            salvar(); abrirUrlWhats(g.b.whats, t); render(); folhaBarbeiros();
          };
        });
      });
  }
  function combina(e, i) {
    var esp = String(e.especialidade || '').toLowerCase().split(/[^a-zà-ú0-9]+/).filter(function (w) { return w.length > 3; });
    if (!esp.length) return false;
    var txt = (i.titulo + ' ' + (i.fala || '') + ' ' + (i.gancho || '')).toLowerCase();
    return esp.some(function (w) { return txt.indexOf(w) >= 0 || txt.indexOf(w.slice(0, -1)) >= 0; });
  }
  function statsBarb(id) {
    var l = posts().filter(function (p) { return p.barbeiro === id; });
    var feitos = l.filter(function (p) { return ['gravado', 'editado', 'postado'].indexOf(p.status) >= 0; });
    var ult = feitos.map(function (p) { return p.dataGravacao || p.data || ''; }).filter(Boolean).sort().pop() || '';
    return { total: l.length, feitos: feitos.length, postados: l.filter(function (p) { return p.status === 'postado'; }).length, pendentes: l.length - feitos.length, ultimo: ult };
  }
  function blocoBarbeiros() {
    var eq = equipe(); if (!eq.length) return '';
    var lst = eq.map(function (e) { return { e: e, s: statsBarb(e.id) }; }).sort(function (a, b) { return a.s.feitos - b.s.feitos || a.s.pendentes - b.s.pendentes; });
    var max = Math.max.apply(null, lst.map(function (x) { return x.s.feitos + x.s.pendentes; }).concat([1]));
    return '<div class="card barb-card"><div class="rot-tit" style="margin-top:0">Vídeos por barbeiro</div><div class="sub" style="margin:2px 0 8px">Quem está no topo da lista é quem gravou menos. Dá preferência pra ele no próximo.</div>' +
      lst.map(function (x) {
        return '<div class="barb-linha" data-membro="' + x.e.id + '"><span class="barb-nome">' + esc(x.e.nome) + '</span><span class="barb-barra"><i style="width:' + Math.round(x.s.feitos / max * 100) + '%"></i><i class="pend" style="width:' + Math.round(x.s.pendentes / max * 100) + '%"></i></span><span class="barb-num">' + x.s.feitos + (x.s.pendentes ? ' +' + x.s.pendentes : '') + '</span></div>';
      }).join('') +
      '<div class="legenda-cal" style="margin:8px 0 0"><span><i style="background:var(--verde)"></i>gravados</span><span><i style="background:var(--ouro)"></i>roteiro na mão</span></div></div>';
  }
  function folhaVideoFeito(m) {
    var ops = Object.keys(window.CATEGORIAS).map(function (k) { return '<option value="' + k + '">' + window.CATEGORIAS[k].nome + '</option>'; }).join('');
    abrirFolha('<h2>Vídeo que já foi feito</h2><div class="sub">Registra um vídeo que ' + esc(m.nome) + ' já gravou, pra contar no equilíbrio da equipe.</div>' +
      '<label>Sobre o que foi o vídeo</label><input id="vfTit" placeholder="Ex.: Degradê navalhado no cliente">' +
      '<label>Tipo</label><select id="vfCat">' + ops + '</select>' +
      '<div class="linha-btns"><div style="flex:1"><label>Dia que postou</label><input type="date" id="vfData" value="' + hojeIso() + '"></div><div style="flex:1"><label>Já postou?</label><select id="vfSt"><option value="postado">Sim, postado</option><option value="gravado">Gravado, falta postar</option><option value="editado">Editado, falta postar</option></select></div></div>' +
      '<button class="btn ouro" id="vfSalvar">Salvar</button><button class="btn" id="vfMais">Salvar e registrar outro</button>',
      function (r) {
        function grava() {
          var t = $('#vfTit', r).value.trim(); if (!t) { aviso('Escreve sobre o que foi o vídeo'); return false; }
          criarPost($('#vfData', r).value || hojeIso(), { id: 'feito', cat: $('#vfCat', r).value, titulo: t, duracao: '', rosto: true, gancho: '', cenas: [], fala: '', legenda: '', dica: '' }, '', { barbeiro: m.id, status: $('#vfSt', r).value, registrado: true });
          salvar(); render(); return true;
        }
        $('#vfSalvar', r).onclick = function () { if (grava()) { aviso('Vídeo registrado'); folhaMembro(m); } };
        $('#vfMais', r).onclick = function () { if (grava()) { aviso('Registrado. Pode colocar o próximo.'); folhaVideoFeito(m); } };
      });
  }
  var TIPOS_LOTE = { didat: ['servico', 'didatico', 'dicas', 'camera'], festival: ['festival'], natal: ['natal'], humor: ['trend'], mix: ['servico', 'didatico', 'camera', 'trend', 'antesdepois', 'festival'] };
  function escolherPara(b, cats, evitar) {
    var pool = todasIdeias().filter(function (i) { return !i.rascunho && !i.pauta && cats.indexOf(i.cat) >= 0 && evitar.indexOf(i.id) < 0 && (b.rosto !== false || i.rosto === false); });
    if (!pool.length) return null;
    var esp = pool.filter(function (i) { return combina(b, i); }); if (esp.length) pool = esp;
    var min = Math.min.apply(null, pool.map(function (i) { return usos(i.id); }));
    pool = pool.filter(function (i) { return usos(i.id) === min; });
    return pool[Math.floor(Math.random() * pool.length)];
  }
  function folhaLote(feitos) {
    var eq = equipe().map(function (e) { return { e: e, s: statsBarb(e.id) }; }).sort(function (a, b) { return a.s.feitos + a.s.pendentes - b.s.feitos - b.s.pendentes; });
    if (!eq.length) { aviso('Cadastre a equipe em Ajustes primeiro'); return; }
    if (feitos) {
      abrirFolha('<h2>Dia de gravação montado</h2><div class="sub">' + dataBonita(feitos.dia) + '. Manda o roteiro pra cada um:</div>' +
        feitos.grupos.map(function (g) { return '<div class="card"><div class="titulo">' + esc(g.b.nome) + '</div><ol style="margin:6px 0 0;padding-left:20px">' + g.ps.map(function (p) { return '<li>' + esc(p.ideia.titulo) + '</li>'; }).join('') + '</ol><button class="btn whats" data-zapb="' + g.b.id + '">Mandar no WhatsApp</button></div>'; }).join('') +
        '<div class="sub">Os vídeos já estão no Quadro, sem data de postagem.</div>',
        function (r) { $$('[data-zapb]', r).forEach(function (el) { el.onclick = function () { zapBarbeiro(el.dataset.zapb); el.textContent = 'Enviado ✓'; }; }); });
      return;
    }
    var sel = eq.slice(0, 3).map(function (x) { return x.e.id; });
    var amanha = somaDias(hojeIso(), 1);
    abrirFolha('<h2>Montar dia de gravação</h2><div class="sub">Escolhe quem grava e o app monta os roteiros de cada um. Quem gravou menos aparece primeiro.</div>' +
      '<label>Dia da gravação</label><input type="date" id="lDia" value="' + amanha + '">' +
      '<label>Barbeiros</label><div class="chips-sel">' + eq.map(function (x) { return '<button data-lb="' + x.e.id + '" class="' + (sel.indexOf(x.e.id) >= 0 ? 'ativo' : '') + '">' + esc(x.e.nome) + ' (' + (x.s.feitos + x.s.pendentes) + ')</button>'; }).join('') + '</div>' +
      '<div class="linha-btns"><div style="flex:1"><label>Vídeos por barbeiro</label><select id="lQtd"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></div>' +
      '<div style="flex:1"><label>Tipo dos vídeos</label><select id="lTipo"><option value="didat">Didático e dicas</option><option value="mix">Misturado</option><option value="festival">Festival de prêmios</option><option value="natal">Natal e Ano Novo</option><option value="humor">Engraçado</option></select></div></div>' +
      '<button class="btn ouro" id="lMontar">Montar roteiros</button>',
      function (r) {
        $$('[data-lb]', r).forEach(function (b) { b.onclick = function () { var k = sel.indexOf(b.dataset.lb); if (k >= 0) sel.splice(k, 1); else sel.push(b.dataset.lb); b.classList.toggle('ativo', k < 0); }; });
        $('#lMontar', r).onclick = function () {
          if (!sel.length) { aviso('Escolhe pelo menos um barbeiro'); return; }
          var dia = $('#lDia', r).value || amanha, qtd = +$('#lQtd', r).value, cats = ehMulher() ? ['m_dica', 'm_cabelo', 'm_unhas', 'm_olhar', 'm_pele', 'm_trend', 'm_festival', 'm_natal'] : (TIPOS_LOTE[$('#lTipo', r).value] || TIPOS_LOTE.mix), usados = [], grupos = [];
          sel.forEach(function (id) {
            var b = equipe().find(function (e) { return e.id === id; }); if (!b) return;
            var g = { b: b, ps: [] };
            for (var k = 0; k < qtd; k++) {
              var i = escolherPara(b, [cats[(k + grupos.length) % cats.length]], usados) || escolherPara(b, cats, usados); if (!i) break;
              usados.push(i.id); g.ps.push(criarPost('', i, '', { barbeiro: b.id, dataGravacao: dia }));
            }
            grupos.push(g);
          });
          salvar(); render(); folhaLote({ dia: dia, grupos: grupos });
        };
      });
  }
  function pendentesDe(id) { return posts().filter(function (p) { return p.barbeiro === id && (p.status === 'planejado' || p.status === 'enviado'); }).sort(function (a, b) { return (a.data || '9999').localeCompare(b.data || '9999'); }); }
  function zapBarbeiro(id) {
    var b = equipe().find(function (e) { return e.id === id; }); if (!b) return;
    var ps = pendentesDe(id), t;
    if (!ps.length) t = 'Fala, ' + b.nome + '! ';
    else {
      t = '*ROTEIROS PRA GRAVAR*\n' + (ehMulher() ? 'Profissional: ' : 'Barbeiro: ') + b.nome + '\n' + ps.length + ' vídeo(s)\n';
      ps.forEach(function (p, n) { t += '\n----------\n*' + (n + 1) + ') ' + p.ideia.titulo + '*\n' + corpoRoteiro(p); });
      t += '\nQualquer dúvida me chama!';
      ps.forEach(function (p) { if (p.status === 'planejado') p.status = 'enviado'; }); salvar();
    }
    abrirUrlWhats(b.whats, t); render();
  }
  function sequencia() {
    var feitos = {}; posts().forEach(function (p) { if (p.status === 'postado') feitos[p.data] = 1; });
    var d = hojeIso(), n = 0;
    if (!feitos[d]) d = somaDias(d, -1);
    while (feitos[d]) { n++; d = somaDias(d, -1); }
    return { n: n, hoje: !!feitos[hojeIso()] };
  }
  function ligarLeg(r) {
    $$('[data-leg]', r).forEach(function (el) { el.onclick = function (e) { e.stopPropagation(); var p = D.posts.find(function (x) { return x.id === el.dataset.leg; }); if (p) copiar(p.ideia.legenda || ''); }; });
  }
  function abrirWhats(p) {
    var b = equipe().find(function (e) { return e.id === p.barbeiro; });
    var num = b && b.whats ? b.whats.replace(/\D/g, '') : '';
    if (num && num.length <= 11) num = '55' + num;
    var url = 'https://wa.me/' + num + '?text=' + encodeURIComponent(textoRoteiro(p));
    if (p.status === 'planejado') { p.status = 'enviado'; salvar(); }
    window.open(url, '_blank');
    render();
  }

  // ---------- componentes ----------
  function cardPost(p, mostrarData) {
    var c = cat(p.ideia.cat), b = equipe().find(function (e) { return e.id === p.barbeiro; });
    return '<div class="card post" data-post="' + p.id + '"><div class="barra" style="background:' + c.cor + '"></div><div class="corpo">' +
      '<div class="titulo">' + esc(p.ideia.titulo) + '</div><div class="meta">' +
      (mostrarData ? '<span>' + dataCurta(p.data) + '</span>' : '') +
      (p.hora ? '<span>' + esc(p.hora) + '</span>' : '') +
      '<span class="chip" style="color:' + c.cor + '">' + esc(c.nome) + '</span>' +
      '<span class="chip st-' + p.status + '">' + statusNome(p.status) + '</span>' +
      (b ? '<span>com ' + esc(b.nome) + '</span>' : '') +
      '</div>' + (p.ideia.legenda && p.status !== 'postado' ? '<button class="leg-btn" data-leg="' + p.id + '">Copiar legenda</button>' : '') + '</div></div>';
  }
  function cardIdeia(i) {
    var c = cat(i.cat), fav = D.favoritas.indexOf(i.id) >= 0, u = usos(i.id);
    return '<div class="item" data-ideia="' + i.id + '"><span class="dot" style="background:' + c.cor + '"></span><div class="item-c">' +
      '<div class="titulo">' + esc(i.titulo) + (fav ? ' <span class="estrela">★</span>' : '') + '</div>' +
      '<div class="mini">' + esc(c.nome) + (i.duracao ? ' · ' + esc(i.duracao) : '') + (u ? ' · <span class="usada">já usada</span>' : '') + (i.propria ? ' · ' + (i.rascunho ? 'rascunho' : 'sua ideia') : '') + '</div></div></div>';
  }
  function cardMin(p) {
    var c = cat(p.ideia.cat), b = equipe().find(function (e) { return e.id === p.barbeiro; });
    return '<div class="item" data-post="' + p.id + '"><span class="dot" style="background:' + c.cor + '"></span><div class="item-c">' +
      '<div class="titulo">' + esc(p.ideia.titulo) + '</div><div class="mini"><span class="chip st-' + p.status + '">' + statusNome(p.status) + '</span>' + (b ? ' com ' + esc(b.nome) : '') + '</div></div></div>';
  }
  function blocoRoteiro(i) {
    var h = '<div class="roteiro">';
    if (i.anotacao) h += '<div class="rot-tit">' + (i.pauta ? 'Como fazer' : 'Sua anotação') + '</div><p>' + esc(i.anotacao).replace(/\n/g, '<br>') + '</p>';
    if (!i.pauta) h += '<div class="rot-tit">Texto da capa do reels</div><p class="capa-txt">' + esc(capaDe(i)) + '</p>';
    if (i.gancho) h += '<div class="rot-tit">Começo (3 primeiros segundos)</div><p>' + esc(i.gancho) + '</p>';
    if (i.cenas && i.cenas.length) h += '<div class="rot-tit">Cenas</div><ol>' + i.cenas.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ol>';
    if (i.fala) h += '<div class="rot-tit">Fala</div><p>' + esc(i.fala) + '</p>';
    if (i.legenda) h += '<div class="rot-tit">Legenda</div><p>' + esc(i.legenda) + '</p>';
    if (i.dica) h += '<div class="rot-tit">Dica de gravação</div><p>' + esc(i.dica) + '</p>';
    if (!i.pauta) { var P = padrao(); h += '<div class="rot-tit">Edição</div><p>' + esc(edicaoDe(i)) + '</p><div class="padrao-mini"><b>Padrão:</b> ' + esc(P.fonte.split('.')[0]) + ' · legenda de 2 a 4 palavras · ' + esc(P.cores.split('.')[0]) + ' · nome na tela "' + esc(nomeNaTela('Nome')) + '"</div>'; }
    if (i.busca) h += '<a class="btn insta" target="_blank" rel="noopener" href="https://www.instagram.com/explore/search/keyword/?q=' + encodeURIComponent(i.busca) + '">Ver exemplos no Instagram</a><div class="mini" style="text-align:center;margin-top:6px">Busca: ' + esc(i.busca) + '</div>';
    return h + '</div>';
  }

  // ---------- folha (modal) ----------
  function abrirFolha(html, depois) { abrirFolha0(html, depois); trocaTermos($('#folhaConteudo')); }
  function abrirFolha0(html, depois) {
    $('#folhaConteudo').innerHTML = html;
    $('#folha').scrollTop = 0;
    $('#folha').classList.add('aberto'); $('#fundoFolha').classList.add('aberto');
    if (depois) depois($('#folhaConteudo'));
  }
  function fecharFolha() { $('#folha').classList.remove('aberto'); $('#fundoFolha').classList.remove('aberto'); }
  $('#fundoFolha').onclick = fecharFolha; $('#btnFechar').onclick = fecharFolha;

  function folhaPost(id) {
    var p = D.posts.find(function (x) { return x.id === id; }); if (!p) return;
    var c = cat(p.ideia.cat);
    var opBarb = '<option value="">Escolher barbeiro…</option>' + equipe().map(function (e) { return '<option value="' + e.id + '"' + (e.id === p.barbeiro ? ' selected' : '') + '>' + esc(e.nome) + (e.rosto ? '' : ' (sem rosto)') + '</option>'; }).join('');
    abrirFolha(
      '<span class="chip" style="color:' + c.cor + '">' + esc(c.nome) + '</span>' +
      '<h2>' + esc(p.ideia.titulo) + '</h2><div class="sub">Post de ' + dataBonita(p.data) + (p.hora ? ' às ' + esc(p.hora) : '') + ' · ' + esc(p.ideia.duracao || '') + '</div>' +
      '<div class="rot-tit">Status</div><div class="status-sel">' + STATUS.map(function (s) { return '<button data-st="' + s[0] + '" class="st-' + s[0] + (p.status === s[0] ? ' ativo' : '') + '">' + s[1] + '</button>'; }).join('') + '</div>' +
      '<label>Barbeiro que vai gravar</label><select id="fBarb">' + opBarb + '</select>' +
      (equipe().length ? '' : '<div class="sub" style="margin-top:6px">Cadastre a equipe em Ajustes pra mandar direto no WhatsApp de cada um.</div>') +
      '<div class="linha-btns"><div style="flex:1"><label>Dia da gravação</label><input type="date" id="fGravData" value="' + (p.dataGravacao || p.data) + '"></div><div style="flex:1"><label>Hora</label><input type="time" id="fGravHora" value="' + (p.horaGravacao || '') + '"></div></div>' +
      '<button class="btn whats" id="fWhats">Mandar roteiro no WhatsApp</button>' +
      '<button class="btn ouro" id="fGravar">Modo gravação (cenas e teleprompter)</button>' +
      '<button class="btn" id="fEditor">Mandar pra edição no WhatsApp</button>' +
      blocoRoteiro(p.ideia) +
      '<label>Observação pro barbeiro</label><textarea id="fNotas" placeholder="Ex.: chegar 10 min antes, usar camisa preta">' + esc(p.notas) + '</textarea>' +
      '<div class="linha-btns"><button class="btn" id="fLeg">Copiar legenda</button><button class="btn" id="fRot">Copiar roteiro</button></div>' +
      '<div class="linha-btns"><button class="btn" id="fTrocar">Trocar ideia</button><button class="btn" id="fEditar">Editar roteiro</button></div>' +
      '<div class="linha-btns"><div style="flex:1"><label>Dia do post</label><input type="date" id="fData" value="' + p.data + '"></div><div style="flex:1"><label>Hora do post</label><input type="time" id="fHora" value="' + esc(p.hora) + '"></div></div>' +
      '<button class="btn perigo" id="fExcluir">Excluir post</button>',
      function (r) {
        function guarda() { p.barbeiro = $('#fBarb', r).value; p.notas = $('#fNotas', r).value; p.dataGravacao = $('#fGravData', r).value; p.horaGravacao = $('#fGravHora', r).value; if ($('#fData', r).value) p.data = $('#fData', r).value; p.hora = $('#fHora', r).value; salvar(); render(); }
        $$('[data-st]', r).forEach(function (b) { b.onclick = function () { p.status = b.dataset.st; guarda(); folhaPost(id); }; });
        ['#fBarb', '#fNotas', '#fGravData', '#fGravHora', '#fData', '#fHora'].forEach(function (s) { $(s, r).onchange = guarda; });
        $('#fWhats', r).onclick = function () { guarda(); abrirWhats(p); folhaPost(id); };
        $('#fLeg', r).onclick = function () { copiar(p.ideia.legenda || ''); };
        $('#fGravar', r).onclick = function () { guarda(); fecharFolha(); modoGravacao(p.ideia, p); };
        $('#fEditor', r).onclick = function () { guarda(); abrirUrlWhats(padrao().whatsEditor, textoEditor(p)); };
        $('#fRot', r).onclick = function () { guarda(); copiar(textoRoteiro(p)); };
        $('#fTrocar', r).onclick = function () {
          var nova = sugerir(p.ideia.cat, [p.ideia.origem]); if (!nova) return;
          p.ideia = copiaIdeia(nova); salvar(); render(); folhaPost(id); aviso('Trocada por outra ideia');
        };
        $('#fEditar', r).onclick = function () { guarda(); folhaEditar(p.ideia, function () { salvar(); render(); folhaPost(id); }); };
        $('#fExcluir', r).onclick = function () { if (confirm('Excluir este post?')) { D.posts = D.posts.filter(function (x) { return x.id !== id; }); salvar(); fecharFolha(); render(); } };
      });
  }

  function folhaIdeia(id) {
    var i = acharIdeia(id); if (!i) return;
    var c = cat(i.cat), fav = D.favoritas.indexOf(id) >= 0;
    abrirFolha(
      '<span class="chip" style="color:' + c.cor + '">' + esc(c.nome) + '</span>' +
      '<h2>' + esc(i.titulo) + '</h2><div class="sub">' + esc(i.duracao || '') + (i.rosto === false ? ' · dá pra gravar sem rosto' : '') + '</div>' +
      '<div class="card zap-box"><label style="margin-top:0">Barbeiro que vai gravar</label><select id="iBarb"><option value="">Escolher depois no WhatsApp</option>' + equipe().map(function (e) { var st = statsBarb(e.id); return { e: e, n: st.feitos + st.pendentes, r: combina(e, i) }; }).sort(function (a, b) { return (b.r - a.r) || (a.n - b.n); }).map(function (x) { return '<option value="' + x.e.id + '">' + (x.r ? '★ ' : '') + esc(x.e.nome) + ' (' + x.n + ' vídeo' + (x.n === 1 ? '' : 's') + ')' + (x.r ? ' · especialista' : '') + '</option>'; }).join('') + '</select>' +
      '<button class="btn whats" id="iZap">Mandar roteiro no WhatsApp</button><div class="sub" style="margin:6px 0 0">O vídeo vai pro Quadro como "Roteiro enviado".</div></div>' +
      blocoRoteiro(i) +
      '<div class="linha-btns"><div style="flex:1"><label>Postar no dia</label><input type="date" id="iData" value="' + hojeIso() + '"></div><div style="flex:1"><label>Hora</label><input type="time" id="iHora" value="18:00"></div></div>' +
      '<button class="btn ouro" id="iAgendar">Colocar no calendário</button>' +
      '<button class="btn" id="iQuadro">Só colocar no quadro (sem data)</button>' +
      '<button class="btn" id="iGravar">Modo gravação</button>' +
      '<div class="linha-btns"><button class="btn" id="iFav">' + (fav ? 'Tirar dos favoritos' : 'Favoritar') + '</button><button class="btn" id="iLeg">Copiar legenda</button></div>' +
      (i.propria ? '<div class="linha-btns"><button class="btn" id="iEdit">' + (i.rascunho ? 'Completar roteiro' : 'Editar') + '</button><button class="btn perigo" id="iDel">Apagar ideia</button></div>' : '<button class="btn perigo" id="iEsconder">Não gostei, esconder</button>'),
      function (r) {
        $('#iAgendar', r).onclick = function () {
          var p = criarPost($('#iData', r).value || hojeIso(), i, $('#iHora', r).value); salvar(); render(); aviso('Colocado no calendário'); folhaPost(p.id);
        };
        $('#iZap', r).onclick = function () {
          var p = criarPost('', i, '', { barbeiro: $('#iBarb', r).value, status: 'enviado' }); salvar();
          var b = equipe().find(function (e) { return e.id === p.barbeiro; });
          abrirUrlWhats(b && b.whats, textoRoteiro(p)); render(); aviso('Roteiro enviado. Tá no Quadro.'); folhaPost(p.id);
        };
        $('#iQuadro', r).onclick = function () {
          var p = criarPost('', i, ''); salvar(); render(); aviso('Foi pro quadro, em Planejado'); folhaPost(p.id);
        };
        $('#iFav', r).onclick = function () { if (fav) D.favoritas.splice(D.favoritas.indexOf(id), 1); else D.favoritas.push(id); salvar(); render(); folhaIdeia(id); };
        $('#iLeg', r).onclick = function () { copiar(i.legenda || ''); };
        $('#iGravar', r).onclick = function () { fecharFolha(); modoGravacao(i, null); };
        if ($('#iEsconder', r)) $('#iEsconder', r).onclick = function () { D.escondidas.push(id); salvar(); fecharFolha(); render(); aviso('Ideia escondida. Dá pra voltar em Ajustes.'); };
        if ($('#iEdit', r)) $('#iEdit', r).onclick = function () { folhaEditar(i, function () { salvar(); render(); folhaIdeia(id); }); };
        if ($('#iDel', r)) $('#iDel', r).onclick = function () { if (confirm('Apagar esta ideia?')) { D.ideiasProprias = D.ideiasProprias.filter(function (x) { return x.id !== id; }); salvar(); fecharFolha(); render(); } };
      });
  }

  function folhaEditar(i, pronto) {
    var ops = Object.keys(window.CATEGORIAS).map(function (k) { return '<option value="' + k + '"' + (i.cat === k ? ' selected' : '') + '>' + window.CATEGORIAS[k].nome + '</option>'; }).join('');
    abrirFolha(
      '<h2>' + (i.titulo ? 'Editar roteiro' : 'Nova ideia') + '</h2>' +
      '<label>Título</label><input id="eTit" value="' + esc(i.titulo) + '" placeholder="Ex.: Corte do jogador da semana">' +
      '<label>Tipo</label><select id="eCat">' + ops + '</select>' +
      '<div class="linha-btns"><div style="flex:1"><label>Duração</label><input id="eDur" value="' + esc(i.duracao || '15 a 30s') + '"></div><div style="flex:1"><label>Aparece rosto?</label><select id="eRosto"><option value="1">Sim</option><option value="0"' + (i.rosto === false ? ' selected' : '') + '>Não, só mãos</option></select></div></div>' +
      '<label>Começo (o que prende nos 3 primeiros segundos)</label><textarea id="eGan">' + esc(i.gancho) + '</textarea>' +
      '<label>Cenas (uma por linha)</label><textarea id="eCenas" style="min-height:130px">' + esc((i.cenas || []).join('\n')) + '</textarea>' +
      '<label>O que o barbeiro fala</label><textarea id="eFala">' + esc(i.fala) + '</textarea>' +
      '<label>Legenda</label><textarea id="eLeg">' + esc(i.legenda) + '</textarea>' +
      '<label>Dica de gravação</label><textarea id="eDica">' + esc(i.dica) + '</textarea>' +
      '<button class="btn ouro" id="eSalvar">Salvar</button><button class="btn" id="eCancelar">Cancelar</button>',
      function (r) {
        $('#eCancelar', r).onclick = function () { pronto ? pronto() : fecharFolha(); };
        $('#eSalvar', r).onclick = function () {
          var t = $('#eTit', r).value.trim(); if (!t) { aviso('Coloque um título'); return; }
          i.titulo = t; i.cat = $('#eCat', r).value; i.duracao = $('#eDur', r).value; i.rosto = $('#eRosto', r).value === '1';
          i.gancho = $('#eGan', r).value; i.cenas = $('#eCenas', r).value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
          i.fala = $('#eFala', r).value; i.legenda = $('#eLeg', r).value; i.dica = $('#eDica', r).value; i.mexido = 1;
          if (i.rascunho && (i.gancho.trim() || i.cenas.length || i.fala.trim())) delete i.rascunho;
          if (pronto) pronto(); else fecharFolha();
        };
      });
  }

  function folhaDia(dia) {
    var lista = postsDoDia(dia), evs = eventos().filter(function (e) { return e.data === dia; });
    abrirFolha('<h2>' + dataBonita(dia) + '</h2>' +
      evs.map(function (e) { return '<div class="card"><b>' + esc(e.nome) + '</b><div class="meta">' + esc(e.tipo) + (e.hora ? ' · ' + esc(e.hora) : '') + '</div></div>'; }).join('') +
      (lista.length ? lista.map(function (p) { return cardPost(p); }).join('') : '<div class="vazio">Nenhum post neste dia.</div>') +
      '<button class="btn ouro" id="dSug">Completar com ideias prontas (' + (cli().postsPorDia || 2) + ' por dia)</button>' +
      '<button class="btn" id="dEsc">Escolher uma ideia do banco</button>',
      function (r) {
        $$('[data-post]', r).forEach(function (el) { el.onclick = function () { folhaPost(el.dataset.post); }; });
        ligarLeg(r);
        $('#dSug', r).onclick = function () { var n = preencherDias(dia, 1); render(); aviso(n ? n + ' post(s) sugerido(s)' : 'O dia já está completo'); folhaDia(dia); };
        $('#dEsc', r).onclick = function () { fecharFolha(); filtroIdeia.diaAlvo = dia; ir('ideias'); aviso('Escolha uma ideia pra ' + dataCurta(dia)); };
      });
  }

  function folhaEvento(ev) {
    var novo = !ev; ev = ev || { id: uid(), cliente: D.clienteAtual, nome: '', tipo: TIPOS_EVENTO[0], data: somaDias(hojeIso(), 10), hora: '', local: '', notas: '' };
    abrirFolha('<h2>' + (novo ? 'Novo evento' : esc(ev.nome)) + '</h2>' +
      '<label>Nome do evento</label><input id="vNome" value="' + esc(ev.nome) + '" placeholder="Ex.: Festival de Prêmios Inova">' +
      '<label>Tipo</label><select id="vTipo">' + TIPOS_EVENTO.map(function (t) { return '<option' + (t === ev.tipo ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select>' +
      '<div class="linha-btns"><div style="flex:1"><label>Data</label><input type="date" id="vData" value="' + ev.data + '"></div><div style="flex:1"><label>Hora</label><input type="time" id="vHora" value="' + esc(ev.hora) + '"></div></div>' +
      '<label>O que precisa gravar / observações</label><textarea id="vNotas" placeholder="Ex.: gravar entrega dos prêmios, entrevistar ganhadores">' + esc(ev.notas) + '</textarea>' +
      (novo ? '<label style="display:flex;gap:10px;align-items:center;color:var(--tinta)"><input type="checkbox" id="vPauta" checked style="width:22px;height:22px;margin:0"> Criar posts automáticos (anúncio, contagem, cobertura, resumo e depoimentos)</label>' : '') +
      '<button class="btn ouro" id="vSalvar">Salvar evento</button>' +
      (novo ? '' : '<button class="btn perigo" id="vDel">Excluir evento</button>'),
      function (r) {
        $('#vSalvar', r).onclick = function () {
          ev.nome = $('#vNome', r).value.trim(); if (!ev.nome) { aviso('Coloque o nome do evento'); return; }
          ev.tipo = $('#vTipo', r).value; ev.data = $('#vData', r).value; ev.hora = $('#vHora', r).value; ev.notas = $('#vNotas', r).value;
          var n = 0;
          if (novo) {
            D.eventos.push(ev);
            if ($('#vPauta', r).checked) {
              window.PAUTA_EVENTO.forEach(function (m) {
                var dia = somaDias(ev.data, m.dias);
                if (dia < hojeIso()) return;
                function tr(s) { return String(s).split('{evento}').join(ev.nome).split('{data}').join(dataCurta(ev.data)); }
                var ideia = { id: 'evt', cat: 'evento', titulo: tr(m.titulo), duracao: '15 a 30s', rosto: true, gancho: tr(m.gancho), cenas: m.cenas.map(tr), fala: tr(m.fala), legenda: tr(m.legenda), dica: tr(m.dica) };
                criarPost(dia, ideia, m.dias === 0 ? (ev.hora || '19:00') : '12:00', { evento: ev.id, notas: m.dias === 0 ? ev.notas : '' });
                n++;
              });
            }
          }
          salvar(); fecharFolha(); render(); aviso(novo ? 'Evento salvo' + (n ? ' + ' + n + ' posts no calendário' : '') : 'Evento atualizado');
        };
        if ($('#vDel', r)) $('#vDel', r).onclick = function () {
          if (!confirm('Excluir o evento e os posts ligados a ele que ainda não foram postados?')) return;
          D.eventos = D.eventos.filter(function (x) { return x.id !== ev.id; });
          D.posts = D.posts.filter(function (p) { return !(p.evento === ev.id && p.status !== 'postado'); });
          salvar(); fecharFolha(); render();
        };
      });
  }

  function folhaMembro(m) {
    var novo = !m; m = m || { id: uid(), cliente: D.clienteAtual, nome: '', whats: '', rosto: true, especialidade: '' };
    abrirFolha('<h2>' + (novo ? 'Novo barbeiro' : esc(m.nome)) + '</h2>' +
      '<label>Nome</label><input id="mNome" value="' + esc(m.nome) + '">' +
      '<label>WhatsApp (com DDD)</label><input id="mWhats" inputmode="tel" value="' + esc(m.whats) + '" placeholder="61 99999-9999">' +
      '<label>Especialidade</label><input id="mEsp" value="' + esc(m.especialidade) + '" placeholder="Ex.: degradê, barba, freestyle">' +
      '<label>Topa aparecer o rosto nos vídeos?</label><select id="mRosto"><option value="1">Sim</option><option value="0"' + (m.rosto ? '' : ' selected') + '>Não, só mãos</option></select>' +
      '<button class="btn ouro" id="mSalvar">Salvar</button>' +
      (novo ? '' : (function () {
        var st = statsBarb(m.id), l = posts().filter(function (p) { return p.barbeiro === m.id; }).sort(function (a, b) { return (b.dataGravacao || b.data || '').localeCompare(a.dataGravacao || a.data || ''); });
        return '<h3>Vídeos com ' + esc(m.nome) + '</h3><div class="resumo"><div class="card"><b>' + st.feitos + '</b><span>gravados</span></div><div class="card"><b>' + st.postados + '</b><span>postados</span></div><div class="card"><b>' + st.pendentes + '</b><span>pra gravar</span></div></div>' +
          (st.ultimo ? '<div class="sub">Último vídeo gravado: ' + dataBonita(st.ultimo) + '</div>' : '') +
          '<button class="btn" id="mFeito">+ Registrar vídeo que ele já fez</button>' +
          (l.length ? l.map(function (p) { return cardPost(p, true); }).join('') : '<div class="card vazio">Nenhum vídeo ainda.</div>') +
          '<button class="btn perigo" id="mDel">Remover barbeiro</button>';
      })()),
      function (r) {
        $('#mSalvar', r).onclick = function () {
          m.nome = $('#mNome', r).value.trim(); if (!m.nome) { aviso('Coloque o nome'); return; }
          m.whats = $('#mWhats', r).value; m.especialidade = $('#mEsp', r).value; m.rosto = $('#mRosto', r).value === '1';
          if (novo) D.equipe.push(m); salvar(); fecharFolha(); render();
        };
        if ($('#mFeito', r)) $('#mFeito', r).onclick = function () { folhaVideoFeito(m); };
        $$('[data-post]', r).forEach(function (el) { el.onclick = function () { folhaPost(el.dataset.post); }; });
        ligarLeg(r);
        if ($('#mDel', r)) $('#mDel', r).onclick = function () { D.equipe = D.equipe.filter(function (x) { return x.id !== m.id; }); salvar(); fecharFolha(); render(); };
      });
  }

  // ---------- telas ----------
  var telaAtual = 'painel', diaSel = '', verMes = false, mesVisto = new Date(), filtroIdeia = { cat: '', busca: '', diaAlvo: '' };

  var verCal = false, verBarb = false, ideiaLimite = 25;
  function telaPainel() { return verCal ? '<button class="link voltar" id="voltaHoje">‹ Voltar pra Hoje</button>' + telaCalendario() : telaHoje(); }
  function telaHoje() {
    var h = hojeIso(); diaSel = h;
    var ACAO = { planejado: 'Mandar o roteiro', enviado: 'Gravar', gravado: 'Editar', editado: 'Postar' };
    var foco = posts().filter(function (p) { return p.status !== 'postado' && (!p.data || p.data >= somaDias(h, -2)); })
      .sort(function (x, y) { return ((x.data || '9999') + (x.hora || '')).localeCompare((y.data || '9999') + (y.hora || '')); })[0];
    var html = '<div class="hoje-tit"><span>Hoje</span><b>' + dataBonita(h) + '</b></div>';
    if (foco) html += '<div class="foco-min"><div class="mini">Próximo passo</div><div class="foco-acao">' + ACAO[foco.status] + '</div><div class="titulo">' + esc(foco.ideia.titulo) + '</div>' +
      '<div class="linha-btns">' + (foco.status === 'enviado' ? '<button class="btn" id="hGravar" data-foco="' + foco.id + '">Ler roteiro</button>' : '<button class="btn" data-post="' + foco.id + '">Abrir</button>') + '<button class="btn ouro" id="hFeito" data-foco="' + foco.id + '">Feito</button></div></div>';
    var hoje = postsDoDia(h);
    html += '<h3>Postar hoje</h3>' + (hoje.length ? hoje.map(cardMin).join('') : '<button class="vazio-btn" id="pEsc">+ Escolher o vídeo de hoje</button>');
    html += '<h3>Próximos dias</h3><div class="lista-sem">';
    for (var k = 1; k <= 6; k++) {
      var d = somaDias(h, k), lp = postsDoDia(d), dd = deIso(d);
      html += lp.length
        ? '<div class="sem-linha" data-post="' + lp[0].id + '"><span class="sd">' + SEMANA[dd.getDay()] + ' ' + dd.getDate() + '</span><span class="stt">' + esc(lp[0].ideia.titulo) + (lp.length > 1 ? ' +' + (lp.length - 1) : '') + '</span><i class="pt st-' + lp[0].status + '"></i></div>'
        : '<div class="sem-linha vazio-l" data-alvo="' + d + '"><span class="sd">' + SEMANA[dd.getDay()] + ' ' + dd.getDate() + '</span><span class="stt">+ escolher</span></div>';
    }
    return html + '</div><button class="link" id="verCal">Ver calendário do mês</button>';
  }
  function telaCalendario() {
    var h = hojeIso(), meta = cli().postsPorDia || 2;
    if (!diaSel) diaSel = h;
    var a = mesVisto.getFullYear(), m = mesVisto.getMonth(), primeiro = new Date(a, m, 1), ini = new Date(a, m, 1 - primeiro.getDay());
    var ACAO = { planejado: 'Mandar o roteiro pro barbeiro', enviado: 'Gravar', gravado: 'Editar o vídeo', editado: 'Postar' };
    var foco = posts().filter(function (p) { return p.status !== 'postado' && p.data >= somaDias(h, -2); })
      .sort(function (x, y) { return (x.data + (x.hora || '')).localeCompare(y.data + (y.hora || '')); })[0];
    var html = '', focoHtml = '';
    if (foco) {
      focoHtml += '<div class="card foco"><div class="rot-tit" style="margin-top:0">Sua próxima tarefa</div>' +
        '<div class="foco-acao">' + ACAO[foco.status] + '</div><div class="titulo">' + esc(foco.ideia.titulo) + '</div>' +
        '<div class="meta"><span>Post de ' + dataCurta(foco.data) + (foco.hora ? ' às ' + esc(foco.hora) : '') + '</span></div>' +
        '<div class="linha-btns">' + (foco.status === 'enviado' ? '<button class="btn" id="hGravar" data-foco="' + foco.id + '">Modo gravação</button>' : '<button class="btn" data-post="' + foco.id + '">Abrir roteiro</button>') + '<button class="btn ouro" id="hFeito" data-foco="' + foco.id + '">Feito</button></div>' +
        (foco.status === 'editado' && foco.ideia.legenda ? '<button class="btn" data-leg="' + foco.id + '">Copiar legenda pra postar</button>' : '') + '</div>';
    }
    var celula = function (d, s, fora) {
      var lp = postsDoDia(s), ev = eventos().some(function (e) { return e.data === s; });
      return '<div class="dia' + (fora ? ' fora' : '') + (s === h ? ' hoje' : '') + (s === diaSel ? ' sel' : '') + '" data-dia="' + s + '"><span>' + d.getDate() + '</span>' +
        '<div class="pts">' + lp.map(function (p) { return '<i class="pt" style="background:' + (p.status === 'postado' ? 'var(--ok)' : cat(p.ideia.cat).cor) + '"></i>'; }).join('') + '</div>' +
        (ev ? '<i class="ev"></i>' : '') + '</div>';
    };
    var seta = function (id, rot, path) { return '<button class="seta" id="' + id + '" aria-label="' + rot + '"><svg viewBox="0 0 24 24"><path d="' + path + '"/></svg></button>'; };
    var cab = SEMANA.map(function (s) { return '<div class="sem">' + s + '</div>'; }).join('');
    if (verMes) {
      html += '<div class="card cal-card"><div class="cal-topo">' + seta('cAnt', 'Mês anterior', 'M15 6l-6 6 6 6') + '<div class="mes">' + MESES[m] + ' ' + a + '</div>' + seta('cProx', 'Próximo mês', 'M9 6l6 6-6 6') + '</div><div class="cal" id="calArrasta" data-modo="mes">' + cab;
      for (var k = 0; k < 42; k++) {
        var d = new Date(ini); d.setDate(ini.getDate() + k);
        if (k >= 35 && d.getMonth() !== m) break;
        html += celula(d, iso(d), d.getMonth() !== m);
      }
    } else {
      var ws = somaDias(diaSel, -deIso(diaSel).getDay()), dSel = deIso(diaSel);
      html += '<div class="card cal-card"><div class="cal-topo">' + seta('wAnt', 'Semana anterior', 'M15 6l-6 6 6 6') + '<div class="mes">' + MESES[dSel.getMonth()] + ' ' + dSel.getFullYear() + '</div>' + seta('wProx', 'Próxima semana', 'M9 6l6 6-6 6') + '</div><div class="cal faixa" id="calArrasta" data-modo="semana">' + cab;
      for (var j = 0; j < 7; j++) { var sj = somaDias(ws, j); html += celula(deIso(sj), sj, false); }
    }
    html += '</div><div class="legenda-cal"><span><i style="background:var(--ok)"></i>postado</span><span><i style="background:#b9c4c1"></i>a fazer (cor = tipo)</span><span><i class="ev"></i>evento</span></div>' +
      '<div class="cal-acoes">' + (diaSel !== h ? '<button class="link" id="cHoje">Voltar pra hoje</button>' : '<span class="sub" style="margin:0;font-size:12px">Arraste pro lado pra mudar ' + (verMes ? 'o mês' : 'a semana') + '</span>') +
      '<button class="link" id="cModo">' + (verMes ? 'Ver só a semana' : 'Ver mês inteiro') + '</button></div></div>';
    html += focoHtml;
    var lista = postsDoDia(diaSel), evs = eventos().filter(function (e) { return e.data === diaSel; });
    html += '<div class="dia-tit"><b>' + (diaSel === h ? 'Hoje, ' : '') + dataBonita(diaSel) + '</b><span class="sub" style="margin:0">' + lista.length + '/' + meta + ' posts</span></div>' +
      evs.map(function (e) { return '<div class="card post" data-evento="' + e.id + '"><div class="barra" style="background:var(--ouro)"></div><div class="corpo"><div class="titulo">' + esc(e.nome) + '</div><div class="meta"><span class="chip">' + esc(e.tipo) + '</span>' + (e.hora ? '<span>' + esc(e.hora) + '</span>' : '') + '</div></div></div>'; }).join('') +
      (lista.length ? lista.map(function (p) { return cardPost(p); }).join('') : '<div class="card vazio">Nenhum post neste dia.</div>') +
      '<div class="linha-btns">' + (lista.length < meta ? '<button class="btn ouro" id="pDia">Completar com ideias prontas</button>' : '') + '<button class="btn" id="pEsc">Escolher do banco</button></div>';
    var semanaFim = somaDias(h, 6);
    var daSemana = posts().filter(function (p) { return p.data >= h && p.data <= semanaFim; });
    var postados = daSemana.filter(function (p) { return p.status === 'postado'; }).length;
    var aGravar = posts().filter(function (p) { return p.data >= h && (p.status === 'planejado' || p.status === 'enviado'); }).length;
    var sq = sequencia();
    html += '<div class="card seq"><b>' + sq.n + '</b><div><div class="titulo">' + (sq.n === 1 ? 'dia seguido postando' : 'dias seguidos postando') + '</div><div class="sub" style="margin:2px 0 0">' +
      (sq.n === 0 ? 'Marque um post como Postado pra começar a sequência.' : sq.hoje ? 'Hoje já tá garantido. Boa!' : 'Posta hoje pra não perder a sequência.') + '</div></div></div>';
    html += '<h3>Planejamento</h3><div class="resumo"><div class="card"><b>' + daSemana.length + '</b><span>posts na semana</span></div><div class="card"><b>' + aGravar + '</b><span>pra gravar</span></div><div class="card"><b>' + postados + '</b><span>postados</span></div></div>' +
      '<div class="linha-btns"><button class="btn" id="hSemana">Montar os próximos 7 dias</button><button class="btn" id="cMes">Completar o mês</button></div>' +
      '<button class="btn whats" id="hBarb">Mandar roteiros da semana pros barbeiros</button>';
    var pend = posts().filter(function (p) { return p.data >= h && p.status === 'planejado' && !p.barbeiro; }).length;
    if (pend) html += '<div class="sub" style="margin-top:12px">' + pend + ' roteiro(s) ainda sem barbeiro definido.</div>';
    return html;
  }

  function telaIdeias() {
    var lista = todasIdeias();
    if (filtroIdeia.cat === 'fav') lista = lista.filter(function (i) { return D.favoritas.indexOf(i.id) >= 0; });
    else if (filtroIdeia.cat === 'minhas') lista = lista.filter(function (i) { return i.propria; });
    else if (filtroIdeia.cat === 'semrosto') lista = lista.filter(function (i) { return i.rosto === false; });
    else if (filtroIdeia.cat === 'novas') lista = lista.filter(function (i) { return !usos(i.id); });
    else if (filtroIdeia.cat === 'didat') {
      lista = lista.filter(function (i) { return ['didatico', 'servico', 'dicas'].indexOf(i.cat) >= 0; });
      var sb = filtroIdeia.sub || '';
      if (sb === 'corte') lista = lista.filter(function (i) { return i.cat === 'didatico' && !/barba/i.test(i.titulo); });
      else if (sb === 'barba') lista = lista.filter(function (i) { return /barba|barbo/i.test(i.titulo); });
      else if (sb === 'trat') lista = lista.filter(function (i) { return i.cat === 'servico' && !/^Dica rápida/i.test(i.titulo); });
      else if (sb === 'rapida') lista = lista.filter(function (i) { return /^Dica rápida/i.test(i.titulo); });
      else if (sb === 'cliente') lista = lista.filter(function (i) { return i.cat === 'dicas'; });
    }
    else if (filtroIdeia.cat) lista = lista.filter(function (i) { return i.cat === filtroIdeia.cat; });
    if (filtroIdeia.busca) { var b = filtroIdeia.busca.toLowerCase(); lista = lista.filter(function (i) { return (i.titulo + ' ' + i.gancho + ' ' + i.fala).toLowerCase().indexOf(b) >= 0; }); }
    var tot = lista.length; lista = lista.slice(0, ideiaLimite);
    var chips = (ehMulher() ? [['', 'Todas'], ['m_viral', 'Instagram'], ['m_dica', 'Dica rápida'], ['m_cabelo', 'Cabelo'], ['m_unhas', 'Unhas'], ['m_olhar', 'Olhar'], ['m_pele', 'Pele'], ['m_natal', 'Natal'], ['m_festival', 'Festival'], ['m_trend', 'Humor'], ['novas', 'Não usadas']]
      : [['', 'Todas'], ['viral', 'Instagram'], ['didat', 'Dicas'], ['festival', 'Festival'], ['natal', 'Natal'], ['trend', 'Trend'], ['novas', 'Não usadas']]).filter(function (c) { return !c[0] || c[0] === 'didat' || c[0] === 'novas' || window.CATEGORIAS[c[0]]; });
    var usadas = {}; todasIdeias().forEach(function (i) { usadas[i.cat] = 1; });
    var mais = [['fav', 'Favoritas'], ['minhas', 'Minhas ideias'], ['semrosto', 'Sem rosto']].concat(Object.keys(usadas).filter(function (k) { return k !== 'evento' && window.CATEGORIAS[k] && !chips.some(function (c) { return c[0] === k; }); }).map(function (k) { return [k, window.CATEGORIAS[k].nome]; }));
    var emMais = mais.some(function (c) { return c[0] === filtroIdeia.cat; });
    return (filtroIdeia.diaAlvo ? '<div class="alvo">Escolhendo pra <b>' + dataBonita(filtroIdeia.diaAlvo) + '</b> <button class="link" id="iCancelaAlvo">Cancelar</button></div>' : '') +
      '<input class="busca" id="iBusca" placeholder="Buscar ideia" value="' + esc(filtroIdeia.busca) + '">' +
      '<div class="filtros">' + chips.map(function (c) { return '<button data-cat="' + c[0] + '" class="' + (filtroIdeia.cat === c[0] ? 'ativo' : '') + '">' + c[1] + '</button>'; }).join('') +
      '<select id="iMais" class="mais-sel' + (emMais ? ' ativo' : '') + '"><option value="">Mais…</option>' + mais.map(function (c) { return '<option value="' + c[0] + '"' + (filtroIdeia.cat === c[0] ? ' selected' : '') + '>' + esc(c[1]) + '</option>'; }).join('') + '</select></div>' +
      (filtroIdeia.cat === 'didat' ? '<div class="filtros subf">' + [['', 'Tudo'], ['rapida', 'Dica rápida'], ['trat', 'Tratamento'], ['corte', 'Corte'], ['barba', 'Barba'], ['cliente', 'Pro cliente']].map(function (c) { return '<button data-sub="' + c[0] + '" class="' + ((filtroIdeia.sub || '') === c[0] ? 'ativo' : '') + '">' + c[1] + '</button>'; }).join('') + '</div>' : '') +
      (lista.length ? '<div class="lista-ideias">' + lista.map(cardIdeia).join('') + '</div>' : '<div class="vazio">Nenhuma ideia encontrada.</div>') +
      (tot > lista.length ? '<button class="btn" id="iMaisIdeias">Ver mais (' + (tot - lista.length) + ')</button>' : '') +
      '<button class="link" id="iNova">+ Cadastrar minha ideia</button>';
    var cats = [['', 'Todas'], ['didat', 'Didático (tudo)'], ['novas', 'Ainda não usadas'], ['fav', 'Favoritas'], ['minhas', 'Minhas ideias'], ['semrosto', 'Sem rosto']].concat(Object.keys(window.CATEGORIAS).filter(function (k) { return k !== 'evento'; }).map(function (k) { return [k, window.CATEGORIAS[k].nome]; }));
    return (filtroIdeia.diaAlvo ? '<div class="card" style="border-color:var(--ouro)">Escolhendo ideia para <b>' + dataBonita(filtroIdeia.diaAlvo) + '</b> <button class="btn peq" id="iCancelaAlvo" style="float:right">Cancelar</button></div>' : '') +
      '<h2>Banco de ideias</h2><div class="sub">' + todasIdeias().length + ' roteiros prontos pra seguir</div>' +
      '<input class="busca" id="iBusca" placeholder="Buscar (ex.: degradê, barba, curso)" value="' + esc(filtroIdeia.busca) + '">' +
      '<div class="filtros">' + cats.map(function (c) { return '<button data-cat="' + c[0] + '" class="' + (filtroIdeia.cat === c[0] ? 'ativo' : '') + '">' + c[1] + '</button>'; }).join('') + '</div>' +
      (filtroIdeia.cat === 'didat' ? '<div class="filtros subf">' + [['', 'Tudo'], ['rapida', 'Dica rápida'], ['trat', 'Tratamento'], ['corte', 'Corte'], ['barba', 'Barba'], ['cliente', 'Dicas pro cliente']].map(function (c) { return '<button data-sub="' + c[0] + '" class="' + ((filtroIdeia.sub || '') === c[0] ? 'ativo' : '') + '">' + c[1] + '</button>'; }).join('') + '</div>' : '') +
      '<div class="sub" style="margin:0 0 8px">' + lista.length + ' ideia(s) neste filtro</div>' +
      '<button class="btn ouro" id="iNova" style="margin:0 0 12px">Cadastrar minha ideia</button>' +
      (lista.length ? lista.map(cardIdeia).join('') : '<div class="vazio">Nenhuma ideia encontrada.</div>');
  }

  // ---------- quadro (kanban do processo do vídeo) ----------
  function telaQuadro() {
    var h = hojeIso(), corte = somaDias(h, -7);
    var cols = STATUS.map(function (s) {
      var l = posts().filter(function (p) { return p.status === s[0] && (s[0] !== 'postado' || (p.data && p.data >= corte)); })
        .sort(function (a, b) { return ((a.data || '9999') + (a.hora || '')).localeCompare((b.data || '9999') + (b.hora || '')); });
      return '<div class="kcol"><div class="khead st-' + s[0] + '">' + s[1] + ' <b>' + l.length + '</b></div>' +
        (l.length ? l.map(function (p) {
          var c = cat(p.ideia.cat), b = equipe().find(function (e) { return e.id === p.barbeiro; }), k = STATUS.findIndex(function (x) { return x[0] === p.status; });
          return '<div class="kcard" data-post="' + p.id + '" style="border-left-color:' + c.cor + '"><div class="titulo">' + esc(p.ideia.titulo) + '</div>' +
            '<div class="meta"><span>' + (p.data ? 'posta ' + dataCurta(p.data) : 'sem data') + '</span>' + (b ? '<span>com ' + esc(b.nome) + '</span>' : '') + '</div>' +
            '<div class="kmove">' + (k > 0 ? '<button data-mv="' + p.id + '" data-d="-1" aria-label="Voltar etapa">‹</button>' : '<span></span>') +
            (k < STATUS.length - 1 ? '<button data-mv="' + p.id + '" data-d="1">' + STATUS[k + 1][1] + ' ›</button>' : '') + '</div></div>';
        }).join('') : '<div class="kvazio">Nada aqui</div>') + '</div>';
    }).join('');
    return '' +
      '<div class="linha-btns" style="margin:0 0 12px"><button class="btn ouro" id="qLote">Dia de gravação</button><button class="btn" id="qIdeias">+ Ideia</button></div>' +
      '<div class="kboard">' + cols + '</div>' + '<button class="link" id="qBarb">' + (verBarb ? 'Esconder' : 'Ver') + ' vídeos por ' + prof() + '</button>' + (verBarb ? blocoBarbeiros() : '');
  }

  // ---------- stories: quadros fixos da semana ----------
  var STORIES = [
    { dow: 1, nome: 'Bom dia, Inova', oque: 'Abertura da semana: porta abrindo, café, bancada pronta, e os horários livres da semana.', ex: 'Bom dia! Semana começando na Inova. Ainda tem horário na terça e na quarta, é só clicar no link.', fig: 'Link de agendamento' },
    { dow: 2, nome: 'Dica do Barbeiro', oque: 'Um barbeiro dá 1 dica rápida (até 15 s) de cabelo ou barba.', ex: 'Dica de terça: não lava o cabelo com água muito quente, que resseca o fio e o corte perde a forma.', fig: 'Caixa de perguntas: "Manda sua dúvida"' },
    { dow: 3, nome: 'Qual você escolhe?', oque: 'Duas fotos de cortes ou barbas lado a lado e uma enquete.', ex: 'Degradê baixo ou degradê alto? Vota aí.', fig: 'Enquete' },
    { dow: 4, nome: 'Antes e Depois', oque: 'A transformação da semana: como chegou e como saiu.', ex: 'Olha como ele chegou… e como saiu. Transformação de quinta!', fig: 'Slider de emoji' },
    { dow: 5, nome: 'Sextou na Inova', oque: 'Correria de sexta e os horários livres para sábado.', ex: 'Sextou! Sábado ainda tem horário às [horários]. Garanta o seu.', fig: 'Link + contagem regressiva' },
    { dow: 6, nome: 'Bastidores do sábado', oque: 'Vídeos curtos da correria: equipe, clientes, música, movimento.', ex: 'Sábado é assim aqui na Inova.', fig: 'Música' },
    { dow: 0, nome: 'Melhores da semana', oque: 'Sequência com os melhores cortes da semana e um recado leve.', ex: 'Os cortes mais bonitos da semana. Segunda tem mais! Bom descanso.', fig: 'Quiz: "Qual foi o melhor?"' }
  ];
  function storiesLista() { return ehMulher() && window.STORIES_M ? window.STORIES_M : STORIES; }
  function bancoS() { return (ehMulher() ? window.STORY_BANCO_M : window.STORY_BANCO) || []; }
  var storySeg = '', storyAberto = '';
  function segundaDe(s) { var d = deIso(s); return somaDias(s, -((d.getDay() + 6) % 7)); }
  function storiesFeitos(seg) { if (!D.stories) D.stories = {}; var k = D.clienteAtual + '|' + seg; return D.stories[k] || (D.stories[k] = {}); }
  function telaStories() {
    var h = hojeIso(); if (!storySeg) storySeg = segundaDe(h);
    var feitos = storiesFeitos(storySeg), n = 0, abre = storyAberto || h;
    var linhas = [0, 1, 2, 3, 4, 5, 6].map(function (k) {
      var dia = somaDias(storySeg, k), dd = deIso(dia), q = storiesLista().find(function (x) { return x.dow === dd.getDay(); }), f = !!feitos[q.dow];
      if (f) n++;
      if (dia !== abre) return '<div class="sem-linha' + (f ? ' feito' : '') + (dia === h ? ' hoje' : '') + '" data-sab="' + dia + '"><span class="sd">' + SEMANA[dd.getDay()] + ' ' + dd.getDate() + '</span><span class="stt">' + esc(q.nome) + '</span><i class="ok-i">' + (f ? '✓' : '') + '</i></div>';
      return '<div class="story-ab' + (f ? ' feito' : '') + '"><div class="mini">' + dataBonita(dia) + (dia === h ? ' · hoje' : '') + '</div>' +
        '<div class="foco-acao">' + esc(q.nome) + '</div><p class="story-o">' + esc(q.oque) + '</p>' +
        '<div class="story-ex">"' + esc(q.ex) + '"</div><div class="mini" style="margin:6px 0 10px">Figurinha: ' + esc(q.fig) + '</div>' +
        '<div class="story-acoes"><button class="btn peq" data-scopia="' + q.dow + '">Copiar texto</button><label class="story-ok"><input type="checkbox" data-sok="' + q.dow + '"' + (f ? ' checked' : '') + '> Postado</label></div></div>';
    }).join('');
    var seta = function (id, rot, path) { return '<button class="seta" id="' + id + '" aria-label="' + rot + '"><svg viewBox="0 0 24 24"><path d="' + path + '"/></svg></button>'; };
    return '<div class="story-sem">' + seta('sAnt', 'Semana anterior', 'M15 6l-6 6 6 6') + '<div style="text-align:center"><b>' + dataCurta(storySeg) + ' a ' + dataCurta(somaDias(storySeg, 6)) + '</b><div class="mini">' + n + ' de 7 postados</div></div>' + seta('sProx', 'Próxima semana', 'M9 6l6 6-6 6') + '</div>' +
      (storySeg !== segundaDe(h) ? '<button class="link" id="sHoje">Voltar pra esta semana</button>' : '') + '<div class="lista-sem">' + linhas + '</div>' + bancoStories();
  }
  var storyTipo = '';
  function bancoStories() {
    var B = bancoS(); if (!B.length) return '';
    if (!storyTipo) storyTipo = B[0].tipo;
    var g = B.find(function (x) { return x.tipo === storyTipo; }) || B[0];
    return '<h3 id="bancoStories">Textos prontos</h3>' +
      '<div class="filtros">' + B.map(function (x) { return '<button data-stipo="' + esc(x.tipo) + '" class="' + (x.tipo === g.tipo ? 'ativo' : '') + '">' + esc(x.tipo) + '</button>'; }).join('') + '</div>' +
      g.textos.map(function (t, n) { return '<div class="card story-item"><span>' + esc(t) + '</span><div class="story-bts"><button class="btn peq" data-stxt="' + n + '">Copiar</button>' + (g.reels ? '<button class="btn peq" data-sreel="' + n + '">Virar reels</button>' : '') + '</div></div>'; }).join('');
  }

  function telaEventos() {
    var h = hojeIso(), lista = eventos().slice().sort(function (a, b) { return a.data.localeCompare(b.data); });
    var fut = lista.filter(function (e) { return e.data >= h; }), pas = lista.filter(function (e) { return e.data < h; }).reverse();
    function card(e) {
      var n = posts().filter(function (p) { return p.evento === e.id; }).length;
      return '<div class="card post" data-evento="' + e.id + '"><div class="barra" style="background:' + cat('evento').cor + '"></div><div class="corpo"><div class="titulo">' + esc(e.nome) + '</div><div class="meta"><span>' + dataBonita(e.data) + (e.hora ? ' · ' + esc(e.hora) : '') + '</span><span class="chip">' + esc(e.tipo) + '</span>' + (n ? '<span>' + n + ' posts</span>' : '') + '</div>' + (e.notas ? '<div class="sub" style="margin:6px 0 0">' + esc(e.notas) + '</div>' : '') + '</div></div>';
    }
    return '<button class="link voltar" id="voltaAjustes">‹ Ajustes</button><h2>Eventos</h2>' +
      '<button class="btn ouro" id="eNovo" style="margin-bottom:12px">Novo evento</button>' +
      '<h3>Próximos</h3>' + (fut.length ? fut.map(card).join('') : '<div class="card vazio">Nenhum evento marcado.</div>') +
      (pas.length ? '<h3>Já aconteceram</h3>' + pas.map(card).join('') : '');
  }

  function telaMais() {
    var c = cli();
    return '<h2>Ajustes</h2>' +
      '<h3>Cliente</h3><div class="card"><label style="margin-top:0">Trabalhando para</label><select id="mCli">' + D.clientes.map(function (x) { return '<option value="' + x.id + '"' + (x.id === c.id ? ' selected' : '') + '>' + esc(x.nome) + '</option>'; }).join('') + '</select>' +
      '<label>Nome deste cliente</label><input id="mCliNome" value="' + esc(c.nome) + '">' +
      '<label>Posts por dia</label><select id="mPpd">' + [1, 2, 3].map(function (n) { return '<option' + (n === (c.postsPorDia || 2) ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select>' +
      '<button class="btn" id="mNovoCli">Adicionar outro cliente</button></div>' +
      '<button class="btn" id="mEventos">Eventos (festival, cursos, workshops)</button>' +
      '<h3>Padrão de edição</h3><div class="card"><div class="sub" style="margin:0 0 6px">Vale pra todos os vídeos ' + (ehMulher() ? 'do Inova Mulher' : 'da barbearia') + '. Aparece em cada roteiro e vai junto quando você manda pra edição.</div>' +
      PADRAO_CAMPOS.map(function (c) { var v = padrao()[c[0]]; return '<label>' + c[1] + '</label>' + (c[0] === 'whatsEditor' || c[0] === 'nomeTela' ? '<input data-pad="' + c[0] + '" value="' + esc(v) + '" placeholder="' + esc(c[2]) + '">' : '<textarea data-pad="' + c[0] + '" rows="2">' + esc(v) + '</textarea>') + (c[0] === 'nomeTela' ? '<div class="mini">' + esc(c[2]) + '. Fica assim: ' + esc(nomeNaTela('Luckas')) + '</div>' : ''); }).join('') +
      '<div class="linha-btns"><button class="btn" id="padCopiar">Copiar padrão</button><button class="btn whats" id="padZap">Mandar pra edição</button></div><button class="btn peq" id="padVolta" style="margin-top:6px">Voltar ao padrão original</button></div>' +
      '<h3>Equipe (' + equipe().length + ')</h3>' + blocoBarbeiros() + equipe().map(function (e) { return '<div class="card dia-lista" data-membro="' + e.id + '"><span><b>' + esc(e.nome) + '</b>' + (e.especialidade ? ' · ' + esc(e.especialidade) : '') + '</span><span class="sub" style="margin:0">' + (function () { var st = statsBarb(e.id); return st.feitos + ' vídeo' + (st.feitos === 1 ? '' : 's') + (st.ultimo ? ' · último ' + dataCurta(st.ultimo) : ''); })() + ' · ' + (e.whats ? 'WhatsApp ok' : 'sem WhatsApp') + '</span>' + (function () { var n = pendentesDe(e.id).length; return '<button class="btn whats peq zap-b" data-zapb="' + e.id + '">' + (n ? 'Mandar ' + n + ' roteiro' + (n > 1 ? 's' : '') : 'WhatsApp') + '</button>'; })() + '</div>'; }).join('') +
      '<button class="btn ouro" id="mNovoMembro">Cadastrar ' + prof() + '</button>' +
      '<h3>Ideias escondidas</h3><div class="card">' + (D.escondidas.length ? D.escondidas.length + ' ideia(s) escondida(s). <button class="btn peq" id="mVoltar">Mostrar de novo</button>' : 'Nenhuma.') + '</div>' +
      '<h3>Salvo na nuvem</h3><div class="card"><div class="sub" style="margin:0 0 6px">Tudo que você faz é salvo sozinho na nuvem. Se trocar de celular, é só usar o seu código abaixo.</div>' +
      '<div class="rot-tit" style="margin-top:4px">Seu código</div><div class="codigo">' + esc(nuvem.codigo || '...') + '</div>' +
      '<div class="sub" id="nuvemStatus" style="margin:4px 0 8px">' + esc(textoNuvem()) + '</div>' +
      '<div class="sub" style="margin:0 0 6px">Guarde esse código num lugar seguro (manda pra você mesmo no WhatsApp). Quem tiver o código vê seus dados.</div>' +
      '<div class="linha-btns"><button class="btn" id="nCopiar">Copiar código</button><button class="btn" id="nAgora">Salvar agora</button></div>' +
      '<label>Usar em outro celular</label><input id="nCod" placeholder="Cole aqui o código do outro celular" autocapitalize="off" autocomplete="off">' +
      '<button class="btn" id="nPuxar">Puxar dados da nuvem</button></div>' +
      '<h3>Cópia em arquivo</h3><div class="card"><div class="sub" style="margin:0 0 6px">Se quiser, também dá pra baixar uma cópia em arquivo.</div>' +
      '<button class="btn" id="mExp">Baixar cópia</button><button class="btn" id="mImp">Restaurar cópia</button><input type="file" id="mArq" accept=".json,application/json" hidden></div>' +
      '<button class="btn perigo" id="mZerar" style="margin-top:18px">Apagar todos os posts deste cliente</button>' +
      '<div class="sub" style="text-align:center;margin-top:18px">Dica: no celular, toque em "Compartilhar" → "Adicionar à Tela de Início" pra usar como app.</div>';
  }


  // ---------- modo gravação (cenas + teleprompter) ----------
  var grav = { rodando: false, vel: 3, fonte: 30, raf: 0, lock: null, acc: 0 };
  try { var gs = JSON.parse(localStorage.getItem(CHAVE + '.grav')); if (gs) { grav.vel = gs.vel || 3; grav.fonte = gs.fonte || 30; } } catch (e) {}
  function textoPrompter(i) {
    var partes = [];
    if (i.gancho) partes.push(i.gancho);
    if (i.fala && !/^sem fala/i.test(i.fala.trim())) partes.push(i.fala);
    else if (i.cenas && i.cenas.length) partes.push(i.cenas.join('\n\n'));
    if (i.anotacao) partes.push(i.anotacao);
    return partes.join('\n\n') || 'Sem texto pra ler. Edite o roteiro e escreva a fala.';
  }
  function modoGravacao(i, p) {
    var ok = p ? (p.cenasOk = p.cenasOk || []) : [];
    var aba = (i.cenas && i.cenas.length) ? 'cenas' : 'prompter';
    var el = document.createElement('div'); el.className = 'grav'; document.body.appendChild(el);
    document.body.style.overflow = 'hidden';
    try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function (l) { grav.lock = l; }, function () {}); } catch (e) {}
    function guardaPref() { localStorage.setItem(CHAVE + '.grav', JSON.stringify({ vel: grav.vel, fonte: grav.fonte })); }
    function parar() { grav.rodando = false; cancelAnimationFrame(grav.raf); var b = $('#gPlay', el); if (b) b.textContent = 'Rolar'; }
    function rolar() {
      grav.rodando = true; grav.acc = 0; var b = $('#gPlay', el); if (b) b.textContent = 'Pausar';
      var ultimo = performance.now();
      function passo(agora) {
        if (!grav.rodando) return;
        var caixa = $('#gTexto', el); if (!caixa) return;
        grav.acc += (agora - ultimo) / 1000 * grav.vel * 16; ultimo = agora;
        var px = Math.floor(grav.acc);
        if (px) { caixa.scrollTop += px; grav.acc -= px; }
        if (caixa.scrollTop + caixa.clientHeight >= caixa.scrollHeight - 2) { parar(); return; }
        grav.raf = requestAnimationFrame(passo);
      }
      grav.raf = requestAnimationFrame(passo);
    }
    function fechar() {
      parar(); if (grav.lock) { try { grav.lock.release(); } catch (e) {} grav.lock = null; }
      el.remove(); document.body.style.overflow = '';
      if (p) { salvar(); render(); folhaPost(p.id); }
    }
    function desenha() {
      parar();
      var cenas = i.cenas || [], feitas = cenas.filter(function (c, n) { return ok.indexOf(n) >= 0; }).length;
      var topo = '<div class="grav-topo"><div class="grav-tit">' + esc(i.titulo) + '</div><button class="fechar" id="gFechar" aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
        '<div class="grav-abas"><button data-aba="cenas" class="' + (aba === 'cenas' ? 'ativo' : '') + '">Cenas ' + feitas + '/' + cenas.length + '</button><button data-aba="prompter" class="' + (aba === 'prompter' ? 'ativo' : '') + '">Teleprompter</button></div>';
      if (aba === 'cenas') {
        el.innerHTML = topo + '<div class="grav-corpo">' +
          (i.gancho ? '<div class="grav-gancho"><span>Começo (3 primeiros segundos)</span>' + esc(i.gancho) + '</div>' : '') +
          (cenas.length ? '<div class="grav-dica">Toque na cena quando ela estiver gravada.</div>' : '<div class="grav-dica">Esse roteiro não tem cenas. Use o teleprompter.</div>') +
          cenas.map(function (c, n) { var f = ok.indexOf(n) >= 0; return '<button class="grav-cena' + (f ? ' feita' : '') + '" data-cena="' + n + '"><i>' + (f ? '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>' : (n + 1)) + '</i><span>' + esc(c) + '</span></button>'; }).join('') +
          (p && cenas.length && feitas === cenas.length && ['planejado', 'enviado'].indexOf(p.status) >= 0 ? '<button class="btn ouro" id="gGravado">Tudo gravado! Marcar como Gravado</button>' : '') +
          (i.dica ? '<div class="grav-gancho" style="margin-top:14px"><span>Dica de gravação</span>' + esc(i.dica) + '</div>' : '') +
          '</div>';
      } else {
        el.innerHTML = topo + '<div class="grav-prompter" id="gTexto" style="font-size:' + grav.fonte + 'px"><div class="grav-espaco"></div>' + esc(textoPrompter(i)).replace(/\n/g, '<br>') + '<div class="grav-espaco"></div></div>' +
          '<div class="grav-ctrl"><button id="gMenosF" aria-label="Diminuir letra">A-</button><button id="gMaisF" aria-label="Aumentar letra">A+</button>' +
          '<button id="gPlay" class="play">Rolar</button>' +
          '<button id="gMenosV" aria-label="Mais devagar">-</button><span id="gVel">Vel. ' + grav.vel + '</span><button id="gMaisV" aria-label="Mais rápido">+</button></div>';
      }
      $('#gFechar', el).onclick = fechar;
      $$('[data-aba]', el).forEach(function (b) { b.onclick = function () { aba = b.dataset.aba; desenha(); }; });
      $$('[data-cena]', el).forEach(function (b) {
        b.onclick = function () {
          var n = +b.dataset.cena, k = ok.indexOf(n);
          if (k >= 0) ok.splice(k, 1); else { ok.push(n); if (navigator.vibrate) navigator.vibrate(15); }
          if (p) salvar(); desenha();
        };
      });
      var gg = $('#gGravado', el); if (gg) gg.onclick = function () { p.status = 'gravado'; salvar(); aviso('Boa! Agora é editar o vídeo.'); fechar(); };
      var tx = $('#gTexto', el); if (tx) tx.onclick = function () { grav.rodando ? parar() : rolar(); };
      var pl = $('#gPlay', el); if (pl) pl.onclick = function () { grav.rodando ? parar() : rolar(); };
      function fonte(dl) { grav.fonte = Math.max(20, Math.min(56, grav.fonte + dl)); tx.style.fontSize = grav.fonte + 'px'; guardaPref(); }
      function vel(dl) { grav.vel = Math.max(1, Math.min(10, grav.vel + dl)); $('#gVel', el).textContent = 'Vel. ' + grav.vel; guardaPref(); }
      if (tx) {
        $('#gMenosF', el).onclick = function () { fonte(-4); }; $('#gMaisF', el).onclick = function () { fonte(4); };
        $('#gMenosV', el).onclick = function () { vel(-1); }; $('#gMaisV', el).onclick = function () { vel(1); };
      }
    }
    desenha();
  }

  // ---------- anotar ideia rápida ----------
  function folhaRapida() {
    var catSel = '', dia = diaSel || hojeIso();
    var cs = Object.keys(window.CATEGORIAS).filter(function (k) { return k !== 'evento'; });
    abrirFolha(
      '<h2>Anotar ideia</h2><div class="sub">Escreve do jeito que vier. Depois você completa o roteiro com calma.</div>' +
      '<textarea id="rTexto" style="min-height:110px" placeholder="Ex.: cliente que pede o corte igual ao do pai, gravar a reação"></textarea>' +
      '<label>Tipo (opcional)</label><div class="chips-sel">' + cs.map(function (k) { return '<button data-rcat="' + k + '">' + esc(window.CATEGORIAS[k].nome) + '</button>'; }).join('') + '</div>' +
      '<button class="btn ouro" id="rSalvar">Salvar no banco de ideias</button>' +
      '<button class="btn" id="rDia">Salvar e colocar em ' + (dia === hojeIso() ? 'hoje' : dataCurta(dia)) + '</button>',
      function (r) {
        var t = $('#rTexto', r); setTimeout(function () { t.focus(); }, 50);
        $$('[data-rcat]', r).forEach(function (b) { b.onclick = function () { catSel = catSel === b.dataset.rcat ? '' : b.dataset.rcat; $$('[data-rcat]', r).forEach(function (x) { x.classList.toggle('ativo', x.dataset.rcat === catSel); }); }; });
        function criar() {
          var texto = t.value.trim(); if (!texto) { aviso('Escreve a ideia primeiro'); t.focus(); return null; }
          var linha = texto.split('\n')[0].trim(), titulo = linha.length > 70 ? linha.slice(0, 67).trim() + '...' : linha;
          var i = { id: 'p' + uid(), propria: true, rascunho: true, cliente: D.clienteAtual, cat: catSel || 'trend', titulo: titulo, duracao: '15 a 30s', rosto: true, gancho: '', cenas: [], fala: '', legenda: '', dica: '', anotacao: texto !== titulo ? texto : '' };
          D.ideiasProprias.push(i); return i;
        }
        $('#rSalvar', r).onclick = function () { var i = criar(); if (!i) return; salvar(); fecharFolha(); render(); aviso('Ideia salva no banco'); };
        $('#rDia', r).onclick = function () {
          var i = criar(); if (!i) return;
          criarPost(dia, i, HORAS[postsDoDia(dia).length % 3]); salvar(); fecharFolha();
          diaSel = dia; if (telaAtual !== 'painel') ir('painel'); else render(); aviso('Ideia salva e colocada em ' + dataCurta(dia));
        };
      });
  }
  if ($('#btnRapida')) $('#btnRapida').onclick = folhaRapida;

  // ---------- render e eventos ----------
  function render() {
    garanteMulher();
    document.body.classList.toggle('mulher', ehMulher());
    var tc = $('meta[name=theme-color]'); if (tc) tc.content = ehMulher() ? '#5a2a3c' : '#014a43';
    $$('[data-cli]').forEach(function (b) { b.classList.toggle('ativo', (b.dataset.cli === 'mulher') === ehMulher()); });
    var nc = $('#nomeCliente'); if (nc) nc.textContent = cli().nome;
    var f = { painel: telaPainel, quadro: telaQuadro, ideias: telaIdeias, stories: telaStories, eventos: telaEventos, mais: telaMais }[telaAtual] || telaPainel;
    $('#tela').innerHTML = f();
    $$('.nav button').forEach(function (b) { b.classList.toggle('ativo', b.dataset.tela === telaAtual); });
    ligar($('#tela'));
    trocaTermos($('#tela'));
  }
  function ir(t) { telaAtual = t; render(); window.scrollTo(0, 0); }
  $$('.nav button').forEach(function (b) { b.onclick = function () { if (b.dataset.tela !== 'ideias') filtroIdeia.diaAlvo = ''; ir(b.dataset.tela); }; });
  $$('[data-cli]').forEach(function (b) { b.onclick = function () {
    var quer = b.dataset.cli === 'mulher', c = D.clientes.find(function (x) { return (x.tipo === 'mulher') === quer; });
    if (!c || c.id === D.clienteAtual) return; D.clienteAtual = c.id; filtroIdeia.cat = ''; filtroIdeia.sub = ''; storyTipo = ''; ideiaLimite = 25; salvar(); render(); window.scrollTo(0, 0);
  }; });
  if ($('#btnAjustes')) $('#btnAjustes').onclick = function () { ir('mais'); };
  if ($('#btnSurpresa')) $('#btnSurpresa').onclick = function () { var l = todasIdeias(); folhaIdeia(l[Math.floor(Math.random() * l.length)].id); };

  function on(sel, fn) { var el = $(sel); if (el) el.onclick = fn; }
  function ligar(r) {
    $$('[data-post]', r).forEach(function (el) { el.onclick = function () { folhaPost(el.dataset.post); }; });
    $$('[data-dia]', r).forEach(function (el) { el.onclick = function () { diaSel = el.dataset.dia; render(); }; });
    $$('[data-evento]', r).forEach(function (el) { el.onclick = function () { folhaEvento(D.eventos.find(function (e) { return e.id === el.dataset.evento; })); }; });
    $$('[data-membro]', r).forEach(function (el) { el.onclick = function () { folhaMembro(D.equipe.find(function (e) { return e.id === el.dataset.membro; })); }; });
    $$('[data-ideia]', r).forEach(function (el) {
      el.onclick = function () {
        if (filtroIdeia.diaAlvo) { var dia = filtroIdeia.diaAlvo; var p = criarPost(dia, acharIdeia(el.dataset.ideia), HORAS[postsDoDia(dia).length % 3]); filtroIdeia.diaAlvo = ''; salvar(); aviso('Adicionado em ' + dataCurta(dia)); diaSel = dia; ir('painel'); folhaPost(p.id); }
        else folhaIdeia(el.dataset.ideia);
      };
    });
    $$('[data-mv]', r).forEach(function (el) {
      el.onclick = function (e) {
        e.stopPropagation();
        var p = D.posts.find(function (x) { return x.id === el.dataset.mv; }); if (!p) return;
        var ordem = STATUS.map(function (x) { return x[0]; }), k = ordem.indexOf(p.status) + (+el.dataset.d);
        p.status = ordem[Math.max(0, Math.min(ordem.length - 1, k))];
        if (p.status === 'postado' && !p.data) p.data = hojeIso();
        salvar(); render(); aviso('Agora em: ' + statusNome(p.status));
      };
    });
    on('#qIdeias', function () { ir('ideias'); });
    $$('[data-sok]', r).forEach(function (el) { el.onchange = function () { var f = storiesFeitos(storySeg); if (el.checked) f[el.dataset.sok] = 1; else delete f[el.dataset.sok]; salvar(); render(); }; });
    $$('[data-scopia]', r).forEach(function (el) { el.onclick = function () { var q = storiesLista().find(function (x) { return String(x.dow) === el.dataset.scopia; }); copiar(q.ex); }; });
    $$('[data-stipo]', r).forEach(function (el) { el.onclick = function () { storyTipo = el.dataset.stipo; render(); var b = $('#bancoStories'); if (b) b.scrollIntoView(); }; });
    $$('[data-stxt]', r).forEach(function (el) { el.onclick = function () { var g = bancoS().find(function (x) { return x.tipo === storyTipo; }); if (g) copiar(g.textos[+el.dataset.stxt]); }; });
    $$('[data-sreel]', r).forEach(function (el) {
      el.onclick = function () {
        var g = bancoS().find(function (x) { return x.tipo === storyTipo; }); if (!g) return;
        var t = g.textos[+el.dataset.sreel], pergunta = /\?$/.test(t.trim());
        var curto = t.length > 60 ? t.slice(0, 57).trim() + '...' : t;
        var ideia = pergunta ? {
          id: 'st', cat: 'camera', titulo: 'Reels: ' + curto, duracao: '15 a 30s', rosto: true,
          gancho: '"' + t + '"', cenas: ['Texto na tela com a pergunta (como se fosse da caixinha).', 'Barbeiro lê a pergunta em voz alta.', 'Responde em 2 ou 3 frases, olhando pra câmera.', 'Fecha chamando pra mandar mais perguntas.'],
          fala: 'Me perguntaram: "' + t + '" [Responda em 2 ou 3 frases, simples e direto.] Tem outra dúvida? Manda aqui que eu respondo.',
          legenda: t + ' Respondido! Manda sua dúvida nos comentários.', dica: 'Grave várias respostas no mesmo dia. Use a função de responder com vídeo se a pergunta veio de comentário.'
        } : {
          id: 'st', cat: 'servico', titulo: 'Dica rápida: ' + curto, duracao: '10 a 15s', rosto: true,
          gancho: '"' + t + '"', cenas: ['Barbeiro de frente, já falando a dica (sem "oi, tudo bem").', 'Mostra o produto, o gesto ou o jeito certo.', 'Fecha apontando pra legenda.'],
          fala: t + ' Salva essa dica e manda pra quem precisa.',
          legenda: t + ' Salva essa dica.', dica: 'Vídeo bem curto, uma dica só. Dá pra gravar várias no mesmo dia com barbeiros diferentes.'
        };
        var p = criarPost('', ideia, ''); salvar(); aviso('Foi pro Quadro como reels'); folhaPost(p.id);
      };
    });
    $$('[data-zapb]', r).forEach(function (el) { el.onclick = function (ev) { ev.stopPropagation(); zapBarbeiro(el.dataset.zapb); }; });
    on('#sAnt', function () { storySeg = somaDias(storySeg, -7); render(); });
    on('#sProx', function () { storySeg = somaDias(storySeg, 7); render(); });
    on('#sHoje', function () { storySeg = ''; render(); });
    $$('[data-cat]', r).forEach(function (el) { el.onclick = function () { filtroIdeia.cat = el.dataset.cat; filtroIdeia.sub = ''; ideiaLimite = 25; render(); }; });
    $$('[data-sub]', r).forEach(function (el) { el.onclick = function () { filtroIdeia.sub = el.dataset.sub; render(); }; });
    on('#qLote', function () { folhaLote(); });
    on('#verCal', function () { verCal = true; render(); });
    on('#voltaHoje', function () { verCal = false; render(); window.scrollTo(0, 0); });
    on('#qBarb', function () { verBarb = !verBarb; render(); });
    on('#mEventos', function () { ir('eventos'); });
    $$('[data-pad]', r).forEach(function (el) { el.onchange = function () { D.padrao = D.padrao || {}; var o = D.padrao[cli().id] = D.padrao[cli().id] || {}; o[el.dataset.pad] = el.value.trim(); salvar(); if (el.dataset.pad === 'nomeTela') render(); }; });
    on('#padCopiar', function () { copiar(textoPadrao()); });
    on('#padZap', function () { abrirUrlWhats(padrao().whatsEditor, textoPadrao()); });
    on('#padVolta', function () { if (D.padrao) D.padrao[cli().id] = {}; salvar(); render(); aviso('Padrão original de volta'); });
    on('#voltaAjustes', function () { ir('mais'); });
    on('#iMaisIdeias', function () { ideiaLimite += 25; render(); });
    var im = $('#iMais'); if (im) im.onchange = function () { filtroIdeia.cat = im.value; filtroIdeia.sub = ''; ideiaLimite = 25; render(); };
    $$('[data-alvo]', r).forEach(function (el) { el.onclick = function () { filtroIdeia.diaAlvo = el.dataset.alvo; ir('ideias'); }; });
    $$('[data-sab]', r).forEach(function (el) { el.onclick = function () { storyAberto = el.dataset.sab; render(); }; });
    var busca = $('#iBusca'); if (busca) busca.oninput = function () { filtroIdeia.busca = busca.value; var pos = busca.selectionStart; render(); var b2 = $('#iBusca'); b2.focus(); b2.setSelectionRange(pos, pos); };
    on('#iCancelaAlvo', function () { filtroIdeia.diaAlvo = ''; render(); });
    on('#iNova', function () { var i = { id: 'p' + uid(), propria: true, cliente: D.clienteAtual, cat: 'didatico', titulo: '', duracao: '15 a 30s', rosto: true, gancho: '', cenas: [], fala: '', legenda: '', dica: '' }; folhaEditar(i, function () { D.ideiasProprias.push(i); salvar(); render(); folhaIdeia(i.id); }); });
    on('#hFeito', function () {
      var p = D.posts.find(function (x) { return x.id === $('#hFeito').dataset.foco; }); if (!p) return;
      var ordem = STATUS.map(function (x) { return x[0]; }); p.status = ordem[Math.min(ordem.indexOf(p.status) + 1, ordem.length - 1)];
      salvar(); render(); aviso(p.status === 'postado' ? 'Mandou bem! Post concluído.' : 'Boa! Próxima etapa: ' + statusNome(p.status));
    });
    on('#pDia', function () { var n = preencherDias(diaSel || hojeIso(), 1); render(); aviso(n ? n + ' post(s) sugerido(s)' : 'O dia já está completo'); });
    on('#pEsc', function () { filtroIdeia.diaAlvo = diaSel || hojeIso(); ir('ideias'); aviso('Escolha uma ideia pra ' + dataCurta(filtroIdeia.diaAlvo)); });
    ligarLeg(r);
    on('#hBarb', folhaBarbeiros);
    on('#nCopiar', function () { if (nuvem.codigo) copiar(nuvem.codigo); });
    on('#nAgora', function () { if (!nuvem.codigo) { ativarNuvem(); return; } nuvemPendente = true; enviarNuvem().then(function () { aviso(nuvem.erro ? 'Sem internet agora' : 'Salvo na nuvem'); }); });
    on('#nPuxar', function () {
      var cod = ($('#nCod').value || '').trim().toLowerCase(); if (cod.length < 16) { aviso('Código incompleto'); return; }
      rpc('estudio_carregar', { p_codigo: cod }).then(function (res) {
        var row = res && res[0]; if (!row || !row.dados || !row.dados.clientes) { aviso('Não achei esse código'); return; }
        if (!confirm('Trocar os dados deste celular pelos da nuvem? O que está aqui agora será substituído.')) return;
        D = row.dados; nuvem.codigo = cod; nuvem.ultimo = row.atualizado; nuvem.erro = ''; nuvemPendente = false; guardaNuvem();
        localStorage.setItem(CHAVE, JSON.stringify(D)); render(); aviso('Dados puxados da nuvem');
      }, function () { aviso('Sem internet agora. Tenta de novo.'); });
    });
    on('#hSemana', function () { var n = preencherDias(hojeIso(), 7); render(); aviso(n ? n + ' posts criados na semana' : 'A semana já está completa'); });
    on('#hGravar', function () { var p = D.posts.find(function (x) { return x.id === $('#hGravar').dataset.foco; }); if (p) modoGravacao(p.ideia, p); });
    function mudaSemana(n) { diaSel = somaDias(diaSel || hojeIso(), n * 7); render(); }
    function mudaMes(n) { mesVisto = new Date(mesVisto.getFullYear(), mesVisto.getMonth() + n, 1); render(); }
    on('#wAnt', function () { mudaSemana(-1); });
    on('#wProx', function () { mudaSemana(1); });
    on('#cHoje', function () { diaSel = hojeIso(); mesVisto = new Date(); render(); });
    on('#cModo', function () { verMes = !verMes; if (verMes) mesVisto = deIso(diaSel || hojeIso()); render(); });
    var arr = $('#calArrasta');
    if (arr) {
      var x0 = null, y0 = 0;
      arr.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
      arr.addEventListener('touchend', function (e) {
        if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
        if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        var n = dx < 0 ? 1 : -1; if (arr.dataset.modo === 'mes') mudaMes(n); else mudaSemana(n);
      });
    }
    on('#cAnt', function () { mesVisto = new Date(mesVisto.getFullYear(), mesVisto.getMonth() - 1, 1); render(); });
    on('#cProx', function () { mesVisto = new Date(mesVisto.getFullYear(), mesVisto.getMonth() + 1, 1); render(); });
    on('#cMes', function () {
      var a = mesVisto.getFullYear(), m = mesVisto.getMonth(), ini = iso(new Date(a, m, 1)), fim = new Date(a, m + 1, 0).getDate();
      if (ini < hojeIso()) ini = hojeIso();
      var dias = deIso(iso(new Date(a, m, fim))) >= deIso(ini) ? Math.round((new Date(a, m, fim) - deIso(ini)) / 864e5) + 1 : 0;
      if (!dias) { aviso('Esse mês já passou'); return; }
      var n = preencherDias(ini, dias); render(); aviso(n ? n + ' posts criados' : 'O mês já está completo');
    });
    on('#eNovo', function () { folhaEvento(); });
    on('#mNovoMembro', function () { folhaMembro(); });
    var sc = $('#mCli'); if (sc) sc.onchange = function () { D.clienteAtual = sc.value; salvar(); render(); aviso('Agora: ' + cli().nome); };
    var cn = $('#mCliNome'); if (cn) cn.onchange = function () { if (cn.value.trim()) { cli().nome = cn.value.trim(); salvar(); render(); } };
    var pp = $('#mPpd'); if (pp) pp.onchange = function () { cli().postsPorDia = +pp.value; salvar(); aviso('Meta: ' + pp.value + ' por dia'); };
    on('#mNovoCli', function () { var n = prompt('Nome do novo cliente:'); if (n && n.trim()) { var c = { id: uid(), nome: n.trim(), postsPorDia: 1 }; D.clientes.push(c); D.clienteAtual = c.id; salvar(); render(); aviso('Cliente criado'); } });
    on('#mVoltar', function () { D.escondidas = []; salvar(); render(); });
    on('#mExp', function () {
      var blob = new Blob([JSON.stringify(D, null, 1)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'estudio-conteudo-' + hojeIso() + '.json'; a.click();
    });
    on('#mImp', function () { $('#mArq').click(); });
    var arq = $('#mArq'); if (arq) arq.onchange = function () {
      var f = arq.files[0]; if (!f) return; var rd = new FileReader();
      rd.onload = function () { try { var d = JSON.parse(rd.result); if (!d.clientes) throw 0; if (confirm('Substituir os dados deste celular pela cópia?')) { D = d; salvar(); render(); aviso('Cópia restaurada'); } } catch (e) { alert('Arquivo inválido'); } };
      rd.readAsText(f);
    };
    on('#mZerar', function () { if (confirm('Apagar TODOS os posts de ' + cli().nome + '?')) { D.posts = D.posts.filter(function (p) { return p.cliente !== D.clienteAtual; }); salvar(); render(); } });
  }

  render();
  if (nuvem.codigo && !nuvem.ultimo) { nuvemPendente = true; enviarNuvem(); }
  ativarNuvem();
})();
