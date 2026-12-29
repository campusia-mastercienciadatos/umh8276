/* resumen de los laboratorios para el README */
const X = require('./carga.cjs')(), fs = require('fs'), path = require('path');
const sims = fs.readFileSync(path.join(__dirname, '../src/sims.js'), 'utf8');
console.log(JSON.stringify({labs: X('MISIONES').map(m => { const b = sims.split('SIM.' + m.id + ' =')[1] || '', g = (b.split('metas:')[1] || '').split('\n  ],')[0]; return {id: m.id, t: m.t.es, d: m.d.es, nr: X('PLANTILLAS')[m.id].length, nm: (g.match(/\{id:/g) || []).length}; })}));
