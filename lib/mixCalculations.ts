import type { MixRow } from "@/types/MixRow";
import type { MixConfigRow } from "@/types/MixConfigRow";
import type {
  MixSummary,
  MixDetail,
} from "@/types/MixSummary";



function toNumber(
  value: unknown
): number {

  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return 0;
  }


  if (typeof value === "number") {
    return value;
  }


  return (
    Number(
      String(value)
        .replace(/,/g, "")
        .replace("%", "")
        .trim()
    ) || 0
  );

}



function normalize(
  text: string
) {

  return text
    .normalize("NFD")
    .replace(
      /[\u0300-\u036f]/g,
      ""
    )
    .trim()
    .toUpperCase();

}



function findColumn(
  row: MixRow,
  aliases: string[]
) {

  const keys = Object.keys(row);


  return keys.find(
    (key) =>
      aliases.some(
        (alias) =>
          normalize(key) ===
          normalize(alias)
      )
  );

}



function findConfigColumn(
  row: MixConfigRow,
  aliases: string[]
) {

  const keys = Object.keys(row);


  return keys.find(
    (key) =>
      aliases.some(
        (alias) =>
          normalize(key) ===
          normalize(alias)
      )
  );

}




export function calculateMix(
  datosMezcla: MixRow[],
  mezclaConfig: MixConfigRow[]
): MixSummary[] {


  if (
    !datosMezcla.length
  ) {
    return [];
  }



  const sample =
    datosMezcla[0];



  const semanaCol =
    findColumn(
      sample,
      [
        "SEMANA"
      ]
    );


  const tiendaCol =
    findColumn(
      sample,
      [
        "TIENDA"
      ]
    );


  const categoriaCol =
    findColumn(
      sample,
      [
        "CATEGORÍA",
        "CATEGORIA"
      ]
    );


  const tipoCol =
    findColumn(
      sample,
      [
        "TIPO"
      ]
    );


  const surtidoCol =
    findColumn(
      sample,
      [
        "SURTIDO"
      ]
    );


  const entregaCol =
    findColumn(
      sample,
      [
        "ENTREGA",
        "ENTREGADO"
      ]
    );



  console.log(
    "Columnas MIX:",
    {
      semanaCol,
      tiendaCol,
      categoriaCol,
      tipoCol,
      surtidoCol,
      entregaCol,
    }
  );




  const configSample =
    mezclaConfig[0];



  const configSemanaCol =
    findConfigColumn(
      configSample,
      [
        "SEMANA"
      ]
    );


  const configTiendaCol =
    findConfigColumn(
      configSample,
      [
        "TIENDA"
      ]
    );


  const configCategoriaCol =
    findConfigColumn(
      configSample,
      [
        "CATEGORÍA",
        "CATEGORIA"
      ]
    );


  const configTipoCol =
    findConfigColumn(
      configSample,
      [
        "TIPO"
      ]
    );


  const requeridoCol =
    findConfigColumn(
      configSample,
      [
        "% REQUERIDO"
      ]
    );





  const requeridoMap =
    new Map<string, number>();



  for (
    const row of mezclaConfig
  ) {


    const key =
      [
        row[configSemanaCol ?? ""],
        row[configTiendaCol ?? ""],
        row[configCategoriaCol ?? ""],
        row[configTipoCol ?? ""],
      ]
      .map(
        x => normalize(
          String(x ?? "")
        )
      )
      .join("|");



    requeridoMap.set(
      key,
      toNumber(
        row[requeridoCol ?? ""]
      )
    );


  }





  interface Temp {

    surtido:number;

    entregado:number;

    tipos:Record<
      string,
      {
        surtido:number;
        entregado:number;
      }
    >

  }




  const resumen:
    Record<string,Temp>
    = {};





  for (
    const row of datosMezcla
  ) {


    const categoria =
      String(
        row[categoriaCol ?? ""]
        ?? ""
      );


    if (
      !categoria
    ) {
      continue;
    }



    const key =
      normalize(
        categoria
      );



    if (
      !resumen[key]
    ) {

      resumen[key] = {

        surtido:0,

        entregado:0,

        tipos:{}

      };

    }





    const tipo =
      String(
        row[tipoCol ?? ""]
        ?? "SIN TIPO"
      );



    if (
      !resumen[key]
        .tipos[tipo]
    ) {

      resumen[key]
        .tipos[tipo] = {

          surtido:0,

          entregado:0

        };

    }





    const surtido =
      toNumber(
        row[surtidoCol ?? ""]
      );


    const entregado =
      toNumber(
        row[entregaCol ?? ""]
      );



    resumen[key]
      .surtido += surtido;


    resumen[key]
      .entregado += entregado;



    resumen[key]
      .tipos[tipo]
      .surtido += surtido;



    resumen[key]
      .tipos[tipo]
      .entregado += entregado;



  }






  const totalSurtido =
    Object.values(resumen)
      .reduce(
        (
          acc,
          item
        ) =>
          acc +
          item.surtido,
        0
      );






  return Object.entries(
    resumen
  )
  .map(
    (
      [
        categoria,
        values
      ]
    ) => {



      const detalles:
        MixDetail[] =
        Object.entries(
          values.tipos
        )
        .map(
          (
            [
              tipo,
              data
            ]
          ) => {


            const requeridoKey =
              [
                "",
                "",
                categoria,
                tipo,
              ]
              .map(
                x =>
                  normalize(
                    String(x)
                  )
              )
              .join("|");



            const porcentajeRequerido =
              requeridoMap.get(
                requeridoKey
              )
              ?? 0;



            const porcentajeEntregado =
              values.entregado === 0
              ? 0
              :
              (
                data.entregado /
                values.entregado
              ) * 100;



            const diferencia =
              data.entregado -
              data.surtido;



            const cumplimiento =
              data.surtido === 0
              ? 0
              :
              (
                data.entregado /
                data.surtido
              ) * 100;




            return {

              tipo,

              porcentajeRequerido,

              porcentajeEntregado,

              surtido:
                data.surtido,

              entregado:
                data.entregado,

              diferencia,

              cumplimiento,

            };

          }
        );




      return {

        categoria:
          categoria
            .replace(
              "ROPA COLOR",
              "Ropa Color"
            )
            .replace(
              "CALZADO",
              "Calzado"
            ),


        mixPorcentaje:
          totalSurtido === 0
          ? 0
          :
          (
            values.surtido /
            totalSurtido
          ) * 100,


        surtido:
          values.surtido,


        entregado:
          values.entregado,


        diferencia:
          values.entregado -
          values.surtido,


        cumplimiento:
          values.surtido === 0
          ? 0
          :
          (
            values.entregado /
            values.surtido
          ) * 100,


        detalles,

      };

    }
  );

}