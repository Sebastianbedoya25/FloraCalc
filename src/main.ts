import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

import { AppComponent } from './app/app.component';
import { ManufacturingCalculatorComponent } from './app/manufacturing-calculator/manufacturing-calculator';
import { ProductTypeComponent } from './app/product-type-component/product-type-component';

const routes = [
  { path: '', component: ManufacturingCalculatorComponent },
  { path: 'product-type', component: ProductTypeComponent },
];

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes)],
}).catch(err => console.error(err));