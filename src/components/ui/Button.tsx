import Link from 'next/link';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'ink' | 'secondary' | 'ghost' | 'inverse';
type Size = 'md' | 'lg';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-sea text-white hover:bg-[#0c3354] shadow-sm',
  ink: 'bg-ink text-white hover:bg-sea shadow-sm',
  secondary: 'bg-white text-ink border border-ink/25 hover:border-ink hover:bg-ink hover:text-white shadow-xs',
  ghost: 'text-sea hover:bg-sea-soft',
  inverse: 'bg-white text-ink hover:bg-ground shadow-sm',
};

const SIZES: Record<Size, string> = {
  md: 'min-h-11 px-5 text-sm',
  lg: 'min-h-12 px-6 text-[15px]',
};

const base =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold transition-[background,color,border-color,transform] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50';

interface Common {
  variant?: Variant;
  size?: Size;
}

export function Button({ variant = 'primary', size = 'md', className, ...props }: Common & ComponentProps<'button'>) {
  return <button className={cn(base, VARIANTS[variant], SIZES[size], className)} {...props} />;
}

export function ButtonLink({ variant = 'primary', size = 'md', className, ...props }: Common & ComponentProps<typeof Link>) {
  return <Link className={cn(base, VARIANTS[variant], SIZES[size], className)} {...props} />;
}
