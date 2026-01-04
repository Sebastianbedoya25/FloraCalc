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

  // 🆕 Resultado del cálculo
  result: any = null;

  // 🆕 Control de visibilidad del formulario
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
        totalTallos: Number(this.formData.TotalTallos),
        numTallosPorRamo: Number(this.formData.NumTallos),
        ramosPorReceta: Number(this.formData.RamosPorReceta),
        mesasPorNivel: {
          1: Number(this.formData.MesaPorNivel1),
          2: Number(this.formData.MesaPorNivel2),
          3: Number(this.formData.MesaPorNivel3)
        },
        producto: this.productType.trim().toUpperCase() as 'BQ' | 'CB',
        cliente: this.clientType.trim()
      });

      // 🆕 Solo ocultamos el formulario si no hay errores
      this.showForm = false;

      console.log('📊 Resultado del cálculo:', this.result);

    } catch (error: any) {
      // ❌ Mostrar alerta y quedarse en la misma ruta
      console.error('❌ Error en el cálculo:', error.message);
      alert(error.message);

      // ⚠️ No hacemos showForm = false, así el formulario sigue visible
      this.result = null;
    }
  }


  onBack(): void {
    this.router.navigate(['/']);
  }

  /**
 * Convierte un tiempo en horas decimales a "hh horas mm minutos ss segundos"
 * @param hours número en horas decimales
 */
  formatHoursToHMS(hours: number): string {
    const totalSeconds = Math.floor(hours * 3600); // convertir a segundos
    const hh = Math.floor(totalSeconds / 3600);
    const mm = Math.floor((totalSeconds % 3600) / 60);
    const ss = totalSeconds % 60;

    return `${hh.toString().padStart(2, '0')} horas, ${mm.toString().padStart(2, '0')} minutos y ${ss.toString().padStart(2, '0')} segundos`;
  }

}
