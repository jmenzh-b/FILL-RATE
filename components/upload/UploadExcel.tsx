"use client";

import { useState } from "react";
import { useDropzone } from "react-dropzone";

import UploadView from "./UploadView";

import { readExcelFile } from "@/lib/excelReader";
import { calculateDashboard } from "@/lib/calculations";

import { useDashboardStore } from "@/store/dashboardStore";


export default function UploadExcel() {


  const [fileName, setFileName] = useState("");



  const {
    setBaseMaestra,
    setDatoMezcla,
    setMezclaConfig,
    setSummary,
  } = useDashboardStore();




  const onDrop = async (
    acceptedFiles: File[]
  ) => {


    if (!acceptedFiles.length) return;



    const file = acceptedFiles[0];



    setFileName(
      file.name
    );



    try {



      const data =
        await readExcelFile(file);





      setBaseMaestra(
        data.baseMaestra
      );



      setDatoMezcla(
        data.datosMezcla
      );



      setMezclaConfig(
        data.mezclaConfig
      );






      const dashboardSummary =
        calculateDashboard(
          data.baseMaestra
        );



      setSummary(
        dashboardSummary
      );






      console.log(
        "========== EXCEL CARGADO =========="
      );



      console.log(
        "Base Maestra:",
        data.baseMaestra.length
      );



      console.log(
        "Dato Mezcla:",
        data.datosMezcla.length
      );



      console.log(
        "Configuración Mezcla:",
        data.mezclaConfig.length
      );



      console.log(
        "Resumen Dashboard:",
        dashboardSummary
      );




    } catch(error) {


      console.error(
        "Error cargando Excel:",
        error
      );


    }


  };






  const {
    getRootProps,
    getInputProps,
    isDragActive,

  } = useDropzone({



    multiple:false,



    accept:{



      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":[
        ".xlsx"
      ],



      "application/vnd.ms-excel.sheet.macroEnabled.12":[
        ".xlsm"
      ],



    },



    onDrop,



  });






  return (



    <UploadView



      fileName={fileName}



      isDragActive={isDragActive}



      getRootProps={getRootProps}



      getInputProps={getInputProps}



    />


  );

}