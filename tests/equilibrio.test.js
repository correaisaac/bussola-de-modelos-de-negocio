/* Ponto de equilíbrio: custos fixos ÷ margem de contribuição por cliente (Franklin; Graybeal; Cooper, 2019). */
const {test} = require('node:test');
const assert = require('node:assert/strict');
const B = require('./carregar-bussola');

test('Diário de Emoções: R$ 3.000 ÷ (R$ 39 × 0,85 − R$ 3) ≈ 99,5, ou seja, 100 clientes', () => {
  const r = B.pontoEquilibrio({cf: 3000, preco: 39, cv: 3, taxa: 15});
  assert.ok(Math.abs(r.margem - 30.15) < 1e-9);
  assert.equal(r.clientes, 100);
});

test('o número de clientes é arredondado para cima: meio cliente não paga a conta', () => {
  assert.equal(B.pontoEquilibrio({cf: 100, preco: 30, cv: 0, taxa: 0}).clientes, 4);   // 3,33 → 4
  assert.equal(B.pontoEquilibrio({cf: 90, preco: 30, cv: 0, taxa: 0}).clientes, 3);    // exato
});

test('a taxa da loja reduz a margem de cada cliente', () => {
  const sem = B.pontoEquilibrio({cf: 1000, preco: 20, cv: 2, taxa: 0});
  const com = B.pontoEquilibrio({cf: 1000, preco: 20, cv: 2, taxa: 30});
  assert.equal(sem.margem, 18);
  assert.equal(com.margem, 12);
  assert.ok(com.clientes > sem.clientes);
});

test('sem margem positiva, não existe ponto de equilíbrio', () => {
  assert.equal(B.pontoEquilibrio({cf: 1000, preco: 10, cv: 10, taxa: 0}).clientes, null);
  assert.equal(B.pontoEquilibrio({cf: 1000, preco: 10, cv: 12, taxa: 0}).clientes, null);
});
