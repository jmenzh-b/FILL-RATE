export interface MixDetail {

  tipo: string;

  requerido: number;

  mixEntregado: number;

  surtido: number;

  entregado: number;

  diferencia: number;

  diferenciaPorcentaje: number;

  cumplimiento: number;

}



export interface MixSummary {

  categoria: string;

  tipo: string;

  requerido: number;

  mixPorcentaje: number;

  surtido: number;

  entregado: number;

  diferencia: number;

  diferenciaPorcentaje: number;

  cumplimiento: number;

  detalles?: MixDetail[];

}