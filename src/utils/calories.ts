import type { MuscleGroupId } from '../types';

// Compendium of Physical Activities (ACSM MET values for home dumbbell & bodyweight resistance circuits)
const MUSCLE_MET: Record<MuscleGroupId, number> = {
  legs: 5.2,      // Large lower-body musculature (squats, lunges, RDL)
  back: 4.6,      // Compound pulling + trunk stabilization
  chest: 4.5,     // Push-up variations + floor pressing
  shoulders: 4.1, // Standing overhead presses + deltoid raises
  core: 4.0,      // Planks, rotational & anti-extension core work
  arms: 3.8,      // Biceps & triceps isolation with active standing brace
};

export function estimateSessionCalories(
  muscle: MuscleGroupId,
  minutes: number,
  bodyWeightKg = 75,
  dumbbellWeightKg = 6
): number {
  const safeBodyKg = Math.max(40, Math.min(180, bodyWeightKg || 75));
  // Modest load intensity adjustment (+0.03 MET per kg above 4kg)
  const loadBonus = Math.max(0, (dumbbellWeightKg - 4) * 0.03);
  const met = MUSCLE_MET[muscle] + loadBonus;
  // Standard ACSM equation: kcal/min = (MET * 3.5 * bodyWeightKg) / 200
  const kcalPerMin = (met * 3.5 * safeBodyKg) / 200;
  return Math.round(kcalPerMin * minutes);
}

export function calculateLoggedWorkoutCalories(
  muscle: MuscleGroupId,
  durationSeconds: number,
  totalSets: number,
  bodyWeightKg = 75,
  avgDumbbellKg = 6
): number {
  const activeMinutes = Math.max(1, durationSeconds / 60);
  // Blend time-based MET burn with minimum per-set mechanical work (~6–9 kcal/set) so quick demo completions still show realistic set expenditure
  const timeBased = estimateSessionCalories(muscle, activeMinutes, bodyWeightKg, avgDumbbellKg);
  const setFloor = Math.round(totalSets * (muscle === 'legs' ? 9.5 : muscle === 'back' || muscle === 'chest' ? 8 : 6.8) * (bodyWeightKg / 75));
  return Math.max(timeBased, Math.min(setFloor, timeBased + setFloor));
}
