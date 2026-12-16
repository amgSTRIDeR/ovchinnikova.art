export const ARTWORK_IMAGE_WIDTHS = [256, 400, 560, 800, 1100] as const;

export const ARTWORK_DETAIL_IMAGE_SIZES =
  '(max-width: 999px) calc(100vw - 40px), calc(50vw - 56px)';

export function artworkImageSrcset(image: string): string {
  return ARTWORK_IMAGE_WIDTHS
    .map(width => `${image.replace('.webp', `-${width}w.webp`)} ${width}w`)
    .join(', ');
}
