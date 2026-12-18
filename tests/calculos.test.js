// Testes das contas usadas no site. Rodar com: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { regras2026 } from '../src/data/regras/2026.js';
import { calcularSalarioLiquido, calcularInss } from '../src/lib/calculos/salario.js';
import { taxaMensalEmbutida, taxaAnualEquivalente } from '../src/lib/calculos/juros.js';
import { veredito } from '../src/lib/calculos/veredito.js';
import { lerValor } from '../src/lib/formato.js';

// Tabela de referência da proposta (salário líquido CLT, regras de 2026).
const casos = [
  { bruto: 1621.0, inss: 121.58, semVt: 1499.42, vt: 97.26, comVt: 1402.16 },
  { bruto: 2000.0, inss: 155.69, semVt: 1844.31, vt: 120.0, comVt: 1724.31 },
  { bruto: 2500.0, inss: 200.69, semVt: 2299.31, vt: 150.0, comVt: 2149.31 },
  { bruto: 3000.0, inss: 248.6, semVt: 2751.4, vt: 180.0, comVt: 2571.4 },
];

for (const c of casos) {
  test(`salário líquido de R$ ${c.bruto}`, () => {
    const sem = calcularSalarioLiquido({ bruto: c.bruto, regras: regras2026 });
    assert.equal(sem.inss.total, c.inss);
    assert.equal(sem.liquido, c.semVt);
    const com = calcularSalarioLiquido({ bruto: c.bruto, usaValeTransporte: true, regras: regras2026 });
    assert.equal(com.valeTransporte, c.vt);
    assert.equal(com.liquido, c.comVt);
  });
}

test('INSS para no teto', () => {
  assert.equal(calcularInss(20000, regras2026.inss.faixas).total, calcularInss(8475.55, regras2026.inss.faixas).total);
});

test('acima de R$ 5 mil o IR não é calculado', () => {
  const r = calcularSalarioLiquido({ bruto: 6000, regras: regras2026 });
  assert.equal(r.isentoIr, false);
  assert.equal(r.liquido, null);
});

test('juros embutidos da geladeira: 12 x R$ 260 contra R$ 2.400 à vista', () => {
  const mensal = taxaMensalEmbutida(2400, 260, 12);
  assert.ok(Math.abs(mensal - 0.0429) < 0.0005);
  assert.ok(Math.abs(taxaAnualEquivalente(mensal) - 0.655) < 0.005);
  assert.equal(taxaMensalEmbutida(2400, 200, 12), 0);
});

test('veredito', () => {
  assert.equal(veredito(-1, 1400), 'nao-cabe');
  assert.equal(veredito(50, 1400), 'aperto');
  assert.equal(veredito(300, 1400), 'cabe');
});

test('leitura de valores digitados', () => {
  assert.equal(lerValor('1.402,16'), 1402.16);
  assert.equal(lerValor('R$ 2.500'), 2500);
  assert.equal(lerValor('abc'), 0);
});
