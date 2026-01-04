import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductTypeComponent } from './product-type-component';

describe('ProductTypeComponent', () => {
  let component: ProductTypeComponent;
  let fixture: ComponentFixture<ProductTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductTypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductTypeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
