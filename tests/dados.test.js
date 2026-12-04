/* Integridade dos dados: o que a recomendação usa está completo e coerente. */
const {test} = require('node:test');
const assert = require('node:assert/strict');
const B = require('./carregar-bussola');

const ids = lista => lista.map(x => x.id);
const FORCAS_COM_PONTOS = ['Forte', 'Moderada', 'Fraca'];

test('há 5 formas de quem paga e 9 formas de cobrança', () => {
  assert.deepEqual(ids(B.PAGADORES), ['B2C', 'B2B', 'B2B2C', 'MULTI', 'B2G']);
  assert.deepEqual(ids(B.COBRANCAS), ['unica', 'assin', 'freem', 'iap', 'ads', 'comis', 'uso', 'lic', 'serv']);
});

test('a matriz de combinação cobre as 45 células com níveis válidos (comum, possível, rara, incompatível)', () => {
  for (const p of B.PAGADORES) {
    assert.equal(B.COMBINA[p.id].length, B.COBRANCAS.length, `linha ${p.id}`);
    for (const nivel of B.COMBINA[p.id]) assert.ok(nivel in B.NIVEL, `nível ${nivel} em ${p.id}`);
  }
});

test('há 33 regras e 14 perguntas', () => {
  assert.equal(Object.keys(B.REGRAS).length, 33);
  assert.equal(B.PERGUNTAS.length, 14);
});

test('toda regra citada nas perguntas existe, e toda regra é usada por alguma pergunta', () => {
  const usadas = new Set();
  for (const q of B.PERGUNTAS) for (const op of q.o) for (const item of op.r) {
    const id = typeof item === 'string' ? item : item.r;
    assert.ok(B.REGRAS[id], `pergunta "${q.id}" cita ${id}, que não existe`);
    usadas.add(id);
  }
  for (const id of Object.keys(B.REGRAS)) assert.ok(usadas.has(id), `${id} não é acionada por nenhuma pergunta`);
});

test('toda regra tem força válida, e seus efeitos apontam para modelos que existem', () => {
  const pag = new Set(ids(B.PAGADORES)), cob = new Set(ids(B.COBRANCAS));
  for (const [id, r] of Object.entries(B.REGRAS)) {
    assert.ok([...FORCAS_COM_PONTOS, 'Veto', 'Alerta'].includes(r.forca), `${id}: força ${r.forca}`);
    for (const e of r.efeitos) {
      assert.ok(e.d === 'p' ? pag.has(e.alvo) : cob.has(e.alvo), `${id}: alvo ${e.alvo}`);
      assert.ok(e.s === 1 || e.s === -1, `${id}: sentido ${e.s}`);
    }
    if (r.forca === 'Alerta') assert.equal(r.efeitos.length, 0, `${id}: alerta não pode mexer na nota`);
    if (r.forca === 'Veto') assert.ok(r.efeitos.every(e => e.d === 'c' && e.s === -1), `${id}: veto só remove formas de cobrança`);
  }
});

test('toda regra tem pelo menos uma fonte, e toda fonte tem referência ABNT e citação', () => {
  assert.deepEqual(Object.keys(B.FONTES).sort(), Object.keys(B.CIT).sort());
  for (const [id, r] of Object.entries(B.REGRAS)) {
    assert.ok(r.fontes.length > 0, `${id} sem fonte`);
    for (const f of r.fontes) assert.ok(B.FONTES[f] && B.CIT[f], `${id} cita a fonte "${f}", que não está cadastrada`);
  }
});

test('a escala padrão é forte = 3, moderada = 2, fraca = 1 (Quadro 2 do TCC)', () => {
  const {Forte, Moderada, Fraca} = B.ESCALAS.padrao;
  assert.deepEqual([Forte, Moderada, Fraca], [3, 2, 1]);
});

test('o fator padrão é comum = 1, possível = 0,5, rara = 0,25, incompatível = 0', () => {
  const {C, P, R, X} = B.FATORES.padrao;
  assert.deepEqual([C, P, R, X], [1, 0.5, 0.25, 0]);
});

test('os exemplos respondem às 14 perguntas com opções que existem', () => {
  for (const [nome, ex] of Object.entries(B.EXEMPLOS)) {
    for (const q of B.PERGUNTAS) {
      const i = ex.r[q.id];
      assert.ok(Number.isInteger(i) && i >= 0 && i < q.o.length, `${nome}: resposta inválida em "${q.id}"`);
    }
  }
});
