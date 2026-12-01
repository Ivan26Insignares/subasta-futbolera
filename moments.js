// Modo "Momentos históricos": sin valoraciones. Por posición hay 5 tipos:
//   goat   = el mejor de la historia en su posición
//   legend = leyenda
//   hero   = héroe de un título o de una noche
//   moment = prime exacto: el jugador en un partido concreto
//   troll  = troll
// Los jugadores están en momentos/*.js (un archivo por posición). Formato de cada línea:
//   'Nombre|País|CARACTERÍSTICA|Equipo del que es ídolo o por el que se le recuerda|frase al revelar|partido (solo prime exacto)|búsqueda wikipedia'
// Los tres últimos campos son opcionales.
(function (root) {
const POS = ['POR', 'LD', 'DFD', 'DFI', 'LI', 'MCD', 'MC', 'MCO', 'EI', 'ED', 'DC'];
const FILES = ['por', 'ld', 'dfd', 'dfi', 'li', 'mcd', 'mc', 'mco', 'ei', 'ed', 'dc', 'extra', 'extra2'];
const isNode = typeof module !== 'undefined' && module.exports;
const parts = isNode ? FILES.map((f) => require('./momentos/' + f + '.js')) : (root.SF_MOM_DATA || []);

const DEFAULT_BIO = {
  goat: 'Para muchos, el mejor de la historia en su posición.',
  legend: 'Leyenda absoluta del fútbol.',
  hero: 'Héroe de una noche que nadie olvida.',
  moment: 'Una actuación para la historia.',
  troll: 'Fichaje de los que dan para memes eternos.',
};

const MOMENTS = {};
for (const p of POS) MOMENTS[p] = [];
for (const part of parts) {
  for (const [pos, tiers] of Object.entries(part)) {
    const seen = new Set(MOMENTS[pos].map((x) => x.name));
    for (const [tier, list] of Object.entries(tiers)) {
      for (const line of list) {
        const [name, nat, attr, team, bio, match, q] = line.split('|');
        if (seen.has(name)) continue; // nunca el mismo jugador dos veces en una posición
        seen.add(name);
        MOMENTS[pos].push({ name, tier, nat, attr, team: team || '', bio: bio || DEFAULT_BIO[tier], match: match || '', q: q || `${name} footballer` });
      }
    }
  }
}
const MOMENT_TIERS = ['goat', 'legend', 'hero', 'moment', 'troll'];

const DATA = { MOMENTS, MOMENT_TIERS };
if (isNode) module.exports = DATA;
else root.SF_MOMENTS = DATA;
})(typeof window !== 'undefined' ? window : globalThis);
