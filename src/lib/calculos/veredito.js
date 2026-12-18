// Veredito do "Cabe no meu bolso?".
// Critério provisório: "aperto" quando sobra menos de 5% da renda. A decidir pela redação.
export const LIMITE_APERTO = 0.05;

export const VEREDITOS = {
  cabe: { rotulo: 'Cabe', tom: 'ok' },
  aperto: { rotulo: 'Cabe com aperto', tom: 'aperto' },
  'nao-cabe': { rotulo: 'Não cabe', tom: 'nao' },
};

/** sobra = renda - contas - nova parcela */
export function veredito(sobra, renda) {
  if (sobra < 0) return 'nao-cabe';
  if (sobra < renda * LIMITE_APERTO) return 'aperto';
  return 'cabe';
}
