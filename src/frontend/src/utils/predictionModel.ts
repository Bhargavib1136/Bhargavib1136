import type { MaterialParameters, PredictionResults } from "../backend.d";

const MATRIX_MODULUS: Record<string, number> = {
  Collagen: 0.5,
  Chitosan: 0.4,
  Gelatin: 0.3,
  Alginate: 0.2,
  PLGA: 2.0,
  PCL: 0.4,
  PLA: 3.5,
};

const MATRIX_STRENGTH: Record<string, number> = {
  Collagen: 15,
  Chitosan: 10,
  Gelatin: 8,
  Alginate: 5,
  PLGA: 50,
  PCL: 30,
  PLA: 60,
};

const MATRIX_DEGRADATION_BASE: Record<string, number> = {
  Collagen: 3.2,
  Chitosan: 2.8,
  Gelatin: 4.1,
  Alginate: 3.5,
  PLGA: 1.8,
  PCL: 0.9,
  PLA: 1.2,
};

const REINFORCEMENT_MODULUS_FACTOR: Record<string, number> = {
  Hydroxyapatite: 1.8,
  "Carbon Nanotubes": 3.0,
  "Cellulose Nanofibers": 1.6,
  "Bioactive Glass": 2.2,
  "Silk Fibers": 1.4,
  "Graphene Oxide": 2.5,
};

const REINFORCEMENT_STRENGTH_FACTOR: Record<string, number> = {
  Hydroxyapatite: 80,
  "Carbon Nanotubes": 150,
  "Cellulose Nanofibers": 70,
  "Bioactive Glass": 90,
  "Silk Fibers": 60,
  "Graphene Oxide": 130,
};

export function computePredictions(
  params: MaterialParameters,
): PredictionResults {
  const fvf = params.fiberVolumeFraction / 100;
  const matrixFrac = params.matrixPercentage / 100;

  const baseModulus = MATRIX_MODULUS[params.baseMatrix] ?? 1.0;
  const reinforcementFactor =
    REINFORCEMENT_MODULUS_FACTOR[params.reinforcementType] ?? 1.5;
  // Rule of mixtures for Young's Modulus
  const youngsModulus = +(
    baseModulus * matrixFrac +
    baseModulus * reinforcementFactor * fvf
  ).toFixed(2);

  const baseStrength = MATRIX_STRENGTH[params.baseMatrix] ?? 20;
  const reinforcementStrength =
    REINFORCEMENT_STRENGTH_FACTOR[params.reinforcementType] ?? 80;
  const tensileStrength = +(
    baseStrength * matrixFrac +
    reinforcementStrength * fvf
  ).toFixed(1);

  // Fatigue life in k cycles (log scale)
  const crosslinkFactor = params.hasCrosslinking ? 1.45 : 1.0;
  const fatigueLife = +(
    (10 ** (2.5 + fvf * 2.5) * crosslinkFactor) /
    1000
  ).toFixed(1);

  // Degradation rate (%/day): temp and pH effects
  const baseDegradation = MATRIX_DEGRADATION_BASE[params.baseMatrix] ?? 2.5;
  const tempFactor = 1 + (params.temperature - 37) * 0.02;
  const phFactor =
    params.ph < 7 ? 1 + (7 - params.ph) * 0.15 : 1 - (params.ph - 7) * 0.05;
  const crosslinkDegradation = params.hasCrosslinking ? 0.75 : 1.0;
  const degradationRate = +(
    baseDegradation *
    tempFactor *
    Math.max(0.5, phFactor) *
    crosslinkDegradation
  ).toFixed(3);

  // Reliability score: 70-98%
  const reliabilityScore = Math.min(
    98,
    Math.round(
      72 +
        fvf * 18 +
        (params.hasCrosslinking ? 5 : 0) +
        (matrixFrac > 0.5 ? 3 : 0),
    ),
  );

  return {
    youngsModulus,
    tensileStrength,
    fatigueLife,
    degradationRate,
    reliabilityScore,
  };
}

export function generateDegradationTimeSeries(
  degradationRate: number,
  days = 30,
): { day: number; baseline: number; sample: number }[] {
  return Array.from({ length: days + 1 }, (_, i) => ({
    day: i,
    baseline: +(100 * Math.exp(-0.025 * i)).toFixed(2),
    sample: +(100 * Math.exp((-degradationRate / 100) * i)).toFixed(2),
  }));
}

export function generateMechanicalComparison(
  youngsModulus: number,
  tensileStrength: number,
) {
  return [
    {
      property: "Young's Modulus",
      sample: youngsModulus,
      literature: 2.4,
      unit: "GPa",
    },
    {
      property: "Tensile Strength",
      sample: tensileStrength,
      literature: 45,
      unit: "MPa",
    },
    {
      property: "Fatigue Resistance",
      sample: Math.min(youngsModulus * 18, 95),
      literature: 72,
      unit: "MPa",
    },
  ];
}
