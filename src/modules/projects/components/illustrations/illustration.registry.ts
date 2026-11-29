import type { ComponentType } from "react";
import { Abonos } from "./abonos.illustration";
import { Cafe } from "./cafe.illustration";
import { Comparapet } from "./comparapet.illustration";
import { Contapack } from "./contapack.illustration";
import { Emisiones } from "./emisiones.illustration";
import { Patrimonios } from "./patrimonios.illustration";
import { Vigia } from "./vigia.illustration";

export const ILLUSTRATIONS: Record<string, ComponentType> = {
  "gestion-patrimonios": Patrimonios,
  "abonos-bancarios": Abonos,
  "gestion-emisiones": Emisiones,
  "inkari-cafe": Cafe,
  "comparapet-data": Comparapet,
  contapack: Contapack,
  vigia: Vigia,
};
