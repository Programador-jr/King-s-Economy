// Juros embutidos em compras parceladas.

/** Total pago no parcelamento. */
export const totalParcelado = (parcela, numeroDeParcelas) => parcela * numeroDeParcelas;

/**
 * Taxa mensal que iguala o preço à vista às parcelas (primeira parcela um mês após a compra).
 * Resolve por bisseção. Retorna 0 quando o parcelado não custa mais que o à vista.
 */
export function taxaMensalEmbutida(precoAVista, parcela, numeroDeParcelas) {
  if (parcela * numeroDeParcelas <= precoAVista) return 0;
  const valorPresente = (taxa) => (parcela * (1 - (1 + taxa) ** -numeroDeParcelas)) / taxa;
  let baixo = 1e-9;
  let alto = 1;
  for (let i = 0; i < 200; i += 1) {
    const meio = (baixo + alto) / 2;
    if (valorPresente(meio) > precoAVista) baixo = meio;
    else alto = meio;
  }
  return (baixo + alto) / 2;
}

/** Converte taxa mensal em anual equivalente. */
export const taxaAnualEquivalente = (taxaMensal) => (1 + taxaMensal) ** 12 - 1;
