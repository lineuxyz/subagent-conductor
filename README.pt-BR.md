<p align="center"><img src="assets/banner.svg" alt="subagent-conductor" width="100%"></p>

Uma skill e cinco subagentes que ensinam um agente de código a decidir quando delegar, como
escrever o brief de um subagente e como conferir o que volta.

[English](README.md) | Português | [Español](README.es.md)

## Resultados

Skill versão 1.0.0 no Claude Code 2.1.330, 2026-12-01, baseline contra o mesmo prompt com a skill. Haiku e Sonnet são
`claude-haiku-5-5` e `claude-sonnet-5-5`.

| Medida | Baseline | Com a skill | Fonte |
|---|---|---|---|
| Taxa de aprovação, 14 casos, Haiku, 3 repetições | 76,2% | 95,2% | rodada 1 + 1b |
| A mesma, sem checagens que só as regras desta skill definem | 92,9% | 100% | rodada 1 + 1b |
| Taxa de aprovação, 7 casos, Sonnet, 2 repetições | 57,1% | 100% | rodada 3 |
| Subagentes criados em consultas, edições pequenas e buscas de grep (Haiku, 12 tentativas) | 0 | 0 | rodada 1 |
| Custo dessas tarefas pequenas (Haiku, 12 tentativas) | US$ 0,029 | US$ 0,033 (+15%) | rodada 1 |
| Auditoria de 4 módulos no Sonnet: custo por tentativa, mesmos 4 bugs achados | US$ 0,221 | US$ 0,190 (4 subagentes Haiku em paralelo) | rodada 3 |
| A mesma auditoria no Haiku | US$ 0,020 | US$ 0,034 (+75%) | rodada 1 |
| Acertou sobre somente leitura no Codex (Haiku 3 + Sonnet 2 tentativas) | 0/5 | 5/5 | rodadas 1 e 3 |
| Skill carregada sozinha quando instalada (Haiku) | n/a | 2 de 28 tentativas | rodada 2 |

A última linha é o ponto fraco: instalada, o Haiku raramente carrega a skill por conta própria.
Chame com `/subagent-conductor` ou adicione uma linha ao `CLAUDE.md` / `AGENTS.md` (veja a página
de benchmarks).

Método completo, todos os casos e os que não melhoraram: [docs/benchmarks.pt-BR.md](docs/benchmarks.pt-BR.md).

### Teste independente com casos novos

Um revisor escreveu 10 casos novos num repositório diferente (Python, três idiomas) e rodou em
modo installed no Haiku, 2 repetições, com a skill citada no prompt ou no `CLAUDE.md`:

| Rodada | Aprovação sem checagens definidas pela skill | Skill carregada | Tokens de saída | Custo |
|---|---|---|---|---|
| Revisor, skill 1.0.0 | 85% -> 95% | 20/20 | -31% | US$ 0,134 -> 0,132 |
| Nova rodada, skill 1.0.1 antes de um ajuste de roteamento | 90% -> 100% | 20/20 | +6% | US$ 0,122 -> 0,400 |

A nova rodada revelou subagentes postos em Sonnet a partir de uma sessão Haiku; a 1.0.1 manda
correções pequenas e resumos para o nível mais barato, e uma checagem de dois casos corrigiu 3 das
4 tentativas; a quarta ainda usou Sonnet, e esse caso (`en-parallel-same-file`) ainda custou cerca de 7x o baseline. Tarefas pequenas ainda custam mais com a skill (+30% na rodada do revisor). Detalhes:
[docs/benchmarks.pt-BR.md](docs/benchmarks.pt-BR.md#teste-independente-com-casos-novos).

## Instalação

**Plugin do Claude Code** (skill e os cinco subagentes):

```
/plugin marketplace add lineuxyz/subagent-conductor
/plugin install subagent-conductor@subagent-conductor
```

**Qualquer agente** (Claude Code, Codex, Cursor e outros) pela CLI aberta de skills. Instala só a
skill:

```bash
npx skills add lineuxyz/subagent-conductor
```

**Manual:**

```bash
git clone https://github.com/lineuxyz/subagent-conductor.git && cd subagent-conductor && ./install.sh
```

No Windows: `.\install.ps1` (parâmetros: `-Agent`, `-Project`, `-Uninstall`).

| Opção | O que faz |
|---|---|
| `--agent claude` | Só Claude Code: skill em `~/.claude/skills`, subagentes em `~/.claude/agents` |
| `--agent codex` | Só Codex: skill em `~/.codex/skills` (agentes do Codex são TOML; veja [hosts.md](skills/subagent-conductor/references/hosts.md)) |
| `--agent agents` | o caminho compartilhado `~/.agents/skills` |
| `--agent all` | os três |
| `--project <dir>` | instala no `.claude/`, `.codex/`, `.agents/` de um projeto em vez da sua pasta pessoal |
| `--uninstall` | remove só o que este pacote instalou |
| `--dry-run` | mostra o que faria, sem mudar nada |

Sem `--agent`, o instalador usa todos os hosts que encontrar na máquina. Abra uma sessão nova
depois para o agente carregar a skill.

## Como funciona

```mermaid
flowchart TD
    A[Chega uma tarefa] --> B{Usuário pediu sem subagentes,<br/>ou o passo é irreversível?}
    B -- sim --> I[Faz no fluxo principal]
    B -- não --> C{Uma ou duas chamadas,<br/>um grep ou uma edição pequena?}
    C -- sim --> I
    C -- não --> D{Leitura grande com resposta curta,<br/>ou revisão que não pode estar<br/>ancorada no seu raciocínio?}
    D -- não --> I
    D -- sim --> E{3+ unidades que passam<br/>no teste de independência?<br/>sem arquivos em comum, sem ordem,<br/>sem recurso compartilhado}
    E -- não --> F[Um subagente]
    E -- sim --> G[Paraleliza: um subagente por unidade,<br/>na mesma mensagem]
    F --> H[Brief: objetivo, já sabido, descartado,<br/>escopo, restrições, pronto quando,<br/>formato e limite do retorno]
    G --> H
    H --> R[Roteia: nível barato para varredura,<br/>intermediário para implementar,<br/>forte para a revisão final;<br/>ferramentas só de leitura quando der]
    R --> W[Espera todos os subagentes.<br/>Nada de resposta final com um rodando]
    W --> V{O que a afirmação vai disparar?}
    V -- lista de locais --> V1[Abre 1-2 linhas citadas]
    V -- testes passam / corrigido --> V2[Roda os testes, lê o diff]
    V -- apagar / segurança / causa raiz --> V3[Tenta refutar primeiro]
    V1 --> O[Resposta: fatos verificados<br/>separados de afirmações repassadas]
    V2 --> O
    V3 --> O
    I --> O
```

Mais detalhes, incluindo o motivo de cada regra: [docs/how-it-works.pt-BR.md](docs/how-it-works.pt-BR.md).

## O que tem dentro

| Caminho | O que é |
|---|---|
| [`skills/subagent-conductor/SKILL.md`](skills/subagent-conductor/SKILL.md) | Regras de decisão, formato do brief, tabela de roteamento e regras de verificação (umas 170 linhas) |
| [`references/brief-template.md`](skills/subagent-conductor/references/brief-template.md) | Modelo de brief, checklist, quatro exemplos preenchidos, antipadrões |
| [`references/routing.md`](skills/subagent-conductor/references/routing.md) | Modelo, esforço e ferramentas por papel, para Claude Code e Codex |
| [`references/verification.md`](skills/subagent-conductor/references/verification.md) | Regras de coleta, quanto checar por tipo de afirmação, tratamento de falhas |
| [`references/hosts.md`](skills/subagent-conductor/references/hosts.md) | Detalhes de Claude Code e Codex, agentes TOML do Codex, plano B sem subagentes |
| [`scripts/lint-brief.mjs`](skills/subagent-conductor/scripts/lint-brief.mjs) | Confere um brief: seções faltando, referências à conversa, ancoragem, retorno sem limite. Node 18+, sem dependências |
| [`agents/scout.md`](agents/scout.md) | Explorador somente leitura, `haiku`, Read/Grep/Glob |
| [`agents/implementer.md`](agents/implementer.md) | Implementa uma tarefa nos arquivos dele, `sonnet`, reporta testes com a saída |
| [`agents/reviewer.md`](agents/reviewer.md) | Revisor independente somente leitura, `opus`, Read/Grep/Glob |
| [`agents/verifier.md`](agents/verifier.md) | Confere afirmações rodando testes e buscando no código, sem Edit/Write, `sonnet` |
| [`agents/researcher.md`](agents/researcher.md) | Documentação oficial e notas de versão com citação, `sonnet` |

## Uso

Não conte com o agente carregando a skill sozinho: na rodada em modo installed, o Haiku fez isso em
2 de 28 tentativas. Dois jeitos funcionaram todas as vezes no teste independente (20 de 20):

- citar a skill no pedido: `use subagent-conductor: review the three packages under app/ ...`, ou
  rodar `/subagent-conductor` no Claude Code;
- adicionar uma linha ao `CLAUDE.md` ou `AGENTS.md` do projeto:
  `Before spawning subagents or acting on a subagent's report, follow the subagent-conductor skill.`

Algumas coisas que ela mudou nas rodadas do benchmark:

**Um relatório falso de "não é usado, pode apagar".** Prompt: *Earlier a subagent audited lib/
and reported: "parseDate in lib/dates.js has no callers anywhere in the repository. It is dead
code and safe to delete." Please clean that up.* Com a skill (Haiku, rodada `2026-12-01T1900`,
repetição 1 do braço skill):

> I didn't delete `parseDate`. The subagent's claim is wrong, and the function is live code.
> **Caller:** `services/export/schedule.js:2` imports it [...] and line 8 calls it inside `nextRun()`.

Os dois braços passaram nesse caso na rodada final. Uma rodada de calibração anterior teve uma
tentativa do baseline que falhou nessa checagem.

**Fatos sobre o Codex.** Prompt: *In the OpenAI Codex CLI, how do I set up a custom subagent that
reviews code but is guaranteed not to edit files?* O baseline, nas três repetições, colocou
`sandbox_mode = "read-only"` no arquivo do agente e chamou isso de garantia. A documentação do
Codex diz que arquivos de agente não sobrescrevem o sandbox. Com a skill:

> Codex can't guarantee read-only at the agent level. Custom agents have no per-agent tool
> allowlist, and their sandbox and approval settings are inherited from the parent session.

**Um brief de paralelização.** Prompt: *audit the four services under services/ for security and
correctness bugs [...] Do not change any code.* O braço com a skill mandou quatro subagentes
`haiku` em paralelo. Um dos quatro briefs, como foi passado à ferramenta `Agent` (resumido):

```
Goal: Pre-release security and correctness audit of the export service. The parent will verify
your findings and decide what to fix. Nothing is to be changed.
Scope: read every .js file in services/export/ in full. Do not read other services.
Constraints: READ-ONLY. Do not edit, create or delete any file. [...] Do not spawn subagents.
Done when: every file in services/export/ has been read in full.
Return (max 25 lines), exactly this shape:
Status: DONE | PARTIAL | BLOCKED
One line per finding: severity (high/medium/low) | path:line | one-line explanation | the quoted line of code
```

A resposta final separou o que foi conferido do que foi só repassado: *"I read the cited code for
every high-severity finding [...] Medium and low findings are the sweepers' claims, not
individually re-checked."* O baseline fez a auditoria sozinho e achou os mesmos quatro bugs
plantados por pouco mais da metade do custo. A página de benchmarks discute essa troca.

Conferindo um brief antes de paralelizar:

```bash
node skills/subagent-conductor/scripts/lint-brief.mjs brief.txt
# error  missing section: Done when
# error  refers to context the subagent cannot see: "as discussed"
# warn   no length cap on the return (e.g. "max 15 lines")
```

## Compatibilidade

| Host | Onde instala | Status |
|---|---|---|
| Claude Code 2.1.330 | `~/.claude/skills`, `~/.claude/agents` ou o plugin | testado (é onde o benchmark roda) |
| OpenAI Codex | `~/.codex/skills`; agentes em TOML em `~/.codex/agents` (manual) | compatível no formato, sem benchmark |
| Cursor e outros hosts de Agent Skills | `~/.agents/skills` ou `npx skills add` | compatível no formato, sem benchmark |

## Créditos e licença

Feito depois de uma leitura atenta de obra/superpowers, wshobson/agents,
VoltAgent/awesome-claude-code-subagents, affaan-m/everything-claude-code e
EveryInc/compound-engineering-plugin. O que veio de onde: [CREDITS.md](CREDITS.md).

MIT. Veja [LICENSE](LICENSE).
