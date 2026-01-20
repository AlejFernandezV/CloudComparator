import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComparatorHome } from './comparator-home';

describe('ComparatorHome', () => {
  let component: ComparatorHome;
  let fixture: ComponentFixture<ComparatorHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComparatorHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComparatorHome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
