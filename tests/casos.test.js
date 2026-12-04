/* Os resultados descritos no TCC: estudo de caso, casos conhecidos e sensibilidade. */
const {test} = require('node:test');
const assert = require('node:assert/strict');
const B = require('./carregar-bussola');

const top3 = res => res.top.map(x => `${x.p.id}·${x.c.id}`);
const pct = n => Math.round(n / 2 * 100);
const acerto = ex => {
  const t = top3(B.calcular(ex.r));
  const achadas = ex.esperado.filter(([p, c]) => t.includes(`${p}·${c}`)).length;
  return achadas === ex.esperado.length ? 'Sim' : achadas > 0 ? 'Parcial' : 'Não';
};

test('Diário de Emoções (Seção 4.5): B2B e B2B2C com assinatura a 75%, multilateral com assinatura a 50%', () => {
  const res = B.calcular(B.EXEMPLOS.diario.r);
  assert.deepEqual(top3(res), ['B2B·assin', 'B2B2C·assin', 'MULTI·assin']);
  assert.deepEqual(res.top.map(x => pct(x.nota)), [75, 75, 50]);
});

test('Diário de Emoções: anúncios vetados e alertas de Anvisa, NIT e taxas das lojas', () => {
  const res = B.calcular(B.EXEMPLOS.diario.r);
  assert.ok(res.vetos.has('ads'));
  const alertas = res.regras.filter(r => r.forca === 'Alerta').map(r => r.id).sort();
  assert.deepEqual(alertas, ['R26', 'R30', 'R31']);
});

test('Spotify: a 1ª recomendação é freemium para o usuário final (acerto)', () => {
  assert.equal(top3(B.calcular(B.EXEMPLOS.spotify.r))[0], 'B2C·freem');
  assert.equal(acerto(B.EXEMPLOS.spotify), 'Sim');
});

test('Duolingo: a 1ª recomendação é freemium para o usuário final (acerto)', () => {
  assert.equal(top3(B.calcular(B.EXEMPLOS.duolingo.r))[0], 'B2C·freem');
  assert.equal(acerto(B.EXEMPLOS.duolingo), 'Sim');
});

test('Vittude: a 1ª recomendação é assinatura paga pela instituição (acerto)', () => {
  assert.equal(top3(B.calcular(B.EXEMPLOS.vittude.r))[0], 'B2B2C·assin');
  assert.equal(acerto(B.EXEMPLOS.vittude), 'Sim');
});

test('Colab: acerta governo e serviços, mas a assinatura fica fora do top 3 (acerto parcial)', () => {
  const res = B.calcular(B.EXEMPLOS.colab.r);
  assert.equal(top3(res)[0], 'B2G·serv');
  assert.ok(!top3(res).includes('B2G·assin'));
  assert.equal(res.M.assin, 0);                         // nenhuma regra favoreceu a assinatura
  assert.equal(acerto(B.EXEMPLOS.colab), 'Parcial');
});

test('sensibilidade: a 1ª recomendação do Diário se mantém nas 9 variações de escala e fator', () => {
  const base = top3(B.calcular(B.EXEMPLOS.diario.r))[0];
  let variacoes = 0;
  for (const escala of Object.keys(B.ESCALAS)) for (const fator of Object.keys(B.FATORES)) {
    const res = B.calcular(B.EXEMPLOS.diario.r, escala, fator);
    assert.equal(top3(res)[0], base, `escala ${escala}, fator ${fator}`);
    variacoes++;
  }
  assert.equal(variacoes, 9);
});
