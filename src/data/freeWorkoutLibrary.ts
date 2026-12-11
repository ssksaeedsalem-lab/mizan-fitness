import type {
  BilingualList,
  BilingualText,
  FreeExercise,
  FreeMuscleCategory,
  FreeWorkoutLocation,
  FreeEquipmentItem,
} from '../types';
import { EXERCISES } from './exercises';

const BASE_URL = import.meta.env.BASE_URL;

// Enrich the 24 existing verified home exercises with sub-muscle, equipment category, technique & common mistakes
const ENRICHED_META: Record<
  string,
  {
    subMuscle: FreeMuscleCategory;
    equipmentCategory: FreeEquipmentItem;
    environments: FreeWorkoutLocation[];
    jointFriendly: boolean;
    techniqueNote: BilingualText;
    commonMistakes: BilingualList;
  }
> = {
  // Chest
  '1274': {
    subMuscle: 'chest',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Keep neutral wrists gripping the hex dumbbells and lower your sternum smoothly between the handles with elbows angled ~45° from your torso.',
      ar: 'حافظ على استقامة المعصمين أثناء الإمساك بمقابض الدمبل وانزل بصدرك ببطء بينهما مع إبقاء المرفقين بزاوية ٤٥ درجة.',
    },
    commonMistakes: {
      en: ['Flaring elbows straight out at 90°', 'Letting the lower back sag toward the floor'],
      ar: ['فتح المرفقين للخارج بزاوية ٩٠ درجة', 'ترك أسفل الظهر يهبط للأسفل أثناء النزول'],
    },
  },
  '0662': {
    subMuscle: 'chest',
    equipmentCategory: 'bodyweight',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Maintain a rigid plank line from head to heels, Screw palms gently into the floor, and push smoothly to full scapular control.',
      ar: 'شدّ الجسم في خط مستقيم من الرأس للكعبين، وثبّت الكفين على الأرض مع دفع متزن للأعلى.',
    },
    commonMistakes: {
      en: ['Half repetitions without chest control', 'Craning the neck forward toward the floor'],
      ar: ['أداء نصف مدى حركي بتسرع', 'مد الرقبة للأمام بدلاً من إبقائها محايدة'],
    },
  },
  '0660': {
    subMuscle: 'triceps',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: false,
    techniqueNote: {
      en: 'Tuck your elbows close to your ribs throughout the descent and drive directly through the palms on the dumbbell handles.',
      ar: 'أبقِ المرفقين ملاصقين لجانبي الجذع طوال النزول وادفع بقوة عبر مقابض الدمبل.',
    },
    commonMistakes: {
      en: ['Allowing dumbbells to roll or shift', 'Splaying elbows wide away from the ribcage'],
      ar: ['استخدام دمبل دائري قابل للتدحرج غير مثبت', 'إبعاد المرفقين عن الجذع مما يقلل تفعيل الترايسبس'],
    },
  },
  '1297': {
    subMuscle: 'chest',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Create continuous inward pressure against the dumbbell ends while extending forward slowly at sternum height.',
      ar: 'اضغط الكفين للداخل باستمرار على طرفي الدمبل أثناء المد للأمام بمستوى منتصف الصدر.',
    },
    commonMistakes: {
      en: ['Shrugging shoulders up toward the ears', 'Leaning backward from the lower spine'],
      ar: ['رفع الكتفين باتجاه الأذنين أثناء الضغط', 'الميل بالظهر للخلف لتعويض الوزن'],
    },
  },

  // Back
  '0293': {
    subMuscle: 'back',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Hinge at the hips with a flat neutral spine and pull elbows back toward your hip pockets, pausing briefly at peak contraction.',
      ar: 'اثنِ الوركين للخلف بظهر مستقيم تماماً واسحب المرفقين باتجاه الورك مع التوقف لحظة في الأعلى.',
    },
    commonMistakes: {
      en: ['Rounding the lower back', 'Using momentum to jerk the weights upward'],
      ar: ['تقويس أسفل الظهر أثناء السحب', 'أرجحة الجذع لرفع الوزن بالزخم'],
    },
  },
  '1329': {
    subMuscle: 'back',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Rotate palms smoothly as you row toward the waist so the lats and mid-back contract deeply without shrugging.',
      ar: 'أدر القبضة بسلاسة أثناء سحب الدمبل نحو الخصر لتفعيل العضلة العريضة ووسط الظهر بعمق.',
    },
    commonMistakes: {
      en: ['Standing too upright and turning the row into a shrug', 'Dropping the dumbbells abruptly'],
      ar: ['الوقوف باستقامة زائدة فتحول التمرين إلى رفع أكتاف', 'إفلات الوزن بسرعة في مرحلة النزول'],
    },
  },
  '0406': {
    subMuscle: 'back',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Elevate the shoulders straight upward with long arms, hold 1 second at the top, and lower slowly.',
      ar: 'ارفع الكتفين عمودياً للأعلى مع بقاء الذراعين مفرودتين واثبت ثانية في الأعلى قبل النزول البطيء.',
    },
    commonMistakes: {
      en: ['Rolling shoulders in circles under load', 'Bending elbows to curl the weight'],
      ar: ['تدوير الكتفين بشكل دائري تحت الحمل', 'ثني المرفقين بدلاً من العزل العلوي للترابيس'],
    },
  },
  '3664': {
    subMuscle: 'back',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: false,
    techniqueNote: {
      en: 'Stack hips and shoulders in a stable side plank and raise a light dumbbell in a smooth arc using your upper back.',
      ar: 'ثبّت الوركين والكتفين في وضع البلانك الجانبي وارفع دمبل خفيفاً بقوس هادئ من أعلى الظهر.',
    },
    commonMistakes: {
      en: ['Choosing a dumbbell that is too heavy', 'Twisting the ribcage open excessively'],
      ar: ['استخدام وزن ثقيل يخل بتوازن الكتف', 'هبوط الورك باتجاه الأرض أثناء الحركة'],
    },
  },

  // Shoulders
  '0426': {
    subMuscle: 'shoulders',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Press in the scapular plane (elbows ~30° forward of the torso) while keeping ribs stacked over your pelvis.',
      ar: 'ادفع الدمبل في مسار مريح للكتف (المرفقان للأمام قليلاً بزاوية ٣٠ درجة) مع شد البطن والأرداف.',
    },
    commonMistakes: {
      en: ['Over-arching the lower back as weights fatigue', 'Clanging dumbbells together aggressively'],
      ar: ['تقويس أسفل الظهر للخلف عند التعب', 'صدم الدمبل ببعضهما بقوة فوق الرأس'],
    },
  },
  '0334': {
    subMuscle: 'shoulders',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Lead with your elbows slightly ahead of your torso up to shoulder level—think pushing walls apart rather than lifting high.',
      ar: 'قد الحركة بالمرفقين للأمام قليلاً حتى مستوى الكتف فقط وكأنك تدفع الدمبل للجانبين بعيداً عنك.',
    },
    commonMistakes: {
      en: ['Swinging hips to heave heavy dumbbells', 'Raising hands way above shoulder height'],
      ar: ['استخدام أرجحة الجسم لرفع أوزان ثقيلة', 'رفع اليدين أعلى من مستوى الكتف دون حاجة'],
    },
  },
  '0310': {
    subMuscle: 'shoulders',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Lift smoothly to eye/shoulder height with a soft elbow bend and lower on a steady 2-second count.',
      ar: 'ارفع الدمبل بهدوء حتى مستوى الكتف مع ثنية خفيفة بالمرفق وانزل ببطء خلال ثانيتين.',
    },
    commonMistakes: {
      en: ['Rocking torso backward at the start of every rep', 'Dropping arms without eccentric control'],
      ar: ['الميل بالجذع للخلف مع بداية كل تكرار', 'إسقاط الذراعين بسرعة دون مقاومة الجاذبية'],
    },
  },
  '0380': {
    subMuscle: 'shoulders',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Maintain a stable hip hinge and sweep arms wide from the rear deltoids without pinching shoulder blades prematurely.',
      ar: 'حافظ على ميلان الجذع بثبات وافتح الذراعين للجانبين بالتركيز على الكتف الخلفي بهدوء.',
    },
    commonMistakes: {
      en: ['Bouncing torso up and down', 'Using excessive weight that turns the lift into a row'],
      ar: ['تحريك الجذع للأعلى والأسفل مع التكرارات', 'اختيار وزن مفرط يحوّل التمرين إلى سحب ظهر'],
    },
  },

  // Biceps
  '0294': {
    subMuscle: 'biceps',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Pin upper arms calmly at your sides, supinate palms fully as you curl up, and lower all the way to full elbow extension.',
      ar: 'ثبّت أعلى الذراعين بجانب الجذع وأدر الكفين للأعلى مع عصر البايسبس ثم انزل لمد كامل ومتحكم.',
    },
    commonMistakes: {
      en: ['Swinging lower back to start the curl', 'Cutting range of motion short at the bottom'],
      ar: ['أرجحة الظهر لرفع الوزن في بداية الحركة', 'عدم مد الذراع بالكامل في أسفل التكرار'],
    },
  },
  '0313': {
    subMuscle: 'biceps',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Keep thumbs pointing forward in a neutral hammer grip throughout both the upward curl and slow descent.',
      ar: 'حافظ على اتجاه الإبهامين للأمام بقبضة محايدة طوال الصعود والنزول البطيء.',
    },
    commonMistakes: {
      en: ['Driving elbows forward to lift higher', 'Rushing the lowering phase'],
      ar: ['تقديم المرفقين للأمام لرفع الوزن أعلى', 'التسرع في إنزال الدمبل دون تحكم'],
    },
  },

  // Triceps
  '0430': {
    subMuscle: 'triceps',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Brace abs firmly, keep elbows pointing forward/upward, and hinge only at the elbow joint behind your head.',
      ar: 'شدّ عضلات البطن جيداً وأبقِ المرفقين متجهين للأعلى مع حصر الحركة في مفصل المرفق فقط.',
    },
    commonMistakes: {
      en: ['Flaring elbows wide apart', 'Hyperextending the lower back'],
      ar: ['فتح المرفقين بعيداً عن الرأس', 'تقويس أسفل الظهر أثناء المد العلوي'],
    },
  },
  '0420': {
    subMuscle: 'triceps',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Lock your upper arm parallel to the floor first, then extend the forearm smoothly to a 1-second lockout.',
      ar: 'ثبّت العضد موازياً للأرض أولاً ثم افرد الساعد للخلف بالكامل مع التوقف ثانية عند القمة.',
    },
    commonMistakes: {
      en: ['Swinging the whole arm like a pendulum', 'Dropping the elbow below torso level'],
      ar: ['أرجحة الذراع كاملة كبندول الساعة', 'إنزال المرفق عن مستوى الجذع أثناء التكرار'],
    },
  },

  // Legs
  '1760': {
    subMuscle: 'legs',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Hold the dumbbell close to your sternum, sit hips down between your heels with chest tall, and track knees over toes.',
      ar: 'أمسك الدمبل قريباً من الصدر وانزل بالورك بهدوء مع بقاء الصدر مرفوعاً والركبتين باتجاه الأصابع.',
    },
    commonMistakes: {
      en: ['Letting knees cave inward on the way up', 'Lifting heels off the floor'],
      ar: ['ضم الركبتين للداخل أثناء الصعود', 'ارتفاع الكعبين عن الأرض خلال القرفصاء'],
    },
  },
  '0336': {
    subMuscle: 'legs',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: false,
    techniqueNote: {
      en: 'Step hip-width apart (like train tracks, not a tightrope), lower under control, and drive back through your front heel.',
      ar: 'اخطُ للأمام بعرض الوركين للحفاظ على التوازن وادفع من كعب القدم الأمامية للعودة بثبات.',
    },
    commonMistakes: {
      en: ['Slamming the back knee onto the floor', 'Rounding the shoulders forward'],
      ar: ['ارتطام الركبة الخلفية بالأرض بقوة', 'انحناء الكتفين والصدر للأمام'],
    },
  },
  '1459': {
    subMuscle: 'legs',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Keep dumbbells grazing your thighs/shins as you push hips straight back until your hamstrings reach a strong stretch.',
      ar: 'أبقِ الدمبل قريباً جداً من الفخذين وادفع الورك للخلف بظهر محايد حتى تشعر بتمدد الفخذ الخلفي.',
    },
    commonMistakes: {
      en: ['Rounding the lumbar spine to reach lower', 'Turning the hinge into a deep squat'],
      ar: ['تقويس أسفل الظهر للنزول لمسافة أعمق', 'ثني الركبتين كثيراً فيتحول التمرين لقرفصاء'],
    },
  },
  '0417': {
    subMuscle: 'legs',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Press evenly through the big-toe and second-toe ball of each foot, pause 1 second at full height, and lower slowly.',
      ar: 'اصعد على مقدمة القدمين بالتساوي واثبت ثانية كاملة في الأعلى قبل النزول البطيء.',
    },
    commonMistakes: {
      en: ['Bouncing rapidly at the bottom using Achilles elasticity', 'Rolling ankles outward'],
      ar: ['الارتداد السريع في الأسفل دون تحكم عضلي', 'ميل الكاحلين للخارج أثناء الصعود'],
    },
  },

  // Core
  '0407': {
    subMuscle: 'core',
    equipmentCategory: 'dumbbell',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Hold a single dumbbell on one side only and glide strictly side-to-side without twisting forward or backward.',
      ar: 'أمسك دمبل واحداً في يد واحدة فقط وتحرّك جانبياً بدقة دون التفاف للأمام أو الخلف.',
    },
    commonMistakes: {
      en: ['Holding two dumbbells simultaneously (cancels resistance)', 'Tilting the pelvis sideways'],
      ar: ['حمل دمبل في كلتا اليدين معاً فيلغي كل منهما الآخر', 'دفع الحوض جانبياً بدلاً من ثني الجذع'],
    },
  },
  '0687': {
    subMuscle: 'core',
    equipmentCategory: 'bodyweight',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Keep heels lightly grounded for lumbar stability and rotate your entire ribcage—not just your hands—from side to side.',
      ar: 'ثبّت الكعبين على الأرض لدعم أسفل الظهر وأدر القفص الصدري بالكامل يميناً ويساراً.',
    },
    commonMistakes: {
      en: ['Tapping hands side-to-side while chest stays forward', 'Slouching the spine'],
      ar: ['تحريك اليدين فقط بينما يبقى الصدر للأمام', 'تحديب الظهر وفقدان استقامة الجذع'],
    },
  },
  '0276': {
    subMuscle: 'core',
    equipmentCategory: 'bodyweight',
    environments: ['home', 'gym'],
    jointFriendly: true,
    techniqueNote: {
      en: 'Keep your lower ribs gently anchored to the mat and extend opposite limbs only as far as your lower back stays flat.',
      ar: 'أبقِ أسفل الظهر ملاصقاً للأرض تماماً ومدّ الذراع والساق المتعاكستين ببطء مع الزفير.',
    },
    commonMistakes: {
      en: ['Allowing an arch to pop up under the lower back', 'Moving limbs hastily without breathing'],
      ar: ['ارتفاع أسفل الظهر عن الأرض أثناء مد الساق', 'التسرع في التبديل وكتم النفس'],
    },
  },
  '0464': {
    subMuscle: 'core',
    equipmentCategory: 'bodyweight',
    environments: ['home', 'gym'],
    jointFriendly: false,
    techniqueNote: {
      en: 'Press forearms actively into the floor so shoulder blades stay supported while rotating hips with smooth control.',
      ar: 'ادفع الساعدين بقوة على الأرض لتثبيت الأكتاف وأدر الوركين يميناً ويساراً بتحكم هادئ.',
    },
    commonMistakes: {
      en: ['Dropping hips abruptly to the mat', 'Holding your breath'],
      ar: ['ترك الوركين يسقطان بقوة على الأرض', 'حبس النفس طوال مدة البلانك'],
    },
  },
};

const BASE_ENRICHED_EXERCISES: FreeExercise[] = EXERCISES.map((ex) => {
  const m = ENRICHED_META[ex.id];
  return {
    ...ex,
    subMuscle: m.subMuscle,
    equipmentCategory: m.equipmentCategory,
    environments: m.environments,
    jointFriendly: m.jointFriendly,
    techniqueNote: m.techniqueNote,
    commonMistakes: m.commonMistakes,
  };
});

// 42 Brand-New Visually Verified Exercises (Gym Dumbbells + Complete Cable Machine Collection + Bodyweight)
const ADDITIONAL_FREE_EXERCISES: FreeExercise[] = [
  // ==================== A. GYM DUMBBELL EXERCISES ====================
  {
    id: '0289',
    muscleGroup: 'chest',
    subMuscle: 'chest',
    equipmentCategory: 'dumbbell',
    environments: ['gym'],
    jointFriendly: true,
    name: { en: 'Dumbbell Bench Press', ar: 'ضغط الصدر بالدمبل على البنش' },
    gifUrl: `${BASE_URL}gifs/0289.gif`,
    summary: {
      en: 'Foundational horizontal pressing movement for full pectoral development and balanced shoulder stability.',
      ar: 'التمرين الأساسي لبناء عضلات الصدر بتوازن كامل ومدى حركي طبيعي لكل ذراع على البنش المسطح.',
    },
    targetMuscles: {
      en: ['Pectoralis Major', 'Anterior Deltoids', 'Triceps'],
      ar: ['العضلة الصدرية الكبرى', 'الكتف الأمامي', 'الترايسبس'],
    },
    equipmentNote: { en: 'Pair of dumbbells + flat gym bench', ar: 'زوج دمبل + بنش مسطح في النادي' },
    steps: {
      en: [
        'Sit on a flat bench with dumbbells resting on your thighs, then lie back smoothly while bringing the weights to chest level.',
        'Plant both feet firmly on the floor and retract your shoulder blades against the pad.',
        'Lower the dumbbells slowly until elbows sit slightly below bench level at a comfortable 45° angle.',
        'Press upward in a gentle arc over mid-chest without clanging the dumbbells together.',
      ],
      ar: [
        'اجلس على البنش المسطح والدمبل على الفخذين، ثم استلقِ بانتظام مع رفع الأوزان لمستوى الصدر.',
        'ثبّت القدمين جيداً على الأرض واجمع لوحي الكتف للخلف على مسند البنش.',
        'انزل بالدمبل ببطء وتحكم بزاوية مرفق ٤٥ درجة حتى تتمدد عضلات الصدر.',
        'ادفع للأعلى في قوس خفيف فوق منتصف الصدر دون صدم الدمبل ببعضهما.',
      ],
    },
    techniqueNote: {
      en: 'Keep shoulder blades retracted into the bench throughout both pressing and lowering phases.',
      ar: 'حافظ على ثبات لوحي الكتف مضغوطين على البنش طوال الصعود والنزول لحماية مفصل الكتف.',
    },
    commonMistakes: {
      en: ['Flaring elbows straight out at 90°', 'Bouncing weights off the bottom position'],
      ar: ['فتح المرفقين بزاوية ٩٠ درجة للخارج', 'الارتداد السريع في أسفل التمرين بدون تحكم'],
    },
    sets: 3,
    reps: { en: '8–12 reps', ar: '٨–١٢ تكراراً' },
    defaultRepsCount: 10,
    restSeconds: 75,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Lower dumbbells to your thighs before sitting up at the end of a set.',
        'Stop immediately if you feel sharp front-shoulder discomfort.',
      ],
      ar: [
        'أعد الدمبل إلى الفخذين قبل الجلوس عند انتهاء المجموعة وليس برميهما جانباً.',
        'توقّف فوراً إذا شعرت بأي ألم حاد في مقدمة الكتف.',
      ],
    },
  },
  {
    id: '0314',
    muscleGroup: 'chest',
    subMuscle: 'chest',
    equipmentCategory: 'dumbbell',
    environments: ['gym'],
    jointFriendly: true,
    name: { en: 'Dumbbell Incline Bench Press', ar: 'ضغط الصدر العلوي بالدمبل' },
    gifUrl: `${BASE_URL}gifs/0314.gif`,
    summary: {
      en: 'Targets the clavicular upper chest and front shoulders on a 30°–45° incline bench.',
      ar: 'يستهدف الألياف العلوية لعضلة الصدر والكتف الأمامي بفعالية على البنش المائل بزاوية ٣٠–٤٥ درجة.',
    },
    targetMuscles: {
      en: ['Upper Pectorals', 'Anterior Deltoids', 'Triceps'],
      ar: ['الصدر العلوي', 'الكتف الأمامي', 'الترايسبس'],
    },
    equipmentNote: { en: 'Pair of dumbbells + 30° incline bench', ar: 'زوج دمبل + بنش مائل ٣٠ درجة' },
    steps: {
      en: [
        'Set an adjustable bench to a moderate 30° incline (avoid overly steep angles).',
        'Lie back with feet grounded and dumbbells positioned outside upper-chest level.',
        'Press the weights straight upward above your upper chest with controlled breathing.',
        'Lower slowly for 2–3 seconds to a comfortable chest stretch.',
      ],
      ar: [
        'اضبط زاوية البنش على ميلان معتدل (٣٠ درجة تقريباً) لتركيز الجهد على أعلى الصدر.',
        'استلقِ بثبات مع تثبيت القدمين ووضع الدمبل بمحاذاة أعلى الصدر.',
        'ادفع الأوزان للأعلى بمسار متزن مع الزفير الهادئ.',
        'انزل ببطء خلال ٢–٣ ثوانٍ حتى تشعر بتمدد مريح في أعلى الصدر.',
      ],
    },
    techniqueNote: {
      en: 'A 30° bench angle maximizes upper-chest recruitment without overloading the shoulder joint.',
      ar: 'زاوية ٣٠ درجة تمنح أفضل تفعيل لأعلى الصدر دون إجهاد زائد على مفصل الكتف.',
    },
    commonMistakes: {
      en: ['Setting bench too steep (>60°)', 'Lifting hips off the seat pad'],
      ar: ['رفع زاوية البنش كثيراً فيتحول لضغط أكتاف', 'رفع المقعدة عن البنش أثناء الدفع'],
    },
    sets: 3,
    reps: { en: '8–12 reps', ar: '٨–١٢ تكراراً' },
    defaultRepsCount: 10,
    restSeconds: 75,
    difficulty: 'moderate',
    safetyTips: {
      en: ['Keep upper back glued to the incline pad; stop if shoulder pain arises.'],
      ar: ['أبقِ أعلى الظهر ملاصقاً للمسند وتوقّف فوراً عند الشعور بأي ألم مفصلي.'],
    },
  },
  {
    id: '0308',
    muscleGroup: 'chest',
    subMuscle: 'chest',
    equipmentCategory: 'dumbbell',
    environments: ['gym'],
    jointFriendly: false,
    name: { en: 'Dumbbell Chest Fly', ar: 'تفتيح الصدر بالدمبل على البنش' },
    gifUrl: `${BASE_URL}gifs/0308.gif`,
    summary: {
      en: 'Wide-arc chest isolation exercise emphasizing stretch and inner pectoral squeeze.',
      ar: 'تمرين عزل لعضلات الصدر بقوس واسع يمنح تمدداً عميقاً وانقباضاً مركزاً.',
    },
    targetMuscles: {
      en: ['Pectoralis Major', 'Anterior Deltoid'],
      ar: ['العضلة الصدرية الكبرى', 'الكتف الأمامي'],
    },
    equipmentNote: { en: 'Light-to-moderate dumbbells + flat bench', ar: 'دمبل خفيف إلى متوسط + بنش مسطح' },
    steps: {
      en: [
        'Lie on a flat bench holding dumbbells directly above your chest with palms facing each other.',
        'Keep a consistent 15°–20° bend in your elbows as you open your arms in a smooth wide arc.',
        'Stop when upper arms reach torso level (do not overstretch below the shoulder joint).',
        'Hug the dumbbells back up along the same arc by squeezing your chest.',
      ],
      ar: [
        'استلقِ على البنش رافعاً الدمبل فوق الصدر والكفان متقابلان.',
        'حافظ على ثنية خفيفة وثابتة في المرفقين وافتح الذراعين بقوس واسع وهادئ.',
        'توقّف عندما يصل العضد لمستوى الجذع دون النزول المفرط أسفل الكتف.',
        'اجمع الذراعين للأعلى بنفس القوس وكأنك تعانق جذع شجرة بعصر الصدر.',
      ],
    },
    techniqueNote: {
      en: 'Use lighter weights than your press and maintain the exact same soft elbow angle throughout.',
      ar: 'استخدم وزناً أخف من تمارين الضغط وحافظ على ثبات زاوية المرفق طوال القوس الحركي.',
    },
    commonMistakes: {
      en: ['Dropping elbows far below the bench and straining the shoulder capsule', 'Straightening arms completely'],
      ar: ['النزول المفرط للمرفقين أسفل مستوى البنش', 'فرد الذراعين تماماً مما يجهد مفصل المرفق'],
    },
    sets: 3,
    reps: { en: '10–15 reps', ar: '١٠–١٥ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 60,
    difficulty: 'moderate',
    safetyTips: {
      en: ['Stop at chest-level stretch; cease immediately if anterior shoulder pinches.'],
      ar: ['اكتفِ بمدى التمدد الآمن بمستوى الصدر وتوقّف فوراً عند أي وخز في الكتف.'],
    },
  },
  {
    id: '0292',
    muscleGroup: 'back',
    subMuscle: 'back',
    equipmentCategory: 'dumbbell',
    environments: ['gym'],
    jointFriendly: true,
    name: { en: 'One-Arm Bench Dumbbell Row', ar: 'التجديف الفردي بالدمبل على البنش' },
    gifUrl: `${BASE_URL}gifs/0292.gif`,
    summary: {
      en: 'Bench-supported unilateral row allowing strong lat engagement with minimal lower-back load.',
      ar: 'تمرين سحب فردي مدعوم على البنش يفعّل عضلات الظهر العريضة بقوة مع راحة عالية لأسفل الظهر.',
    },
    targetMuscles: {
      en: ['Latissimus Dorsi', 'Rhomboids', 'Rear Deltoid'],
      ar: ['العضلة العريضة الظهرية (اللاتس)', 'العضلات المعينية', 'الكتف الخلفي'],
    },
    equipmentNote: { en: 'Single dumbbell + flat bench', ar: 'دمبل واحد + بنش مسطح للدعم' },
    steps: {
      en: [
        'Support one knee and same-side hand firmly on a flat bench with a flat horizontal back.',
        'Hold the dumbbell with your free hand hanging straight beneath your shoulder.',
        'Pull the dumbbell back toward your hip crease, keeping your elbow close to your body.',
        'Lower slowly to a full stretch at the bottom, then repeat all reps before switching sides.',
      ],
      ar: [
        'ضع ركبة ويد الجانب نفسه على البنش المسطح مع إبقاء الظهر أفقياً ومستقيماً.',
        'أمسك الدمبل باليد الحرة متدلياً عمودياً أسفل الكتف.',
        'اسحب الدمبل للخلف باتجاه الورك مع إبقاء المرفق قريباً من الجذع.',
        'انزل ببطء لمد كامل للعضلة العريضة ثم أكمل التكرارات وبدّل الجانب.',
      ],
    },
    techniqueNote: {
      en: 'Think of sawing back toward your hip rather than pulling straight up to your chest.',
      ar: 'اسحب الدمبل بقوس للخلف نحو جيب البنطال وليس عمودياً نحو الصدر لعزل اللاتس.',
    },
    commonMistakes: {
      en: ['Twisting the torso violently to heave weight', 'Rounding the supported spine'],
      ar: ['ليّ الجذع بقوة لرفع وزن زائد', 'تحديب الظهر أثناء الاستناد على البنش'],
    },
    sets: 3,
    reps: { en: '10–12 reps / side', ar: '١٠–١٢ تكراراً لكل جانب' },
    defaultRepsCount: 10,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Keep neck aligned with spine; stop if you experience lower-back or elbow pain.'],
      ar: ['أبقِ الرقبة على امتداد العمود الفقري وتوقّف عند أي ألم في المرفق أو الظهر.'],
    },
  },
  {
    id: '0405',
    muscleGroup: 'shoulders',
    subMuscle: 'shoulders',
    equipmentCategory: 'dumbbell',
    environments: ['gym'],
    jointFriendly: true,
    name: { en: 'Seated Dumbbell Shoulder Press', ar: 'ضغط الأكتاف بالدمبل جالساً' },
    gifUrl: `${BASE_URL}gifs/0405.gif`,
    summary: {
      en: 'Back-supported overhead press isolating the front and lateral deltoids with clean trunk stability.',
      ar: 'ضغط علوي للأكتاف مع إسناد الظهر لعزل عضلات الكتف الأمامية والجانبية بثبات عالٍ.',
    },
    targetMuscles: {
      en: ['Anterior Deltoids', 'Lateral Deltoids', 'Triceps'],
      ar: ['الكتف الأمامي', 'الكتف الجانبي', 'الترايسبس'],
    },
    equipmentNote: { en: 'Pair of dumbbells + upright bench', ar: 'زوج دمبل + بنش بمسند ظهر قائم' },
    steps: {
      en: [
        'Set bench backrest slightly reclined (~75°–85°) and sit with feet planted firmly.',
        'Hold dumbbells at ear/shoulder height with elbows slightly forward of your torso.',
        'Press smoothly overhead without locking elbows harshly.',
        'Lower slowly back to chin/ear height under complete control.',
      ],
      ar: [
        'اضبط مسند البنش بزاوية شبه قائمة (٧٥–٨٥ درجة) واجلس بتثبيت القدمين على الأرض.',
        'ارفع الدمبل لمستوى الأذنين مع تقديم المرفقين للأمام قليلاً بزاوية مريحة.',
        'ادفع الأوزان للأعلى بانسيابية مع الزفير دون قفل عنيف للمرفقين.',
        'انزل ببطء وتحكم حتى مستوى الذقن/الأذن.',
      ],
    },
    techniqueNote: {
      en: 'Keep lower back calmly resting against the pad rather than pushing your hips forward.',
      ar: 'حافظ على تلامس أسفل الظهر مع المسند طوال المجموعة دون دفع الورك للأمام.',
    },
    commonMistakes: {
      en: ['Arching ribcage high off the backrest', 'Dropping elbows too deep with excessive load'],
      ar: ['فصل الظهر وتقويسه بعيداً عن المسند', 'النزول الحاد بأوزان تفوق قدرة الكتف'],
    },
    sets: 3,
    reps: { en: '8–12 reps', ar: '٨–١٢ تكراراً' },
    defaultRepsCount: 10,
    restSeconds: 75,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Use a slight 80° backrest angle for gentler shoulder joint mechanics; stop if pain occurs.'],
      ar: ['الميل الخفيف للمسند (٨٠ درجة) ألطف على مفصل الكتف؛ توقّف فوراً عند أي ألم.'],
    },
  },
  {
    id: '0297',
    muscleGroup: 'arms',
    subMuscle: 'biceps',
    equipmentCategory: 'dumbbell',
    environments: ['gym'],
    jointFriendly: true,
    name: { en: 'Dumbbell Concentration Curl', ar: 'مرجحة التركيز للبايسبس بالدمبل' },
    gifUrl: `${BASE_URL}gifs/0297.gif`,
    summary: {
      en: 'Strict seated biceps isolation bracing the upper arm against your inner thigh to eliminate momentum.',
      ar: 'عزل فائق لعضلة البايسبس جالساً بتثبيت العضد على الفخذ الداخلي لمنع أي أرجحة.',
    },
    targetMuscles: {
      en: ['Biceps Brachii (Short & Long Head)', 'Brachialis'],
      ar: ['عضلة البايسبس (الرأس القصير والطويل)', 'العضلة العضدية'],
    },
    equipmentNote: { en: 'Single dumbbell + bench or sturdy seat', ar: 'دمبل واحد + مقعد أو بنش ثابت' },
    steps: {
      en: [
        'Sit on a bench with knees wide and brace the back of your working upper arm against your inner thigh.',
        'Let the dumbbell hang fully extended toward the floor.',
        'Curl the weight smoothly toward your shoulder while squeezing the biceps peak.',
        'Lower slowly for 2–3 seconds to full extension, then switch arms after completing reps.',
      ],
      ar: [
        'اجلس على البنش مع فتح الركبتين وثبّت خلف العضد على باطن الفخذ بإحكام.',
        'اترك الدمبل يتدلى بذراع مفرودة في البداية.',
        'ارفع الوزن بسلاسة باتجاه الكتف مع عصر قمة البايسبس في الأعلى.',
        'انزل ببطء خلال ٢–٣ ثوانٍ لمد كامل قبل تبديل الذراع.',
      ],
    },
    techniqueNote: {
      en: 'Keep your shoulder relaxed and let only the forearm move against your braced thigh.',
      ar: 'أرخِ الكتف تماماً واجعل الفخذ يعمل كمسند ثابت يحصر الحركة في الساعد فقط.',
    },
    commonMistakes: {
      en: ['Lifting elbow off the thigh to cheat the weight up', 'Swinging torso sideways'],
      ar: ['رفع المرفق عن الفخذ للاستعانة بالكتف', 'إمالة الجذع جانبياً أثناء الرفع'],
    },
    sets: 3,
    reps: { en: '10–12 reps / arm', ar: '١٠–١٢ تكراراً لكل ذراع' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Choose moderate weight for crisp form; stop if wrist or inner-elbow tendon feels strained.'],
      ar: ['اختر وزناً معتدلاً يضمن أداءً نقياً وتوقّف إذا شعرت بشد مزعج في أوتار المرفق.'],
    },
  },
  {
    id: '0351',
    muscleGroup: 'arms',
    subMuscle: 'triceps',
    equipmentCategory: 'dumbbell',
    environments: ['gym'],
    jointFriendly: false,
    name: { en: 'Lying Dumbbell Triceps Extension', ar: 'مد الترايسبس بالدمبل مستلقياً' },
    gifUrl: `${BASE_URL}gifs/0351.gif`,
    summary: {
      en: 'Neutral-grip supine triceps builder targeting all three triceps heads on a flat bench.',
      ar: 'تمرين فعال لبناء الرؤوس الثلاثة للترايسبس مستلقياً بقبضة محايدة تحافظ على راحة المعصم.',
    },
    targetMuscles: {
      en: ['Triceps Brachii (Long, Lateral & Medial Heads)'],
      ar: ['عضلة الترايسبس (الرؤوس الثلاثة)'],
    },
    equipmentNote: { en: 'Pair of light-to-moderate dumbbells + flat bench', ar: 'زوج دمبل خفيف/متوسط + بنش مسطح' },
    steps: {
      en: [
        'Lie on a flat bench holding dumbbells above your shoulders with palms facing each other.',
        'Angle your upper arms slightly back (~10°–15°) to keep constant tension on the triceps.',
        'Bend only at the elbows to lower the dumbbells calmly alongside your temples/ears.',
        'Extend forearms smoothly back up without moving your upper arms.',
      ],
      ar: [
        'استلقِ على البنش حاملاً الدمبل فوق الكتفين بقبضة متقابلة (محايدة).',
        'أمل العضدين للخلف قليلاً (١٠–١٥ درجة) للحفاظ على شد مستمر في الترايسبس.',
        'اثنِ المرفقين فقط لإنزال الدمبل بهدوء بمحاذاة جانبي الرأس.',
        'افرد الساعدين للأعلى بتحكم دون تحريك العضدين.',
      ],
    },
    techniqueNote: {
      en: 'Lowering beside your ears (not over your face) keeps path safe and maximizes long-head stretch.',
      ar: 'إنزال الدمبل بمحاذاة جانبي الرأس وليس فوق الوجه يضمن الأمان وأفضل تمدد للترايسبس.',
    },
    commonMistakes: {
      en: ['Flaring elbows outward', 'Turning the movement into a narrow chest press'],
      ar: ['فتح المرفقين للخارج أثناء النزول', 'تحريك الكتفين فيتحول التمرين لضغط صدر ضيق'],
    },
    sets: 3,
    reps: { en: '10–12 reps', ar: '١٠–١٢ تكراراً' },
    defaultRepsCount: 10,
    restSeconds: 60,
    difficulty: 'moderate',
    safetyTips: {
      en: ['Warm up elbows thoroughly; stop immediately if you feel any sharp elbow tendon pain.'],
      ar: ['أحمِ مفصل المرفق جيداً قبل البدء وتوقّف فوراً عند الشعور بأي ألم في المرفق.'],
    },
  },

  // ==================== B. CABLE MACHINE EXERCISES (ALL 7 MUSCLE GROUPS) ====================
  // 1. Cable Chest
  {
    id: '0227',
    muscleGroup: 'chest',
    subMuscle: 'chest',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Standing Chest Fly', ar: 'تفتيح الصدر بالكابل واقفاً' },
    gifUrl: `${BASE_URL}gifs/0227.gif`,
    summary: {
      en: 'Constant-tension dual cable crossover isolating the inner and middle chest through a full smooth arc.',
      ar: 'تفتيح الصدر على جهاز الكابل بشد عضلي مستمر من البداية حتى ذروة الانقباض في المنتصف.',
    },
    targetMuscles: {
      en: ['Pectoralis Major', 'Anterior Deltoids', 'Core Stabilizers'],
      ar: ['العضلة الصدرية الكبرى', 'الكتف الأمامي', 'مثبتات الجذع'],
    },
    equipmentNote: { en: 'Dual cable pulley station with stirrup handles', ar: 'جهاز الكابل المزدوج بمقابض فردية' },
    steps: {
      en: [
        'Set both pulleys around shoulder height, grasp the handles, and take one staggered step forward.',
        'Lean your torso slightly forward (~15°) with chest proud and elbows softly bent.',
        'Sweep both hands forward and together in front of your sternum, pausing 1 second to squeeze.',
        'Return slowly along the same arc until you feel a mild chest stretch without pulling elbows far behind your back.',
      ],
      ar: [
        'اضبط بكرتي الكابل بمستوى الكتف، أمسك المقابض وتقدّم خطوة متوازنة للأمام.',
        'مل بالجذع للأمام قليلاً (١٥ درجة) مع رفع الصدر وثني المرفقين ثنية خفيفة ثابتة.',
        'اجمع اليدين للأمام أمام منتصف الصدر بقوس متزن واثبت ثانية لعصر العضلة.',
        'ارجع ببطء في نفس المسار حتى تشعر بتمدد لطيف دون إرجاع المرفقين خلف الظهر بإفراط.',
      ],
    },
    techniqueNote: {
      en: 'Keep a staggered foot stance so your lower back stays calm while cables pull behind you.',
      ar: 'الوقفة المتقدمة بقدم أمام الأخرى تمنحك ثباتاً عالياً وتحمي أسفل الظهر من الشد الخلفي.',
    },
    commonMistakes: {
      en: ['Pressing the handles like a punch instead of hugging in an arc', 'Letting cables yank arms too far back'],
      ar: ['دفع المقابض بخط مستقيم بدلاً من حركة القوس (العناق)', 'السماح للكابل بسحب الذراعين بعيداً خلف الكتف'],
    },
    sets: 3,
    reps: { en: '12–15 reps', ar: '١٢–١٥ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Step back to unrack/rack one side at a time; stop if shoulder joint pinches.'],
      ar: ['عد للخلف لوضع المقابض بهدوء واحداً تلو الآخر، وتوقّف عند أي انزعاج في الكتف.'],
    },
  },
  {
    id: '2144',
    muscleGroup: 'chest',
    subMuscle: 'chest',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Seated Chest Press', ar: 'ضغط الصدر بالكابل جالساً' },
    gifUrl: `${BASE_URL}gifs/2144.gif`,
    summary: {
      en: 'Joint-friendly seated cable chest press providing smooth horizontal resistance throughout every inch.',
      ar: 'ضغط صدر جالساً على جهاز الكابل يوفر مقاومة سلسة وآمنة على المفاصل طوال المدى الحركي.',
    },
    targetMuscles: {
      en: ['Pectoralis Major', 'Triceps Brachii', 'Anterior Deltoids'],
      ar: ['العضلة الصدرية الكبرى', 'الترايسبس', 'الكتف الأمامي'],
    },
    equipmentNote: { en: 'Dual cable machine + upright bench', ar: 'جهاز الكابل + مقعد بمسند ظهر' },
    steps: {
      en: [
        'Position an upright bench centered in front of dual chest-height cable pulleys.',
        'Sit tall with shoulder blades tucked back and handles held beside your chest.',
        'Press both handles forward until hands converge slightly in front of your sternum.',
        'Return slowly under control without letting weight plates slam.',
      ],
      ar: [
        'ثبّت مقعداً قائماً في منتصف جهاز الكابل واضبط البكرتين بمستوى الصدر.',
        'اجلس باستقامة واجمع لوحي الكتف للخلف مع الإمساك بالمقابض بمحاذاة الصدر.',
        'ادفع المقابض للأمام بثبات حتى تقترب اليدان أمام منتصف الصدر.',
        'عد ببطء وتحكم دون السماح لأوزان الكابل بالارتطام.',
      ],
    },
    techniqueNote: {
      en: 'Converge hands gently at full extension without rounding your shoulders off the backrest.',
      ar: 'قرّب اليدين بلطف عند نهاية الدفع مع إبقاء الكتفين ثابتين على المسند الخلفي.',
    },
    commonMistakes: {
      en: ['Shrugging shoulders forward at lockout', 'Sitting off-center between pulleys'],
      ar: ['تقديم الكتفين للأمام عند نهاية الدفع', 'عدم توسيط المقعد بدقة بين البكرتين'],
    },
    sets: 3,
    reps: { en: '10–12 reps', ar: '١٠–١٢ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Bring handles forward one at a time when starting; stop immediately if pain occurs.'],
      ar: ['اسحب كل مقبض على حدة عند البداية لحماية الكتف وتوقّف فوراً عند أي ألم.'],
    },
  },
  {
    id: '0179',
    muscleGroup: 'chest',
    subMuscle: 'chest',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Low-to-High Chest Fly', ar: 'تفتيح الصدر السفلي للأعلى بالكابل' },
    gifUrl: `${BASE_URL}gifs/0179.gif`,
    summary: {
      en: 'Upward diagonal cable path directly aligned with upper-chest clavicular fibers.',
      ar: 'مسار تصاعدي بالكابل يتماشى تماماً مع اتجاه ألياف الصدر العلوي لبنائها بدقة.',
    },
    targetMuscles: {
      en: ['Upper Pectoralis Major', 'Anterior Deltoids'],
      ar: ['ألياف الصدر العلوية', 'الكتف الأمامي'],
    },
    equipmentNote: { en: 'Dual low-pulley cable station', ar: 'جهاز الكابل المضبوط على البكرة السفلية' },
    steps: {
      en: [
        'Set both pulleys near the bottom notch and hold stirrup handles with palms facing forward/upward.',
        'Stand staggered in the center with chest lifted and a soft elbow bend.',
        'Scoop both hands upward and inward to meet at upper-chest / collarbone height.',
        'Pause briefly at peak squeeze, then lower slowly along the same diagonal path.',
      ],
      ar: [
        'اضبط البكرتين في الوضع السفلي وأمسك المقابض مع توجيه الكفين للأمام والأعلى.',
        'قف في المنتصف بوقفة متوازنة وصدر مرفوع وثنية خفيفة في المرفقين.',
        'ارفع اليدين للأعلى والداخل في قوس مائل حتى تلتقيا بمستوى أعلى الصدر.',
        'اثبت لحظة عند الانقباض ثم انزل ببطء في نفس المسار المائل.',
      ],
    },
    techniqueNote: {
      en: 'Focus on bringing your upper arms across your collarbone rather than curling with your biceps.',
      ar: 'ركّز على تقريب العضدين نحو الترقوة بعصر أعلى الصدر بدلاً من ثني البايسبس.',
    },
    commonMistakes: {
      en: ['Bending elbows into a biceps curl', 'Swinging hips forward to launch the weight'],
      ar: ['ثني المرفقين كثيراً فتحول الحركة لمرجحة بايسبس', 'دفع الحوض للأمام لرفع الوزن بالزخم'],
    },
    sets: 3,
    reps: { en: '12–15 reps', ar: '١٢–١٥ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 60,
    difficulty: 'moderate',
    safetyTips: {
      en: ['Use smooth, moderate load; stop if front shoulder feels pinched.'],
      ar: ['استخدم وزناً متوسطاً يسمح بسلاسة الحركة وتوقّف عند أي انزعاج مفصلي.'],
    },
  },

  // 2. Cable Back
  {
    id: '0150',
    muscleGroup: 'back',
    subMuscle: 'back',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Lat Pulldown', ar: 'السحب العلوي للظهر بالكابل' },
    gifUrl: `${BASE_URL}gifs/0150.gif`,
    summary: {
      en: 'Classic vertical cable pull building upper-back width and latissimus dorsi strength safely.',
      ar: 'التمرين الكلاسيكي للسحب العمودي بالكابل لبناء عرض الظهر وتقوية عضلات اللاتس بأمان.',
    },
    targetMuscles: {
      en: ['Latissimus Dorsi', 'Teres Major', 'Lower Trapezius', 'Biceps'],
      ar: ['العضلة العريضة الظهرية (اللاتس)', 'المدورة الكبرى', 'أسفل الترابيس', 'البايسبس'],
    },
    equipmentNote: { en: 'High cable pulldown machine + wide bar', ar: 'جهاز السحب العلوي بالكابل + بار عريض' },
    steps: {
      en: [
        'Adjust thigh pads snugly over your knees and grip the bar slightly wider than shoulder width.',
        'Lift your sternum tall, lean back slightly (~10°–15°), and depress your shoulder blades first.',
        'Pull the bar smoothly down to your upper chest while driving elbows toward your sides.',
        'Control the bar all the way back up until lats feel a clean overhead stretch.',
      ],
      ar: [
        'اضبط وسادة الفخذين لتثبيت الجلوس وأمسك البار باتساع أعرض قليلاً من الكتفين.',
        'ارفع الصدر للأعلى مع ميلان خفيف للخلف (١٠–١٥ درجة) واخفض لوحي الكتف أولاً.',
        'اسحب البار بسلاسة نحو أعلى الصدر مع توجيه المرفقين للأسفل باتجاه الجذع.',
        'أعد البار للأعلى بتحكم كامل حتى تشعر بتمدد مريح في عضلات الظهر.',
      ],
    },
    techniqueNote: {
      en: 'Always pull to your upper chest in front of your face—never pull the bar behind your neck.',
      ar: 'اسحب البار دائماً أمام الوجه نحو أعلى الصدر، ولا تسحبه خلف الرقبة أبداً لحماية الكتف والفقرات.',
    },
    commonMistakes: {
      en: ['Pulling behind the neck', 'Swinging torso far backward like a pendulum'],
      ar: ['سحب البار خلف الرقبة (يضر الكتف والفقرات العنقية)', 'الميل المفرط بالجذع للخلف مع كل سحبة'],
    },
    sets: 3,
    reps: { en: '10–12 reps', ar: '١٠–١٢ تكراراً' },
    defaultRepsCount: 10,
    restSeconds: 75,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Stand up slightly to release the bar gently after your final rep; stop if pain occurs.'],
      ar: ['انهض قليلاً لإعادة البار بهدوء بعد آخر تكرار وتوقّف فوراً عند أي ألم.'],
    },
  },
  {
    id: '0861',
    muscleGroup: 'back',
    subMuscle: 'back',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Seated Row', ar: 'التجديف الأرضي جالساً بالكابل' },
    gifUrl: `${BASE_URL}gifs/0861.gif`,
    summary: {
      en: 'Horizontal seated cable row strengthening mid-back thickness, rhomboids, and upright posture.',
      ar: 'سحب أفقي جالساً بالكابل يمنح سماكة لوسط الظهر ويقوي عضلات القوام المستقيم.',
    },
    targetMuscles: {
      en: ['Middle Trapezius', 'Rhomboids', 'Latissimus Dorsi', 'Rear Delts'],
      ar: ['وسط الترابيس', 'العضلات المعينية', 'العضلة العريضة الظهرية', 'الكتف الخلفي'],
    },
    equipmentNote: { en: 'Seated low-row cable station + V-grip or close handle', ar: 'جهاز السحب الأرضي بالكابل + مقبض مزدوج' },
    steps: {
      en: [
        'Sit with feet on the footrests, knees softly bent, and spine tall and neutral.',
        'Extend arms forward to grasp the handle without rounding your lower back.',
        'Row the handle smoothly into your lower sternum / upper abdomen while squeezing shoulder blades together.',
        'Pause 1 second, then extend arms slowly forward under control.',
      ],
      ar: [
        'اجلس بوضع القدمين على المسند مع ثنية خفيفة في الركبتين واستقامة تامة للظهر.',
        'مدّ الذراعين للإمساك بالمقبض دون تقويس أسفل الظهر.',
        'اسحب المقبض نحو أسفل الصدر/أعلى البطن مع ضم لوحي الكتف للخلف.',
        'اثبت ثانية ثم أعد الذراعين للأمام ببطء وتحكم.',
      ],
    },
    techniqueNote: {
      en: 'Keep your torso upright and stable—let your shoulder blades protract and retract smoothly.',
      ar: 'حافظ على ثبات الجذع قائماً ودع لوحي الكتف يتحركان للأمام والخلف بسلاسة.',
    },
    commonMistakes: {
      en: ['Rocking torso excessively back and forth from the hips', 'Shrugging shoulders toward ears'],
      ar: ['التأرجح المفرط بالجذع للأمام والخلف', 'رفع الكتفين باتجاه الأذنين أثناء السحب'],
    },
    sets: 3,
    reps: { en: '10–12 reps', ar: '١٠–١٢ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Brace abs before lifting the stack off rest; stop if lower back feels strained.'],
      ar: ['شدّ البطن قبل فصل الوزن عن القاعدة وتوقّف فوراً إذا شعرت بإجهاد في أسفل الظهر.'],
    },
  },
  {
    id: '0199',
    muscleGroup: 'back',
    subMuscle: 'back',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Straight-Arm Pulldown', ar: 'سحب الكابل بذراعين مفرودتين للظهر' },
    gifUrl: `${BASE_URL}gifs/0199.gif`,
    summary: {
      en: 'Pure lat isolation movement teaching strong mind-muscle connection without biceps involvement.',
      ar: 'تمرين عزل نقي للعضلة العريضة الظهرية (اللاتس) دون تدخل البايسبس.',
    },
    targetMuscles: {
      en: ['Latissimus Dorsi', 'Teres Major', 'Core'],
      ar: ['العضلة العريضة الظهرية (اللاتس)', 'المدورة الكبرى', 'عضلات الجذع'],
    },
    equipmentNote: { en: 'High cable pulley + straight bar or rope', ar: 'بكرة كابل علوية + بار مستقيم أو حبل' },
    steps: {
      en: [
        'Stand facing a high pulley holding the bar shoulder-width apart, stepping back slightly.',
        'Hinge mildly at the hips (~20°) with abs braced and elbows kept softly unlocked.',
        'Sweep the bar down in a wide arc all the way to your thighs using your lats.',
        'Hold 1 second against your thighs, then raise slowly back to eye level.',
      ],
      ar: [
        'قف مقابل البكرة العلوية ممسكاً البار باتساع الكتفين مع خطوة صغيرة للخلف.',
        'مل بالورك قليلاً للأمام (٢٠ درجة) مع شد البطن وإبقاء ثنية طفيفة ثابتة في المرفقين.',
        'اسحب البار في قوس واسع للأسفل حتى يلامس الفخذين بقوة عضلات الظهر الجانبية.',
        'اثبت ثانية عند الفخذين ثم اصعد ببطء حتى مستوى العينين.',
      ],
    },
    techniqueNote: {
      en: 'Imagine pushing the bar away from you as it travels down so elbows don’t bend into a pushdown.',
      ar: 'تخيّل أنك تدفع البار بعيداً عنك أثناء نزوله كي لا ينثني المرفق ويتحول لتمرين ترايسبس.',
    },
    commonMistakes: {
      en: ['Bending elbows mid-rep like a triceps pushdown', 'Arching lower back at the top'],
      ar: ['ثني المرفقين فتحول الحركة لتمرين ترايسبس', 'تقويس أسفل الظهر عند رفع الذراعين للأعلى'],
    },
    sets: 3,
    reps: { en: '12–15 reps', ar: '١٢–١٥ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Keep ribs down and core active; stop if shoulder impingement discomfort appears.'],
      ar: ['حافظ على ثبات القفص الصدري وتوقّف فوراً عند أي انزعاج في مفصل الكتف.'],
    },
  },

  // 3. Cable Shoulders
  {
    id: '0178',
    muscleGroup: 'shoulders',
    subMuscle: 'shoulders',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Lateral Raise', ar: 'الرفرفة الجانبية للكتف بالكابل' },
    gifUrl: `${BASE_URL}gifs/0178.gif`,
    summary: {
      en: 'Delivers continuous lateral-deltoid tension right from the bottom of the movement where dumbbells feel light.',
      ar: 'تمنح عضلة الكتف الجانبي شداً مستمراً منذ اللحظة الأولى للحركة لبناء عرض الكتفين بتناسق.',
    },
    targetMuscles: {
      en: ['Lateral Deltoids', 'Supraspinatus'],
      ar: ['الكتف الجانبي', 'العضلة فوق الشوكة'],
    },
    equipmentNote: { en: 'Low cable pulley + single stirrup handle(s)', ar: 'بكرة كابل سفلية + مقبض فردي' },
    steps: {
      en: [
        'Set pulley(s) to the lowest notch and grasp the opposite handle(s) across the front of your body.',
        'Stand tall with shoulders relaxed down and a soft bend in your elbows.',
        'Sweep arms smoothly outward in the scapular plane up to shoulder height.',
        'Lower slowly for 2–3 seconds resisting the cable all the way across.',
      ],
      ar: [
        'اضبط البكرة في الأسفل وأمسك المقبض المقابل أمام الجسم بوقفة مستقيمة.',
        'أرخِ الكتفين للأسفل بعيداً عن الأذنين مع إبقاء ثنية خفيفة في المرفق.',
        'ارفع الذراع جانبياً بانسيابية حتى مستوى الكتف تماماً.',
        'انزل ببطء خلال ٢–٣ ثوانٍ مع مقاومة شد الكابل حتى النهاية.',
      ],
    },
    techniqueNote: {
      en: 'Light weight with slow eccentric control builds far better lateral delts than swinging heavy stacks.',
      ar: 'الوزن الخفيف مع النزول البطيء المتحكم يمنح نتائج أفضل بكثير للكتف الجانبي من الأوزان الثقيلة.',
    },
    commonMistakes: {
      en: ['Yanking torso sideways to initiate the raise', 'Shrugging upper traps'],
      ar: ['ميل الجذع بقوة لبدء الرفع بالزخم', 'رفع الترابيس العلوية باتجاه الأذنين'],
    },
    sets: 3,
    reps: { en: '12–15 reps', ar: '١٢–١٥ تكراراً' },
    defaultRepsCount: 14,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Do not exceed shoulder height; stop if lateral shoulder clicks painfully.'],
      ar: ['لا تتجاوز مستوى الكتف في الرفع وتوقّف فوراً عند أي ألم في المفصل.'],
    },
  },
  {
    id: '0233',
    muscleGroup: 'shoulders',
    subMuscle: 'shoulders',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Rope Face Pull & Rear Delt Row', ar: 'سحب الحبل للوجه والكتف الخلفي بالكابل' },
    gifUrl: `${BASE_URL}gifs/0233.gif`,
    summary: {
      en: 'Essential shoulder-health and posture exercise strengthening rear deltoids and external rotators.',
      ar: 'من أهم تمارين صحة الكتف وتوازن القوام؛ يقوي الكتف الخلفي والكفة المدورة وأعلى الظهر.',
    },
    targetMuscles: {
      en: ['Posterior Deltoids', 'Rotator Cuff (Infraspinatus)', 'Middle/Lower Traps'],
      ar: ['الكتف الخلفي', 'الكفة المدورة للكتف', 'وسط وأسفل الترابيس'],
    },
    equipmentNote: { en: 'Upper-chest/eye-height cable pulley + rope attachment', ar: 'بكرة كابل بمستوى الوجه + حبل مزدوج' },
    steps: {
      en: [
        'Set cable pulley at upper-chest or eye height with a rope attachment and step back into a balanced stance.',
        'Grip rope ends comfortably and brace your core so your ribcage doesn’t flare.',
        'Pull the center of the rope toward your forehead/eyes while separating hands apart and rotating thumbs back.',
        'Pause 1 second in external rotation, then extend arms smoothly forward.',
      ],
      ar: [
        'اضبط البكرة بمستوى الوجه مع تركيب الحبل وتراجع خطوة متوازنة للخلف.',
        'أمسك طرفي الحبل وشدّ الجذع لمنع تقوس الظهر.',
        'اسحب الحبل باتجاه الجبين/العينين مع فتح اليدين للخارج وتدوير الإبهامين للخلف.',
        'اثبت ثانية في وضع الانقباض الخلفي ثم مدّ الذراعين بهدوء للأمام.',
      ],
    },
    techniqueNote: {
      en: 'Keep elbows high and lead with your wrists/thumbs rotating back rather than pulling heavy with your lower back.',
      ar: 'أبقِ المرفقين مرتفعين وركّز على تدوير الذراعين للخلف بوزن خفيف إلى متوسط.',
    },
    commonMistakes: {
      en: ['Going too heavy and leaning way back', 'Pulling rope down toward the belly'],
      ar: ['المبالغة في الوزن والاتكاء للخلف بالجسم', 'سحب الحبل للأسفل نحو البطن بدلاً من مستوى الوجه'],
    },
    sets: 3,
    reps: { en: '12–15 reps', ar: '١٢–١٥ تكراراً' },
    defaultRepsCount: 15,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Prioritize smooth external rotation over weight; stop if any shoulder discomfort occurs.'],
      ar: ['الأولوية لنقاء التدوير الخارجي وليس ثقل الوزن؛ توقّف فوراً عند أي ألم.'],
    },
  },
  {
    id: '0219',
    muscleGroup: 'shoulders',
    subMuscle: 'shoulders',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Overhead Shoulder Press', ar: 'الضغط العلوي للأكتاف بالكابل' },
    gifUrl: `${BASE_URL}gifs/0219.gif`,
    summary: {
      en: 'Smooth standing overhead cable press providing uniform resistance from shoulder height to lockout.',
      ar: 'ضغط علوي للأكتاف واقفاً بالكابل يمنح مقاومة منتظمة وثباتاً عالياً للجذع.',
    },
    targetMuscles: {
      en: ['Anterior Deltoids', 'Lateral Deltoids', 'Triceps', 'Core'],
      ar: ['الكتف الأمامي', 'الكتف الجانبي', 'الترايسبس', 'الجذع'],
    },
    equipmentNote: { en: 'Dual low cable pulleys + single handles', ar: 'بكرتا كابل سفليتان + مقابض فردية' },
    steps: {
      en: [
        'Stand centered between low pulleys holding handles at shoulder height with palms facing forward.',
        'Brace glutes and abs firmly to keep a neutral spine.',
        'Press both handles smoothly overhead until arms are straight without shrugging.',
        'Lower slowly back to shoulder height.',
      ],
      ar: [
        'قف في المنتصف بين البكرتين السفليتين حاملاً المقابض بمستوى الكتفين.',
        'شدّ عضلات الأرداف والبطن للحفاظ على استقامة الظهر.',
        'ادفع المقابض للأعلى بسلاسة حتى استقامة الذراعين دون قفل عنيف.',
        'انزل ببطء وتحكم حتى مستوى الكتفين.',
      ],
    },
    techniqueNote: {
      en: 'Keep elbows slightly forward (~30°) for comfortable shoulder joint clearance.',
      ar: 'أبقِ المرفقين للأمام قليلاً بزاوية ٣٠ درجة لمسار آمن ومريح لمفصل الكتف.',
    },
    commonMistakes: {
      en: ['Hyperextending lower back as arms go overhead', 'Rushing the negative phase'],
      ar: ['تقويس أسفل الظهر أثناء رفع الذراعين للأعلى', 'النزول السريع دون التحكم بشد الكابل'],
    },
    sets: 3,
    reps: { en: '10–12 reps', ar: '١٠–١٢ تكراراً' },
    defaultRepsCount: 10,
    restSeconds: 60,
    difficulty: 'moderate',
    safetyTips: {
      en: ['Use staggered feet if needed for extra lower-back comfort; stop if shoulder hurts.'],
      ar: ['يمكنك تقديم قدم خطوة بسيطة لزيادة ثبات الظهر وتوقّف فوراً عند أي ألم.'],
    },
  },
  {
    id: '0162',
    muscleGroup: 'shoulders',
    subMuscle: 'shoulders',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Front Raise', ar: 'الرفرفة الأمامية للكتف بالكابل' },
    gifUrl: `${BASE_URL}gifs/0162.gif`,
    summary: {
      en: 'Targets the anterior deltoids with continuous cable tension throughout the entire arc.',
      ar: 'عزل دقيق لعضلة الكتف الأمامي بفضل الشد المستمر لجهاز الكابل طوال المسار.',
    },
    targetMuscles: {
      en: ['Anterior Deltoids', 'Upper Chest'],
      ar: ['الكتف الأمامي', 'أعلى الصدر'],
    },
    equipmentNote: { en: 'Low cable pulley + bar or stirrup handles', ar: 'بكرة كابل سفلية + بار أو مقابض' },
    steps: {
      en: [
        'Stand tall facing away from a low cable pulley holding the attachment in front of your thighs.',
        'Brace your core and maintain a slight bend in your elbows.',
        'Raise arms forward smoothly to shoulder height while exhaling.',
        'Lower slowly for 2 seconds without letting the torso sway.',
      ],
      ar: [
        'قف مستقيماً وظهرك للبكرة السفلية ممسكاً المقبض أمام الفخذين.',
        'شدّ الجذع وحافظ على ثنية خفيفة في المرفقين.',
        'ارفع الذراعين للأمام بهدوء حتى مستوى الكتف مع الزفير.',
        'انزل ببطء خلال ثانيتين دون أي تمايل في الجذع.',
      ],
    },
    techniqueNote: {
      en: 'Stop cleanly at horizontal shoulder height—lifting higher shifts stress onto the neck traps.',
      ar: 'توقّف تماماً عند مستوى الكتف الأفقي لتجنب انتقال الشد إلى عضلات الرقبة.',
    },
    commonMistakes: {
      en: ['Leaning backward to swing the cable upward', 'Raising hands overhead'],
      ar: ['الميل بالظهر للخلف لرفع الوزن بالزخم', 'رفع اليدين أعلى من مستوى الكتف'],
    },
    sets: 3,
    reps: { en: '12–15 reps', ar: '١٢–١٥ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Keep shoulders down away from ears; stop if front shoulder feels uncomfortable.'],
      ar: ['أبقِ الكتفين منخفضين بعيداً عن الأذنين وتوقّف عند أي انزعاج مفصلي.'],
    },
  },

  // 4. Cable Biceps
  {
    id: '0868',
    muscleGroup: 'arms',
    subMuscle: 'biceps',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Bar Biceps Curl', ar: 'مرجحة البايسبس بالبار على الكابل' },
    gifUrl: `${BASE_URL}gifs/0868.gif`,
    summary: {
      en: 'Constant-tension standing cable curl keeping resistance on the biceps at both bottom and peak.',
      ar: 'مرجحة البايسبس واقفاً بالكابل تحافظ على شد العضلة من أسفل نقطة حتى قمة الانقباض.',
    },
    targetMuscles: {
      en: ['Biceps Brachii', 'Brachialis', 'Forearms'],
      ar: ['عضلة البايسبس', 'العضلة العضدية', 'السواعد'],
    },
    equipmentNote: { en: 'Low cable pulley + straight or EZ curl bar', ar: 'بكرة كابل سفلية + بار مستقيم أو متعرج' },
    steps: {
      en: [
        'Stand facing a low cable pulley holding the bar shoulder-width with an underhand grip.',
        'Tuck elbows gently against your ribs and stand tall.',
        'Curl the bar smoothly up toward your upper chest and squeeze for 1 second.',
        'Lower slowly all the way until arms are straight without letting weight plates touch.',
      ],
      ar: [
        'قف مقابل البكرة السفلية ممسكاً البار بقبضة سفلية باتساع الكتفين.',
        'ثبّت المرفقين بجانب الجذع وقف باستقامة.',
        'ارفع البار بسلاسة نحو أعلى الصدر واعصر البايسبس لثانية.',
        'انزل ببطء حتى استقامة الذراعين دون ترك أوزان الكابل ترتطم.',
      ],
    },
    techniqueNote: {
      en: 'Take half a step back from the pulley so tension stays active even at the top of the curl.',
      ar: 'ابتعد نصف خطوة عن البكرة ليظل شد الكابل فعالاً حتى في أعلى نقطة من التمرين.',
    },
    commonMistakes: {
      en: ['Swinging hips forward', 'Letting elbows drift behind or far ahead of the torso'],
      ar: ['دفع الورك للأمام لرفع الوزن بالزخم', 'تحريك المرفقين للأمام أو الخلف بعيداً عن الجذع'],
    },
    sets: 3,
    reps: { en: '10–15 reps', ar: '١٠–١٥ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Use an EZ bar if straight bars bother your wrists; stop if wrist/elbow pain occurs.'],
      ar: ['استخدم البار المتعرج إذا كان البار المستقيم يزعج معصميك، وتوقّف عند أي ألم.'],
    },
  },
  {
    id: '1630',
    muscleGroup: 'arms',
    subMuscle: 'biceps',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Close-Grip Biceps Curl', ar: 'مرجحة البايسبس بقبضة ضيقة بالكابل' },
    gifUrl: `${BASE_URL}gifs/1630.gif`,
    summary: {
      en: 'Narrow-grip cable curl emphasizing the outer long head of the biceps peak.',
      ar: 'مرجحة بالكابل بقبضة متقاربة تركز على الرأس الطويل الخارجي لإبراز ذروة البايسبس.',
    },
    targetMuscles: {
      en: ['Biceps Brachii (Long Head)', 'Brachioradialis'],
      ar: ['البايسبس (الرأس الطويل)', 'عضلات الساعد'],
    },
    equipmentNote: { en: 'Low cable pulley + EZ bar or rope', ar: 'بكرة كابل سفلية + بار متعرج أو حبل' },
    steps: {
      en: [
        'Grasp the inner curves of an EZ cable bar with hands 15–20 cm apart.',
        'Keep chest proud and upper arms stationary against your torso.',
        'Curl smoothly upward while keeping wrists neutral and firm.',
        'Control the descent for 2–3 seconds to full extension.',
      ],
      ar: [
        'أمسك المقبض الضيق للبار المتعرج على البكرة السفلية بمسافة ١٥–٢٠ سم بين اليدين.',
        'أبقِ الصدر مرفوعاً وأعلى الذراعين ثابتين تماماً بجانب الجذع.',
        'اصعد بسلاسة مع الحفاظ على استقامة المعصمين.',
        'تحكم في النزول البطيء خلال ٢–٣ ثوانٍ لمد كامل.',
      ],
    },
    techniqueNote: {
      en: 'Avoid curling your wrists inward—keep knuckles aligned with forearms.',
      ar: 'تجنب ثني المعصمين للداخل وأبقِ الكفين على استقامة الساعدين.',
    },
    commonMistakes: {
      en: ['Rounding shoulders forward at the top', 'Cutting bottom stretch short'],
      ar: ['تقديم الكتفين للأمام عند قمة الرفع', 'اختصار المدى الحركي وعدم فرد الذراع أسفل التمرين'],
    },
    sets: 3,
    reps: { en: '12–15 reps', ar: '١٢–١٥ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Choose comfortable grip width for your wrists; stop immediately if pain arises.'],
      ar: ['اختر اتساع القبضة المريح لمعصميك وتوقّف فوراً عند أي ألم مفصلي.'],
    },
  },

  // 5. Cable Triceps
  {
    id: '0201',
    muscleGroup: 'arms',
    subMuscle: 'triceps',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Bar Triceps Pushdown', ar: 'دفع البار للأسفل للترايسبس بالكابل' },
    gifUrl: `${BASE_URL}gifs/0201.gif`,
    summary: {
      en: 'Staple high-pulley pushdown isolating the lateral and medial heads of the triceps.',
      ar: 'التمرين الأساسي لدفع الكابل العلوي لعزل وتقوية الرأس الجانبي والوسطي للترايسبس.',
    },
    targetMuscles: {
      en: ['Triceps Brachii (Lateral & Medial Heads)'],
      ar: ['عضلة الترايسبس (الرأس الجانبي والوسطي)'],
    },
    equipmentNote: { en: 'High cable pulley + straight or angled V-bar', ar: 'بكرة كابل علوية + بار قصير أو زاوي' },
    steps: {
      en: [
        'Stand facing a high cable pulley with a slight forward torso hinge (~10°) and overhand grip.',
        'Pin your elbows comfortably at your sides.',
        'Press the bar straight down until elbows reach full smooth extension.',
        'Allow forearms to rise slowly until elbows reach ~90° without upper arms drifting forward.',
      ],
      ar: [
        'قف مقابل البكرة العلوية بميلان خفيف جداً للأمام (١٠ درجات) وأمسك البار بقبضة علوية.',
        'ثبّت المرفقين بجانب الجذع طوال المجموعة.',
        'ادفع البار للأسفل حتى فرد الذراعين بالكامل مع عصر الترايسبس.',
        'عد بالساعدين ببطء حتى زاوية ٩٠ درجة دون تحرك العضدين للأمام.',
      ],
    },
    techniqueNote: {
      en: 'Keep shoulders depressed down—don’t lean on top of the bar with your bodyweight.',
      ar: 'أبقِ الكتفين منخفضين ولا تتكئ بوزن جسمك فوق البار لدفعه.',
    },
    commonMistakes: {
      en: ['Flaring elbows wide and pressing with chest/shoulders', 'Letting bar fly all the way to chin'],
      ar: ['فتح المرفقين والاعتماد على الصدر والأكتاف في الدفع', 'ترك البار يرتفع بسرعة حتى الذقن'],
    },
    sets: 3,
    reps: { en: '10–15 reps', ar: '١٠–١٥ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Keep wrists firm and neutral; stop if elbow joint feels irritated.'],
      ar: ['حافظ على استقامة المعصمين وتوقّف فوراً عند أي تهيج أو ألم في المرفق.'],
    },
  },
  {
    id: '0200',
    muscleGroup: 'arms',
    subMuscle: 'triceps',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Rope Triceps Pushdown', ar: 'دفع الحبل للأسفل للترايسبس بالكابل' },
    gifUrl: `${BASE_URL}gifs/0200.gif`,
    summary: {
      en: 'Ergonomic neutral-grip rope pushdown allowing natural wrist rotation and deep peak triceps contraction.',
      ar: 'دفع الحبل بالكابل بقبضة مريحة للمعصم تتيح فتح النهايتين في الأسفل لأقوى انقباض للترايسبس.',
    },
    targetMuscles: {
      en: ['Triceps Brachii (All Three Heads)'],
      ar: ['عضلة الترايسبس (الرؤوس الثلاثة)'],
    },
    equipmentNote: { en: 'High cable pulley + triceps rope', ar: 'بكرة كابل علوية + حبل الترايسبس' },
    steps: {
      en: [
        'Attach a rope to a high pulley and hold the rubber stoppers with palms facing each other.',
        'Tuck elbows at your sides and brace your core.',
        'Extend forearms downward, gently spreading the rope ends apart beside your thighs at the bottom.',
        'Pause 1 second squeezing the triceps, then return slowly under control.',
      ],
      ar: [
        'ركّب الحبل في البكرة العلوية وأمسك طرفيه بقبضة متقابلة.',
        'ثبّت المرفقين بجانب الجذع وشدّ عضلات البطن.',
        'ادفع للأسفل مع تفريق طرفي الحبل للخارج بجانب الفخذين في نهاية المد.',
        'اثبت ثانية لعصر الترايسبس ثم اصعد بالساعدين ببطء وتحكم.',
      ],
    },
    techniqueNote: {
      en: 'Only spread the rope at the bottom 20% of the rep—keep elbows pinned the entire time.',
      ar: 'افصل طرفي الحبل للخارج في آخر جزء من النزول فقط مع بقاء المرفقين ثابتين.',
    },
    commonMistakes: {
      en: ['Swinging shoulders up and down', 'Using excessive weight that prevents spreading the rope'],
      ar: ['تحريك الكتفين للأعلى والأسفل مع التكرار', 'اختيار وزن ثقيل يمنع استكمال فتح الحبل في الأسفل'],
    },
    sets: 3,
    reps: { en: '12–15 reps', ar: '١٢–١٥ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Very joint-friendly on wrists and elbows; stop immediately if any pain occurs.'],
      ar: ['مريح جداً للمعصمين والمرفقين؛ توقّف فوراً إذا شعرت بأي ألم غير معتاد.'],
    },
  },
  {
    id: '0194',
    muscleGroup: 'arms',
    subMuscle: 'triceps',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Overhead Rope Triceps Extension', ar: 'مد الترايسبس العلوي بالحبل على الكابل' },
    gifUrl: `${BASE_URL}gifs/0194.gif`,
    summary: {
      en: 'Stretches and loads the long head of the triceps overhead with smooth cable resistance.',
      ar: 'يضع الرأس الطويل لعضلة الترايسبس في أقصى تمدد مفيد مع مقاومة سلسة بالحبل.',
    },
    targetMuscles: {
      en: ['Triceps Long Head', 'Lateral & Medial Triceps'],
      ar: ['الرأس الطويل للترايسبس', 'الرأس الجانبي والوسطي'],
    },
    equipmentNote: { en: 'Mid/high cable pulley + rope attachment', ar: 'بكرة كابل متوسطة/علوية + حبل' },
    steps: {
      en: [
        'Face away from the pulley holding the rope behind your head in a staggered forward lunge stance.',
        'Hinge torso forward (~30°) with elbows pointing forward alongside your temples.',
        'Extend forearms smoothly forward and slightly upward until arms are straight.',
        'Return slowly behind your head for a controlled triceps stretch.',
      ],
      ar: [
        'أدر ظهرك للبكرة ممسكاً الحبل خلف الرأس وقف بقدم متقدمة للأمام للتوازن.',
        'مل بالجذع للأمام قليلاً (٣٠ درجة) وأبقِ المرفقين متجهين للأمام بمحاذاة الرأس.',
        'مدّ الساعدين للأمام والأعلى بسلاسة حتى استقامة الذراعين.',
        'عد ببطء خلف الرأس للحصول على تمدد مريح ومتحكم في الترايسبس.',
      ],
    },
    techniqueNote: {
      en: 'Brace abs tightly so the cable doesn’t pull your lower back into hyperextension.',
      ar: 'شدّ عضلات البطن بقوة كي لا يسحب الكابل أسفل ظهرك للتقوس للخلف.',
    },
    commonMistakes: {
      en: ['Arching the lower back excessively', 'Flaring elbows wide apart'],
      ar: ['تقويس أسفل الظهر أثناء المد', 'فتح المرفقين بعيداً عن جانبي الرأس'],
    },
    sets: 3,
    reps: { en: '12–15 reps', ar: '١٢–١٥ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 60,
    difficulty: 'moderate',
    safetyTips: {
      en: ['Step carefully into and out of position; stop if shoulder or elbow feels strained.'],
      ar: ['ادخل واخرج من وضعية التمرين بتروٍّ وتوقّف فوراً عند أي شد مؤلم في الكتف أو المرفق.'],
    },
  },

  // 6. Cable Legs
  {
    id: '0196',
    muscleGroup: 'legs',
    subMuscle: 'legs',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Rope Pull-Through', ar: 'سحب الحبل بين الساقين بالكابل (للأرداف والفخذ الخلفي)' },
    gifUrl: `${BASE_URL}gifs/0196.gif`,
    summary: {
      en: 'Spine-friendly posterior-chain hip hinge building strong glutes and hamstrings with zero axial bar load.',
      ar: 'تمرين مفصل الورك الرائع لتقوية الأرداف والفخذ الخلفي بالكابل دون أي ضغط عمودي على الفقرات.',
    },
    targetMuscles: {
      en: ['Gluteus Maximus', 'Hamstrings', 'Erector Spinae'],
      ar: ['عضلات الأرداف الكبرى', 'الفخذ الخلفي', 'عضلات استقامة الظهر'],
    },
    equipmentNote: { en: 'Low cable pulley + rope attachment', ar: 'بكرة كابل سفلية + حبل مزدوج' },
    steps: {
      en: [
        'Face away from a low pulley straddling the cable, holding the rope against your hips, and walk 2 steps forward.',
        'Soften knees slightly and push your hips straight back toward the pulley while keeping arms relaxed and spine flat.',
        'Feel a deep hamstring stretch, then drive hips forward crisply to stand tall and squeeze glutes.',
        'Avoid leaning backward past neutral standing.',
      ],
      ar: [
        'قف معطياً ظهرك للبكرة السفلية والحبل بين الساقين، ثم تقدّم خطوتين للأمام.',
        'اثنِ الركبتين قليلاً وادفع الورك للخلف باتجاه البكرة مع ظهر مستقيم وذراعين مسترخيتين.',
        'عند الشعور بتمدد الفخذ الخلفي، ادفع الحوض للأمام للوقوف باستقامة وعصر الأرداف.',
        'تجنب الميل بالظهر للخلف بعد الوصول للوقوف المستقيم.',
      ],
    },
    techniqueNote: {
      en: 'Your arms act only as hooks—all power comes from hinging and extending your hips.',
      ar: 'تعمل الذراعان كخطاف لحمل الحبل فقط — القوة كلها تنبع من دفع الورك والأرداف.',
    },
    commonMistakes: {
      en: ['Pulling the rope forward with your arms/shoulders', 'Squatting straight down instead of hinging hips back'],
      ar: ['سحب الحبل بالذراعين والأكتاف', 'النزول العمودي كالقرفصاء بدلاً من دفع الورك للخلف'],
    },
    sets: 3,
    reps: { en: '12–15 reps', ar: '١٢–١٥ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Finish tall with glutes squeezed, never hyperextending lumbar spine; stop if back hurts.'],
      ar: ['انهِ الحركة بوقفة مستقيمة وشد الأرداف دون تقويس أسفل الظهر للخلف؛ توقّف عند أي ألم.'],
    },
  },
  {
    id: '0157',
    muscleGroup: 'legs',
    subMuscle: 'legs',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Squat-Deadlift', ar: 'الرفعة الأرضية المتزنة بالكابل للأرجل' },
    gifUrl: `${BASE_URL}gifs/0157.gif`,
    summary: {
      en: 'Controlled lower-body compound cable lift training quads, glutes, and hamstrings smoothly.',
      ar: 'تمرين مركب متزن للأرجل على جهاز الكابل يستهدف الفخذ الأمامي والأرداف بأمان.',
    },
    targetMuscles: {
      en: ['Quadriceps', 'Glutes', 'Hamstrings'],
      ar: ['الفخذ الأمامي (الكوادز)', 'الأرداف', 'الفخذ الخلفي'],
    },
    equipmentNote: { en: 'Dual low cable pulleys or low bar cable', ar: 'بكرتا كابل سفليتان أو بار سفلي' },
    steps: {
      en: [
        'Stand centered over or slightly behind the low pulleys holding the handles with neutral spine and chest proud.',
        'Bend hips and knees together under control until thighs approach parallel.',
        'Drive firmly through mid-foot and heels to stand tall.',
        'Maintain braced abs throughout every repetition.',
      ],
      ar: [
        'قف بتوازن بين البكرتين السفليتين حاملاً المقابض بصدر مرفوع وظهر محايد.',
        'اثنِ الوركين والركبتين معاً بتحكم هادئ للنزول المتزن.',
        'ادفع الأرض بكامل القدم والكعبين للصعود بقوة وثبات.',
        'حافظ على شد عضلات الجذع طوال التكرارات.',
      ],
    },
    techniqueNote: {
      en: 'Keep gaze slightly ahead and chest proud so your spine stays neutral.',
      ar: 'وجّه نظرك للأمام وأبقِ الصدر مرفوعاً لضمان استقامة العمود الفقري.',
    },
    commonMistakes: {
      en: ['Rounding upper and lower back', 'Letting knees collapse inward'],
      ar: ['تحديب الظهر أثناء النزول', 'ضم الركبتين للداخل عند الدفع للأعلى'],
    },
    sets: 3,
    reps: { en: '10–12 reps', ar: '١٠–١٢ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 75,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Move smoothly without jerking the cable stack; stop immediately if knee or back pain arises.'],
      ar: ['تحرك بانسيابية دون نتش الكابل وتوقّف فوراً عند أي ألم في الركبة أو الظهر.'],
    },
  },
  {
    id: '0228',
    muscleGroup: 'legs',
    subMuscle: 'legs',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Standing Glute Kickback', ar: 'مد الورك الخلفي بالكابل واقفاً' },
    gifUrl: `${BASE_URL}gifs/0228.gif`,
    summary: {
      en: 'Targeted single-leg hip extension isolating the glutes with ankle-cuff cable control.',
      ar: 'عزل دقيق لعضلات الأرداف لكل ساق على حدة باستخدام حزام الكاحل على جهاز الكابل.',
    },
    targetMuscles: {
      en: ['Gluteus Maximus', 'Gluteus Medius', 'Hamstrings'],
      ar: ['الأرداف الكبرى والوسطى', 'الفخذ الخلفي'],
    },
    equipmentNote: { en: 'Low cable pulley + ankle cuff strap', ar: 'بكرة كابل سفلية + حزام الكاحل' },
    steps: {
      en: [
        'Attach an ankle strap to the low pulley, face the tower, and hold the frame lightly for balance.',
        'Hinge torso slightly forward (~20°) with abs braced and standing knee soft.',
        'Extend the cuffed leg smoothly backward by squeezing your glute—stop before your lower back arches.',
        'Return slowly forward and complete all reps before switching legs.',
      ],
      ar: [
        'ثبّت حزام الكاحل في البكرة السفلية وأمسك عمود الجهاز للتوازن.',
        'مل بالجذع للأمام قليلاً (٢٠ درجة) مع شد البطن وثنية طفيفة في ركبة الارتكاز.',
        'ادفع الساق للخلف بهدوء بعصر عضلة الأرداف وتوقّف قبل تقوس أسفل الظهر.',
        'عد ببطء للأمام وأكمل التكرارات ثم بدّل الساق.',
      ],
    },
    techniqueNote: {
      en: 'A compact controlled range of motion hits the glutes far better than kicking high with lumbar arch.',
      ar: 'مدى حركي متوسط ومتحكم يفعّل الأرداف بكفاءة أعلى بكثير من الركل العالي الذي يقوس الظهر.',
    },
    commonMistakes: {
      en: ['Kicking aggressively and arching the lower spine', 'Twisting the pelvis open'],
      ar: ['الركل العنيف للخلف وتقويس أسفل الظهر', 'لف الحوض جانبياً أثناء الحركة'],
    },
    sets: 3,
    reps: { en: '12–15 reps / leg', ar: '١٢–١٥ تكراراً لكل ساق' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Keep ribs anchored to pelvis; stop if lower back feels pinched.'],
      ar: ['حافظ على ثبات الحوض والبطن وتوقّف فوراً عند أي انزعاج في أسفل الظهر.'],
    },
  },
  {
    id: '1375',
    muscleGroup: 'legs',
    subMuscle: 'legs',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Standing Calf Raise', ar: 'رفع السمانة واقفاً بالكابل' },
    gifUrl: `${BASE_URL}gifs/1375.gif`,
    summary: {
      en: 'Cable-loaded standing calf raise strengthening ankle stability and gastrocnemius definition.',
      ar: 'تمرين تقوية عضلات السمانة وثبات الكاحل بمقاومة متزنة على جهاز الكابل.',
    },
    targetMuscles: {
      en: ['Gastrocnemius', 'Soleus'],
      ar: ['عضلة السمانة التوأمية', 'العضلة النعلية'],
    },
    equipmentNote: { en: 'Low cable station + handles or belt', ar: 'بكرة كابل سفلية + مقابض' },
    steps: {
      en: [
        'Stand tall holding low-cable handles securely with balls of your feet firmly planted.',
        'Rise smoothly onto the balls of your feet as high as comfortable.',
        'Hold peak contraction for 1 full second.',
        'Lower heels slowly for 2 seconds to a gentle stretch.',
      ],
      ar: [
        'قف باستقامة ممسكاً مقابض الكابل السفلي مع تثبيت مقدمة القدمين جيداً.',
        'ارفع الكعبين للأعلى بسلاسة إلى أقصى ارتفاع مريح.',
        'اثبت ثانية كاملة في قمة الانقباض.',
        'اخفض الكعبين ببطء خلال ثانيتين.',
      ],
    },
    techniqueNote: {
      en: 'Eliminate bouncing—pause deliberately at both top squeeze and bottom stretch.',
      ar: 'تجنب الارتداد السريع واثبت بوضوح في الأعلى والأسفل لتحقيق أقصى استفادة.',
    },
    commonMistakes: {
      en: ['Rapid bouncing reps', 'Bending knees during the raise'],
      ar: ['أداء تكرارات ارتدادية سريعة', 'ثني الركبتين أثناء رفع الكعبين'],
    },
    sets: 3,
    reps: { en: '15–20 reps', ar: '١٥–٢٠ تكراراً' },
    defaultRepsCount: 15,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Ensure footing surface is non-slip; stop if Achilles tendon feels uncomfortable.'],
      ar: ['تأكد من ثبات سطح الوقوف وعدم انزلاقه وتوقّف عند أي شد مؤلم في وتر العرقوب.'],
    },
  },

  // 7. Cable Abs & Core
  {
    id: '0175',
    muscleGroup: 'core',
    subMuscle: 'core',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Kneeling Rope Crunch', ar: 'طحن البطن جاثياً بالحبل على الكابل' },
    gifUrl: `${BASE_URL}gifs/0175.gif`,
    summary: {
      en: 'Progressive-resistance abdominal flexion movement building strong rectus abdominis control.',
      ar: 'من أقوى تمارين عضلات البطن الأمامية بمقاومة متدرجة وقابلة للضبط عبر حبل الكابل.',
    },
    targetMuscles: {
      en: ['Rectus Abdominis', 'Internal & External Obliques'],
      ar: ['عضلات البطن المستقيمة', 'عضلات الجوانب (الأوبليكس)'],
    },
    equipmentNote: { en: 'High cable pulley + rope + floor mat', ar: 'بكرة كابل علوية + حبل + بساط للركبتين' },
    steps: {
      en: [
        'Kneel on a padded mat below a high cable rope, holding rope ends beside your ears/temples.',
        'Keep hips stationary over your knees (avoid sitting hips back onto your heels).',
        'Exhale and curl your ribcage downward toward your pelvis, flexing the spine through your abs.',
        'Inhale slowly back up to neutral torso without hyperextending.',
      ],
      ar: [
        'اجثُ على بساط مريح أسفل البكرة العلوية وأمسك طرفي الحبل بمحاذاة الرأس.',
        'ثبّت الوركين فوق الركبتين دون الجلوس للخلف على الكعبين.',
        'مع الزفير، قرّب القفص الصدري نحو الحوض بعصر عضلات البطن.',
        'عد ببطء مع الشهيق لوضع البداية المحايد دون تقويس الظهر.',
      ],
    },
    techniqueNote: {
      en: 'Think ribs-to-pelvis rather than pulling with your arms or hinging at the hips.',
      ar: 'ركّز على تقريب الأضلاع من الحوض بعضلات البطن وليس بسحب الحبل بالذراعين.',
    },
    commonMistakes: {
      en: ['Sitting hips back onto heels while spine stays flat', 'Pulling rope down with hands'],
      ar: ['الجلوس بالورك للخلف مع بقاء الظهر مستقيماً', 'سحب الحبل بالذراعين بدلاً من ثني الجذع'],
    },
    sets: 3,
    reps: { en: '12–15 reps', ar: '١٢–١٥ تكراراً' },
    defaultRepsCount: 15,
    restSeconds: 45,
    difficulty: 'moderate',
    safetyTips: {
      en: ['Use a cushioned pad under knees and moderate load; stop if lower back feels discomfort.'],
      ar: ['ضع وسادة مريحة تحت الركبتين واستخدم وزناً معتدلاً وتوقّف عند أي انزعاج في الظهر.'],
    },
  },
  {
    id: '0243',
    muscleGroup: 'core',
    subMuscle: 'core',
    equipmentCategory: 'cable',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Cable Standing Torso Twist (Woodchop)', ar: 'الالتفاف المحوري للجذع بالكابل واقفاً' },
    gifUrl: `${BASE_URL}gifs/0243.gif`,
    summary: {
      en: 'Functional rotational cable core exercise strengthening obliques and athletic trunk stability.',
      ar: 'تمرين وظيفي ممتاز بالكابل لتقوية عضلات الجوانب (الأوبليكس) وثبات الجذع الدوراني.',
    },
    targetMuscles: {
      en: ['External & Internal Obliques', 'Transverse Abdominis', 'Glute Stabilizers'],
      ar: ['عضلات الجوانب الخارجية والداخلية', 'العضلة المستعرضة البطنية', 'مثبتات الورك'],
    },
    equipmentNote: { en: 'Chest-height cable pulley + single stirrup handle', ar: 'بكرة كابل بمستوى الصدر + مقبض فردي' },
    steps: {
      en: [
        'Set pulley at chest height, stand sideways to the stack with feet slightly wider than shoulders, and clasp the handle with both hands.',
        'Extend arms comfortably in front of your sternum and brace your core.',
        'Rotate your ribcage and shoulders smoothly across to the away side while pivoting your back foot slightly.',
        'Control the return slowly, then repeat on the opposite side.',
      ],
      ar: [
        'اضبط البكرة بمستوى الصدر، قف بجانبك للجهاز بوقفة أوسع قليلاً من الكتفين وأمسك المقبض بكلتا اليدين.',
        'مدّ الذراعين أمام منتصف الصدر وشدّ عضلات الجذع.',
        'أدر القفص الصدري والكتفين بسلاسة للجانب البعيد مع دوران طفيف لمقدمة القدم الخلفية.',
        'عد ببطء وتحكم ثم بدّل الجانب بعد إنهاء التكرارات.',
      ],
    },
    techniqueNote: {
      en: 'Keep hands centered in front of your sternum so your obliques—not your arms—drive the rotation.',
      ar: 'أبقِ اليدين أمام منتصف الصدر دائماً ليكون الدوران نابعاً من الجذع وليس من الذراعين.',
    },
    commonMistakes: {
      en: ['Whipping the cable violently with momentum', 'Twisting knees while feet stay glued'],
      ar: ['الالتفاف العنيف والسريع بالزخم', 'ليّ الركبتين دون السماح بدوران خفيف للقدم الخلفية'],
    },
    sets: 3,
    reps: { en: '12 reps / side', ar: '١٢ تكراراً لكل جانب' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Rotate smoothly without jerking your spine; stop immediately if lower back feels sharp tension.'],
      ar: ['أدر الجذع بهدوء دون حركات مفاجئة وتوقّف فوراً عند أي شد حاد في أسفل الظهر.'],
    },
  },

  // ==================== C. ADDITIONAL BODYWEIGHT EXERCISES ====================
  {
    id: '3211',
    muscleGroup: 'chest',
    subMuscle: 'chest',
    equipmentCategory: 'bodyweight',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Knee-Supported Floor Push-Up', ar: 'تمرين الضغط المعدّل على الركبتين' },
    gifUrl: `${BASE_URL}gifs/3211.gif`,
    summary: {
      en: 'Accessible, joint-friendly push-up variation building chest and arm pressing strength with clean form.',
      ar: 'نسخة متدرجة ومريحة للمفاصل من تمرين الضغط لبناء قوة الصدر والذراعين بإتقان تام.',
    },
    targetMuscles: {
      en: ['Pectoralis Major', 'Triceps', 'Anterior Deltoids'],
      ar: ['العضلة الصدرية الكبرى', 'الترايسبس', 'الكتف الأمامي'],
    },
    equipmentNote: { en: 'Bodyweight + exercise mat', ar: 'وزن الجسم + بساط مريح للركبتين' },
    steps: {
      en: [
        'Kneel on a mat and place hands slightly wider than shoulder width, aligning hips in a straight diagonal from knees to shoulders.',
        'Brace abs and lower your chest smoothly toward the floor with elbows at ~45°.',
        'Press evenly through your palms to return to straight arms.',
      ],
      ar: [
        'ضع الركبتين على البساط والكفين أعرض قليلاً من الكتفين مع خط مستقيم من الركبتين حتى الكتفين.',
        'شدّ البطن وانزل بالصدر ببطء نحو الأرض مع زاوية مرفق ٤٥ درجة.',
        'ادفع الأرض بالكفين بتوازن للعودة لوضع البداية.',
      ],
    },
    techniqueNote: {
      en: 'Keep hips moving forward with your chest rather than leaving hips hinged up in the air.',
      ar: 'تحرك بالوركين والصدر معاً كقطعة واحدة بدلاً من ترك المقعدة مرفوعة للأعلى.',
    },
    commonMistakes: {
      en: ['Leaving hips high behind knees', 'Flaring elbows straight out sideways'],
      ar: ['إبقاء الورك مرتفعاً للخلف', 'فتح المرفقين للجانبين بزاوية حادة'],
    },
    sets: 3,
    reps: { en: '10–15 reps', ar: '١٠–١٥ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Place a folded towel or mat under knees; stop if wrists or shoulders hurt.'],
      ar: ['ضع بساطاً تحت الركبتين لراحتهما وتوقّف فوراً عند أي ألم في المعصم أو الكتف.'],
    },
  },
  {
    id: '0493',
    muscleGroup: 'chest',
    subMuscle: 'chest',
    equipmentCategory: 'bodyweight',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Elevated Incline Push-Up', ar: 'تمرين الضغط المائل المرتفع' },
    gifUrl: `${BASE_URL}gifs/0493.gif`,
    summary: {
      en: 'Hands-elevated push-up reducing shoulder stress while training lower/mid chest and core alignment.',
      ar: 'تمرين ضغط بوضع اليدين على سطح مرتفع لتخفيف الحمل على المفاصل وتقوية الصدر بثبات.',
    },
    targetMuscles: {
      en: ['Pectoralis Major', 'Triceps', 'Core'],
      ar: ['عضلات الصدر', 'الترايسبس', 'الجذع'],
    },
    equipmentNote: { en: 'Bodyweight + sturdy elevated step/bench', ar: 'وزن الجسم + منصة أو حافة ثابتة تماماً' },
    steps: {
      en: [
        'Place hands shoulder-width on a non-slip elevated platform or sturdy bench.',
        'Step feet back into a straight plank line with abs and glutes engaged.',
        'Lower your sternum toward the platform edge under control, then push crisply back up.',
      ],
      ar: [
        'ضع اليدين باتساع الكتفين على منصة أو مقعد ثابت غير قابل للانزلاق.',
        'ارجع بالقدمين للخلف في خط مستقيم مشدود.',
        'انزل بصدرك نحو الحافة بتحكم هادئ ثم ادفع للأعلى بثبات.',
      ],
    },
    techniqueNote: {
      en: 'Verify the elevated surface cannot slide before starting your set.',
      ar: 'تأكد تماماً من ثبات السطح المرتفع وعدم قابليته للتحرك قبل البدء.',
    },
    commonMistakes: {
      en: ['Sagging hips', 'Touching belly instead of sternum toward the surface'],
      ar: ['ارتخاء البطن وهبوط الوركين', 'ملامسة البطن للحافة بدلاً من منتصف الصدر'],
    },
    sets: 3,
    reps: { en: '10–15 reps', ar: '١٠–١٥ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Use a stable immovable surface; stop immediately if shoulder or wrist pain occurs.'],
      ar: ['اعتمد على سطح ثابت تماماً وتوقّف فوراً عند أي ألم في الكتف أو المعصم.'],
    },
  },
  {
    id: '1352',
    muscleGroup: 'back',
    subMuscle: 'back',
    equipmentCategory: 'bodyweight',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Prone Back Extension (Superman)', ar: 'مد الظهر الأرضي (سوبرمان)' },
    gifUrl: `${BASE_URL}gifs/1352.gif`,
    summary: {
      en: 'Zero-equipment floor exercise strengthening spinal erectors, glutes, and upper-back posture.',
      ar: 'تمرين أرضي بدون معدات لتقوية عضلات الظهر الممتدة والأرداف وتحسين استقامة القوام.',
    },
    targetMuscles: {
      en: ['Erector Spinae', 'Upper Back', 'Glutes'],
      ar: ['عضلات استقامة العمود الفقري', 'أعلى الظهر', 'الأرداف'],
    },
    equipmentNote: { en: 'Bodyweight + floor mat', ar: 'وزن الجسم + بساط أرضي' },
    steps: {
      en: [
        'Lie face down on a mat with gaze directed down toward the floor to keep your neck neutral.',
        'Gently engage glutes and lift your chest and shoulders a few inches off the mat without jerking.',
        'Hold 1–2 seconds squeezing upper and mid-back, then lower slowly.',
      ],
      ar: [
        'استلقِ على بطنك فوق البساط ووجّه نظرك للأسفل لإبقاء الرقبة محايدة.',
        'شدّ الأرداف وارفع الصدر والكتفين بضعة سنتيمترات عن الأرض بهدوء دون انتفاض.',
        'اثبت ١–٢ ثانية مع ضم أعلى الظهر ثم انزل ببطء.',
      ],
    },
    techniqueNote: {
      en: 'Think of lengthening your body head-to-toe rather than cranking high into lower-back compression.',
      ar: 'ركّز على إطالة الجسم للأمام أثناء الرفع اللطيف بدلاً من الرفع المفرط الذي يضغط الفقرات.',
    },
    commonMistakes: {
      en: ['Throwing head backward and straining the neck', 'Jerking rapidly off the floor'],
      ar: ['رفع الرأس عالياً للخلف وإجهاد الرقبة', 'الاندفاع السريع المفاجئ عن الأرض'],
    },
    sets: 3,
    reps: { en: '12–15 reps', ar: '١٢–١٥ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Keep elevation gentle and pain-free; stop immediately if lumbar discomfort occurs.'],
      ar: ['اجعل الارتفاع لطيفاً ومريحاً تماماً وتوقّف فوراً عند أي انزعاج في أسفل الظهر.'],
    },
  },
  {
    id: '0652',
    muscleGroup: 'back',
    subMuscle: 'back',
    equipmentCategory: 'bodyweight',
    environments: ['gym'],
    jointFriendly: false,
    name: { en: 'Bodyweight Pull-Up', ar: 'تمرين العقلة بقبضة علوية' },
    gifUrl: `${BASE_URL}gifs/0652.gif`,
    summary: {
      en: 'Classic upper-body bodyweight vertical pull for comprehensive lat and upper-back strength.',
      ar: 'التمرين الكلاسيكي على بار العقلة لبناء قوة شاملة للظهر العلوي والعضلة العريضة.',
    },
    targetMuscles: {
      en: ['Latissimus Dorsi', 'Upper Back', 'Biceps', 'Core'],
      ar: ['العضلة العريضة الظهرية', 'أعلى الظهر', 'البايسبس', 'الجذع'],
    },
    equipmentNote: { en: 'Gym overhead pull-up bar', ar: 'بار عقلة ثابت في النادي' },
    steps: {
      en: [
        'Grip the overhead bar slightly wider than shoulder width with an overhand grip.',
        'Depress shoulder blades away from ears to initiate the pull.',
        'Pull your upper chest toward the bar smoothly without kipping your legs.',
        'Lower under control to a controlled hang.',
      ],
      ar: [
        'أمسك بار العقلة بقبضة علوية أعرض قليلاً من الكتفين.',
        'اخفض لوحي الكتف للأسفل أولاً لبدء السحب بوعي عضلي.',
        'اسحب أعلى الصدر نحو البار بثبات دون أرجحة الساقين.',
        'انزل بتحكم هادئ لوضع التعلق المتزن.',
      ],
    },
    techniqueNote: {
      en: 'Drive elbows down toward your ribs and keep abs lightly braced.',
      ar: 'وجّه المرفقين للأسفل نحو الأضلاع مع شد خفيف للبطن لمنع التأرجح.',
    },
    commonMistakes: {
      en: ['Kipping knees violently', 'Dropping abruptly into dead shoulder sockets at the bottom'],
      ar: ['أرجحة الركبتين بعنف للصعود', 'السقوط المفاجئ في أسفل الحركة دون تحكم بالكتفين'],
    },
    sets: 3,
    reps: { en: '6–10 reps', ar: '٦–١٠ تكرارات' },
    defaultRepsCount: 8,
    restSeconds: 90,
    difficulty: 'advanced',
    safetyTips: {
      en: ['Swap to Cable Lat Pulldown anytime if pull-ups feel too intense; stop if shoulder hurts.'],
      ar: ['يمكنك تبديله بالسحب العلوي بالكابل إذا كان صعباً حالياً، وتوقّف عند أي ألم في الكتف.'],
    },
  },
  {
    id: '0699',
    muscleGroup: 'shoulders',
    subMuscle: 'shoulders',
    equipmentCategory: 'bodyweight',
    environments: ['home', 'gym'],
    jointFriendly: false,
    name: { en: 'Shoulder-Tap Push-Up', ar: 'تمرين الضغط مع لمس الكتفين بالتناوب' },
    gifUrl: `${BASE_URL}gifs/0699.gif`,
    summary: {
      en: 'Combines pressing strength with unilateral shoulder stability and anti-rotation core control.',
      ar: 'يجمع بين تقوية الدفع وثبات مفصل الكتف المنفرد ومقاومة دوران الجذع.',
    },
    targetMuscles: {
      en: ['Anterior & Lateral Deltoids', 'Serratus Anterior', 'Pectorals', 'Core'],
      ar: ['الأكتاف', 'العضلة المنشارية الأمامية', 'الصدر', 'مثبتات الجذع'],
    },
    equipmentNote: { en: 'Bodyweight + floor space', ar: 'وزن الجسم فقط' },
    steps: {
      en: [
        'Start in a high push-up plank with feet set slightly wider than hip width for stability.',
        'Perform one clean push-up, then at the top tap your opposite shoulder calmly with one hand while keeping hips level.',
        'Alternate shoulder taps with minimal hip sway.',
      ],
      ar: [
        'ابدأ في وضع الضغط العالي مع توسيع المسافة بين القدمين قليلاً لثبات الحوض.',
        'أدِّ ضغطة متقنة وفي الأعلى المس الكتف المقابل بيد واحدة بهدوء دون ميلان الحوض.',
        'بدّل لمس الكتفين بتحكم وثبات عالٍ.',
      ],
    },
    techniqueNote: {
      en: 'Widen your foot stance slightly so your pelvis stays completely level during each single-arm tap.',
      ar: 'توسيع القدمين قليلاً يساعدك على منع تمايل الوركين أثناء الاستناد على يد واحدة.',
    },
    commonMistakes: {
      en: ['Rocking hips wildly side to side', 'Rushing taps without stabilizing the supporting shoulder'],
      ar: ['تأرجح الوركين يميناً ويساراً بقوة', 'التسرع في لمس الكتف قبل تثبيت الذراع الداعمة'],
    },
    sets: 3,
    reps: { en: '8–10 reps', ar: '٨–١٠ تكرارات' },
    defaultRepsCount: 10,
    restSeconds: 60,
    difficulty: 'moderate',
    safetyTips: {
      en: ['Switch to Kneeling Shoulder-Tap Plank if wrists feel fatigued; stop if pain occurs.'],
      ar: ['انتقل لنسخة الركبتين إذا شعرت بإجهاد في المعصم وتوقّف فوراً عند أي ألم.'],
    },
  },
  {
    id: '3239',
    muscleGroup: 'shoulders',
    subMuscle: 'shoulders',
    equipmentCategory: 'bodyweight',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Kneeling Shoulder-Tap Plank', ar: 'بلانك لمس الكتفين على الركبتين' },
    gifUrl: `${BASE_URL}gifs/3239.gif`,
    summary: {
      en: 'Joint-friendly shoulder girdle stabilizer building scapular endurance and core control on knees.',
      ar: 'تقوية آمنة وممتازة لثبات حزام الكتف والجذع بوضعية الركبتين اللطيفة على المفاصل.',
    },
    targetMuscles: {
      en: ['Deltoid Stabilizers', 'Serratus Anterior', 'Core'],
      ar: ['مثبتات الكتف', 'العضلة المنشارية', 'عضلات الجذع'],
    },
    equipmentNote: { en: 'Bodyweight + padded mat', ar: 'وزن الجسم + بساط أرضي' },
    steps: {
      en: [
        'Set up in a straight kneeling plank with hands directly beneath your shoulders.',
        'Brace abs and calmly lift one hand to tap the opposite shoulder for 1 second.',
        'Alternate sides smoothly while keeping shoulders and hips square to the mat.',
      ],
      ar: [
        'اتخذ وضع البلانك على الركبتين والكفان أسفل الكتفين مباشرة.',
        'شدّ البطن وارفع يداً واحدة بهدوء للمس الكتف المقابل لثانية.',
        'بدّل الجانبين بسلاسة مع بقاء الكتفين والحوض موازيين للأرض.',
      ],
    },
    techniqueNote: {
      en: 'Push the floor away actively with your supporting arm so your shoulder blade stays strong.',
      ar: 'ادفع الأرض بنشاط باليد الداعمة لإبقاء لوح الكتف قوياً ومستقراً.',
    },
    commonMistakes: {
      en: ['Shifting hips backward over knees', 'Holding breath'],
      ar: ['إرجاع الورك للخلف فوق الركبتين', 'حبس النفس أثناء التبديل'],
    },
    sets: 3,
    reps: { en: '12–16 alternating taps', ar: '١٢–١٦ لمسة متبادلة' },
    defaultRepsCount: 14,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Keep movements slow and deliberate; stop if wrist or shoulder discomfort arises.'],
      ar: ['حافظ على إيقاع بطيء وهادئ وتوقّف فوراً عند أي انزعاج في المعصم أو الكتف.'],
    },
  },
  {
    id: '1770',
    muscleGroup: 'arms',
    subMuscle: 'biceps',
    equipmentCategory: 'bodyweight',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Seated Leg-Resisted Biceps Curl', ar: 'مرجحة البايسبس بمقاومة الساق (بدون معدات)' },
    gifUrl: `${BASE_URL}gifs/1770.gif`,
    summary: {
      en: 'Clever zero-equipment biceps exercise using controlled self-resistance from the weight of your own leg.',
      ar: 'تمرين ذكي لتقوية البايسبس بدون أي أوزان عبر استخدام مقاومة الساق المتحكمة جالساً.',
    },
    targetMuscles: {
      en: ['Biceps Brachii', 'Forearm Flexors'],
      ar: ['عضلة البايسبس', 'عضلات الساعد'],
    },
    equipmentNote: { en: 'Bodyweight + any chair or bench', ar: 'وزن الجسم + كرسي ثابت' },
    steps: {
      en: [
        'Sit on a sturdy chair, brace your working elbow against your inner thigh, and hook your hand beneath the opposite thigh/hamstring.',
        'Apply steady downward resistance with your leg while curling your arm upward smoothly.',
        'Lower slowly against your leg’s gentle resistance for 3 seconds, then switch sides.',
      ],
      ar: [
        'اجلس على كرسي ثابت، ثبّت المرفق على الفخذ الداخلي وضع الكف أسفل الفخذ الآخر.',
        'وفّر مقاومة متزنة بالساق للأسفل بينما ترفعها بعضلة البايسبس للأعلى بتحكم.',
        'انزل ببطء خلال ٣ ثوانٍ مع استمرار المقاومة المتزنة ثم بدّل الذراع.',
      ],
    },
    techniqueNote: {
      en: 'You control the exact resistance dynamically with your leg—keep smooth tension throughout.',
      ar: 'تتحكم أنت بمقدار المقاومة عبر ضغط الساق — حافظ على شد متواصل وانسيابي.',
    },
    commonMistakes: {
      en: ['Letting the leg lift itself without resisting', 'Rounding the lower back excessively'],
      ar: ['رفع الساق تلقائياً دون مقاومة حقيقية للذراع', 'تحديب الظهر بشكل مبالغ فيه'],
    },
    sets: 3,
    reps: { en: '10–12 reps / arm', ar: '١٠–١٢ تكراراً لكل ذراع' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Adjust leg pressure smoothly to match your strength; stop if elbow discomfort occurs.'],
      ar: ['اضبط مقاومة الساق بما يناسب قوتك وتوقّف فوراً عند أي ألم في المرفق.'],
    },
  },
  {
    id: '1326',
    muscleGroup: 'arms',
    subMuscle: 'biceps',
    equipmentCategory: 'bodyweight',
    environments: ['gym'],
    jointFriendly: false,
    name: { en: 'Underhand Chin-Up', ar: 'تمرين العقلة بقبضة سفلية للبايسبس' },
    gifUrl: `${BASE_URL}gifs/1326.gif`,
    summary: {
      en: 'Supinated-grip bodyweight compound pull strongly recruiting the biceps and lats.',
      ar: 'تمرين العقلة بقبضة سفلية (الكفان نحوك) لتفعيل قوي ومباشر لعضلات البايسبس والظهر.',
    },
    targetMuscles: {
      en: ['Biceps Brachii', 'Latissimus Dorsi', 'Forearms'],
      ar: ['عضلة البايسبس', 'العضلة العريضة الظهرية', 'السواعد'],
    },
    equipmentNote: { en: 'Gym overhead chin-up bar', ar: 'بار عقلة ثابت في النادي' },
    steps: {
      en: [
        'Grip the bar shoulder-width apart with palms facing toward you (supinated grip).',
        'Engage shoulder blades downward and pull smoothly until chin clears bar height.',
        'Lower slowly over 2–3 seconds to controlled arm extension.',
      ],
      ar: [
        'أمسك البار باتساع الكتفين والكفان متجهان نحوك (قبضة سفلية).',
        'اخفض الكتفين عن الأذنين واسحب جسمك بسلاسة حتى يتجاوز الذقن مستوى البار.',
        'انزل ببطء خلال ٢–٣ ثوانٍ بتحكم كامل.',
      ],
    },
    techniqueNote: {
      en: 'Avoid overly narrow grips if wrists feel tight; shoulder-width supinated grip feels most natural.',
      ar: 'الاتساع المساوي للكتفين هو الأريح للمعصم والمرفق في القبضة السفلية.',
    },
    commonMistakes: {
      en: ['Swinging legs to generate momentum', 'Stopping halfway down'],
      ar: ['أرجحة الساقين للصعود بالزخم', 'النزول لنصف المسافة فقط'],
    },
    sets: 3,
    reps: { en: '6–10 reps', ar: '٦–١٠ تكرارات' },
    defaultRepsCount: 8,
    restSeconds: 90,
    difficulty: 'advanced',
    safetyTips: {
      en: ['Swap to Cable Curl or Leg-Resisted Curl if wrists/elbows feel strained; stop if pain occurs.'],
      ar: ['بدّله بمرجحة الكابل أو المقاومة الذاتية إذا شعرت بشد زائد وتوقّف عند أي ألم.'],
    },
  },
  {
    id: '0283',
    muscleGroup: 'arms',
    subMuscle: 'triceps',
    equipmentCategory: 'bodyweight',
    environments: ['home', 'gym'],
    jointFriendly: false,
    name: { en: 'Diamond Triceps Push-Up', ar: 'الضغط الماسي للترايسبس' },
    gifUrl: `${BASE_URL}gifs/0283.gif`,
    summary: {
      en: 'High-activation bodyweight triceps push-up with hands placed close beneath the sternum.',
      ar: 'من أقوى تمارين وزن الجسم لعزل وتقوية الترايسبس وأواسط الصدر.',
    },
    targetMuscles: {
      en: ['Triceps Brachii', 'Inner Pectorals', 'Anterior Deltoids'],
      ar: ['عضلة الترايسبس', 'أواسط الصدر', 'الكتف الأمامي'],
    },
    equipmentNote: { en: 'Bodyweight + floor mat', ar: 'وزن الجسم + بساط أرضي' },
    steps: {
      en: [
        'Assume a plank position with hands close under your chest (index fingers and thumbs angled comfortably).',
        'Keep elbows tucked near your ribcage as you lower under control.',
        'Press crisply back to full arm extension while maintaining a rigid core.',
      ],
      ar: [
        'اتخذ وضع البلانك بوضع الكفين متقاربين أسفل منتصف الصدر بزاوية مريحة للمعصم.',
        'أبقِ المرفقين قريبين من الجذع أثناء النزول المتحكم.',
        'ادفع للأعلى بقوة حتى فرد الذراعين مع بقاء الجذع مشدوداً.',
      ],
    },
    techniqueNote: {
      en: 'Keep hands 10–15 cm apart rather than jammed together if that feels smoother on your wrists and elbows.',
      ar: 'إبقاء مسافة ١٠–١٥ سم بين اليدين يمنح نفس تفعيل الترايسبس براحة أكبر للمعصمين.',
    },
    commonMistakes: {
      en: ['Flaring elbows wide sideways', 'Sagging lower back'],
      ar: ['فتح المرفقين بعيداً للجانبين', 'هبوط أسفل الظهر أثناء النزول'],
    },
    sets: 3,
    reps: { en: '8–12 reps', ar: '٨–١٢ تكراراً' },
    defaultRepsCount: 10,
    restSeconds: 60,
    difficulty: 'moderate',
    safetyTips: {
      en: ['Can be performed from knees for gentler load; stop immediately if elbow or wrist hurts.'],
      ar: ['يمكن أداؤه على الركبتين لتخفيف الحمل، وتوقّف فوراً عند أي ألم في المرفق أو المعصم.'],
    },
  },
  {
    id: '1399',
    muscleGroup: 'arms',
    subMuscle: 'triceps',
    equipmentCategory: 'bodyweight',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Supported Triceps Dip', ar: 'غطس الترايسبس المدعوم' },
    gifUrl: `${BASE_URL}gifs/1399.gif`,
    summary: {
      en: 'Bodyweight triceps extension supported on a stable bench or sturdy chair edge.',
      ar: 'تمرين تقوية الترايسبس بوزن الجسم بالاستناد على حافة مقعد أو بنش ثابت.',
    },
    targetMuscles: {
      en: ['Triceps Brachii', 'Anterior Deltoids'],
      ar: ['عضلة الترايسبس', 'الكتف الأمامي'],
    },
    equipmentNote: { en: 'Bodyweight + stable bench or heavy non-slip chair', ar: 'وزن الجسم + بنش أو مقعد ثابت تماماً' },
    steps: {
      en: [
        'Grip the front edge of a stable bench beside your hips with fingers pointing forward and knees bent comfortably.',
        'Keep your back close to the bench edge and lower slowly until elbows reach ~90° (no deeper).',
        'Press smoothly through your palms to straighten your arms.',
      ],
      ar: [
        'أمسك الحافة الأمامية لبنش ثابت بجانب الوركين مع ثني الركبتين بوضع مريح.',
        'أبقِ ظهرك قريباً جداً من الحافة وانزل ببطء حتى زاوية ٩٠ درجة للمرفق فقط.',
        'ادفع بالكفين للأعلى لفرد الذراعين وعصر الترايسبس.',
      ],
    },
    techniqueNote: {
      en: 'Keep hips skimming close to the bench and stop cleanly at 90° elbow bend to protect the front shoulder.',
      ar: 'بقاء الظهر قريباً من الحافة والتوقف عند زاوية ٩٠ درجة يحمي مفصل الكتف الأمامي تماماً.',
    },
    commonMistakes: {
      en: ['Drifting hips far forward away from the bench', 'Dipping far below 90°'],
      ar: ['ابتعاد الحوض للأمام بعيداً عن المقعد', 'النزول العميق أسفل زاوية ٩٠ درجة'],
    },
    sets: 3,
    reps: { en: '10–12 reps', ar: '١٠–١٢ تكراراً' },
    defaultRepsCount: 10,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Never dip below 90°; stop immediately if you feel any front-shoulder strain.'],
      ar: ['لا تنزل أسفل زاوية ٩٠ درجة وتوقّف فوراً إذا شعرت بأي شد في مقدمة الكتف.'],
    },
  },
  {
    id: '1685',
    muscleGroup: 'legs',
    subMuscle: 'legs',
    equipmentCategory: 'bodyweight',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Bodyweight Squat with Reach', ar: 'القرفصاء بوزن الجسم' },
    gifUrl: `${BASE_URL}gifs/1685.gif`,
    summary: {
      en: 'Fundamental bodyweight lower-body movement building quad, glute, and thoracic posture control.',
      ar: 'التمرين الأساسي للأرجل بوزن الجسم لتقوية الفخذين والأرداف مع الحفاظ على استقامة القوام.',
    },
    targetMuscles: {
      en: ['Quadriceps', 'Gluteus Maximus', 'Core'],
      ar: ['الفخذ الأمامي', 'الأرداف', 'الجذع'],
    },
    equipmentNote: { en: 'Bodyweight only', ar: 'وزن الجسم فقط' },
    steps: {
      en: [
        'Stand with feet shoulder-width apart and toes turned slightly outward (~15°).',
        'Sit hips back and down smoothly while keeping chest tall and heels glued to the floor.',
        'Drive firmly through your whole foot to stand tall and squeeze glutes.',
      ],
      ar: [
        'قف بقدمين باتساع الكتفين مع توجيه الأصابع للخارج قليلاً.',
        'انزل بالورك للخلف والأسفل بهدوء مع بقاء الصدر مرفوعاً والكعبين ثابتين.',
        'ادفع الأرض بكامل القدمين للوقوف باستقامة.',
      ],
    },
    techniqueNote: {
      en: 'Descend only to a depth where your spine stays neutral and knees feel comfortable.',
      ar: 'انزل للعمق المريح لمفاصلك مع بقاء الظهر محايداً والركبتين في مسار الأصابع.',
    },
    commonMistakes: {
      en: ['Heels lifting off the floor', 'Knees caving inward'],
      ar: ['ارتفاع الكعبين عن الأرض', 'انحراف الركبتين للداخل'],
    },
    sets: 3,
    reps: { en: '12–15 reps', ar: '١٢–١٥ تكراراً' },
    defaultRepsCount: 15,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Move at a controlled 2-second descent; stop if knee discomfort occurs.'],
      ar: ['حافظ على نزول هادئ خلال ثانيتين وتوقّف فوراً عند أي ألم في الركبة.'],
    },
  },
  {
    id: '3470',
    muscleGroup: 'legs',
    subMuscle: 'legs',
    equipmentCategory: 'bodyweight',
    environments: ['home', 'gym'],
    jointFriendly: false,
    name: { en: 'Bodyweight Alternating Lunge', ar: 'الطعن الأمامي بوزن الجسم' },
    gifUrl: `${BASE_URL}gifs/3470.gif`,
    summary: {
      en: 'Single-leg bodyweight strength and balance builder for quads, glutes, and hip stability.',
      ar: 'تقوية متوازنة لكل ساق على حدة بوزن الجسم لتطوير الفخذين والأرداف والتوازن الحركي.',
    },
    targetMuscles: {
      en: ['Quadriceps', 'Glutes', 'Hamstrings'],
      ar: ['الفخذ الأمامي', 'الأرداف', 'الفخذ الخلفي'],
    },
    equipmentNote: { en: 'Bodyweight only', ar: 'وزن الجسم فقط' },
    steps: {
      en: [
        'Stand tall with hands on hips or chest and step forward hip-width apart.',
        'Lower both knees toward ~90° smoothly without touching the floor harshly.',
        'Push through your front heel to return to standing and alternate legs.',
      ],
      ar: [
        'قف باستقامة واخطُ للأمام بعرض الوركين.',
        'انزل بالركبتين نحو زاوية ٩٠ درجة بسلاسة وتحكم.',
        'ادفع من كعب القدم الأمامية للعودة وبدّل الساق الأخرى.',
      ],
    },
    techniqueNote: {
      en: 'Keep torso tall and front knee tracking calmly over your mid-foot.',
      ar: 'أبقِ الجذع قائماً والركبة الأمامية متجهة بثبات فوق منتصف القدم.',
    },
    commonMistakes: {
      en: ['Stepping on a narrow tightrope line', 'Collapsing torso forward'],
      ar: ['الخطو على خط ضيق يفقدك التوازن', 'سقوط الصدر للأمام أثناء النزول'],
    },
    sets: 3,
    reps: { en: '10–12 reps / leg', ar: '١٠–١٢ تكراراً لكل ساق' },
    defaultRepsCount: 10,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Shorten depth if knees feel sensitive; stop immediately if sharp knee pain occurs.'],
      ar: ['قلّل عمق النزول إذا كانت الركبة حساسة وتوقّف فوراً عند أي ألم حاد.'],
    },
  },
  {
    id: '3013',
    muscleGroup: 'legs',
    subMuscle: 'legs',
    equipmentCategory: 'bodyweight',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Floor Glute Bridge', ar: 'جسر الأرداف الأرضي' },
    gifUrl: `${BASE_URL}gifs/3013.gif`,
    summary: {
      en: 'Ultra joint-friendly floor hip extension activating glutes and hamstrings with zero knee or spine stress.',
      ar: 'تمرين أرضي لطيف جداً على المفاصل لتنشيط وتقوية الأرداف والفخذ الخلفي بأمان تام.',
    },
    targetMuscles: {
      en: ['Gluteus Maximus', 'Hamstrings', 'Core'],
      ar: ['عضلات الأرداف الكبرى', 'الفخذ الخلفي', 'الجذع'],
    },
    equipmentNote: { en: 'Bodyweight + floor mat', ar: 'وزن الجسم + بساط أرضي' },
    steps: {
      en: [
        'Lie on your back with knees bent and heels placed ~30 cm from your hips.',
        'Brace abs lightly and drive through your heels to lift hips into a straight line from knees to shoulders.',
        'Squeeze glutes for 2 seconds at the top, then lower slowly.',
      ],
      ar: [
        'استلقِ على ظهرك مع ثني الركبتين ووضع الكعبين على بُعد ٣٠ سم تقريباً من الورك.',
        'شدّ البطن وادفع بالكعبين لرفع الحوض حتى يشكل خطاً مستقيماً من الركبتين للكتفين.',
        'اعصر الأرداف لمدة ثانيتين في الأعلى ثم انزل ببطء.',
      ],
    },
    techniqueNote: {
      en: 'Finish with a straight knee-hip-shoulder line rather than pushing your belly excessively upward.',
      ar: 'اكتفِ بخط مستقيم بين الركبة والورك والكتف دون المبالغة في دفع البطن للأعلى.',
    },
    commonMistakes: {
      en: ['Over-arching the lower back at the top', 'Pushing through toes instead of heels'],
      ar: ['تقويس أسفل الظهر بإفراط في الأعلى', 'الدفع بأطراف الأصابع بدلاً من الكعبين'],
    },
    sets: 3,
    reps: { en: '15 reps', ar: '١٥ تكراراً' },
    defaultRepsCount: 15,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Ideal for all ages and experience levels; stop if any discomfort arises.'],
      ar: ['آمن ومثالي لجميع الأعمار والمستويات؛ توقّف عند الشعور بأي انزعاج.'],
    },
  },
  {
    id: '1373',
    muscleGroup: 'legs',
    subMuscle: 'legs',
    equipmentCategory: 'bodyweight',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Bodyweight Standing Calf Raise', ar: 'رفع السمانة واقفاً بوزن الجسم' },
    gifUrl: `${BASE_URL}gifs/1373.gif`,
    summary: {
      en: 'Controlled bodyweight ankle plantarflexion strengthening lower legs and balance.',
      ar: 'تقوية عضلات السمانة ومفصل الكاحل بوزن الجسم مع تركيز عالٍ على التوازن.',
    },
    targetMuscles: {
      en: ['Gastrocnemius', 'Soleus'],
      ar: ['عضلات السمانة (التوأمية والنعلية)'],
    },
    equipmentNote: { en: 'Bodyweight only (light wall touch for balance)', ar: 'وزن الجسم فقط (لمسة خفيفة للجدار للتوازن)' },
    steps: {
      en: [
        'Stand tall with feet hip-width apart near a wall for fingertip balance.',
        'Press onto the balls of your feet smoothly and pause 1–2 seconds at peak height.',
        'Lower heels slowly over 2 seconds.',
      ],
      ar: [
        'قف باستقامة بقدمين بعرض الورك بالقرب من جدار للتوازن الخفيف.',
        'ارفع الكعبين عالياً بسلاسة واثبت ١–٢ ثانية في القمة.',
        'انزل ببطء خلال ثانيتين.',
      ],
    },
    techniqueNote: {
      en: 'Press evenly across your big toe and second toe to prevent ankle rolling.',
      ar: 'اضغط بالتساوي على قاعدة الإصبع الكبير والثاني لمنع ميلان الكاحل.',
    },
    commonMistakes: {
      en: ['Bouncing rapidly', 'Rolling onto outer edges of feet'],
      ar: ['الحركة السريعة بدون توقف في الأعلى', 'ميلان القدمين للحافة الخارجية'],
    },
    sets: 3,
    reps: { en: '15–20 reps', ar: '١٥–٢٠ تكراراً' },
    defaultRepsCount: 18,
    restSeconds: 40,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Move smoothly on flat non-slip flooring; stop if ankle discomfort occurs.'],
      ar: ['أدِّ التمرين على أرضية ثابتة وتوقّف فوراً عند أي ألم في الكاحل.'],
    },
  },
  {
    id: '0274',
    muscleGroup: 'core',
    subMuscle: 'core',
    equipmentCategory: 'bodyweight',
    environments: ['home', 'gym'],
    jointFriendly: true,
    name: { en: 'Controlled Floor Crunch', ar: 'طحن البطن الأرضي المتحكم' },
    gifUrl: `${BASE_URL}gifs/0274.gif`,
    summary: {
      en: 'Short-range, lower-back-friendly abdominal curl isolating upper and mid rectus abdominis.',
      ar: 'تمرين بطن أرضي بمدى حركي مدروس يفعّل عضلات البطن الأمامية دون إجهاد أسفل الظهر.',
    },
    targetMuscles: {
      en: ['Rectus Abdominis'],
      ar: ['عضلات البطن المستقيمة'],
    },
    equipmentNote: { en: 'Bodyweight + floor mat', ar: 'وزن الجسم + بساط أرضي' },
    steps: {
      en: [
        'Lie on your back with knees bent, feet flat, and fingertips lightly touching behind your ears (never pulling the neck).',
        'Exhale and curl shoulder blades cleanly off the mat while lower back stays anchored.',
        'Hold 1 second squeezing abs, then inhale slowly back down.',
      ],
      ar: [
        'استلقِ على البساط مع ثني الركبتين ووضع أطراف الأصابع خلف الأذنين بلطف دون شد الرقبة.',
        'مع الزفير، ارفع لوحي الكتف عن الأرض بعصر البطن بينما يبقى أسفل الظهر ثابتاً.',
        'اثبت ثانية ثم انزل ببطء مع الشهيق.',
      ],
    },
    techniqueNote: {
      en: 'Keep a fist-sized space under your chin and never yank on the back of your head.',
      ar: 'اترك مسافة مريحة أسفل الذقن ولا تسحب الرأس بيديك إطلاقاً.',
    },
    commonMistakes: {
      en: ['Pulling neck forward with hands', 'Performing full jerky sit-ups'],
      ar: ['شد الرقبة للأمام باليدين', 'الاندفاع الكامل السريع بالظهر عن الأرض'],
    },
    sets: 3,
    reps: { en: '15 reps', ar: '١٥ تكراراً' },
    defaultRepsCount: 15,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: ['Support head gently if neck fatigues; stop immediately if neck or back pain occurs.'],
      ar: ['ادعم الرأس بلطف دون شد وتوقّف فوراً عند أي ألم في الرقبة أو الظهر.'],
    },
  },
];

export const FREE_EXERCISES: FreeExercise[] = [
  ...BASE_ENRICHED_EXERCISES,
  ...ADDITIONAL_FREE_EXERCISES,
];

export const FREE_EXERCISE_BY_ID: Record<string, FreeExercise> = Object.fromEntries(
  FREE_EXERCISES.map((ex) => [ex.id, ex])
);

export const FREE_MUSCLE_LABELS: Record<FreeMuscleCategory, BilingualText> = {
  chest: { en: 'Chest', ar: 'الصدر' },
  back: { en: 'Back', ar: 'الظهر' },
  shoulders: { en: 'Shoulders', ar: 'الأكتاف' },
  biceps: { en: 'Biceps', ar: 'البايسبس' },
  triceps: { en: 'Triceps', ar: 'الترايسبس' },
  legs: { en: 'Legs', ar: 'الأرجل' },
  core: { en: 'Abs & Core', ar: 'البطن والجذع' },
};

export const FREE_EQUIPMENT_LABELS: Record<FreeEquipmentItem, BilingualText> = {
  dumbbell: { en: 'Dumbbell', ar: 'دمبل' },
  cable: { en: 'Cable Machine', ar: 'جهاز الكيبل' },
  bodyweight: { en: 'Bodyweight', ar: 'وزن الجسم' },
};
