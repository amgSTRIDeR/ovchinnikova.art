export const ARTWORK_IMAGE_WIDTHS = [256, 400, 560, 800, 1100] as const;

export const ARTWORK_GALLERY_IMAGE_SIZES =
  '(max-width: 600px) calc(100vw - 40px), ' +
  '(max-width: 820px) calc((100vw - 68px) / 2), ' +
  '(max-width: 1100px) calc((100vw - 308px) / 2), ' +
  'calc((100vw - 366px) / 3)';

export const ARTWORK_DETAIL_IMAGE_SIZES =
  '(max-width: 999px) calc(100vw - 40px), calc(50vw - 56px)';

export function artworkImageSrcset(image: string): string {
  return ARTWORK_IMAGE_WIDTHS
    .map(width => `${image.replace('.webp', `-${width}w.webp`)} ${width}w`)
    .join(', ');
}
