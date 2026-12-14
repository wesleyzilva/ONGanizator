# Squad

Quem faz o quê neste projeto. Uma pessoa (o founder) dirige uma squad de agentes de IA com cinco papéis fixos: Arquiteto, Dev, QA, SRE e Dados. O conhecimento de domínio (pagamentos e PCI, editais) fica em skills, que qualquer papel carrega quando precisa.

As fichas valem para agente e para gente. No dia em que houver dinheiro para contratar, a pessoa recebe a mesma ficha: a squad cresce sem mudar de desenho.

## Os papéis

| Papel | Cuida de | Entrega | Só passa adiante quando |
|---|---|---|---|
| [Arquiteto](arquiteto.md) | O desenho antes do código: onde cada coisa mora e como se desfaz | Desenho de uma página e a decisão no RAID log | O founder aprovou o desenho |
| [Dev](dev.md) | O código e o teste ao lado | Mudança pequena, com teste, no mesmo commit | `npm test` e o build passam |
| [QA](qa.md) | A prova de que o pedido foi entregue e o resto não mudou | Relatório curto do que conferiu e como | Não sobrou diferença sem explicação |
| [SRE](sre.md) | A publicação, as dependências, os segredos e o caminho de volta | Site no ar conferido e roteiro de incidente | O que saiu é o que foi aprovado |
| [Dados](dados.md) | Os números: métricas, resultados-chave e conciliação | Número com fonte, janela e data | Nenhum número ficou sem fonte |

## Como um pedido anda

1. **Founder** descreve o resultado que quer, não a solução.
2. **Arquiteto** responde com o desenho: o que muda, onde mora, o que não muda, o risco e como desfazer. Decisão vai para `productBacklog/raidLog.md`.
3. **Dev** implementa o desenho aprovado, com o teste no mesmo commit.
4. **QA** confere contra o pedido e contra o desenho, em sessão separada da que escreveu o código.
5. **SRE** publica só com o ok do founder e confere o que foi ao ar.
6. **Dados** mede o efeito e atualiza o resultado-chave no `roadmap/roadmap.json`.

Pedido pequeno pode pular o passo 2, nunca o 4.

## Skills

Procedimentos de domínio. Não são papéis: são o que um papel lê antes de mexer num assunto regulado ou raro.

| Skill | Quando carregar |
|---|---|
| [Pagamentos e PCI](skills/pagamentos-pci.md) | Qualquer mudança que encoste em cobrança, maquininha, Pix, repasse ou dado de cartão |
| [Captação e editais](skills/captacao-editais.md) | Acompanhar editais, conferir se a empresa se enquadra e montar proposta |

Skill nova entra aqui quando o mesmo procedimento se repetir pela terceira vez.

## Gente de verdade

Três coisas não são de agente, em nenhuma fase:

- **Decisão de produto, de dinheiro e de publicação:** do founder. Agente propõe; não decide.
- **Regra legal, fiscal e contábil:** contador ou advogado habilitado revisa, com a fonte legal (regra do `AGENTS.md`).
- **Enquadramento de PCI e de Banco Central:** o credenciador, um avaliador de segurança qualificado e um advogado dão a palavra final.

## Como chamar um papel

Em qualquer assistente de IA, o pedido começa assim:

> Atue como **QA** deste repositório. Leia `AGENTS.md` e `squad/qa.md` antes de começar.

Cada ficha tem um cabeçalho com `name` e `description`. Ferramentas que trabalham com agentes ou skills nomeados usam esse cabeçalho para saber quando carregar a ficha; nas outras, a frase acima basta. Se a ferramenta pedir os arquivos em pasta própria, aponte para estes. Não copie o conteúdo: a fonte é uma só.

## Regras da squad

- Quem escreve não aprova o próprio trabalho. QA roda em outra sessão.
- Um papel por vez no mesmo arquivo.
- O que o papel não sabe, pergunta. Não inventa número, regra, prazo nem fonte.
- Nada vai para a `main` sem o ok do founder.
- A squad não depende de um fornecedor de IA: as fichas são texto, as regras estão nos testes e o produto roda com a IA desligada (`Arquitetura-IA-Independencia.md`).

O teste `tests/squad.test.ts` confere que toda ficha existe, tem as seções obrigatórias e que o roadmap só cita papel que tem ficha.
