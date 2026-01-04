import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManufacturingCalculatorComponent } from './manufacturing-calculator';

describe('ManufacturingCalculatorComponent', () => {
  let component: ManufacturingCalculatorComponent;
  let fixture: ComponentFixture<ManufacturingCalculatorComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ManufacturingCalculatorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManufacturingCalculatorComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
