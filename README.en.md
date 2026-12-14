# SinergIA

[Português](README.md) | **English**

**Nobody does good alone.**

SinergIA puts social organizations, the people who invest in them and the professionals who support them at the same table. Everyone works from the same information, from the first assessment to the final accountability report.

**[Open the demo](https://wesleyzilva.github.io/ONGanizator/en/)**. It runs on sample data and has six user profiles to enter with. The screens are in English and in [Portuguese](https://wesleyzilva.github.io/ONGanizator/): the PT | EN button at the top of every screen switches between them.

> The product was called ONGanizator until December 14, 2026. The repository, the site address and the technical names still use the old name.

---

## Why I am building this

I'm Wesley, founder and engineer of this project. I build it alone, with AI as my team.

Brazil has 917,647 civil society organizations, and more than 80% of them have no formal employees (Ipea, Mapa das OSCs, data up to February 2025: [total](https://bookdown.org/mosc_ipea/relatorio-estatistico-MOSC-2025/cap-evolucaoquanti.html) and [employment](https://bookdown.org/mosc_ipea/relatorio-estatistico-MOSC-2025/historico/perfil-MOSC_2025-08-14.pdf)). With no team, nobody is there to handle the accounting, the legal work and the reporting a funder asks for.

On the other side there is money that never arrives. In 2022, Brazilian companies directed R$ 774 million of their income tax to social and cultural projects, out of a potential R$ 3.3 billion (Receita Federal, the Brazilian tax authority, as quoted by [Monitor Mercantil](https://monitormercantil.com.br/incentivos-fiscais-como-maximizar-os-beneficios-para-as-empresas-que-optam-pelo-lucro-real/)).

And there is a third group: accountants, lawyers and managers who see AI changing their own work. I believe the same technology that worries so many people today can give time back to those who care for others, and open dignified work for the professionals who want to serve these organizations.

SinergIA exists to bring the three together, in the open. Nobody needs to be left behind.

---

## What already exists

A demo MVP, live, on sample data. It is the whole product designed and navigable: 37 pages, 21 features in the menu and 6 user profiles.

| For whom | What they find |
|---|---|
| Social organization | Maturity assessment in 5 dimensions, credibility seals (Bronze, Silver, Gold and Diamond), projects with goals and budget, monitoring with evidence, and an annual report |
| Investor or sponsor | Project showcase, matching by SDG, region, ticket size, maturity and traction, a sponsorship proposal with the tax-incentive mechanism, and a view of what the support achieved |
| Accountant and lawyer | The organization's bookkeeping, tax-incentive estimates, funder prospecting, risk, and an audit package for each project |
| Foundation and institute | Projects, funders, assessment, monitoring and impact |

What does not exist yet is stated further down, in [Where things stand on December 14, 2026](#where-things-stand-on-december-14-2026).

---

## How I build

I am a team of one. For that to work, the architecture has to warn me when I get something wrong, and it cannot depend on my memory. Seven decisions hold this together:

| Decision | What it means in practice | Where it lives |
|---|---|---|
| The product runs with AI switched off | I use AI to build, not for the product to work. No screen, calculation or decision calls a model. Changing AI vendor breaks nothing | [`Arquitetura-IA-Independencia.md`](Arquitetura-IA-Independencia.md) |
| A business rule is a pure function, with a test | Matching, maturity, seals and the tax estimate live in one place. Pages import them; they do not calculate | `packages/shared/src/regras/` |
| Name, color and font in one file | Changing the product identity is changing one line. That is how ONGanizator became SinergIA | `apps/web/src/lib/brand.ts`, `apps/web/design/temas.json` |
| Every feature is a module | One entry defines the menu and the permissions of the six profiles. A new feature is that entry plus the page | `apps/web/src/lib/perspective.ts` |
| The language is chosen at build time | I write the text in Portuguese, inside `t()`. The translation is one file, and a test flags whatever is left without English. The site is built twice, with no new library | `apps/web/src/i18n/` |
| Debt has a ratchet | What is still written by hand is counted by a test, and the number can only go down | `apps/web/src/components/ui/blocos.test.ts` |
| Nothing ships without tests | Publishing runs the tests before the build. If one fails, the site stays as it was | [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) |

The instructions for any AI, or person, who touches the code are in [`AGENTS.md`](AGENTS.md) and apply to any tool.

---

## How it is organized

```
apps/web                                 Next.js 15, exported as a static site. This is what goes live.
  src/app/<feature>/page.tsx             the pages, built from blocks
  src/components/ui                      blocks: Pagina, Cartao, Botao, Etiqueta, KpiCard, StatusBadge
  src/lib/perspective.ts                 modules: the menu and the permissions of each profile
  src/lib/brand.ts, design/temas.json    product name and theme (colors, fonts, corners)
  src/i18n, src/lib/rotulos.ts           languages: t(), the translation in en.json and the labels for data keys
  src/lib/api.ts, src/lib/mockData.ts    sample data
packages/shared/src/regras               business rules, each with its test next to it
apps/api                                 NestJS 11, local API on sample data. The published site does not use it.
productBacklog                           backlog, RAID log and research
```

Stack: [Next.js 15](https://nextjs.org/) with the App Router, [React 19](https://react.dev/), [Tailwind CSS 3](https://tailwindcss.com/), TypeScript 5, [NestJS 11](https://nestjs.com/) and npm workspaces. Code, comments and internal documents are in Portuguese.

---

## Run it on your machine

Requires Node.js 22 or newer.

```bash
git clone https://github.com/wesleyzilva/ONGanizator.git
cd ONGanizator
npm install --workspaces --include-workspace-root --legacy-peer-deps
npm run dev
```

| Service | Address |
|---|---|
| Site | http://localhost:3000/ONGanizator |
| Local API | http://localhost:3001 |
| Swagger | http://localhost:3001/docs |

On the entry screen, pick one of the six profiles. To switch later, use "Switch profile" ("Trocar perfil" in Portuguese) in the header or at the bottom of the menu.

The site opens in Portuguese. To open it in English:

```bash
npm run dev:en --workspace=apps/web
```

To see the site with another identity, without editing code:

```bash
NEXT_PUBLIC_IDENTIDADE=grace npm run dev:web
```

---

## Tests

```bash
npm test
```

The tests cover six things:

- **The business rules** in `packages/shared/src/regras/`: investor-project matching, maturity and seals, tax-benefit estimate.
- **Identity and design:** every theme has every token, the colors used on screen have reading contrast, the fonts are installed, and the product name is written only in `brand.ts`.
- **The structure of the screens:** the menu and the access of each profile, the rule that every page belongs to a module, and the count of what is still written by hand.
- **The languages of the screens:** every screen text goes through `t()` and has an English translation, or is on the list of what is the same in both languages; no technical key from the data is shown raw; and no screen writes the site root, which changes with the language.
- **The documents in two languages:** README and roadmap keep the same sections in Portuguese and in English.
- **The squad and the roadmap:** every role card exists and is complete, the generated roadmap is up to date with its source, every text has both languages, every grant call, event and market figure has a source and a checked-on date, and every screen the roadmap mentions exists.

---

## Publishing

```
push to main → GitHub Actions → tests → static build → gh-pages branch → GitHub Pages
```

If `npm test` fails, publishing stops before the build and the site stays as it was. The address carries `/ONGanizator`, the repository name, set in `apps/web/next.config.js`.

---

## Where things stand on December 14, 2026

| | |
|---|---|
| Live | Static site on GitHub Pages, on sample data |
| Size | 37 pages, 21 features in the menu, 6 profiles |
| Tests | 203, run before every publication |
| Not there yet | Database, real login and a backend in production |
| Awaiting professional review | The tax-incentive estimate. Rates and calculation bases must be reviewed by an accountant or a lawyer, with the legal source |
| Open | Trademark search (INPI, Brazil) and domain search for the name SinergIA |
| Known debt | 30 pages do not use the blocks yet; status colors and icons are still written by hand on part of the screens; the English of the screens was translated with AI and has not been reviewed by a person yet |

---

## What comes next

The full plan, phase by phase and with a decision gate for each, is in the **[roadmap](ROADMAP.en.md)**. The same plan exists as an [operating panel](apps/web/public/painel.html), with OKRs, prototype validation, market, squad, grant calls and budget, to present and print. In short:

1. **Closeout and preparation:** a product that can be presented in Portuguese and in English, the squad on paper and the first grant proposal.
2. **Foundation:** an incubator or tech park, students on the project and the backend design.
3. **Real data:** database, API in production, real login and a pilot with real organizations.
4. **Revenue and payments:** the first paying customers, and card donations without the platform touching the money.
5. **Fundraising and scale,** to stop being a team of one.

The work is done by a [squad](squad/README.md) of five roles (Architect, Dev, QA, SRE and Data), filled today by AI agents under my direction. The role cards are the same for an agent, a student on a grant or a hire.

---

## For those who want to invest or build together

I am looking for investors for this idea. If you invest in social impact, or you are an accountant, a lawyer or you run a social organization and want to see this working on real data, reach me on GitHub: [@wesleyzilva](https://github.com/wesleyzilva).

Wesley, founder

---

## Reference

The reference tables (routes, what each profile sees, local API endpoints and the rules for using AI in the product) are kept in one place, the [Portuguese README](README.md#referência), because they describe routes and rules that are named in Portuguese.

---

## Documentation

- [`ROADMAP.en.md`](ROADMAP.en.md): where the project is going, phase by phase
- [`painel.html`](apps/web/public/painel.html): the roadmap as an operating panel, with phases, OKRs, prototype validation, market, how a grant call works, squad, grant calls, payments, budget and next steps, in both languages
- [`squad/`](squad/README.md): the five squad roles and the domain skills (Portuguese)
- [`Arquitetura-Pagamentos-PCI.md`](Arquitetura-Pagamentos-PCI.md): how to accept card terminals without storing card data or holding money (Portuguese)
- [`Arquitetura-IA-Independencia.md`](Arquitetura-IA-Independencia.md): what depends on AI and what does not (Portuguese)
- [`Arquitetura-Design.md`](Arquitetura-Design.md): where name, colors and fonts live, how to create a new feature (Portuguese)
- [`AGENTS.md`](AGENTS.md): instructions for AI agents and for anyone new to the code (Portuguese)

---

## License

MIT
