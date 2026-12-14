# Roadmap

**Português** | [English](ROADMAP.en.md)

Para onde a SinergIA vai, e em que ordem.

Cada fase tem uma condição de saída: só passo para a seguinte quando ela é verdade. Não há datas fixas, porque hoje o projeto é de uma pessoa só. O que há é ordem e critério. A referência de prazo é a do plano original: de 6 a 9 meses de trabalho financiado para chegar a um piloto validado.

## Onde estamos (dezembro de 2026)

| Feito | Como conferir |
|---|---|
| MVP de demonstração no ar: 37 páginas, 21 funções, 6 perfis | [Demonstração](https://wesleyzilva.github.io/ONGanizator/) |
| Regras de negócio em um lugar só, com teste: match, maturidade, selos, estimativa fiscal | `npm test` |
| Produto que roda com a IA desligada | [`Arquitetura-IA-Independencia.md`](Arquitetura-IA-Independencia.md) |
| Nome, tema, módulos e blocos de página em um lugar só | [`Arquitetura-Design.md`](Arquitetura-Design.md) |
| Publicação só com os testes passando | [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) |

O que ainda é de exemplo: os dados, o login e a API. Não há banco de dados nem backend em produção.

## Fase 1. Produto apresentável

Não depende de investimento. Objetivo: qualquer pessoa entende o produto em cinco minutos, em português ou em inglês.

- Produto nos dois idiomas, começando pela tela de entrada, pelo menu e pelo painel.
- Página pública para investidores: a história, os números com fonte e o pedido.
- As 30 páginas restantes montadas com os blocos, e os blocos de formulário e de tabela.
- Cores de estado e ícones seguindo o tema; textos das telas revisados.
- Favicon, imagem de prévia do link e endereço próprio.
- Pesquisa de marca no INPI e de domínio para o nome.

**Saída:** a demonstração roda inteira nos dois idiomas, e o nome está protegido ou foi trocado.

## Fase 2. Dados de verdade

Objetivo: a jornada funciona de ponta a ponta com organizações reais.

- Banco de dados, API em produção e login real.
- LGPD: base legal, política de privacidade e acesso por perfil.
- Revisão da parte fiscal por contador e advogado, com a fonte legal de cada regra.
- Empresa constituída, para contratar, receber e captar.
- Piloto com o grupo planejado em julho de 2026: 5 organizações, 2 fundações, 3 empresas doadoras, 2 advogados e 2 contadores.
- Medição desde o primeiro dia: organizações ativas, projetos publicados, tempo da submissão ao match e documentos aprovados.

**Saída:** as organizações do piloto usam o produto com os próprios dados, e os indicadores são medidos.

## Fase 3. Receita

Objetivo: alguém paga.

- Teste de preço das quatro fontes previstas: assinatura por organização, assinatura para a empresa patrocinadora, taxa de sucesso na captação e licença para institutos e fundações.
- Fluxo de documentos: envio seguro, versões, validade e lista de exigências por mecanismo legal.
- Contratos e propostas em PDF, com trilha de aceite.

**Saída:** primeiros clientes pagantes ou cartas de intenção assinadas.

## Fase 4. Captação

Objetivo: dinheiro para o projeto deixar de ser de uma pessoa só.

- Sala de dados: contrato social, tabela de participação, métricas do piloto e pesquisa de marca.
- Material em português e em inglês: README, este roadmap, uma página, apresentação e demonstração.
- Ordem de abordagem: aceleradoras de impacto e subvenção pública primeiro, redes de anjos com tese de impacto depois, fundos de impacto por último.

**Saída:** rodada fechada, ou a decisão consciente de seguir com receita própria.

## Fase 5. Escala

- Integrações: CNPJ e certidões, pagamentos, assinatura digital e sistemas contábeis.
- IA como apoio, nunca como fonte de verdade: classificar documento, sugerir mecanismo legal e resumir evidências.
- Rede de profissionais: contadores e advogados atendendo organizações pela plataforma.
- Marca própria para fundações e redes parceiras.

## O que pode mudar este plano

| Se acontecer | O que muda |
|---|---|
| A revisão fiscal reprovar a estimativa de incentivo | A Fase 2 atrasa até a regra ser corrigida |
| O nome não puder ser registrado | Troca de nome, que no código é uma linha |
| O piloto mostrar que quem paga é a empresa, e não a organização | A Fase 3 começa pela assinatura da empresa patrocinadora |
| Entrar subvenção ou aceleração antes do piloto | A Fase 2 começa antes de a Fase 1 terminar |

## Decisões que são do founder

- A ordem entre o piloto e a constituição da empresa.
- O valor e o formato da rodada.
- Quais organizações entram no piloto.
