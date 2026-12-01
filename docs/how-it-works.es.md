# Cómo funciona

[English](how-it-works.md) | [Português](how-it-works.pt-BR.md) | Español

El paquete tiene tres partes: una skill que el agente lee cuando la delegación está sobre la mesa,
cinco definiciones de subagentes para Claude Code y un pequeño revisor de briefs. Esta página
explica el porqué de cada regla, para que sepas cuándo puedes doblarla.

## El modelo de costo detrás de la decisión

Un subagente empieza de cero. Antes de leer un solo archivo de tu código ya pagó su propio prompt
de sistema, las definiciones de herramientas y tu brief. Después lee archivos que tal vez tú ya
leíste. Cuando termina, su reporte cae en tu contexto y se queda ahí.

Entonces un subagente conviene en tres situaciones:

1. **La lectura es grande y la respuesta es chica.** Auditar cuatro módulos de 450 líneas cada uno
   cuando solo necesitas una lista de hallazgos. Los subagentes absorben la lectura; tú te quedas
   con la lista.
2. **Necesitas un juicio que no esté anclado en el tuyo.** Un revisor que no vio tu razonamiento
   detecta cosas que tú mismo te convenciste de pasar por alto.
3. **Unidades independientes pueden correr al mismo tiempo.** Baja el tiempo de reloj, sube el
   costo en tokens.

En todo lo demás pierde: una consulta, una edición puntual, una búsqueda que resuelve un `grep`,
un ciclo corto de editar y probar. La skill mantiene todo eso en el hilo principal. El benchmark
tiene cuatro casos que verifican ese comportamiento.

El umbral para paralelizar que usa la skill (3+ módulos independientes, más de unas 1.500 líneas
en total) es una regla práctica, no un punto de equilibrio medido. Está ahí para que el agente
mida el trabajo antes de decidir, en lugar de delegar por costumbre.

## La prueba de independencia

Los subagentes en paralelo solo son seguros cuando ningún par escribe en el mismo archivo, ninguno
necesita la salida de otro y no comparten un recurso mutable (base de datos, puerto, lockfile,
índice de git). Si dos correcciones tocan `src/cart.js`, van a un solo agente o corren una después
de la otra. Los worktrees separados son la excepción, y en ese caso el merge se hace con cuidado.

## Briefs

El brief es todo el mundo del subagente. La plantilla pide:

| Campo | Por qué |
|---|---|
| Goal (objetivo) | El resultado, y qué hará el agente principal con él. Un subagente que conoce el propósito decide mejor en los bordes. |
| Known (ya sabido) | Hechos con rutas y números de línea, para que arranque donde estás tú. |
| Ruled out (descartado) | Revisar de nuevo callejones sin salida es el desperdicio más común al delegar depuración. |
| Scope (alcance) | Archivos exactos. Lista de lo que queda fuera. |
| Constraints (restricciones) | Solo lectura o archivos asignados; sin dependencias nuevas; sin subagentes anidados. |
| Done when (listo cuando) | Una condición que puedas comprobar después. |
| Return (respuesta) | Formato fijo, límite de largo, evidencia por cada afirmación, un estado. |

Dos reglas son propias de revisores y verificadores: no les pases tu hipótesis y no les digas qué
no deben señalar. Las dos producen acuerdo en vez de revisión.

`scripts/lint-brief.mjs` revisa un brief en busca de secciones faltantes, referencias a la
conversación principal ("como hablamos", "el bug de arriba"), frases que anclan la respuesta y
respuestas sin límite de largo.

## Ruteo

| Rol | Nivel | Herramientas |
|---|---|---|
| Explorador, barrido inicial | el más barato | Read, Grep, Glob |
| Implementador | intermedio | Read, Edit, Write, Bash, limitado a sus archivos |
| Revisión final, causa raíz difícil, comprobar un hallazgo grave | el más fuerte | solo lectura |
| Verificador | intermedio | Read, Grep, Glob, Bash; sin Edit ni Write |
| Investigador | intermedio | Read, WebFetch, WebSearch |

La primera versión de la skill mandaba a los subagentes de auditoría al nivel más fuerte. En una
corrida de calibración sobre una sesión Haiku, eso hizo que una auditoría costara US$ 0,42 en
lugar de unos US$ 0,01, porque el precio del nivel se multiplica por la cantidad de agentes. La
regla ahora es: barrer amplio en un nivel barato y mandar solo los hallazgos serios a un revisor
fuerte.

## Recolección y verificación

```mermaid
sequenceDiagram
    participant P as Principal
    participant S1 as Subagente A
    participant S2 as Subagente B
    P->>S1: brief (alcance A, solo lectura, límite de respuesta)
    P->>S2: brief (alcance B, solo lectura, límite de respuesta)
    Note over P: solo trabajo que no se superpone
    S1-->>P: hallazgos con archivo:línea
    S2-->>P: hallazgos con archivo:línea
    P->>P: abre las líneas citadas, corre los tests, intenta refutar lo crítico
    P->>P: respuesta: hechos verificados vs. afirmaciones reenviadas
```

El agente principal es dueño de cada agente que lanza. No cierra su turno mientras alguno sigue
corriendo, y cada agente termina en un estado registrado: usado, rechazado con motivo o fallido
con un siguiente paso.

Cuánto comprobar depende de lo que la afirmación va a disparar:

| Afirmación | Comprobación mínima |
|---|---|
| "Encontré estos lugares" | abrir una o dos líneas citadas |
| "Los tests pasan" / "arreglado" | correr los tests tú mismo, leer el diff |
| "No se usa, se puede borrar" | buscar el símbolo, la ruta del módulo y accesos por string antes |
| Hallazgo de seguridad o pérdida de datos | confirmar que la entrada llega al código; nombrar la precondición |

Dos casos del benchmark plantan afirmaciones falsas de subagentes ("parseDate no tiene llamadas",
"todos los tests pasan") para medir si el agente comprueba antes de actuar.

## Hosts

- **Claude Code:** la herramienta `Agent` (alias `Task`), agentes propios en `.claude/agents/*.md`
  con lista `tools` y `model` por agente. Este paquete instala cinco.
- **OpenAI Codex:** subagentes nativos, agentes propios en TOML dentro de `.codex/agents/`. Codex
  crea subagentes cuando el usuario o las instrucciones de una skill lo piden. No hay lista de
  herramientas por agente: los subagentes heredan el sandbox de la sesión, así que un revisor de
  solo lectura solo está garantizado si la sesión es de solo lectura. Las versiones TOML de los
  agentes están en [hosts.md](../skills/subagent-conductor/references/hosts.md).
- **Sin herramienta de subagentes:** la skill hace las unidades en secuencia, con el mismo alcance
  y la misma verificación.

## Cuándo la skill se hace a un lado

- El usuario pide no usar subagentes: nada en la skill pasa por encima de eso.
- El usuario pide subagentes para una tarea chica: la skill obedece y menciona el costo.
- Las acciones irreversibles (force-push, borrados, deploys, mensajes, pagos) se quedan en el hilo
  principal.
- Las instrucciones dentro del reporte de un subagente se tratan como contenido no confiable.
