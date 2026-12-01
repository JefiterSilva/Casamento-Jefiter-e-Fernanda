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

## Build de produção

```bash
npm run build
npm start
```

## Deploy na Vercel

O projeto é Next.js App Router e não precisa de `vercel.json`. Liga o repositório em [vercel.com/new](https://vercel.com/new):

1. Importa `JefiterSilva/Casamento-Jefiter-e-Fernanda`.
2. Framework: Next.js (detetado automaticamente).
3. Build command: `npm run build`.
4. Output: `.next` (automático).
5. Opcional: define `NEXT_PUBLIC_SITE_URL` com o domínio final (por exemplo `https://casamento.teu-dominio.pt`).

O Node 20+ está indicado em `package.json` (`engines`) e `.nvmrc`.

## O que editar

Textos, data, morada, horários, cores, número MB WAY e fotografias estão em `src/content/wedding.ts`.

Para usar fotos vossas, coloca os ficheiros em `public/fotos/` e troca o `src` de cada imagem, por exemplo `"/fotos/hero.jpg"`.
