---
name: pagamentos-pci
description: Procedimento para qualquer mudança que encoste em cobrança, maquininha, Pix, repasse ou dado de cartão. Carregue antes de desenhar, codar, testar ou publicar algo de pagamento.
---

# Skill: pagamentos e PCI

A arquitetura e as fontes estão em [`Arquitetura-Pagamentos-PCI.md`](../../Arquitetura-Pagamentos-PCI.md). Esta ficha é o procedimento.

## As quatro regras

1. Dado de cartão não entra na plataforma: nem em banco, nem em log, nem em campo de texto.
2. Dinheiro não passa por conta da plataforma: a organização é a recebedora.
3. A plataforma fala com o provedor por API. Não administra maquininha.
4. O módulo de pagamentos é isolado, tem um adaptador por provedor e nasce desligado.

## Antes de mexer

- Leia a seção 3 da arquitetura e confirme que a mudança continua no desenho B (ou no A).
- Se a mudança fizer a plataforma receber, guardar ou repassar dinheiro, **pare**: é decisão do founder com advogado.
- Se a mudança criar campo livre, anexo ou log perto do pagamento, trate como risco de vazar número de cartão.

## Depois de mexer

- Rode o roteiro de QA no ambiente de teste do provedor: aprovado, recusado, cancelado, estornado, contestado, sem resposta e aviso repetido.
- Procure sequência de 13 a 19 dígitos no banco de dados e nos logs.
- Confira a conciliação do dia.

## Uma vez por ano

- Guardar o atestado de conformidade do provedor.
- Lembrar cada organização do questionário de autoavaliação pedido pelo credenciador.
- Rever a matriz de responsabilidades e a seção 7 da arquitetura (regra do Banco Central muda).
- Registrar a revisão no RAID log.

## O que esta skill não responde

Enquadramento de PCI, autorização do Banco Central, recibo de doação e imposto: seção 9 da arquitetura diz quem responde.
