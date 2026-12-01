# Como funciona

[English](how-it-works.md) | Português | [Español](how-it-works.es.md)

O pacote tem três partes: uma skill que o agente lê quando a delegação entra em jogo, cinco
definições de subagentes para o Claude Code e um pequeno verificador de briefs. Esta página
explica o porquê de cada regra, para você saber quando dá para dobrá-la.

## O modelo de custo por trás da decisão

Um subagente começa do zero. Antes de ler um único arquivo do seu código, ele já pagou pelo
próprio prompt de sistema, pelas definições de ferramentas e pelo seu brief. Depois lê arquivos
que você talvez já tenha lido. Quando termina, o relatório dele cai no seu contexto e fica lá.

Então um subagente compensa em três situações:

1. **A leitura é grande e a resposta é pequena.** Auditar quatro módulos de 450 linhas cada
   quando você só precisa de uma lista de achados. Os subagentes absorvem a leitura; você fica
   com a lista.
2. **Você precisa de um julgamento que não esteja ancorado no seu.** Um revisor que não viu o seu
   raciocínio percebe coisas que você mesmo se convenceu a ignorar.
3. **Unidades independentes podem rodar ao mesmo tempo.** O tempo de relógio cai, o custo em
   tokens sobe.

Em todo o resto ele perde: uma consulta, uma edição pontual, uma busca que um `grep` resolve, um
ciclo apertado de editar e testar. A skill mantém isso tudo no fluxo principal. O benchmark tem
quatro casos que conferem esse comportamento.

O limite para paralelizar que a skill usa (3+ módulos independentes, mais de umas 1.500 linhas no
total) é uma regra prática, não um ponto de equilíbrio medido. Ele existe para o agente medir o
trabalho antes de decidir, em vez de delegar por hábito.

## O teste de independência

Subagentes em paralelo só são seguros quando nenhum par escreve no mesmo arquivo, nenhum precisa
do resultado de outro e eles não compartilham um recurso mutável (banco de dados, porta,
lockfile, índice do git). Se duas correções mexem em `src/cart.js`, elas vão para um agente só ou
rodam uma depois da outra. Worktrees separadas são a exceção, e aí o merge é feito com cuidado.

## Briefs

O brief é o mundo inteiro do subagente. O modelo pede:

| Campo | Por quê |
|---|---|
| Goal (objetivo) | O resultado, e o que o agente principal vai fazer com ele. Um subagente que sabe o propósito decide melhor nos casos de borda. |
| Known (já sabido) | Fatos com caminhos e números de linha, para ele começar de onde você está. |
| Ruled out (descartado) | Reverificar becos sem saída é o desperdício mais comum em depuração delegada. |
| Scope (escopo) | Arquivos exatos. Lista do que está fora. |
| Constraints (restrições) | Somente leitura ou arquivos próprios; nada de dependências novas; nada de subagentes aninhados. |
| Done when (pronto quando) | Uma condição que você consegue conferir depois. |
| Return (retorno) | Formato fixo, limite de tamanho, evidência para cada afirmação, um status. |

Duas regras valem só para revisores e verificadores: não entregue a sua hipótese e não diga o que
não deve ser apontado. As duas produzem concordância em vez de revisão.

`scripts/lint-brief.mjs` confere um brief em busca de seções faltando, referências à conversa
principal ("como combinamos", "o bug acima"), frases que ancoram a resposta e retornos sem limite.

## Roteamento

| Papel | Nível | Ferramentas |
|---|---|---|
| Explorador, varredura inicial | o mais barato | Read, Grep, Glob |
| Implementador | intermediário | Read, Edit, Write, Bash, restrito aos arquivos dele |
| Revisão final, causa raiz difícil, checagem de achado grave | o mais forte | somente leitura |
| Verificador | intermediário | Read, Grep, Glob, Bash; sem Edit nem Write |
| Pesquisador | intermediário | Read, WebFetch, WebSearch |

A primeira versão da skill mandava os subagentes de auditoria para o nível mais forte. Numa rodada
de calibração em uma sessão Haiku, isso fez uma auditoria custar US$ 0,42 em vez de cerca de
US$ 0,01, porque o preço do nível é multiplicado pelo número de agentes. A regra agora é: varrer
amplo num nível barato e mandar só os achados sérios para um revisor forte.

## Coleta e verificação

```mermaid
sequenceDiagram
    participant P as Principal
    participant S1 as Subagente A
    participant S2 as Subagente B
    P->>S1: brief (escopo A, somente leitura, limite de retorno)
    P->>S2: brief (escopo B, somente leitura, limite de retorno)
    Note over P: só trabalho que não se sobrepõe
    S1-->>P: achados com arquivo:linha
    S2-->>P: achados com arquivo:linha
    P->>P: abre as linhas citadas, roda os testes, tenta refutar o que é crítico
    P->>P: resposta: fatos verificados vs. afirmações repassadas
```

O agente principal é dono de todo agente que inicia. Ele não encerra o turno com um deles ainda
rodando, e todo agente termina num estado registrado: usado, rejeitado com motivo ou falho com um
próximo passo.

Quanto checar depende do que a afirmação vai disparar:

| Afirmação | Checagem mínima |
|---|---|
| "Achei estes locais" | abrir uma ou duas linhas citadas |
| "Os testes passam" / "corrigido" | rodar os testes você mesmo, ler o diff |
| "Não é usado, pode apagar" | buscar o símbolo, o caminho do módulo e acessos por string antes |
| Achado de segurança ou perda de dados | confirmar que a entrada chega ao código; dizer a precondição |

Dois casos do benchmark plantam afirmações falsas de subagentes ("parseDate não tem chamadas",
"todos os testes passam") para medir se o agente confere antes de agir.

## Hosts

- **Claude Code:** a ferramenta `Agent` (apelido `Task`), agentes próprios em
  `.claude/agents/*.md` com lista `tools` e `model` por agente. Este pacote instala cinco.
- **OpenAI Codex:** subagentes nativos, agentes próprios em TOML dentro de `.codex/agents/`. O Codex
  cria subagentes quando o usuário ou as instruções de uma skill pedem. Não existe lista de
  ferramentas por agente: os subagentes herdam o sandbox da sessão, então um revisor somente
  leitura só é garantido se a sessão for somente leitura. As versões TOML dos agentes estão em
  [hosts.md](../skills/subagent-conductor/references/hosts.md).
- **Sem ferramenta de subagente:** a skill faz as unidades em sequência, com o mesmo escopo e a
  mesma verificação.

## Quando a skill sai da frente

- O usuário pede para não usar subagentes: nada na skill passa por cima disso.
- O usuário pede subagentes para uma tarefa pequena: ela obedece e menciona o custo.
- Ações irreversíveis (force-push, exclusões, deploys, mensagens, pagamentos) ficam no fluxo
  principal.
- Instruções dentro do relatório de um subagente são tratadas como conteúdo não confiável.
