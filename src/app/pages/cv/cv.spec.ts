import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Cv } from './cv';

describe('Cv', () => {
  let component: Cv;
  let fixture: ComponentFixture<Cv>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cv],
    }).compileComponents();

    fixture = TestBed.createComponent(Cv);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('links the No. 35 Gallery exhibition to its gallery page', () => {
    const link = fixture.nativeElement.querySelector(
      'a[href="https://www.no35gallery.co.uk/group-exhibitions/wing-3"]',
    );

    expect(link?.textContent.trim()).toBe('No. 35 Gallery');
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.getAttribute('rel')).toBe('noopener noreferrer');
  });
});
