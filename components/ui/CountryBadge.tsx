"use client";

import { ShoppingCart } from "lucide-react";


interface CountryBadgeProps {
  country: string;
}



const countryConfig = {

  "EL SALVADOR": {
    flag: "sv",
    label: "El Salvador",
  },


  "GUATEMALA": {
    flag: "gt",
    label: "Guatemala",
  },

};



function Flag({
  code,
  label,
}: {
  code:string;
  label:string;
}) {

  return (

    <div className="
      flex
      items-center
      gap-2
    ">

      <span
        className={`
          fi
          fi-${code}
          text-lg
        `}
      />


      <span>
        {label}
      </span>


    </div>

  );

}



export default function CountryBadge({
  country,
}: CountryBadgeProps) {


  const normalized =
  country
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toUpperCase();



  if (
    normalized === "" ||
    normalized === "TODOS LOS PAISES" ||
    normalized === "TODOS LOS PAÍSES"
  ) {


    return (

      <div className="
        flex
        items-center
        gap-3
        rounded-xl
        border
        border-zinc-800
        bg-zinc-900
        px-3
        py-2
        text-sm
        text-white
      ">


        <Flag
          code="sv"
          label="El Salvador"
        />


        <Flag
          code="gt"
          label="Guatemala"
        />


        <ShoppingCart
          size={18}
          className="text-emerald-400"
        />


      </div>

    );

  }



  if (
  normalized === "TIENDA EN LINEA" ||
  normalized === "TIENDA ONLINE"
) {
    return (

      <div className="
        flex
        items-center
        gap-2
        rounded-xl
        border
        border-zinc-800
        bg-zinc-900
        px-3
        py-2
        text-sm
        text-white
      ">

        <ShoppingCart
          size={18}
          className="text-emerald-400"
        />


        <span>
          Tienda en Línea
        </span>


      </div>

    );

  }



  const selected =
    countryConfig[normalized as keyof typeof countryConfig];



  if(!selected){
    return null;
  }



  return (

    <div className="
      flex
      items-center
      gap-2
      rounded-xl
      border
      border-zinc-800
      bg-zinc-900
      px-3
      py-2
      text-sm
      text-white
    ">


      <Flag
        code={selected.flag}
        label={selected.label}
      />


    </div>

  );

}