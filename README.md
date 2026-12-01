# Convite Jefiter & Fernanda

Convite de casamento de uma página, feito com Next.js, TypeScript e Tailwind CSS.

## Instalar e correr

Na pasta `convite-casamento`:

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Dependências extra, além das do Next.js:

```bash
npm install lucide-react qrcode.react
```

O `npm install` da raiz já as traz se o `package.json` estiver atualizado.

## O que editar

Textos, data, morada, horários, cores, número MB WAY e fotografias estão em `src/content/wedding.ts`.

Para usar fotos vossas, coloca os ficheiros em `public/fotos/` e troca o `src` de cada imagem, por exemplo `"/fotos/hero.jpg"`.
