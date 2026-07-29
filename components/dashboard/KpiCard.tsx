"use client";


import type { ReactNode } from "react";



interface KpiCardProps {

  title: string;

  value: string;

  subtitle: string;

  icon: ReactNode;

  variant:
    | "blue"
    | "green"
    | "orange"
    | "purple";

}




const variants = {

  blue: {
    icon:
      "bg-blue-500/10 text-blue-400",
    border:
      "border-blue-500/20",
  },


  green: {
    icon:
      "bg-emerald-500/10 text-emerald-400",
    border:
      "border-emerald-500/20",
  },


  orange: {
    icon:
      "bg-orange-500/10 text-orange-400",
    border:
      "border-orange-500/20",
  },


  purple: {
    icon:
      "bg-purple-500/10 text-purple-400",
    border:
      "border-purple-500/20",
  },

};






export default function KpiCard({

  title,

  value,

  subtitle,

  icon,

  variant,

}: KpiCardProps) {



  const style =
    variants[variant];





  return (



    <div

      className={`
        rounded-2xl
        border
        ${style.border}
        bg-zinc-900
        p-4
        shadow-lg
        transition
        hover:-translate-y-0.5
      `}

    >





      <div
        className="
          flex
          items-start
          justify-between
        "
      >




        <div>


          <p
            className="
              text-xs
              font-medium
              uppercase
              tracking-wide
              text-zinc-500
            "
          >

            {title}

          </p>





          <p
            className="
              mt-2
              text-2xl
              font-bold
              tracking-tight
              text-white
            "
          >

            {value}

          </p>




        </div>







        <div

          className={`
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-xl
            ${style.icon}
          `}

        >

          {icon}

        </div>





      </div>






      <div
        className="
          mt-3
          border-t
          border-zinc-800
          pt-3
        "
      >

        <p
          className="
            text-xs
            text-zinc-500
          "
        >

          {subtitle}

        </p>


      </div>





    </div>


  );

}