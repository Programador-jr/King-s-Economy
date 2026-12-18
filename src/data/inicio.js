// Conteúdo da página inicial. Datas e alertas são exemplos e precisam de revisão antes do lançamento.

export const situacoes = [
  { texto: 'Não fecho o mês', icone: 'wallet', caminho: '#' },
  { texto: 'Meu nome está sujo', icone: 'user-x', caminho: 'dividas-e-credito/nome-negativado' },
  { texto: 'Fui demitido(a)', icone: 'file-text', caminho: '#' },
  { texto: 'Caí num golpe', icone: 'triangle-alert', caminho: '#' },
  { texto: 'Tenho direito a benefício?', icone: 'hand-coins', caminho: '#' },
  { texto: 'Compra grande', icone: 'shopping-bag', caminho: 'cabe-no-meu-bolso/geladeira-12-vezes' },
];

export const paraResolver = [
  { editoria: 'Seus Direitos', icone: 'scale', titulo: 'Mínimo de R$ 1.743: quanto fica o seu líquido', resumo: 'Descontos, benefícios ligados ao mínimo e quando entra em vigor.', caminho: '#' },
  { editoria: 'Dívidas e Crédito', icone: 'credit-card', titulo: 'Registrato: veja de graça o que você deve', resumo: 'Passo a passo no site do Banco Central.', caminho: 'dividas-e-credito/nome-negativado' },
  { editoria: 'Compra Certa', icone: 'shopping-bag', titulo: 'À vista ou parcelado "sem juros"?', resumo: 'Como achar os juros escondidos no preço.', caminho: '#' },
  { editoria: 'Banco e Segurança', icone: 'shield-check', titulo: 'Fiz um Pix para golpista. E agora?', resumo: 'Como pedir a devolução pelo MED nas primeiras horas.', caminho: '#' },
];

export const ferramentas = [
  { titulo: 'Salário líquido', resumo: 'Bruto menos descontos', icone: 'calculator', caminho: 'ferramentas/salario-liquido' },
  { titulo: 'Divisor do salário', resumo: 'Prioridades do mês', icone: 'wallet', caminho: '#' },
  { titulo: 'À vista ou parcelado', resumo: 'Juros embutidos', icone: 'trending-up', caminho: '#' },
  { titulo: 'Checklist anti-golpe', resumo: 'É golpe ou não?', icone: 'shield-check', caminho: '#' },
];

export const editorias = [
  { nome: 'Fechar o Mês', icone: 'wallet' },
  { nome: 'Dívidas e Crédito', icone: 'credit-card' },
  { nome: 'Compra Certa', icone: 'shopping-bag' },
  { nome: 'Seus Direitos', icone: 'scale' },
  { nome: 'Casa e Família', icone: 'house' },
  { nome: 'Banco e Segurança', icone: 'shield-check' },
  { nome: 'Ferramentas', icone: 'wrench' },
];

export const calendario = {
  aviso: 'Datas ilustrativas',
  itens: [
    { data: '20/12', texto: 'Prazo do Novo Desenrola (Casa Civil)' },
    { data: '01/01', texto: 'Novo salário mínimo' },
  ],
};

export const alertas = [
  { tipo: 'golpe', rotulo: 'Golpe', texto: 'falsa central pede para "testar o Pix".' },
  { tipo: 'regra', rotulo: 'Regra mudou', texto: 'IR isento até R$ 5 mil.' },
];

export const ajudaGratis = ['Procon', 'Defensoria Pública', 'consumidor.gov.br', 'Registrato (Banco Central)', 'CRAS e CadÚnico'];
