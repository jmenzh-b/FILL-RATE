"use client";

import { FileSpreadsheet, CalendarDays } from "lucide-react";
import { useDashboardStore } from "@/store/dashboardStore";
import CountryBadge from "@/components/ui/CountryBadge";

export default function DashboardHeader() {

  const summary = useDashboardStore(
    (state) => state.summary
  );

  const filters = useDashboardStore(
    (state) => state.filters
  );


  const today = new Date().toLocaleDateString(
    "es-SV",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }
  );


  return (

    <header className="
      sticky
      top-0
      z-50
      border-b
      border-zinc-800
      bg-zinc-950/80
      backdrop-blur-xl
    ">

      <div className="
        mx-auto
        flex
        h-20
        max-w-7xl
        items-center
        justify-between
        px-6
      ">


        <div className="flex items-center gap-4">


          <div>

            <h1 className="
              text-3xl
              font-bold
              tracking-tight
              text-white
            ">
              FILL RATE
            </h1>


            <p className="
              mt-1
              text-sm
              text-zinc-400
            ">
              Dashboard
            </p>

          </div>


          <CountryBadge
            country={
              filters?.pais || "TODOS LOS PAISES"
            }
          />


        </div>



        <div className="flex items-center gap-6">


          <div className="
            hidden
            items-center
            gap-3
            rounded-2xl
            border
            border-zinc-800
            bg-zinc-900
            px-4
            py-3
            md:flex
          ">


            <CalendarDays
              size={20}
              className="text-cyan-400"
            />


            <div>

              <p className="
                text-xs
                uppercase
                tracking-wider
                text-zinc-500
              ">
                Fecha
              </p>


              <p className="
                text-sm
                font-medium
                text-white
              ">
                {today}
              </p>


            </div>


          </div>



          <div className="
            flex
            items-center
            gap-3
            rounded-2xl
            border
            border-zinc-800
            bg-zinc-900
            px-4
            py-3
          ">


            <FileSpreadsheet
              size={20}
              className="text-emerald-400"
            />


            <div>

              <p className="
                text-xs
                uppercase
                tracking-wider
                text-zinc-500
              ">
                Registros
              </p>


              <p className="
                text-sm
                font-semibold
                text-white
              ">
                {summary?.registros ?? 0}
              </p>


            </div>


          </div>


        </div>


      </div>


    </header>

  );

}