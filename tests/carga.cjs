/* carga la lógica pura de la app en un mismo contexto, como el navegador */
const fs = require('fs'), vm = require('vm'), path = require('path');
const lee = f => fs.readFileSync(path.join(__dirname, '../src', f + '.js'), 'utf8');
const A = JSON.parse(fs.readFileSync(path.join(__dirname, '../app.json'), 'utf8'));
module.exports = (extra = '') => {
  const ctx = vm.createContext({console});
  const src = 'const FICHA=' + JSON.stringify(A) + ';\n' + ['textos_base', 'curriculum', 'labs', 'nucleo_base', 'nucleo', 'retos_base', 'retos'].map(lee).join('\n;\n');
  return vm.runInContext(src + '\n;(n => eval(n))', ctx);   // devuelve una función: X('expresión')
};
