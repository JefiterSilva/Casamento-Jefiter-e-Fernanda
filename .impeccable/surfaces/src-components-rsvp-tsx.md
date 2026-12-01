---
version: 1
slug: "src-components-rsvp-tsx"
primary_target: "src/components/Rsvp.tsx"
related_targets: ["src/app/page.tsx","src/content/wedding.ts","src/content/types.ts","src/components/SiteHeader.tsx"]
---

# RSVP do convite

## Scope

Secção de confirmação de presença abaixo de Presente, com ligação directa ao WhatsApp.

## Visitor mode

Persuade — o convidado decide e confirma presença até 01/03/2027.

## Audience

Familiares e amigos que abrem o convite no telemóvel, muitas vezes a partir do WhatsApp.

## Job

Confirmar presença de forma imediata, sem formulário.

## Constraints

- Herdar a paleta e a tipografia do convite (cream, sand, ink, sage; script, serif, sans).
- Layout da referência: coluna centrada, título em caligrafia, sigla RSVP, texto, CTA largo.
- Não inventar contactos extra; o canal é o WhatsApp 910 330 646.
- Não reescrever o mundo visual existente.

## Direction contract

THESIS: Um recado de papelaria que pede o sim, não um formulário de eventos. A confirmação vive numa coluna íntima, centrada, e o único gesto é abrir o WhatsApp.

OWN-WORLD: Fundo sand contra o cream do presente. Título em Great Vibes, RSVP em Cormorant com tracking, corpo em Outfit no muted. CTA outlined em ink, a mesma linguagem dos botões do local, largo como o cartão da referência.

STORY: O convidado lê o pedido, vê a data-limite 01/03/2027, reconhece o número e confirma no WhatsApp com uma mensagem já pronta.

FIRST VIEWPORT: A secção não é o primeiro ecrã; no scroll, o bloco abre centrado: caligrafia no topo, RSVP abaixo, parágrafo com a data, botão outlined de largura da coluna, número em serif. Sem eyebrow, sem grelha de cartões, sem banda de contactos alheios.

FORM: Extensão local da superfície do convite; sem concept-seed. Seed key: `extension-rsvp-whatsapp`.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
