import type {
  BilingualText,
  FreeDayPlan,
  FreeEquipmentItem,
  FreeExercise,
  FreeGeneratedPlan,
  FreeMuscleCategory,
  FreePlannedExercise,
  FreeQuestionnaireAnswers,
  MuscleGroupId,
  WeekdayIndex,
} from '../types';
import { FREE_EXERCISES, FREE_EXERCISE_BY_ID } from '../data/freeWorkoutLibrary';

// MIZAN week order: Saturday (6) -> Sunday (0) -> Monday (1) -> Tuesday (2) -> Wednesday (3) -> Thursday (4) -> Friday (5)
export const MIZAN_WEEK_ORDER: WeekdayIndex[] = [6, 0, 1, 2, 3, 4, 5];

interface DayTemplate {
  weekday: WeekdayIndex;
  isRestDay: boolean;
  title: BilingualText;
  subtitle: BilingualText;
  focusCategories: FreeMuscleCategory[];
  primaryMuscleGroup: MuscleGroupId;
}

interface SplitBlueprint {
  splitName: BilingualText;
  splitSummary: BilingualText;
  days: DayTemplate[];
}

const REST_TEMPLATE = (weekday: WeekdayIndex): DayTemplate => ({
  weekday,
  isRestDay: true,
  title: { en: 'Rest & Recovery', ar: 'الراحة والاستشفاء العضلي' },
  subtitle: {
    en: 'Dedicated recovery day for tissue repair, hydration, and light mobility.',
    ar: 'يوم مخصص لاستشفاء الألياف العضلية وتجديد النشاط والمرونة الخفيفة.',
  },
  focusCategories: [],
  primaryMuscleGroup: 'core',
});

function getSplitBlueprint(answers: FreeQuestionnaireAnswers): SplitBlueprint {
  const { trainingDays } = answers;

  if (trainingDays === 2) {
    return {
      splitName: {
        en: '2-Day Balanced Upper / Lower Split',
        ar: 'جدول يومين المتوازن (علوي / سفلي)',
      },
      splitSummary: {
        en: 'Efficient twice-weekly structure training every major muscle group with generous recovery.',
        ar: 'توزيع ذكي على يومين أسبوعياً يغطي عضلات الجسم العلوية والسفلية مع استشفاء وافر.',
      },
      days: [
        {
          weekday: 6,
          isRestDay: false,
          title: { en: 'Upper Body Foundation', ar: 'الجزء العلوي الشامل' },
          subtitle: { en: 'Chest, Back, Shoulders & Arms', ar: 'الصدر والظهر والأكتاف والذراعان' },
          focusCategories: ['chest', 'back', 'shoulders', 'biceps', 'triceps'],
          primaryMuscleGroup: 'chest',
        },
        REST_TEMPLATE(0),
        REST_TEMPLATE(1),
        {
          weekday: 2,
          isRestDay: false,
          title: { en: 'Legs & Core Stability', ar: 'الأرجل والبطن والجذع' },
          subtitle: { en: 'Quads, Glutes, Hamstrings & Core', ar: 'الفخذان والأرداف والسمانة وعضلات الجذع' },
          focusCategories: ['legs', 'core'],
          primaryMuscleGroup: 'legs',
        },
        REST_TEMPLATE(3),
        REST_TEMPLATE(4),
        REST_TEMPLATE(5),
      ],
    };
  }

  if (trainingDays === 3) {
    return {
      splitName: {
        en: '3-Day Push · Pull · Legs & Core Split',
        ar: 'جدول ٣ أيام (دفع · سحب · أرجل وجذع)',
      },
      splitSummary: {
        en: 'Alternates training days and recovery days across the week for steady, sustainable progress.',
        ar: 'يفصل كل يوم تمرين بيوم استشفاء كامل لتحقيق أفضل توازن بين البناء العضلي والراحة.',
      },
      days: [
        {
          weekday: 6,
          isRestDay: false,
          title: { en: 'Push — Chest, Shoulders & Triceps', ar: 'يوم الدفع — الصدر والأكتاف والترايسبس' },
          subtitle: { en: 'Coordinated upper-body pressing muscles', ar: 'عضلات الدفع العلوية بتناغم متكامل' },
          focusCategories: ['chest', 'shoulders', 'triceps'],
          primaryMuscleGroup: 'chest',
        },
        REST_TEMPLATE(0),
        {
          weekday: 1,
          isRestDay: false,
          title: { en: 'Pull — Back & Biceps', ar: 'يوم السحب — الظهر والبايسبس' },
          subtitle: { en: 'Upper-back posture, lats & arm flexion', ar: 'تقوية عضلات الظهر والقوام والبايسبس' },
          focusCategories: ['back', 'biceps'],
          primaryMuscleGroup: 'back',
        },
        REST_TEMPLATE(2),
        {
          weekday: 3,
          isRestDay: false,
          title: { en: 'Legs & Core', ar: 'الأرجل والبطن والجذع' },
          subtitle: { en: 'Lower-body strength & trunk stability', ar: 'بناء قوة الأرجل وثبات عضلات البطن والجذع' },
          focusCategories: ['legs', 'core'],
          primaryMuscleGroup: 'legs',
        },
        REST_TEMPLATE(4),
        REST_TEMPLATE(5),
      ],
    };
  }

  if (trainingDays === 4) {
    return {
      splitName: {
        en: '4-Day Classic Muscle-Pair Split',
        ar: 'جدول ٤ أيام الكلاسيكي المتخصص',
      },
      splitSummary: {
        en: 'Pairs synergistic muscle groups across four focused sessions with three built-in recovery days.',
        ar: 'يدمج المجموعات العضلية المتآزرة في ٤ حصص مركّزة مع ٣ أيام مخصصة للاستشفاء.',
      },
      days: [
        {
          weekday: 6,
          isRestDay: false,
          title: { en: 'Chest & Triceps', ar: 'الصدر والترايسبس' },
          subtitle: { en: 'Pectoral pressing & triceps extension', ar: 'تمارين الصدر الأساس وعزل الترايسبس' },
          focusCategories: ['chest', 'triceps'],
          primaryMuscleGroup: 'chest',
        },
        {
          weekday: 0,
          isRestDay: false,
          title: { en: 'Back & Biceps', ar: 'الظهر والبايسبس' },
          subtitle: { en: 'Vertical/horizontal pulling & biceps curls', ar: 'تمارين سحب الظهر وتقوية البايسبس' },
          focusCategories: ['back', 'biceps'],
          primaryMuscleGroup: 'back',
        },
        REST_TEMPLATE(1),
        {
          weekday: 2,
          isRestDay: false,
          title: { en: 'Legs', ar: 'الأرجل' },
          subtitle: { en: 'Quads, glutes, hamstrings & calves', ar: 'الفخذ الأمامي والخلفي والأرداف والسمانة' },
          focusCategories: ['legs'],
          primaryMuscleGroup: 'legs',
        },
        {
          weekday: 3,
          isRestDay: false,
          title: { en: 'Shoulders & Core', ar: 'الأكتاف والبطن والجذع' },
          subtitle: { en: 'Three-head deltoids & core stability', ar: 'الرؤوس الثلاثة للأكتاف وعضلات الجذع' },
          focusCategories: ['shoulders', 'core'],
          primaryMuscleGroup: 'shoulders',
        },
        REST_TEMPLATE(4),
        REST_TEMPLATE(5),
      ],
    };
  }

  if (trainingDays === 5) {
    return {
      splitName: {
        en: '5-Day Comprehensive Strength Split',
        ar: 'جدول ٥ أيام الشامل والمتدرج',
      },
      splitSummary: {
        en: 'Dedicated focus on every muscle group plus mid-week and weekend recovery days.',
        ar: 'تغطية دقيقة لكل عضلة على مدار ٥ أيام مع يومي راحة واستشفاء في منتصف ونهاية الأسبوع.',
      },
      days: [
        {
          weekday: 6,
          isRestDay: false,
          title: { en: 'Chest & Triceps', ar: 'الصدر والترايسبس' },
          subtitle: { en: 'Chest strength & triceps lockout control', ar: 'تقوية الصدر وعزل عضلات الترايسبس' },
          focusCategories: ['chest', 'triceps'],
          primaryMuscleGroup: 'chest',
        },
        {
          weekday: 0,
          isRestDay: false,
          title: { en: 'Back & Biceps', ar: 'الظهر والبايسبس' },
          subtitle: { en: 'Lat width, mid-back & biceps', ar: 'عرض وسماكة الظهر وتقوية البايسبس' },
          focusCategories: ['back', 'biceps'],
          primaryMuscleGroup: 'back',
        },
        REST_TEMPLATE(1),
        {
          weekday: 2,
          isRestDay: false,
          title: { en: 'Legs', ar: 'الأرجل' },
          subtitle: { en: 'Complete lower-body foundation', ar: 'تقوية شاملة لعضلات الأرجل والأرداف' },
          focusCategories: ['legs'],
          primaryMuscleGroup: 'legs',
        },
        {
          weekday: 3,
          isRestDay: false,
          title: { en: 'Shoulders & Core', ar: 'الأكتاف والبطن والجذع' },
          subtitle: { en: 'Deltoid balance & abdominal control', ar: 'تناسق الأكتاف وثبات البطن والجذع' },
          focusCategories: ['shoulders', 'core'],
          primaryMuscleGroup: 'shoulders',
        },
        {
          weekday: 4,
          isRestDay: false,
          title: { en: 'Arms & Upper Posture', ar: 'الذراعان وتوازن الجزء العلوي' },
          subtitle: { en: 'Biceps, triceps & upper-back posture', ar: 'تركيز متوازن على البايسبس والترايسبس وأعلى الظهر' },
          focusCategories: ['biceps', 'triceps', 'back'],
          primaryMuscleGroup: 'arms',
        },
        REST_TEMPLATE(5),
      ],
    };
  }

  // 6 Days: Push / Pull / Legs x 2 + Dedicated Friday Recovery
  return {
    splitName: {
      en: '6-Day Dual Push · Pull · Legs Split',
      ar: 'جدول ٦ أيام المزدوج (دفع · سحب · أرجل)',
    },
    splitSummary: {
      en: 'Structured six-day rotation hitting each muscle twice weekly with shorter per-session volume and Friday recovery.',
      ar: 'دورة تدريبية منظمة من ٦ أيام بحجم متزن لكل حصة ويوم راحة أساسي يوم الجمعة.',
    },
    days: [
      {
        weekday: 6,
        isRestDay: false,
        title: { en: 'Chest & Triceps', ar: 'الصدر والترايسبس' },
        subtitle: { en: 'Primary pressing & triceps extension', ar: 'الضغط الأساسي للصدر ومد الترايسبس' },
        focusCategories: ['chest', 'triceps'],
        primaryMuscleGroup: 'chest',
      },
      {
        weekday: 0,
        isRestDay: false,
        title: { en: 'Back & Biceps', ar: 'الظهر والبايسبس' },
        subtitle: { en: 'Rowing, pulldowns & biceps curls', ar: 'السحب والتجديف للظهر ومرجحة البايسبس' },
        focusCategories: ['back', 'biceps'],
        primaryMuscleGroup: 'back',
      },
      {
        weekday: 1,
        isRestDay: false,
        title: { en: 'Legs & Core', ar: 'الأرجل والبطن والجذع' },
        subtitle: { en: 'Quads, glutes & core bracing', ar: 'الفخذان والأرداف وتثبيت الجذع' },
        focusCategories: ['legs', 'core'],
        primaryMuscleGroup: 'legs',
      },
      {
        weekday: 2,
        isRestDay: false,
        title: { en: 'Shoulders & Chest Detail', ar: 'الأكتاف وتفاصيل الصدر' },
        subtitle: { en: 'Overhead/lateral delts & fly movements', ar: 'الأكتاف الجانبية والخلفية وتفتيح الصدر' },
        focusCategories: ['shoulders', 'chest'],
        primaryMuscleGroup: 'shoulders',
      },
      {
        weekday: 3,
        isRestDay: false,
        title: { en: 'Arms & Upper Back', ar: 'الذراعان وأعلى الظهر' },
        subtitle: { en: 'Targeted biceps, triceps & rear posture', ar: 'عزل البايسبس والترايسبس ودعم القوام' },
        focusCategories: ['biceps', 'triceps', 'back'],
        primaryMuscleGroup: 'arms',
      },
      {
        weekday: 4,
        isRestDay: false,
        title: { en: 'Posterior Legs & Core', ar: 'الأرجل الخلفية والجذع' },
        subtitle: { en: 'Hamstrings, glutes, calves & obliques', ar: 'الفخذ الخلفي والسمانة وعضلات الجوانب' },
        focusCategories: ['legs', 'core'],
        primaryMuscleGroup: 'core',
      },
      REST_TEMPLATE(5),
    ],
  };
}

function getTargetExerciseCount(answers: FreeQuestionnaireAnswers): number {
  const { sessionMinutes, experience, age } = answers;
  let count = 4;
  if (sessionMinutes === 20) count = 3;
  else if (sessionMinutes === 30) count = 4;
  else if (sessionMinutes === 45) count = 5;
  else count = 6;

  // Keep beginner & 55+ volume comfortable and sustainable
  if ((experience === 'beginner' || age >= 55) && count > 5) {
    count = 5;
  }
  return count;
}

function allowedEquipmentCategories(answers: FreeQuestionnaireAnswers): FreeEquipmentItem[] {
  if (answers.equipment === 'dumbbells') return ['dumbbell', 'bodyweight'];
  if (answers.equipment === 'cables') return ['cable', 'bodyweight'];
  if (answers.equipment === 'both') return ['dumbbell', 'cable', 'bodyweight'];
  return ['bodyweight'];
}

export function filterEligibleExercises(
  category: FreeMuscleCategory,
  answers: FreeQuestionnaireAnswers
): FreeExercise[] {
  const allowedEq = allowedEquipmentCategories(answers);
  const needsJointCare = answers.age >= 50 || answers.age < 17 || answers.experience === 'beginner';

  const pool = FREE_EXERCISES.filter((ex) => {
    if (ex.subMuscle !== category) return false;
    if (!ex.environments.includes(answers.location)) return false;
    if (!allowedEq.includes(ex.equipmentCategory)) return false;
    if (answers.experience === 'beginner' && ex.difficulty === 'advanced') return false;
    if (answers.age >= 55 && ex.difficulty === 'advanced') return false;
    return true;
  });

  // Sort so primary requested equipment comes first (no bodyweight dilution when user owns dumbbells/cables),
  // and joint-friendly exercises take priority for beginners / older adults.
  return [...pool].sort((a, b) => {
    const eqRank = (item: FreeExercise): number => {
      if (answers.equipment === 'dumbbells') return item.equipmentCategory === 'dumbbell' ? 0 : 2;
      if (answers.equipment === 'cables') return item.equipmentCategory === 'cable' ? 0 : 2;
      if (answers.equipment === 'both') {
        return item.equipmentCategory === 'dumbbell' || item.equipmentCategory === 'cable' ? 0 : 2;
      }
      return 0;
    };
    const rA = eqRank(a);
    const rB = eqRank(b);
    if (rA !== rB) return rA - rB;

    if (needsJointCare && a.jointFriendly !== b.jointFriendly) {
      return a.jointFriendly ? -1 : 1;
    }
    return 0;
  });
}

function prescribeVolume(
  ex: FreeExercise,
  answers: FreeQuestionnaireAnswers
): FreePlannedExercise {
  const isSeniorOrYouth = answers.age >= 52 || answers.age < 17;
  let sets = 3;
  if (answers.experience === 'beginner') {
    sets = answers.sessionMinutes === 20 ? 2 : 3;
  } else if (answers.experience === 'intermediate') {
    sets = answers.sessionMinutes >= 45 ? 4 : 3;
  } else {
    sets = isSeniorOrYouth ? 3 : 4;
  }

  let restSeconds = ex.restSeconds;
  if (isSeniorOrYouth) {
    restSeconds = Math.max(60, restSeconds + 15);
  } else if (answers.experience === 'advanced' && answers.sessionMinutes <= 30) {
    restSeconds = Math.max(45, restSeconds - 10);
  }

  return {
    exerciseId: ex.id,
    sets,
    reps: ex.reps,
    defaultRepsCount: ex.defaultRepsCount,
    restSeconds,
  };
}

function selectDayExercises(
  focusCategories: FreeMuscleCategory[],
  targetCount: number,
  answers: FreeQuestionnaireAnswers,
  daySeedOffset: number
): FreePlannedExercise[] {
  const selected: FreeExercise[] = [];
  const usedIds = new Set<string>();

  // Prepare pools per focus category
  const pools = focusCategories.map((cat) => {
    const list = filterEligibleExercises(cat, answers);
    // Rotate slightly on repeat focus days in 5/6-day splits so Day 4/5/6 get fresh exercise variety
    if (daySeedOffset > 0 && list.length > 2) {
      const shift = daySeedOffset % list.length;
      return [...list.slice(shift), ...list.slice(0, shift)];
    }
    return list;
  });

  let pass = 0;
  while (selected.length < targetCount && pass < 10) {
    let addedInPass = false;
    for (let cIdx = 0; cIdx < pools.length && selected.length < targetCount; cIdx++) {
      const pool = pools[cIdx];
      // When equipment === 'both', alternate preference between dumbbell and cable!
      const preferCable =
        answers.equipment === 'both' && (selected.length + daySeedOffset) % 2 === 1;

      let candidate = pool.find((ex) => {
        if (usedIds.has(ex.id)) return false;
        if (answers.equipment === 'both') {
          return preferCable
            ? ex.equipmentCategory === 'cable'
            : ex.equipmentCategory === 'dumbbell';
        }
        return true;
      });

      if (!candidate) {
        candidate = pool.find((ex) => !usedIds.has(ex.id));
      }

      if (candidate) {
        selected.push(candidate);
        usedIds.add(candidate.id);
        addedInPass = true;
      }
    }
    if (!addedInPass) break;
    pass++;
  }

  return selected.map((ex) => prescribeVolume(ex, answers));
}

export function generatePersonalizedFreePlan(
  answers: FreeQuestionnaireAnswers
): FreeGeneratedPlan {
  const blueprint = getSplitBlueprint(answers);
  const targetExCount = getTargetExerciseCount(answers);

  let activeDayCounter = 0;
  const days: FreeDayPlan[] = blueprint.days.map((tpl) => {
    if (tpl.isRestDay) {
      return {
        weekday: tpl.weekday,
        isRestDay: true,
        title: tpl.title,
        subtitle: tpl.subtitle,
        focusCategories: [],
        primaryMuscleGroup: tpl.primaryMuscleGroup,
        estimatedMinutes: 0,
        exercises: [],
      };
    }

    const exercises = selectDayExercises(
      tpl.focusCategories,
      targetExCount,
      answers,
      activeDayCounter
    );
    activeDayCounter++;

    return {
      weekday: tpl.weekday,
      isRestDay: false,
      title: tpl.title,
      subtitle: tpl.subtitle,
      focusCategories: tpl.focusCategories,
      primaryMuscleGroup: tpl.primaryMuscleGroup,
      estimatedMinutes: answers.sessionMinutes,
      exercises,
    };
  });

  const safetyNote: BilingualText =
    answers.age >= 50
      ? {
          en: 'Joint-protective exercise variations and extended recovery intervals have been prioritized. Move smoothly and stop any exercise immediately if sharp pain occurs.',
          ar: 'تم اختيار تمارين مراعية لسلامة المفاصل مع فترات راحة مريحة. تحرّك بانسيابية وتوقّف فوراً إذا شعرت بأي ألم حاد.',
        }
      : {
          en: 'Prioritize clean, controlled technique over heavy weight, warm up for 3–5 minutes before lifting, and stop any exercise if it causes joint pain.',
          ar: 'قدّم إتقان الأداء والتحكم الحركي على ثقل الأوزان دائماً، وأحمِ مفاصلك لـ ٣–٥ دقائق قبل البدء، وتوقّف فوراً إذا سبب أي تمرين ألماً مفصلياً.',
        };

  return {
    id: `free-plan-${Date.now()}`,
    createdAt: new Date().toISOString(),
    splitName: blueprint.splitName,
    splitSummary: blueprint.splitSummary,
    safetyNote,
    answers,
    days,
    completedDatesByWeekday: {},
  };
}

export function getAlternativeExercisesForSlot(
  currentExerciseId: string,
  dayFocusCategories: FreeMuscleCategory[],
  currentDayExerciseIds: string[],
  answers: FreeQuestionnaireAnswers
): FreeExercise[] {
  const current = FREE_EXERCISE_BY_ID[currentExerciseId];
  const primaryCategory = current?.subMuscle ?? dayFocusCategories[0] ?? 'chest';
  const exclude = new Set(currentDayExerciseIds.filter((id) => id !== currentExerciseId));

  // Same sub-muscle alternatives first, then other focus categories of that workout day
  const sameMuscle = filterEligibleExercises(primaryCategory, answers).filter(
    (ex) => ex.id !== currentExerciseId && !exclude.has(ex.id)
  );

  const otherCategories = dayFocusCategories
    .filter((c) => c !== primaryCategory)
    .flatMap((c) => filterEligibleExercises(c, answers))
    .filter((ex) => ex.id !== currentExerciseId && !exclude.has(ex.id));

  const seen = new Set<string>();
  const combined: FreeExercise[] = [];
  for (const ex of [...sameMuscle, ...otherCategories]) {
    if (!seen.has(ex.id)) {
      seen.add(ex.id);
      combined.push(ex);
    }
  }
  return combined;
}

export function createPlannedExerciseFromSwap(
  newExercise: FreeExercise,
  answers: FreeQuestionnaireAnswers
): FreePlannedExercise {
  return prescribeVolume(newExercise, answers);
}
