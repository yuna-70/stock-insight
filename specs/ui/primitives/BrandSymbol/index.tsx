import type { ImgHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../cn';
import brandSymbolIdleSrc from '../../../assets/brand-symbol.webp';
import brandSymbolSearchingSrc from '../../../assets/brand-symbol-searching.webp';
import brandSymbolReadingSrc from '../../../assets/brand-symbol-reading.webp';
import brandSymbolWritingSrc from '../../../assets/brand-symbol-writing.webp';
import brandSymbolErrorSrc from '../../../assets/brand-symbol-error.webp';

export type BrandSymbolPose = 'idle' | 'searching' | 'reading' | 'writing' | 'error';

const POSE_SRC: Record<BrandSymbolPose, string> = {
  idle: brandSymbolIdleSrc,
  searching: brandSymbolSearchingSrc,
  reading: brandSymbolReadingSrc,
  writing: brandSymbolWritingSrc,
  error: brandSymbolErrorSrc,
};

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
    VariantProps<typeof symbolSizeVariants> {
  /** 캐릭터 표정·포즈 (기본: idle) */
  pose?: BrandSymbolPose;
}

export function BrandSymbol({
  size = 'md',
  pose = 'idle',
  alt = '',
  className,
  ...props
}: BrandSymbolProps) {
  return (
    <img
      src={POSE_SRC[pose]}
      alt={alt}
      draggable={false}
      decoding="async"
      className={cn(symbolSizeVariants({ size }), className)}
      {...props}
    />
  );
}
