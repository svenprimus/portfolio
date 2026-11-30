import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContentPrivacy } from './content-privacy';

describe('ContentPrivacy', () => {
  let component: ContentPrivacy;
  let fixture: ComponentFixture<ContentPrivacy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContentPrivacy],
    }).compileComponents();

    fixture = TestBed.createComponent(ContentPrivacy);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
