---
version: 1
slug: "src-components-hero-tsx"
primary_target: "src/components/Hero.tsx"
related_targets: ["src/app/globals.css"]
---

# Hero do convite

## Scope

`src/components/Hero.tsx` e o suporte visual em `src/app/globals.css`.

## Visitor mode

Read — convidados precisam compreender imediatamente quem casa, quando e a mensagem central do convite.

## Direction contract

THESIS: Papelaria botânica viva, não um cartão digital genérico. O hero une a presença material do papel de algodão a flores reais nas margens, deixando a informação respirar no centro.

OWN-WORLD: Marfim quente domina o plano, verde profundo dá voz ao texto e dourado fosco aparece apenas em raios finos de canto. Copos-de-leite brancos e mosquitinho formam uma diagonal orgânica, com caligrafia expressiva para os nomes e serifada editorial para o restante.

STORY: O convidado reconhece primeiro Jefiter e Fernanda, confirma a data e recebe o versículo como fecho íntimo. A decoração estabelece solenidade e romance sem entrar na coluna de leitura.

FIRST VIEWPORT: Em 9:16, flores entram pelo canto superior direito e inferior esquerdo, com raios dourados nos cantos opostos. Boas-vindas, nomes, data e versículo ocupam uma coluna central limpa. Em desktop, a mesma diagonal se abre horizontalmente sem ampliar os ornamentos sobre o texto.

FORM: Direção fixada pelo briefing do utilizador, estruturada no seed `844257a7`. Comp aprovada: `.impeccable/mocks/hero-comp-01.jpg`. A implementação usa texto semântico sobre placas florais sem texto, com art direction específica por breakpoint.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Constraints

- Preservar nomes, data, versículo e navegação.
- Centro sempre livre de flores.
- Primeiro uso em telemóvel/WhatsApp; desktop continua equilibrado.
- Respeitar redução de movimento e manter contraste legível.
