import {AfterViewInit, Component, ElementRef, HostListener, inject, ViewChild} from '@angular/core';
import {Artwork, ARTWORKS, AVAILABILITY_LABELS} from '../../data/artworks.data';
import {RouterLink} from '@angular/router';
import {Meta} from '@angular/platform-browser';
import {ImageFadeDirective} from '../../directives/image-fade.directive';
import {
  ARTWORK_DETAIL_IMAGE_SIZES,
  artworkImageSrcset,
} from '../../data/artwork-images';

interface GalleryRowItem {
  artwork: Artwork;
  width: number;
}

interface GalleryRow {
  height: number;
  items: GalleryRowItem[];
}

@Component({
  imports: [RouterLink, ImageFadeDirective],
  selector: 'app-gallery',
  styleUrl: './gallery.scss',
  templateUrl: './gallery.html',
})
export class Gallery implements AfterViewInit {
  artworks: Artwork[] = ARTWORKS;
  readonly availabilityLabels = AVAILABILITY_LABELS;
  @ViewChild('artworkGrid') private artworkGrid?: ElementRef<HTMLElement>;
  artworkRows: GalleryRow[] = [];

  private readonly preloadedImages = new Map<string, HTMLImageElement>();
  private readonly meta = inject(Meta);

  constructor() {
    this.artworkRows = this.createRows(900);
    this.meta.updateTag({
      name: 'description',
      content: 'Explore original paintings by contemporary artist Olga Ovchinnikova. Discover her artistic vision and selected artworks.'
    });
  }

  ngAfterViewInit(): void {
    const grid = this.artworkGrid?.nativeElement;
    if (!grid) {
      return;
    }

    this.updateRows();
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    this.updateRows();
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

  private updateRows(): void {
    const width = this.artworkGrid?.nativeElement.clientWidth ?? 0;
    if (width > 0) {
      this.artworkRows = this.createRows(width);
    }
  }

  private createRows(containerWidth: number): GalleryRow[] {
    const gap = 28;
    const targetHeight = Math.min(320, Math.max(200, containerWidth * 0.34));
    const rows: GalleryRow[] = [];
    let start = 0;

    while (start < this.artworks.length) {
      let end = start;
      let ratioSum = 0;

      while (end < this.artworks.length) {
        const ratio = this.artworks[end].aspectRatio;
        const nextRatioSum = ratioSum + ratio;
        const itemCount = end - start + 1;
        const proposedHeight = (containerWidth - gap * (itemCount - 1)) / nextRatioSum;

        if (itemCount > 1 && proposedHeight <= targetHeight) {
          const previousHeight = (containerWidth - gap * (itemCount - 2)) / ratioSum;
          if (Math.abs(previousHeight - targetHeight) <= Math.abs(proposedHeight - targetHeight)) {
            break;
          }
        }

        ratioSum = nextRatioSum;
        end++;
        if (itemCount > 1 && proposedHeight <= targetHeight) {
          break;
        }
      }

      const itemCount = end - start;
      const availableWidth = containerWidth - gap * (itemCount - 1);
      const height = Math.min(targetHeight, availableWidth / ratioSum);
      const items = this.artworks.slice(start, end).map(artwork => ({
        artwork,
        width: height * artwork.aspectRatio,
      }));

      rows.push({height, items});
      start = end;
    }

    return rows;
  }
}
