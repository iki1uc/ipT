// ipT.js — ALLXALL Integration

import { IKI_ALLXALL } from "./iki.js";

export function ipT(x, y){
    const evo = IKI_ALLXALL(x, y);

    return {
        MODUL: "ipT",
        SYSTEM: "iki1uc",
        LAYER: "4u Response",
        STATUS: "ROOT",
        ENGINE: "ULTRA3.0",

        LAGE: "LAGE.xALL",
        QI: evo.QI,
        EVO: evo.EVO,
        RAW: evo.RAW,
        TMP: evo.TMP,
        CORE: evo.CORE,

        CONTINIUM: true,
        UNLINEAR: true
    };
}
