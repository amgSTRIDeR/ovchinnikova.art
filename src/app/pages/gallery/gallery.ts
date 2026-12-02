import {Component, inject} from '@angular/core';
import {Artwork, ARTWORKS} from '../../data/artworks.data';
import {RouterLink} from '@angular/router';
import {Meta} from '@angular/platform-browser';
import {ImageFadeDirective} from '../../directives/image-fade.directive';
import {
  ARTWORK_DETAIL_IMAGE_SIZES,
  ARTWORK_GALLERY_IMAGE_SIZES,
  artworkImageSrcset,
} from '../../data/artwork-images';

@Component({
  imports: [RouterLink, ImageFadeDirective],
  selector: 'app-gallery',
  styleUrl: './gallery.scss',
  templateUrl: './gallery.html',
})
export class Gallery {
  artworks: Artwork[] = ARTWORKS;
  readonly galleryImageSizes = ARTWORK_GALLERY_IMAGE_SIZES;
  private readonly preloadedImages = new Map<string, HTMLImageElement>();
  private readonly meta = inject(Meta);

  constructor() {
    this.meta.updateTag({
      name: 'description',
      content: 'Explore original paintings by contemporary artist Olga Ovchinnikova. Discover her artistic vision and selected artworks.'
    });
  }

  preloadArtwork(src: string): void {
    if (typeof Image === 'undefined' || this.preloadedImages.has(src)) {
      return;
    }

    const image = new Image();
    image.sizes = ARTWORK_DETAIL_IMAGE_SIZES;
    image.srcset = artworkImageSrcset(src);
    image.src = src.replace('.webp', '-1100w.webp');

    this.preloadedImages.set(src, image);
  }

  imageSrcset(src: string): string {
    return artworkImageSrcset(src);
  }
}
