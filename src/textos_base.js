/* ══ Ayudas para escribir los textos docentes en tres idiomas y referencias comunes. ══ */
const _ = (es, en, pt) => ({es, en, pt});
const R = (enun, pistas, sol) => ({enun, pistas, sol});
const C = (id, txt, raices) => { const s = raices.split('|'); return {id, txt, sin: {es: s, en: s, pt: s}}; };
const META = {version: 1,
  aviso: _('Contenido docente propuesto por el equipo de desarrollo, pendiente de revisión por el profesorado.', 'Teaching content proposed by the development team, pending review by the teaching staff.', 'Conteúdo didático proposto pela equipa de desenvolvimento, pendente de revisão pelo corpo docente.'),
  modelo: FICHA.modelo, vf: {v: _('Verdadero', 'True', 'Verdadeiro'), f: _('Falso', 'False', 'Falso')}};
/* resultados de aprendizaje: español e inglés literales de la guía; el portugués y «medible» son del equipo */
const raDe = xs => xs.map((x, i) => ({id: 'RA' + (i + 1), literal: true, fuente: 'UMH ' + FICHA.codigo + ', ' + (i + 1), txt: {es: FICHA.guia.ra_es[i], en: FICHA.guia.ra_en[i], pt: x[0]}, medible: x[1]}));
const REFS_BASE = [
  {txt: 'Kestin, G., Miller, K., Klales, A., Milbourne, T. & Ponti, G. (2025). AI tutoring outperforms in-class active learning: an RCT introducing a novel research-based design in an authentic educational setting. Scientific Reports, 15, 17458.', doi: '10.1038/s41598-025-97652-6'},
  {txt: 'Roediger, H. L. & Karpicke, J. D. (2006). Test-enhanced learning. Psychological Science, 17(3), 249–255.', doi: '10.1111/j.1467-9280.2006.01693.x'},
  {txt: 'Cepeda, N. J. et al. (2006). Distributed practice in verbal recall tasks: a review and quantitative synthesis. Psychological Bulletin, 132(3), 354–380.', doi: '10.1037/0033-2909.132.3.354'},
  {txt: 'Freeman, S. et al. (2014). Active learning increases student performance in science, engineering, and mathematics. PNAS, 111(23), 8410–8415.', doi: '10.1073/pnas.1319030111'},
  {txt: 'Corbett, A. T. & Anderson, J. R. (1995). Knowledge tracing: modeling the acquisition of procedural knowledge. User Modeling and User-Adapted Interaction, 4, 253–278.', doi: '10.1007/BF01099821'},
  {txt: 'Hake, R. R. (1998). Interactive-engagement versus traditional methods. American Journal of Physics, 66(1), 64–74.', doi: '10.1119/1.18809'}];
