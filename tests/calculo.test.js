/* O cálculo: regras acionadas, soma ponderada, vetos, alertas, normalização e fator. */
const {test} = require('node:test');
const assert = require('node:assert/strict');
const B = require('./carregar-bussola');

const nota = (res, p, c) => res.celulas.find(x => x.p.id === p && x.c.id === c).nota;
const perto = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≠ ${b}`);
const diario = B.EXEMPLOS.diario.r;

test('sem respostas, nenhuma regra é acionada e não há recomendação', () => {
  const res = B.calcular({});
  assert.equal(res.regras.length, 0);
  assert.equal(res.ranking.length, 0);
  assert.deepEqual(res.top, []);
});

test('cada resposta aciona as regras da opção escolhida', () => {
  const res = B.calcular({usa: 0});                      // "Pessoas, para si mesmas"
  assert.deepEqual(res.regras.map(r => r.id), ['R1']);
  assert.equal(res.P.B2C, 2);                           // R1 é moderada: +2 para B2C
});

test('o peso de cada regra vem da força da evidência: forte 3, moderada 2, fraca 1', () => {
  const res = B.calcular({paga: 1});                    // "Pagaria pouco": R9 e R10 (fortes), R11 (moderada)
  assert.equal(res.M.freem, 3);
  assert.equal(res.M.iap, 3);
  assert.equal(res.M.ads, 2);
  assert.equal(B.calcular({freq: 2}).M.uso, 1);         // R15 é fraca
});

test('regras contra um modelo usam a mesma escala com sinal negativo', () => {
  const res = B.calcular({paga: 2});                    // "Não deveria": R7, R8 e R33
  assert.equal(res.P.B2C, -2);                          // R7 (moderada, contra)
  assert.equal(res.P.B2B2C, 2);                         // R8 (moderada, a favor)
  assert.equal(res.M.freem, -2);                        // R33 (moderada, contra)
});

test('a regra genérica R6 pontua quem paga conforme a opção escolhida', () => {
  assert.equal(B.calcular({ganha: 1}).P.B2B, 2);
  assert.equal(B.calcular({ganha: 4}).P.B2G, 2);
});

test('dados de saúde vetam anúncios (LGPD, art. 11, § 4º): a combinação sai da lista', () => {
  const res = B.calcular({usa: 0, dados: 0});
  assert.ok(res.vetos.has('ads'));
  for (const cel of res.celulas.filter(x => x.c.id === 'ads')) {
    assert.equal(cel.vetada, true);
    assert.equal(cel.nota, null);
  }
  assert.ok(res.ranking.every(x => x.c.id !== 'ads'));
});

test('dados de crianças vetam anúncios e compras no aplicativo (LGPD, art. 14)', () => {
  const res = B.calcular({dados: 2});
  assert.deepEqual([...res.vetos].sort(), ['ads', 'iap']);
});

test('alertas aparecem na lista de regras, mas não mudam nenhuma nota', () => {
  const sem = B.calcular({usa: 1, freq: 0});
  const com = B.calcular({usa: 1, freq: 0, orig: 1, hoje: 2});   // R30 e R13 são alertas
  assert.ok(com.regras.some(r => r.id === 'R30') && com.regras.some(r => r.id === 'R13'));
  assert.deepEqual(com.celulas.map(x => x.nota), sem.celulas.map(x => x.nota));
});

test('a nota segue a fórmula (Q ÷ Qmáx + C ÷ Cmáx) × F em todas as células', () => {
  for (const [nome, ex] of Object.entries(B.EXEMPLOS)) {
    const res = B.calcular(ex.r);
    const qmax = Math.max(...Object.values(res.P)), cmax = Math.max(...Object.values(res.M));
    for (const cel of res.celulas) {
      if (cel.vetada) continue;
      const q = qmax > 0 ? res.P[cel.p.id] / qmax : 0;
      const c = cmax > 0 ? res.M[cel.c.id] / cmax : 0;
      perto(cel.nota, Math.max(0, (q + c) * B.FATORES.padrao[cel.nivel]));
    }
    assert.ok(res.celulas.every(x => x.nota === null || (x.nota >= 0 && x.nota <= 2)), `${nome}: nota fora de 0 a 2`);
  }
});

test('dividir pelo máximo impede que a dimensão com mais pontos domine a nota', () => {
  const res = B.calcular(diario);
  assert.equal(Math.max(...Object.values(res.P)), 4);   // quem paga chega a 4
  assert.equal(Math.max(...Object.values(res.M)), 2);   // cobrança chega a 2
  perto(nota(res, 'B2B', 'assin'), 2 / 4 + 2 / 2);      // cada lado vale no máximo 1: 0,5 + 1 = 1,5
  perto(nota(res, 'MULTI', 'comis'), 4 / 4 + 0 / 2);    // só quem paga contribui: 1 + 0 = 1
});

test('combinações incompatíveis têm fator 0 e nunca são recomendadas', () => {
  const res = B.calcular({usa: 4, ganha: 4, paga: 1, pub: 0});   // pontos para B2G e para freemium
  perto(nota(res, 'B2G', 'freem'), 0);
  assert.ok(res.ranking.every(x => x.nivel !== 'X'));
});

test('combinações raras entram com um quarto da nota', () => {
  const res = B.calcular({usa: 0, freq: 3});            // B2C e compra única: comum
  const res2 = B.calcular({usa: 1, freq: 3});           // B2B e compra única: possível
  perto(nota(res, 'B2C', 'unica'), 2);
  perto(nota(res2, 'B2B', 'unica'), 1);
  const rara = B.calcular({usa: 2, freq: 3});           // B2B2C e compra única: rara
  perto(nota(rara, 'B2B2C', 'unica'), 0.5);
});

test('notas negativas aparecem como zero e ficam fora da recomendação', () => {
  const res = B.calcular({paga: 2});
  assert.equal(nota(res, 'B2C', 'assin'), 0);
  assert.ok(res.ranking.every(x => x.nota > 0));
});

test('o ranking vem em ordem decrescente e mostra no máximo 3 combinações', () => {
  for (const ex of Object.values(B.EXEMPLOS)) {
    const res = B.calcular(ex.r);
    for (let i = 1; i < res.ranking.length; i++) assert.ok(res.ranking[i - 1].nota >= res.ranking[i].nota);
    assert.ok(res.top.length <= 3);
  }
});

test('o cálculo é determinístico: as mesmas respostas dão o mesmo resultado', () => {
  const a = B.calcular(diario), b = B.calcular({...diario});
  assert.deepEqual(a.top.map(x => [x.p.id, x.c.id, x.nota]), b.top.map(x => [x.p.id, x.c.id, x.nota]));
});
