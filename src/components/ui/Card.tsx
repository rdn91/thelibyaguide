import { cn } from '@/lib/utils';

export function SectionHeading({
  title,
  lede,
  className,
  id,
  as: Heading = 'h2',
}: {
  title: string;
  lede?: string;
  className?: string;
  id?: string;
  as?: 'h1' | 'h2';
}) {
  return (
    <div className={cn('max-w-2xl', className)}>
      <Heading
        id={id}
        className={cn(
          'font-display font-extrabold tracking-[-0.028em] text-ink text-balance',
          Heading === 'h1'
            ? 'text-[2.15rem] leading-[1.04] sm:text-5xl lg:text-[3.5rem]'
            : 'text-[1.75rem] leading-[1.08] sm:text-4xl lg:text-[2.65rem]',
        )}
      >
        {title}
      </Heading>
      {lede && (
        <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted text-pretty sm:mt-3 sm:text-[15px]">
          {lede}
        </p>
      )}
    </div>
  );
}
