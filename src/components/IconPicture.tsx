import { getIconSources } from '../data/icons';

interface IconPictureProps {
  slug: string;
  alt: string;
  variant: 'ambient' | 'bare';
  size: number;
  sizesAttr?: string;
  priority?: boolean;
  className?: string;
}

export function IconPicture({
  slug,
  alt,
  variant,
  size,
  sizesAttr,
  priority = false,
  className = '',
}: IconPictureProps) {
  const { avifSrcSet, webpSrcSet, fallback } = getIconSources(slug, variant);
  const resolvedSizes = sizesAttr ?? `${size}px`;

  return (
    <picture className="block h-full w-full">
      <source type="image/avif" srcSet={avifSrcSet} sizes={resolvedSizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={resolvedSizes} />
      <img
        src={fallback}
        alt={alt}
        width={size}
        height={size}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        draggable={false}
        className={className}
      />
    </picture>
  );
}
