# King's Finance — Proposta inicial de produto (v3)

> Documento de planejamento e concepção. Nenhuma implementação, página, repositório ou deploy está associado a esta etapa.
>
> **Mudanças da v3:** design escolhido (Modelo C, "Caderno") e stack definida (Astro, JavaScript puro, Express e Node.js; sem React, Vue ou Vite configurado à mão). Seções 7 e 11 atualizadas.
>
> **Mudanças da v2:** retirada a newsletter/canal no WhatsApp; retirada a barra de alternância da família King's na página inicial; identidade visual ajustada aos tokens reais da King's Economy; nova seção 11 (modelo do site e stack).
> Data de referência dos números: dezembro de 2026. Todo número deve ser reconferido na fonte oficial antes da publicação.

---

## Resumo executivo

A **King's Finance** é a vertente de educação financeira popular da família King's. Ela fala com quem vive de salário (do mínimo até cerca de R$ 3.000 por mês) e com quem tem renda variável na mesma faixa. A proposta não é ensinar a investir, e sim **atravessar o mês, sair do sufoco, conhecer direitos e decidir melhor** com o dinheiro que existe de fato.

O contexto justifica o produto. Segundo a Pesquisa de Endividamento e Inadimplência do Consumidor (Peic/CNC), **81,8% das famílias brasileiras estavam endividadas em novembro de 2026**, e **29,2% tinham contas em atraso**. Na faixa de renda de até 3 salários mínimos, o endividamento chegou a cerca de **85%**. O DIEESE estimou o salário mínimo necessário para novembro de 2026 em **R$ 8.556,34**, mais de cinco vezes o mínimo vigente (R$ 1.621).

Divisão de papéis na família:

| | King's Economy | King's Finance |
|---|---|---|
| Pergunta central | "O que está acontecendo com a economia?" | "O que eu faço com o meu dinheiro este mês?" |
| Objeto | Selic, inflação, dólar, mercado, políticas públicas | Salário, contas, dívidas, compras, direitos, benefícios |
| Tom | Analítico, explicativo | Prático, acolhedor, direto |
| Saída esperada | Entendimento | Ação (um passo concreto) |

---

## 1. Conceito e posicionamento

### Conceito
**"Dinheiro de verdade, para a vida real."**

A King's Finance parte de uma premissa honesta: para boa parte dos brasileiros, o problema não é falta de disciplina, é que a renda não cobre o custo de vida. Por isso, o produto não culpa o leitor, não vende fórmulas e não promete enriquecimento. Ele ajuda a **organizar o que existe, proteger o que é direito e evitar armadilhas que custam caro**.

### Declaração de posicionamento
Para trabalhadores brasileiros que vivem com até cerca de R$ 3.000 por mês e que muitas vezes não conseguem chegar ao fim do mês, a King's Finance é o guia de dinheiro do dia a dia que explica, com linguagem simples e fontes oficiais, como organizar a renda, negociar dívidas, comprar melhor e garantir direitos. Diferente de plataformas de investimento e de conteúdo de "coach financeiro", ela parte da realidade de quem paga aluguel, comida, transporte e contas, e nunca presume que sobra dinheiro.

### Opções de assinatura (para teste)
1. Dinheiro de verdade, para a vida real.
2. Educação financeira para quem vive de salário.
3. Do salário ao fim do mês.
4. Seu dinheiro, seus direitos.

Recomendação: **opção 1** como assinatura principal e **opção 4** como linha de apoio nas páginas de direitos.

### O que a King's Finance é / não é

| É | Não é |
|---|---|
| Guia prático de orçamento, dívidas, consumo e direitos | Plataforma de investimentos, corretora ou "carteira recomendada" |
| Conteúdo que parte da renda real e mostra o déficit quando ele existe | Conteúdo de "coach" ("mentalidade de rico", "basta cortar o cafezinho") |
| Ponte para serviços públicos e gratuitos (Procon, Defensoria, gov.br, Banco Central) | Vendedora de crédito, cartão, empréstimo ou "limpa nome" |
| Explicadora de direitos trabalhistas e benefícios sociais | Substituta de advogado, contador ou assistente social |
| Independente, com fontes e datas visíveis | Canal de afiliados de produtos financeiros ou apostas |

---

## 2. Missão e princípios editoriais

### Missão
Ajudar brasileiros que vivem de salário a administrar a renda com dignidade, sair do sufoco das dívidas, conhecer seus direitos e tomar decisões financeiras melhores, com informação simples, honesta e verificável.

### Visão
Ser a referência em português para quem precisa resolver um problema de dinheiro hoje, sem jargão, sem julgamento e sem letra miúda.

### Princípios editoriais

1. **Realidade antes de receita.** Toda orientação parte de uma renda e de um custo de vida reais. Se a conta não fecha, o texto diz isso com clareza.
2. **Sem culpa, sem sermão.** A falta de dinheiro não é tratada como falha moral. Nada de "você gasta mal" como ponto de partida.
3. **Nenhuma promessa de enriquecimento.** Proibido prometer renda extra garantida, "liberdade financeira" ou resultados rápidos.
4. **Número com fonte e data.** Todo valor (salário mínimo, alíquota, benefício, taxa) traz a fonte oficial e a data de referência. Nada de "segundo especialistas".
5. **Direito antes de produto.** Antes de apresentar qualquer solução paga, o conteúdo mostra o que a lei garante e os caminhos gratuitos (Procon, Defensoria Pública, consumidor.gov.br, Registrato, CadÚnico).
6. **Um passo concreto em cada conteúdo.** Todo texto termina com uma ação possível hoje ("o que fazer agora"), mesmo que pequena.
7. **Linguagem simples.** Frases curtas, voz ativa, termos técnicos explicados na primeira menção (glossário vinculado). Meta: leitura confortável no celular, em pouco tempo.
8. **Independência comercial.** Sem afiliados de crédito, cartão, empréstimo, consignado ou apostas. Qualquer parceria futura é sinalizada e não interfere na pauta.
9. **Atualização e correção públicas.** Conteúdos têm selo "Atualizado em" e registro de correções. Regras que mudam todo ano (salário mínimo, INSS, IR, benefícios) entram num calendário de revisão obrigatório.
10. **Acessível para quem tem pouco dado e pouco tempo.** Páginas leves, leitura no celular, versão em áudio curto quando possível, material para imprimir ou compartilhar.

### Linhas vermelhas
- Não recomendar produto financeiro específico de forma comercial.
- Não sugerir apostas, "trading", pirâmides ou renda passiva como saída de dívida.
- Não sugerir empréstimo para pagar dívida sem comparar o custo efetivo total (CET) e os riscos.
- Não expor nem identificar pessoas reais nas simulações sem consentimento.
- Não dar orientação jurídica individual: indicar Defensoria Pública, sindicato ou advogado quando o caso exigir.

---

## 3. Público-alvo

### Público primário
Trabalhadores com renda individual entre **um salário mínimo (R$ 1.621 em 2026; R$ 1.743 anunciados para 2027, decreto a confirmar)** e **cerca de R$ 3.000** por mês, com destaque para:
- empregados com carteira (CLT), incluindo domésticos;
- trabalhadores informais e de aplicativo, com renda variável;
- MEIs de baixa renda;
- famílias com renda total de até cerca de 3 salários mínimos.

### Públicos secundários
- Aposentados e pensionistas do INSS que recebem o piso e beneficiários do BPC, frequentemente expostos a consignado e golpes.
- Jovens no primeiro emprego e aprendizes.
- Pessoas desempregadas ou em transição (seguro-desemprego, rescisão, FGTS).
- Multiplicadores: professores de EJA, agentes de CRAS, sindicatos, Procons, ONGs e lideranças comunitárias.

### Personas de trabalho (fictícias, para orientar pauta)

| Persona | Situação | Dor principal | O que precisa da King's Finance |
|---|---|---|---|
| **Joana, 34**, auxiliar de limpeza CLT, mãe solo de 2 filhos, periferia de capital | Recebe 1 salário mínimo, paga aluguel, tem CadÚnico | Não fecha o mês; cartão de loja atrasado | Orçamento de sobrevivência, benefícios a que tem direito, renegociação |
| **Marcos, 27**, entregador de aplicativo | Renda variável, média de R$ 2.500, sem carteira | Meses bons e ruins, sem reserva, moto financiada | Orçamento para renda variável, MEI e INSS, custos da moto |
| **Cláudia e Roberto, 40 e 42**, casal com 3 filhos | Renda familiar de R$ 3.000 | Supermercado e luz pesando, crianças na escola | Planejamento familiar, economia doméstica, tarifa social |
| **Seu Antônio, 68**, aposentado pelo piso do INSS | Recebe 1 salário mínimo, ajuda netos | Consignado comprometendo a renda, ligações de golpe | Consignado, segurança contra golpes, direitos do idoso |
| **Larissa, 19**, primeiro emprego | Salário de R$ 2.000 | Primeiro cartão, Pix parcelado, compras online | Primeiros passos: holerite, crédito, golpes digitais |

### Contexto em números (com fonte)
- **81,8%** das famílias endividadas e **29,2%** com contas em atraso em novembro de 2026; **18,9%** comprometem mais da metade da renda com dívidas (Peic/CNC).
- Na faixa de até 3 salários mínimos, endividamento de cerca de **85%** (Peic/CNC, conforme reportado pela imprensa; conferir no relatório oficial).
- Cesta básica em São Paulo em novembro de 2026: **R$ 1.018,49**, equivalente a cerca de **61%** do salário mínimo líquido (DIEESE, conforme reprodução do Corecon-PR; conferir na página oficial do DIEESE).
- Salário mínimo necessário (DIEESE, novembro de 2026): **R$ 8.556,34**.

### Hábitos de consumo de informação (hipóteses a validar com pesquisa)
- Celular como dispositivo principal, muitas vezes com pacote de dados limitado.
- Forte uso de redes sociais e vídeo (YouTube, Instagram, TikTok).
- Preferência por respostas rápidas a problemas imediatos ("meu nome está sujo, e agora?").
- Desconfiança de quem "vende" solução financeira.

**Recomendação:** antes da implementação, fazer 10 a 15 entrevistas curtas com pessoas desse perfil e um teste de compreensão de 3 textos-piloto.

---

## 4. Categorias e arquitetura de conteúdo

### 4.1 Editorias (7)

| # | Editoria | Nome de exibição sugerido | Temas principais |
|---|---|---|---|
| 1 | Organização financeira e sobrevivência ao mês | **Fechar o Mês** | Orçamento com renda baixa, divisão do salário por prioridade, contas fixas x variáveis, renda variável, o que pagar primeiro quando não dá para pagar tudo, emergências |
| 2 | Dívidas, crédito e renegociação | **Dívidas e Crédito** | Cartão de crédito e rotativo, cheque especial, consignado, crediário, empréstimo pessoal, nome negativado, Registrato, Desenrola, superendividamento, mínimo existencial, cobrança abusiva |
| 3 | Compras, consumo e economia doméstica | **Compra Certa** | Supermercado, à vista x parcelado, juros embutidos, Pix parcelado, contas de luz, água e gás, internet e celular, direitos do consumidor, troca e arrependimento |
| 4 | Direitos trabalhistas e benefícios sociais | **Seus Direitos** | Holerite, 13º, férias, rescisão, FGTS, seguro-desemprego, abono salarial, vale-transporte, INSS, Bolsa Família, BPC, CadÚnico, Tarifa Social, isenção de IR |
| 5 | Planejamento financeiro familiar | **Casa e Família** | Orçamento do casal, filhos e escola, pensão alimentícia, cuidado com idosos, conversas sobre dinheiro em casa, datas de pressão (janeiro, volta às aulas, Natal) |
| 6 | Bancos, serviços financeiros e segurança | **Banco e Segurança** | Conta gratuita e pacote de serviços, tarifas, Pix e MED, golpes (falso parente, falsa central, boleto falso, falso empréstimo), Valores a Receber, abrir reclamação no Banco Central |
| 7 | Ferramentas práticas | **Ferramentas** | Planilhas, modelos imprimíveis, calculadoras, checklists, modelos de carta de renegociação, calendário de contas |

Seção transversal: **"Cabe no meu bolso?"** (ver 4.4).

### 4.2 Formatos de conteúdo

| Formato | Para quê | Extensão orientativa |
|---|---|---|
| **Resposta rápida** | Uma pergunta, uma resposta, um passo | 300 a 500 palavras |
| **Passo a passo** | Resolver algo concreto ("como consultar o Registrato") | Etapas numeradas com imagens de tela |
| **Guia completo** | Tema amplo e perene ("Guia da rescisão") | 1.500 a 2.500 palavras, com sumário |
| **Explicador** | Entender um conceito ("o que é CET") | 600 a 900 palavras |
| **Cabe no meu bolso?** | Simulação de situação real | Formato fixo (ver 4.4) |
| **Alerta** | Golpe novo, prazo vencendo, regra que mudou | Curto, com data em destaque |
| **Checklist / Modelo** | Material para baixar, imprimir ou compartilhar | 1 página |
| **Calendário** | Datas de pagamento de benefícios, 13º, IR, revisões anuais | Atualizado mensalmente |

### 4.3 Taxonomia e navegação

Três camadas de classificação, para que o leitor encontre conteúdo **pela situação que vive**, não só pelo assunto:

1. **Editoria** (uma por conteúdo).
2. **Tema** (ex.: "Cartão de crédito", "Rescisão", "Golpes de Pix").
3. **Etiquetas de situação** (várias por conteúdo):
   - Faixa de renda: *Até 1 salário mínimo*, *R$ 2.000 a R$ 3.000*, *Renda variável*.
   - Vínculo: *CLT*, *Doméstico(a)*, *Autônomo/aplicativo*, *MEI*, *Desempregado(a)*, *Aposentado(a)/BPC*.
   - Momento: *Nome negativado*, *Fui demitido(a)*, *Vou ter filho*, *Primeiro emprego*, *Caí num golpe*.

Estrutura de endereços sugerida (apenas para referência de arquitetura):
- `/fechar-o-mes/…`, `/dividas-e-credito/…`, `/compra-certa/…`, `/seus-direitos/…`, `/casa-e-familia/…`, `/banco-e-seguranca/…`, `/ferramentas/…`
- `/cabe-no-meu-bolso/…`
- `/situacao/fui-demitido` (páginas que agregam conteúdo por momento de vida)
- `/glossario/…` (compartilhado com a King's Economy, ver seção 9)

Entrada por "momento de vida" na navegação principal: **"O que está acontecendo com você?"**, com atalhos como "Meu nome está sujo", "Fui demitido", "Não consigo pagar o cartão", "Caí num golpe", "Quero saber se tenho direito a benefício".

### 4.4 Conceito editorial: "Cabe no meu bolso?"

**Premissa.** Uma série de simulações baseadas em situações reais e comuns de brasileiros de diferentes faixas de renda. Cada edição pega uma decisão concreta ("Dá para comprar uma geladeira em 12 vezes?", "Vale pegar consignado para quitar o cartão?") e mostra, com números, o que cabe, o que não cabe e quais caminhos existem.

**Promessa ao leitor.** "Antes de decidir, veja a conta feita com uma renda parecida com a sua."

**Regras da seção**
1. **A conta começa do salário líquido**, não do bruto. Descontos de INSS e vale-transporte sempre aparecem.
2. **Custos de vida com referência pública** (DIEESE para cesta básica, tarifas regionais, IBGE quando aplicável), com cidade e data.
3. **O déficit é mostrado sem maquiagem.** Se a conta não fecha, o texto diz "não cabe" e explica por quê.
4. **Sempre três caminhos**, do mais seguro ao mais arriscado, com custo total de cada um.
5. **Sempre "O que a lei garante"** e **"Onde buscar ajuda grátis"**.
6. **Nunca a solução "corte o supérfluo" como resposta principal.** Cortes aparecem como parte de um plano, nunca como sermão.
7. **Personagens fictícios, situações reais.** Inspirados em dúvidas enviadas pelos leitores, sem identificar ninguém.
8. **Data de validade.** Cada simulação indica a tabela usada (ex.: "salário mínimo e INSS de 2026") e é revisada quando a regra muda.

**Faixas de renda fixas da série** (para comparação entre edições)

| Faixa | Renda bruta de referência | Observação |
|---|---|---|
| A | 1 salário mínimo (R$ 1.621 em 2026) | Atualizar para R$ 1.743 em 2027, após o decreto |
| B | R$ 2.000 | |
| C | R$ 2.500 | |
| D | R$ 3.000 | |
| F | Renda familiar (ex.: 2 adultos, R$ 3.000 somados) | Para pautas de família |
| V | Renda variável (média mensal informada) | Para autônomos e trabalhadores de aplicativo |

**Referência de salário líquido CLT (2026)** — cálculo próprio a partir da tabela progressiva do INSS de 2026 (7,5% até R$ 1.621,00; 9% até R$ 2.902,84; 12% até R$ 4.354,27; 14% até o teto). Rendas até R$ 5.000 ficam isentas de IR desde janeiro de 2026 (Lei 15.270/2025). Vale-transporte: desconto de até 6% do salário-base (Lei 7.418/1985), só para quem usa o benefício.

| Bruto | INSS | Líquido sem VT | Desconto máx. de VT (6%) | Líquido com VT |
|---|---|---|---|---|
| R$ 1.621,00 | R$ 121,58 | R$ 1.499,42 | R$ 97,26 | R$ 1.402,16 |
| R$ 2.000,00 | R$ 155,69 | R$ 1.844,31 | R$ 120,00 | R$ 1.724,31 |
| R$ 2.500,00 | R$ 200,69 | R$ 2.299,31 | R$ 150,00 | R$ 2.149,31 |
| R$ 3.000,00 | R$ 248,60 | R$ 2.751,40 | R$ 180,00 | R$ 2.571,40 |

> Valores a revalidar com a portaria oficial do INSS de 2026 e a de 2027 assim que publicada. Não inclui pensão alimentícia, sindicato, plano de saúde ou outros descontos.

**Estrutura fixa de cada edição**

1. **A situação** — quem é, onde mora, quanto ganha, qual a dúvida (3 a 4 linhas).
2. **O dinheiro que entra** — salário líquido e eventuais benefícios.
3. **O dinheiro que já tem dono** — contas fixas do mês (aluguel, comida, transporte, luz, água, gás, internet/celular, dívidas em curso).
4. **O que sobra (ou falta)** — barra visual simples com o saldo.
5. **A decisão em jogo** — custo total da compra, do empréstimo ou da escolha, com juros e CET.
6. **Três caminhos** — comparativo lado a lado: custo total, efeito no mês, risco.
7. **O que a lei garante** — direitos relevantes (CDC, superendividamento, CLT, benefício).
8. **Onde buscar ajuda grátis** — Procon, Defensoria, consumidor.gov.br, CRAS, sindicato.
9. **Veredito honesto** — "Cabe", "Cabe com aperto" ou "Não cabe", com uma frase de justificativa.
10. **Fontes e data** — tabela de referências usada.

**Selos de veredito** (com ícone, nunca emoji): *Cabe* (verde), *Cabe com aperto* (âmbar), *Não cabe* (terracota).

**Exemplo de edição (esboço)**

> **"A geladeira quebrou. Dá para comprar uma nova em 12 vezes ganhando um salário mínimo?"**
>
> *Situação:* Joana, 34 anos, CLT, salário de R$ 1.621, usa vale-transporte, mora de aluguel com dois filhos e está no CadÚnico.
> *Entra:* R$ 1.402,16 de salário líquido + benefício do Bolsa Família, se elegível (valor conforme composição familiar, a conferir no MDS).
> *Já tem dono:* aluguel, comida, luz, gás, celular, parcela do cartão de loja.
> *Decisão:* geladeira de R$ 2.400 à vista ou 12 x R$ 260 (total de R$ 3.120, ou seja, R$ 720 de juros).
> *Caminhos:* (1) geladeira usada ou recondicionada com garantia; (2) parcelado sem juros em loja que aceite, se a parcela couber; (3) crediário com juros, mostrando o custo total e o impacto em 12 meses.
> *Lei:* direito de arrependimento em compras fora da loja física (art. 49 do CDC), informação obrigatória do CET no crédito, garantia legal.
> *Veredito:* "Cabe com aperto" no caminho 1; "Não cabe" no caminho 3 sem renegociar o cartão de loja antes.

**Séries temáticas da seção**
- *Janeiro no bolso* (IPVA, IPTU, material escolar, matrícula).
- *Parcelar ou esperar?* (eletrodomésticos, celular, móveis).
- *Vale a pena trocar de dívida?* (consignado x cartão, portabilidade).
- *Demitido: e agora?* (rescisão, FGTS, seguro-desemprego, como esticar o dinheiro).
- *Renda que sobe e desce* (aplicativo, diarista, informal).

---

## 5. Estrutura sugerida para a página inicial

Ordem de cima para baixo, pensada para celular (12 blocos):

1. **Cabeçalho King's Finance** — logotipo, busca em destaque ("Qual é a sua dúvida de dinheiro?") e menu com as 7 editorias.
2. **Bloco "O que está acontecendo com você?"** — 6 atalhos por situação, com ícones: *Não fecho o mês*, *Meu nome está sujo*, *Fui demitido(a)*, *Caí num golpe*, *Tenho direito a benefício?*, *Vou fazer uma compra grande*.
3. **Destaque principal** — um conteúdo do momento (ex.: "Salário mínimo de 2027: quanto fica o seu líquido").
4. **"Cabe no meu bolso?" em destaque** — cartão grande com a pergunta, a faixa de renda e o selo de veredito.
5. **Ferramenta em destaque** — ex.: Calculadora de salário líquido (na fase de implementação).
6. **Calendário do mês** — datas de pagamento de benefícios, 13º, vencimentos comuns e prazos (ex.: Desenrola, IR).
7. **Alertas** — golpes em circulação e regras que mudaram, com data.
8. **Vitrine por editoria** — 3 conteúdos de cada editoria, em carrossel horizontal.
9. **"Por que isso está acontecendo?"** — faixa de integração com a King's Economy (inflação, Selic, salário mínimo explicados).
10. **Ajuda gratuita** — atalhos permanentes para Procon, Defensoria Pública, consumidor.gov.br, Registrato (Banco Central), CRAS/CadÚnico, Meu INSS.
11. **Receba a King's Newsletter** — formulário de inscrição na newsletter da família (o mesmo mecanismo usado pela King's Economy). O conteúdo da King's Finance não é enviado pela newsletter.
12. **Rodapé** — princípios editoriais, política de correções, como escolhemos as fontes, independência comercial, glossário, contato para enviar dúvida para o "Cabe no meu bolso?".

---

## 6. 20 pautas iniciais

| # | Título provisório | Editoria | Formato | Fontes principais |
|---|---|---|---|---|
| 1 | Salário mínimo de 2027: quanto fica o seu salário líquido e o que muda nos benefícios | Seus Direitos | Explicador + tabela | Decreto presidencial (DOU), Ministério do Planejamento, INSS |
| 2 | Recebi o salário e já acabou: como dividir o dinheiro quando ele não dá para tudo | Fechar o Mês | Guia completo | DIEESE (cesta básica), CDC |
| 3 | O que pagar primeiro quando não dá para pagar tudo: aluguel, luz, cartão ou empréstimo? | Fechar o Mês | Resposta rápida | Lei 12.212/2010 (energia), CDC, Lei 14.181/2021 |
| 4 | Como entender o seu holerite linha por linha | Seus Direitos | Passo a passo | CLT, INSS (tabela de contribuição), Lei 15.270/2025 |
| 5 | Nome negativado: como descobrir o que você deve e para quem, de graça | Dívidas e Crédito | Passo a passo | Banco Central (Registrato), consumidor.gov.br |
| 6 | Rotativo do cartão: por que ele é a dívida mais cara e qual o limite de juros previsto em lei | Dívidas e Crédito | Explicador | Lei 14.690/2023, Banco Central (taxas de juros por instituição) |
| 7 | Superendividamento: o que é mínimo existencial e como pedir a repactuação das dívidas | Dívidas e Crédito | Guia completo | Lei 14.181/2021, Decreto 11.150/2022 (alterado pelo Decreto 11.567/2023), Defensorias, Procons |
| 8 | Desenrola: quem pode participar, prazos e cuidados antes de aceitar a proposta | Dívidas e Crédito | Guia + alerta de prazo | Ministério da Fazenda, Casa Civil, Caixa, Banco do Brasil, Idec |
| 9 | Consignado: quando ajuda, quando afunda e quais são os limites de desconto | Dívidas e Crédito | Explicador | INSS, Banco Central, legislação do consignado |
| 10 | À vista com desconto ou parcelado "sem juros"? A conta que a loja não mostra | Compra Certa | Cabe no meu bolso? | CDC (art. 52, informação sobre crédito), Banco Central (CET) |
| 11 | Pix parcelado e "compre agora, pague depois": como funcionam e quanto custam | Compra Certa | Explicador | Banco Central |
| 12 | Conta de luz grátis até 80 kWh: quem tem direito à Tarifa Social e como pedir | Seus Direitos | Passo a passo | Lei 12.212/2010 com redação da Lei 15.235/2025, ANEEL, MME, CadÚnico |
| 13 | CadÚnico: para que serve, como se inscrever e quais benefícios ele libera | Seus Direitos | Guia completo | MDS (CadÚnico, Bolsa Família, BPC) |
| 14 | Fui demitido: checklist da rescisão, FGTS e seguro-desemprego | Seus Direitos | Checklist + guia | CLT, Ministério do Trabalho e Emprego, Caixa (FGTS) |
| 15 | Ganho até R$ 5 mil: o que muda no meu Imposto de Renda | Seus Direitos | Resposta rápida | Lei 15.270/2025, Receita Federal |
| 16 | Golpe do falso parente, da falsa central e do boleto falso: como reconhecer e o que fazer nas primeiras horas | Banco e Segurança | Alerta + passo a passo | Banco Central (Pix e MED), Febraban, polícias civis |
| 17 | Fiz um Pix para um golpista: como funciona o Mecanismo Especial de Devolução (MED) | Banco e Segurança | Passo a passo | Banco Central (regulamento do Pix) |
| 18 | Tem dinheiro esquecido no seu nome? Como consultar os Valores a Receber do Banco Central | Banco e Segurança | Passo a passo | Banco Central (SVR) |
| 19 | Janeiro no bolso: como atravessar o mês mais caro do ano com renda de até R$ 3.000 | Casa e Família | Cabe no meu bolso? (série) | DIEESE, Procons (pesquisas de material escolar) |
| 20 | Planilha do mês para imprimir: modelo simples para quem recebe um salário (e para quem tem renda variável) | Ferramentas | Modelo para baixar | Material próprio, com instruções |

Pautas reserva: conta-salário e portabilidade de salário (Banco Central); tarifas bancárias e pacote de serviços essenciais gratuitos (Banco Central); 13º salário: como usar sem cair em armadilha; abono salarial: regras após a Emenda Constitucional 135/2024 (Ministério do Trabalho); BPC: quem tem direito (INSS/MDS); MEI e contribuição ao INSS (Receita Federal/Portal do Empreendedor).

---

## 7. Identidade visual alinhada à família King's

> Base: tokens de design do repositório público da King's Economy (`Kings-Newsletter/kings-economy`, arquivo `src/index.css`), consultados em dezembro de 2026. Não há manual de marca formal; a proposta reaproveita os tokens da família e troca só a cor de destaque.

### Direção escolhida: Modelo C, "Caderno"
- A página inicial abre com a ferramenta "A conta do mês" numa folha pautada, com margem vermelha e sombra sólida.
- Os números aparecem em fonte monoespaçada (IBM Plex Mono), como numa conta feita à mão.
- Bordas de 1,5 px na cor da tinta, cantos de 6 px e sombra deslocada sem desfoque nos elementos de destaque.
- Os selos de veredito ("Cabe", "Cabe com aperto" e "Não cabe") aparecem na própria página inicial.
- Modelos de referência: página inicial, artigo passo a passo, página do "Cabe no meu bolso?" e página de ferramenta.

### Arquitetura de marca
- **Família compartilhada:** mesmo papel, tinta, linhas, raio, sombras, cores de alerta e âmbar, tipografia e conjunto de ícones da King's Economy. Quem passa de um site para o outro reconhece a família de imediato.
- **Diferenciação só pela cor de destaque:** a King's Economy usa um verde-petróleo (`#064e46`). A King's Finance não pode usar outro verde, para não parecer a mesma seção; ganha um azul próprio.
- **Assinatura:** "King's **Finance**", com o descritor "Dinheiro de verdade, para a vida real".

### Paleta proposta

| Papel | Token na Economy | King's Finance (tema claro) | King's Finance (tema escuro) | Uso |
|---|---|---|---|---|
| Destaque | `--destaque` `#064e46` | **Azul Anil `#1D4E89`** (novo) | `#8DB4E8` (novo) | Logotipo, links, títulos de seção, botões |
| Fundo | `--papel` | `#fbfcfb` (igual) | `#0d1513` (igual) | Fundo de página |
| Texto | `--tinta` | `#12201d` (igual) | `#e5ece9` (igual) | Texto corrido |
| Alerta | `--alta` | `#b42318` (igual) | `#f2897e` (igual) | Selo "Não cabe", alertas de golpe |
| Atenção | `--ambar` | `#7a5200` (igual) | `#f0c463` (igual) | Selo "Cabe com aperto", avisos de prazo |
| Positivo | — | usar o Azul Anil + ícone de confirmação | idem | Selo "Cabe" (evita depender de verde x vermelho) |

Verificação de contraste (WCAG 2.1, cálculo próprio): Azul Anil sobre o papel claro ≈ 8,1:1; azul do tema escuro sobre o papel escuro ≈ 8,6:1; alerta (`#b42318`) ≈ 6,4:1 e âmbar (`#7a5200`) ≈ 6,7:1 sobre o papel claro. Todos acima do mínimo AA de 4,5:1 para texto normal. Os selos de veredito usam sempre ícone + palavra, nunca só cor.

### Tipografia
- **Mesma da família:** os tokens da King's Economy definem Space Grotesk (títulos, `--display`), IBM Plex Sans (texto, `--sans`) e IBM Plex Mono (`--mono`), com fontes hospedadas localmente. O `package.json` da Economy também traz Atkinson Hyperlegible Next e Source Serif 4; vale confirmar qual conjunto é o oficial antes da implementação.
- **Algarismos tabulares** em tabelas de valores e na calculadora de salário líquido.
- **Números grandes** (salário líquido, saldo do mês) com destaque tipográfico próprio, porque o número é o protagonista do "Cabe no meu bolso?".

### Iconografia
- **Somente ícones, nunca emoji**, em toda interface, selos, menus e materiais.
- **Lucide**, o mesmo conjunto de ícones da King's Economy, com espessura consistente.
- Ícones fixos por editoria: carteira/calendário (Fechar o Mês), cartão (Dívidas e Crédito), sacola (Compra Certa), balança/documento (Seus Direitos), casa (Casa e Família), escudo/cadeado (Banco e Segurança), ferramenta/planilha (Ferramentas).

### Fotografia e ilustração
- Pessoas reais, em cenas brasileiras reais: ônibus, feira, mercado de bairro, cozinha, ponto de trabalho.
- Evitar banco de imagem genérico (cofrinho, chuva de dinheiro, executivo sorrindo, notas de dólar).
- Diversidade regional, racial, etária e de tipos de trabalho.
- Ilustrações e infográficos simples para explicar fluxos (ex.: caminho da renegociação).

### Visualização de dados
- Barra única "Entra x Já tem dono x Sobra/Falta" como assinatura gráfica do "Cabe no meu bolso?".
- Sempre rótulo direto com o valor em reais; nada de gráfico que dependa só da cor.

### Selos editoriais
- *Fonte oficial* · *Atualizado em [data]* · *Simulação* · *Regra muda todo ano* · *Alerta de golpe*.

### Redes sociais
- Carrosséis com **foto relacionada ao conteúdo em cada slide**, ao lado do texto, em vez de slides só com texto.
- Mesma paleta e mesmos selos do site, para reforçar a marca.

---

## 8. Ferramentas interativas futuras

Princípios para todas as ferramentas:
- **Cálculo no próprio aparelho**, sem cadastro e sem armazenar dados pessoais (atenção à LGPD).
- Resultado sempre acompanhado de explicação em linguagem simples, fonte e data da regra usada.
- Aviso claro: ferramenta orientativa, não substitui atendimento jurídico, contábil ou socioassistencial.

| Prioridade | Ferramenta | O que faz | Fontes de regra |
|---|---|---|---|
| Fase 1 | **Calculadora de salário líquido** | Bruto para líquido com INSS, IR (isenção até R$ 5 mil) e vale-transporte | INSS, Receita Federal, Lei 7.418/1985 |
| Fase 1 | **Divisor do salário** | Distribui a renda por prioridade (moradia, comida, transporte, contas, dívidas) e mostra o déficit | Referências DIEESE |
| Fase 1 | **À vista ou parcelado?** | Compara o custo total e calcula a taxa de juros embutida no parcelamento | Fórmulas financeiras padrão, CET |
| Fase 1 | **Checklist anti-golpe** | Perguntas rápidas para checar se uma mensagem, ligação ou cobrança é suspeita | Banco Central, Febraban |
| Fase 2 | **Simulador de dívidas** | Mostra quanto custa manter cada dívida e sugere a ordem de ataque | Banco Central (taxas médias), Lei 14.690/2023 |
| Fase 2 | **Calculadora de rescisão** | Estima verbas rescisórias por tipo de desligamento | CLT, MTE |
| Fase 2 | **Calculadora de 13º e férias** | Valores proporcionais e descontos | CLT |
| Fase 2 | **Calendário de contas e benefícios** | Agenda pessoal com vencimentos e datas de pagamento, com lembrete opcional | Calendários oficiais (INSS, Caixa, MDS) |
| Fase 3 | **Será que tenho direito?** | Questionário orientativo sobre benefícios (CadÚnico, Tarifa Social, BPC, abono, seguro-desemprego), com link para o canal oficial | MDS, INSS, MTE, ANEEL |
| Fase 3 | **Modelo de carta de renegociação** | Gera texto para propor acordo ao credor ou registrar reclamação | CDC, Lei 14.181/2021 |
| Fase 3 | **Simulador de consignado** | Comprometimento da renda e custo total | INSS, Banco Central |
| Fase 3 | **Cesta da minha cidade** | Peso da cesta básica no salário líquido por capital | DIEESE |

---

## 9. Integração com a King's Economy

### Regra de fronteira
- **King's Economy** responde "o que aconteceu e por quê".
- **King's Finance** responde "o que isso muda para mim e o que eu faço".
- Um mesmo fato gera dois conteúdos complementares, nunca duplicados.

### Mecanismos de integração

| Mecanismo | Na King's Economy | Na King's Finance |
|---|---|---|
| **Caixa "E agora, o que eu faço?"** | Ao fim de explicadores e leituras de dados (Selic, IPCA, salário mínimo, dólar), um bloco com link para o conteúdo prático correspondente | — |
| **Caixa "Por que isso está acontecendo?"** | — | Em conteúdos práticos, link para a explicação econômica |
| **Calendário econômico compartilhado** | Copom, IPCA, INPC, PIB | Pagamento de benefícios, 13º, reajuste do mínimo, prazos de programas |
| **Glossário único** | Termos macroeconômicos | Termos do dia a dia financeiro (CET, rotativo, mínimo existencial) |
| **Pautas em dupla** | Reunião de pauta conjunta semanal ou quinzenal | Cada fato relevante gera um par "explicação + ação" |

### Sobreposição a resolver: a página "No seu bolso" da King's Economy
A King's Economy já tem `/economy/no-seu-bolso`, com calculadoras de inflação pessoal, despesa mensal com inflação, parcelas de empréstimo (tabela Price) e juros reais. Proposta de divisão:
- Ficam na Economy as calculadoras que explicam **conceitos econômicos** (inflação pessoal, juros reais, máquina do tempo do real).
- Ficam na Finance as ferramentas de **decisão do dia a dia** (salário líquido, divisor do salário, à vista x parcelado, simulador de dívidas).
- A calculadora de parcelas da Economy passa a linkar para o simulador de dívidas da Finance quando ele existir. O nome "No seu bolso" continua sendo da Economy; a Finance usa "Cabe no meu bolso?".

### Exemplos de pares de pauta

| Fato | King's Economy | King's Finance |
|---|---|---|
| Copom altera a Selic | O que mudou e por que o Banco Central decidiu assim | O que acontece com os juros do cartão, do crediário e do consignado |
| IPCA acelera em alimentos | Quais itens puxaram a inflação | Como montar a lista de compras do mês com a alta dos alimentos |
| Reajuste do salário mínimo | Cálculo pelo INPC e impacto nas contas públicas | Seu novo salário líquido e o que muda em benefícios atrelados ao mínimo |
| Endividamento recorde (Peic) | O que os dados dizem sobre o crédito no país | Passo a passo para organizar e renegociar suas dívidas |

---

## 10. Possibilidades de expansão

**Canais**
- Vídeos curtos (Reels, Shorts, TikTok) e carrosséis com foto em cada slide.
- Áudios curtos (até 3 minutos) para quem prefere ouvir, incluindo versão de cada guia.
- Versão em Libras dos conteúdos mais acessados.

**Produtos editoriais**
- **Relatório anual "Quanto custa viver com um salário mínimo"**, com dados públicos (DIEESE, IBGE, Peic/CNC).
- Edições regionais com custo de vida por capital.
- Trilhas de aprendizagem curtas ("Saia do vermelho em 4 semanas", sem promessa de resultado).
- Kits imprimíveis para multiplicadores (EJA, CRAS, sindicatos, associações de bairro).
- Linha específica para MEI e trabalhador de aplicativo.

**Parcerias institucionais** (sempre sem contrapartida editorial)
- Procons, Defensorias Públicas e Senacon (consumidor.gov.br).
- Escolas e programas de EJA.
- Universidades com núcleos de educação financeira ou de apoio ao superendividado.
- Sindicatos e associações comunitárias.

**Sustentabilidade financeira** (a discutir, respeitando a independência)
- Apoio institucional e de fundações ligadas à educação e cidadania.
- Patrocínio de séries sem relação com crédito, cartão, apostas ou empréstimo, com sinalização clara.
- Oficinas presenciais e on-line para empresas oferecerem a seus funcionários (educação, não venda de produto).
- Vedado: afiliação de produtos financeiros, apostas e "limpa nome" pago.

---

## 11. Modelo do site e stack

### 11.1 O que a família King's usa hoje
Levantamento feito nos repositórios públicos da família, em dezembro de 2026 (somente leitura):

| Projeto | Modelo | Stack | Hospedagem | Endereço |
|---|---|---|---|---|
| King's Economy | Site estático pré-renderizado, sem servidor | React 19, TypeScript strict, Vite 6, CSS com tokens, Lucide, gráficos em SVG | Vercel (estático) | `kingsnewsletter.com/economy` |
| King's Legis | Aplicação com servidor e banco de dados | Node.js, Express 5, React 19 renderizado no servidor, MongoDB | ShardCloud | `/legis` |
| KingStack | Site estático | Astro 5, TypeScript, Tailwind 4, Plausible | Vercel (estático) | site próprio |

Padrão da família: **cada vertical é um projeto separado, publicado num caminho do domínio da King's Newsletter**, com identidade própria e inscrição na newsletter da família.

### 11.2 Stack definida

| Camada | Escolha | Observação |
|---|---|---|
| Geração das páginas | **Astro** (componentes `.astro`, saída estática, base `/finance`) | O Astro usa o Vite internamente para compilar, mas o projeto não configura Vite nem usa React ou Vue |
| Interatividade | **JavaScript puro** em `<script>` nos componentes | Calculadoras, "Ouvir este texto", filtros e acordeões; sem framework de interface |
| Bibliotecas JS | Só quando necessário e leves (ex.: Pagefind para busca; uma biblioteca de gráficos sem framework, se o SVG feito à mão não bastar) | Cada biblioteca nova precisa de justificativa de tamanho |
| Estilo | **Tailwind ou Bootstrap** — a decidir | Os modelos foram feitos em CSS puro com os tokens da família; ver 11.3 |
| Servidor | **Node.js + Express** | Entrega as páginas geradas pelo Astro e, no futuro, as rotas de API (ex.: "Envie sua dúvida") |
| Ícones | Lucide em SVG embutido | Nunca emoji |
| Fontes | Space Grotesk, IBM Plex Sans e IBM Plex Mono, hospedadas localmente | Mesmo conjunto dos tokens da Economy |
| Busca | Pagefind | Índice gerado no build, roda no navegador |
| Testes | Testes das funções de cálculo (ex.: `node:test`, nativo do Node) e Playwright para as páginas | Os casos da tabela de salário líquido viram testes |
| Hospedagem | A definir: servidor Node (ex.: ShardCloud, como o Legis) por causa do Express | Se no início não houver API, o mesmo build pode ir para hospedagem estática |

### 11.3 Tailwind ou Bootstrap
- **Tailwind:** reproduz o visual do Modelo C com fidelidade, porque o design é próprio (folha pautada, sombras sólidas, selos). Os tokens da família viram a configuração de cores e fontes. Recomendado.
- **Bootstrap:** entrega componentes prontos (menu, acordeão, formulários) mais rápido, mas exige sobrescrever bastante estilo para não ficar com "cara de Bootstrap".

### 11.4 Como as peças se encaixam
1. O Astro gera o HTML de todas as páginas a partir dos arquivos de conteúdo (Markdown) e das tabelas de regras.
2. Cada calculadora é um componente `.astro` com o HTML do formulário e um `<script>` em JavaScript puro, que importa as funções de cálculo de `src/lib/calculos/`.
3. O Express serve a pasta gerada e, quando precisar, rotas como `/finance/api/duvida`.

### 11.5 Modelo de conteúdo (campos obrigatórios)
O esquema das coleções transforma os princípios editoriais em regra técnica: **o build falha se um artigo não tiver fonte ou data**.

- **artigos**: título, resumo de uma frase, editoria, tema, etiquetas de situação (faixa de renda, vínculo, momento), formato, `publicadoEm`, `atualizadoEm`, `revisarEm`, lista de fontes (nome, link, data de consulta), regra usada (ex.: "salário mínimo e INSS 2026"), autor e revisor.
- **cabe-no-meu-bolso**: os campos acima + faixa de renda, cidade de referência, entradas, gastos fixos, decisão, três caminhos, veredito (`cabe`, `aperto`, `nao-cabe`).
- **glossário**: termo, definição curta, link para a King's Economy quando o termo for macroeconômico.
- **calendário**: data, tipo (benefício, prazo, reajuste), fonte.
- **alertas**: título, data, validade, fonte.

Um aviso no build lista os conteúdos com `revisarEm` vencido; em janeiro, todos os que usam regra do ano anterior.

### 11.6 Estrutura prevista do repositório (referência)
```text
kings-finance/
├── src/
│   ├── content/            # artigos, cabe-no-meu-bolso, alertas (Markdown/MDX)
│   ├── content.config.ts   # esquemas das coleções
│   ├── data/regras/        # tabelas por ano, com fonte e vigência
│   ├── lib/calculos/       # salário líquido, juros embutidos, dívidas (JavaScript puro, testado)
│   ├── components/         # componentes .astro com <script> em JavaScript puro
│   ├── layouts/
│   ├── pages/              # rotas: editorias, situações, ferramentas, glossário
│   └── styles/tokens.css   # tokens da família + destaque da Finance
├── server/                 # Express: serve o build e futuras APIs
├── tests/                  # node:test e Playwright
└── .github/workflows/ci.yml
```

### 11.7 Rotas previstas
`/finance` (início) · `/finance/fechar-o-mes/…` · `/finance/dividas-e-credito/…` · `/finance/compra-certa/…` · `/finance/seus-direitos/…` · `/finance/casa-e-familia/…` · `/finance/banco-e-seguranca/…` · `/finance/ferramentas/<ferramenta>` · `/finance/cabe-no-meu-bolso/…` · `/finance/situacao/<momento>` · `/finance/glossario` · `/finance/sobre` (princípios, correções, independência).

### 11.8 Fluxo editorial no Git
1. Pauta aberta como issue.
2. Rascunho em branch, enviado como pull request.
3. Checklist obrigatório no PR: cada número tem fonte oficial e data; tom sem culpa; "o que fazer agora" presente; linguagem simples.
4. Revisão por outra pessoa, com o CI verde.
5. Merge e publicação automática.

Se a equipe editorial não for técnica, avaliar na fase 2 um painel visual que edita os mesmos arquivos do Git (ex.: Keystatic), sem mudar a arquitetura.

### 11.9 O que fica para depois (só se for necessário)
- Formulário "Envie sua dúvida" para o "Cabe no meu bolso?" e lembretes do calendário exigem backend. Opções: funções da Vercel ou a infraestrutura que a família já usa no Legis (ShardCloud + MongoDB). Decidir quando a funcionalidade entrar no plano.

---

## Riscos e cuidados

| Risco | Mitigação |
|---|---|
| Informação desatualizada (regras anuais) | Calendário de revisão em janeiro e a cada mudança legal; selo "Atualizado em" |
| Ser confundido com orientação jurídica individual | Aviso padrão e encaminhamento a Defensoria, sindicato ou advogado |
| Tom paternalista ou de "coach" | Guia de estilo com exemplos do que dizer e do que não dizer; revisão por leitores do público |
| Pressão comercial de anunciantes financeiros | Política de independência publicada antes do lançamento |
| Golpistas usando a marca | Canais oficiais listados no site; alerta "a King's Finance nunca pede dados ou dinheiro" |
| Dados sensíveis em ferramentas | Cálculo local, sem cadastro, sem armazenamento |

---

## Decisões em aberto para a próxima rodada

**Já decidido:** design Modelo C ("Caderno"); Astro + JavaScript puro + Express/Node.js; sem React, Vue ou Vite configurado à mão; sem canal de WhatsApp; sem barra de alternância da família.

1. **Estilo:** Tailwind (recomendado) ou Bootstrap.
2. **Endereço:** `kingsnewsletter.com/finance` ou `/financas`.
3. **Hospedagem:** servidor Node (ex.: ShardCloud) desde o início, ou estático até existir a primeira API.
4. **Edição de conteúdo:** Markdown no Git com revisão por pull request, ou painel visual.
5. Validar a cor Azul Anil (`#1D4E89`) e confirmar a tipografia oficial da família.
6. Divisão das calculadoras com a página "No seu bolso" da King's Economy.
7. Critério do selo "Cabe com aperto" (no modelo: sobra menor que 5% da renda).
8. As 4 ferramentas da Fase 1 e a periodicidade do "Cabe no meu bolso?".
9. Atualização para o salário mínimo e a tabela do INSS de 2027, quando publicados oficialmente.
10. Pesquisa rápida com o público (entrevistas e teste de compreensão).

---

## Fontes institucionais de referência

**Legislação (Planalto)**
- Consolidação das Leis do Trabalho — Decreto-Lei 5.452/1943.
- Código de Defesa do Consumidor — Lei 8.078/1990.
- Lei do Superendividamento — Lei 14.181/2021; mínimo existencial no Decreto 11.150/2022, alterado pelo Decreto 11.567/2023.
- Lei 14.690/2023 (limite de juros e encargos do rotativo e do parcelado do cartão).
- Lei 7.418/1985 (vale-transporte).
- Lei 12.212/2010 com redação da Lei 15.235/2025 (Tarifa Social de Energia Elétrica): https://planalto.gov.br/ccivil_03/_Ato2007-2010/2010/Lei/L12212.htm
- Lei 15.270/2025 (isenção de IR até R$ 5.000).

**Órgãos e programas**
- Banco Central do Brasil — Registrato, Valores a Receber, Pix e MED, taxas de juros por instituição, canal de reclamações.
- Ministério da Fazenda — Novo Desenrola Brasil: https://www.gov.br/fazenda/pt-br/acesso-a-informacao/acoes-e-programas/novo-desenrola-brasil
- Casa Civil — anúncio do Novo Desenrola: https://www.gov.br/casacivil/pt-br/assuntos/noticias/2026/maio/novo-desenrola-do-governo-do-brasil-preve-ate-90-de-desconto-e-facilita-renegociacao-de-dividas
- Caixa — Novo Desenrola Brasil: https://www.caixa.gov.br/desenrola/Paginas/default.aspx
- Agência Brasil — balanço do Novo Desenrola: https://agenciabrasil.ebc.com.br/economia/noticia/2026-05/novo-desenrola-renegocia-quase-r-12-bilhoes-em-dividas
- INSS e Meu INSS — tabela de contribuição, benefícios, consignado.
- Receita Federal — Imposto de Renda.
- Ministério do Trabalho e Emprego — seguro-desemprego, abono salarial, Carteira de Trabalho Digital.
- Ministério do Desenvolvimento e Assistência Social (MDS) — CadÚnico, Bolsa Família, BPC.
- ANEEL e Ministério de Minas e Energia — Tarifa Social.
- Senacon — consumidor.gov.br; Procons estaduais e municipais; Defensorias Públicas.
- IBGE — INPC, IPCA, PNAD Contínua, POF.

**Pesquisas e dados citados nesta proposta**
- CNC — Peic, novembro de 2026: https://portaldocomercio.org.br/acoes-institucionais/cnc-endividamento-volta-a-subir-e-atinge-818-dos-brasileiros-em-novembro/
- DIEESE — Pesquisa Nacional da Cesta Básica: https://www.dieese.org.br/analisecestabasica/salarioMinimo.html (dados de novembro de 2026 obtidos via reprodução do Corecon-PR: https://www.coreconpr.gov.br/wp-content/uploads/2026/12/nacional.pdf — conferir na página do DIEESE).
- Salário mínimo de 2027 (R$ 1.743, anunciado; decreto a confirmar no Diário Oficial da União): reportado por https://bpmoney.com.br/economia/salario-minimo-1743-janeiro-2027-decreto-antes-natal/
- Tabela do INSS de 2026: reportada por https://www.contabeis.com.br/noticias/74628/nova-tabela-do-inss-em-2026-impacta-contribuicao-do-trabalhador-domestico/ (conferir na portaria oficial).
- Idec — análise do Novo Desenrola: https://idec.org.br/dicas-e-direitos/novo-desenrola-2026-alivio-ou-armadilha

### Status de verificação dos números

| Dado | Valor | Status |
|---|---|---|
| Salário mínimo 2026 | R$ 1.621 | Confirmado por várias fontes; conferir decreto |
| Salário mínimo 2027 | R$ 1.743 | Anunciado pelo governo; decreto pendente na data desta proposta |
| Endividamento das famílias (Peic, nov/2026) | 81,8% | Divulgado pela CNC |
| Inadimplência (Peic, nov/2026) | 29,2% | Divulgado pela CNC |
| Endividamento até 3 salários mínimos | cerca de 85% | Reportado pela imprensa; conferir no relatório da CNC |
| Cesta básica São Paulo (nov/2026) | R$ 1.018,49 | Reprodução do Corecon-PR; conferir no DIEESE |
| Salário mínimo necessário (nov/2026) | R$ 8.556,34 | Reprodução do Corecon-PR; conferir no DIEESE |
| Faixas do INSS 2026 | 7,5% / 9% / 12% / 14% | Reportado por portais contábeis; conferir portaria |
| Isenção de IR até R$ 5.000 | Desde jan/2026 | Lei 15.270/2025 |
| Tarifa Social: 100% de desconto até 80 kWh | Vigente | Lei 12.212/2010 com redação da Lei 15.235/2025 |
