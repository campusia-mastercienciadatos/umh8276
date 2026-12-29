/* ══ PORTADA, RUTA Y PROGRESO ══ */
function tarjetaLab(m, D, rec) {
  const Lb = S.labs[m.id], p = domLab(m.id, D), est = !Lb || (!Lb.pre && !Lb.exp) ? t('Sin empezar') : Lb.fase < 3 ? t('Fase {0} de 4: {1}', Lb.fase + 1, t(FASES[Lb.fase])) : hechas().includes(m.id) ? t('Completado') : t('Practicando');
  return `<button type="button" class="fa-lcard${rec ? ' fa-rec' : ''}" style="--c:${m.c}" data-lab="${m.id}"><span class="fa-lt">${ico(m.ico)}${esc(L(m.t))}</span><small>${esc(L(m.d))}</small><span class="fa-row"><span class="fa-chip">${esc(est)}</span><span class="fa-chip vio">${m.temas.join(' · ')}</span></span><span class="fa-bar" role="img" aria-label="${esc(t('Dominio mínimo de sus temas: {0} %', pct(p)))}"><span style="width:${pct(p)}%"></span></span></button>`;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-lab]'); if (b && (b.classList.contains('fa-lcard') || b.classList.contains('fa-link'))) go(hubDe(b.dataset.lab)); });
function pintaInicio() {
  const D = dom(); $('inicioLabs').innerHTML = MISIONES.map(m => tarjetaLab(m, D, false)).join('');
  const n = S.log.filter(x => x.v === 'respuesta').length;
  $('inicioProj').innerHTML = n && !MODO_DEMO ? `${esc(t('Llevas {0} respuestas en este navegador.', n))} <button class="btn btn-ghost btn-sm" id="btnCont" type="button">${esc(t('Seguir mi ruta'))}</button>` : '';
  $('inicioRA').innerHTML = `<ul class="fa-ra">${RA.map(r => `<li><b>${r.id}</b> ${esc(L(r.txt))} <span class="fa-chip ${r.literal ? 'ok' : 'aviso'}">${esc(r.literal ? t('literal · {0}', r.fuente) : t('propuesta pendiente de revisión'))}</span><small>${esc(t('Cómo se comprueba aquí:'))} ${esc(L(r.medible))}</small></li>`).join('')}</ul><p class="help">${esc(L(LABS.meta.aviso))}</p>`;
}
$('btnStart').onclick = () => go(1);
document.addEventListener('click', e => { if (e.target.id === 'btnCont') go(1); });
function pintaRuta() {
  const D = dom(), sm = siguienteMision(MISIONES, D, hechas()), m = mision(sm.id), tm = m.temas.reduce((a, x) => D[x].p < D[a].p ? x : a, m.temas[0]);
  const rep = pendientesRepaso(S.cajas);
  $('rutaNext').innerHTML = `<div class="card fa-next" style="--c:${m.c}"><div class="sh-ico" style="--c:${m.c}">${ico(m.ico)}</div><div style="flex:1;min-width:220px"><p class="fa-kicker">${esc(t('Te recomendamos'))}</p><h3 style="margin:0">${esc(L(m.t))}</h3>
    <p>${esc(sm.motivo === 'pendiente_menor_dominio' ? t('Es el laboratorio pendiente con el tema que menos dominas: {0} ({1}), con un {2} % de dominio estimado.', tm, L(temaDe(tm).t), pct(D[tm].p)) : t('Has completado todos: repasa el de menor dominio, {0} ({1} %).', tm, pct(D[tm].p)))}</p></div>
    <button class="btn btn-primary" type="button" data-lab="${m.id}" id="btnIrRec">${esc(t('Ir al laboratorio'))}${ico('right')}</button></div>
    ${rep.length ? `<div class="card"><h3>${ico('refresh')} ${esc(t('Repasos que tocan hoy ({0})', rep.length))}</h3><div class="fa-row">${rep.slice(0, 8).map(k => { const [lb, pl] = k.split('.'); return `<button class="btn btn-ghost btn-sm" type="button" data-rep="${k}">${esc(L(mision(lb).t))} · ${esc(t('caja {0}', S.cajas[k].caja))}</button>`; }).join('')}</div><p class="help">${esc(t('Repaso espaciado (cajas de Leitner): lo que fallas vuelve pronto; lo que aciertas, cada vez más tarde.'))}</p></div>` : ''}`;
  $('rutaLabs').innerHTML = MISIONES.map(x => tarjetaLab(x, D, x.id === m.id)).join('');
  $('btnIrRec').onclick = () => go(hubDe(m.id));
}
document.addEventListener('click', e => { const b = e.target.closest('[data-rep]'); if (!b) return; const [lb, pl] = b.dataset.rep.split('.'), Lb = lab(lb); if (Lb.fase < 3) Lb.fase = 3; if (!Lb.cur || Lb.cur.res) nuevoPost(lb, pl); go(hubDe(lb)); });
/* ══ SIMULACRO: retos mezclados de todos los laboratorios, sin pistas y con la corrección al final. No es una nota ══ */
function nuevoExamen(n) {
  const r = prng(hashStr(S.pid + '|ex|' + Date.now())), it = []; let labs = [];
  while (it.length < n) { if (!labs.length) labs = mezcla(MISIONES.map(m => m.id), r); const id = labs.pop(), ya = it.map(x => x.reto.lab + '.' + x.reto.pl), P = PLANTILLAS[id], libres = P.filter(p => !ya.includes(id + '.' + p));
    it.push({reto: nuevoReto(id, elige(r, libres.length ? libres : P), Math.floor(r() * 2 ** 31)), resp: null}); }
  S.examen = {it, i: 0, fin: false, t0: Date.now()}; guardaYa();
}
function pintaExamen() {
  const X = S.examen, box = $('examen');
  if (!X) { box.innerHTML = `<p>${esc(q3('Elige cuántos retos quieres. Salen mezclados de todos los laboratorios, sin pistas; la corrección, con cada solución, aparece al final y actualiza tu ruta.', 'Choose how many challenges you want. They come mixed from every lab, without hints; the marking, with every solution, appears at the end and updates your route.', 'Escolha quantos desafios quer. Saem misturados de todos os laboratórios, sem pistas; a correção, com cada solução, aparece no fim e atualiza a sua rota.'))}</p><div class="actions">${[nLab, 2 * nLab].map((n, i) => `<button class="btn ${i ? 'btn-ghost' : 'btn-primary'}" type="button" data-ex="n${n}">${esc(q3('{0} retos', '{0} challenges', '{0} desafios').replace('{0}', n))}</button>`).join('')}</div><p class="help">${esc(q3('Es un entrenamiento: no reproduce el examen de la asignatura ni da una nota.', 'It is training: it does not reproduce the course exam or give a grade.', 'É um treino: não reproduz o exame da disciplina nem dá uma nota.'))}</p>`; return; }
  if (!X.fin) {
    const {reto, resp} = X.it[X.i];
    box.innerHTML = `<p class="fa-kicker">${esc(q3('Reto', 'Challenge', 'Desafio'))} ${X.i + 1} / ${X.it.length} <span class="fa-chip">${esc(L(mision(reto.lab).t))}</span></p><p class="fa-h" tabindex="-1">${esc(enunciado(reto))}</p>${extraReto(reto)}${uiResp('x', reto, resp, false).replace(/num-x/g, 'xnum')}
      <div class="actions">${X.i ? `<button class="btn btn-ghost" type="button" data-ex="prev">${esc(t('Atrás'))}</button>` : ''}<button class="btn btn-primary" type="button" data-ex="${X.i < X.it.length - 1 ? 'next' : 'fin'}">${esc(X.i < X.it.length - 1 ? t('Siguiente') : q3('Terminar y corregir', 'Finish and mark', 'Terminar e corrigir'))}</button><button class="btn btn-ghost" type="button" data-ex="del">${esc(q3('Abandonar', 'Abandon', 'Abandonar'))}</button></div>`; return;
  }
  const ok = X.it.filter(x => x.ok).length;
  box.innerHTML = `<div class="fa-read"><div><small>${esc(q3('Correctos', 'Correct', 'Corretos'))}</small><b>${ok} / ${X.it.length}</b></div></div><div class="actions"><button class="btn btn-primary" type="button" data-ex="del">${esc(q3('Hacer otro simulacro', 'Take another mock test', 'Fazer outro simulacro'))}</button></div>
    ${X.it.map((x, i) => `<div class="fa-exq"><p><b>${i + 1}. ${esc(enunciado(x.reto))}</b></p>${extraReto(x.reto)}<p>${esc(q3('Tu respuesta:', 'Your answer:', 'A sua resposta:'))} <b>${esc(x.resp === null || x.resp === '' ? '—' : respTxt(x.reto, x.resp))}</b> ${x.ok ? '✓' : '✕'}</p><div class="fa-fb ${x.ok ? 'ok' : 'no'}">${x.ok ? '' : `<b>${esc(okTxt(x.reto))}</b>`}${esc(solucion(x.reto))}</div><button class="fa-link" type="button" data-lab="${x.reto.lab}">${esc(L(mision(x.reto.lab).t))}</button></div>`).join('')}`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('#examen [data-ex],#examen [data-r]'); if (!b) return; const X = S.examen;
  if (b.dataset.r !== undefined) { if (!X || X.fin) return; const v = b.dataset.r; X.it[X.i].resp = v === 'true' ? true : v === 'false' ? false : +v; guarda(); pintaExamen(); document.querySelector(`#examen [data-r="${v}"]`)?.focus(); return; }
  const a = b.dataset.ex;
  if (a[0] === 'n' && a !== 'next') nuevoExamen(+a.slice(1)); else if (a === 'next') X.i++; else if (a === 'prev') X.i--; else if (a === 'del') { S.examen = null; guarda(); }
  else if (a === 'fin') { const ahora = Date.now(); X.it.forEach(x => { x.ok = x.resp !== null && x.resp !== '' && corrige(x.reto, x.resp).ok; const k = x.reto.lab + '.' + x.reto.pl; S.hist.push({tema: x.reto.tema, ok: x.ok, G: adivina(x.reto), ts: ahora}); S.cajas[k] = {caja: cajaNueva(S.cajas[k]?.caja, x.ok), ts: ahora}; S.log.push({ts: ahora, v: 'simulacro', lab: x.reto.lab, pl: x.reto.pl, tema: x.reto.tema, ok: x.ok}); }); X.fin = true; guardaYa(); }
  pintaExamen(); window.scrollTo({top: 0, behavior: 'instant'}); document.querySelector('#examen .fa-h')?.focus();
});
document.addEventListener('input', e => { if (e.target.id === 'xnum' && S.examen) { S.examen.it[S.examen.i].resp = e.target.value; guarda(); } });

function pintaProgreso() {
  const D = dom(), pp = prePost(S.labs), rep = pendientesRepaso(S.cajas);
  $('progPP').innerHTML = `<h3>${ico('target')} ${esc(t('Predicción frente a práctica'))}</h3>${pp.n ? `<div class="fa-read"><div><small>${esc(t('Predicciones (pre)'))}</small><b>${pp.pre} %</b></div><div><small>${esc(t('Práctica (post)'))}</small><b>${pp.post} %</b></div><div><small>${esc(t('Ganancia normalizada'))}</small><b>${pp.g === null ? '—' : fmtN(pp.g)}</b></div><div><small>${esc(q3('Desafíos del simulador', 'Simulator challenges', 'Desafios do simulador'))}</small><b>${MISIONES.reduce((a, m) => a + (S.labs[m.id]?.logros || []).length, 0)}/${MISIONES.reduce((a, m) => a + (SIM[m.id].metas || []).length, 0)}</b></div></div>
    <p class="help">${esc(t('Calculado con {0} laboratorio(s) que tienen predicción y práctica. Ganancia de Hake: (post − pre) / (100 − pre). Es un indicador de tu progreso, no una nota.', pp.n))}</p>` : `<p class="empty">${esc(t('Completa la predicción y al menos un reto de práctica en un laboratorio para ver este indicador.'))}</p>`}`;
  $('progRep').innerHTML = `<h3>${ico('refresh')} ${esc(t('Repaso espaciado'))}</h3><p>${esc(rep.length ? t('Te tocan {0} repaso(s) hoy.', rep.length) : t('No te toca ningún repaso ahora.'))}</p>${rep.length ? `<button class="btn btn-primary btn-sm" type="button" data-rep="${rep[0]}">${esc(t('Empezar el primero'))}</button>` : ''}<p class="help">${esc(t('Intervalos de 1, 2, 4, 8 y 16 días según la caja.'))}</p>`;
  $('progTemas').innerHTML = `<h3>${ico('chart')} ${esc(t('Dominio estimado por tema'))}</h3>${TEMAS.map(x => barraTema(x.id, D[x.id].p, (CURSO.modulos.find(q => q.id === x.mod) || {}).c || '#1F5673')).join('')}<p class="help">${esc(t('Probabilidad de dominio según tus respuestas (BKT); baja poco a poco si pasan días sin practicar (semivida de 14 días). Empieza en el 20 %.'))}</p>`;
  $('progLabs').innerHTML = `<h3>${ico('grid')} ${esc(t('Laboratorios'))}</h3><div class="fa-tw"><table><thead><tr><th>${esc(t('Laboratorio'))}</th><th>${esc(t('Fase'))}</th><th>${esc(t('Predicción'))}</th><th>${esc(t('Práctica'))}</th></tr></thead><tbody>
    ${MISIONES.map(m => { const Lb = S.labs[m.id]; return `<tr><td><button class="fa-link" type="button" data-lab="${m.id}">${esc(L(m.t))}</button></td><td>${Lb ? Math.min(4, Lb.fase + 1) + '/4' : '—'}</td><td>${Lb && Lb.pre ? (Lb.pre.ok ? '✓' : '✕') : '—'}</td><td>${Lb && Lb.post.length ? Lb.post.filter(x => x.ok).length + '/' + Lb.post.length : '—'}</td></tr>`; }).join('')}</tbody></table></div>`;
  $('progExport').innerHTML = `<h3>${ico('download')} ${esc(t('Tu registro anónimo'))}</h3><p>${esc(t('Si participas en un estudio, puedes descargar tu registro y entregarlo a tu profesorado. Es voluntario: el seudónimo {0} es aleatorio, no lleva la hora exacta y no incluye tus textos salvo que lo marques.', S.pid))}</p>
    <label class="fa-chk"><input type="checkbox" id="expTextos"> ${esc(t('Incluir mis explicaciones escritas (texto libre)'))}</label>
    <div class="actions"><button class="btn btn-primary" type="button" id="btnExport">${esc(t('Descargar mi registro (JSON)'))}</button><button class="btn btn-ghost" type="button" id="btnDicc">${esc(t('Diccionario de datos (CSV)'))}</button><button class="btn btn-ghost" type="button" id="btnBorrar">${ico('trash')}${esc(t('Borrar mis datos'))}</button></div>
    <p class="help">${esc(t('Para publicar resultados con estos datos hacen falta la aprobación del OEP de la UMH, el consentimiento informado y, idealmente, un prerregistro en OSF.'))}</p>`;
  $('btnExport').onclick = () => { const j = registroExport($('expTextos').checked); dl(`${APP}_${S.pid}.json`, JSON.stringify(j, null, 1), 'application/json'); };
  $('btnDicc').onclick = descargaDicc;
  $('btnBorrar').onclick = async () => { if (!confirm(t('¿Borrar todo tu progreso de este navegador? No se puede deshacer.'))) return; S = nuevoS(); await guardaYa(); go(0); toast(t('Datos borrados.')); };
}
function registroExport(conTextos) {
  const r0 = (S.log[0] || {ts: Date.now()}).ts, D = dom(), pp = prePost(S.labs);
  const ev = S.log.map(e => { const o = {t: Math.round((e.ts - r0) / 1000), v: e.v}; ['lab', 'pl', 'tema', 'ok', 'pre', 'ms', 'pistas', 'conf', 'conceptos', 'quitadas'].forEach(k => { if (e[k] !== undefined) o[k] = e[k]; }); return o; });
  if (conTextos) MISIONES.forEach(m => { const x = S.labs[m.id]; if (x && x.expl && x.expl.texto) ev.push({t: null, v: 'explicacion', lab: m.id, texto: x.expl.texto}); });
  const dominio = {}; Object.keys(D).forEach(k => dominio[k] = redondea(D[k].p, 3));
  return {esquema: ESQUEMA, version: 1, app: APP, pid: S.pid, demo: MODO_DEMO || undefined, dia: new Date().toISOString().slice(0, 10), idioma: LANG, eventos: ev, resumen: {pre: pp.pre, post: pp.post, g: pp.g, n_labs: pp.n, dominio}};
}
const descargaDicc = () => dl(APP + '_diccionario.csv', csvDe(['campo', 'tipo', 'descripcion'], DICCIONARIO), 'text/csv;charset=utf-8');

/* ══ PANEL DEL PROFESORADO ══ */
let AGR = null;
function pintaProf() {
  $('profTextos').innerHTML = `<h3>${ico('doc')} ${esc(t('Textos de los laboratorios (labs.json)'))}</h3><p>${esc(t('Todos los textos docentes están en un JSON con los tres idiomas. Descárgalo, corrígelo (sin cambiar las claves ni los huecos {0}, {1}…) y vuelve a cargarlo: la app lo valida y lo guarda en este navegador.'))}</p>
    <div class="actions"><button class="btn btn-primary" type="button" id="btnLabsDl">${ico('download')}${esc(t('Descargar labs.json'))}</button><label class="btn btn-ghost" for="labsUp">${ico('upload')}${esc(t('Cargar un labs.json corregido'))}</label><input type="file" id="labsUp" accept=".json,application/json" hidden><button class="btn btn-ghost" type="button" id="btnLabsReset">${esc(t('Volver a los textos originales'))}</button></div><p class="help" id="labsEst">${esc(LABS_PROPIO ? t('Estás usando textos cargados por el profesorado en este navegador.') : t('Estás usando los textos originales de la app.'))}</p>`;
  $('btnLabsDl').onclick = () => dl('labs.json', JSON.stringify(LABS, null, 1), 'application/json');
  $('labsUp').onchange = async e => { const f = e.target.files[0]; if (!f) return; let j; try { j = JSON.parse(await f.text()); } catch { return ($('labsEst').textContent = t('El fichero no es un JSON válido.')); }
    const err = validaLabs(j); if (err.length) { $('labsEst').innerHTML = esc(t('No se ha cargado: {0} problema(s).', err.length)) + '<br><code>' + esc(err.slice(0, 8).join(' · ')) + '</code>'; return; }
    await kv('readwrite', s => s.put(j, 'labs_custom')); aplicaLabs(j); toast(t('Textos cargados y validados.')); pintaProf(); };
  $('btnLabsReset').onclick = async () => { await kv('readwrite', s => s.delete('labs_custom')); location.reload(); };
  const A = AGR;
  $('profRegistros').innerHTML = `<h3>${ico('chart')} ${esc(t('Registros del alumnado'))}</h3><p>${esc(t('Carga los ficheros JSON que el alumnado te haya entregado voluntariamente. Se analizan aquí mismo; no se envían a ningún sitio.'))}</p>
    <div class="actions"><label class="btn btn-primary" for="regUp">${ico('upload')}${esc(t('Cargar registros (JSON)'))}</label><input type="file" id="regUp" accept=".json,application/json" multiple hidden><button class="btn btn-ghost" type="button" id="btnDicc2">${esc(t('Diccionario de datos (CSV)'))}</button><button class="btn btn-ghost" type="button" id="btnPy">${esc(t('Script de análisis (Python)'))}</button></div>
    ${A ? `<div class="fa-read"><div><small>${esc(t('Registros válidos'))}</small><b>${A.n}</b></div><div><small>${esc(t('Pre medio'))}</small><b>${A.pre ?? '—'} %</b></div><div><small>${esc(t('Post medio'))}</small><b>${A.post ?? '—'} %</b></div><div><small>${esc(t('Ganancia media (n)'))}</small><b>${A.g ?? '—'} (${A.nG})</b></div></div>${A.descartados ? `<p class="aviso">${esc(t('{0} fichero(s) descartados por no tener el formato del registro.', A.descartados))}</p>` : ''}
      <h4>${esc(t('Propuestas de mejora (las decide el profesorado)'))}</h4><ul>${A.propuestas.map(p => `<li>${esc(t({dificil: 'Revisar «{0}»: solo acierta el {1} %; puede ser confuso o necesitar más práctica.', facil: '«{0}» lo acierta el {1} %: quizá conviene subir la dificultad.', discrimina: '«{0}» discrimina poco (r = {1}): revisa si mide lo mismo que el resto.', tema: 'El tema {0} tiene un dominio medio del {1} %: refuérzalo en clase.'}[p.tipo], p.k, p.tipo === 'discrimina' ? fmtN(p.v) : pct(p.v)))}</li>`).join('') || `<li>${esc(t('Sin propuestas con los datos actuales (hacen falta al menos 3–5 estudiantes por reto).'))}</li>`}</ul>
      <div class="fa-tw"><table><thead><tr><th>${esc(t('Reto'))}</th><th>n</th><th>${esc(t('Intentos'))}</th><th>${esc(t('Dificultad (p)'))}</th><th>${esc(t('Discriminación (r)'))}</th></tr></thead><tbody>${Object.entries(A.items).map(([k, x]) => `<tr><td>${esc(k)}</td><td>${x.n}</td><td>${x.intentos}</td><td>${x.p ?? '—'}</td><td>${x.disc ?? '—'}</td></tr>`).join('')}</tbody></table></div>
      <div class="actions"><button class="btn btn-ghost" type="button" id="btnAgrCsv">${esc(t('Descargar la tabla (CSV)'))}</button></div>` : ''}
    <p class="help">${esc(t('La app produce el conjunto de datos y el análisis descriptivo; no produce por sí sola evidencia publicable. Para publicar: aprobación del OEP de la UMH, consentimiento informado, RGPD y, idealmente, un diseño prerregistrado en OSF con grupo de comparación.'))}</p>`;
  $('regUp').onchange = async e => { const out = []; for (const f of e.target.files) { try { out.push(JSON.parse(await f.text())); } catch { out.push(null); } } AGR = agrega(out); pintaProf(); };
  $('btnDicc2').onclick = descargaDicc;
  $('btnPy').onclick = () => dl(APP + '_analisis.py', SCRIPT_PY, 'text/x-python');
  if ($('btnAgrCsv')) $('btnAgrCsv').onclick = () => dl(APP + '_retos.csv', csvDe(['reto', 'n', 'intentos', 'p', 'r'], Object.entries(AGR.items).map(([k, x]) => [k, x.n, x.intentos, x.p, x.disc])), 'text/csv;charset=utf-8');
}
$('btnProf').onclick = () => go(HPROF);
const SCRIPT_PY = `#!/usr/bin/env python3
"""${APP}: análisis descriptivo de los registros anónimos (solo biblioteca estándar).
Uso:  python3 ${APP}_analisis.py carpeta_con_los_json  [salida.csv]
Calcula, por estudiante, el acierto en predicciones (pre) y práctica (post) y la ganancia de Hake;
por reto, la dificultad (p) y la discriminación (correlación ítem-resto). Es descriptivo: para publicar
hacen falta aprobación ética (OEP de la UMH), consentimiento informado y, idealmente, prerregistro (OSF)."""
import json, sys, pathlib, csv, statistics as st
def pearson(x, y):
    if len(x) < 3: return None
    mx, my = st.mean(x), st.mean(y); sxy = sum((a-mx)*(b-my) for a, b in zip(x, y)); sx = sum((a-mx)**2 for a in x); sy = sum((b-my)**2 for b in y)
    return round(sxy/(sx*sy)**0.5, 2) if sx and sy else None
regs = []
for f in sorted(pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.').glob('*.json')):
    try:
        j = json.loads(f.read_text(encoding='utf-8'))
        if j.get('esquema') == '${APP}-registro' and not j.get('demo'): regs.append(j)
    except Exception as e: print('descartado', f.name, e)
print('registros válidos:', len(regs))
res = [r.get('resumen', {}) for r in regs]
for k in ('pre', 'post', 'g'):
    v = [x[k] for x in res if isinstance(x.get(k), (int, float))]
    if v: print(f'{k}: media {st.mean(v):.2f}  DE {st.pstdev(v):.2f}  n {len(v)}')
est = []
for r in regs:
    m = {}
    for e in r['eventos']:
        if e.get('v') == 'respuesta': m.setdefault(e['lab'] + '.' + e['pl'], []).append(1 if e.get('ok') else 0)
    est.append(m)
claves = sorted({k for m in est for k in m}); filas = []
for k in claves:
    con = [m for m in est if k in m]; it = [st.mean(m[k]) for m in con]
    resto = [st.mean([v for kk, vv in m.items() if kk != k for v in vv]) if len(m) > 1 else None for m in con]
    par = [(a, b) for a, b in zip(it, resto) if b is not None]
    filas.append([k, len(con), round(st.mean(it), 2), pearson([a for a, _ in par], [b for _, b in par])])
out = sys.argv[2] if len(sys.argv) > 2 else '${APP}_retos.csv'
with open(out, 'w', newline='', encoding='utf-8') as fh:
    w = csv.writer(fh, delimiter=';'); w.writerow(['reto', 'n', 'p', 'r']); w.writerows(filas)
print('tabla por reto en', out)
`;

/* ══ EJEMPLO (sin clave): un estudiante ficticio con progreso, para ver la ruta y el progreso en marcha ══ */
const retoPreDe = (id, pid) => nuevoReto(id, 'pre', hashStr(pid + '|' + id + '|pre'));
function estadoDemo() {
  const D = nuevoS(); D.pid = 'demo'; const ahora = Date.now(), dia = 864e5; let ts = ahora - 6 * dia;
  const plan = Object.fromEntries(MISIONES.map((m, i) => [m.id, [[true, true, false, true, true], [false, true, true, true, true], [true, false, true, true, true]][i % 3]]));
  Object.entries(plan).forEach(([id, rs]) => {
    const pre = nuevoReto(id, 'pre', hashStr('demo|' + id)), Lb = D.labs[id] = {fase: 3, pre: {resp: null, ok: rs[0], conf: 2, ts}, preResp: null, preConf: 2, exp: 4, expl: {texto: '…', conceptos: []}, cur: null, post: [], sim: {}, ultimaPl: null};
    D.hist.push({tema: pre.tema, ok: rs[0], G: adivina(pre), ts}); D.log.push({ts, v: 'respuesta', lab: id, pl: 'pre', tema: pre.tema, ok: rs[0], pre: true});
    rs.slice(1).forEach((ok, i) => { ts += 3 * 3600e3; const pl = PLANTILLAS[id][i % PLANTILLAS[id].length], r = nuevoReto(id, pl, hashStr('demo|' + id + i)); D.hist.push({tema: r.tema, ok, G: adivina(r), ts}); Lb.post.push({pl, ok, ts}); D.cajas[id + '.' + pl] = {caja: cajaNueva(D.cajas[id + '.' + pl]?.caja, ok), ts}; D.log.push({ts, v: 'respuesta', lab: id, pl, tema: r.tema, ok, pre: false}); });
  });
  const m0 = MISIONES[0].id; D.labs[m0] = {fase: 1, pre: {resp: retoPreDe(m0, 'demo').ok, ok: true, conf: 3, ts}, preResp: null, preConf: 3, exp: 0, expl: null, cur: null, post: [], sim: {}, ultimaPl: null};
  return D;
}
async function entraDemo() { if (!MODO_DEMO) await guardaYa(); MODO_DEMO = true; S = estadoDemo(); $('demoBar').hidden = false; go(1); toast(t('Ejemplo de demostración, sin usar la IA')); }
async function saleDemo() { MODO_DEMO = false; S = {...nuevoS(), ...((await cargaEstado('main')) || {})}; $('demoBar').hidden = true; go(0); }
$('btnEjemplo').onclick = entraDemo; $('btnSalirDemo').onclick = saleDemo;

/* ══ textos del profesorado guardados en este navegador ══ */
let LABS_PROPIO = false;
function aplicaLabs(j) { Object.keys(LABS).forEach(k => { LABS[k] = j[k]; }); LABS_PROPIO = true; }
function pintaRefs() { $('refs').innerHTML = REFS.map(r => `<li>${esc(r.txt)}${r.doi ? ` <a href="https://doi.org/${esc(r.doi)}" target="_blank" rel="noopener">doi:${esc(r.doi)}</a>` : ''}</li>`).join(''); }

/* barra inferior: en los laboratorios, «siguiente» vuelve a la ruta */
$('navNext').onclick = () => { if (step === HPROF) return go(0); if (esHub(step)) return go(1); go(step === STEPS.length - 1 ? 0 : step + 1); };

/* ── accesibilidad: lo que los simuladores pintan por su cuenta se completa aquí ── */
function completaA11y(raiz = document) {
  raiz.querySelectorAll('th:not([scope])').forEach(e => { e.scope = e.closest('thead') || e.parentElement.rowIndex === 0 ? 'col' : 'row'; });
  raiz.querySelectorAll('[role=group]:not([aria-label]):not([aria-labelledby])').forEach(e => { let p = e.previousElementSibling; while (p && !p.matches('.help,h3,.fa-h')) p = p.previousElementSibling; const n = (p || e.closest('.card')?.querySelector('h3,.fa-h'))?.textContent.trim(); e.setAttribute('aria-label', n || q3('Opciones', 'Options', 'Opções')); });
  raiz.querySelectorAll('.screen.on pre,.screen.on .fa-tw,.screen.on .fa-pre').forEach(e => { const s = e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1; if (s && !e.hasAttribute('tabindex')) { e.tabIndex = 0; e.setAttribute('role', 'region'); e.setAttribute('aria-label', e.closest('details')?.querySelector('summary')?.textContent.trim() || (e.matches('.fa-tw') ? q3('Tabla con desplazamiento', 'Scrollable table', 'Tabela com deslocamento') : q3('Texto con desplazamiento', 'Scrollable text', 'Texto com deslocamento'))); } else if (!s && e.getAttribute('role') === 'region') { ['tabindex', 'role', 'aria-label'].forEach(a => e.removeAttribute(a)); } });
}
const a11yYa = () => completaA11y();
new MutationObserver(a11yYa).observe($('app'), {childList: true, subtree: true}); window.addEventListener('resize', a11yYa); document.addEventListener('toggle', a11yYa, true);
/* título de la pantalla y foco al cambiar de pantalla, para que el lector anuncie dónde se está */
function rotulos() { $('salta').textContent = q3('Saltar al contenido', 'Skip to content', 'Saltar para o conteúdo'); $('h1App').textContent = document.title; $('h1App').hidden = step === 0; $$('.sdot,.tb-btn').forEach(b => { b.title = b.querySelector('.lbl')?.textContent || ''; }); }
window.addEventListener('langchange', rotulos);
$('salta').onclick = e => { e.preventDefault(); $('app').focus(); $('app').scrollIntoView(); };
go = (antes => i => { antes(i); rotulos(); completaA11y(); if (window.APP_LISTA) { const h = document.querySelector('.screen.on .sh h2, .screen.on .hero h1'); if (h) { h.tabIndex = -1; h.focus({preventScroll: true}); } } })(go);
/* ventanas: el foco entra, no se escapa y vuelve a donde estaba */
const a11yVuelve = {};
$$('.modal').forEach(m => new MutationObserver(() => { const on = m.classList.contains('on'); if (on === !!a11yVuelve[m.id]) return; const resto = [...document.body.children].filter(e => !e.contains(m) && !e.matches('script,style,.toast,.modal')); if (on) { a11yVuelve[m.id] = document.activeElement || document.body; resto.forEach(e => { e.inert = true; }); (m.querySelector('input:not([type=hidden]),select,button') || m).focus(); } else { const v = a11yVuelve[m.id]; delete a11yVuelve[m.id]; if (!Object.keys(a11yVuelve).length) resto.forEach(e => { e.inert = false; }); if (v.isConnected) v.focus({preventScroll: true}); } }).observe(m, {attributes: true, attributeFilter: ['class']}));

/* ── arranque: español por defecto, salvo que la persona haya elegido otro idioma o venga ?lang= ── */
(async () => {
  try { const j = await kv('readonly', s => s.get('labs_custom')); if (j && !validaLabs(j).length) aplicaLabs(j); } catch {}
  const p = await cargaEstado('main'); if (p && p.v === 1) S = {...nuevoS(), ...p};
  iniciaUI(); pintaRefs(); window.addEventListener('langchange', pintaRefs);
  const q = new URLSearchParams(location.search).get('lab'); const i = MISIONES.findIndex(m => m.id === q);
  go(i >= 0 ? H0 + i : 0); window.APP_LISTA = true;
})();
