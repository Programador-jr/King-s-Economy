// Monta links respeitando o caminho base do site (/finance).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** url('ferramentas/salario-liquido') -> '/finance/ferramentas/salario-liquido' */
export const url = (caminho = '') => `${base}/${caminho.replace(/^\//, '')}`;
