"use client";

import {
  LayoutDashboard,
  BarChart3,
  Table2,
  Layers3,
  Upload,
} from "lucide-react";

const menu = [
  {
    icon: LayoutDashboard,
    title: "Dashboard",
    active: true,
  },
  {
    icon: BarChart3,
    title: "Indicadores",
  },
  {
    icon: Table2,
    title: "Tabla",
  },
  {
    icon: Layers3,
    title: "Mezcla",
  },
];

export default function Sidebar() {
  return (
    <aside className="flex h-full w-72 flex-col border-r border-zinc-800 bg-zinc-950">

      <div className="border-b border-zinc-800 p-6">

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg">

          <Upload size={28} />

        </div>

        <h2 className="mt-5 text-xl font-bold text-white">
          FillRate Vision
        </h2>

        <p className="mt-2 text-sm text-zinc-500">
          Dashboard Ejecutivo
        </p>

      </div>

      <nav className="flex-1 p-4">

        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
          Navegación
        </p>

        <div className="space-y-2">

          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-all duration-200 ${
                  item.active
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }`}
              >
                <Icon size={20} />

                <span className="font-medium">
                  {item.title}
                </span>
              </button>
            );
          })}

        </div>

      </nav>

      <div className="border-t border-zinc-800 p-5">

        <div className="rounded-2xl bg-zinc-900 p-4">

          <p className="text-xs uppercase tracking-widest text-zinc-500">
            Estado
          </p>

          <div className="mt-3 flex items-center gap-2">

            <div className="h-3 w-3 rounded-full bg-emerald-500" />

            <span className="text-sm text-white">
              Excel cargado
            </span>

          </div>

        </div>

      </div>

    </aside>
  );
}