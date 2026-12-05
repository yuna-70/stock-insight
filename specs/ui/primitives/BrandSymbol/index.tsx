import type { ImgHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../cn';
import brandSymbolSrc from '../../../assets/brand-symbol.webp';

const symbolSizeVariants = cva('shrink-0 object-contain select-none', {
  variants: {
    size: {
      sm: 'h-6 w-6',
      md: 'h-8 w-8',
      lg: 'h-10 w-10',
      xl: 'h-12 w-12',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export interface BrandSymbolProps
  extends
    Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'>,
    VariantProps<typeof symbolSizeVariants> {}

export function BrandSymbol({ size = 'md', alt = '', className, ...props }: BrandSymbolProps) {
  return (
    <img
      src={brandSymbolSrc}
      alt={alt}
      draggable={false}
      decoding="async"
      className={cn(symbolSizeVariants({ size }), className)}
      {...props}
    />
  );
}
