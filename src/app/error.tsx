"use client";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ reset }: ErrorProps) {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <h1 className="font-serif text-4xl text-sage-deep md:text-5xl">
        Algo correu mal
      </h1>
      <p className="mt-4 max-w-md text-base leading-7 text-muted">
        Tenta carregar o convite outra vez, por favor.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-10 inline-flex h-12 items-center justify-center rounded-full bg-ink px-6 text-sm text-cream transition-colors hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        Tentar de novo
      </button>
    </section>
  );
}
