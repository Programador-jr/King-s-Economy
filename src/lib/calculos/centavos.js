// Arredonda para centavos, metade para cima (evita erro de ponto flutuante como 121,575 -> 121,57).
export const centavos = (valor) => Math.round((valor + Number.EPSILON * 100) * 100) / 100;
