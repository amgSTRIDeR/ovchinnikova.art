import {Component, inject} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {Meta, Title} from '@angular/platform-browser';

import {Artwork, AVAILABILITY_LABELS, getArtwork,} from '../../data/artworks.data';
import {ImageFadeDirective} from '../../directives/image-fade.directive';
import {ARTWORK_DETAIL_IMAGE_SIZES, artworkImageSrcset} from '../../data/artwork-images';

@Component({
  selector: 'app-artwork',
  imports: [RouterLink, ImageFadeDirective],
  templateUrl: './artwork.html',
  styleUrl: './artwork.scss',
  host: {
    '(window:keydown.escape)': 'closeFullscreen()'
  }
})
export class ArtworkPage {
  isFullScreen = false;
  readonly availabilityLabels = AVAILABILITY_LABELS;
  readonly detailImageSizes = ARTWORK_DETAIL_IMAGE_SIZES;
  readonly artwork?: Artwork;
  private readonly route = inject(ActivatedRoute);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  constructor() {
    const slug = this.route.snapshot.paramMap.get('slug') ?? '';

    this.artwork = getArtwork(slug);

    if (this.artwork) {
      this.title.setTitle(
        `${this.artwork.title} — Olga Ovchinnikova`
      );

      this.meta.updateTag({
        name: 'description',
        content:
          `${this.artwork.title}, ${this.artwork.year}. ` +
          `${this.artwork.meta}. Artwork by Olga Ovchinnikova.`,
      });
    }
  }

  openFullscreen(): void {
    this.isFullScreen = true;
  }

  closeFullscreen(): void {
    this.isFullScreen = false;
  }

  imageSrcset(src: string): string {
    return artworkImageSrcset(src);
  }
}
