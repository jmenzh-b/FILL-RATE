"use client";


import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";



interface TrendItem {

  semana: string;

  fillRate: number;

}



interface FillRateTrendProps {

  data: TrendItem[];

}







function formatPercent(
  value: number
) {

  return `${Math.round(value)}%`;

}







export default function FillRateTrend({

  data,

}: FillRateTrendProps) {



  return (



    <section

      className="
        rounded-2xl
        border
        border-zinc-800
        bg-zinc-900
        p-5
        shadow-lg
      "

    >





      <div
        className="
          mb-4
          flex
          items-center
          justify-between
        "
      >



        <div>


          <h2
            className="
              text-base
              font-semibold
              text-white
            "
          >

            Tendencia Fill Rate

          </h2>




          <p
            className="
              mt-1
              text-xs
              text-zinc-500
            "
          >

            Cumplimiento por semana

          </p>



        </div>





        <div
          className="
            rounded-lg
            bg-blue-500/10
            px-3
            py-1
            text-xs
            text-blue-400
          "
        >

          Semanal

        </div>




      </div>









      <div
        className="
          h-[260px]
          w-full
        "
      >


        {data.length === 0 ? (


          <div
            className="
              flex
              h-full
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
              Sin datos disponibles
            </span>


          </div>



        ) : (



          <ResponsiveContainer
            width="100%"
            height="100%"
          >


            <LineChart
              data={data}
              margin={{
                top:10,
                right:10,
                left:-20,
                bottom:5,
              }}
            >



              <CartesianGrid
                strokeDasharray="3 3"
              />




              <XAxis

                dataKey="semana"

                tick={{
                  fontSize:11,
                }}

              />






              <YAxis

                domain={[
                  0,
                  120
                ]}

                tickFormatter={
                  formatPercent
                }

                tick={{
                  fontSize:11,
                }}

              />






              <Tooltip

                formatter={(value)=>[
                  formatPercent(
                    Number(value)
                  ),
                  "Fill Rate"
                ]}

                labelFormatter={
                  (label)=>
                    `Semana ${label}`
                }

              />







              <Line

                type="monotone"

                dataKey="fillRate"

                strokeWidth={2}

                dot={{
                  r:3,
                }}

                activeDot={{
                  r:5,
                }}

              />




            </LineChart>



          </ResponsiveContainer>



        )}





      </div>





    </section>



  );

}