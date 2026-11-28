'use strict';
/*
 * Minha Saúde v4: visual escuro de app nativo, barra inferior com o botão Iniciar no centro,
 * telas mais objetivas, biblioteca com ilustrações e mapa muscular, lembretes pelo calendário do celular.
 * Este arquivo carrega por último e substitui as funções de tela dos arquivos anteriores; os dados e as regras continuam os mesmos.
 */
const $ = (s) => document.querySelector(s);
const ICONES = {
  hoje: '<path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
  treinos: '<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',
  evolucao: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
  biblioteca: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  iniciar: '<path d="M6.5 8v8M17.5 8v8M4 10v4M20 10v4M6.5 12h11"/>',
};
const ic = (k, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${ICONES[k]}</svg>`;
const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const somaAgua = (d = day()) => (state.water[d] || []).reduce((a, b) => a + b, 0);
const planoDeHoje = () => state.plans.find((p) => p.id === (state.activeWorkoutByDay?.[day()] || selectedPlan)) || state.plans[0];
const kgTxt = (n) => String(n).replace('.', ',');

/* ---------- imagens ---------- */
function exercicioDe(e) {
  if (!e) return null;
  return allExercises().find((x) => x.id === e.sourceId) || allExercises().find((x) => x.name === e.name) || e;
}
// exercícios criados pelo usuário que são o mesmo movimento de um da biblioteca
const APELIDOS = { 'Puxador articulado': 'Puxada articulada', 'Puxada articulada na máquina': 'Puxada articulada' };
function arteDe(e) {
  if (!e) return null;
  const base = exercicioDe(e);
  return ARTE[e.name] || (base && ARTE[base.name]) || ARTE[APELIDOS[e.name]] || (base && ARTE[APELIDOS[base.name]]) || null;
}
function miniatura(e, cls = '') {
  const a = arteDe(e), base = exercicioDe(e) || e;
  const conteudo = a?.images?.length ? `<img src="${a.images[a.images.length - 1]}" alt="" loading="lazy">` : mapaMuscular(base, 'claro');
  return `<span class="thumb ${cls} ${a?.kind === 'foto' ? 'foto' : ''}">${conteudo}</span>`;
}
// usada pelas telas antigas (ficha, treino guiado)
function equipmentPhoto(e, compact = false) {
  const base = exercicioDe(e) || e;
  return `<button type="button" class="thumb-btn" data-ver="${esc(base.id || base.name)}" aria-label="Ver ${esc(e.name)}">${miniatura(e, compact ? '' : 'grande')}</button>`;
}
function showPhoto(key) {
  const nome = String(key || '').replace(/^movement:/, '');
  abrirExercicio(nome);
}

/* ---------- detalhe do exercício ---------- */
function abrirExercicio(idOuNome) {
  const e = allExercises().find((x) => x.id === idOuNome) || allExercises().find((x) => x.name === idOuNome);
  if (!e) return;
  const a = arteDe(e), cues = typeof EXERCISE_CUES === 'object' && EXERCISE_CUES[e.name];
  const { p, s } = musculosDe(e);
  const imgs = a?.images || [];
  const d = $('#photoDialog');
  d.innerHTML = `<div class="sheet">
    <button type="button" class="voltar" id="closePhoto" aria-label="Voltar">‹</button>
    <div class="ex-hero">${imgs.length
      ? `<div class="player ${a.kind === 'foto' ? 'foto' : ''}" id="player" data-frame="0">${imgs.map((src, i) => `<img src="${src}" alt="${esc(e.name)}: ${i ? 'fim' : 'início'} do movimento" class="${i ? '' : 'on'}">`).join('')}<span class="player-phase" id="playerPhase">Início do movimento</span></div>`
      : `<div class="ex-sem-imagem">${mapaMuscular(e, 'claro')}</div>`}
      <div class="ex-info"><h2>${esc(e.name)}</h2><p>${esc(e.group)} · ${esc(e.equipment)}</p>${a?.similar ? '<p class="nota">Imagem de referência: movimento parecido, o aparelho pode ser diferente.</p>' : ''}</div>
    </div>
    ${imgs.length > 1 ? '<div class="player-controls"><button type="button" class="chip" id="playerToggle">❚❚ Pausar</button><button type="button" class="chip" id="playerSpeed">' + (playerSlow ? 'Velocidade normal' : 'Câmera lenta') + '</button></div>' : ''}
    ${p.length ? `<section class="card musculos">${mapaMuscular(e)}<div><span class="rot">Principal</span><strong>${p.map((m) => MUSCULO_NOME[m]).join(', ')}</strong>${s.length ? `<span class="rot">Também trabalha</span><span>${s.map((m) => MUSCULO_NOME[m]).join(', ')}</span>` : ''}</div></section>` : ''}
    ${naAcademia(e, a)}
    ${cues ? `<section class="card"><h3>Como fazer</h3><ol class="passos">${cues.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>${cues.tip ? `<p class="dica">💡 ${esc(cues.tip)}</p>` : ''}</section>` : ''}
    <button type="button" class="btn-primario largo" data-addex="${esc(e.id)}">+ Adicionar à ficha</button>
    ${a?.images?.length ? `<a class="credito" href="${a.source}" target="_blank" rel="noopener">${a.kind === 'ilustracao' ? 'Ilustração' : 'Foto'}: ${esc(a.credit)}</a>` : ''}
  </div>`;
  d.onclose = stopPlayer;
  d.showModal();
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (imgs.length > 1 && !reduz) startPlayer(); else stopPlayer();
}

// Fotos originais (secundárias) e link do aparelho no catálogo do fabricante
function naAcademia(e, a) {
  const k = typeof photoKey === 'function' ? photoKey(e) : null;
  const cat = /Máquina|Polia|Aparelho/.test(e.equipment) && k && typeof APARELHOS === 'object' ? APARELHOS[k] : null;
  const fotos = a?.originais || [];
  if (!fotos.length && !cat) return '';
  return `<section class="card na-academia"><h3>Na academia</h3>${fotos.length ? `<div class="fotos-orig">${fotos.map((src, i) => `<img src="${src}" alt="${esc(e.name)}: foto ${i ? 'do fim' : 'do início'} do movimento" loading="lazy">`).join('')}</div>` : ''}${cat ? `<a class="link" href="${cat.url}" target="_blank" rel="noopener">Ver o aparelho no catálogo · ${esc(cat.model)} ↗</a>` : ''}${fotos.length ? `<a class="credito" href="${a.originalSource}" target="_blank" rel="noopener">Fotos: Free Exercise DB · Unlicense</a>` : ''}</section>`;
}

/* ---------- telas ---------- */
function cabecalho(titulo, sub = '', acao = '') {
  return `<div class="topo"><div><h1 class="page-title">${titulo}</h1>${sub ? `<p class="page-sub">${sub}</p>` : ''}</div>${acao}</div>`;
}
function anel(pct, centro, sub) {
  const r = 34, c = 2 * Math.PI * r, v = Math.max(0, Math.min(1, pct));
  return `<svg class="anel" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="${r}" class="anel-fundo"/><circle cx="42" cy="42" r="${r}" class="anel-valor" stroke-dasharray="${(c * v).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 42 42)"/><text x="42" y="42" text-anchor="middle" class="anel-v">${centro}</text><text x="42" y="56" text-anchor="middle" class="anel-s">${sub}</text></svg>`;
}
function linhaRefeicao(m, comAlimentos = false) {
  const feito = !!state.mealChecks[day()]?.includes(m.id);
  const resumo = comAlimentos && m.food ? `<span class="sub clamp">${esc(linhasComida(m).join(' · '))}</span>` : '';
  return `<div class="linha"><span class="hora">${esc(m.time)}</span><button type="button" class="linha-txt" data-editmeal="${m.id}"><strong>${esc(m.name)}</strong>${resumo}</button><button class="check ${feito ? 'done' : ''}" data-meal="${m.id}" aria-label="Marcar ${esc(m.name)}" aria-pressed="${feito}">✓</button></div>`;
}
function semana() {
  const hojeD = new Date(), seg = new Date(hojeD); seg.setDate(hojeD.getDate() - ((hojeD.getDay() + 6) % 7));
  return `<div class="semana">${['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((l, i) => {
    const dt = new Date(seg); dt.setDate(seg.getDate() + i); const d = day(dt);
    const ok = state.checkins[d] || trainedOn(d), futuro = d > day();
    return `<button class="dia ${ok ? 'ok' : ''} ${d === day() ? 'hoje' : ''}" data-checkin="${d}" ${futuro ? 'disabled' : ''} aria-label="${fmt(d)}${ok ? ': treinou' : ''}"><small>${l}</small><span>${dt.getDate()}</span></button>`;
  }).join('')}</div>`;
}
function bannerBackup() {
  const vazio = !state.measurements.length && !state.plans.some((p) => p.exercises.length) && !Object.keys(state.water).length && !(state.workoutLogs || []).length;
  if (!vazio || state.v3BannerFechado) return '';
  return `<section class="card banner"><div><strong>Vindo do app antigo?</strong><p>Importe o backup para trazer suas fichas, medidas e registros.</p></div><div class="acoes"><label class="btn-primario" for="v3import">Importar backup</label><button class="btn-fantasma" data-fecharbanner="1">Agora não</button></div></section>`;
}
function telaInicio() {
  const p = planoDeHoje(), n = p?.exercises.length || 0, sess = state.activeSession;
  const agua = somaAgua(), meta = state.waterGoal, presente = !!state.checkins[day()];
  const refs = [...state.meals].sort((a, b) => a.time.localeCompare(b.time));
  const feitas = (state.mealChecks[day()] || []).length;
  const data = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  return cabecalho(`Olá, ${esc(state.name)}`, data) + bannerBackup() +
    `<section class="card treino-hoje"><span class="rot">${sess ? 'Treino em andamento' : 'Treino de hoje'}</span><h2>${esc(sess ? sess.planName : p?.name || 'Monte sua ficha')}</h2>
      <p class="sub">${sess ? `${sess.exercises.filter((x) => exStatus(x) === 'done').length} de ${sess.exercises.length} feitos` : n ? `${n} exercícios · ${esc(state.trainTime)}` : 'Escolha os exercícios na aba Treinos'}</p>
      <div class="acoes">${sess ? '<button class="btn-primario" id="goTrain">Continuar</button>' : n ? '<button class="btn-primario" id="startToday">Iniciar treino</button>' : '<button class="btn-primario" id="goTrain">Montar ficha</button>'}<button class="btn-fantasma ${presente ? 'ativo' : ''}" id="todayCheck">${presente ? '✓ Presença' : 'Marcar presença'}</button></div></section>
    <section class="card agua">${anel(agua / meta, (agua / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + ' L', 'de ' + (meta / 1000).toLocaleString('pt-BR') + ' L')}<div class="acoes"><button class="chip" data-water="250">+250</button><button class="chip" data-water="500">+500</button><button class="chip fantasma" id="undoWater" aria-label="Desfazer última água">↺</button></div></section>
    <section class="card semana-card"><div class="topo-card"><h3>Semana</h3><a class="link" href="#evolucao">Progresso ›</a></div>${semana()}</section>
    ${cartaoPlano()}
    <section class="card"><div class="topo-card"><h3>Refeições</h3><span class="contador">${feitas}/${refs.length}</span><a class="link" href="#alimentacao">Plano ›</a></div>${refs.map((m) => linhaRefeicao(m)).join('') || '<p class="sub">Nenhuma refeição cadastrada.</p>'}</section>`;
}
// Próxima refeição do dia (ou a primeira de amanhã, se o dia já acabou)
function proximaRefeicao() {
  const refs = [...state.meals].sort((a, b) => a.time.localeCompare(b.time));
  const agora = new Date().toTimeString().slice(0, 5), feitas = state.mealChecks[day()] || [];
  return refs.find((m) => !feitas.includes(m.id) && m.time >= agora) || refs.find((m) => !feitas.includes(m.id)) || refs[0];
}
// tira as linhas de referência do PDF ("Cardápio original, página 3") e deixa só os alimentos
const linhasComida = (m) => (m?.food || '').split('\n').map((l) => l.trim()).filter((l) => l && !/^(Original|Sugestão|PDF)/.test(l) && !/ · Opção \d/.test(l) && !(/p[áa]gina \d/i.test(l) && !/ — /.test(l)));
function cartaoPlano() {
  const m = proximaRefeicao();
  return `<a class="card plano-cartao" href="#alimentacao"><span class="plano-ic">🍽</span><span class="plano-txt"><span class="rot">Plano alimentar</span><strong>${m ? `${esc(m.name)} · ${esc(m.time)}` : 'Cardápio e substituições'}</strong>${m ? `<span class="sub clamp">${esc(linhasComida(m).slice(0, 3).join(' · ') || 'Toque para escolher o cardápio')}</span>` : ''}</span><span class="seta">›</span></a>`;
}
const ORIENTACOES = [
  'Mantenha horários definidos para as refeições.',
  'Atividade física regular, se não houver restrição médica.',
  'Prefira alimentos in natura; evite processados e ultraprocessados.',
  'Evite misturar dois tipos de carboidrato na mesma refeição.',
  'Prato colorido: pelo menos três tipos de verduras e legumes.',
  'Com intolerância à lactose, use versões sem lactose ou vegetais, com orientação profissional.',
];
function telaAlimentacao() {
  const refs = [...state.meals].sort((a, b) => a.time.localeCompare(b.time));
  const prox = proximaRefeicao(), feitas = (state.mealChecks[day()] || []).length;
  return cabecalho('Plano alimentar', `${feitas} de ${refs.length} refeições hoje`) +
    (prox ? `<section class="card proxima"><span class="rot">Próxima refeição · ${esc(prox.time)}</span><h2>${esc(prox.name)}</h2>${linhasComida(prox).length ? `<ul class="comida">${linhasComida(prox).map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : '<p class="sub">Escolha uma opção no cardápio abaixo.</p>'}<div class="acoes"><button class="btn-primario" data-meal="${prox.id}">${state.mealChecks[day()]?.includes(prox.id) ? '✓ Feita' : 'Marcar como feita'}</button><button class="btn-fantasma" data-editmeal="${prox.id}">Editar</button></div></section>` : '') +
    `<section class="card"><div class="topo-card"><h3>Refeições de hoje</h3><button class="link" id="addMeal">+ Refeição</button></div>${refs.map((m) => linhaRefeicao(m, true)).join('')}</section>` +
    `<h3 class="secao">Cardápio do plano</h3><p class="sub secao-sub">Toque numa refeição para ver as opções e usar a que preferir.</p>${NUTRITION.meals.map((m, i) => `<details class="card dobra"><summary><strong>${esc(m.name)}</strong><span class="sub">${m.optional ? 'Opcional' : m.options.length + ' opções'}</span></summary><div class="opcoes">${m.options.map((lines, j) => `<article class="opcao"><span class="rot">${esc(m.optionNames?.[j] || 'Opção ' + (j + 1))}</span><ul>${lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul><button class="chip" data-nutrition="${i}:${j}">${m.optional ? 'Adicionar' : 'Usar esta'}</button></article>`).join('')}</div></details>`).join('')}` +
    `<h3 class="secao">Consulta</h3>` +
    `<details class="card dobra"><summary><strong>Tabela de substituições</strong><span class="sub">${NUTRITION.substitutions.reduce((n, g) => n + g.rows.length, 0)} alimentos</span></summary>${NUTRITION.substitutions.map((g) => `<details class="sub-dobra"><summary>${esc(g.title)}</summary><div class="table-scroll"><table><thead><tr><th>Alimento</th><th>Porção</th><th>Medida</th></tr></thead><tbody>${g.rows.map((r) => `<tr><td>${esc(r.name)}</td><td>${esc(r.weight)}</td><td>${esc(r.measure)}</td></tr>`).join('')}</tbody></table></div></details>`).join('')}</details>` +
    `<details class="card dobra"><summary><strong>Orientações do plano</strong><span class="sub">${ORIENTACOES.length} dicas</span></summary><ul class="comida">${ORIENTACOES.map((o) => `<li>${o}</li>`).join('')}</ul></details>` +
    `<p class="rodape">Plano Prudential / Teladoc. Valide trocas e porções com seu nutricionista.</p>`;
}
// Descanso único da ficha: 30, 45 ou 60 s para todos os exercícios dela
const DESCANSOS = [30, 45, 60];
function descansoDaFicha(p) {
  if (p.rest) return p.rest;
  const v = [...new Set(p.exercises.map((e) => e.rest))];
  return v.length === 1 ? v[0] : null;
}
function linhaDescanso(p) {
  const atual = descansoDaFicha(p);
  return `<div class="descanso"><span class="rot">Descanso</span><div class="chips-desc">${DESCANSOS.map((v) => `<button class="chip ${atual === v ? 'on' : ''}" data-descanso="${v}" aria-pressed="${atual === v}">${v}s</button>`).join('')}</div>${atual && !DESCANSOS.includes(atual) ? `<span class="sub">${atual}s</span>` : !atual && p.exercises.length ? '<span class="sub">variado</span>' : ''}</div>`;
}
function aplicarDescanso(v) {
  const p = state.plans.find((x) => x.id === selectedPlan);
  if (!p) return;
  p.rest = v;
  p.exercises.forEach((e) => { e.rest = v; });
  const s = state.activeSession;
  if (s && s.planId === p.id) s.exercises.forEach((e) => { e.rest = v; });
  save(); render();
  toast(`Descanso de ${v}s em todos os exercícios do ${p.name}.`);
}
// exercício novo entra com o descanso da ficha
const _exerciseForm = exerciseForm;
exerciseForm = function (ex, existing = false) {
  const plano = state.plans.find((x) => x.id === selectedPlan);
  if (!existing && ex && plano?.rest) ex = { ...ex, rest: plano.rest };
  return _exerciseForm(ex, existing);
};
function renderTraining() {
  const p = state.plans.find((x) => x.id === selectedPlan) || state.plans[0];
  selectedPlan = p?.id;
  const letras = state.plans.filter((x) => x.letter), outras = state.plans.filter((x) => !x.letter && (x.exercises.length || x.id === p?.id));
  const feitos = state.sessions[day()] || [];
  return cabecalho('Treinos', '', '<a class="chip" href="#sugestoes">✦ Sugestões</a>') +
    `<div class="segmentos">${letras.map((x) => `<button data-plan="${x.id}" class="${x.id === p?.id ? 'on' : ''}" aria-pressed="${x.id === p?.id}">${x.letter}<small>${x.exercises.length}</small></button>`).join('')}</div>` +
    (outras.length ? `<select id="planSelect" class="select-fichas" aria-label="Outras fichas">${[...letras, ...outras].map((x) => `<option value="${x.id}" ${x.id === p?.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>` : '') +
    `<section class="card lista-ficha"><div class="topo-card"><h3>${esc(p?.name || 'Nova ficha')}</h3><span class="contador">${p?.exercises.length || 0} exercícios</span></div>${p ? linhaDescanso(p) : ''}
      ${p?.exercises.map((e, i) => `<div class="ex-linha">${equipmentPhoto(e, true)}<button type="button" class="linha-txt" data-editex="${e.id}"><strong>${esc(e.name)}</strong><span class="sub">${e.sets} × ${esc(e.reps)}${e.load ? ' · ' + kgTxt(e.load) + ' kg' : ''} · ${e.rest}s</span></button><div class="mini-acoes"><button class="check ${feitos.includes(e.id) ? 'done' : ''}" data-complete="${e.id}" aria-label="Concluir ${esc(e.name)}" aria-pressed="${feitos.includes(e.id)}">✓</button><details class="menu-ex"><summary aria-label="Mais opções de ${esc(e.name)}">⋯</summary><div><button data-move="${e.id}" ${i === 0 ? 'disabled' : ''}>↑ Subir</button><button data-editex="${e.id}">✎ Editar</button><button class="perigo" data-removeex="${e.id}">× Remover</button></div></details></div></div>`).join('') || '<p class="vazio">Ficha vazia. Adicione exercícios da biblioteca.</p>'}
      <div class="acoes"><button id="startWorkout" class="btn-primario" ${p?.exercises.length ? '' : 'disabled'}>Iniciar treino</button><button id="goLibrary" class="btn-fantasma">+ Exercício</button></div>
      <details class="mais"><summary>Mais opções</summary><div class="acoes"><button class="chip" id="usePlan">${state.activeWorkoutByDay?.[day()] === p?.id ? '✓ Treino de hoje' : 'Usar hoje'}</button><button class="chip" id="copyPlan">Copiar de outra ficha</button><button class="chip" id="renamePlan">Renomear</button><button class="chip" id="newPlan">+ Nova ficha</button>${p && !p.letter ? '<button class="chip perigo" id="deletePlan">Excluir ficha</button>' : ''}</div></details>
    </section>${planHistory(p)}`;
}
function telaProgresso() {
  const rows = [...state.measurements].sort((a, b) => a.date.localeCompare(b.date));
  const pesos = rows.filter((r) => r.weight != null), cint = rows.filter((r) => r.waist != null);
  const delta = (l, k) => (l.length > 1 ? l.at(-1)[k] - l[0][k] : null);
  const fmtDelta = (v, un) => (v == null ? '' : `<span class="${v <= 0 ? 'bom' : 'alto'}">${v > 0 ? '+' : ''}${kgTxt(Math.round(v * 10) / 10)} ${un}</span>`);
  const pm = day().slice(0, 7), treinosMes = (state.workoutLogs || []).filter((l) => l.date.startsWith(pm)).length;
  const presencas = Object.keys(state.checkins).filter((d) => d.startsWith(pm) && state.checkins[d]).length;
  const kpi = (rot, val, extra = '') => `<div class="card kpi"><span class="rot">${rot}</span><strong>${val}</strong>${extra}</div>`;
  return cabecalho('Progresso', '', '<button class="chip" id="addMeasurement">+ Medidas</button>') +
    `<div class="kpis">${kpi('Peso', pesos.length ? kgTxt(pesos.at(-1).weight) + ' kg' : '—', fmtDelta(delta(pesos, 'weight'), 'kg'))}${kpi('Cintura', cint.length ? kgTxt(cint.at(-1).waist) + ' cm' : '—', fmtDelta(delta(cint, 'waist'), 'cm'))}${kpi('Treinos no mês', treinosMes)}${kpi('Presenças no mês', presencas)}</div>` +
    `<section class="card"><h3>Peso</h3>${graficoPeso(pesos)}</section>${calendar()}` +
    (rows.length ? `<details class="card dobra"><summary><strong>Registros</strong><span class="sub">${rows.length}</span></summary>${[...rows].reverse().map((r) => `<div class="linha"><span class="hora">${fmt(r.date).slice(0, 5)}</span><span class="linha-txt"><strong>${r.weight != null ? kgTxt(r.weight) + ' kg' : '—'}</strong><span class="sub">cintura ${r.waist != null ? kgTxt(r.waist) + ' cm' : '—'}</span></span><button class="chip" data-editmeasure="${r.id}">Editar</button><button class="chip perigo" data-delmeasure="${r.id}" aria-label="Excluir registro">×</button></div>`).join('')}</details>` : '');
}
function graficoPeso(d) {
  if (d.length < 2) return '<p class="vazio">Registre o peso duas vezes para ver a curva.</p>';
  const min = Math.min(...d.map((x) => x.weight)), max = Math.max(...d.map((x) => x.weight)), W = 320, H = 120;
  const pts = d.map((r, i) => [12 + (i / (d.length - 1)) * (W - 24), 14 + (1 - (r.weight - min) / (max - min || 1)) * (H - 40)]);
  return `<svg class="grafico" viewBox="0 0 ${W} ${H}" role="img" aria-label="Peso de ${kgTxt(d[0].weight)} a ${kgTxt(d.at(-1).weight)} kg"><defs><linearGradient id="gp" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3B82F6" stop-opacity=".35"/><stop offset="1" stop-color="#3B82F6" stop-opacity="0"/></linearGradient></defs><path d="M${pts.map((p) => p.join(',')).join(' L')} L${pts.at(-1)[0]},${H - 26} L${pts[0][0]},${H - 26} Z" fill="url(#gp)"/><polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#3B82F6" stroke-width="2.5" stroke-linejoin="round"/>${pts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#3B82F6"/>`).join('')}<text x="12" y="${H - 6}" class="g-eixo">${fmt(d[0].date).slice(0, 5)} · ${kgTxt(d[0].weight)}</text><text x="${W - 12}" y="${H - 6}" text-anchor="end" class="g-eixo">${fmt(d.at(-1).date).slice(0, 5)} · ${kgTxt(d.at(-1).weight)}</text></svg>`;
}
let verEquip = false;
function telaExercicios() {
  const total = allExercises().length;
  const equips = [...new Set(allExercises().map((e) => e.equipment))];
  return cabecalho('Exercícios', `${total} exercícios · ${Object.keys(ARTE).length} com imagem`) +
    `<div class="busca"><div class="campo-busca"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="search" type="search" placeholder="Buscar exercício…" value="${esc(filter.q)}" aria-label="Buscar exercício" autocomplete="off"><span id="contagem" class="contagem"></span></div><button class="filtro ${verEquip || filter.equipment ? 'on' : ''}" id="v3Filtro" aria-label="Filtrar por equipamento" aria-pressed="${verEquip}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M7 12h10M10 17h4"/></svg></button></div>` +
    `<div class="chips-rolar">${['', ...Object.keys(groups)].map((g) => `<button class="chip ${filter.group === g ? 'on' : ''}" data-grupo="${esc(g)}">${g || 'Todos'}</button>`).join('')}</div>` +
    (verEquip || filter.equipment ? `<div class="chips-rolar">${['', ...equips].map((g) => `<button class="chip ${filter.equipment === g ? 'on' : ''}" data-equip="${esc(g)}">${g || 'Todo equipamento'}</button>`).join('')}</div>` : '') +
    `<section class="card lista-ex" id="results"></section><button class="link centro" id="customExercise">+ Criar exercício próprio</button>`;
}
function renderResults() {
  const list = allExercises().filter((e) => (!filter.group || e.group === filter.group) && (!filter.equipment || e.equipment === filter.equipment) && norm(e.name + ' ' + e.equipment + ' ' + e.group).includes(norm(filter.q)));
  const c = $('#contagem'); if (c) c.textContent = list.length;
  $('#results').innerHTML = list.map((e) => `<div class="ex-linha"><button type="button" class="ex-abrir" data-ver="${esc(e.id)}">${miniatura(e)}<span class="linha-txt"><strong>${esc(e.name)}</strong><span class="sub">${esc(e.group)} · ${esc(e.equipment)}</span></span></button><button class="mais-btn" data-addex="${esc(e.id)}" aria-label="Adicionar ${esc(e.name)} à ficha">+</button></div>`).join('') || '<p class="vazio">Nenhum exercício encontrado.</p>';
}
// sugestões: mesma tela, com o aviso longo resumido
const _renderSuggestions = renderSuggestions;
renderSuggestions = function () {
  return cabecalho('Sugestões', '', '<a class="chip" href="#treinos">‹ Treinos</a>') +
    _renderSuggestions().replace(/^<h1[^]*?<\/h1>(<p class="page-sub">[^]*?<\/p>)?/, '').replace(/<div class="notice">[^]*?<\/div>/, '<p class="rodape">Sugestões gerais: confirme cargas e execução com seu personal.</p>');
};

function ajustesUmaVez() {
  if (state.v3Agua4L) return;
  state.waterGoal = 4000;
  state.reminders = { meals: true, train: true, waterStart: '07:00', waterEnd: '21:00', ...state.reminders, water: true, waterEvery: 90 };
  state.v3Agua4L = true;
  save();
}
function render() {
  ajustesUmaVez();
  const el = $('#view');
  if (tab === 'hoje') el.innerHTML = telaInicio();
  if (tab === 'alimentacao') el.innerHTML = telaAlimentacao();
  if (tab === 'treinos') el.innerHTML = state.activeSession ? renderSession() : renderTraining();
  if (tab === 'sugestoes') el.innerHTML = renderSuggestions();
  if (tab === 'biblioteca') { el.innerHTML = telaExercicios(); renderResults(); }
  if (tab === 'evolucao') el.innerHTML = telaProgresso();
  const ativa = { alimentacao: '', sugestoes: 'treinos' }[tab] ?? tab;
  $('#v3Dieta')?.classList.toggle('on', tab === 'alimentacao');
  document.querySelectorAll('.abas a').forEach((a) => a.classList.toggle('on', a.dataset.tab === ativa));
  $('#v3Start').classList.toggle('rodando', !!state.activeSession);
}
function route() {
  tab = ['hoje', 'alimentacao', 'treinos', 'sugestoes', 'biblioteca', 'evolucao'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'hoje';
  render();
  window.scrollTo(0, 0);
}
function setMenu() {}

/* ---------- configurações e lembretes ---------- */
function settings() {
  modal('Ajustes',
    input('name', 'Seu nome', state.name, 'text', 'required maxlength="50"') +
    input('waterGoal', 'Meta de água por dia (ml)', state.waterGoal, 'number', 'min="250" max="10000" step="50" required') +
    input('trainTime', 'Horário do treino (seg. a sex.)', state.trainTime, 'time', 'required') +
    `<h3>Lembretes</h3><button type="button" class="btn-fantasma largo" id="openReminders">Lembretes no calendário</button>
     <h3>Seus dados</h3><p class="sub">Ficam só neste aparelho. Faça backup de vez em quando.</p><div class="acoes"><button type="button" class="chip" id="export">Exportar backup</button><label class="chip" for="import">Restaurar backup</label><input type="file" id="import" accept="application/json,.json" hidden></div>
     <p class="rodape">Minha Saúde 4.0 · <a href="#" id="v3Creditos">Créditos das imagens</a></p>`,
    (f) => { state.name = f.get('name').trim() || 'Você'; state.waterGoal = Number(f.get('waterGoal')); state.trainTime = f.get('trainTime'); });
  $('#export').onclick = exportBackup;
  $('#import').onchange = importBackup;
}
function scheduleReminderSync() {}
// Lembretes: em vez de um servidor, o app gera um arquivo de calendário (.ics). O calendário do celular avisa mesmo com o app fechado.
function remindersModal() {
  const p = (state.reminders = { meals: true, water: true, train: true, waterStart: '07:00', waterEnd: '21:00', waterEvery: 90, ...state.reminders });
  if ($('#dialog').open) $('#dialog').close();
  modal('Lembretes',
    `<p class="sub">O app cria os avisos no calendário do seu celular. Eles tocam mesmo com o app fechado.</p>
     <label class="check-row"><input type="checkbox" name="meals" ${p.meals ? 'checked' : ''}> Refeições</label>
     <label class="check-row"><input type="checkbox" name="train" ${p.train ? 'checked' : ''}> Treino (seg. a sex., ${esc(state.trainTime)})</label>
     <label class="check-row"><input type="checkbox" name="water" ${p.water ? 'checked' : ''}> Beber água (meta ${(state.waterGoal / 1000).toLocaleString('pt-BR')} L)</label>
     <div class="tres"><div>${input('waterStart', 'Das', p.waterStart, 'time')}</div><div>${input('waterEnd', 'Até', p.waterEnd, 'time')}</div><div><label for="f-waterEvery">A cada</label><select id="f-waterEvery" name="waterEvery">${[60, 90, 120, 180].map((m) => `<option value="${m}" ${m === Number(p.waterEvery) ? 'selected' : ''}>${m === 90 ? '1h30' : m / 60 + 'h'}</option>`).join('')}</select></div></div>
     <button type="button" class="btn-primario largo" id="baixarIcs">Adicionar ao calendário</button>
     <p class="rodape">Se mudar horários depois, gere de novo e apague os lembretes antigos do calendário.</p>`,
    (f) => { lerLembretes(f); });
  $('#baixarIcs').onclick = () => { lerLembretes(new FormData($('#form'))); save(); baixarIcs(); };
}
function lerLembretes(f) {
  state.reminders = { meals: f.get('meals') === 'on', train: f.get('train') === 'on', water: f.get('water') === 'on', waterStart: f.get('waterStart') || '07:00', waterEnd: f.get('waterEnd') || '21:00', waterEvery: Number(f.get('waterEvery')) || 90 };
}
function baixarIcs() {
  const p = state.reminders, hoje = day().replace(/-/g, ''), ev = [];
  const evento = (nome, hhmm, regra, id) => ev.push(['BEGIN:VEVENT', `UID:${id}@minha-saude`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`, `DTSTART:${hoje}T${hhmm.replace(':', '')}00`, 'DURATION:PT5M', `RRULE:${regra}`, `SUMMARY:${nome}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${nome}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT'].join('\r\n'));
  if (p.meals) state.meals.forEach((m) => evento(`🍽 ${m.name}`, m.time, 'FREQ=DAILY', 'ref-' + m.id));
  if (p.train) evento('💪 Hora do treino', state.trainTime, 'FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR', 'treino');
  if (p.water) {
    const min = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3)), hm = (m) => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
    const horarios = [];
    for (let m = min(p.waterStart); m <= min(p.waterEnd); m += p.waterEvery) horarios.push(m);
    const dose = Math.round(state.waterGoal / horarios.length / 50) * 50;
    horarios.forEach((m) => evento(`💧 Beber água · ~${dose} ml`, hm(m), 'FREQ=DAILY', 'agua-' + m));
  }
  if (!ev.length) { toast('Escolha pelo menos um lembrete.'); return; }
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Minha Saude//PT-BR', 'CALSCALE:GREGORIAN', ...ev, 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = 'minha-saude-lembretes.ics';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast(`${ev.length} lembretes prontos. Abra o arquivo para adicionar ao calendário.`);
}
function creditos() {
  modal('Créditos das imagens',
    `<p>Fotos (principais em preto e branco animadas e originais coloridas em “Na academia”): <a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noopener">Free Exercise DB</a>, licença Unlicense.</p><p>Links “Ver o aparelho”: catálogo oficial do fabricante.</p>
     <p>Mapa muscular e ícones: criados para este app.</p>`, () => {});
}

/* ---------- cliques próprios do v3 ---------- */
document.addEventListener('click', (e) => {
  const b = e.target.closest('button, a');
  if (!b) return;
  const d = b.dataset;
  if (d.ver !== undefined) { abrirExercicio(d.ver); return; }
  if (d.addex !== undefined && $('#photoDialog').open) $('#photoDialog').close();
  if (b.id === 'closePhoto') $('#photoDialog').close();
  if (d.descanso) aplicarDescanso(Number(d.descanso));
  if (d.grupo !== undefined) { filter.group = d.grupo; render(); }
  if (d.equip !== undefined) { filter.equipment = d.equip; render(); }
  if (b.id === 'v3Filtro') { verEquip = !verEquip; if (!verEquip) filter.equipment = ''; render(); }
  if (d.fecharbanner) { state.v3BannerFechado = true; save(); render(); }
  if (b.id === 'openReminders') remindersModal();
  if (b.id === 'v3Creditos') { e.preventDefault(); $('#dialog').close(); creditos(); }
  if (b.id === 'v3Start') {
    if (state.activeSession) { location.hash = 'treinos'; return; }
    const p = planoDeHoje();
    if (p?.exercises.length) startSession(p.id);
    else { toast('Monte a ficha antes de iniciar.'); location.hash = 'treinos'; }
  }
  if (b.closest('.menu-ex') && b.tagName === 'BUTTON') b.closest('details').open = false;
});
$('#v3import').addEventListener('change', importBackup);
window.addEventListener('hashchange', () => window.scrollTo(0, 0));
document.body.classList.add('v3');
route();
