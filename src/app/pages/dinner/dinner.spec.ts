import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dinner } from './dinner';

describe('Dinner', () => {
  let component: Dinner;
  let fixture: ComponentFixture<Dinner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dinner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dinner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
