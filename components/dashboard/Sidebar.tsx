"use client";

import {
  Upload,
  LayoutDashboard,
  BarChart3,
  Table2,
  Layers3,
} from "lucide-react";


interface SidebarProps {
  active?: string;
  onChange?: (item: string) => void;
}



const menu = [

  {
    name: "Dashboard",
    icon: LayoutDashboard,
  },

  {
    name: "Indicadores",
    icon: BarChart3,
  },

  {
    name: "Tabla",
    icon: Table2,
  },

  {
    name: "Mezcla",
    icon: Layers3,
  },

];



export default function Sidebar({

  active = "Dashboard",

  onChange,

}: SidebarProps) {


  return (

    <aside
      className="
        fixed
        left-0
        top-0
        z-40
        flex
        h-screen
        w-[200px]
        flex-col
        border-r
        border-zinc-800
        bg-black
      "
    >


      <div
        className="
          border-b
          border-zinc-800
          px-4
          py-5
        "
      >

        <h1
          className="
            text-lg
            font-bold
            tracking-tight
            text-white
          "
        >
          FILL RATE
        </h1>


        <p
          className="
            mt-1
            text-[11px]
            text-zinc-500
          "
        >
          Dashboard Analytics
        </p>


      </div>




      <div
        className="
          px-4
          pt-4
        "
      >

        <button
          type="button"
          className="
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-lg
            bg-blue-600
            text-white
            transition
            hover:bg-blue-500
          "
        >

          <Upload size={16}/>

        </button>


      </div>





      <div
        className="
          px-4
          pt-6
        "
      >

        <p
          className="
            text-[10px]
            uppercase
            tracking-widest
            text-zinc-500
          "
        >
          Navegación
        </p>

      </div>





      <nav
        className="
          mt-2
          flex
          flex-col
          gap-1
          px-2
        "
      >


        {menu.map((item)=>{


          const Icon = item.icon;


          const selected =
            active === item.name;



          return (


            <button

              key={item.name}

              type="button"

              onClick={() =>
                onChange?.(item.name)
              }

              className={`
                flex
                items-center
                gap-3
                rounded-lg
                px-3
                py-2.5
                text-xs
                transition

                ${
                  selected
                  ?
                  "bg-blue-600 text-white"
                  :
                  "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }
              `}

            >


              <Icon size={16}/>


              <span>
                {item.name}
              </span>


            </button>


          );


        })}


      </nav>







      <div
        className="
          mt-auto
          border-t
          border-zinc-800
          p-3
        "
      >


        <div
          className="
            rounded-xl
            bg-zinc-900
            p-3
          "
        >


          <p
            className="
              text-[10px]
              uppercase
              tracking-wider
              text-zinc-500
            "
          >
            Estado
          </p>




          <div
            className="
              mt-2
              flex
              items-center
              gap-2
              text-xs
              text-white
            "
          >

            <span
              className="
                h-2
                w-2
                rounded-full
                bg-emerald-400
              "
            />


            Excel cargado


          </div>


        </div>


      </div>




    </aside>

  );

}