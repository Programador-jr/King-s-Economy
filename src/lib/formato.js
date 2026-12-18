// Formatação e leitura de valores em reais (padrão brasileiro).

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const numero = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** 1402.16 -> "R$ 1.402,16" */
export const reais = (valor) => moeda.format(valor);

/** 1402.16 -> "1.402,16" */
export const numeroBr = (valor) => numero.format(valor);

/** "1.402,16" ou "1402,16" -> 1402.16. Texto inválido vira 0. */
export function lerValor(texto) {
  const limpo = String(texto).trim().replace(/[R$\s]/g, '').replace(/\./g, '').replace(',', '.');
  const valor = Number.parseFloat(limpo);
  return Number.isFinite(valor) ? valor : 0;
}

/** 0.075 -> "7,5%" */
export const percentual = (fracao) =>
  `${(fracao * 100).toLocaleString('pt-BR', { maximumFractionDigits: 2 })}%`;
