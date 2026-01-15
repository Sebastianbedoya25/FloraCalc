import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CalculatorService } from '../services/calculator';

@Component({
  selector: 'app-product-type',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-type-component.html',
  styleUrls: ['./product-type-component.scss'],
})
export class ProductTypeComponent implements OnInit {

  productType = '';
  clientType = '';

  formData: any = {};

  result: any = null;
  showForm = true;

  constructor(
    private router: Router,
    private calculatorService: CalculatorService
  ) { }

  ngOnInit(): void {
    const nav = (this.router as any).getCurrentNavigation?.();
    this.formData =
      nav?.extras?.state?.['formData'] ||
      (history as any)?.state?.['formData'] ||
      {};
  }

  onContinue(): void {
    if (!this.productType || !this.clientType) {
      alert('Por favor seleccione tipo de producto y cliente.');
      return;
    }

    try {
      this.result = this.calculatorService.calcularOrden({
        TotalTallos: Number(this.formData.TotalTallos),
        NumTallos: Number(this.formData.NumTallos),
        NumArmadores: Number(this.formData.NumArmadores),
        producto: this.productType.trim().toUpperCase(), // "CB" o "BQ"
        cliente: this.clientType.trim().toUpperCase()
      });

      this.showForm = false;
      console.log('📊 Resultado del cálculo:', this.result);

    } catch (error: any) {
      console.error('❌ Error en el cálculo:', error.message);
      alert(error.message);
      this.result = null;
    }
  }

  onBack(): void {
    this.router.navigate(['/']);
  }

  formatHoursToHMS(hours: number): string {
    const totalSeconds = Math.floor(hours * 3600);
    const hh = Math.floor(totalSeconds / 3600);
    const mm = Math.floor((totalSeconds % 3600) / 60);
    const ss = totalSeconds % 60;

    return `${hh.toString().padStart(2, '0')} horas, ${mm
      .toString()
      .padStart(2, '0')} minutos y ${ss.toString().padStart(2, '0')} segundos`;
  }
}

