import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32">
      <p className="font-mono text-sm font-bold text-muted">404</p>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-ink sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-[15px]">
        That route isn&apos;t on our map. Head back to the 30 Libyan destinations, check the Reality Index, or open the
        visa and logistics guide.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/destinations" variant="primary" size="lg">
          Explore 30 sights <ArrowRight className="size-4" aria-hidden />
        </ButtonLink>
        <Link
          href="/"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/25 bg-white px-6 text-sm font-semibold text-ink hover:border-ink hover:bg-ink hover:text-white"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
