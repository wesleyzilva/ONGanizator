# Roadmap

**Português** | [English](ROADMAP.en.md)

Para onde a SinergIA vai, em que ordem, com quem e com que dinheiro.

> Gerado de `roadmap/roadmap.json` em 14/12/2026. Não edite este arquivo: mude o JSON e rode `npm run roadmap`. O mesmo conteúdo, em painel com abas para apresentar e imprimir: [`painel.html`](apps/web/public/painel.html).

Datas e metas são proposta de planejamento, não compromisso. Quem decide é o founder, e elas são revistas a cada porta.

**Fase atual:** Fase 1, Fechamento e preparação (dez/2026 a jan/2027). **Próxima porta:** 26/01/2027.

## 1. Onde estamos

| Feito | Como conferir |
|---|---|
| Demonstração no ar: 37 páginas, 21 funções no menu e 6 perfis | [Demonstração](https://wesleyzilva.github.io/ONGanizator/) |
| Regras de negócio em um lugar só, com teste | `npm test` |
| Produto que roda com a IA desligada | [`Arquitetura-IA-Independencia.md`](Arquitetura-IA-Independencia.md) |
| Nome, tema, funções e blocos de página em um lugar só | [`Arquitetura-Design.md`](Arquitetura-Design.md) |
| Squad com cinco papéis e duas skills, em fichas que servem para agente e para gente | [`squad/`](squad/README.md) |
| Arquitetura de pagamentos e PCI decidida no papel | [`Arquitetura-Pagamentos-PCI.md`](Arquitetura-Pagamentos-PCI.md) |
| Publicação só com os testes passando | [`deploy.yml`](.github/workflows/deploy.yml) |

O que ainda é de exemplo: os dados, o login e a API. Não há banco de dados nem backend em produção.

## 2. Squad

Uma pessoa dirige uma squad de agentes de IA com cinco papéis fixos. O conhecimento de domínio fica em skills. As fichas são as mesmas para agente, aluno bolsista e contratado: a squad cresce sem mudar de desenho.

| Papel | Cuida de | Só passa adiante quando |
|---|---|---|
| [Arquiteto](squad/arquiteto.md) | O desenho antes do código: onde cada coisa mora e como se desfaz | O founder aprovou o desenho |
| [Dev](squad/dev.md) | O código e o teste ao lado | Os testes e o build passam |
| [QA](squad/qa.md) | A prova de que o pedido foi entregue e o resto não mudou | Não sobrou diferença sem explicação |
| [SRE](squad/sre.md) | A publicação, as dependências, os segredos e o caminho de volta | O que saiu é o que foi aprovado |
| [Dados](squad/dados.md) | Os números: métricas, resultados-chave e conciliação | Nenhum número ficou sem fonte |

**Skills**

- [Pagamentos e PCI](squad/skills/pagamentos-pci.md): Qualquer mudança que encoste em cobrança, maquininha, Pix, repasse ou dado de cartão
- [Captação e editais](squad/skills/captacao-editais.md): Acompanhar editais, conferir enquadramento e montar proposta

**Gente de verdade**

- **Founder:** Decide produto, dinheiro e publicação. Aprova cada porta.
- **Contador e advogado:** Revisam regra legal, fiscal e contábil, com a fonte.
- **Credenciador e avaliador de segurança:** Dão a palavra final sobre PCI.
- **Alunos (bolsa ou extensão):** Entram num papel da squad com a mesma ficha, ao lado do agente. O QA continua em sessão separada.

## 3. OKRs

### Fechamento de 2026 e preparação (dezembro a janeiro)

O que precisa estar verdadeiro até a primeira porta, em 26/01/2027.

**O1. Produto apresentável.** Qualquer pessoa entende o produto em cinco minutos, em português ou em inglês.

- [ ] **KR1.** Todas as telas da demonstração nos dois idiomas, com a troca no topo. _Em andamento._
- [ ] **KR2.** Página pública para investidores, com a fonte de cada número. _A fazer._
- [ ] **KR3.** Pesquisa de marca no INPI e de domínio feita para o nome. _Depende do founder._

**O2. Squad e arquitetura.** A base está pronta para mais gente trabalhar sem quebrar o que existe.

- [x] **KR1.** 5 fichas de papel e 2 skills no repositório, guardadas por teste. _Feito._
- [x] **KR2.** Roadmap gerado de uma fonte única, em 2 idiomas e 3 saídas. _Feito._
- [ ] **KR3.** Desenho de pagamentos aprovado pelo founder e registrado. _Depende do founder._

**O3. Primeira captação encaminhada.** Há empresa, endereço e uma proposta na rua.

- [ ] **KR1.** Empresa decidida até 10/01/2027: constituir uma sociedade ou usar uma que já exista. _Depende do founder._
- [ ] **KR2.** Inscrição em 1 incubadora ou parque ligado a universidade até 20/01/2027. _A fazer._
- [ ] **KR3.** Pré-proposta do PIPE Jornada Tecnológica enviada até 26/01/2027. _A fazer._

### OKRs de 2027

Metas de partida. São revistas com os números do piloto, ao fim de cada trimestre.

**O1. Dados de verdade.** A jornada funciona de ponta a ponta com organizações reais.

- [ ] **KR1.** 5 organizações, 2 fundações e 3 empresas doadoras usando com os próprios dados até 30/06/2027. _A fazer._
- [ ] **KR2.** Banco de dados, login real e política de privacidade no ar. _A fazer._
- [ ] **KR3.** 4 indicadores medidos desde o primeiro dia: organizações ativas, projetos publicados, tempo da submissão ao match e documentos aprovados. _A fazer._

**O2. Receita.** Alguém paga, e a doação por cartão entra sem a plataforma tocar no dinheiro.

- [ ] **KR1.** Primeiro pagante, ou 3 cartas de intenção assinadas, até 30/09/2027. _A fazer._
- [ ] **KR2.** Doação por maquininha registrada de ponta a ponta no piloto, com 30 dias de conciliação sem diferença aberta. _A fazer._
- [ ] **KR3.** Cada regra da calculadora fiscal revisada por contador e advogado, com a fonte legal. _A fazer._

**O3. Dinheiro e gente para a squad.** O projeto deixa de depender de uma pessoa só.

- [ ] **KR1.** 1 subvenção contratada ou 1 aceleração concluída em 2027. _A fazer._
- [ ] **KR2.** 2 alunos em papéis da squad, por bolsa ou por extensão, até 30/06/2027. _A fazer._
- [ ] **KR3.** 10 conversas com investidores de impacto registradas, 2 delas em inglês. _A fazer._

## 4. Fases de execução e portas

### Fase 1. Fechamento e preparação: dez/2026 a jan/2027 (atual)

Produto apresentável nos dois idiomas, squad no papel e a primeira proposta encaminhada.

- Telas em português e em inglês, com troca de idioma.
- Squad, arquitetura de pagamentos e este painel.
- Decisão da empresa e inscrição em incubadora ou parque.
- Desafio técnico escrito em uma página e pré-proposta do PIPE.

| Papel | Entrega |
|---|---|
| Arquiteto | Desenho dos idiomas e dos pagamentos; desafio técnico do edital. |
| Dev | Troca de idioma e textos das telas. |
| QA | Conferência das telas nos dois idiomas. |
| SRE | Publicação dos dois idiomas; dependência com alerta de segurança. |
| Dados | Definição dos quatro indicadores do piloto. |

**Porta (26/01/2027):** O founder aprova a empresa, o edital a disputar e o desenho de pagamentos. É o dia do prazo da pré-proposta do PIPE.

### Fase 2. Fundação: fev/2027 a mar/2027

Tudo pronto para o piloto começar: gente, endereço, desenho do backend e organizações confirmadas.

- As 30 páginas restantes montadas com os blocos; página para investidores.
- Proposta completa do PIPE, se a pré-proposta for enquadrada.
- Entrada em incubadora ou parque; primeira conversa com universidade sobre alunos.
- Desenho do banco de dados, do login e da privacidade.

| Papel | Entrega |
|---|---|
| Arquiteto | Desenho do backend: banco, login, perfis e privacidade. |
| Dev | Páginas restantes nos blocos; blocos de formulário e de tabela. |
| QA | Catraca das páginas em zero; roteiro de teste do piloto. |
| SRE | Escolha de hospedagem e de banco; custo mensal estimado. |
| Dados | Modelo de dados do piloto e linha de base dos indicadores. |

**Porta (31/03/2027):** Proposta completa enviada, ou a decisão registrada de não enviar. Organizações do piloto confirmadas.

### Fase 3. Dados de verdade: abr/2027 a jun/2027

As organizações do piloto usam o produto com os próprios dados.

- Banco de dados, API em produção e login real.
- LGPD: base legal, política de privacidade e acesso por perfil.
- Revisão fiscal por contador e advogado.
- Piloto com 5 organizações, 2 fundações, 3 empresas doadoras, 2 advogados e 2 contadores.

| Papel | Entrega |
|---|---|
| Arquiteto | Revisão de segurança e de privacidade antes de entrar dado real. |
| Dev | API, login, envio de documentos. |
| QA | Jornada completa por perfil, com dado real de teste. |
| SRE | Ambientes, backup, alertas e roteiro de incidente. |
| Dados | Medição semanal dos quatro indicadores. |

**Porta (30/06/2027):** Piloto rodando com dado real e indicadores medidos. O resultado do PIPE sai a partir de junho.

### Fase 4. Receita e pagamentos: jul/2027 a set/2027

Alguém paga, e a doação por cartão é registrada sem a plataforma tocar no dinheiro.

- Teste de preço das fontes de receita previstas.
- Fluxo de documentos e contratos em PDF, com trilha de aceite.
- Módulo de pagamentos: maquininha solta no piloto, depois integrada por API do provedor.
- Lista de verificação de pagamentos cumprida.

| Papel | Entrega |
|---|---|
| Arquiteto | Interface do módulo de pagamentos e matriz de responsabilidades com o provedor. |
| Dev | Adaptador do provedor, aviso assinado, tela de cobrança e recibo. |
| QA | Roteiro no ambiente de teste do provedor, do aprovado ao contestado. |
| SRE | Segredos, log sem dado de cartão e alerta de aviso que falha. |
| Dados | Conciliação diária e métricas de doação, só em agregado. |

**Porta (30/09/2027):** Primeiro pagante ou cartas de intenção assinadas, e a lista de pagamentos cumprida.

### Fase 5. Captação e escala: out/2027 a dez/2027

Dinheiro para a squad deixar de ser de uma pessoa só.

- Sala de dados: contrato social, participação, métricas do piloto e marca.
- Rodada com anjos e fundos de impacto, em português e em inglês.
- Integrações: CNPJ e certidões, assinatura digital e sistemas contábeis.
- Primeiro papel da squad ocupado por gente contratada.

| Papel | Entrega |
|---|---|
| Arquiteto | Desenho das integrações e revisão anual da arquitetura. |
| Dev | Integrações e marca própria para fundações parceiras. |
| QA | Testes de regressão automáticos da jornada completa. |
| SRE | Custo por organização e plano de capacidade. |
| Dados | Números da sala de dados, com fonte e data. |

**Porta (17/12/2027):** Rodada fechada, subvenção contratada, ou a decisão consciente de seguir com receita própria.

## 5. Pagamentos e PCI

Para aceitar maquininha, a arquitetura certa mantém o dado do cartão e o dinheiro fora da plataforma. Assim o PCI fica com o provedor e com a organização, e a plataforma não precisa de autorização do Banco Central.

1. A maquininha é do provedor, certificada, e fala direto com ele.
2. Cada organização é a recebedora, com conta própria no provedor.
3. A plataforma só manda o valor para a maquininha e recebe "pago" ou "recusado".
4. A plataforma guarda o identificador do pagamento, nunca o número do cartão.

| Desenho | Como funciona | O dinheiro | Quando usar |
|---|---|---|---|
| A. Maquininha solta | A organização cobra na maquininha dela e lança a doação na plataforma. | Não passa pela plataforma | Para o piloto |
| B. Maquininha integrada por API | A plataforma envia a cobrança pela API do provedor e recebe a confirmação assinada. | Não passa pela plataforma | Recomendado |
| C. Plataforma recebe e repassa | O dinheiro entra na conta da plataforma, que desconta a taxa e repassa. | Passa pela plataforma | Não fazer: papel regulado pelo Banco Central |

**O que acompanhar**

- PCI DSS 4.0.1 é a versão em uso. O questionário da organização depende do terminal: mais curto com criptografia ponto a ponto validada. ([fonte](https://trustedsec.com/blog/pci-p2pe-vs-e2ee-scoping-it-out))
- Um servidor que administra a maquininha tira o comerciante do questionário curto. A integração tem de ser pela nuvem do provedor. ([fonte](https://www.pcisecuritystandards.org/faqs/1442))
- O Banco Central estuda medidas para intermediários de cartão e de Pix. Marketplaces que operam como subcredenciadores podem ser afetados. ([fonte](https://www.letsmoney.com.br/noticias/bc-medidas-intermediarios-pagamento-cartao-pix/))

Não é parecer jurídico nem avaliação de PCI. O credenciador, um avaliador de segurança e um advogado dão a palavra final. Arquitetura completa: [`Arquitetura-Pagamentos-PCI.md`](Arquitetura-Pagamentos-PCI.md).

## 6. Editais e captação

Conferido nas fontes em 14/12/2026. Prazo e regra mudam: a palavra final é do edital. O mesmo projeto serve a todos: um piloto da plataforma com organizações sociais, medido. O que muda é quem assina a proposta e o que o dinheiro paga.

### Quem assina a proposta

| Quem assina | O que acessa | Cuidado |
|---|---|---|
| **Empresa** | Subvenção e aceleração: Paraná Anjo Inovador, Tecnova, Finep e, com unidade em São Paulo, o PIPE. | Tem de ser sociedade com fins lucrativos, e alguns editais pedem que a empresa já exista meses antes do prazo. Constituir cedo. |
| **Organização social parceira** | Fundos sociais e investimento social privado: Itaipu, cooperativas de crédito, fundações. | Edital social paga o fortalecimento da gestão da organização, com a plataforma como ferramenta; não paga produto de empresa. O código segue aberto, e o acordo entre a organização e a empresa é escrito e revisto por advogado. |
| **Universidade** | Fundação Araucária, bolsas para alunos e extensão. Quem propõe é um professor. | Propriedade intelectual e publicação entram no convênio antes de começar. |
| **Pessoa física** | Incubação: a incubadora de Pato Branco seleciona pessoa física, sozinha ou em grupo. | Não recebe subvenção. É o passo anterior à empresa. |

### Pato Branco e Sudoeste do Paraná

| Edital | Quem | Onde | Quem assina | Valor | Prazo | Situação |
|---|---|---|---|---|---|---|
| **Incubadora Tecnológica de Pato Branco** | Prefeitura de Pato Branco, no Parque Tecnológico | PR | Pessoa física, Empresa | Incubação, sem aporte | Sem data | Confirmar na fonte |
| **Fundo Social da Sicredi Parque das Araucárias** | Cooperativa Sicredi que atua em Pato Branco | PR | Organização social | Em 2024, mais de R$ 750 mil no total; nos exemplos de Pato Branco, de R$ 7 mil a R$ 9 mil por projeto | Sem data | Aguardando edital |
| **Fundo Social da Cresol** | Cooperativas Cresol, com um edital por cooperativa | PR | Organização social | Em 2026, o edital de uma das cooperativas somou R$ 1,5 milhão, com pedido mínimo de R$ 1 mil | Sem data | Confirmar na fonte |

- **Incubadora Tecnológica de Pato Branco.** A página da prefeitura lista um edital de seleção em fluxo contínuo; a última chamada com data, para não residentes, fechou em 25/05/2026. Seleciona pessoa física, sozinha ou em grupo, com projeto de base tecnológica. A modalidade não residente dispensa ocupar sala, o que serve a quem mora fora. Confirmar a vaga com a incubadora. Fonte: [Prefeitura de Pato Branco](https://patobranco.pr.gov.br/licitacao/edital-de-selecao-e-chamadas-itecpb-incubadoras/), conferido em 14/12/2026.
- **Fundo Social da Sicredi Parque das Araucárias.** Para entidade da área da cooperativa. Em 2024 o cadastro de projetos foi até 15 de outubro. O valor é pequeno: paga uma etapa do piloto dentro de uma organização, não a plataforma. Fonte: [Sicredi](https://www.sicredi.com.br/coop/soma/noticias/projetos-sociais/sicredi-entrega-recursos-do-fundo-social-para-entidades-de-pato-branco/), conferido em 14/12/2026.
- **Fundo Social da Cresol.** Pede entidade com CNPJ ativo. Conferir qual cooperativa atende o município da organização parceira e quando abre o edital de 2027. Fonte: [Cresol](https://cresol.com.br/wp-content/uploads/2026/02/Edital-Fundo-Social-Cresol-Pioneira-2026-Assinado.pdf), conferido em 14/12/2026.

### Paraná

| Edital | Quem | Onde | Quem assina | Valor | Prazo | Situação |
|---|---|---|---|---|---|---|
| **Hub GovTech Paraná, 2º edital de aceleração** | Governo do Paraná, operado pelo Parque Tecnológico de São José dos Campos | PR | Empresa | Sem informação de aporte | 26/02/2027 | Aberto |
| **Acelera Oeste, inovação aberta** | Itaipu Parquetec | PR | Empresa | R$ 75 mil por startup, para até duas | 10/01/2027 | Aberto |
| **Paraná Anjo Inovador** | Secretaria da Inovação e Inteligência Artificial do Paraná | PR | Empresa | Até R$ 250 mil por startup, sem devolução | Sem data | Aguardando edital |
| **Tecnova Paraná** | Finep e Fundação Araucária | PR | Empresa | Não conferido para a nova rodada | Sem data | Aguardando edital |
| **Edital da Itaipu para organizações sociais** | Itaipu Binacional | PR | Organização social | R$ 100 milhões no edital de 2026, para o Paraná e o sul de Mato Grosso do Sul | Sem data | Aguardando edital |
| **Chamadas da Fundação Araucária** | Fundação Araucária | PR | Universidade | Varia por chamada | Sem data | Confirmar na fonte |
| **Parques e incubadoras credenciados no Separtec** | Secretaria da Ciência, Tecnologia e Ensino Superior do Paraná | PR | Parque ou incubadora | R$ 25 milhões do Programa Arandu para 489 ambientes em 64 municípios | Sem data | Aguardando edital |

- **Hub GovTech Paraná, 2º edital de aceleração.** Aberto a startups de todo o Brasil com solução para a gestão pública. O primeiro ciclo durou quatro meses, com turmas presenciais e on-line. Em 2026 o Hub fez uma jornada com seis municípios do Sudoeste, com final em Pato Branco. O encaixe possível é a prestação de contas de parcerias entre prefeituras e organizações. Fonte: [Consecti](https://consecti.org.br/hub-govtech-parana-gradua-57-startups-no-primeiro-ciclo-do-seu-programa-de-aceleracao/), conferido em 14/12/2026.
- **Acelera Oeste, inovação aberta.** Dois desafios fechados: gestão de manutenção e acompanhamento de indicadores de startups. Exige residência em Marechal Cândido Rondon durante o projeto. Só vale se um dos desafios interessar como serviço. Fonte: [TI Inside](https://tiinside.com.br/11/12/2026/edital-do-itaipu-parquetec-oferece-ate-r-75-mil-para-startups-desenvolverem-solucoes-tecnologicas-no-oeste-do-parana/), conferido em 14/12/2026.
- **Paraná Anjo Inovador.** A terceira edição saiu em maio de 2026 e o resultado, com 40 startups, em 26/11/2026. A quarta ainda não tem data. Só para startup do Paraná. A primeira edição aprovou projetos de Pato Branco, Francisco Beltrão e Dois Vizinhos. Fonte: [Diário do Sudoeste](https://diariodosudoeste.com.br/parana-anjo-inovador-seleciona-40-startups-em-nova-edicao/), conferido em 14/12/2026.
- **Tecnova Paraná.** A rodada nacional saiu em junho de 2026; o edital do Paraná ainda não tem data. Na edição anterior, a empresa precisava ter sede no Paraná, faturar até R$ 16 milhões e estar registrada nove meses antes do prazo. É o motivo para constituir a empresa cedo. Fonte: [Fundação CERTI](https://insights.certi.org.br/tecnova-parana/), conferido em 14/12/2026.
- **Edital da Itaipu para organizações sociais.** O edital de 2026 recebeu propostas até 20 de fevereiro. Não há data para 2027: olhar em janeiro. Organização contemplada no edital anterior ficou de fora da chamada seguinte. Fonte: [Revista Especiais](https://revistaespeciais.com.br/noticia/5813/itaipu-abre-novo-edital-para-apoiar-projetos-de-organizacoes-sociais), conferido em 14/12/2026.
- **Chamadas da Fundação Araucária.** Quem propõe precisa ter vínculo de emprego com instituição de ensino ou pesquisa sem fins lucrativos do Paraná. O caminho é um professor parceiro. Em dezembro de 2026 a página não listava chamada aberta para startups nem para organizações sociais. Fonte: [Fundação Araucária](https://www.fappr.pr.gov.br/Programas-Abertos), conferido em 14/12/2026.
- **Parques e incubadoras credenciados no Separtec.** O dinheiro vai para os parques e incubadoras, não para a empresa. É o sinal para perguntar ao parque da região pelo edital de incubação ou residência de 2027 e pelas bolsas para alunos. Fonte: [Brasil Inovador](https://brasilinovador.com.br/parana-celebra-uma-decada-de-separtec-e-anuncia-aporte-de-r-25-mi-para-ambientes-de-inovacao/), conferido em 14/12/2026.

### Nacionais

| Edital | Quem | Onde | Quem assina | Valor | Prazo | Situação |
|---|---|---|---|---|---|---|
| **COOPERAMAIS Brasil Tecnologias, Empresas** | Finep e MCTI | Nacional | Empresa | Não conferido | 30/04/2027 | Aberto |
| **Pequenos negócios e startups em unidade EMBRAPII** | EMBRAPII e Sebrae | Nacional | Empresa | EMBRAPII entra com até 50% do projeto; o Sebrae cobre até 70% da parte da empresa | Sem data | Fluxo contínuo |
| **Programa de Apoio a Projetos Sociais** | Fundação Salvador Arena | Nacional | Organização social | Até R$ 380 mil por projeto, na edição de 2027 | Sem data | Aguardando edital |
| **Edital Impactarte** | Instituto Impactarte | Nacional | Organização social | Não conferido | Sem data | Confirmar na fonte |
| **BNDES Garagem, Negócios de Impacto** | BNDES, com execução do Quintessa | Nacional | Empresa | Aceleração | Sem data | Aguardando edital |
| **AWS Activate, Google for Startups e Microsoft for Startups** | Fornecedores de nuvem | Nacional | Empresa | Créditos de uso, não dinheiro | Sem data | Fluxo contínuo |

- **COOPERAMAIS Brasil Tecnologias, Empresas.** Aberto até 30/04/2027. O enquadramento do projeto ainda não foi conferido no edital. Fonte: [Atlas do Fomento](https://www.atlasdofomento.com.br/editais-abertos), conferido em 14/12/2026.
- **Pequenos negócios e startups em unidade EMBRAPII.** O projeto é executado por uma unidade credenciada, em geral um laboratório de universidade, com pesquisadores e alunos. O dinheiro fica na unidade; a empresa não recebe repasse. Vale para empresa com atividade de tecnologia da informação. Percentuais de notícias de 2023: conferir com a unidade. Fonte: [Agência Sebrae](https://agenciasebrae.com.br/inovacao-e-tecnologia/sebrae-e-embrapii-garantem-r-116-milhoes-para-pequenas-empresas-e-startups-desenvolverem-projetos-de-inovacao), conferido em 14/12/2026.
- **Programa de Apoio a Projetos Sociais.** Para organizações de todo o país, em assistência social, educação, saúde e acesso a direitos. A edição de 2027 recebeu inscrições de 15/06 a 13/07/2026 e teve 671 propostas. Se o calendário se repetir, a próxima abre em junho de 2027. Fonte: [Fundação Salvador Arena](https://www.papsfsa.com.br/), conferido em 14/12/2026.
- **Edital Impactarte.** Fluxo contínuo ao longo de 2026, para apoios em 2026 e 2027. Conferir se segue aberto em 2027. Fonte: [Capta, da ABCR](https://capta.org.br/fontes-de-financiamento/oportunidades/), conferido em 14/12/2026.
- **BNDES Garagem, Negócios de Impacto.** O ciclo 3 de 2026 já recebeu inscrições. Acompanhar a abertura do próximo ciclo. Fonte: [Atlas do Fomento](https://www.atlasdofomento.com.br/editais-abertos), conferido em 14/12/2026.
- **AWS Activate, Google for Startups e Microsoft for Startups.** Para o banco de dados e a hospedagem da fase de dados de verdade. Elegibilidade a conferir em cada programa; a escolha de nuvem não pode prender o produto a um fornecedor. Fonte: [Atlas do Fomento](https://www.atlasdofomento.com.br/editais-abertos), conferido em 14/12/2026.

### São Paulo

| Edital | Quem | Onde | Quem assina | Valor | Prazo | Situação |
|---|---|---|---|---|---|---|
| **PIPE Jornada Tecnológica, 2ª rodada** | FAPESP | SP | Empresa | Até R$ 500 mil por projeto | 26/01/2027 (pré-proposta) e 29/03/2027 (proposta completa) | Aberto |
| **PIPE Fase 1** | FAPESP | SP | Empresa | Até R$ 300 mil, em até 9 meses | Sem data | Fluxo contínuo |
| **Tecnova São Paulo** | Finep e FAPESP | SP | Empresa | Na última edição paulista, de R$ 470 mil a R$ 702 mil por empresa, com contrapartida de 2,5% a 10% | Sem data | Aguardando edital |
| **Incubadora USP/IPEN, 5ª chamada do Programa DNA** | Cietec, com a FIESP | SP | Empresa, Pessoa física | Incubação, sem aporte | 20/01/2027 | Aberto |
| **Parque Tecnológico Santana de Parnaíba** | Prefeitura, com gestão do Parque Tecnológico de São José dos Campos | SP | Pessoa física, Empresa | 20 vagas de incubação gratuita e 10 de residência paga; sem aporte | 16/12/2026 | Fecha nesta semana |
| **Vai Tec** | Ade Sampa, Prefeitura de São Paulo | SP | Pessoa física, Empresa | Na 11ª edição, de 2026: R$ 52 mil e seis meses de aceleração para 25 negócios | Sem data | Aguardando edital |

- **PIPE Jornada Tecnológica, 2ª rodada.** Todas as áreas. Empresa com fins lucrativos, até 250 empregados, com sede ou unidade de pesquisa no estado de São Paulo e endereço físico. MEI e empresário individual não entram; empresa ainda a constituir é aceita. O responsável é sócio e mora em SP. Quem detém o conhecimento técnico dedica pelo menos 24 horas por semana. Resultado a partir de junho de 2027. Fonte: [Alora Tecnologia](https://aloratecnologia.com.br/pipe-jornada-tecnologica-2a-rodada), conferido em 14/12/2026.
- **PIPE Fase 1.** Mesmas exigências de empresa, sem data de corte. É a alternativa se o prazo de janeiro não der. Paga pesquisa com incerteza técnica, não a construção do produto. Fonte: [FAPESP](https://fapesp.br/pipe/normas/), conferido em 14/12/2026.
- **Tecnova São Paulo.** Rodada nacional lançada em junho de 2026 para empresas com faturamento de até R$ 16 milhões. O edital paulista ainda não tem data. Fonte: [Dino, no Terra (conteúdo comercial)](https://www.terra.com.br/noticias/governo-libera-r-33-bilhoes-a-fundo-perdido-para-empresas,a5977e47165d47991061bbaac910c4bcqt8kbz6d.html), conferido em 14/12/2026.
- **Incubadora USP/IPEN, 5ª chamada do Programa DNA.** Sem limite de vagas, para projetos e empresas nascentes de base científica e tecnológica. Há também um edital de fluxo contínuo, para residentes e não residentes. Dá endereço na Cidade Universitária e acesso a alunos. Fonte: [Nidde Digital](https://niddedigital.com/incubadora-usp-ipen-abre-chamada-para-apoiar-novas-deep-techs-inscricoes-ate-20-de-janeiro/), conferido em 14/12/2026.
- **Parque Tecnológico Santana de Parnaíba.** A incubação não pede CNPJ e dura seis meses. Resultado em 25/02/2027 e início em 08/03/2027. Fonte: [Visão Oeste](https://visaooeste.com.br/parque-tecnologico-santana-de-parnaiba-abre-edital-com-ate-30-vagas-para-startups/), conferido em 14/12/2026.
- **Vai Tec.** As duas últimas edições abriram inscrição em janeiro. O programa pede dupla de empreendedores e é voltado a jovens de baixa renda da cidade: conferir se o perfil se enquadra antes de contar com ele. Fonte: [Prefeitura de São Paulo](https://prefeitura.sp.gov.br/w/prefeitura-abre-inscri%C3%A7%C3%B5es-para-programa-de-acelera%C3%A7%C3%A3o-que-destina-r-52-mil-e-suporte-t%C3%A9cnico-a-neg%C3%B3cios-de-tecnologia), conferido em 14/12/2026.

### Três formas de ter alunos no projeto

1. **Bolsa dentro de um projeto de fomento.** Em São Paulo, um projeto PIPE pode pedir bolsas de Treinamento Técnico: o nível TT-1 é para aluno de graduação, com 15 horas por semana, sem vínculo de emprego; o TT-3 é para graduado. No Paraná, a Fundação Araucária paga bolsas por meio de universidades e parques, e o edital do Centelha 3 do estado prevê até R$ 50 mil em bolsas. Fonte: [FAPESP, bolsas TT](https://fapesp.br/bolsas/tt).
2. **Projeto executado por laboratório de universidade.** Pelo modelo EMBRAPII com o Sebrae, a unidade credenciada executa a pesquisa com a equipe e os alunos dela, e a empresa paga uma parte pequena. Fonte: [Agência Sebrae](https://agenciasebrae.com.br/inovacao-e-tecnologia/sebrae-e-embrapii-garantem-r-116-milhoes-para-pequenas-empresas-e-startups-desenvolverem-projetos-de-inovacao).
3. **Extensão universitária.** Os cursos de graduação têm de cumprir ao menos 10% da carga horária em extensão (Resolução CNE/CES nº 7/2018). Um projeto em que alunos ajudam organizações sociais a pôr a casa em ordem com a plataforma serve à universidade, à organização e ao piloto. Não traz dinheiro; traz gente e uso real. A conversa é com a pró-reitoria de extensão.

Ordem sugerida: primeiro a incubadora ou o parque, que dá endereço, rede e a porta de entrada para os alunos; depois o edital. No Paraná, o ponto de partida é a incubadora de Pato Branco. Em São Paulo, o endereço físico é exigência do PIPE, e a taxa de incubação pode ser paga com a parcela de infraestrutura do próprio projeto.

**Onde procurar toda semana:** [Atlas do Fomento](https://www.atlasdofomento.com.br/editais-abertos) e [Capitaai, para startups](https://capitaai.com.br/editais-abertos/para-startup) e [Capitaai, para organizações sociais](https://capitaai.com.br/editais-abertos/para-ong) e [Capta, da ABCR](https://capta.org.br/fontes-de-financiamento/oportunidades/).

## 7. Eventos para fazer rede

Onde encontrar quem decide: o ecossistema do Sudoeste do Paraná, as prefeituras, quem cuida de organizações sociais e quem as financia. Datas conferidas em 14/12/2026; evento sem data anunciada aparece pelo mês da última edição.

| Quando | Evento | Onde | Por que ir |
|---|---|---|---|
| 01 a 05/02/2027 | **Show Rural Coopavel** | Cascavel, PR | A feira das cooperativas do Oeste, com 430 mil visitantes em 2026. É onde estão as cooperativas de crédito que mantêm fundos sociais. ([fonte](https://inovasimples.com.br/materia/evento-show-rural-coopavel-2027)) |
| mar/2027, data não anunciada | **Startup Day do Sebrae** | Pato Branco e Realeza, PR | O encontro de startups do Sudoeste. Em 2026 foi em 17 e 21 de março e reuniu mais de 120 pessoas de várias cidades da região. ([fonte](https://jornaldebeltrao.com.br/geral/pato-branco-e-realeza-sediam-evento-de-empreendedorismo-e-inovacao/)) |
| 17 a 19/03/2027 | **Smart City Expo Curitiba** | Curitiba, PR | Prefeituras e fornecedores de tecnologia para governo: o público do encaixe com prestação de contas de parcerias. ([fonte](https://smartcityexpocuritiba.com/)) |
| 13 a 16/04/2027 | **FIFE, Fórum Interamericano de Filantropia Estratégica** | Gramado, RS | O principal encontro de gestão do terceiro setor, com cerca de 2 mil gestores de organizações: o cliente do produto. ([fonte](https://fife.org.br/)) |
| 08 a 10/06/2027 | **Congresso GIFE** | Salvador, BA | Institutos, fundações e empresas que financiam o setor: quem paga pela transparência. ([fonte](https://gife.org.br/14-congresso-gife-2027-salvador-ba-inscricoes-abertas/)) |
| 28 a 29/06/2027 | **Festival ABCR** | São Paulo, SP | Captadores de recursos de organizações de todo o país. Inscrição de R$ 800 a R$ 880 na pré-venda. Outra fonte fala em 26 a 29 de junho: conferir. ([fonte](https://relacionamento.captadores.org.br/inscreva-se-no-festival-abcr-2027)) |
| 16 a 22/10/2027 | **Semana de Inovação do Paraná** | Paraná, com eventos no interior | Semana anual do governo do estado, pela regra de 16 a 22 de outubro. Em 2026 foi adiada para novembro por causa da eleição. ([fonte](https://www.semanadeinovacao.pr.gov.br/)) |
| nov/2027, data não anunciada | **Inventum** | Pato Branco, PR | A feira de ciência, tecnologia e inovação da cidade. Em 2026 foi de 4 a 8 de novembro, com entrada gratuita, prêmio de inovação e a final regional da jornada do Hub GovTech. É onde está todo o ecossistema do Sudoeste. ([fonte](https://inventum.org.br/)) |

### Com quem falar primeiro no Sudoeste

- Secretaria de Ciência, Tecnologia e Inovação de Pato Branco: cuida da incubadora, do parque tecnológico e da Inventum.
- UTFPR de Pato Branco: alunos, professores para propor à Fundação Araucária e extensão.
- Sebrae do Paraná na região: Startup Day e o sistema regional de inovação.
- Hub GovTech Paraná: já trabalha com seis municípios do Sudoeste.
- Cooperativas de crédito da região: fundos sociais para as organizações parceiras.

## 8. Orçamento

Nenhum valor desta seção é cotação. Os tetos vêm dos editais. As linhas de custo estão como "a cotar" de propósito: entram com orçamento real antes de qualquer proposta.

| Fonte | Teto por fonte |
|---|---|
| PIPE Jornada Tecnológica | até R$ 500 mil |
| PIPE Fase 1 | até R$ 300 mil |
| Tecnova (última edição paulista) | R$ 470 mil a R$ 702 mil, com contrapartida |
| Acelera Oeste | R$ 75 mil |
| Vai Tec (edição de 2026) | R$ 52 mil |

| Linha de custo | Fase | Papel | Valor | Quem pode pagar |
|---|---|---|---|---|
| Constituição da empresa e contabilidade mensal | 1 | Founder | A cotar | Recurso próprio |
| Pesquisa e registro de marca; domínio | 1 | Founder | A cotar | Recurso próprio |
| Assinaturas de IA da squad | 1 | Dev | A cotar | Recurso próprio; depois, custeio de edital |
| Taxa de incubação ou residência | 2 | Founder | A cotar | Parcela de infraestrutura do PIPE |
| Bolsas de alunos e de graduados | 3 | Dev | A cotar | Bolsas TT do PIPE; bolsas da Fundação Araucária |
| Banco de dados, hospedagem, e-mail e monitoramento | 3 | SRE | A cotar | Créditos de nuvem; custeio de edital |
| Revisão fiscal, jurídica e de privacidade | 3 | Dados | A cotar | Serviços de terceiros em edital |
| Parecer de meios de pagamento e de PCI | 4 | Arquiteto | A cotar | Receita ou rodada |
| Maquininhas e taxas do provedor no piloto | 4 | SRE | A cotar | Organização recebedora |
| Dedicação do founder | 3 | Founder | A cotar | Bolsa de Pesquisa em Pequena Empresa do PIPE, que exige dedicação exclusiva |
| Primeiro papel ocupado por gente contratada | 5 | Founder | A cotar | Rodada |

## 9. Próximos passos

### Esperando decisão do founder

| Ação | Dono | Situação |
|---|---|---|
| Publicar esta entrega na main | Founder | Pendente |
| Empresa: constituir uma sociedade, ou usar uma que já exista, para disputar edital | Founder | Pendente |
| Escolher onde o projeto se instala: incubadora de Pato Branco, incubadora ou parque em São Paulo, ou os dois | Founder | Pendente |
| Escolher a organização social do Sudoeste que assina o projeto social, se esse for o caminho | Founder | Pendente |
| Escolher o edital alvo: PIPE Jornada Tecnológica, com prazo em janeiro, ou PIPE Fase 1, sem prazo | Founder | Pendente |
| Aprovar o desenho de pagamentos e a via da taxa: cobrança separada ou repasse dividido no provedor | Founder | Pendente |
| Revisar a carta do founder e os textos da identidade, que foram ao ar como rascunho | Founder | Pendente |

### Ações imediatas (dezembro e janeiro)

| Ação | Dono | Prazo |
|---|---|---|
| Decidir se vale a inscrição no Parque Tecnológico Santana de Parnaíba | Founder | 16/12/2026 |
| Escrever o desafio técnico em uma página: a pergunta, o risco e como saber se deu certo | Arquiteto | 05/01/2027 |
| Falar com a incubadora de Pato Branco sobre vaga para não residente | Founder | 15/01/2027 |
| Inscrição na Incubadora USP/IPEN | Founder | 20/01/2027 |
| Olhar se a Itaipu abriu o edital de 2027 para organizações sociais | Dados | 20/01/2027 |
| Pedir o cadastro da empresa na FAPESP, que precisa de dois dias úteis de antecedência | Founder | 21/01/2027 |
| Pré-proposta do PIPE Jornada Tecnológica | Founder | 26/01/2027 |
| Atualizar a dependência com alerta de segurança | SRE | 15/01/2027 |
| Conferir os editais toda semana e atualizar este painel | Dados | Toda semana |

### Ações de 2027

| Ação | Dono | Prazo |
|---|---|---|
| Inscrição na aceleração do Hub GovTech Paraná, se o encaixe com prefeituras fizer sentido | Founder | 26/02/2027 |
| Conversa com a pró-reitoria de extensão de uma universidade em São Paulo e de uma no Paraná | Founder | 15/03/2027 |
| Proposta completa do PIPE, se enquadrada | Founder | 29/03/2027 |
| Porta da fase de fundação | Founder | 31/03/2027 |
| Piloto com dado real | Dev | 30/06/2027 |
| Primeira doação por maquininha conciliada | Dados | 30/09/2027 |
| Sala de dados e rodada | Founder | 17/12/2027 |

## 10. O que pode mudar este plano

| Se acontecer | O que muda |
|---|---|
| O edital exigir dedicação ou tipo de empresa que hoje não existe | Troca do edital alvo para o PIPE Fase 1, sem prazo, ou espera pelo Tecnova |
| A revisão fiscal reprovar a estimativa de incentivo | A fase de dados de verdade atrasa até a regra ser corrigida |
| O nome não puder ser registrado | Troca de nome, que no código é uma linha |
| O piloto mostrar que quem paga é a empresa, e não a organização | A fase de receita começa pela assinatura da empresa patrocinadora |
| O Banco Central mudar a regra dos intermediários de pagamento | O desenho sem dinheiro na plataforma continua valendo; revisa-se a via do repasse dividido |
| Entrar subvenção ou aluno antes do piloto | A fase de dados de verdade começa antes de a fundação terminar |

## 11. Decisões que são do founder

- A empresa: quando constituir, com que tipo e em que cidade.
- O edital a disputar e a dedicação de horas que ele exige.
- Quem assina cada proposta: a empresa, uma organização social parceira ou uma universidade.
- A incubadora ou o parque, em São Paulo e no Paraná.
- Quais organizações entram no piloto.
- O provedor de pagamento e a via da taxa.
- O valor e o formato da rodada.
- Qual papel da squad vira gente primeiro.
