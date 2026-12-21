import {ChangeDetectorRef, Component, ElementRef, HostListener, inject, Input, OnDestroy, ViewChild} from '@angular/core';

export interface LightboxImage {
  src: string;
  alt: string;
  label: string;
  link?: {
    href: string;
    label: string;
  };
}

interface LightboxGroup {
  link?: LightboxImage['link'];
  items: {image: LightboxImage; index: number}[];
}

@Component({
  selector: 'app-image-lightbox',
  imports: [],
  templateUrl: './image-lightbox.html',
  styleUrl: './image-lightbox.scss',
})
export class ImageLightbox implements OnDestroy {
  @Input({required: true}) images: LightboxImage[] = [];
  @Input() ariaLabel = 'Image gallery';

  @ViewChild('dialog') dialog?: ElementRef<HTMLElement>;

  activeIndex = 0;
  isOpen = false;
  canScrollStripBack = false;
  canScrollStripForward = false;

  private readonly changeDetector = inject(ChangeDetectorRef);
  private previousFocus: HTMLElement | null = null;
  private previousBodyOverflow = '';
  private touchStartX: number | null = null;

  /** Images without their own link share a card with the preceding image. */
  get groups(): LightboxGroup[] {
    const groups: LightboxGroup[] = [];

    this.images.forEach((image, index) => {
      const previous = groups[groups.length - 1];

      if (!image.link && previous) {
        previous.items.push({image, index});
      } else {
        groups.push({link: image.link, items: [{image, index}]});
      }
    });

    return groups;
  }

  /** Link of the card the active image belongs to. */
  get activeLink(): LightboxImage['link'] {
    return this.groups.find((group) =>
      group.items.some((item) => item.index === this.activeIndex),
    )?.link;
  }

  get activeImage(): LightboxImage {
    return this.images[this.activeIndex];
  }

  open(index: number): void {
    if (!this.images.length) {
      return;
    }

    this.previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    this.previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    this.activeIndex = this.normalizeIndex(index);
    this.isOpen = true;

    queueMicrotask(() => this.dialog?.nativeElement.querySelector<HTMLElement>('[data-dialog-close]')?.focus());
    this.scrollActiveThumbnailIntoView('auto');
  }

  close(): void {
    if (!this.isOpen) {
      return;
    }

    this.isOpen = false;
    document.body.style.overflow = this.previousBodyOverflow;
    this.previousFocus?.focus();
  }

  select(index: number): void {
    this.activeIndex = this.normalizeIndex(index);
    this.scrollActiveThumbnailIntoView('smooth');
  }

  previous(): void {
    this.select(this.activeIndex - 1);
  }

  next(): void {
    this.select(this.activeIndex + 1);
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (!this.isOpen) {
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
      return;
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.previous();
      return;
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.next();
      return;
    }

    if (event.key === 'Tab') {
      this.trapFocus(event);
    }
  }

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0]?.clientX ?? null;
  }

  onTouchEnd(event: TouchEvent): void {
    if (this.touchStartX === null) {
      return;
    }

    const touchEndX = event.changedTouches[0]?.clientX;
    if (touchEndX === undefined) {
      this.touchStartX = null;
      return;
    }

    const distance = touchEndX - this.touchStartX;
    this.touchStartX = null;

    if (Math.abs(distance) < 50) {
      return;
    }

    if (distance > 0) {
      this.previous();
    } else {
      this.next();
    }
  }

  ngOnDestroy(): void {
    if (this.isOpen) {
      document.body.style.overflow = this.previousBodyOverflow;
    }
  }

  /** Centres the active thumbnail in the dialog strip once the view has updated. */
  private scrollActiveThumbnailIntoView(behavior: ScrollBehavior): void {
    requestAnimationFrame(() => {
      const strip = this.getStrip();
      const active = strip?.querySelector<HTMLElement>('.lightbox-thumbnail.active');

      if (!strip || !active) {
        return;
      }

      strip.scrollTo({
        left: active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2,
        behavior,
      });
      this.updateStripArrows();
    });
  }

  /** Scrolls the dialog thumbnail strip by most of its visible width. */
  scrollStrip(direction: 1 | -1): void {
    const strip = this.getStrip();
    strip?.scrollBy({left: direction * strip.clientWidth * 0.8, behavior: 'smooth'});
  }

  /** Shows the strip arrows only when there are thumbnails hidden on that side. */
  updateStripArrows(): void {
    const strip = this.getStrip();

    this.canScrollStripBack = !!strip && strip.scrollLeft > 1;
    this.canScrollStripForward = !!strip && strip.scrollLeft + strip.clientWidth < strip.scrollWidth - 1;
    this.changeDetector.markForCheck();
  }

  private getStrip(): HTMLElement | null | undefined {
    return this.dialog?.nativeElement.querySelector<HTMLElement>('.lightbox-dialog-thumbnails');
  }

  private normalizeIndex(index: number): number {
    return (index + this.images.length) % this.images.length;
  }

  private trapFocus(event: KeyboardEvent): void {
    const focusableElements = this.dialog?.nativeElement.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
    );

    if (!focusableElements?.length) {
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }
}
