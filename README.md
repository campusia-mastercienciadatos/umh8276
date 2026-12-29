# umh8276 · Técnicas estadísticas para el aprendizaje II

Laboratorios interactivos de apoyo a **Técnicas estadísticas para el aprendizaje II** (UMH 8276, obligatoria, 6 ECTS), Máster Universitario en Estadística Computacional y Ciencia de Datos para la Toma de Decisiones, Universidad Miguel Hernández de Elche. Un solo fichero (`index.html`): funciona en el navegador, sin cuenta, sin servidor y sin clave de IA.

**Usar la app:** https://campusia-mastercienciadatos.github.io/umh8276/

**Idiomas:** español (por defecto), inglés y portugués (`?lang=en`, `?lang=pt`). Un laboratorio se abre con `?lab=<id>` (`multi`, `logis`, `vecinos`, `arbol`, `bosque`, `margen`, `red`, `valida`).

> *English summary.* Eight supervised learning labs: add variables to a regression, move a threshold, ask the neighbours, cut with a tree, plant a forest, widen a margin, train a network neuron by neuron and validate without cheating. First you predict, then you check, and then you practise with challenges marked by code. Works without an AI key.

## Qué hace

Cada laboratorio sigue el ciclo **predice** (pre-test; el simulador está bloqueado hasta entonces) → **experimenta** (con desafíos que comprueba el código) → **explica** → **practica** (retos generados y corregidos por código). El **simulacro** mezcla retos de todos los laboratorios.

| Laboratorio | Qué se hace | Retos de práctica | Desafíos |
|---|---|---|---|
| Cuando el signo se da la vuelta | Añade variables y mira cómo cambian los coeficientes. | 4 tipos | 3 |
| De un sí o no a una probabilidad | Ajusta la curva a mano y elige dónde cortar. | 4 tipos | 3 |
| Dime con quién andas | Mueve un caso y cambia la forma de medir la cercanía. | 4 tipos | 3 |
| Corta y vuelve a cortar | Busca el mejor corte y decide cuándo parar. | 4 tipos | 3 |
| Muchos árboles torpes | Suma árboles y mira cuándo dejan de temblar. | 4 tipos | 3 |
| La calle más ancha | Cambia el núcleo y descubre qué puntos mandan. | 4 tipos | 3 |
| Entrena una red pequeña | Elige neuronas y ritmo, y mira cómo se dobla la frontera. | 4 tipos | 3 |
| El examen con preguntas nuevas | Compara el error que ves con el que te espera. | 4 tipos | 3 |

Además: ruta adaptativa explicada (BKT con olvido), repaso espaciado e intercalado (Leitner), progreso con ganancia de Hake, código equivalente en Python o R, panel del profesorado (`labs.json` validado y análisis de registros anónimos) y ejemplo de demostración.

## Relación con la guía docente

Los resultados de aprendizaje se copian literalmente de la guía de la UMH (validada el 25/06/2026, curso 2026-27); la traducción al portugués es del equipo. **Los temas, textos, retos, pistas y parámetros son propuestas pendientes de revisión por el profesorado**, y la app lo indica en pantalla.

- La guía tiene nueve unidades y doce resultados de aprendizaje; los ocho laboratorios cubren todas menos la introducción, que se trabaja a lo largo de la app.
- La descripción anuncia reglas de asociación, pero ninguna unidad ni resultado las recoge: conviene aclararlo. La app no las trabaja.
- El examen pesa un 60 %, con un mínimo de 4, y el trabajo práctico un 40 %, sin criterios de valoración en la guía.
- Varios resultados empiezan por «conocer» o «entender», que no son observables; la app los concreta en acciones que se pueden comprobar.
- Tres de los doce resultados tratan de redes neuronales y comparten un solo laboratorio: es el punto en que la app se queda más corta.

## Límites

- Con dos variables se ve todo; con cientos aparecen dificultades que aquí no se notan.
- La red tiene una sola capa oculta y ocho neuronas como máximo: no hay convoluciones, recurrencia ni aprendizaje profundo de verdad.
- No ejecuta Python: los algoritmos están escritos para la app y el código de scikit-learn o Keras se muestra para copiarlo.
- Los resultados dependen de unos pocos conjuntos de datos simulados.
- La detección de conceptos busca palabras; no evalúa si el razonamiento es correcto. El filtro del tutor reduce, no elimina, el riesgo de que revele la respuesta.
- No se ha probado con una clave de IA real ni con estudiantes: no hay datos sobre su efecto en el aprendizaje.

## IA y privacidad

La IA es opcional. Con la clave propia del estudiante (OpenAI, Google Gemini o Anthropic Claude) se activa un tutor socrático inspirado en Kestin et al. (2025, doi:10.1038/s41598-025-97652-6): recibe la solución para orientar y el código quita las frases que la revelen. No pone notas. Todo lo demás se queda en el navegador; antes del primer envío se muestra lo que sale, con correos, teléfonos e identificadores enmascarados (no los nombres propios). El registro para investigación es voluntario y anónimo; publicar resultados exige la aprobación del órgano de ética, consentimiento informado y RGPD.

## Desarrollo

`python3 build.py` monta `index.html`; `node tests/retos_test.cjs` y `node tests/dominio_test.cjs` prueban la lógica. Para adaptarla: `app.json`, `src/curriculum.js` y `src/labs.js`.

## Autoría, licencia y cita

- Fernando Borrás Rocher ([0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)), Universidad Miguel Hernández de Elche
- Laura Antón Sánchez ([0000-0002-5556-1759](https://orcid.org/0000-0002-5556-1759)), Universidad Miguel Hernández de Elche
- Magdalena Pereda Vivo, Universidad Miguel Hernández de Elche
- José Luis Sainz-Pardo Auñón ([0000-0002-2663-9967](https://orcid.org/0000-0002-2663-9967)), Universidad Miguel Hernández de Elche

Licencia MIT (`LICENSE`). Cita: Borrás Rocher, F., Antón Sánchez, L., Pereda Vivo, M., Sainz-Pardo Auñón, J. (2026). *umh8276: interactive labs for Statistical techniques for learning II (UMH Master's Degree in Computational Statistics and Data Science for Decision Making)* (versión 1.0.0) [Software]. https://doi.org/10.5281/zenodo.25769776 Metadatos en `CITATION.cff`.
