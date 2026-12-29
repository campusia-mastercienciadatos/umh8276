/* Pruebas comunes: estructura, huecos, determinismo, corrección, ruta, agregado y labs.json.   node tests/retos_test.cjs */
const X = require('./carga.cjs')(); let fallos = 0;
const ok = (c, m, x = '') => { if (!c) fallos++; console.log(c ? '✓' : '✕', m, c ? '' : x); };
const rt = (x, l) => x === null || x === undefined ? '' : typeof x === 'number' ? String(x) : typeof x === 'string' ? x : Array.isArray(x) ? x.map(y => rt(y, l)).join(' · ') : x.j ? x.j.map(y => rt(y, l)).join('; ') : x.t ? fill(x.t[l], x.a, l) : x[l] !== undefined ? x[l] : JSON.stringify(x);
const fill = (s, a, l) => String(s).replace(/\{(\d+)\}/g, (m, i) => a && a[+i] !== undefined ? rt(a[+i], l) : m);
const LABS = X('LABS'), PL = X('PLANTILLAS'), M = X('MISIONES'), T = X('TEMAS'), RA = X('RA'), nuevo = X('nuevoReto'), corrige = X('corrige');
ok(M.length === Object.keys(PL).length && M.every(m => PL[m.id] && LABS[m.id]), 'cada misión tiene textos y plantillas');
ok(M.every(m => m.temas.every(x => T.some(t => t.id === x))) && T.every(t => t.ra.every(a => RA.some(r => r.id === a))), 'currículo coherente');
ok(M.every(m => ['es', 'en', 'pt'].every(l => m.t[l] && m.d[l])), 'misiones en tres idiomas');
const G = JSON.parse(require('fs').readFileSync(__dirname + '/../app.json')).guia;
ok(RA.filter(r => r.literal).every(r => G.ra_es.includes(r.txt.es) && G.ra_en.includes(r.txt.en)), 'los RA marcados como literales coinciden con la guía');
ok(G.ra_es.every(x => RA.some(r => r.txt.es === x)), 'están todos los RA de la guía', G.ra_es.filter(x => !RA.some(r => r.txt.es === x)).join(' | '));
const err = [], vistos = {}; let total = 0;
for (const m of M) for (const pl of ['pre', ...PL[m.id]]) {
  const F = LABS[m.id].retos[pl]; if (!F || !F.enun || !F.sol || !(F.pistas || []).length) { err.push('falta texto ' + m.id + '.' + pl); continue; }
  const dist = new Set(), pos = new Set();
  for (let s = 1; s <= 200; s++) {
    total++; let r; try { r = nuevo(m.id, pl, s * 7919); } catch (e) { err.push(`${m.id}.${pl} semilla ${s}: ${e.message}`); break; }
    const id = `${m.id}.${pl}#${s}`;
    if (JSON.stringify(r) !== JSON.stringify(nuevo(m.id, pl, s * 7919))) err.push('no determinista ' + id);
    if (!T.some(t => t.id === r.tema)) err.push('tema ' + id);
    for (const l of ['es', 'en', 'pt']) for (const x of [fill(F.enun[l], r.a, l), fill(F.sol[l], r.solA, l), ...F.pistas.map(p => fill(p[l], r.pistaA, l)), ...(r.opc || []).map(o => rt(o, l))]) if (/\{\d+\}|undefined|NaN|\[object|Infinity/.test(x)) err.push(`hueco ${id} ${l}: ${x.slice(0, 110)}`);
    dist.add(JSON.stringify([r.a, r.data]));
    if (r.tipo === 'om') { for (const l of ['es', 'en', 'pt']) { const o = r.opc.map(x => rt(x, l)); if (new Set(o).size !== o.length) err.push(`opciones repetidas ${id} ${l}: ${o}`); } if (!(r.ok >= 0 && r.ok < r.opc.length)) err.push('sin correcta ' + id); pos.add(r.ok); if (!corrige(r, r.ok).ok || corrige(r, (r.ok + 1) % r.opc.length).ok) err.push('corrige om ' + id); }
    else if (r.tipo === 'num') { if (!isFinite(r.ok)) err.push('número ' + id); else if (!corrige(r, r.ok).ok || !corrige(r, String(+r.ok.toFixed(r.dec === undefined ? 3 : r.dec)).replace('.', ',')).ok) err.push(`no acepta ${r.ok} a 3 decimales ` + id); if (corrige(r, r.ok + Math.max(Math.abs(r.ok), 1) * 0.6 + 1).ok) err.push('acepta mal ' + id); }
    else if (r.tipo === 'vf') { if (!corrige(r, r.ok).ok || corrige(r, !r.ok).ok) err.push('corrige vf ' + id); } else err.push('tipo ' + r.tipo);
  }
  vistos[m.id + '.' + pl] = dist.size; if (pos.size === 1) err.push('la correcta sale siempre en la misma posición ' + m.id + '.' + pl);
}
ok(!err.length, `${total} retos × 3 idiomas correctos`, '\n   ' + [...new Set(err)].slice(0, 12).join('\n   '));
const pocas = Object.entries(vistos).filter(([k, n]) => !k.endsWith('.pre') && n < 4); ok(!pocas.length, 'cada tipo de reto tiene al menos 4 variantes', JSON.stringify(pocas));
ok(M.every(m => PL[m.id].length >= 4), 'al menos 4 tipos de reto por laboratorio');
/* textos: sin restos del español en los otros idiomas */
const mal = []; const rec = (o, k) => { if (o && typeof o === 'object') { if (typeof o.es === 'string') { ['en', 'pt'].forEach(l => { if (!o[l]) mal.push(k + '.' + l); }); if (/\b(el|la|los|las|una|con|para|del|cuál|cuánto)\b/i.test(o.en || '') && !/\bla (Vall|Mancha)|\bcon\b.*pro/i.test(o.en)) mal.push(k + ' en: ' + o.en.slice(0, 60)); if (/(?<![\p{L}\p{N}_])(el|los|las|y|del|una|cuál|cuánto|más|también)(?![\p{L}\p{N}_])/iu.test((o.pt || '').replace(/\bY(?=[,:;.)])/g, '').replace(/-l[ao]s\b/g, '').replace(/\b(x e|[Cc]om|de|por|um|menor|maior|em|o) y\b/g, '').replace(/·\s*y\b/g, '').replace(/[A-Za-z]\b\s*[=(]/g, '').replace(/(\}|[+,≤≥]\s*|\d)y\b|\by(?=\s*[≤≥+−,)])/g, '')) && o.pt !== o.es) mal.push(k + ' pt: ' + (o.pt || '').slice(0, 70)); } else Object.entries(o).forEach(([a, b]) => rec(b, k + '.' + a)); } };
rec(LABS, 'LABS'); rec(M, 'M'); rec(T, 'T'); rec(RA.map(r => r.medible), 'RA'); ok(!mal.length, 'sin restos de español en inglés y portugués', '\n   ' + mal.slice(0, 15).join('\n   '));
const ahora = Date.UTC(2026, 11, 15), l0 = M[0].id, [p0, p1, p2] = PL[l0], elige = X('eligePlantilla');
ok(elige(l0, {}, null, ahora).pl === p0, 'primera plantilla: la primera nueva');
ok(X('pendientesRepaso')({[l0 + '.' + p0]: {caja: 3, ts: ahora}, [l0 + '.' + p1]: {caja: 1, ts: ahora - 2 * 864e5}}, ahora).join() === l0 + '.' + p1, 'repasos pendientes');
const reg = (pid, a) => ({esquema: X('ESQUEMA'), pid, eventos: a.map(([pl, o]) => ({v: 'respuesta', lab: l0, pl, ok: o})), resumen: {pre: 50, post: 80, g: 0.6, dominio: {[T[0].id]: 0.3}}});
const ag = X('agrega')([reg('a', [[p0, 1], [p1, 1], [p2, 0]]), reg('b', [[p0, 1], [p1, 0], [p2, 0]]), reg('c', [[p0, 0], [p1, 0], [p2, 0]]), {basura: 1}]);
ok(ag.n === 3 && ag.descartados === 1 && ag.propuestas.some(p => p.tipo === 'dificil') && ag.propuestas.some(p => p.tipo === 'tema'), 'panel del profesorado: agregado y propuestas');
const c = JSON.parse(JSON.stringify(LABS)), vl = X('validaLabs'); ok(!vl(c).length, 'labs.json: la copia exacta es válida'); c[l0].retos[p0].enun.pt = ''; ok(vl(c).length === 1, 'labs.json: detecta una traducción vacía');
console.log(fallos ? `\n${fallos} fallo(s)` : '\nTodo correcto'); process.exit(fallos ? 1 : 0);
