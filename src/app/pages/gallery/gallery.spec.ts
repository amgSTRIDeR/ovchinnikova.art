import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Gallery } from './gallery';
import { ARTWORK_GALLERY_IMAGE_SIZES } from '../../data/artwork-images';

describe('Gallery', () => {
  let component: Gallery;
  let fixture: ComponentFixture<Gallery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Gallery],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Gallery);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('uses width-based image candidates sized for the gallery grid', () => {
    const image: HTMLImageElement = fixture.nativeElement.querySelector('.artwork-card img');

    expect(image.sizes).toBe(ARTWORK_GALLERY_IMAGE_SIZES);
    expect(image.srcset).toContain('/images/hold-on-256w.webp 256w');
    expect(image.srcset).toContain('/images/hold-on-1100w.webp 1100w');
    expect(image.srcset).not.toContain(' 1x');
  });
});
