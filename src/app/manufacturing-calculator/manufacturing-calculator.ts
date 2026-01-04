import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-manufacturing-calculator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manufacturing-calculator.html',
  styleUrls: ['./manufacturing-calculator.scss'],
})
export class ManufacturingCalculatorComponent {
  constructor(private router: Router) { }

  formData = {
    TotalTallos: 0,
    NumTallos: 0,
    RamosPorReceta: 0,
    MesaPorNivel1: 0,
    MesaPorNivel2: 0,
    MesaPorNivel3: 0
  };

  onSubmit(): void {
    console.log('Formulario enviado', this.formData);
    this.router.navigate(['/product-type'], { state: { formData: this.formData } });
  }
}