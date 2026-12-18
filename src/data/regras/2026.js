// Regras usadas pelas calculadoras em 2026.
// Toda regra tem fonte. Revisar quando as regras de 2027 forem publicadas oficialmente.
export const regras2026 = {
  ano: 2026,
  salarioMinimo: {
    valor: 1621.0,
    fonte: 'Salário mínimo de 2026 (conferir no decreto publicado no Diário Oficial da União)',
  },
  inss: {
    faixas: [
      { ate: 1621.0, aliquota: 0.075 },
      { ate: 2902.84, aliquota: 0.09 },
      { ate: 4354.27, aliquota: 0.12 },
      { ate: 8475.55, aliquota: 0.14 },
    ],
    fonte: 'Tabela de contribuição do INSS 2026 (conferir na portaria oficial)',
  },
  valeTransporte: {
    percentualMaximo: 0.06,
    fonte: 'Lei 7.418/1985',
  },
  impostoDeRenda: {
    limiteIsencaoMensal: 5000,
    fonte: 'Lei 15.270/2025',
  },
};

export const regrasVigentes = regras2026;
