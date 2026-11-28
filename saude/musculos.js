'use strict';
// Mapa muscular original do app: corpo de frente e de costas, com o músculo principal em vermelho
// e os secundários em laranja. Desenho simples em SVG, sem imagens de terceiros.
const MUSCULO_NOME = {
  peito: 'Peito', ombros: 'Ombros', biceps: 'Bíceps', triceps: 'Tríceps', antebracos: 'Antebraços', abdomen: 'Abdômen',
  obliquos: 'Oblíquos', quadriceps: 'Quadríceps', posteriores: 'Posteriores', gluteos: 'Glúteos', adutores: 'Adutores',
  panturrilhas: 'Panturrilhas', dorsais: 'Dorsais', trapezio: 'Trapézio', lombar: 'Lombar',
};
const EK_MUSCULO = {
  chest: ['peito'], triceps: ['triceps'], biceps: ['biceps'], shoulders: ['ombros'], quadriceps: ['quadriceps'],
  hamstrings: ['posteriores'], calves: ['panturrilhas'], abdominals: ['abdomen'], lats: ['dorsais'], 'lower back': ['lombar'],
  'middle back': ['dorsais', 'trapezio'], trapezius: ['trapezio'], glutes: ['gluteos'], forearms: ['antebracos'],
  adductors: ['adutores'], abductors: ['gluteos'], obliques: ['obliquos'], neck: ['trapezio'],
};
// formas: [músculo, vista, tipo, ...coordenadas] (frente em x≈50, costas em x≈150)
const FORMAS = [
  ['ombros', 'f', 'e', 29, 40, 7, 6], ['ombros', 'f', 'e', 71, 40, 7, 6],
  ['peito', 'f', 'e', 41, 49, 9, 7], ['peito', 'f', 'e', 59, 49, 9, 7],
  ['biceps', 'f', 'e', 23, 57, 4.5, 10], ['biceps', 'f', 'e', 77, 57, 4.5, 10],
  ['antebracos', 'f', 'e', 19, 86, 4, 11], ['antebracos', 'f', 'e', 81, 86, 4, 11],
  ['abdomen', 'f', 'r', 43.5, 58, 13, 32, 4],
  ['obliquos', 'f', 'e', 38, 74, 3.5, 10], ['obliquos', 'f', 'e', 62, 74, 3.5, 10],
  ['adutores', 'f', 'e', 47.5, 113, 2.6, 11], ['adutores', 'f', 'e', 52.5, 113, 2.6, 11],
  ['quadriceps', 'f', 'e', 42.5, 124, 6, 21], ['quadriceps', 'f', 'e', 57.5, 124, 6, 21],
  ['panturrilhas', 'f', 'e', 43, 168, 4, 14], ['panturrilhas', 'f', 'e', 57, 168, 4, 14],
  ['trapezio', 'b', 'e', 150, 41, 12, 9],
  ['ombros', 'b', 'e', 129, 41, 7, 6], ['ombros', 'b', 'e', 171, 41, 7, 6],
  ['dorsais', 'b', 'e', 141, 63, 8, 13], ['dorsais', 'b', 'e', 159, 63, 8, 13],
  ['triceps', 'b', 'e', 123, 57, 4.5, 10], ['triceps', 'b', 'e', 177, 57, 4.5, 10],
  ['antebracos', 'b', 'e', 119, 86, 4, 11], ['antebracos', 'b', 'e', 181, 86, 4, 11],
  ['lombar', 'b', 'r', 144, 77, 12, 15, 4],
  ['gluteos', 'b', 'e', 143, 104, 7, 8], ['gluteos', 'b', 'e', 157, 104, 7, 8],
  ['posteriores', 'b', 'e', 143, 129, 6, 18], ['posteriores', 'b', 'e', 157, 129, 6, 18],
  ['panturrilhas', 'b', 'e', 143, 167, 5, 14], ['panturrilhas', 'b', 'e', 157, 167, 5, 14],
];
function corpoBase(x) {
  return `<circle cx="${x}" cy="16" r="10"/><rect x="${x - 5}" y="24" width="10" height="8" rx="3"/>` +
    `<path d="M${x - 22} 34 Q${x} 28 ${x + 22} 34 L${x + 17} 96 Q${x} 101 ${x - 17} 96 Z"/>` +
    `<rect x="${x - 32}" y="35" width="10" height="38" rx="5" transform="rotate(8 ${x - 27} 35)"/><rect x="${x + 22}" y="35" width="10" height="38" rx="5" transform="rotate(-8 ${x + 27} 35)"/>` +
    `<rect x="${x - 36}" y="71" width="9" height="36" rx="4.5" transform="rotate(4 ${x - 31} 71)"/><rect x="${x + 27}" y="71" width="9" height="36" rx="4.5" transform="rotate(-4 ${x + 31} 71)"/>` +
    `<rect x="${x - 15}" y="96" width="14" height="56" rx="6"/><rect x="${x + 1}" y="96" width="14" height="56" rx="6"/>` +
    `<rect x="${x - 13}" y="150" width="11" height="40" rx="5"/><rect x="${x + 2}" y="150" width="11" height="40" rx="5"/>`;
}
// Quais músculos o exercício trabalha: da ilustração (quando existe) ou do grupo e do nome.
function musculosDe(e) {
  const a = arteDe(e);
  if (a?.primary) {
    const p = EK_MUSCULO[a.primary] || [];
    const s = (a.secondary || []).flatMap((m) => EK_MUSCULO[m] || []).filter((m) => !p.includes(m));
    if (p.length) return { p, s };
  }
  const n = (e.name || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const g = e.group || allExercises().find((x) => x.name === e.name)?.group || '';
  const r = (p, s = []) => ({ p, s });
  if (/triceps|mergulho|supino fechado|flexao fechada/.test(n)) return r(['triceps'], ['peito', 'ombros']);
  if (/rosca de punho/.test(n)) return r(['antebracos']);
  if (/rosca/.test(n)) return r(['biceps'], ['antebracos']);
  if (/panturrilha/.test(n)) return r(['panturrilhas']);
  if (/encolhimento/.test(n)) return r(['trapezio']);
  if (/face pull|crucifixo inverso/.test(n)) return r(['ombros'], ['trapezio']);
  if (/abdutora|abducao|elevacao lateral de perna/.test(n)) return r(['gluteos']);
  if (/adutora/.test(n)) return r(['adutores']);
  if (/flexora|stiff|terra|good morning|pull through/.test(n)) return r(['posteriores'], ['gluteos', 'lombar']);
  if (/gluteo|pelvica|ponte|coice/.test(n)) return r(['gluteos'], ['posteriores']);
  if (/extensora/.test(n)) return r(['quadriceps']);
  if (/lombar|bird dog/.test(n)) return r(['lombar'], ['gluteos']);
  if (/obliq|rotacao na polia|pallof|prancha lateral|bicicleta$/.test(n) && g === 'Core') return r(['obliquos'], ['abdomen']);
  const porGrupo = {
    Peito: r(['peito'], ['triceps', 'ombros']), Costas: r(['dorsais'], ['biceps', 'trapezio']),
    'Pernas e glúteos': r(['quadriceps'], ['gluteos', 'posteriores']), Ombros: r(['ombros'], ['triceps']),
    Braços: r(['biceps']), Core: r(['abdomen'], ['obliquos']), Cardio: r(['quadriceps', 'panturrilhas'], ['gluteos']),
    Mobilidade: r([], []),
  };
  return porGrupo[g] || r([]);
}
// tema 'escuro' (fundo do app) ou 'claro' (miniatura em fundo branco)
function mapaMuscular(e, tema = 'escuro') {
  const { p, s } = musculosDe(e);
  const c = tema === 'claro' ? { corpo: '#E5E5EA', musc: '#D1D1D6' } : { corpo: '#2C2C2E', musc: '#3A3A3C' };
  const forma = (f) => {
    const cor = p.includes(f[0]) ? '#EF4444' : s.includes(f[0]) ? '#F59E0B' : c.musc;
    return f[2] === 'e' ? `<ellipse cx="${f[3]}" cy="${f[4]}" rx="${f[5]}" ry="${f[6]}" fill="${cor}"/>`
      : `<rect x="${f[3]}" y="${f[4]}" width="${f[5]}" height="${f[6]}" rx="${f[7]}" fill="${cor}"/>`;
  };
  const nomes = [...p, ...s].map((m) => MUSCULO_NOME[m]).join(', ');
  return `<svg class="mapa" viewBox="0 0 200 196" role="img" aria-label="Músculos trabalhados: ${esc(nomes || 'corpo todo')}"><g fill="${c.corpo}">${corpoBase(50)}${corpoBase(150)}</g>${FORMAS.map(forma).join('')}</svg>`;
}
