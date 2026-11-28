import type {
  AchievementDef,
  BilingualText,
  Exercise,
  MuscleGroupId,
  MuscleGroupMeta,
  ScheduleTarget,
  WeekdayIndex,
} from '../types';

const BASE_URL = import.meta.env.BASE_URL;

export const MUSCLE_GROUPS: Record<MuscleGroupId, MuscleGroupMeta> = {
  chest: {
    id: 'chest',
    name: { en: 'Chest', ar: 'الصدر' },
    workoutTitle: { en: 'Chest Day', ar: 'يوم الصدر' },
    tagline: {
      en: 'Controlled horizontal pressing and pectoral stability on the floor.',
      ar: 'تمارين ضغط أرضية متزنة لبناء قوة الصدر وثبات الكتفين في المنزل.',
    },
    anatomicalNames: {
      en: 'Pectoralis Major · Clavicular Fibers · Serratus Anterior',
      ar: 'العضلة الصدرية الكبرى · الألياف العلوية · العضلة المنشارية',
    },
    preferredView: 'front',
    estimatedMinutes: 24,
    focusTip: {
      en: 'Keep shoulder blades gently tucked down and back on every press.',
      ar: 'حافظ على ثبات لوحي الكتف للخلف وللأسفل مع كل تكرار لحماية المفصل.',
    },
  },
  back: {
    id: 'back',
    name: { en: 'Back', ar: 'الظهر' },
    workoutTitle: { en: 'Back & Posture Day', ar: 'يوم الظهر والقوام' },
    tagline: {
      en: 'Dumbbell rows and scapular control for a strong, upright spine.',
      ar: 'سحب بالدمبل وتحكم بلوحي الكتف لظهر قوي وقوام مستقيم متوازن.',
    },
    anatomicalNames: {
      en: 'Latissimus Dorsi · Rhomboids · Trapezius · Erector Spinae',
      ar: 'العضلة العريضة الظهرية · المعينية · الترابيس · ناصبة الفقار',
    },
    preferredView: 'back',
    estimatedMinutes: 26,
    focusTip: {
      en: 'Pull with your elbows toward your hips rather than gripping too tightly.',
      ar: 'اسحب الوزن بقيادة المرفقين باتجاه الخصر بدلاً من شد قبضة اليد فقط.',
    },
  },
  shoulders: {
    id: 'shoulders',
    name: { en: 'Shoulders', ar: 'الأكتاف' },
    workoutTitle: { en: 'Shoulders Day', ar: 'يوم الأكتاف' },
    tagline: {
      en: 'Three-dimensional deltoid strength with light-to-moderate dumbbells.',
      ar: 'تقوية متكاملة للأكتاف من الجهات الثلاث بأوزان مدروسة وحركة متقنة.',
    },
    anatomicalNames: {
      en: 'Anterior Deltoid · Lateral Deltoid · Posterior Deltoid',
      ar: 'الدالية الأمامية · الدالية الجانبية · الدالية الخلفية',
    },
    preferredView: 'front',
    estimatedMinutes: 22,
    focusTip: {
      en: 'Choose a lighter weight on raises so your neck stays completely relaxed.',
      ar: 'استخدم وزناً معتدلاً في تمارين الرفرفة لإبقاء عضلات الرقبة مسترخية تماماً.',
    },
  },
  arms: {
    id: 'arms',
    name: { en: 'Arms', ar: 'الذراعين' },
    workoutTitle: { en: 'Arms Focus Day', ar: 'يوم الذراعين' },
    tagline: {
      en: 'Balanced biceps curls and triceps extensions with strict elbow posture.',
      ar: 'توازن دقيق بين عضلتي البايسبس والترايسبس مع ثبات كامل للمرفقين.',
    },
    anatomicalNames: {
      en: 'Biceps Brachii · Triceps Brachii · Brachioradialis',
      ar: 'العضلة ذات الرأسين (البايسبس) · ثلاثية الرؤوس (الترايسبس) · الساعد',
    },
    preferredView: 'front',
    estimatedMinutes: 22,
    focusTip: {
      en: 'Pin your upper arms steady at your sides—let the forearms move the load.',
      ar: 'ثبّت أعلى الذراع بجانب الجذع ودع الساعد وحده يقود مسار الحركة بهدوء.',
    },
  },
  legs: {
    id: 'legs',
    name: { en: 'Legs', ar: 'الأرجل' },
    workoutTitle: { en: 'Lower Body Day', ar: 'يوم الأرجل' },
    tagline: {
      en: 'Foundational squats, lunges, and hinges using home dumbbells.',
      ar: 'قوة أساسية للفخذين والأرداف والسمانة بتمارين متزنة بالدمبل في المنزل.',
    },
    anatomicalNames: {
      en: 'Quadriceps · Hamstrings · Gluteus Maximus · Calves',
      ar: 'عضلات الفخذ الأمامية · الخلفية · الأرداف · عضلة السمانة',
    },
    preferredView: 'front',
    estimatedMinutes: 28,
    focusTip: {
      en: 'Press evenly through your mid-foot and heel while keeping knees aligned with toes.',
      ar: 'ادفع الأرض بمنتصف القدم والكعب مع إبقاء الركبتين في نفس اتجاه أصابع القدم.',
    },
  },
  core: {
    id: 'core',
    name: { en: 'Core', ar: 'الجذع' },
    workoutTitle: { en: 'Core & Stability Day', ar: 'يوم الجذع والثبات' },
    tagline: {
      en: 'Deep trunk bracing, anti-rotation, and oblique endurance on a mat.',
      ar: 'تثبيت عميق لعضلات البطن والخصر وحماية أسفل الظهر بتمارين أرضية هادئة.',
    },
    anatomicalNames: {
      en: 'Rectus Abdominis · External Obliques · Transverse Abdominis',
      ar: 'عضلة البطن المستقيمة · عضلات الخصر المائلة · العضلة المستعرضة العميقة',
    },
    preferredView: 'front',
    estimatedMinutes: 20,
    focusTip: {
      en: 'Exhale steadily during effort and keep your lower ribs gently knitted down.',
      ar: 'أخرج الزفير بانتظام أثناء الانقباض وحافظ على تلامس أسفل الظهر بأمان.',
    },
  },
};

export const MUSCLE_ORDER: MuscleGroupId[] = [
  'chest',
  'back',
  'shoulders',
  'arms',
  'legs',
  'core',
];

export const DEFAULT_WEEKLY_SCHEDULE: Record<WeekdayIndex, ScheduleTarget> = {
  0: 'back',      // Sunday — الأحد
  1: 'rest',      // Monday — الاثنين (Recovery)
  2: 'shoulders', // Tuesday — الثلاثاء
  3: 'legs',      // Wednesday — الأربعاء
  4: 'rest',      // Thursday — الخميس (Recovery)
  5: 'arms',      // Friday — الجمعة
  6: 'chest',     // Saturday — السبت (Today 2026-11-28!)
};

export const EXERCISES: Exercise[] = [
  // ===================== CHEST – الصدر =====================
  {
    id: '1274',
    muscleGroup: 'chest',
    name: {
      en: 'Deep Dumbbell Push-Up',
      ar: 'الضغط العميق على الدمبل',
    },
    gifUrl: `${BASE_URL}gifs/1274.gif`,
    summary: {
      en: 'Gripping two hex or flat-sided dumbbells on the floor keeps your wrists neutral while unlocking a deeper, fuller chest stretch.',
      ar: 'الإمساك بمقبضي الدمبل على الأرض يحافظ على استقامة المعصمين ويمنح عضلة الصدر تمدداً أعمق وانقباضاً أكمل.',
    },
    targetMuscles: {
      en: ['Pectoralis Major', 'Anterior Deltoids', 'Triceps'],
      ar: ['عضلة الصدر الكبرى', 'الكتف الأمامي', 'الترايسبس'],
    },
    equipmentNote: {
      en: 'Pair of stable dumbbells on the floor (knees option available for beginners)',
      ar: 'زوج من الدمبل الثابت على الأرض (يمكن وضع الركبتين على الأرض للمبتدئين)',
    },
    steps: {
      en: [
        'Place two dumbbells slightly wider than shoulder-width on a non-slip floor or mat.',
        'Grip the handles firmly with wrists straight and set your body in a straight plank line (or knees down).',
        'Lower your chest slowly between the dumbbells over 2–3 seconds with elbows angled at ~45°.',
        'Press the floor away smoothly until your arms extend without locking elbows harshly.',
      ],
      ar: [
        'ضع زوج الدمبل على الأرض أو البساط بمسافة أوسع قليلاً من عرض الكتفين.',
        'أمسك المقابض بثبات مع استقامة المعصمين وشكّل خطاً مستقيماً بجسمك (أو ارتكز على الركبتين للبداية).',
        'انزل بصدرك ببطء وتحكم بين الدمبل خلال ثانيتين مع زاوية مرفق تقارب ٤٥ درجة.',
        'ادفع جسمك للأعلى بسلاسة مع الزفير حتى تستقيم الذراعان دون قفل عنيف للمرفقين.',
      ],
    },
    sets: 3,
    reps: { en: '8–10 reps', ar: '٨–١٠ تكرارات' },
    defaultRepsCount: 10,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Ensure round dumbbells cannot roll—brace them against a mat edge if needed.',
        'Never let your lower back sag; engage your glutes and abs throughout.',
      ],
      ar: [
        'تأكد من ثبات الدمبل وعدم تدحرجه على الأرض قبل البدء بالتمرين.',
        'تجنب تقوس أسفل الظهر عبر شد عضلات البطن والأرداف طوال المجموعة.',
      ],
    },
  },
  {
    id: '0662',
    muscleGroup: 'chest',
    name: {
      en: 'Classic Controlled Push-Up',
      ar: 'تمرين الضغط الأرضي المتزن',
    },
    gifUrl: `${BASE_URL}gifs/0662.gif`,
    summary: {
      en: 'The timeless home chest builder performed with deliberate tempo to build pressing strength and scapular health.',
      ar: 'التمرين الأساسي لبناء عضلة الصدر في المنزل بإيقاع هادئ يطوّر قوة الدفع وثبات لوحي الكتف.',
    },
    targetMuscles: {
      en: ['Mid Pectorals', 'Serratus Anterior', 'Core Stabilizers'],
      ar: ['وسط الصدر', 'العضلة المنشارية', 'مثبتات الجذع'],
    },
    equipmentNote: {
      en: 'Bodyweight on floor',
      ar: 'وزن الجسم على الأرض',
    },
    steps: {
      en: [
        'Place palms slightly wider than shoulders, fingers spread gently to grip the floor.',
        'Brace your core so head, ribs, hips, and heels align as one solid unit.',
        'Inhale as you lower your sternum to just above the floor with controlled elbows.',
        'Exhale and press smoothly back to the top, squeezing your chest.',
      ],
      ar: [
        'ضع الكفين على الأرض باتساع يفوق عرض الكتفين قليلاً مع فرد الأصابع للتوازن.',
        'شد عضلات البطن ليكون الرأس والجذع والكعبان على استقامة واحدة.',
        'خذ شهيقاً أثناء النزول بالصدر بهدوء حتى يقترب من سطح الأرض.',
        'أخرج الزفير وادفع للأعلى بانسيابية مع استشعار انقباض عضلة الصدر.',
      ],
    },
    sets: 3,
    reps: { en: '10–12 reps', ar: '١٠–١٢ تكراراً' },
    defaultRepsCount: 10,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Keep elbows tucked around 45° from your torso rather than flaring out to 90°.',
        'Drop to your knees anytime form slows down—clean reps always beat sloppy reps.',
      ],
      ar: [
        'أبقِ المرفقين بزاوية ٤٥ درجة من الجذع وتجنب فتحهما بزاوية قائمة لحماية الكتف.',
        'لا تتردد في إسناد الركبتين على الأرض لإتمام التكرارات بأداء نظيف وسليم.',
      ],
    },
  },
  {
    id: '0660',
    muscleGroup: 'chest',
    name: {
      en: 'Close-Grip Dumbbell Push-Up',
      ar: 'الضغط الضيق على الدمبل لوسط الصدر',
    },
    gifUrl: `${BASE_URL}gifs/0660.gif`,
    summary: {
      en: 'Pressing off closely positioned dumbbells targets the inner sternal chest fibers and triceps without wrist strain.',
      ar: 'الضغط بقبضة متقاربة على الدمبل يركز الجهد على الألياف الداخلية للصدر والترايسبس مع راحة تامة للمعصم.',
    },
    targetMuscles: {
      en: ['Inner Pectorals', 'Triceps Brachii', 'Anterior Deltoids'],
      ar: ['الألياف الداخلية للصدر', 'الترايسبس', 'الكتف الأمامي'],
    },
    equipmentNote: {
      en: 'One or two dumbbells placed closely under chest',
      ar: 'دمبل واحد أو اثنان متجاوران أسفل الصدر',
    },
    steps: {
      en: [
        'Position two dumbbells parallel and close together directly beneath your sternum.',
        'Assume a plank or kneeling-plank stance with elbows brushing close to your ribs.',
        'Lower your chest slowly toward the handles while keeping shoulders away from your ears.',
        'Press upward decisively and pause briefly at the top to contract the inner chest.',
      ],
      ar: [
        'ضع زوج الدمبل بشكل متوازٍ ومتقارب مباشرة أسفل منتصف الصدر.',
        'اتخذ وضعية البلانك الكامل أو على الركبتين مع إبقاء المرفقين قريبين من القفص الصدري.',
        'انزل ببطء نحو المقابض مع إبعاد الكتفين عن الأذنين.',
        'ادفع للأعلى بثبات وتوقف للحظة في القمة لعصر عضلة الصدر الداخلية.',
      ],
    },
    sets: 3,
    reps: { en: '8–10 reps', ar: '٨–١٠ تكرارات' },
    defaultRepsCount: 8,
    restSeconds: 60,
    difficulty: 'moderate',
    safetyTips: {
      en: [
        'Widen your feet slightly to improve lateral balance on narrow hand placements.',
        'Control the descent—do not bounce off the bottom.',
      ],
      ar: [
        'وسّع المسافة بين القدمين قليلاً لمنح جسمك ثباتاً وتوازناً أعلى.',
        'تحكم في سرعة النزول وتجنب الارتداد السريع في أسفل الحركة.',
      ],
    },
  },
  {
    id: '1297',
    muscleGroup: 'chest',
    name: {
      en: 'Standing Chest Squeeze Press',
      ar: 'ضغط وعصر الصدر واقفاً',
    },
    gifUrl: `${BASE_URL}gifs/1297.gif`,
    summary: {
      en: 'An upright isometric pectoral finisher—press palms (or a single light dumbbell) firmly together to deeply activate chest fibers.',
      ar: 'تمرين ختامي رائع واقفاً عبر ضغط الكفين معاً (أو حمل دمبل خفيف بينهما) لتنشيط عميق لألياف الصدر دون إجهاد المفاصل.',
    },
    targetMuscles: {
      en: ['Sternal Pectorals', 'Clavicular Chest'],
      ar: ['عضلة الصدر الوسطى', 'أعلى الصدر'],
    },
    equipmentNote: {
      en: 'Bodyweight or 1 light dumbbell pressed between palms',
      ar: 'بوزن الجسم أو الإمساك بدمبل خفيف واحد بين الكفين',
    },
    steps: {
      en: [
        'Stand tall with soft knees and press your palms (or one light dumbbell vertically) together at chest height.',
        'Actively squeeze inward as if trying to crush the space between your hands.',
        'Slowly extend your hands 15–20 cm forward while maintaining constant inward chest tension, then return.',
        'Hold each contraction for 2 full seconds while breathing calmly.',
      ],
      ar: [
        'قف باستقامة واضغط كفيك بقوة ببعضهما (أو أمسك دمبل خفيفاً عمودياً بينهما) أمام منتصف الصدر.',
        'حافظ على ضغط داخلي مستمر لتشعر بانقباض واضح في عضلة الصدر.',
        'مدّ يديك للأمام ببطء مسافة قصيرة مع استمرار العصر، ثم عد نحو الصدر بتحكم.',
        'اثبت لثانيتين في كل تكرار مع تنفس هادئ ومنتظم.',
      ],
    },
    sets: 3,
    reps: { en: '12 slow reps', ar: '١٢ تكراراً بطيئاً' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Keep shoulders relaxed downward—do not shrug toward your neck.',
        'If holding a dumbbell, grip the top plate securely with both hands.',
      ],
      ar: [
        'أبقِ الكتفين منخفضين ومسترخيين بعيداً عن الرقبة طوال التمرين.',
        'عند استخدام دمبل خفيف، أمسك طرفه بإحكام بكلتا اليدين.',
      ],
    },
  },

  // ===================== BACK – الظهر =====================
  {
    id: '0293',
    muscleGroup: 'back',
    name: {
      en: 'Bent-Over Two-Arm Dumbbell Row',
      ar: 'سحب الدمبل باليدين مع الانحناء',
    },
    gifUrl: `${BASE_URL}gifs/0293.gif`,
    summary: {
      en: 'The cornerstone home back exercise—hinging at the hips and rowing two dumbbells builds thickness across your lats and mid-back.',
      ar: 'حجر الأساس لتقوية الظهر في المنزل؛ الانحناء المتزن وسحب الدمبل يبني قوة العضلة العريضة ووسط الظهر.',
    },
    targetMuscles: {
      en: ['Latissimus Dorsi', 'Rhomboids', 'Middle Trapezius'],
      ar: ['العضلة العريضة الظهرية', 'العضلات المعينية', 'وسط الترابيس'],
    },
    equipmentNote: {
      en: 'Pair of moderate dumbbells',
      ar: 'زوج من الدمبل بوزن متوسط',
    },
    steps: {
      en: [
        'Stand with feet hip-width apart, soften your knees, and hinge hips back until your torso is near 45°.',
        'Let the dumbbells hang straight beneath your shoulders with a flat, neutral spine.',
        'Drive both elbows back toward your hip pockets, squeezing your shoulder blades together at the top.',
        'Lower the dumbbells under full control over 2 seconds without rounding your back.',
      ],
      ar: [
        'قف بعرض الوركين، اثنِ الركبتين قليلاً وادفع الحوض للخلف بظهر مستقيم بزاوية ٤٥ درجة.',
        'دع الدمبل يتدلى عمودياً أسفل الكتفين مع إبقاء الرقبة على امتداد العمود الفقري.',
        'اسحب المرفقين للخلف باتجاه الخصر واضمم لوحي الكتف معاً في أعلى الحركة.',
        'أنزل الوزن ببطء خلال ثانيتين دون السماح بتحدب الظهر.',
      ],
    },
    sets: 3,
    reps: { en: '10–12 reps', ar: '١٠–١٢ تكراراً' },
    defaultRepsCount: 10,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Look at the floor ~1.5 meters ahead so your cervical spine stays neutral.',
        'If your lower back feels fatigued, stand up briefly, reset your core brace, and resume.',
      ],
      ar: [
        'وجّه نظرك للأرض أمامك بمتر ونصف للحفاظ على استقامة فقرات الرقبة.',
        'إذا شعرت بإجهاد أسفل الظهر، قف للحظة وأعد تثبيت عضلات البطن قبل المتابعة.',
      ],
    },
  },
  {
    id: '1329',
    muscleGroup: 'back',
    name: {
      en: 'Rotational-Grip Dumbbell Row',
      ar: 'سحب الدمبل بقبضة دورانية للظهر',
    },
    gifUrl: `${BASE_URL}gifs/1329.gif`,
    summary: {
      en: 'Rotating the palms subtly during the pull recruits the lower lats and teres major while keeping shoulder joints comfortable.',
      ar: 'التدوير السلس للقبضة أثناء السحب يفعّل ألياف الظهر السفلية والعلوية مع حركة مريحة وطبيعية لمفصل الكتف.',
    },
    targetMuscles: {
      en: ['Lower Lats', 'Upper Back', 'Biceps'],
      ar: ['أسفل العضلة العريضة', 'أعلى الظهر', 'البايسبس'],
    },
    equipmentNote: {
      en: 'Pair of dumbbells',
      ar: 'زوج من الدمبل',
    },
    steps: {
      en: [
        'Hinge forward from the hips with a braced core, holding dumbbells with palms facing backward at the bottom.',
        'As you row upward, smoothly rotate your wrists so palms face inward/upward near your ribs.',
        'Hold the peak contraction for 1 second, feeling the middle back engage.',
        'Reverse the rotation smoothly as you extend your arms downward.',
      ],
      ar: [
        'انحنِ للأمام من مفصل الحوض بظهر مستقيم وأمسك الدمبل والكفان متجهان للخلف.',
        'أثناء السحب للأعلى، أدر المعصمين بسلاسة ليتقابل الكفان قرب القفص الصدري.',
        'اثبت لثانية واحدة في القمة لاستشعار انقباض عضلات الظهر.',
        'أعد إنزال الذراعين بهدوء مع عكس الدوران بتحكم كامل.',
      ],
    },
    sets: 3,
    reps: { en: '10 reps', ar: '١٠ تكرارات' },
    defaultRepsCount: 10,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Avoid jerking your torso upward to lift heavier weights—keep torso angle constant.',
        'Breathe out on the pull and inhale on the lowering phase.',
      ],
      ar: [
        'تجنب أرجحة الجذع لرفع الوزن؛ حافظ على ثبات زاوية الظهر طوال المجموعة.',
        'أخرج الزفير مع السحب وخذ شهيقاً أثناء النزول.',
      ],
    },
  },
  {
    id: '0406',
    muscleGroup: 'back',
    name: {
      en: 'Standing Dumbbell Shrug',
      ar: 'رفع الأكتاف بالدمبل (الترابيس)',
    },
    gifUrl: `${BASE_URL}gifs/0406.gif`,
    summary: {
      en: 'Strengthens the upper trapezius and neck-supporting musculature to counteract desk posture and shoulder tension.',
      ar: 'يقوّي عضلة الترابيس العلوية الداعمة للرقبة والكتفين، وهو مثالي لموازنة آثار الجلوس الطويل.',
    },
    targetMuscles: {
      en: ['Upper Trapezius', 'Levator Scapulae', 'Grip Forearms'],
      ar: ['الترابيس العلوية', 'رافعة لوح الكتف', 'قبضة الساعد'],
    },
    equipmentNote: {
      en: 'Pair of moderate-to-heavy dumbbells',
      ar: 'زوج من الدمبل بوزن متوسط',
    },
    steps: {
      en: [
        'Stand tall with feet shoulder-width apart, holding dumbbells at your sides with arms fully straight.',
        'Elevate your shoulders straight up toward your ears without bending your elbows.',
        'Pause for 2 seconds at the top contraction.',
        'Lower your shoulders slowly back down, feeling a gentle stretch.',
      ],
      ar: [
        'قف باستقامة تامة حاملاً الدمبل بجانب الفخذين مع بقاء الذراعين مفرودتين.',
        'ارفع الكتفين عمودياً للأعلى باتجاه الأذنين دون ثني المرفقين.',
        'اثبت لمدة ثانيتين في أعلى نقطة انقباض.',
        'أنزل الكتفين ببطء وتحكم للشعور بتمدد مريح في العضلة.',
      ],
    },
    sets: 3,
    reps: { en: '12–15 reps', ar: '١٢–١٥ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Lift strictly straight up and down—never roll your shoulders in circles under load.',
        'Keep your chin tucked naturally rather than jutting your head forward.',
      ],
      ar: [
        'ارفع وأنزل عمودياً فقط، وتجنب تدوير الكتفين دائرياً أثناء حمل الأوزان.',
        'حافظ على الرأس متوازناً وتجنب دفع الذقن للأمام.',
      ],
    },
  },
  {
    id: '3664',
    muscleGroup: 'back',
    name: {
      en: 'Side Plank Dumbbell Rear Fly',
      ar: 'الرفرفة الخلفية بالدمبل من البلانك الجانبي',
    },
    gifUrl: `${BASE_URL}gifs/3664.gif`,
    summary: {
      en: 'Combines upper-back scapular retraction with deep lateral trunk stability using one light dumbbell.',
      ar: 'يجمع بين تقوية أعلى الظهر والكتف الخلفي مع تثبيت الجذع الجانبي باستخدام دمبل خفيف واحد.',
    },
    targetMuscles: {
      en: ['Upper Back & Rhomboids', 'Posterior Deltoid', 'Obliques'],
      ar: ['أعلى الظهر والمعينية', 'الكتف الخلفي', 'عضلات الخصر'],
    },
    equipmentNote: {
      en: '1 light dumbbell (can perform with bottom knee resting on mat)',
      ar: 'دمبل خفيف واحد (يمكن إسناد الركبة السفلية على البساط لتسهيل التوازن)',
    },
    steps: {
      en: [
        'Set up in a side plank (on forearm or palm; beginners rest bottom knee on the floor).',
        'Hold a light dumbbell in your top hand in front of your chest with a slight elbow bend.',
        'Sweep the dumbbell upward in a controlled arc until your arm points toward the ceiling.',
        'Lower slowly with control and switch sides halfway through.',
      ],
      ar: [
        'اتخذ وضعية البلانك الجانبي (ويمكن للمبتدئ وضع الركبة السفلية على الأرض لثبات ممتاز).',
        'أمسك دمبلاً خفيفاً باليد العلوية أمام الصدر مع انثناء طفيف في المرفق.',
        'ارفع الذراع في قوس متزن للأعلى حتى تتجه نحو السقف مع ضم لوح الكتف.',
        'أنزل ببطء وبدّل الجانب الآخر بعد إتمام التكرارات المطلوبة.',
      ],
    },
    sets: 2,
    reps: { en: '8 reps / side', ar: '٨ تكرارات لكل جانب' },
    defaultRepsCount: 8,
    restSeconds: 45,
    difficulty: 'moderate',
    safetyTips: {
      en: [
        'Use a very light dumbbell—precision and shoulder control matter far more than weight here.',
        'Keep your supporting shoulder stacked directly above your wrist or elbow.',
      ],
      ar: [
        'اختر وزناً خفيفاً جداً؛ الهدف هنا هو الدقة والتوازن وليس ثقل الوزن.',
        'تأكد من وجود الكتف السفلي عمودياً فوق المعصم أو المرفق تماماً.',
      ],
    },
  },

  // ===================== SHOULDERS – الأكتاف =====================
  {
    id: '0426',
    muscleGroup: 'shoulders',
    name: {
      en: 'Standing Dumbbell Overhead Press',
      ar: 'ضغط الأكتاف بالدمبل واقفاً',
    },
    gifUrl: `${BASE_URL}gifs/0426.gif`,
    summary: {
      en: 'Builds complete overhead shoulder strength and core stability without requiring an incline bench.',
      ar: 'يبني قوة متكاملة لعضلات الأكتاف وثبات الجذع واقفاً دون الحاجة لأي مقعد رياضي.',
    },
    targetMuscles: {
      en: ['Anterior Deltoids', 'Lateral Deltoids', 'Triceps & Core'],
      ar: ['الدالية الأمامية', 'الدالية الجانبية', 'الترايسبس والجذع'],
    },
    equipmentNote: {
      en: 'Pair of moderate dumbbells',
      ar: 'زوج من الدمبل بوزن متوسط',
    },
    steps: {
      en: [
        'Stand with feet hip-width apart, squeeze glutes lightly, and hold dumbbells at shoulder level.',
        'Keep elbows slightly forward (~30° inside the shoulder plane) for joint comfort.',
        'Press both dumbbells smoothly overhead until biceps frame your ears.',
        'Lower slowly back to shoulder height over 2 seconds.',
      ],
      ar: [
        'قف بقدمين بعرض الوركين، شد عضلات البطن والأرداف وأمسك الدمبل عند مستوى الكتفين.',
        'أبقِ المرفقين متقدمين قليلاً للأمام بزاوية ٣٠ درجة لحركة مريحة وآمنة للمفصل.',
        'ادفع الدمبل للأعلى بسلاسة حتى تقترب الذراعان من محاذاة الأذنين.',
        'أنزل الوزن بتحكم خلال ثانيتين إلى نقطة البداية.',
      ],
    },
    sets: 3,
    reps: { en: '10 reps', ar: '١٠ تكرارات' },
    defaultRepsCount: 10,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Avoid arching your lower back—brace your abs before every press.',
        'Do not clang the dumbbells together aggressively overhead.',
      ],
      ar: [
        'تجنب تقوس أسفل الظهر للخلف عبر شد عضلات البطن قبل كل دفعة.',
        'لا تصدم الدمبل ببعضهما في الأعلى وحافظ على مسار متوازٍ ومتزن.',
      ],
    },
  },
  {
    id: '0334',
    muscleGroup: 'shoulders',
    name: {
      en: 'Standing Dumbbell Lateral Raise',
      ar: 'الرفرفة الجانبية بالدمبل',
    },
    gifUrl: `${BASE_URL}gifs/0334.gif`,
    summary: {
      en: 'Directly isolates the medial deltoid cap to create balanced shoulder shape and healthy overhead mechanics.',
      ar: 'يستهدف الرأس الجانبي لعضلة الكتف مباشرة لمنح الأكتاف تناسقاً وقوة متوازنة.',
    },
    targetMuscles: {
      en: ['Lateral (Medial) Deltoids', 'Supraspinatus'],
      ar: ['الدالية الجانبية للكتف', 'عضلات الكفة المدورة'],
    },
    equipmentNote: {
      en: 'Pair of light dumbbells',
      ar: 'زوج من الدمبل الخفيف',
    },
    steps: {
      en: [
        'Stand tall holding light dumbbells at your sides with a soft 15° bend in your elbows.',
        'Raise your arms outward slightly forward in the scapular plane up to shoulder height.',
        'Pause briefly when arms are parallel to the floor, leading with your elbows.',
        'Lower slowly with resistance—do not let gravity drop the weights.',
      ],
      ar: [
        'قف باستقامة حاملاً أوزاناً خفيفة بجانبيك مع ثنية طفيفة وثابتة في المرفقين.',
        'ارفع الذراعين للجانبين مع ميل بسيط للأمام حتى مستوى الكتفين فقط.',
        'توقف للحظة عند توازي الذراعين مع الأرض بقيادة المرفقين.',
        'أنزل الأوزان ببطء ومقاومة دون تركها تسقط بفعل الجاذبية.',
      ],
    },
    sets: 3,
    reps: { en: '12 reps', ar: '١٢ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Stop at shoulder level—lifting higher shifts work away from delts into the neck.',
        'Keep wrists neutral and firm.',
      ],
      ar: [
        'توقف عند مستوى الكتفين؛ الرفع أعلى من ذلك ينقل الجهد إلى الرقبة.',
        'حافظ على استقامة المعصمين دون انثناء.',
      ],
    },
  },
  {
    id: '0310',
    muscleGroup: 'shoulders',
    name: {
      en: 'Standing Dumbbell Front Raise',
      ar: 'الرفرفة الأمامية بالدمبل',
    },
    gifUrl: `${BASE_URL}gifs/0310.gif`,
    summary: {
      en: 'Sculpts the front deltoid and upper clavicular chest fibers through smooth, zero-momentum elevation.',
      ar: 'يقوّي مقدمة الكتف والألياف العلوية للصدر بحركة أمامية هادئة خالية من الأرجحة.',
    },
    targetMuscles: {
      en: ['Anterior Deltoids', 'Upper Pectorals'],
      ar: ['الدالية الأمامية', 'أعلى الصدر'],
    },
    equipmentNote: {
      en: 'Pair of light dumbbells',
      ar: 'زوج من الدمبل الخفيف',
    },
    steps: {
      en: [
        'Hold light dumbbells in front of your thighs with palms facing down or inward.',
        'Keeping torso completely still, lift the dumbbells forward to shoulder height.',
        'Hold for a split second while keeping shoulders down away from your ears.',
        'Lower back to your thighs over a smooth 2-second count.',
      ],
      ar: [
        'أمسك زوجاً خفيفاً من الدمبل أمام الفخذين مع توجيه الكفين للأسفل أو للداخل.',
        'مع ثبات الجذع تماماً، ارفع الدمبل للأمام حتى مستوى الكتفين.',
        'اثبت للحظة مع إبقاء الكتفين منخفضين بعيداً عن الأذنين.',
        'أنزل الوزن بهدوء خلال ثانيتين دون أرجحة للظهر.',
      ],
    },
    sets: 3,
    reps: { en: '10–12 reps', ar: '١٠–١٢ تكراراً' },
    defaultRepsCount: 10,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Alternate left and right arms if you want even stricter core control.',
        'Never lean backward to hoist the weights.',
      ],
      ar: [
        'يمكنك الأداء بالتبادل بين اليد اليمنى واليسرى لمزيد من التحكم والثبات.',
        'لا تمل بجذعك للخلف لرفع الوزن.',
      ],
    },
  },
  {
    id: '0380',
    muscleGroup: 'shoulders',
    name: {
      en: 'Bent-Over Rear Delt Raise',
      ar: 'الرفرفة الخلفية للأكتاف مع الانحناء',
    },
    gifUrl: `${BASE_URL}gifs/0380.gif`,
    summary: {
      en: 'Essential for shoulder longevity and upright posture—strengthens the often-neglected posterior deltoids.',
      ar: 'تمرين جوهري لصحة مفصل الكتف واستقامة القوام عبر تقوية عضلة الكتف الخلفية.',
    },
    targetMuscles: {
      en: ['Posterior Deltoids', 'Rhomboids', 'Infraspinatus'],
      ar: ['الدالية الخلفية للكتف', 'العضلات المعينية', 'أعلى الظهر'],
    },
    equipmentNote: {
      en: 'Pair of light dumbbells',
      ar: 'زوج من الدمبل الخفيف',
    },
    steps: {
      en: [
        'Hinge hips back until your torso is nearly parallel to the floor with knees softly bent.',
        'Let light dumbbells hang beneath your chest with softly bent elbows.',
        'Sweep your arms wide out to the sides until elbows reach torso level.',
        'Lower slowly under control while maintaining your hip hinge.',
      ],
      ar: [
        'ادفع الحوض للخلف مع ثني بسيط للركبتين حتى يقترب الجذع من التوازي مع الأرض.',
        'دع الدمبل الخفيف يتدلى أسفل الصدر مع ثنية خفيفة في المرفقين.',
        'افتح الذراعين عريضاً للجانبين حتى يصل المرفقان لمستوى الظهر.',
        'أنزل ببطء وتحكم مع الحفاظ على استقامة الظهر.',
      ],
    },
    sets: 3,
    reps: { en: '12 reps', ar: '١٢ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Think about pushing the weights "wide toward the walls" rather than pinching traps.',
        'Keep neck neutral and gaze directed downward.',
      ],
      ar: [
        'ركز على إبعاد اليدين عريضاً للجانبين لتفعيل الكتف الخلفي بدلاً من الرقبة.',
        'أبقِ الرقبة مسترخية والنظر متجهاً للأسفل.',
      ],
    },
  },

  // ===================== ARMS – الذراعين =====================
  {
    id: '0294',
    muscleGroup: 'arms',
    name: {
      en: 'Standing Dumbbell Biceps Curl',
      ar: 'مرجحة البايسبس بالدمبل واقفاً',
    },
    gifUrl: `${BASE_URL}gifs/0294.gif`,
    summary: {
      en: 'Full-range supinated curls that train both heads of the biceps brachii with clean, swing-free form.',
      ar: 'التمرين الكلاسيكي لتقوية عضلة البايسبس بمدى حركي كامل وثبات تام دون أرجحة للجسم.',
    },
    targetMuscles: {
      en: ['Biceps Brachii (Short & Long Head)', 'Forearms'],
      ar: ['عضلة البايسبس (الرأس الطويل والقصير)', 'الساعد'],
    },
    equipmentNote: {
      en: 'Pair of light-to-moderate dumbbells',
      ar: 'زوج من الدمبل بوزن خفيف إلى متوسط',
    },
    steps: {
      en: [
        'Stand tall with elbows tucked comfortably against your ribs, palms facing forward.',
        'Curl both dumbbells upward in a smooth arc without letting elbows drift forward.',
        'Squeeze your biceps firmly at the top for 1 second.',
        'Lower all the way down over 2–3 seconds for a complete stretch.',
      ],
      ar: [
        'قف باستقامة وثبّت المرفقين بجانب القفص الصدري مع توجيه الكفين للأمام.',
        'ارفع الدمبل في قوس سلس للأعلى دون تحريك المرفقين للأمام.',
        'اضغط عضلة البايسبس لثانية واحدة في قمة الحركة.',
        'أنزل الذراعين بالكامل خلال ثانيتين للحصول على تمدد كامل وسليم.',
      ],
    },
    sets: 3,
    reps: { en: '10–12 reps', ar: '١٠–١٢ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Stand with your back lightly near a wall if you notice any hip swinging.',
        'Keep wrists straight rather than curling them inward.',
      ],
      ar: [
        'قف بالقرب من جدار خلفك إذا رغبت في ضمان عدم تمايل الظهر مطلقاً.',
        'أبقِ المعصمين مستقيمين طوال مسار الرفع والإنزال.',
      ],
    },
  },
  {
    id: '0313',
    muscleGroup: 'arms',
    name: {
      en: 'Standing Dumbbell Hammer Curl',
      ar: 'مرجحة المطرقة بالدمبل',
    },
    gifUrl: `${BASE_URL}gifs/0313.gif`,
    summary: {
      en: 'Neutral palms-in grip strengthens the brachialis and brachioradialis for balanced arm and grip strength.',
      ar: 'القبضة المحايدة المتقابلة تقوّي العضلة العضدية وعضلات الساعد وتمنح الذراع قوة متكاملة.',
    },
    targetMuscles: {
      en: ['Brachialis', 'Biceps Long Head', 'Brachioradialis'],
      ar: ['العضلة العضدية', 'الرأس الطويل للبايسبس', 'عضلات الساعد'],
    },
    equipmentNote: {
      en: 'Pair of dumbbells',
      ar: 'زوج من الدمبل',
    },
    steps: {
      en: [
        'Hold dumbbells at your sides with palms facing each other (neutral hammer grip).',
        'Curl one or both dumbbells toward your front shoulder while keeping thumbs pointing up.',
        'Pause briefly at the top without shrugging your shoulders.',
        'Lower slowly to full arm extension.',
      ],
      ar: [
        'أمسك الدمبل بجانبيك بحيث يتقابل الكفان (قبضة المطرقة المحايدة).',
        'ارفع الوزن باتجاه الكتف مع بقاء الإبهام متجهاً للأعلى وثبات المرفق.',
        'توقف للحظة في القمة دون رفع الكتفين.',
        'أنزل ببطء حتى تستقيم الذراع بالكامل.',
      ],
    },
    sets: 3,
    reps: { en: '12 reps', ar: '١٢ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Grip firmly through your middle and ring fingers to protect the elbow tendons.',
        'Maintain steady breathing throughout.',
      ],
      ar: [
        'أحكم القبضة بتوازن لحماية أوتار المرفق والساعد.',
        'تنفس بانتظام ولا تحبس أنفاسك أثناء التكرارات.',
      ],
    },
  },
  {
    id: '0430',
    muscleGroup: 'arms',
    name: {
      en: 'Standing Overhead Triceps Extension',
      ar: 'تمديد الترايسبس بالدمبل فوق الرأس',
    },
    gifUrl: `${BASE_URL}gifs/0430.gif`,
    summary: {
      en: 'Holding a single dumbbell overhead stretches and strengthens the long head of the triceps—the largest muscle of the arm.',
      ar: 'رفع دمبل واحد خلف الرأس يمنح الرأس الطويل لعضلة الترايسبس تمدداً مثالياً وبناءً متناسقاً.',
    },
    targetMuscles: {
      en: ['Triceps Long Head', 'Medial & Lateral Triceps'],
      ar: ['الرأس الطويل للترايسبس', 'الرأس الجانبي والأوسط للترايسبس'],
    },
    equipmentNote: {
      en: '1 moderate dumbbell held with both hands',
      ar: 'دمبل واحد متوسط الوزن يُمسك بكلتا اليدين',
    },
    steps: {
      en: [
        'Stand in a split or hip-width stance and cup the top plate of one dumbbell overhead with both hands.',
        'Point your elbows forward-and-up while bracing your abs so your ribs stay down.',
        'Lower the dumbbell slowly behind your head by bending only at the elbows.',
        'Extend forearms smoothly back overhead to squeeze the triceps.',
      ],
      ar: [
        'قف بتوازن وأمسك القرص العلوي لدمبل واحد بكلتا يديك فوق الرأس بأمان.',
        'وجّه المرفقين للأمام وللأعلى مع شد عضلات البطن لمنع تقوس الظهر.',
        'أنزل الدمبل ببطء خلف الرأس بثني مفصل المرفق فقط.',
        'افرد الذراعين للأعلى بسلاسة لعصر عضلة الترايسبس.',
      ],
    },
    sets: 3,
    reps: { en: '10–12 reps', ar: '١٠–١٢ تكراراً' },
    defaultRepsCount: 10,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Always verify your diamond-hand grip under the top plate is secure before lifting overhead.',
        'Stagger one foot slightly behind you for effortless lower-back stability.',
      ],
      ar: [
        'تأكد دائماً من إحكام قبضة اليدين أسفل قرص الدمبل قبل رفعه فوق الرأس.',
        'يمكنك تقديم قدم خطوة بسيطة للأمام لزيادة ثبات أسفل الظهر.',
      ],
    },
  },
  {
    id: '0420',
    muscleGroup: 'arms',
    name: {
      en: 'Standing Dumbbell Triceps Kickback',
      ar: 'رفس الترايسبس للخلف بالدمبل واقفاً',
    },
    gifUrl: `${BASE_URL}gifs/0420.gif`,
    summary: {
      en: 'Locks the upper arms parallel to a hinged torso to achieve peak shortened contraction of the triceps.',
      ar: 'يركز على أقصى انقباض لعضلة الترايسبس الخلفية مع تثبيت أعلى الذراع بمحاذاة الجذع المنحني.',
    },
    targetMuscles: {
      en: ['Triceps Lateral & Medial Heads', 'Rear Deltoid'],
      ar: ['الترايسبس الجانبية والوسطى', 'الكتف الخلفي المثبت'],
    },
    equipmentNote: {
      en: 'Pair of light dumbbells',
      ar: 'زوج من الدمبل الخفيف',
    },
    steps: {
      en: [
        'Hinge forward ~45° from your hips with bent knees and lift elbows high beside your ribs.',
        'Keeping your upper arms completely frozen in place, extend forearms straight back.',
        'Pause for 1 full second when your arms are straight behind you.',
        'Return forearms slowly to 90° without dropping your elbows.',
      ],
      ar: [
        'انحنِ للأمام بزاوية ٤٥ درجة بظهر مستقيم وارفع المرفقين بمحاذاة الجذع.',
        'ثبّت أعلى الذراع في مكانه تماماً، وافرد الساعدين للخلف باستقامة.',
        'اثبت لثانية كاملة عند استقامة الذراعين لاستشعار عمل الترايسبس.',
        'أعد الساعدين ببطء لزاوية ٩٠ درجة دون خفض المرفقين.',
      ],
    },
    sets: 3,
    reps: { en: '12 reps', ar: '١٢ تكراراً' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Light dumbbells shine here—swinging heavy weights turns it into a shoulder swing.',
        'Keep chest proud and spine long.',
      ],
      ar: [
        'الوزن الخفيف هو سر نجاح هذا التمرين؛ الأوزان الثقيلة تسبب أرجحة غير مرغوبة.',
        'أبقِ الصدر مرفوعاً والعمود الفقري مستقيماً.',
      ],
    },
  },

  // ===================== LEGS – الأرجل =====================
  {
    id: '1760',
    muscleGroup: 'legs',
    name: {
      en: 'Dumbbell Goblet Squat',
      ar: 'سكوات الكأس بالدمبل',
    },
    gifUrl: `${BASE_URL}gifs/1760.gif`,
    summary: {
      en: 'Holding one dumbbell at your chest naturally counterbalances your hips, making deep, upright squats intuitive for beginners.',
      ar: 'الإمساك بدمبل واحد أمام الصدر يمنح توازناً طبيعياً رائعاً يسهّل أداء السكوات بظهر مستقيم وعمق آمن للمبتدئين.',
    },
    targetMuscles: {
      en: ['Quadriceps', 'Gluteus Maximus', 'Core'],
      ar: ['عضلات الفخذ الأمامية', 'الأرداف', 'عضلات الجذع'],
    },
    equipmentNote: {
      en: '1 moderate-to-heavy dumbbell cupped at chest',
      ar: 'دمبل واحد يُحمل عمودياً أمام الصدر',
    },
    steps: {
      en: [
        'Hold one dumbbell vertically close against your sternum and set feet slightly wider than hips, toes turned out ~15°.',
        'Inhale, brace your core, and sit your hips down between your heels while keeping chest tall.',
        'Descend until thighs are parallel to the floor (or comfortable depth with flat heels).',
        'Drive firmly through your whole foot to stand tall.',
      ],
      ar: [
        'أمسك دمبلاً واحداً عمودياً قرب الصدر وقف باتساع يفوق الوركين قليلاً مع توجيه الأصابع للخارج بدرجة بسيطة.',
        'خذ شهيقاً وانزل بالحوض للأسفل بهدوء مع بقاء الصدر مرفوعاً والمرفقين للداخل.',
        'انزل حتى يوازي الفخذان الأرض (أو للعمق المريح مع ثبات الكعبين تماماً).',
        'ادفع الأرض بكامل القدم للوقوف بقوة وثبات.',
      ],
    },
    sets: 3,
    reps: { en: '10–12 reps', ar: '١٠–١٢ تكراراً' },
    defaultRepsCount: 10,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Keep the dumbbell glued close to your chest—holding it far forward strains the back.',
        'Never let knees cave inward on the way up.',
      ],
      ar: [
        'أبقِ الدمبل قريباً جداً من الصدر لعدم إجهاد الظهر.',
        'احرص على عدم ميل الركبتين للداخل أثناء الصعود.',
      ],
    },
  },
  {
    id: '0336',
    muscleGroup: 'legs',
    name: {
      en: 'Dumbbell Forward Lunge',
      ar: 'طعن الأرجل بالدمبل',
    },
    gifUrl: `${BASE_URL}gifs/0336.gif`,
    summary: {
      en: 'Develops single-leg balance, hip stability, and symmetrical leg strength in compact home spaces.',
      ar: 'يطوّر التوازن الحركي وقوة كل ساق على حدة في مساحة منزلية صغيرة دون أي معدات إضافية.',
    },
    targetMuscles: {
      en: ['Quadriceps', 'Glutes', 'Hamstrings & Balance'],
      ar: ['الفخذ الأمامي', 'الأرداف', 'الفخذ الخلفي والتوازن'],
    },
    equipmentNote: {
      en: 'Pair of light-to-moderate dumbbells (or bodyweight)',
      ar: 'زوج من الدمبل الخفيف أو المتوسط (أو بوزن الجسم)',
    },
    steps: {
      en: [
        'Stand tall holding dumbbells at your sides, looking straight ahead.',
        'Step one foot forward (hip-width apart, like standing on train tracks rather than a tightrope).',
        'Lower your back knee smoothly toward the floor until both knees form ~90° angles.',
        'Push through your front heel to step cleanly back to standing, then alternate legs.',
      ],
      ar: [
        'قف باستقامة حاملاً الدمبل بجانبيك مع النظر للأمام.',
        'اخطُ بقدم واحدة للأمام مع الحفاظ على عرض الوركين لضمان التوازن.',
        'انزل بالركبة الخلفية بهدوء باتجاه الأرض حتى تتشكل زاوية تقارب ٩٠ درجة في الركبتين.',
        'ادفع بكعب القدم الأمامية للعودة لوضع البداية، ثم بدّل الساق الأخرى.',
      ],
    },
    sets: 3,
    reps: { en: '8 reps / leg', ar: '٨ تكرارات لكل ساق' },
    defaultRepsCount: 8,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Tip: Stepping backward (reverse lunge) is an equally effective knee-friendly variation.',
        'Do not slam your back knee onto hard flooring—hover 2–3 cm above.',
      ],
      ar: [
        'نصيحة: يمكنك أيضاً الخطو للخلف كبديل مريح جداً للركبتين بنفس الفاعلية.',
        'توقف قبل ملامسة الركبة الخلفية للأرض الصلبة بسنتيمترات قليلة.',
      ],
    },
  },
  {
    id: '1459',
    muscleGroup: 'legs',
    name: {
      en: 'Dumbbell Romanian Deadlift',
      ar: 'الرفعة الرومانية بالدمبل',
    },
    gifUrl: `${BASE_URL}gifs/1459.gif`,
    summary: {
      en: 'Teaches pure hip-hinge mechanics to strengthen hamstrings, glutes, and the entire posterior chain safely.',
      ar: 'تمرين محوري لتقوية عضلات الفخذ الخلفية والأرداف عبر إتقان حركة مفصل الورك بظهر مستقيم.',
    },
    targetMuscles: {
      en: ['Hamstrings', 'Gluteus Maximus', 'Lower Back Stabilizers'],
      ar: ['عضلات الفخذ الخلفية', 'الأرداف', 'مثبتات أسفل الظهر'],
    },
    equipmentNote: {
      en: 'Pair of moderate dumbbells',
      ar: 'زوج من الدمبل بوزن متوسط',
    },
    steps: {
      en: [
        'Stand with feet hip-width apart, soft knee bend (15°), dumbbells resting against the front of your thighs.',
        'Push your hips straight backward as if closing a car door behind you while shaving the dumbbells down your shins.',
        'Stop near mid-shin as soon as you feel a clean hamstring stretch—before your spine rounds.',
        'Drive your hips forward to stand tall.',
      ],
      ar: [
        'قف بعرض الوركين مع ثنية طفيفة وثابتة في الركبتين والدمبل ملامس لمقدمة الفخذين.',
        'ادفع الحوض للخلف أفقياً مع تمرير الدمبل بمحاذاة الساقين وظهرك مستقيم تماماً.',
        'توقف عند منتصف الساق فور شعورك بتمدد واضح في الفخذ الخلفي وقبل أي انحناء بالظهر.',
        'ادفع الحوض للأمام للوقوف باستقامة دون مبالغة في إرجاع الظهر للخلف.',
      ],
    },
    sets: 3,
    reps: { en: '10 reps', ar: '١٠ تكرارات' },
    defaultRepsCount: 10,
    restSeconds: 60,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Keep the dumbbells skimming right along your legs—never let them drift forward.',
        'Think "hips back and forward," not "bending down from the waist."',
      ],
      ar: [
        'أبقِ الدمبل ملاصقاً تقريباً للساقين ولا تدعه يبتعد للأمام.',
        'الحركة تأتي من دفع الحوض للخلف والأمام، وليس من ثني الخصر.',
      ],
    },
  },
  {
    id: '0417',
    muscleGroup: 'legs',
    name: {
      en: 'Standing Dumbbell Calf Raise',
      ar: 'رفع السمانة بالدمبل واقفاً',
    },
    gifUrl: `${BASE_URL}gifs/0417.gif`,
    summary: {
      en: 'Strengthens the gastrocnemius, soleus, and ankle stabilizers right on flat flooring.',
      ar: 'يقوّي عضلات السمانة ومفصل الكاحل واقفاً على أرضية الغرفة المستوية بكل بساطة.',
    },
    targetMuscles: {
      en: ['Gastrocnemius', 'Soleus', 'Ankle Stabilizers'],
      ar: ['عضلة السمانة الكبرى', 'النعلية', 'مثبتات الكاحل'],
    },
    equipmentNote: {
      en: 'Pair of dumbbells on flat floor (or 1 hand on wall for balance)',
      ar: 'زوج من الدمبل على الأرض المستوية (أو دمبل واحد مع الاستناد لجدار)',
    },
    steps: {
      en: [
        'Stand tall on flat ground with feet hip-width apart, holding dumbbells at your sides.',
        'Rise smoothly onto the balls of your feet, pressing mostly through your big and second toes.',
        'Hold the peak tiptoe contraction for 2 full seconds.',
        'Lower heels slowly back to the floor with control.',
      ],
      ar: [
        'قف باستقامة على الأرض بقدمين بعرض الوركين حاملاً الدمبل بجانبيك.',
        'ارتفع بسلاسة على مشط القدمين مع التركيز على الضغط بإصبع القدم الكبير.',
        'اثبت في أعلى نقطة لمدة ثانيتين كاملتين.',
        'أنزل الكعبين ببطء وتحكم إلى الأرض.',
      ],
    },
    sets: 3,
    reps: { en: '15 reps', ar: '١٥ تكراراً' },
    defaultRepsCount: 15,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Pause 2 seconds at the top of every rep so calves work through muscular tension, not Achilles bounce.',
        'Touch a wall lightly with two fingers if balance wavers.',
      ],
      ar: [
        'الثبات لثانيتين في الأعلى يضمن تفعيل العضلة بدلاً من الاعتماد على ارتداد الوتر.',
        'يمكنك ملامسة الجدار بيد واحدة إذا احتجت لتوازن إضافي.',
      ],
    },
  },

  // ===================== CORE – الجذع =====================
  {
    id: '0407',
    muscleGroup: 'core',
    name: {
      en: 'Standing Dumbbell Side Bend',
      ar: 'الانحناء الجانبي بالدمبل للخصر',
    },
    gifUrl: `${BASE_URL}gifs/0407.gif`,
    summary: {
      en: 'Holding a single dumbbell on one side challenges lateral core stability and strengthens the obliques.',
      ar: 'حمل دمبل واحد في جانب واحد يفعّل عضلات الخصر المائلة ويعزز الثبات الجانبي للعمود الفقري.',
    },
    targetMuscles: {
      en: ['External & Internal Obliques', 'Quadratus Lumborum'],
      ar: ['عضلات الخصر المائلة الخارجية والداخلية', 'مثبتات الجذع'],
    },
    equipmentNote: {
      en: '1 moderate dumbbell (one side at a time)',
      ar: 'دمبل واحد فقط في يد واحدة (ثم التبديل للجانب الآخر)',
    },
    steps: {
      en: [
        'Hold ONE dumbbell in your right hand only (holding two cancels out the load!) and place your left hand lightly behind your head or hip.',
        'Slide the dumbbell gently down the side of your right thigh a few inches without twisting forward.',
        'Contract your left waist muscles to pull your torso cleanly back to vertical.',
        'Complete all reps on one side, then switch the dumbbell to your other hand.',
      ],
      ar: [
        'أمسك دمبلاً واحداً فقط في يد واحدة (حمل دمبلين يلغي المقاومة!) وضع اليد الأخرى على الخصر أو خلف الرأس.',
        'مل بجذعك جانبياً بهدوء لمسافة قصيرة دون أي التفاف للأمام أو الخلف.',
        'استخدم عضلات الخصر في الجهة المقابلة لإعادة الجذع لوضعية الاستقامة العمودية.',
        'أكمل التكرارات في جهة واحدة ثم انقل الدمبل لليد الأخرى.',
      ],
    },
    sets: 3,
    reps: { en: '12 reps / side', ar: '١٢ تكراراً لكل جانب' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Imagine moving strictly between two panes of glass—no leaning forward.',
        'Keep range compact and controlled rather than bending excessively deep.',
      ],
      ar: [
        'تخيل أنك تتحرك بين لوحين زجاجيين دون ميلان للأمام أو الخلف.',
        'اجعل المدى الحركي معتدلاً ومتحكماً به دون مبالغة في الانحناء.',
      ],
    },
  },
  {
    id: '0687',
    muscleGroup: 'core',
    name: {
      en: 'Seated Russian Twist',
      ar: 'التفاف الجذع الروسي الجالس',
    },
    gifUrl: `${BASE_URL}gifs/0687.gif`,
    summary: {
      en: 'Builds rotational abdominal endurance—keep heels grounded on the floor for beginner lower-back support, holding one optional light dumbbell.',
      ar: 'يقوّي العضلات الدورانية للبطن والخصر؛ أبقِ الكعبين على الأرض لدعم الظهر، مع إمكانية حمل دمبل خفيف أمام الصدر.',
    },
    targetMuscles: {
      en: ['Obliques', 'Rectus Abdominis', 'Hip Flexors'],
      ar: ['عضلات الخصر المائلة', 'عضلة البطن المستقيمة', 'مثبتات الحوض'],
    },
    equipmentNote: {
      en: 'Bodyweight or 1 light dumbbell held close to chest',
      ar: 'بوزن الجسم أو الإمساك بدمبل خفيف واحد قرب الصدر',
    },
    steps: {
      en: [
        'Sit on a mat with knees bent and heels resting lightly on the floor; lean torso back ~35° with a tall, proud chest.',
        'Clasp hands together (or hold 1 light dumbbell close to your sternum).',
        'Rotate your ribcage and shoulders smoothly to the right, then to the left—don’t just swing your arms.',
        'Exhale softly on each side rotation.',
      ],
      ar: [
        'اجلس على البساط مع ثني الركبتين وإسناد الكعبين على الأرض، وأمل الجذع للخلف قليلاً بصدر مرفوع وظهر مستقيم.',
        'اشبك يديك أمام الصدر (أو أمسك دمبلاً خفيفاً قريباً من صدرك).',
        'لفّ القفص الصدري والكتفين بهدوء لليمين ثم لليسار بدلاً من تحريك الذراعين فقط.',
        'أخرج زفيراً خفيفاً مع كل التفاف جانبي.',
      ],
    },
    sets: 3,
    reps: { en: '16 alternating twists', ar: '١٦ التفافاً تبادلياً' },
    defaultRepsCount: 16,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Keep your heels planted on the mat—lifting feet is unnecessary for beginners and can tire hip flexors.',
        'Stay tall through the crown of your head; never slouch into your lumbar spine.',
      ],
      ar: [
        'إبقاء الكعبين على الأرض أكثر أماناً وراحة لأسفل الظهر للمبتدئين.',
        'حافظ على استطالة العمود الفقري وتجنب تحدب أسفل الظهر.',
      ],
    },
  },
  {
    id: '0276',
    muscleGroup: 'core',
    name: {
      en: 'Controlled Floor Dead Bug',
      ar: 'تمرين التثبيت العكسي الأرضي (Dead Bug)',
    },
    gifUrl: `${BASE_URL}gifs/0276.gif`,
    summary: {
      en: 'Physical-therapist favorite core exercise—trains deep abdominal bracing while protecting your spine flat against the mat.',
      ar: 'من أرقى وأأمن تمارين الجذع طبياً؛ يعلّم تثبيت البطن العميق مع إبقاء أسفل الظهر مدعوماً بالكامل على الأرض.',
    },
    targetMuscles: {
      en: ['Transverse Abdominis', 'Lower Abs', 'Core Coordination'],
      ar: ['عضلة البطن المستعرضة العميقة', 'أسفل البطن', 'التوافق العصبي العضلي'],
    },
    equipmentNote: {
      en: 'Bodyweight on mat (optional light dumbbells in hands)',
      ar: 'وزن الجسم على البساط (أو أوزان خفيفة جداً باليدين)',
    },
    steps: {
      en: [
        'Lie flat on your back with arms reaching straight toward the ceiling and knees bent at 90° tabletop.',
        'Gently press your lower back flat into the mat so no gap forms underneath.',
        'Slowly extend your right arm behind you and left leg forward simultaneously while exhaling.',
        'Return to center and repeat on the opposite pair.',
      ],
      ar: [
        'استلقِ على ظهرك وارفع الذراعين عمودياً نحو السقف مع رفع الركبتين بزاوية ٩٠ درجة.',
        'اضغط أسفل ظهرك برفق على البساط بحيث لا يترك فراغاً تحته.',
        'مدّ الذراع اليمنى للخلف والساق اليسرى للأمام ببطء وتزامن مع إخراج الزفير.',
        'عد للمنتصف بهدوء وكرر بالذراع اليسرى والساق اليمنى.',
      ],
    },
    sets: 3,
    reps: { en: '12 alternating reps', ar: '١٢ تكراراً تبادلياً' },
    defaultRepsCount: 12,
    restSeconds: 45,
    difficulty: 'beginner',
    safetyTips: {
      en: [
        'Only lower your leg as far as you can keep your lower back sealed onto the mat.',
        'Move slowly—3 seconds out, 2 seconds back.',
      ],
      ar: [
        'أنزل الساق للمستوى الذي يسمح لك بالحفاظ على التصاق أسفل الظهر بالأرض تماماً.',
        'الأداء البطيء والمتحكم به هو سر فاعلية التمرين.',
      ],
    },
  },
  {
    id: '0464',
    muscleGroup: 'core',
    name: {
      en: 'Forearm Plank with Reach Twist',
      ar: 'بلانك الساعد مع الالتفاف المتزن',
    },
    gifUrl: `${BASE_URL}gifs/0464.gif`,
    summary: {
      en: 'Elevates the classic forearm plank with controlled thoracic rotation to sculpt total-trunk endurance.',
      ar: 'يطوّر تمرين البلانك الكلاسيكي بحركة التفاف محسوبة لتقوية كامل حزام الجذع والكتفين.',
    },
    targetMuscles: {
      en: ['Full Anterior Core', 'Obliques', 'Shoulder Girdle'],
      ar: ['كامل جدار البطن الأمامي', 'الخصر', 'حزام الكتف'],
    },
    equipmentNote: {
      en: 'Bodyweight on floor/mat',
      ar: 'وزن الجسم على البساط',
    },
    steps: {
      en: [
        'Start in a forearm plank with elbows directly under shoulders and feet slightly wider than hips.',
        'Pivot smoothly onto the sides of your feet and reach one arm upward toward the ceiling.',
        'Pause for 1 second in a clean T-line, then return forearm to the mat with zero hip sag.',
        'Alternate smoothly to the other side (or hold a steady forearm plank if preferred).',
      ],
      ar: [
        'ابدأ في وضعية البلانك على الساعدين مع وجود المرفقين أسفل الكتفين مباشرة والقدمين باتساع مريح.',
        'أدر جسمك بانسيابية وارفع ذراعاً واحدة نحو السقف في خط مستقيم.',
        'اثبت لثانية واحدة بتوازن، ثم أعد الساعد للأرض دون هبوط الحوض.',
        'بدّل للجانب الآخر بهدوء (أو اثبت في وضع البلانك الثابت كبداية ممتازة).',
      ],
    },
    sets: 3,
    reps: { en: '10 slow reaches', ar: '١٠ تكرارات متزنة' },
    defaultRepsCount: 10,
    restSeconds: 45,
    difficulty: 'moderate',
    safetyTips: {
      en: [
        'Beginners can hold a steady 30-second forearm plank or drop knees lightly to the mat.',
        'Push the floor away through your forearms so shoulders stay strong.',
      ],
      ar: [
        'يمكن للمبتدئ الاكتفاء بالثبات في وضع البلانك لمدة ٣٠ ثانية مع الحفاظ على استقامة الظهر.',
        'ادفع الأرض بساعديك بنشاط ليبقى أعلى الظهر قوياً ومدعوماً.',
      ],
    },
  },
];

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first-workout',
    title: { en: 'First Session', ar: 'الانطلاقة الأولى' },
    description: {
      en: 'Completed your very first home dumbbell session.',
      ar: 'إتمام أول حصة تدريبية منزلية بالدمبل بنجاح.',
    },
    targetValue: 1,
    metric: 'workouts',
  },
  {
    id: 'streak-3',
    title: { en: '3-Day Rhythm', ar: 'إيقاع ٣ أيام' },
    description: {
      en: 'Maintained 3 consecutive scheduled training days.',
      ar: 'الالتزام بثلاثة أيام تدريب متتالية بثبات وانضباط.',
    },
    targetValue: 3,
    metric: 'streak',
  },
  {
    id: 'streak-7',
    title: { en: '7-Day Discipline', ar: 'انضباط الأسبوع الكامل' },
    description: {
      en: 'Sustained a full 7-day active training streak.',
      ar: 'تحقيق سلسلة استمرارية تمتد لسبعة أيام كاملة.',
    },
    targetValue: 7,
    metric: 'streak',
  },
  {
    id: 'workouts-10',
    title: { en: '10 Sessions Milestone', ar: 'عشر حصص متقنة' },
    description: {
      en: 'Logged 10 complete home dumbbell workouts.',
      ar: 'إنجاز ١٠ حصص تدريبية كاملة بأداء سليم.',
    },
    targetValue: 10,
    metric: 'workouts',
  },
  {
    id: 'consistency',
    title: { en: 'Quiet Consistency', ar: 'وسام الاستمرارية' },
    description: {
      en: 'Reached 100% of your weekly workout target.',
      ar: 'إتمام ١٠٠٪ من خطة التمارين الأسبوعية المحددة.',
    },
    targetValue: 100,
    metric: 'weekly_consistency',
  },
];

export const MOTIVATIONAL_QUOTES: BilingualText[] = [
  {
    en: 'Strength built quietly at home, twenty-five minutes at a time, compounds for decades.',
    ar: 'القوة التي تبنيها بهدوء في منزلك، خمساً وعشرين دقيقة كل يوم، تتراكم أثرها لسنوات طويلة.',
  },
  {
    en: 'Technique comes before weight. A controlled repetition with modest dumbbells outlasts ego.',
    ar: 'إتقان الأداء يسبق ثقل الوزن دائماً؛ تكرار واحد متزن يفوق عشرة تكرارات متسرعة.',
  },
  {
    en: 'Consistency is not intensity—it is keeping the appointment you made with yourself today.',
    ar: 'الاستمرارية ليست في الإرهاق، بل في الوفاء بالموعد البسيط الذي قطعته لنفسك اليوم.',
  },
  {
    en: 'Recovery days are part of the architecture. Muscles adapt when given calm space to rebuild.',
    ar: 'أيام الاستشفاء جزء أصيل من الخطة؛ فالعضلات تُبنى وتتطور حين نمنحها قسطها من الراحة.',
  },
  {
    en: 'Two dumbbells and two square meters of floor are enough to transform posture, energy, and clarity.',
    ar: 'زوج من الدمبل ومساحة صغيرة في غرفتك كافيان لصناعة فارق حقيقي في طاقتك وقوامك وصفاء ذهنك.',
  },
];

export const COMPLETION_MESSAGES: BilingualText[] = [
  {
    en: 'Measured effort, clean form, session logged. Hydrate well and let your body adapt.',
    ar: 'جهد موزون وأداء متقن. اشرب كمية كافية من الماء وامنح عضلاتك وقتاً هادئاً للاستشفاء.',
  },
  {
    en: 'Another brick laid in your personal habit. Small disciplined sessions always win.',
    ar: 'لبنة جديدة تضاف إلى عادتك الصحية؛ الخطوات المنتظمة الهادئة تصنع دائماً الفارق الأكبر.',
  },
  {
    en: 'Well executed. Your posture, joints, and energy thank you for showing up today.',
    ar: 'أحسنت الأداء اليوم. قوامك وطاقتك وصحتك تشكرك على هذا الالتزام الجميل.',
  },
];
