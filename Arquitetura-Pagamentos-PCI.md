# Pagamentos e PCI

O que a plataforma precisa para uma organização receber doação na maquininha de cartão e isso aparecer aqui, sem a plataforma virar alvo de auditoria de cartão nem instituição de pagamento.

Escrito em 14/12/2026. Não é parecer jurídico nem avaliação de PCI: quem dá a palavra final está na seção 9.

## 1. Resposta curta

A arquitetura certa é a que mantém o dado do cartão e o dinheiro **fora** da plataforma:

1. A maquininha é do provedor de pagamento, certificada, e fala direto com ele.
2. Cada organização é a recebedora, com conta própria no provedor. O dinheiro nunca passa por conta da plataforma.
3. A plataforma só manda o valor para a maquininha e recebe de volta "pago" ou "recusado".
4. A plataforma guarda o identificador do pagamento, nunca o número do cartão.

Com isso, o trabalho de PCI fica quase todo com o provedor e com a organização (um questionário curto por ano), e a plataforma não precisa de autorização do Banco Central.

## 2. O que é o PCI DSS, em duas linhas

É o padrão de segurança das bandeiras para quem armazena, processa ou transmite dado de cartão. A versão em uso é a 4.0.1; o questionário de autoavaliação para maquininha ligada por rede (SAQ B-IP) dessa versão foi publicado em outubro de 2024 ([formulário](https://www.umsystem.edu/sites/default/files/media/fa/treasurer/PCI-DSS-v4-0-1-SAQ-B-IP.docx)).

O tamanho da obrigação depende de **como** o cartão é capturado, não do setor nem do porte. Por isso a decisão de arquitetura vem antes de qualquer checklist.

## 3. Três desenhos, e qual escolher

| | A. Maquininha solta | B. Maquininha integrada por API | C. Plataforma recebe e repassa |
|---|---|---|---|
| Como funciona | A organização cobra na maquininha dela e lança a doação na plataforma à mão ou por relatório | A plataforma envia a cobrança para a maquininha pela API do provedor e recebe a confirmação | O dinheiro entra na conta da plataforma, que desconta a taxa e repassa |
| Dado de cartão na plataforma | Nenhum | Nenhum | Nenhum, se a captura for do provedor |
| Dinheiro na plataforma | Não | Não | **Sim** |
| PCI da plataforma | Fora do fluxo | Fora do fluxo do cartão; confirmar com o credenciador | Prestadora de serviço de pagamento |
| Banco Central | Nada a fazer | Nada a fazer, se o repasse for todo do provedor | Papel regulado (subcredenciador) |
| Esforço | Baixo | Médio | Alto, e muda a natureza da empresa |
| Quando | Piloto | **Recomendado** | Não fazer |

O desenho B é o alvo. O A serve para o piloto começar sem esperar integração. O C fica de fora: operar como recebedora única pede licença própria de instituição de pagamento ou operar sob a licença de um parceiro regulado ([Celcoin](https://celcoin.com.br/articles/split-pagamento-fintechs-marketplaces/)), e a dispensa de autorização por volume acabou em setembro de 2025, com a Resolução BCB 494/2025 ([Celcoin](https://celcoin.com.br/articles/split-de-pagamento-para-fintechs/)). As duas fontes são de fornecedor: confirmar na norma com advogado.

## 4. O desenho B por dentro

```
 Doador
   │ cartão (chip, aproximação)
   ▼
 Maquininha do provedor ──── dado do cartão cifrado ────▶ Provedor de pagamento
 (terminal certificado)                                   (instituição autorizada)
   ▲                                                        │           │
   │ 2. cobrança aparece na tela                            │           │ liquidação
   │                                                        │           ▼
   └──────────── 1. cria a cobrança (valor, referência) ────┤     Conta da organização
                                                            │
                 3. aviso assinado: pago, recusado, estornado
                                                            ▼
                                        Módulo de pagamentos da plataforma (API)
                                          │
                                          ├─▶ doação e pagamento no banco de dados
                                          ├─▶ recibo para o doador
                                          └─▶ conciliação diária com o extrato do provedor
```

O que já existe no mercado para o passo 1: no Mercado Pago, por exemplo, o sistema cria a ordem pela API, o terminal Point carrega a ordem sozinho e o comprador paga ([documentação](https://www.mercadopago.com.br/developers/pt/docs/mp-point/overview)). É um exemplo de como funciona, não uma escolha de fornecedor: a escolha é decisão do founder, depois de comparar taxa, repasse dividido e suporte a organizações sem fins lucrativos.

### O módulo de pagamentos

- Mora na API (`apps/api`), isolado: nenhuma tela fala com o provedor.
- Uma interface única, com o provedor escolhido por configuração. Trocar de provedor é trocar um adaptador, igual à regra de IA do projeto.
- Desligado por padrão. A plataforma funciona sem ele (desenho A).
- Toda cobrança leva uma referência própria, e o aviso do provedor é aceito só com assinatura válida e uma única vez (o mesmo aviso repetido não gera duas doações).
- Conciliação diária: o que o provedor liquidou contra o que a plataforma registrou. Diferença vira alerta, não ajuste automático.

## 5. O que a plataforma guarda

| Guarda | Nunca guarda, registra em log nem transmite |
|---|---|
| Identificador do pagamento no provedor | Número completo do cartão |
| Valor, data, situação, parcelas | Código de segurança |
| Bandeira e, no máximo, os quatro últimos dígitos | Dados da trilha ou do chip |
| Código de autorização | Senha |
| Referência da doação e do projeto | Foto ou cópia do cartão |

Se um dia aparecer número de cartão em campo de texto, anexo, log ou mensagem de suporte, é incidente: apagar, registrar e avisar.

Pix não é cartão e fica fora do PCI. Continua valendo a regra de não segurar o dinheiro.

## 6. Quem cumpre o quê no PCI

**Provedor.** Carrega a maior parte: terminal certificado, criptografia e processamento. A plataforma pede o atestado de conformidade dele todo ano e guarda.

**Organização (a recebedora).** Responde um questionário de autoavaliação por ano, pedido pelo credenciador. Qual questionário depende do terminal:

- Com solução de criptografia ponto a ponto validada e listada (P2PE), o questionário tem 15 requisitos aplicáveis, mais 6 condicionais ([TrustedSec](https://trustedsec.com/blog/pci-p2pe-vs-e2ee-scoping-it-out)).
- Com terminal ligado por rede que não seja P2PE validado, vale o SAQ B-IP: 37 requisitos, mais 15 para registros em papel, e exige isolar as maquininhas dos outros sistemas da rede ([TrustedSec](https://trustedsec.com/blog/pci-p2pe-vs-e2ee-scoping-it-out)). Só vale para terminais autônomos aprovados e listados no site do conselho do PCI ([SecurityMetrics](https://www.securitymetrics.com/blog/performing-an-saq-b-ip-version-40-self-assessment)).
- Maquininha por rede celular ou sem fio pode se enquadrar no B-IP se for aprovada e cumprir os demais critérios, e o próprio conselho manda confirmar com o credenciador ([FAQ 1313](https://www.pcisecuritystandards.org/faqs/1313/)).

**Plataforma.** O objetivo é ficar fora do fluxo do cartão. Dois cuidados:

- Um servidor que **administra** a maquininha tira o comerciante do critério do SAQ B-IP ([FAQ 1442](https://www.pcisecuritystandards.org/faqs/1442)). A integração tem de ser por API do provedor, da nuvem dele para o terminal dele. Antes de contratar, perguntar por escrito ao credenciador qual questionário a organização responde com a integração ligada.
- Manter a lista de provedores, o contrato, o atestado anual e uma matriz de quem responde por cada requisito.

A plataforma pode ajudar a organização a cumprir a parte dela: lembrete anual do questionário, guia de cuidado com a maquininha (conferir lacre e número de série, não aceitar troca de aparelho sem aviso do provedor) e registro de quem opera.

## 7. Banco Central: quem pode segurar o dinheiro

- Quem habilita recebedores a aceitar cartão sem ser credor na liquidação é subcredenciador, figura definida pela regulação de arranjos de pagamento (hoje a Resolução BCB 150/2021) ([Celcoin](https://celcoin.com.br/articles/split-pagamento-fintechs-marketplaces/)). No mercado internacional o nome é facilitador de pagamento, e a base é a Lei 12.865/2013 ([TKI](https://tkitecnologia.io/blog/o-que-e-subadquirente/)).
- Repasse dividido (split) orquestrado por um provedor autorizado é permitido quando o dinheiro vai inteiro e direto para os recebedores finais; antes de assinar, conferir no cadastro público do Banco Central se o provedor tem licença ativa ([Konta+](https://kontamais.com/blog/split-de-pagamento-marketplace-comparativo)).
- O Banco Central estuda medidas para intermediários de cartão e de Pix, e marketplaces que operam como subcredenciadores podem ser afetados ([Let's Money, sobre apuração do JOTA](https://www.letsmoney.com.br/noticias/bc-medidas-intermediarios-pagamento-cartao-pix/), novembro de 2026). É assunto para acompanhar.

Consequência para o modelo de receita: a taxa da plataforma sai por uma de duas vias, e nenhuma delas passa por conta da plataforma.

1. **Cobrança separada** (assinatura ou fatura para a organização). É a mais simples e não depende de split.
2. **Regra de split no provedor**: ele divide na liquidação e paga a parte da plataforma direto.

## 8. O que cada papel da squad faz

| Papel | Na preparação | Em operação |
|---|---|---|
| Arquiteto | Decisão do desenho no RAID log; interface do módulo; matriz de responsabilidades com o provedor | Revisão anual do desenho e do provedor |
| Dev | Adaptador do provedor, aviso assinado e idempotente, tela de cobrança e de recibo | Correções; nenhum campo livre perto de pagamento |
| QA | Roteiro no ambiente de teste do provedor: aprovado, recusado, cancelado, estornado, contestado, sem resposta, aviso repetido | Repetir o roteiro a cada mudança no módulo |
| SRE | Segredos fora do repositório, log sem dado de cartão, alerta de aviso que falha, roteiro de incidente | Renovar chaves; acompanhar o atestado do provedor |
| Dados | Modelo de doação e pagamento; conciliação diária | Diferença de conciliação e métricas de doação, só em agregado |
| Skill `pagamentos-pci` | Lista de verificação antes de ligar | Lista anual e pasta de evidências |

## 9. O que depende de gente habilitada

| Assunto | Quem responde |
|---|---|
| Qual questionário de PCI a organização responde com a integração ligada | O credenciador; em caso de dúvida, um avaliador de segurança qualificado |
| Se o desenho escolhido dispensa autorização do Banco Central | Advogado de meios de pagamento |
| Recibo de doação, doação incentivada e imposto sobre a taxa da plataforma | Contador e advogado |
| Contestação de compra e fraude: quem arca | Contrato com o provedor, revisto por advogado |
| Dados do doador: base legal, guarda e descarte (LGPD) | Advogado ou encarregado de dados |

## 10. Antes de ligar

- [ ] Decisão do desenho B registrada no RAID log, com o provedor escolhido pelo founder.
- [ ] Resposta escrita do credenciador sobre o questionário de PCI aplicável.
- [ ] Parecer do advogado sobre Banco Central e sobre o recibo de doação.
- [ ] Atestado de conformidade do provedor guardado, com data de validade.
- [ ] Matriz de responsabilidades assinada no contrato.
- [ ] Busca no banco de dados e nos logs por sequência de 13 a 19 dígitos: nenhuma.
- [ ] Roteiro de QA cumprido no ambiente de teste do provedor.
- [ ] Conciliação diária rodando por 30 dias no piloto, sem diferença aberta.
- [ ] Roteiro de incidente testado: revogar chave, desligar o módulo, voltar ao desenho A.

## 11. Onde isso entra no plano

Na fase de receita do [roadmap](ROADMAP.md), depois de haver banco de dados, login real e piloto. Até lá, a única tarefa é a decisão de desenho, que não custa nada e evita retrabalho.
