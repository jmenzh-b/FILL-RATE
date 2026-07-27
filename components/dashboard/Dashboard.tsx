"use client";

import DashboardHeader from "./DashboardHeader";
import Sidebar from "./Sidebar";
import KpiGrid from "./KpiGrid";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-neutral-950">

      <DashboardHeader />

      <div className="flex">

        <Sidebar />

        <main className="flex-1 overflow-auto">

          <div className="mx-auto max-w-7xl p-8">

            <KpiGrid />

            <div className="mt-8 grid gap-8 lg:grid-cols-2">

              <section className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-xl">

                <h2 className="mb-4 text-xl font-semibold text-white">
                  Tendencia de Fill Rate
                </h2>

                <div className="flex h-80 items-center justify-center rounded-2xl border border-dashed border-zinc-700 bg-zinc-950">

                  <span className="text-zinc-500">
                    (Aquí construiremos la gráfica)
                  </span>

                </div>

              </section>

              <section className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-xl">

                <h2 className="mb-4 text-xl font-semibold text-white">
                  Panel de Mezcla
                </h2>

                <div className="flex h-80 items-center justify-center rounded-2xl border border-dashed border-zinc-700 bg-zinc-950">

                  <span className="text-zinc-500">
                    (Aquí construiremos la mezcla)
                  </span>

                </div>

              </section>

            </div>

            <section className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-xl">

              <h2 className="mb-4 text-xl font-semibold text-white">
                Detalle por Categoría / Tienda
              </h2>

              <div className="flex h-96 items-center justify-center rounded-2xl border border-dashed border-zinc-700 bg-zinc-950">

                <span className="text-zinc-500">
                  (Aquí construiremos la tabla principal)
                </span>

              </div>

            </section>

          </div>

        </main>

      </div>

    </div>
  );
}