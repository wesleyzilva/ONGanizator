---
name: captacao-editais
description: Procedimento para acompanhar editais de fomento, conferir se a empresa se enquadra e montar proposta. Carregue ao procurar dinheiro público ou de aceleração, ao atualizar a lista de editais do roadmap ou ao escrever uma proposta.
---

# Skill: captação e editais

A lista de editais mora em `roadmap/roadmap.json` (chave `editais`), e a de eventos para fazer rede, na chave `eventos`. As duas aparecem no `ROADMAP.md` e no painel. Não mantenha lista em outro lugar.

No mesmo arquivo moram o argumento para investidor e empresa (chave `mercado`: por que importa e o tamanho do mercado, com fonte), o passo a passo de um edital do ponto de vista da organização social (chave `jornada_edital`) e o plano de validação do protótipo (chave `validacao`). Proposta de edital e conversa com investidor usam esses números, não outros.

## Toda semana

1. Abrir as fontes oficiais de cada edital da lista e os dois agregadores do roadmap.
2. Para cada edital: prazo mudou? Saiu resultado? Abriu rodada nova?
3. Atualizar o `roadmap.json` com a data da conferência e rodar `npm run roadmap`.
4. Prazo a menos de 30 dias vira item em "próximos passos", com dono.

## Antes de gastar tempo com um edital

Conferir no texto do edital, não em notícia:

- **Quem assina:** empresa, organização social, universidade ou pessoa física. O campo `proponente` de cada edital diz quais valem.
- **Quem pode:** tipo de empresa, porte, faturamento, tempo de existência, sede.
- **O que financia:** pesquisa com incerteza técnica, desenvolvimento, aceleração ou crédito.
- **Contrapartida:** quanto a empresa põe do bolso.
- **Dedicação:** horas por semana exigidas do responsável.
- **O que não paga.**

Se um requisito não for cumprido, registre o motivo no `roadmap.json` (`situacao`) e siga. Não force o enquadramento.

## Ao escrever a proposta

- O problema e os números vêm do `README.md`, com a fonte.
- O que já existe vem do código: páginas, funções, testes, publicação.
- O desafio técnico é escrito como pergunta com risco de dar errado, não como lista de funções.
- O orçamento sai das linhas do roadmap. Cada linha diz qual papel da squad usa o dinheiro.
- Nada de número sem fonte. Nada de promessa que o piloto ainda não mediu.

## Quem decide

Inscrever, constituir empresa, assumir contrapartida e assinar: founder. Leitura do edital quanto a enquadramento jurídico e fiscal: advogado e contador.

## Regra de data

Toda linha de edital leva a data em que foi conferida. Linha conferida há mais de 30 dias aparece como "conferir de novo".
