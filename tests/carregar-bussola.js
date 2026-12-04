/* Carrega os dados e a lógica da Bússola (seções 1 e 2 do script.js) fora do navegador.
   A seção 3 (interface) usa o DOM e não é carregada. Assim os testes usam exatamente
   o mesmo código que roda no site, sem nenhuma cópia.                                  */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const arquivo = path.join(__dirname, '..', 'script.js');
const fonte = fs.readFileSync(arquivo, 'utf8');

const marca = fonte.indexOf('3. INTERFACE');
if (marca < 0) throw new Error('Não encontrei o início da seção "3. INTERFACE" no script.js.');
const nucleo = fonte.slice(0, fonte.lastIndexOf('/*', marca));

const nomes = ['PAGADORES', 'COBRANCAS', 'ESCALAS', 'NIVEL', 'COMBINA', 'FATORES', 'FONTES', 'CIT',
  'REGRAS', 'GRUPOS', 'PERGUNTAS', 'EXEMPLOS', 'regrasAcionadas', 'calcular', 'pontoEquilibrio'];

// Roda o código dentro de uma função, para não criar variáveis globais.
module.exports = vm.runInThisContext(`(function(){\n${nucleo}\nreturn {${nomes.join(', ')}};\n})()`, {filename: 'script.js'});
