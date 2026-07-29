"use client";


import DashboardHeader from "./DashboardHeader";
import Sidebar from "./Sidebar";
import KpiGrid from "./KpiGrid";
import FillRateTrend from "./FillRateTrend";
import MixPanel from "./MixPanel";

import FilterBar from "@/components/filters/FilterBar";

import { useFillRateTrend } from "@/hooks/useFillRateTrend";
import { useMixPanel } from "@/hooks/useMixPanel";

import { useDashboardStore } from "@/store/dashboardStore";



export default function Dashboard() {



  const trendData =
    useFillRateTrend();



  const mixData =
    useMixPanel();



  const summary =
    useDashboardStore(
      (state) => state.summary
    );





  return (


    <div
      className="
        min-h-screen
        bg-neutral-950
      "
    >



      <DashboardHeader />




      <Sidebar />





      <main
        className="
          ml-[200px]
          min-h-screen
          overflow-auto
        "
      >



        <div
          className="
            mx-auto
            max-w-screen-2xl
            p-5
          "
        >




          <FilterBar />






          <section
            className="
              mt-5
            "
          >


            <KpiGrid

              surtido={
                summary?.surtido ?? 0
              }


              entregado={
                summary?.entregado ?? 0
              }


              diferencia={
                summary?.diferencia ?? 0
              }


              cumplimiento={
                summary?.cumplimiento ?? 0
              }

            />


          </section>








          <section
            className="
              mt-5
              grid
              gap-5
              xl:grid-cols-2
            "
          >




            <div
              className="
                min-w-0
              "
            >

              <FillRateTrend
                data={trendData}
              />

            </div>







            <div
              className="
                min-w-0
              "
            >

              <MixPanel
                data={mixData}
              />

            </div>





          </section>








          <section
            className="
              mt-5
              rounded-2xl
              border
              border-zinc-800
              bg-zinc-900
              p-5
            "
          >



            <div
              className="
                flex
                items-center
                justify-between
              "
            >


              <h2
                className="
                  text-base
                  font-semibold
                  text-white
                "
              >
                Detalle por Categoría / Tienda
              </h2>



              <span
                className="
                  text-xs
                  text-zinc-500
                "
              >
                Próximo módulo
              </span>



            </div>







            <div
              className="
                mt-4
                flex
                h-72
                items-center
                justify-center
                rounded-xl
                border
                border-dashed
                border-zinc-700
                bg-zinc-950
              "
            >


              <span
                className="
                  text-sm
                  text-zinc-500
                "
              >
                Análisis detallado por tienda, semana y mezcla
              </span>


            </div>





          </section>





        </div>



      </main>



    </div>


  );


}