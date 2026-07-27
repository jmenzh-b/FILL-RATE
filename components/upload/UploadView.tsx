"use client";

import { Upload, FileSpreadsheet } from "lucide-react";

interface UploadViewProps {
  fileName: string;
  isDragActive: boolean;
  getRootProps: () => any;
  getInputProps: () => any;
}

export default function UploadView({
  fileName,
  isDragActive,
  getRootProps,
  getInputProps,
}: UploadViewProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-950 p-6">
      <div className="w-full max-w-2xl rounded-3xl border border-neutral-700 bg-neutral-900 p-10 shadow-2xl">

        <div className="mb-10 text-center">

          <h1 className="text-4xl font-bold text-white">
            Fill Rate Analytics
          </h1>

          <p className="mt-3 text-neutral-400">
            Dashboard Inteligente
          </p>

        </div>

        <div
          {...getRootProps()}
          className={`cursor-pointer rounded-2xl border-2 border-dashed p-14 text-center transition
          ${
            isDragActive
              ? "border-blue-500 bg-blue-500/10"
              : "border-neutral-700 hover:border-blue-500"
          }`}
        >
          <input {...getInputProps()} />

          <Upload
            size={60}
            className="mx-auto text-blue-500"
          />

          <p className="mt-6 text-xl font-semibold text-white">
            Arrastra aquí tu archivo
          </p>

          <p className="mt-2 text-neutral-400">
            XLSX o XLSM
          </p>

          <button
            type="button"
            className="mt-8 rounded-xl bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-500"
          >
            Seleccionar archivo
          </button>

          {fileName && (
            <div className="mt-8 flex items-center justify-center gap-3 text-green-400">

              <FileSpreadsheet />

              <span>{fileName}</span>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}