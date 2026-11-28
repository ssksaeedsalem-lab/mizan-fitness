import type { Language } from '../types';

export const UI_STRINGS = {
  appName: { en: 'MIZAN', ar: 'ميزان' },
  appSubtitle: { en: 'Home Dumbbell Studio', ar: 'استوديو الدمبل المنزلي' },

  nav: {
    dashboard: { en: 'Studio', ar: 'الرئيسية' },
    workout: { en: 'Workout', ar: 'التمرين' },
    progress: { en: 'Progress', ar: 'التقدم' },
    schedule: { en: 'Schedule', ar: 'الجدول' },
    settings: { en: 'Profile', ar: 'الإعدادات' },
  },

  greeting: {
    morning: { en: 'Good morning', ar: 'صباح الخير' },
    afternoon: { en: 'Good afternoon', ar: 'مساء النور' },
    evening: { en: 'Good evening', ar: 'مساء الخير' },
    welcomeSubtitle: {
      en: 'Your home dumbbell space is ready—focus on smooth form and steady breathing.',
      ar: 'مساحتك المنزلية جاهزة للتمرين — ركّز على جودة الحركة وتنفس بهدوء.',
    },
  },

  dashboard: {
    todaysWorkout: { en: "Today's Workout", ar: 'تمرين اليوم' },
    targetMuscle: { en: "Today's Target Muscle", ar: 'العضلة المستهدفة اليوم' },
    restDayTitle: { en: 'Scheduled Recovery Day', ar: 'يوم استشفاء وراحة' },
    restDayDesc: {
      en: 'Today is set aside for muscle recovery and mobility. You can still explore any muscle on the anatomy model or start a light session.',
      ar: 'اليوم مخصص لاستشفاء العضلات وتجديد النشاط. يمكنك استكشاف أي عضلة على المجسم التشريحي أو بدء حصة خفيفة متى شئت.',
    },
    startWorkout: { en: 'Start Workout', ar: 'ابدأ تمرين اليوم' },
    continueWorkout: { en: 'Resume Session', ar: 'متابعة الجلسة' },
    completedToday: { en: 'Completed Today', ar: 'مكتمل اليوم' },
    repeatWorkout: { en: 'Train Again', ar: 'إعادة التمرين' },
    quickAccess: { en: 'Open Workout Plan', ar: 'عرض تفاصيل التمرين' },
    streakTitle: { en: 'Active Streak', ar: 'سلسلة الالتزام' },
    daysUnit: { en: 'days', ar: 'أيام' },
    daySingular: { en: 'day', ar: 'يوم' },
    weeklyProgress: { en: 'Weekly Rhythm', ar: 'الإنجاز الأسبوعي' },
    sessionsCompleted: { en: 'sessions completed', ar: 'حصص مكتملة' },
    dailyReflection: { en: 'Daily Note', ar: 'إضاءة اليوم' },
    achievementsPreview: { en: 'Milestones', ar: 'الأوسمة والإنجازات' },
    viewAll: { en: 'View All', ar: 'عرض الكل' },
    exercisesCount: { en: 'exercises', ar: 'تمارين' },
    minutesEst: { en: 'min', ar: 'دقيقة' },
    kcalUnit: { en: 'kcal', ar: 'سعرة' },
    estBurn: { en: 'Est. Burn', ar: 'الحرق التقديري' },
    dumbbellsOnly: { en: 'Dumbbells & Floor Only', ar: 'دمبل وتمارين أرضية فقط' },
  },

  anatomy: {
    sectionLabel: { en: 'Interactive Human Anatomy', ar: 'التشريح العضلي التفاعلي' },
    sectionHint: {
      en: 'Select any muscle region directly on the figure to inspect targeted dumbbell movements.',
      ar: 'اضغط مباشرة على أي مجموعة عضلية في المجسم لاستعراض تمارينها المنزلية.',
    },
    frontView: { en: 'Anterior · Front', ar: 'الأمام' },
    backView: { en: 'Posterior · Back', ar: 'الخلف' },
    maleBody: { en: 'Athletic A', ar: 'نموذج أ' },
    femaleBody: { en: 'Athletic B', ar: 'نموذج ب' },
    todaysTargetLegend: { en: "Today's Target", ar: 'مستهدف اليوم' },
    selectedLegend: { en: 'Selected Focus', ar: 'العضلة المحددة' },
    otherLegend: { en: 'Click to Explore', ar: 'متاح للاستكشاف' },
    openMuscleWorkout: { en: 'Open Muscle Session', ar: 'فتح تمارين العضلة' },
    startMuscleSession: { en: 'Start This Session', ar: 'ابدأ تمرين هذه العضلة' },
    anatomicalFocus: { en: 'Anatomical Focus', ar: 'التركيز التشريحي' },
    coachingCue: { en: 'Form Cue', ar: 'نصيحة الأداء' },
  },

  workout: {
    sectionTitle: { en: 'Daily Dumbbell Session', ar: 'خطة التمرين بالدمبل' },
    selectedMuscleLabel: { en: 'Focused Muscle Group', ar: 'المجموعة العضلية المختارة' },
    switchToToday: { en: "Back to Today's Target", ar: 'العودة لعضلة اليوم' },
    sets: { en: 'Sets', ar: 'مجموعات' },
    reps: { en: 'Reps', ar: 'التكرارات' },
    rest: { en: 'Rest', ar: 'الراحة' },
    secondsShort: { en: 's', ar: 'ث' },
    difficulty: { en: 'Level', ar: 'المستوى' },
    beginner: { en: 'Beginner', ar: 'مبتدئ' },
    moderate: { en: 'Moderate', ar: 'متوسط' },
    inspectExercise: { en: 'Form & Guide', ar: 'الشرح والأداء' },
    startExercise: { en: 'Start Exercise', ar: 'ابدأ التمرين' },
    equipment: { en: 'Home Setup', ar: 'الأدوات المنزلية' },
    targetedMuscles: { en: 'Muscles Targeted', ar: 'العضلات المستهدفة' },
    stepByStep: { en: 'Step-by-Step Instructions', ar: 'خطوات الأداء الصحيح' },
    safetyAndForm: { en: 'Form & Safety Notes', ar: 'تنبيهات الأمان والسلامة' },
    markWorkoutDone: { en: 'Complete Full Session', ar: 'اعتماد إتمام الجلسة' },
    liveSessionActive: { en: 'Guided Session', ar: 'جلسة تدريبية نشطة' },
    setNumber: { en: 'Set', ar: 'المجموعة' },
    weightKg: { en: 'kg', ar: 'كجم' },
    completeSet: { en: 'Log Set & Rest', ar: 'إتمام المجموعة والراحة' },
    setLogged: { en: 'Done', ar: 'تمت' },
    restTimerTitle: { en: 'Recovery Interval', ar: 'فترة الراحة بين المجموعات' },
    skipRest: { en: 'Skip Rest', ar: 'تخطي الراحة' },
    add15s: { en: '+15s', ar: '+١٥ ث' },
    sub15s: { en: '-15s', ar: '-١٥ ث' },
    nextExercise: { en: 'Next Exercise', ar: 'التمرين التالي' },
    prevExercise: { en: 'Previous', ar: 'السابق' },
    finishWorkout: { en: 'Finish & Save Workout', ar: 'إنهاء وحفظ التمرين' },
    activeTimer: { en: 'Exercise Timer', ar: 'مؤقت التمرين' },
    pause: { en: 'Pause', ar: 'إيقاف مؤقت' },
    resume: { en: 'Resume', ar: 'استئناف' },
    reset: { en: 'Reset', ar: 'إعادة' },
    close: { en: 'Close', ar: 'إغلاق' },
  },

  completion: {
    badge: { en: 'Session Recorded', ar: 'تم توثيق الجلسة' },
    heading: { en: 'Well Executed.', ar: 'أتممت تمرينك بإتقان.' },
    duration: { en: 'Duration', ar: 'المدة' },
    setsDone: { en: 'Total Sets', ar: 'المجموعات' },
    repsDone: { en: 'Total Reps', ar: 'التكرارات' },
    caloriesBurned: { en: 'Calories', ar: 'السعرات' },
    streakNow: { en: 'Current Streak', ar: 'سلسلة الالتزام' },
    unlockedTitle: { en: 'Milestone Unlocked', ar: 'إنجاز جديد تحقق' },
    returnStudio: { en: 'Return to Studio', ar: 'العودة للرئيسية' },
    viewHistory: { en: 'View Progress Log', ar: 'عرض سجل التقدم' },
  },

  progress: {
    title: { en: 'Progress & History', ar: 'التقدم وسجل التمارين' },
    subtitle: {
      en: 'Every completed session builds long-term consistency.',
      ar: 'تتبّع التزامك الأسبوعي والشهري وسجل حصصك التدريبية السابقة.',
    },
    completionRate: { en: 'Weekly Completion', ar: 'نسبة الإنجاز الأسبوعي' },
    totalSessions: { en: 'Total Workouts', ar: 'إجمالي الحصص' },
    totalVolumeReps: { en: 'Total Repetitions', ar: 'إجمالي التكرارات' },
    totalCalories: { en: 'Calories Burned', ar: 'السعرات المحروقة' },
    totalMinutes: { en: 'Training Minutes', ar: 'دقائق التدريب' },
    weeklyChartTitle: { en: 'Last 7 Days Activity', ar: 'نشاط الأيام السبعة الماضية' },
    monthlyCalendarTitle: { en: 'Monthly Workout Calendar', ar: 'تقويم التمارين الشهري' },
    achievementsTitle: { en: 'Personal Milestones & Achievements', ar: 'الإنجازات والأوسمة الشخصية' },
    unlocked: { en: 'Unlocked', ar: 'مكتمل' },
    inProgress: { en: 'In Progress', ar: 'قيد التحقيق' },
    historyTitle: { en: 'Personal Workout History', ar: 'سجل الجلسات التدريبية السابقة' },
    emptyHistoryTitle: { en: 'No workouts logged yet', ar: 'لا توجد حصص مسجلة بعد' },
    emptyHistoryDesc: {
      en: "Start today's home dumbbell workout to record your first milestone.",
      ar: 'ابدأ تمرين اليوم بالدمبل لتسجيل أول حصة تدريبية في سجلك الشخصي.',
    },
  },

  schedule: {
    title: { en: 'Weekly Workout Schedule', ar: 'جدول التمارين الأسبوعي' },
    subtitle: {
      en: 'Tailor each day of your week—balance short dumbbell sessions with dedicated recovery days.',
      ar: 'خصّص جدولك الأسبوعي بحرية ووازن بين أيام التمرين وأيام الاستشفاء والراحة.',
    },
    presetsLabel: { en: 'Quick Beginner Templates', ar: 'قوالب جاهزة للمبتدئين' },
    preset4Day: { en: '4-Day Gentle Split', ar: '٤ أيام متوازنة (مبتدئ)' },
    preset5Day: { en: '5-Day Classic Home', ar: '٥ أيام كلاسيكي متكامل' },
    preset6Day: { en: '6-Day All-Muscles Micro', ar: '٦ أيام شاملة قصيرة' },
    todayBadge: { en: 'Today', ar: 'اليوم' },
    recoveryDay: { en: 'Recovery & Mobility', ar: 'استشفاء وراحة' },
    trainNow: { en: 'Train Now', ar: 'ابدأ الآن' },
    editHint: {
      en: 'Select any muscle group or Recovery for each day—changes save automatically.',
      ar: 'اختر المجموعة العضلية أو يوم راحة لكل يوم — يتم حفظ تعديلاتك تلقائياً.',
    },
  },

  settings: {
    title: { en: 'Profile & Preferences', ar: 'الملف الشخصي والإعدادات' },
    subtitle: {
      en: 'Customize your studio identity, reminders, language, and visual theme.',
      ar: 'خصّص ملفك الشخصي والتذكيرات اليومية واللغة والمظهر بما يناسبك.',
    },
    profileCard: { en: 'Personal Profile', ar: 'الملف الشخصي' },
    yourName: { en: 'Display Name', ar: 'الاسم' },
    bodyWeightLabel: { en: 'Body Weight (kg) · For Calorie Estimate', ar: 'وزن الجسم (كجم) · لحساب السعرات' },
    defaultDumbbell: { en: 'Primary Dumbbell Pair (kg)', ar: 'وزن الدمبل المعتاد (كجم)' },
    anatomyModelStyle: { en: 'Anatomy Figure Silhouette', ar: 'نموذج المجسم التشريحي' },
    weeklyGoal: { en: 'Weekly Session Goal', ar: 'الهدف الأسبوعي للحصص' },
    appearanceCard: { en: 'Appearance & Language', ar: 'المظهر واللغة' },
    themeLabel: { en: 'Color Theme', ar: 'المظهر اللوني' },
    darkMode: { en: 'Dark · Petrol Studio', ar: 'داكن · بترولي هادئ' },
    lightMode: { en: 'Light · Warm Ivory', ar: 'فاتح · عاجي دافئ' },
    languageLabel: { en: 'Interface Language', ar: 'لغة التطبيق' },
    soundEffects: { en: 'Timer Audio Chime', ar: 'تنبيه صوتي للمؤقت' },
    reminderCard: { en: 'Daily Exercise Reminder', ar: 'التذكير اليومي بالتمرين' },
    reminderEnable: { en: 'In-App Daily Workout Reminder', ar: 'تفعيل التذكير اليومي داخل التطبيق' },
    reminderTime: { en: 'Preferred Training Time', ar: 'وقت التمرين المفضل' },
    testReminder: { en: 'Preview Reminder Banner', ar: 'معاينة إشعار التذكير' },
    pwaCard: { en: 'Install App (PWA)', ar: 'تثبيت التطبيق على جهازك' },
    pwaDesc: {
      en: 'Add Mizan to your phone or desktop home screen for instant full-screen offline access.',
      ar: 'أضف تطبيق ميزان إلى الشاشة الرئيسية لهاتفك للوصول الفوري بملء الشاشة حتى بدون اتصال.',
    },
    installNow: { en: 'Install Mizan App', ar: 'تثبيت التطبيق الآن' },
    pwaReadyNote: {
      en: 'PWA Manifest & Offline Cache Active — use browser "Add to Home Screen" anytime.',
      ar: 'التطبيق جاهز للتثبيت والعمل دون اتصال عبر خيار «إضافة إلى الشاشة الرئيسية» في المتصفح.',
    },
    dataCard: { en: 'Workout Data & Storage', ar: 'بيانات التمارين والتخزين' },
    resetProgress: { en: 'Reset Workout History', ar: 'مسح السجل والبدء من جديد' },
    restoreDemo: { en: 'Load Starter Progress Sample', ar: 'استعادة بيانات البداية التجريبية' },
    confirmReset: { en: 'Confirm Reset?', ar: 'تأكيد المسح؟' },
    savedAuto: { en: 'All preferences saved locally', ar: 'تُحفظ جميع تفضيلاتك تلقائياً' },
  },

  reminderBanner: {
    title: { en: 'Time for Your Home Session', ar: 'حان موعد تمرينك المنزلي' },
    body: {
      en: '24 calm minutes with your dumbbells keeps your weekly rhythm alive.',
      ar: 'بضع وعشرون دقيقة هادئة بالدمبل تحافظ على سلسلة التزامك ونشاطك اليوم.',
    },
    start: { en: 'Begin Now', ar: 'ابدأ الآن' },
    dismiss: { en: 'Later', ar: 'لاحقاً' },
  },

  weekdays: {
    0: { en: 'Sunday', ar: 'الأحد', shortEn: 'Sun', shortAr: 'أحد' },
    1: { en: 'Monday', ar: 'الاثنين', shortEn: 'Mon', shortAr: 'اثنين' },
    2: { en: 'Tuesday', ar: 'الثلاثاء', shortEn: 'Tue', shortAr: 'ثلاثاء' },
    3: { en: 'Wednesday', ar: 'الأربعاء', shortEn: 'Wed', shortAr: 'أربعاء' },
    4: { en: 'Thursday', ar: 'الخميس', shortEn: 'Thu', shortAr: 'خميس' },
    5: { en: 'Friday', ar: 'الجمعة', shortEn: 'Fri', shortAr: 'جمعة' },
    6: { en: 'Saturday', ar: 'السبت', shortEn: 'Sat', shortAr: 'سبت' },
  },
} as const;

export function tText(obj: { en: string; ar: string }, lang: Language): string {
  return lang === 'ar' ? obj.ar : obj.en;
}

export function formatNumber(num: number, lang: Language): string {
  if (lang === 'ar') {
    return num.toLocaleString('ar-EG');
  }
  return num.toLocaleString('en-US');
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
