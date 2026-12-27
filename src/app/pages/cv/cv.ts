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
  readonly newBeginningsImages: LightboxImage[] = [
    {
      src: '/images/new-beginnings-poster.webp',
      alt: "New Beginnings 2027 announcement by Manhattan Arts International with He won't bite by Olga Ovchinnikova",
      label: 'New Beginnings exhibition announcement',
      link: {
        href: 'https://manhattanarts.com/about-our-new-beginnings-2027-online-exhibition/',
        label: 'Exhibition on Manhattan Arts',
      },
    },
    {
      src: '/images/new-beginnings-instagram.webp',
      alt: 'Manhattan Arts International curator Renee Phillips announcing New Beginnings 2027 on Instagram',
      label: 'New Beginnings announcement on Instagram',
      link: {
        href: 'https://www.instagram.com/p/Dg3DWRQKz-8/',
        label: 'Announcement on Instagram',
      },
    },
  ];

  readonly newLightImages: LightboxImage[] = [
    {
      src: '/images/new-light-poster.webp',
      alt: "New Light exhibition poster from A² Gallery with He won't bite by Olga Ovchinnikova",
      label: 'New Light exhibition poster',
      link: {
        href: 'https://asquaredgallery.art',
        label: 'Exhibition on A² Gallery',
      },
    },
    {
      src: '/images/new-light-certificate.webp',
      alt: 'Certificate of participation in New Light international online exhibition, A² Gallery',
      label: 'Certificate of participation',
      link: {
        href: '/docs/New-Light-Certificate-Olga-Ovchinnikova.pdf',
        label: 'Certificate of Participation',
      },
    },
  ];

  readonly colourMoodImages: LightboxImage[] = [
    {
      src: '/images/colour-mood-artsy-show.webp',
      alt: 'Colour and Mood exhibition page on Artsy with Hold On by Olga Ovchinnikova on the exhibition poster',
      label: 'Colour and Mood on Artsy',
      link: {
        href: 'https://www.artsy.net/show/association-of-global-online-painters-colour-and-mood',
        label: 'Exhibition on Artsy',
      },
    },
    {
      src: '/images/colour-mood-artsy-about.webp',
      alt: 'Colour and Mood press release on Artsy naming Hold On by Olga Ovchinnikova as the cover artwork',
      label: 'Colour and Mood on Artsy — about the exhibition',
    },
    {
      src: '/images/colour-mood-artsy-works.webp',
      alt: 'He won\'t bite, Overthinking and Hold On by Olga Ovchinnikova in the Colour and Mood exhibition on Artsy',
      label: 'Colour and Mood on Artsy — exhibited works',
    },
    {
      src: '/images/colour-mood-artsy-he-wont-bite.webp',
      alt: 'He won\'t bite by Olga Ovchinnikova on Artsy, shown in the Colour and Mood exhibition',
      label: 'He won\'t bite on Artsy',
      link: {
        href: 'https://www.artsy.net/artwork/olga-ovchinnikova-he-wont-bite',
        label: 'He won\'t bite on Artsy',
      },
    },
    {
      src: '/images/colour-mood-artsy-overthinking.webp',
      alt: 'Overthinking by Olga Ovchinnikova on Artsy, shown in the Colour and Mood exhibition',
      label: 'Overthinking on Artsy',
      link: {
        href: 'https://www.artsy.net/artwork/olga-ovchinnikova-overthinking',
        label: 'Overthinking on Artsy',
      },
    },
    {
      src: '/images/colour-mood-artsy-hold-on.webp',
      alt: 'Hold On by Olga Ovchinnikova on Artsy, shown in the Colour and Mood exhibition',
      label: 'Hold On on Artsy',
      link: {
        href: 'https://www.artsy.net/artwork/olga-ovchinnikova-hold-on',
        label: 'Hold On on Artsy',
      },
    },
    {
      src: '/images/colour-mood-artist-profile.webp',
      alt: 'Olga Ovchinnikova artist profile on AGOP ART with works from the Colour and Mood exhibition',
      label: 'Artist profile on AGOP ART',
      link: {
        href: 'https://art.globalpainters.net/olga-ovchinnikova/',
        label: 'Artist profile on AGOP ART',
      },
    },
    {
      src: '/images/colour-mood-agop-exhibition.webp',
      alt: 'Colour and Mood exhibition page on AGOP ART with Hold On by Olga Ovchinnikova as the cover',
      label: 'Colour and Mood on AGOP ART',
      link: {
        href: 'https://art.globalpainters.net/colour-and-mood/',
        label: 'Exhibition on AGOP ART',
      },
    },
    {
      src: '/images/colour-mood-agop-catalogue.webp',
      alt: 'Colour and Mood exhibition catalogue preview on AGOP ART with Hold On on the cover',
      label: 'Colour and Mood on AGOP ART — exhibition catalogue',
    },
    {
      src: '/images/colour-mood-agop-archive.webp',
      alt: 'AGOP online exhibitions archive featuring Colour and Mood with Hold On by Olga Ovchinnikova',
      label: 'Colour and Mood on AGOP ART — online exhibitions',
    },
    {
      src: '/images/colour-mood-catalogue-01.webp',
      alt: 'Colour and Mood exhibition catalogue cover with Hold On by Olga Ovchinnikova',
      label: 'Exhibition catalogue — cover',
      link: {
        href: '/docs/Colour-and-Mood-Catalogue-Olga-Ovchinnikova.pdf',
        label: 'Exhibition catalogue',
      },
    },
    {
      src: '/images/colour-mood-catalogue-02.webp',
      alt: 'Colour and Mood exhibition catalogue introduction',
      label: 'Exhibition catalogue — introduction',
    },
    {
      src: '/images/colour-mood-catalogue-03.webp',
      alt: 'Colour and Mood exhibition catalogue list of participating artists',
      label: 'Exhibition catalogue — participating artists',
    },
    {
      src: '/images/colour-mood-catalogue-21.webp',
      alt: 'Colour and Mood exhibition catalogue page about Olga Ovchinnikova with He won\'t bite, Hold On and Overthinking',
      label: 'Exhibition catalogue — Olga Ovchinnikova',
    },
    {
      src: '/images/colour-mood-certificate.webp',
      alt: 'Certificate of participation in the Colour and Mood international online exhibition by AGOP',
      label: 'Certificate of Participation',
      link: {
        href: '/docs/AGOP-CM-C9A7F0BE2635.pdf',
        label: 'Certificate of Participation',
      },
    },
  ];

  readonly exhibitionImages: LightboxImage[] = [
    {
      src: '/images/wing-flight-artwork.jpg',
      alt: 'Not ready yet by Olga Ovchinnikova, exhibited in Wings, Birds and Flight 2026',
      label: 'Exhibition catalogue — artwork',
      link: {
        href: 'https://www.no35gallery.co.uk/group-exhibitions/wing-3',
        label: 'Artwork in catalogue',
      },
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
      link: {
        href: '/images/wing-flight-certificate.png',
        label: 'Certificate of Participation',
      },
    },
  ];

  readonly beyondBoundariesImages: LightboxImage[] = [
    {
      src: '/images/bb.webp',
      alt: 'Beyond Boundaries exhibition poster with artwork, exhibition details and participant list',
      label: 'Beyond Boundaries exhibition documentation',
      link: {
        href: 'https://www.instagram.com/p/Dc4JtBUCFZv/',
        label: 'Instagram announcement',
      },
    },
    {
      src: '/images/bb-details.webp',
      alt: 'Beyond Boundaries exhibition details with dates, venue and organiser',
      label: 'Beyond Boundaries exhibition details',
      link: {
        href: 'https://www.artrabbit.com/events/beyond-boundaries-2026',
        label: 'About on ArtRabbit',
      },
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
