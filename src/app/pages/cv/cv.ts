import {Component, inject} from '@angular/core';
import {Meta} from '@angular/platform-browser';

import {
  ImageLightbox,
  LightboxImage,
} from '../../components/image-lightbox/image-lightbox';

@Component({
  imports: [ImageLightbox],
  selector: 'app-cv',
  styleUrl: './cv.scss',
  templateUrl: './cv.html',
})
export class Cv {
  readonly exhibitionImages: LightboxImage[] = [
    {
      src: '/images/wing-flight-artwork.jpg',
      alt: 'Not ready yet by Olga Ovchinnikova, exhibited in Wings, Birds and Flight 2026',
      label: 'Exhibition catalogue — artwork',
    },
    {
      src: '/images/wing-flight-artist-profile.jpg',
      alt: 'Olga Ovchinnikova artist profile from the Wings, Birds and Flight exhibition catalogue',
      label: 'Exhibition catalogue — artist profile',
    },
    {
      src: '/images/wing-flight-certificate.png',
      alt: 'Certificate of participation in Wings, Birds and Flight International Exhibition 2026',
      label: 'Certificate of participation',
    },
  ];

  readonly beyondBoundariesImages: LightboxImage[] = [
    {
      src: '/images/bb.webp',
      alt: 'Beyond Boundaries exhibition poster with artwork, exhibition details and participant list',
      label: 'Beyond Boundaries exhibition documentation',
    },
    {
      src: '/images/bb-details.webp',
      alt: 'Beyond Boundaries exhibition details with dates, venue and organiser',
      label: 'Beyond Boundaries exhibition details',
    },
    {
      src: '/images/bb-about.webp',
      alt: 'Beyond Boundaries exhibition description, organiser, curator and participant list',
      label: 'Beyond Boundaries exhibition overview',
    },
  ];

  private readonly meta = inject(Meta);

  constructor() {
    this.meta.updateTag({
      name: 'description',
      content: 'Explore the curriculum vitae of contemporary artist Olga Ovchinnikova, including her artistic experience and achievements.'
    });
  }
}
