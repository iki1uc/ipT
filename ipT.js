// ipT.js — TMP⁴ + ALLXALL Integration (final)

import { IKI_ALLXALL } from "./iki.js";

export function ipT(x, y){

    const evo = IKI_ALLXALL(x, y);

    return {
        MODUL: "ipT",
        SYSTEM: "iki1uc",
        LAYER: "4u Response",
        STATUS: "ROOT",
        ENGINE: "ULTRA3.0",

        // FINAL LAGE
        LAGE: "LAGE.TMP⁴",

        // TMP⁴ — vier axiomische Fixpunkte
        TMP: {
            lage: { x, y, z: evo.QI },                  // technische Lage
            respo: { ghost: true, IST: "none", SOLL: "none" }, // RESPO-Schatten
            home: { root: "IKI" },                      // IKI-Heimpunkt
            ort: { anchor: "CONTINIUM", QI: evo.QI }    // absoluter Ort-Anker
        },

        // ALLXALL Operatorwerte
        QI: evo.QI,
        EVO: evo.EVO,
        RAW: evo.RAW,
        TMPv: evo.TMP,
        CORE: evo.CORE,

        // CONTINIUM
        CONTINIUM: true,
        UNLINEAR: true
    };
}
