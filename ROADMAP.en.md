# Roadmap

[Português](ROADMAP.md) | **English**

Where SinergIA is going, and in what order.

Each phase has an exit condition: I only move to the next one when it is true. There are no fixed dates, because today this is a one-person project. What exists is order and criteria. The time reference is the one in the original plan: 6 to 9 months of funded work to reach a validated pilot.

## Where we are (December 2026)

| Done | How to check |
|---|---|
| Demo MVP live: 37 pages, 21 features, 6 user profiles | [Demo](https://wesleyzilva.github.io/ONGanizator/) |
| Business rules in one place, with tests: matching, maturity, seals, tax-incentive estimate | `npm test` |
| A product that runs with AI switched off | [`Arquitetura-IA-Independencia.md`](Arquitetura-IA-Independencia.md) |
| Name, theme, modules and page blocks in one place | [`Arquitetura-Design.md`](Arquitetura-Design.md) |
| Nothing is published unless the tests pass | [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) |

What is still sample-only: the data, the login and the API. There is no database and no backend in production.

## Phase 1. A product that can be presented

Does not depend on funding. Goal: anyone understands the product in five minutes, in Portuguese or in English.

- The product in both languages, starting with the entry screen, the menu and the dashboard.
- A public page for investors: the story, the numbers with their sources, and the ask.
- The remaining 30 pages built from the shared blocks, plus form and table blocks.
- Status colors and icons following the theme; screen copy reviewed.
- Favicon, link preview image and a domain of its own.
- Trademark search (INPI, Brazil) and domain search for the name.

**Exit:** the whole demo runs in both languages, and the name is protected or has been changed.

## Phase 2. Real data

Goal: the journey works end to end with real organizations.

- Database, API in production and real login.
- LGPD (Brazilian data protection law): legal basis, privacy policy and access by profile.
- Review of the tax rules by an accountant and a lawyer, with the legal source of each rule.
- A registered company, to sign contracts, get paid and raise funds.
- Pilot with the group planned in July 2026: 5 organizations, 2 foundations, 3 donor companies, 2 lawyers and 2 accountants.
- Measurement from day one: active organizations, published projects, time from submission to match, and approved documents.

**Exit:** the pilot organizations use the product with their own data, and the indicators are being measured.

## Phase 3. Revenue

Goal: someone pays.

- Price test of the four planned sources: subscription per organization, subscription for the sponsoring company, success fee on funds raised, and licensing to institutes and foundations.
- Document workflow: secure upload, versions, validity and a checklist per legal mechanism.
- Contracts and proposals in PDF, with an acceptance trail.

**Exit:** first paying customers, or signed letters of intent.

## Phase 4. Fundraising

Goal: money so the project stops being one person.

- Data room: articles of incorporation, cap table, pilot metrics and trademark search.
- Material in Portuguese and in English: README, this roadmap, a one-pager, a deck and the demo.
- Order of approach: impact accelerators and public grants first, angel networks with an impact thesis next, impact funds last.

**Exit:** a closed round, or a deliberate decision to keep going on revenue.

## Phase 5. Scale

- Integrations: company registry and certificates, payments, digital signature and accounting systems.
- AI as support, never as the source of truth: classify documents, suggest the legal mechanism and summarize evidence.
- A network of professionals: accountants and lawyers serving organizations through the platform.
- White-label for partner foundations and networks.

## What can change this plan

| If this happens | What changes |
|---|---|
| The tax review rejects the incentive estimate | Phase 2 waits until the rule is fixed |
| The name cannot be registered | The name changes, which in the code is one line |
| The pilot shows that the payer is the company, not the organization | Phase 3 starts with the sponsoring company subscription |
| A grant or an accelerator comes before the pilot | Phase 2 starts before Phase 1 ends |

## Decisions that belong to the founder

- The order between the pilot and registering the company.
- The size and the format of the round.
- Which organizations join the pilot.
