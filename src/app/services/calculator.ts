import { Injectable } from '@angular/core';
import teData from '../../assets/data/te-data.json';

export interface CalculoParams {
  TotalTallos: number;   // G2
  NumTallos: number;     // G3
  NumArmadores: number;  // G6
  producto: string;      // "CB" o "BQ"
  cliente: string;
}

@Injectable({
  providedIn: 'root'
})
export class CalculatorService {

  calcularOrden(params: CalculoParams) {

    const {
      TotalTallos,
      NumTallos,
      NumArmadores,
      producto,
      cliente
    } = params;

    /* =====================================================
     * 1️⃣ Buscar producto que INICIE con CB o BQ
     * ===================================================== */
    const productoKey = Object.keys(teData).find(key =>
      key.startsWith(producto)
    );

    if (!productoKey) {
      throw new Error(`No existe producto que inicie con ${producto}`);
    }

    /* =====================================================
     * 2️⃣ Buscar cliente
     * ===================================================== */
    const clienteData = (teData as any)[productoKey]?.[cliente];

    if (!clienteData) {
      throw new Error(
        `No hay datos para el cliente ${cliente} en el producto ${productoKey}`
      );
    }

    /* =====================================================
     * 3️⃣ Buscar número de tallos
     * ===================================================== */
    const dataBase = clienteData[String(NumTallos)];

    if (!dataBase) {
      throw new Error(
        `No hay datos para ${productoKey} - ${cliente} - ${NumTallos} tallos`
      );
    }

    /* =====================================================
     * 4️⃣ Datos base desde JSON
     * ===================================================== */
    const numeroRamosJson = Number(dataBase['N° de ramos']);

    const bajarFlorXTallo = Number(dataBase['Bajar la flor x tallo'] || 0);
    const lecturaReceta = Number(dataBase['Lectura de la receta'] || 0);
    const marcarCapuchon = Number(dataBase['Marcar capuchon und s'] || 0);
    const construccionProductoXT = Number(dataBase['Construcción producto x T'] || 0);
    const corteRamo = Number(dataBase['Corte ramo'] || 0);
    const colocarCaucho = Number(dataBase['colocar caucho'] || 0);
    const colocarComida = Number(dataBase['Colocar comida'] || 0);
    const colocarCapuchon = Number(dataBase['Colocar capuchón'] || 0);
    const ajustarCaucho = Number(dataBase['Ajustar caucho'] || 0);
    const desplazamiento = Number(dataBase['Desplazamiento'] || 0);
    const colocarDobleCaucho = Number(dataBase['Colocar doble caucho'] || 0);

    /* =====================================================
     * 5️⃣ Número de tallos (G16)
     * ===================================================== */
    const numeroTallos = TotalTallos / NumTallos;

    /* =====================================================
     * 6️⃣ Número de mesas (G17)
     * ===================================================== */
    const numeroMesas = numeroTallos / numeroRamosJson;

    /* =====================================================
     * 7️⃣ Tallos por mesa (G5)
     * = G4 * G3
     * ===================================================== */
    const tallosPorMesa = numeroRamosJson * NumTallos;

    /* =====================================================
     * 8️⃣ Tiempo total por BQ (s)
     * ===================================================== */
    const tiempoTotalBQ =
      (construccionProductoXT * NumTallos) +
      corteRamo +
      colocarCaucho +
      colocarComida +
      colocarCapuchon +
      ajustarCaucho +
      desplazamiento +
      colocarDobleCaucho;

    /* =====================================================
     * 9️⃣ Tiempo total orden (s)
     * ===================================================== */
    const tiempoTotalOrden =
      (
        (TotalTallos * (bajarFlorXTallo + construccionProductoXT) +
        numeroTallos * (
          marcarCapuchon +
          corteRamo +
          colocarCaucho +
          colocarComida +
          colocarCapuchon +
          ajustarCaucho +
          desplazamiento +
          colocarDobleCaucho
        ) +
        lecturaReceta * numeroMesas
      ) / NumArmadores)*1.15;

    /* =====================================================
     * 🔟 Tiempo total orden (h)
     * ===================================================== */
    const tiempoTotalOrdenHoras = tiempoTotalOrden / 3600;

    /* =====================================================
     * 1️⃣1️⃣ Tiempo total con suplementos (h)
     * ===================================================== */
    const tiempoTotalConSuplementosHoras =
      tiempoTotalOrdenHoras

    /* =====================================================
     * 1️⃣2️⃣ Rendimiento tallos / hora
     * ===================================================== */
    const rendimientoTallosHora =
      tiempoTotalConSuplementosHoras > 0
        ? TotalTallos / tiempoTotalConSuplementosHoras
        : 0;

    /* =====================================================
     * 1️⃣3️⃣ Rendimiento colaborador (tallos / h)
     * = Tallos por mesa / Tiempo total con suplementos
     * ===================================================== */
    const rendimientoColaboradorTallosHora =
      tiempoTotalConSuplementosHoras > 0
        ? tallosPorMesa / tiempoTotalConSuplementosHoras
        : 0;

    /* =====================================================
     * 🔚 Resultado final
     * ===================================================== */
    return {
      productoSeleccionado: productoKey,
      cliente,

      TotalTallos,
      NumTallos,
      NumArmadores,

      numeroRamosJson,
      numeroTallos,
      numeroMesas,
      tallosPorMesa,

      tiempoTotalBQ,                    // s
      tiempoTotalOrden,                 // s
      tiempoTotalOrdenHoras,            // h
      tiempoTotalConSuplementosHoras,   // h

      rendimientoTallosHora,
      rendimientoColaboradorTallosHora
    };
  }
}
