export type Language = 'en' | 'ar';
export type ThemeMode = 'dark' | 'light';
export type BodyView = 'front' | 'back';
export type BodyGender = 'male' | 'female';

export type MuscleGroupId =
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'arms'
  | 'legs'
  | 'core';

export type ScheduleTarget = MuscleGroupId | 'rest';

export type WeekdayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = Sunday ... 6 = Saturday

export type DifficultyLevel = 'beginner' | 'moderate' | 'advanced';

export type FreeWorkoutLocation = 'home' | 'gym';
export type FreeEquipmentChoice = 'dumbbells' | 'cables' | 'both' | 'bodyweight';
export type FreeEquipmentItem = 'dumbbell' | 'cable' | 'bodyweight';
export type FreeExperienceLevel = 'beginner' | 'intermediate' | 'advanced';
export type FreeMuscleCategory =
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'biceps'
  | 'triceps'
  | 'legs'
  | 'core';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface BilingualList {
  en: string[];
  ar: string[];
}

export interface Exercise {
  id: string;
  muscleGroup: MuscleGroupId;
  name: BilingualText;
  gifUrl: string;
  summary: BilingualText;
  targetMuscles: BilingualList;
  equipmentNote: BilingualText;
  steps: BilingualList;
  sets: number;
  reps: BilingualText;
  defaultRepsCount: number;
  restSeconds: number;
  difficulty: DifficultyLevel;
  safetyTips: BilingualList;
  techniqueNote?: BilingualText;
  commonMistakes?: BilingualList;
  equipmentCategory?: FreeEquipmentItem;
}

export interface FreeExercise extends Exercise {
  subMuscle: FreeMuscleCategory;
  equipmentCategory: FreeEquipmentItem;
  environments: FreeWorkoutLocation[];
  jointFriendly: boolean;
  techniqueNote: BilingualText;
  commonMistakes: BilingualList;
}

export interface FreeQuestionnaireAnswers {
  age: number;
  heightCm?: number;
  weightKg?: number;
  location: FreeWorkoutLocation;
  equipment: FreeEquipmentChoice;
  experience: FreeExperienceLevel;
  trainingDays: 2 | 3 | 4 | 5 | 6;
  sessionMinutes: 20 | 30 | 45 | 60;
}

export interface FreePlannedExercise {
  exerciseId: string;
  sets: number;
  reps: BilingualText;
  defaultRepsCount: number;
  restSeconds: number;
}

export interface FreeDayPlan {
  weekday: WeekdayIndex;
  isRestDay: boolean;
  title: BilingualText;
  subtitle: BilingualText;
  focusCategories: FreeMuscleCategory[];
  primaryMuscleGroup: MuscleGroupId;
  estimatedMinutes: number;
  exercises: FreePlannedExercise[];
}

export interface FreeGeneratedPlan {
  id: string;
  createdAt: string;
  splitName: BilingualText;
  splitSummary: BilingualText;
  safetyNote: BilingualText;
  answers: FreeQuestionnaireAnswers;
  days: FreeDayPlan[];
  completedDatesByWeekday: Record<string, string[]>;
}

export interface MuscleGroupMeta {
  id: MuscleGroupId;
  name: BilingualText;
  workoutTitle: BilingualText;
  tagline: BilingualText;
  anatomicalNames: BilingualText;
  preferredView: BodyView;
  estimatedMinutes: number;
  focusTip: BilingualText;
}

export interface CompletedSetLog {
  setNumber: number;
  reps: number;
  weightKg: number;
  completed: boolean;
}

export interface CompletedExerciseLog {
  exerciseId: string;
  setsCompleted: number;
  totalReps: number;
  weightKg: number;
}

export interface WorkoutSessionRecord {
  id: string;
  dateISO: string; // YYYY-MM-DD in local time
  completedAt: string; // ISO timestamp
  muscleGroup: MuscleGroupId;
  durationSeconds: number;
  exercisesCompleted: number;
  totalExercises: number;
  totalSets: number;
  totalReps: number;
  caloriesBurned?: number;
  exerciseLogs: CompletedExerciseLog[];
  note?: string;
}

export interface AchievementDef {
  id: string;
  title: BilingualText;
  description: BilingualText;
  targetValue: number;
  metric: 'workouts' | 'streak' | 'weekly_consistency';
}

export interface ReminderSettings {
  enabled: boolean;
  time: string; // "18:00"
  dismissedForDate?: string; // YYYY-MM-DD
}

export interface UserProfile {
  name: string;
  bodyType: BodyGender;
  bodyWeightKg: number;
  dumbbellWeightKg: number;
  weeklyGoalDays: number;
  fitnessLevel: DifficultyLevel;
  soundEnabled: boolean;
}

export type AppTab =
  | 'dashboard'
  | 'workout'
  | 'freeWorkout'
  | 'progress'
  | 'schedule'
  | 'settings';
