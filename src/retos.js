/* ══ Generadores de retos de la 8276. ══ */
const PLANTILLAS = {multi: ['predice', 'ajustado', 'vif', 'lee'], logis: ['prob', 'ventaja', 'corte', 'coste'], vecinos: ['dist', 'vota', 'cuentas', 'dichos'], arbol: ['gini', 'ganancia', 'sigue', 'dichos'], bosque: ['fuera', 'mayoria', 'varianza', 'dichos'], margen: ['lado', 'ancho', 'nucleo', 'dichos'], red: ['params', 'neurona', 'paso', 'elige'], valida: ['entrenos', 'cruzado', 'fuga', 'sintoma']};
const TEMA_PL = {multi: _tm('A1', PLANTILLAS.multi), logis: _tm('A2', PLANTILLAS.logis), vecinos: _tm('B1', PLANTILLAS.vecinos), arbol: _tm('B2', PLANTILLAS.arbol), bosque: _tm('B3', PLANTILLAS.bosque), margen: _tm('C1', PLANTILLAS.margen), red: _tm('C2', PLANTILLAS.red), valida: _tm('D1', PLANTILLAS.valida)};
const ABC = 'ABCDEFGH';
const vfDe = (r, L) => { const k = entre(r, 0, L.length - 1), [q, b, z] = L[k]; return {tipo: 'vf', ok: !!b, a: [q], solA: [z], data: {k, z: r()}}; };
const omDe = (r, L) => { const k = entre(r, 0, L.length - 1), [q, b, ...m] = L[k]; return {tipo: 'om', ...om(r, b, m), a: [q], solA: [b], data: {k, z: r()}}; };
const numr = (v, tol, a, solA, data) => ({tipo: 'num', ok: v, tolAbs: tol, a, solA, numeros: [v], data});
const GEN = {
  multi: {
    pre: r => { const O = LABS.multi.op, n = entre(r, 5, 20); return {tipo: 'om', ...om(r, O.sube, [O.baja, O.igual, O.cero]), a: [n], solA: [n], clave: [O.sube], data: {n}}; },
    predice: r => { const a = entre(r, 10, 90), b = entre(r, 5, 40) / 10, c = entre(r, 2, 20), x = entre(r, 40, 140, 5), h = entre(r, 1, 6), v = a + b * x - c * h; return numr(v, 0.06, [a, num2(b), c, x, h], [a, num2(b), x, c, h, num2(R2(v))], {a, b, c, x, h}); },
    ajustado: r => { const q = entre(r, 30, 95) / 100, p = entre(r, 2, 10), n = entre(r, 25, 120), v = 1 - (1 - q) * (n - 1) / (n - p - 1); return numr(v, 0.006, [num2(q), n, p], [num2(redondea(1 - q, 2)), n - 1, n - p - 1, fx(v, 3)], {q, p, n}); },
    vif: r => { const q = entre(r, 10, 98) / 100, v = 1 / (1 - q); return numr(v, 0.06, [num2(q)], [num2(redondea(1 - q, 2)), num2(R2(v))], {q}); },
    lee: r => vfDe(r, LABS.multi.op.dichos)
  },
  logis: {
    pre: r => { const O = LABS.logis.op, c = entre(r, 4, 7); return {tipo: 'om', ...om(r, O.medio, [O.igual, O.principio, O.final]), a: [c], solA: [c], clave: [O.medio], data: {c, z: r()}}; },
    prob: r => { const a = -entre(r, 10, 60) / 10, b = entre(r, 2, 15) / 10, x = entre(r, 1, 10), z = a + b * x, v = 100 * sig(z); return numr(v, 0.6, [num2(a), num2(b), x], [num2(a), num2(b), x, num2(redondea(z, 1)), fx(v, 1)], {a, b, x}); },
    ventaja: r => { const b = entre(r, 1, 12) / 10, d = entre(r, 1, 3), v = Math.exp(b * d); return numr(v, 0.03 + 0.005 * v, [num2(b), d], [num2(b), d, num2(R2(v))], {b, d}); },
    corte: r => { const b = entre(r, 2, 20) / 10, x = entre(r, 1, 12), a = -redondea(b * x, 2); return numr(x, 0.06, [num2(a), num2(b)], [num2(-a), num2(b), x], {a, b}); },
    coste: r => omDe(r, LABS.logis.op.casos)
  },
  vecinos: {
    pre: r => { const O = LABS.vecinos.op, n = entre(r, 50, 400, 10); return {tipo: 'om', ...om(r, O.cien, [O.mitad, O.cero, O.depende]), a: [n], solA: [n], clave: [O.cien], data: {n}}; },
    dist: r => { const p = [entre(r, 0, 9), entre(r, 0, 9)], q = [entre(r, 0, 9), entre(r, 0, 9)], k = entre(r, 0, 2), a = Math.abs(p[0] - q[0]), b = Math.abs(p[1] - q[1]); if (!a || !b) return GEN.vecinos.dist(r); const v = [a + b, Math.hypot(a, b), Math.max(a, b)][k]; return numr(v, 0.02, [p.join(', '), q.join(', '), LABS.vecinos.op.normas[k]], [`${[`${a} + ${b}`, `√(${a}² + ${b}²)`, `max(${a}, ${b})`][k]}`, num2(R2(v))], {p, q, k}); },
    vota: r => { const n = 7, D = Array.from({length: n}, (_x, i) => [redondea(0.4 + 0.5 * i + entre(r, 0, 4) / 10, 1), r() < 0.5 ? 'R' : 'V']), k = elige(r, [3, 5, 7]), v = D.slice(0, k).filter(d => d[1] === 'R').length, O = LABS.vecinos.op; return {tipo: 'om', ...om(r, 2 * v > k ? O.rojo : O.verde, [2 * v > k ? O.verde : O.rojo, O.empate]), a: [k, une(D.map(d => cad`${num2(d[0])} ${d[1] === 'R' ? O.roj : O.ver}`), '; ')], solA: [k, v, k - v], data: {D, k}}; },
    cuentas: r => { const n = entre(r, 2, 90) * 1000, q = entre(r, 2, 50) * 10; return numr(n * q / 1e6, 0.006, [n, q], [n, q, num2(R2(n * q / 1e6))], {n, q}); },
    dichos: r => vfDe(r, LABS.vecinos.op.dichos)
  },
  arbol: {
    pre: r => { const O = LABS.arbol.op, n = entre(r, 100, 900, 50); return {tipo: 'om', ...om(r, O.menos, [O.cien, O.mas, O.nada]), a: [n], solA: [n], clave: [O.menos], data: {n}}; },
    gini: r => { const a = entre(r, 1, 30), b = entre(r, 1, 30), p = a / (a + b), v = 2 * p * (1 - p); return numr(v, 0.006, [a, b], [fx(p, 3), fx(1 - p, 3), fx(v, 3)], {a, b}); },
    ganancia: r => { const A = [entre(r, 1, 12), entre(r, 1, 12)], B = [entre(r, 1, 12), entre(r, 1, 12)], g = ([a, b]) => 2 * a * b / (a + b) ** 2, na = suma(A), nb = suma(B), G0 = g([A[0] + B[0], A[1] + B[1]]), G1 = (na * g(A) + nb * g(B)) / (na + nb); if (G0 - G1 < 0.02) return GEN.arbol.ganancia(r); return numr(G0 - G1, 0.006, [A[0], A[1], B[0], B[1]], [fx(G0, 3), fx(G1, 3), fx(G0 - G1, 3)], {A, B}); },
    sigue: r => { const a = entre(r, 3, 6), b = entre(r, 2, 6), c = entre(r, 7, 9), h = entre(r, 0, 9), f = entre(r, 0, 9), ap = h <= a ? false : f <= b ? true : h > c; return {tipo: 'vf', ok: ap, a: [h, f], solA: [h, f, ap ? LABS.arbol.op.apr : LABS.arbol.op.sus], data: {a, b, c, h, f, cod: `if horas <= ${a}:\n    y = 0\nelif faltas <= ${b}:\n    y = 1\nelif horas <= ${c}:\n    y = 0\nelse:\n    y = 1`}}; },
    dichos: r => vfDe(r, LABS.arbol.op.dichos)
  },
  bosque: {
    pre: r => { const O = LABS.bosque.op, n = entre(r, 50, 200, 10); return {tipo: 'om', ...om(r, O.estable, [O.sobre, O.doble, O.cero]), a: [n, 10 * n], solA: [n, 10 * n], clave: [O.estable], data: {n}}; },
    fuera: r => { const n = entre(r, 3, 20), v = 100 * (1 - 1 / n) ** n; return numr(v, 0.6, [n], [n - 1, n, fx(v, 1)], {n}); },
    mayoria: r => { const p = entre(r, 55, 90) / 100, k = elige(r, [3, 5]), v = 100 * (k === 3 ? 3 * p * p * (1 - p) + p ** 3 : 10 * p ** 3 * (1 - p) ** 2 + 5 * p ** 4 * (1 - p) + p ** 5); return numr(v, 0.6, [k, num2(p)], [k === 3 ? cad`3 · ${num2(p)}² · ${num2(redondea(1 - p, 2))} + ${num2(p)}³` : cad`10 · ${num2(p)}³ · ${num2(redondea(1 - p, 2))}² + 5 · ${num2(p)}⁴ · ${num2(redondea(1 - p, 2))} + ${num2(p)}⁵`, fx(v, 1)], {p, k}); },
    varianza: r => { const s = entre(r, 2, 20), q = entre(r, 1, 9) / 10, B0 = elige(r, [10, 20, 50, 100]), v = q * s + (1 - q) * s / B0; return numr(v, 0.02, [s, num2(q), B0], [num2(q), s, num2(redondea(1 - q, 1)), B0, num2(R2(v))], {s, q, B0}); },
    dichos: r => vfDe(r, LABS.bosque.op.dichos)
  },
  margen: {
    pre: r => { const O = LABS.margen.op, n = entre(r, 80, 300, 10); return {tipo: 'om', ...om(r, O.nada, [O.gira, O.aleja, O.error]), a: [n], solA: [n], clave: [O.nada], data: {n}}; },
    lado: r => { const a = entre(r, 1, 6) * elige(r, [-1, 1]), b = entre(r, 1, 6) * elige(r, [-1, 1]), c = entre(r, -10, 10), x = entre(r, -6, 6), y = entre(r, -6, 6), v = a * x + b * y + c; return numr(v, 0.01, [a, b, c, x, y], [a, x, b, y, c, v], {a, b, c, x, y}); },
    ancho: r => { const [a, b, h] = elige(r, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [0.6, 0.8, 1], [0.3, 0.4, 0.5], [1.5, 2, 2.5]]), v = 2 / h; return numr(v, 0.006, [num2(a), num2(b)], [num2(a), num2(b), num2(h), fx(v, 3)], {a, b, z: r()}); },
    nucleo: r => { const g = entre(r, 1, 20) / 10, a = entre(r, 0, 2), b = entre(r, 1, 2), d = a * a + b * b, v = Math.exp(-g * d); if (v < 0.01) return GEN.margen.nucleo(r); return numr(v, 0.006, [num2(g), a, b], [num2(g), d, fx(v, 3)], {g, a, b}); },
    dichos: r => vfDe(r, LABS.margen.op.dichos)
  },
  red: {
    pre: r => { const O = LABS.red.op, n = entre(r, 1000, 9000, 500); return {tipo: 'om', ...om(r, O.recta, [O.pronto, O.tarde, O.curva]), a: [n], solA: [n], clave: [O.recta], data: {n}}; },
    params: r => { const e = entre(r, 2, 30), h = entre(r, 2, 40), s = entre(r, 1, 10), v = (e + 1) * h + (h + 1) * s; return numr(v, 0.01, [e, h, s], [e, h, s, v], {e, h, s}); },
    neurona: r => { const w = [entre(r, -20, 20) / 10, entre(r, -20, 20) / 10], x = [entre(r, -5, 5), entre(r, -5, 5)], b = entre(r, -3, 3), z = redondea(w[0] * x[0] + w[1] * x[1] + b, 4), v = Math.max(0, z); return numr(v, 0.02, [num2(w[0]), num2(w[1]), b, x[0], x[1]], [num2(redondea(z, 2)), num2(redondea(v, 2))], {w, x, b}); },
    paso: r => { const w = entre(r, -30, 30) / 10, g = entre(r, 1, 40) / 10 * elige(r, [-1, 1]), e = elige(r, [0.01, 0.05, 0.1, 0.2, 0.5]), v = w - e * g; return numr(v, 0.0011, [num2(w), num2(g), num2(e)], [num2(w), num2(e), num2(g), num2(redondea(v, 3))], {w, g, e}); },
    elige: r => omDe(r, LABS.red.op.casos)
  },
  valida: {
    pre: r => { const O = LABS.valida.op, n = entre(r, 6, 15); return {tipo: 'om', ...om(r, O.complejo, [O.simple, O.mejor, O.azar]), a: [n], solA: [n], clave: [O.complejo], data: {n, z: r()}}; },
    entrenos: r => { const k = elige(r, [3, 5, 10]), a = entre(r, 2, 8), b = entre(r, 2, 6); return numr(k * a * b + 1, 0.01, [a, b, k], [a, b, k, k * a * b + 1], {k, a, b}); },
    cruzado: r => { const E = Array.from({length: 5}, () => entre(r, 700, 990) / 10), v = media(E); return numr(v, 0.06, [une(E.map(e => fx(e, 1)), '; ')], [une(E.map(e => fx(e, 1)), ' + '), num2(R2(v))], {E}); },
    fuga: r => vfDe(r, LABS.valida.op.fugas),
    sintoma: r => { const O = LABS.valida.op, k = entre(r, 0, 2), a = k === 1 ? entre(r, 60, 68) : entre(r, 91, 99), b = k === 0 ? a - entre(r, 18, 30) : a - entre(r, 0, 2), Q = [O.sobre, O.infra, O.bien]; return {tipo: 'om', ...om(r, Q[k], Q.filter((_q, i) => i !== k)), a: [a, b], solA: [a, b, a - b, Q[k]], data: {k, a, b}}; }
  }
};
