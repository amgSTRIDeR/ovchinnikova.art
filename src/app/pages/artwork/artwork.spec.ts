import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter, convertToParamMap } from '@angular/router';
import { ArtworkPage } from './artwork';
import { ARTWORK_DETAIL_IMAGE_SIZES } from '../../data/artwork-images';

describe('ArtworkPage', () => {
  let component: ArtworkPage;
  let fixture: ComponentFixture<ArtworkPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArtworkPage],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {snapshot: {paramMap: convertToParamMap({slug: 'hold-on'})}},
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ArtworkPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('uses responsive image candidates in the detail view and fullscreen view', () => {
    const image: HTMLImageElement = fixture.nativeElement.querySelector('.artwork-image');

    expect(image.sizes).toBe(ARTWORK_DETAIL_IMAGE_SIZES);
    expect(image.srcset).toContain('/images/hold-on-256w.webp 256w');
    expect(image.srcset).toContain('/images/hold-on-1100w.webp 1100w');
    expect(image.getAttribute('src')).toBe('/images/hold-on-1100w.webp');

    image.click();
    fixture.detectChanges();

    const fullscreenImage: HTMLImageElement =
      fixture.nativeElement.querySelector('.artwork-image-fullscreen');
    expect(fullscreenImage.sizes).toBe('100vw');
  });
});
