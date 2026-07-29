"use client";

import { RotateCcw } from "lucide-react";

import FilterSelect from "./FilterSelect";

import { useDashboardStore } from "@/store/dashboardStore";

import { useFilterOptions } from "@/hooks/useFilterOptions";


export default function FilterBar() {


  const filters = useDashboardStore(
    (state) => state.filters
  );


  const setFilters = useDashboardStore(
    (state) => state.setFilters
  );


  const clearFilters = useDashboardStore(
    (state) => state.clearFilters
  );



  const {
    paises,
    departamentos,
    tiendas,
    categorias,
    semanas,
  } = useFilterOptions();





  function changePais(
    value:string | null
  ){

    setFilters({

      pais:value ?? "",

      departamento:"",

      tienda:"",

      categoria:"",

    });

  }





  function changeDepartamento(
    value:string | null
  ){

    setFilters({

      departamento:value ?? "",

      tienda:"",

      categoria:"",

    });

  }





  function changeTienda(
    value:string | null
  ){

    setFilters({

      tienda:value ?? "",

      categoria:"",

    });

  }





  return (

    <section

      className="
        rounded-2xl
        border
        border-zinc-800
        bg-zinc-900
        px-5
        py-3
        shadow-lg
      "

    >


      <div

        className="
          grid
          items-end
          gap-3
          lg:grid-cols-[1fr_1fr_1fr_1fr_180px_auto]
        "

      >





        <FilterSelect

          label="País"

          value={filters.pais || null}

          options={paises}

          placeholder="Todos los países"

          onChange={changePais}

        />





        <FilterSelect

          label="Departamento"

          value={filters.departamento || null}

          options={departamentos}

          placeholder="Todos"

          onChange={changeDepartamento}

        />






        <FilterSelect

          label="Tienda"

          value={filters.tienda || null}

          options={tiendas}

          placeholder="Todas"

          onChange={changeTienda}

        />






        <FilterSelect

          label="Categoría"

          value={filters.categoria || null}

          options={categorias}

          placeholder="Todas"

          onChange={(value)=>
            setFilters({
              categoria:value ?? ""
            })
          }

        />







        <FilterSelect

          label="Semana"

          value={filters.semana || null}

          options={semanas}

          placeholder="Todas"

          onChange={(value)=>
            setFilters({
              semana:value ?? ""
            })
          }

        />







        <button

          onClick={clearFilters}


          className="
            mb-[1px]
            flex
            h-9
            items-center
            justify-center
            gap-2
            rounded-lg
            border
            border-zinc-700
            bg-zinc-950
            px-3
            text-xs
            text-white
            transition
            hover:bg-zinc-800
          "

        >

          <RotateCcw size={14}/>

          Limpiar


        </button>



      </div>


    </section>

  );

}