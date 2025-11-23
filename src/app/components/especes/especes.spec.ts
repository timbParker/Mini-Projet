import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Especes } from './especes';

describe('Especes', () => {
  let component: Especes;
  let fixture: ComponentFixture<Especes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Especes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Especes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
