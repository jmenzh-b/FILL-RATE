"use client";

import type { MixSummary } from "@/types/MixSummary";


interface MixPanelProps {
  data: MixSummary[];
}


function formatNumber(value: number = 0) {

  return value.toLocaleString("es-SV");

}


function formatPercent(value: number = 0) {

  return `${Math.round(value)}%`;

}



export default function MixPanel({
  data,
}: MixPanelProps) {


  if (!data.length) {

    return (

      <section
        className="
          rounded-3xl
          border
          border-zinc-800
          bg-zinc-900
          p-5
          shadow-xl
        "
      >

        <h2 className="text-xl font-semibold text-white">
          Panel de Mezcla
        </h2>


        <p className="mt-2 text-sm text-zinc-500">
          Comparativo solicitado vs recibido por tipo de mezcla
        </p>


        <div
          className="
            mt-5
            flex
            h-40
            items-center
            justify-center
            rounded-2xl
            border
            border-dashed
            border-zinc-700
            text-zinc-500
          "
        >
          Sin datos de mezcla
        </div>


      </section>

    );

  }



  return (

    <section
      className="
        rounded-3xl
        border
        border-zinc-800
        bg-zinc-900
        p-5
        shadow-xl
      "
    >


      <div className="mb-5">

        <h2
          className="
            text-xl
            font-semibold
            text-white
          "
        >
          Panel de Mezcla
        </h2>


        <p
          className="
            mt-1
            text-sm
            text-zinc-500
          "
        >
          Comparativo solicitado vs recibido por tipo de mezcla
        </p>


      </div>



      <div
        className="
          grid
          gap-4
          md:grid-cols-2
        "
      >


        {data.map((item) => {


          const diferencia =
            item.diferencia ?? 0;



          return (

            <article

              key={item.categoria}

              className="
                rounded-2xl
                border
                border-zinc-800
                bg-zinc-950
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

                <h3
                  className="
                    text-lg
                    font-semibold
                    text-white
                  "
                >
                  {item.categoria}
                </h3>


                <span
                  className="
                    rounded-full
                    bg-blue-500/10
                    px-3
                    py-1
                    text-sm
                    font-semibold
                    text-blue-400
                  "
                >
                  Mix {formatPercent(item.mixPorcentaje)}
                </span>


              </div>




              <div
                className="
                  mt-5
                  grid
                  grid-cols-2
                  gap-4
                "
              >


                <Metric
                  title="Solicitado"
                  value={formatNumber(item.surtido)}
                />


                <Metric
                  title="Recibido"
                  value={formatNumber(item.entregado)}
                />


                <Metric
                  title="Diferencia"
                  value={
                    `${diferencia > 0 ? "+" : ""}${formatNumber(diferencia)}`
                  }
                  negative={diferencia < 0}
                />


                <Metric
                  title="Cumplimiento"
                  value={formatPercent(item.cumplimiento)}
                  cyan
                />


              </div>



              <div className="mt-5">


                <div
                  className="
                    mb-2
                    flex
                    justify-between
                    text-xs
                  "
                >

                  <span className="text-zinc-500">
                    Fill de mezcla
                  </span>


                  <span className="text-white">
                    {formatPercent(item.cumplimiento)}
                  </span>


                </div>



                <div
                  className="
                    h-2
                    overflow-hidden
                    rounded-full
                    bg-zinc-800
                  "
                >

                  <div

                    className="
                      h-full
                      rounded-full
                      bg-cyan-400
                    "

                    style={{
                      width:
                        `${Math.min(
                          item.cumplimiento ?? 0,
                          100
                        )}%`,
                    }}

                  />

                </div>


              </div>



            </article>

          );


        })}


      </div>


    </section>

  );

}




function Metric({

  title,
  value,
  negative = false,
  cyan = false,

}: {

  title:string;
  value:string;
  negative?:boolean;
  cyan?:boolean;

}) {


  return (

    <div>

      <p
        className="
          text-xs
          uppercase
          text-zinc-500
        "
      >
        {title}
      </p>


      <p
        className={`
          mt-1
          text-xl
          font-bold
          ${
            negative
              ? "text-red-400"
              :
            cyan
              ? "text-cyan-400"
              :
              "text-white"
          }
        `}
      >
        {value}
      </p>


    </div>

  );

}