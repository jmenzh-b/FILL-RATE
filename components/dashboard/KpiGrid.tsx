"use client";

import KpiCard from "./KpiCard";

import {
  PackageCheck,
  Truck,
  TrendingDown,
  Gauge,
} from "lucide-react";


interface KpiGridProps {

  surtido?: number;

  entregado?: number;

  diferencia?: number;

  cumplimiento?: number;

}




function formatNumber(
  value?: number
){

  return (
    value ?? 0
  ).toLocaleString(
    "es-SV"
  );

}




function formatPercent(
  value?: number
){

  return `${Math.round(
    value ?? 0
  )}%`;

}





export default function KpiGrid({

  surtido = 0,

  entregado = 0,

  diferencia = 0,

  cumplimiento = 0,

}:KpiGridProps){



  return (

    <section

      className="
        grid
        grid-cols-1
        gap-3
        sm:grid-cols-2
        xl:grid-cols-4
      "

    >



      <KpiCard

        title="Surtido"

        value={
          formatNumber(surtido)
        }

        subtitle="Planificado"

        icon={
          <PackageCheck size={18}/>
        }

        variant="blue"

      />





      <KpiCard

        title="Entregado"

        value={
          formatNumber(entregado)
        }

        subtitle="Real"

        icon={
          <Truck size={18}/>
        }

        variant="green"

      />






      <KpiCard

        title="Diferencia"

        value={

          diferencia >= 0

            ? `+${formatNumber(diferencia)}`

            : formatNumber(diferencia)

        }

        subtitle="Solicitado vs recibido"

        icon={
          <TrendingDown size={18}/>
        }

        variant="orange"

      />






      <KpiCard

        title="Cumplimiento"

        value={
          formatPercent(
            cumplimiento
          )
        }

        subtitle="Fill Rate"

        icon={
          <Gauge size={18}/>
        }

        variant="purple"

      />



    </section>

  );

}