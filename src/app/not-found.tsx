import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <p className="text-[0.7rem] tracking-[0.28em] text-sage-deep uppercase">
        404
      </p>
      <h1 className="mt-3 font-serif text-4xl text-sage-deep md:text-5xl">
        Página não encontrada
      </h1>
      <p className="mt-4 max-w-md text-base leading-7 text-muted">
        Este endereço não faz parte do convite.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex h-12 items-center justify-center rounded-full bg-ink px-6 text-sm text-cream transition-colors hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        Voltar ao convite
      </Link>
    </section>
  );
}
