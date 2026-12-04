/* Demonstração passo a passo do sistema de escolha.
   Uso: node tests/demonstracao.js [diario | spotify | duolingo | vittude | colab]   */
const B = require('./carregar-bussola');

const id = process.argv[2] || 'diario';
const ex = B.EXEMPLOS[id];
if (!ex) { console.error(`Exemplo "${id}" não existe. Use: ${Object.keys(B.EXEMPLOS).join(', ')}`); process.exit(1); }

const num = (n, d = 2) => Number(n.toFixed(d)).toLocaleString('pt-BR');
const pag = id => B.PAGADORES.find(p => p.id === id);
const cob = id => B.COBRANCAS.find(c => c.id === id);
const sinal = n => (n > 0 ? '+' : '') + n;
const res = B.calcular(ex.r);
const linha = () => console.log('─'.repeat(78));

console.log(`\nBÚSSOLA DE MODELOS DE NEGÓCIO: ${ex.nome}`);
linha();

console.log('\n1. RESPOSTAS DO DIAGNÓSTICO\n');
for (const q of B.PERGUNTAS) console.log(`  ${q.t}\n    → ${q.o[ex.r[q.id]].l}`);

console.log('\n2. REGRAS ACIONADAS (peso pela força da evidência: forte 3, moderada 2, fraca 1)\n');
for (const r of res.regras) {
  const peso = B.ESCALAS.padrao[r.forca];
  const efeito = r.forca === 'Veto' ? `VETO: ${r.efeitos.map(e => cob(e.alvo).nome).join(', ')} sai da lista`
    : r.forca === 'Alerta' ? 'ALERTA: aviso, sem pontos'
    : r.efeitos.map(e => `${sinal(e.s * peso)} ${e.d === 'p' ? pag(e.alvo).sigla : cob(e.alvo).nome}`).join(', ');
  console.log(`  ${r.id.padEnd(4)} ${r.forca.padEnd(9)} ${efeito}`);
  console.log(`       ${r.porque}`);
}

const qmax = Math.max(...Object.values(res.P)), cmax = Math.max(...Object.values(res.M));
console.log('\n3. SOMA DOS PONTOS (soma ponderada)\n');
console.log('  Quem paga (Q):        ' + B.PAGADORES.map(p => `${p.sigla} ${res.P[p.id]}`).join(' | ') + `   → Qmáx = ${qmax}`);
console.log('  Como se cobra (C):    ' + B.COBRANCAS.map(c => `${c.curto} ${res.M[c.id]}`).join(' | ') + `   → Cmáx = ${cmax}`);

console.log('\n4. NOTA DE CADA COMBINAÇÃO: Nota = (Q ÷ Qmáx + C ÷ Cmáx) × F    (nota máxima = 2)\n');
for (const [i, cel] of res.ranking.slice(0, 5).entries()) {
  const q = res.P[cel.p.id], c = res.M[cel.c.id], f = B.FATORES.padrao[cel.nivel];
  console.log(`  ${i + 1}º ${(cel.p.sigla + ' + ' + cel.c.nome).padEnd(26)} (${q} ÷ ${qmax} + ${c} ÷ ${cmax}) × ${num(f)} [${B.NIVEL[cel.nivel]}]`
    + ` = ${num(cel.nota)} → ${num(cel.nota / 2 * 100, 0)}%`);
}
if (res.vetos.size) console.log(`\n  Vetadas: todas as combinações com ${[...res.vetos].map(v => cob(v).nome).join(' e ')}.`);

console.log('\n5. RECOMENDAÇÃO (3 primeiras)\n');
res.top.forEach((t, i) => console.log(`  ${i + 1}º ${t.p.nome} pagando por ${t.c.nome.toLowerCase()} (${num(t.nota / 2 * 100, 0)}%)`));
if (ex.esperado) {
  const t3 = res.top.map(t => t.p.id + t.c.id);
  const achadas = ex.esperado.filter(([p, c]) => t3.includes(p + c)).length;
  console.log(`\n  Modelo adotado pela empresa: ${ex.modelo}`);
  console.log(`  Acerto: ${achadas === ex.esperado.length ? 'Sim' : achadas ? 'Parcial' : 'Não'} (${achadas} de ${ex.esperado.length} combinações entre as 3 primeiras)`);
}

console.log('\n6. TESTE DE SENSIBILIDADE (outras escalas de peso e outro fator para combinações raras)\n');
const base = res.top[0] && res.top[0].p.id + res.top[0].c.id;
let mantem = 0;
for (const e of Object.keys(B.ESCALAS)) for (const f of Object.keys(B.FATORES)) {
  const t = B.calcular(ex.r, e, f).top[0];
  const igual = t && t.p.id + t.c.id === base; if (igual) mantem++;
  console.log(`  ${B.ESCALAS[e].nome.padEnd(18)} ${B.FATORES[f].nome.padEnd(22)} → ${t ? `${t.p.sigla} + ${t.c.nome}` : '—'} ${igual ? '(mantém)' : '(muda)'}`);
}
console.log(`  ${mantem} de 9 variações mantêm a 1ª recomendação.`);

if (ex.pe) {
  const pe = B.pontoEquilibrio(ex.pe);
  console.log('\n7. PONTO DE EQUILÍBRIO: custos fixos ÷ (preço × (1 − taxa) − custo variável)\n');
  console.log(`  R$ ${num(ex.pe.cf)} ÷ (R$ ${num(ex.pe.preco)} × ${num(1 - ex.pe.taxa / 100)} − R$ ${num(ex.pe.cv)}) = R$ ${num(ex.pe.cf)} ÷ R$ ${num(pe.margem)}`
    + ` ≈ ${num(ex.pe.cf / pe.margem, 1)} → ${pe.clientes} clientes pagantes por mês`);
}
console.log('');
