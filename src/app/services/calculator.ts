import { Injectable } from '@angular/core';
import teData from '../../assets/data/te-data.json';

export interface CalculoParams {
  totalTallos: number;
  numTallosPorRamo: number;
  ramosPorReceta: number;
  mesasPorNivel: {
    1: number;
    2: number;
    3: number;
  };
  producto: string;
  cliente: string;
}

@Injectable({
  providedIn: 'root'
})
export class CalculatorService {

  calcularOrden(params: CalculoParams) {

    const {
      totalTallos,
      numTallosPorRamo,
      ramosPorReceta,
      mesasPorNivel,
      producto,
      cliente
    } = params;

    // 1️⃣ Total de ramos
    const totalRamos = totalTallos / numTallosPorRamo;

    // 2️⃣ Total de mesas
    const totalMesas = totalRamos / ramosPorReceta;

    // 3️⃣ Tallos por mesa
    const tallosPorMesa = numTallosPorRamo * ramosPorReceta;

    // 4️⃣ Distribución por nivel
    const tallosPorNivel: Record<number, number> = {
      1: mesasPorNivel[1] * tallosPorMesa,
      2: mesasPorNivel[2] * tallosPorMesa,
      3: mesasPorNivel[3] * tallosPorMesa
    };

    const ramosPorNivel: Record<number, number> = {
      1: tallosPorNivel[1] / numTallosPorRamo,
      2: tallosPorNivel[2] / numTallosPorRamo,
      3: tallosPorNivel[3] / numTallosPorRamo
    };

    // 5️⃣ Tiempo BQ por nivel (s / ramo)
    const tiempoBQPorNivel: Record<number, number> = { 1: 0, 2: 0, 3: 0 };

    // 6️⃣ Tiempo receta (s)
    const tiempoRecetaPorNivel: Record<number, number> = { 1: 0, 2: 0, 3: 0 };

    // 7️⃣ Tiempo receta (h)
    const tiempoRecetaHorasPorNivel: Record<number, number> = { 1: 0, 2: 0, 3: 0 };

    // 8️⃣ Rendimiento colaborador
    const rendimientoColaboradorPorNivel: Record<number, number> = { 1: 0, 2: 0, 3: 0 };

    // 9️⃣ Tiempo total con suplementos (h)
    const tiempoTotalConSuplementosPorNivel: Record<number, number> = { 1: 0, 2: 0, 3: 0 };

    // 🔟 Rendimiento por hora (tallos)
    const rendimientoPorHoraPorNivel: Record<number, number> = { 1: 0, 2: 0, 3: 0 };

    ([1, 2, 3] as const).forEach(nivel => {

      // 🔹 Si mesasPorNivel es <= 0, saltamos este nivel
      if (mesasPorNivel[nivel] <= 0) {
        tiempoBQPorNivel[nivel] = 0;
        tiempoRecetaPorNivel[nivel] = 0;
        tiempoRecetaHorasPorNivel[nivel] = 0;
        rendimientoColaboradorPorNivel[nivel] = 0;
        tiempoTotalConSuplementosPorNivel[nivel] = 0;
        rendimientoPorHoraPorNivel[nivel] = 0;
        return; // ignorar este nivel
      }

      const dataNivel =
        (teData as any)?.[producto]
        ?.[cliente]
        ?.[String(numTallosPorRamo)]
        ?.[String(nivel)];

      if (!dataNivel) {
        throw new Error(`No hay datos para ${producto} - ${cliente} - ${numTallosPorRamo} - nivel ${nivel}`);
      }

      // 📘 Promedios desde JSON
      const bajarFlorXTallo = dataNivel['Bajar la flor x tallo'];
      const lecturaReceta = dataNivel['Lectura de la receta'];
      const marcarCapuchon = dataNivel['Marcar capuchon und s'];
      const construccionProductoXT = dataNivel['Construcción producto x T'];
      const corteRamo = dataNivel['Corte ramo'];
      const colocarDobleCaucho = dataNivel['Colocar doble caucho'];
      const colocarCaucho = dataNivel['colocar caucho'];
      const colocarComida = dataNivel['Colocar comida'];
      const colocarCapuchon = dataNivel['Colocar capuchón'];
      const ajustarCaucho = dataNivel['Ajustar caucho'];
      const desplazamiento = dataNivel['Desplazamiento'];

      // ⏱️ Tiempo BQ por ramo
      tiempoBQPorNivel[nivel] =
        (construccionProductoXT * numTallosPorRamo) +
        corteRamo +
        colocarCaucho +
        colocarDobleCaucho +
        colocarComida +
        colocarCapuchon +
        ajustarCaucho +
        desplazamiento;

      // ⏱️ Tiempo receta (s)
      tiempoRecetaPorNivel[nivel] =
        (tiempoBQPorNivel[nivel] * ramosPorReceta) +
        (bajarFlorXTallo * tallosPorMesa) +
        lecturaReceta +
        (marcarCapuchon * ramosPorReceta);

      // ⏱️ Tiempo receta (h)
      tiempoRecetaHorasPorNivel[nivel] =
        tiempoRecetaPorNivel[nivel] / 3600;

      // ⚙️ Rendimiento colaborador
      rendimientoColaboradorPorNivel[nivel] =
        tiempoRecetaHorasPorNivel[nivel] > 0
          ? tallosPorMesa / tiempoRecetaHorasPorNivel[nivel]
          : 0;

      // ⏱️ Tiempo total con suplementos (h)
      tiempoTotalConSuplementosPorNivel[nivel] =
        tiempoRecetaHorasPorNivel[nivel] * 1.15;

      // ⚡ Rendimiento por hora (tallos)
      rendimientoPorHoraPorNivel[nivel] =
        tiempoTotalConSuplementosPorNivel[nivel] > 0
          ? tallosPorNivel[nivel] / tiempoTotalConSuplementosPorNivel[nivel]
          : 0;
    });

    // 🔝 Máximo tiempo total con suplementos
    const maxTiempoTotalConSuplementos = Math.max(
      ...Object.values(tiempoTotalConSuplementosPorNivel)
    );

    const rendimientoPorHora = totalTallos / maxTiempoTotalConSuplementos;

    // 🔚 Resultado
    return {
      totalRamos,
      totalMesas,
      tallosPorMesa,
      tallosPorNivel,
      ramosPorNivel,
      tiempoBQPorNivel,
      tiempoRecetaPorNivel,
      tiempoRecetaHorasPorNivel,
      rendimientoColaboradorPorNivel,
      tiempoTotalConSuplementosPorNivel,
      rendimientoPorHoraPorNivel,
      maxTiempoTotalConSuplementos,
      rendimientoPorHora
    };
  }
}
