// Cálculo do salário líquido de empregado CLT.
import { centavos } from './centavos.js';

/**
 * INSS progressivo: cada alíquota incide só sobre a parte do salário dentro da faixa.
 * O total é arredondado uma vez, no fim, como na folha de pagamento.
 */
export function calcularInss(bruto, faixas) {
  let inicio = 0;
  let total = 0;
  const porFaixa = faixas.map(({ ate, aliquota }) => {
    const base = Math.max(0, Math.min(bruto, ate) - inicio);
    const valor = base * aliquota;
    total += valor;
    const linha = { de: inicio, ate, aliquota, base, valor: centavos(valor) };
    inicio = ate;
    return linha;
  });
  return { total: centavos(total), porFaixa };
}

/** Vale-transporte: desconto de até 6% do salário-base, só para quem usa. */
export function descontoValeTransporte(bruto, usa, percentualMaximo) {
  return usa ? centavos(bruto * percentualMaximo) : 0;
}

/**
 * Salário líquido com as regras informadas.
 * Acima do limite de isenção do IR o cálculo fica incompleto: `irCalculado` volta false.
 */
export function calcularSalarioLiquido({ bruto, usaValeTransporte = false, outrosDescontos = 0, regras }) {
  const inss = calcularInss(bruto, regras.inss.faixas);
  const valeTransporte = descontoValeTransporte(bruto, usaValeTransporte, regras.valeTransporte.percentualMaximo);
  const isentoIr = bruto <= regras.impostoDeRenda.limiteIsencaoMensal;
  const liquido = centavos(bruto - inss.total - valeTransporte - outrosDescontos);
  return {
    bruto,
    inss,
    valeTransporte,
    outrosDescontos,
    isentoIr,
    irCalculado: isentoIr,
    liquido: isentoIr ? liquido : null,
  };
}
