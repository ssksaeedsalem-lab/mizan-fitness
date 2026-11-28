import React, { useState, useMemo } from 'react';
import { RotateCcw, Play, Sparkles, ChevronRight, ChevronLeft, Dumbbell, Clock, Flame } from 'lucide-react';
import { bodyFront } from '../data/anatomy/bodyFront';
import { bodyBack } from '../data/anatomy/bodyBack';
import { bodyFemaleFront } from '../data/anatomy/bodyFemaleFront';
import { bodyFemaleBack } from '../data/anatomy/bodyFemaleBack';
import {
  maleFrontOutline,
  maleBackOutline,
  femaleFrontOutline,
  femaleBackOutline,
} from '../data/anatomy/outlines';
import type { BodyPart } from '../data/anatomy/types';
import { EXERCISES, MUSCLE_GROUPS, MUSCLE_ORDER } from '../data/exercises';
import { UI_STRINGS, formatNumber, tText } from '../data/translations';
import { useFitness } from '../store/FitnessContext';
import { estimateSessionCalories } from '../utils/calories';
import type { MuscleGroupId } from '../types';

const SLUG_TO_MUSCLE: Record<string, MuscleGroupId | null> = {
  chest: 'chest',
  'upper-back': 'back',
  'lower-back': 'back',
  trapezius: 'back',
  deltoids: 'shoulders',
  biceps: 'arms',
  triceps: 'arms',
  forearm: 'arms',
  quadriceps: 'legs',
  adductors: 'legs',
  hamstring: 'legs',
  gluteal: 'legs',
  calves: 'legs',
  tibialis: 'legs',
  abs: 'core',
  obliques: 'core',
  // Structural non-clickable parts
  head: null,
  hair: null,
  neck: null,
  hands: null,
  knees: null,
  ankles: null,
  feet: null,
};

// Target beacon coordinates in SVG user units for visual focus marker
const BEACON_COORDS: Record<
  'male' | 'female',
  Record<'front' | 'back', Partial<Record<MuscleGroupId, { cx: number; cy: number }>>>
> = {
  male: {
    front: {
      chest: { cx: 312, cy: 382 },
      shoulders: { cx: 232, cy: 345 },
      arms: { cx: 202, cy: 455 },
      core: { cx: 364, cy: 545 },
      legs: { cx: 302, cy: 830 },
    },
    back: {
      back: { cx: 1032, cy: 445 },
      shoulders: { cx: 954, cy: 348 },
      arms: { cx: 928, cy: 468 },
      legs: { cx: 1018, cy: 840 },
    },
  },
  female: {
    front: {
      chest: { cx: 274, cy: 382 },
      shoulders: { cx: 202, cy: 332 },
      arms: { cx: 178, cy: 438 },
      core: { cx: 320, cy: 548 },
      legs: { cx: 266, cy: 830 },
    },
    back: {
      back: { cx: 1095, cy: 432 },
      shoulders: { cx: 1022, cy: 335 },
      arms: { cx: 998, cy: 452 },
      legs: { cx: 1086, cy: 835 },
    },
  },
};

export const InteractiveAnatomy: React.FC = () => {
  const {
    language,
    bodyView,
    setBodyView,
    profile,
    updateProfile,
    todayScheduleTarget,
    todayMuscle,
    selectedMuscle,
    selectMuscle,
    startFullWorkout,
    setInspectedExercise,
    setActiveTab,
  } = useFitness();

  const [hoveredMuscle, setHoveredMuscle] = useState<MuscleGroupId | null>(null);
  const isRtl = language === 'ar';
  const ChevronDir = isRtl ? ChevronLeft : ChevronRight;

  const isTodayRest = todayScheduleTarget === 'rest';
  const effectiveTargetMuscle: MuscleGroupId | null = isTodayRest ? null : todayMuscle;

  const anatomyConfig = useMemo(() => {
    const isFemale = profile.bodyType === 'female';
    if (!isFemale) {
      return bodyView === 'front'
        ? {
            parts: bodyFront,
            outline: maleFrontOutline,
            viewBox: '36 72 652 1310',
            footShadow: { cx: 362, cy: 1352, rx: 175, ry: 22 },
            headTransform: undefined,
          }
        : {
            parts: bodyBack,
            outline: maleBackOutline,
            viewBox: '760 72 652 1310',
            footShadow: { cx: 1084, cy: 1352, rx: 175, ry: 22 },
            headTransform: undefined,
          };
    } else {
      const centerX = bodyView === 'front' ? 321 : 1143;
      const headTransform = `translate(${centerX} 250) scale(0.82) translate(${-centerX} -250)`;
      return bodyView === 'front'
        ? {
            parts: bodyFemaleFront,
            outline: femaleFrontOutline,
            viewBox: '-24 20 684 1435',
            footShadow: { cx: 318, cy: 1425, rx: 165, ry: 22 },
            headTransform,
          }
        : {
            parts: bodyFemaleBack,
            outline: femaleBackOutline,
            viewBox: '780 20 726 1435',
            footShadow: { cx: 1143, cy: 1425, rx: 165, ry: 22 },
            headTransform,
          };
    }
  }, [profile.bodyType, bodyView]);

  const selectedMeta = MUSCLE_GROUPS[selectedMuscle];
  const muscleExercises = useMemo(
    () => EXERCISES.filter((e) => e.muscleGroup === selectedMuscle),
    [selectedMuscle]
  );

  const activeDisplayMuscle = hoveredMuscle ?? selectedMuscle;
  const activeDisplayMeta = MUSCLE_GROUPS[activeDisplayMuscle];

  const targetBeacon = effectiveTargetMuscle
    ? BEACON_COORDS[profile.bodyType][bodyView][effectiveTargetMuscle]
    : undefined;

  const getPartAppearance = (part: BodyPart) => {
    const mapped = SLUG_TO_MUSCLE[part.slug] ?? null;
    if (!mapped) {
      return {
        isInteractive: false,
        fill: 'var(--anatomy-structural)',
        stroke: 'var(--anatomy-stroke)',
        strokeWidth: 1.1,
        opacity: part.slug === 'hair' ? 0.85 : 0.62,
        filter: 'none',
      };
    }

    const isTarget = effectiveTargetMuscle === mapped;
    const isSelected = selectedMuscle === mapped;
    const isHovered = hoveredMuscle === mapped;

    if (isTarget && isSelected) {
      return {
        isInteractive: true,
        fill: 'url(#grad-target-selected)',
        stroke: '#D99B7F',
        strokeWidth: 2.6,
        opacity: 1,
        filter: 'url(#anatomy-soft-glow)',
      };
    }

    if (isTarget) {
      return {
        isInteractive: true,
        fill: 'url(#grad-target-only)',
        stroke: isHovered ? '#D99B7F' : '#A56F63',
        strokeWidth: isHovered ? 2.4 : 1.9,
        opacity: 0.97,
        filter: 'none',
      };
    }

    if (isSelected) {
      return {
        isInteractive: true,
        fill: 'url(#grad-selected)',
        stroke: '#A56F63',
        strokeWidth: 1.45,
        opacity: 1,
        filter: 'url(#anatomy-soft-glow)',
      };
    }

    if (isHovered) {
      return {
        isInteractive: true,
        fill: 'url(#grad-hovered)',
        stroke: '#D99B7F',
        strokeWidth: 1.8,
        opacity: 0.95,
        filter: 'none',
      };
    }

    return {
      isInteractive: true,
      fill: 'var(--anatomy-resting)',
      stroke: 'var(--anatomy-stroke)',
      strokeWidth: 1.35,
      opacity: 0.76,
      filter: 'none',
    };
  };

  const leftCallouts: MuscleGroupId[] = ['shoulders', 'chest', 'core'];
  const rightCallouts: MuscleGroupId[] = ['back', 'arms', 'legs'];

  return (
    <section
      aria-label={tText(UI_STRINGS.anatomy.sectionLabel, language)}
      className="rounded-3xl border transition-colors duration-300 overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-color)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      {/* Top Studio Header Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-7 border-b"
        style={{ borderColor: 'var(--border-color)' }}
      >
        <div>
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--terracotta)' }}
            />
            <span
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--terracotta)' }}
            >
              {tText(UI_STRINGS.anatomy.sectionLabel, language)}
            </span>
          </div>
          <p className="text-xs sm:text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            {tText(UI_STRINGS.anatomy.sectionHint, language)}
          </p>
        </div>

        {/* View & Silhouette Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Front / Back View Toggle */}
          <div
            className="inline-flex rounded-xl p-1 border"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-color)',
            }}
            role="tablist"
            aria-label="Body View"
          >
            {(['front', 'back'] as const).map((v) => {
              const active = bodyView === v;
              return (
                <button
                  key={v}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setBodyView(v)}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--terracotta)' : 'transparent',
                    color: active ? 'var(--on-terracotta)' : 'var(--text-secondary)',
                  }}
                >
                  {tText(
                    v === 'front' ? UI_STRINGS.anatomy.frontView : UI_STRINGS.anatomy.backView,
                    language
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Flip Icon Button */}
          <button
            type="button"
            onClick={() => setBodyView(bodyView === 'front' ? 'back' : 'front')}
            title={tText(
              bodyView === 'front' ? UI_STRINGS.anatomy.backView : UI_STRINGS.anatomy.frontView,
              language
            )}
            className="p-2 rounded-xl border transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)',
            }}
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Athletic A / B Silhouette Switch */}
          <div
            className="hidden sm:inline-flex rounded-xl p-1 border"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-color)',
            }}
          >
            {(['male', 'female'] as const).map((bt) => {
              const active = profile.bodyType === bt;
              return (
                <button
                  key={bt}
                  type="button"
                  onClick={() => updateProfile({ bodyType: bt })}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--peach)' : 'transparent',
                    color: active ? 'var(--on-peach)' : 'var(--text-muted)',
                  }}
                >
                  {tText(
                    bt === 'male' ? UI_STRINGS.anatomy.maleBody : UI_STRINGS.anatomy.femaleBody,
                    language
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Split Grid: Centerpiece Interactive Figure + Live Muscle Workout Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-12">
        {/* LEFT / CENTER: Interactive Human Anatomy Stage (7 cols on XL) */}
        <div
          className="xl:col-span-7 relative flex flex-col justify-between p-4 sm:p-6 border-b xl:border-b-0 xl:border-e"
          style={{ borderColor: 'var(--border-color)' }}
        >
          {/* Legend + Active Hover Readout */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              {!isTodayRest && (
                <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                  <span
                    className="w-2.5 h-2.5 rounded-full border"
                    style={{ backgroundColor: '#8B4F43', borderColor: '#D99B7F' }}
                  />
                  {tText(UI_STRINGS.anatomy.todaysTargetLegend, language)}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#D99B7F' }} />
                {tText(UI_STRINGS.anatomy.selectedLegend, language)}
              </span>
              <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: 'var(--anatomy-resting)' }}
                />
                {tText(UI_STRINGS.anatomy.otherLegend, language)}
              </span>
            </div>

            {/* Live Anatomical Readout Pill */}
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor:
                    effectiveTargetMuscle === activeDisplayMuscle ? '#8B4F43' : '#D99B7F',
                }}
              />
              <span className="font-semibold">{tText(activeDisplayMeta.name, language)}</span>
              <span style={{ color: 'var(--text-muted)' }}>·</span>
              <span className="truncate max-w-[180px]" style={{ color: 'var(--text-secondary)' }}>
                {bodyView === 'front'
                  ? tText({ en: 'Anterior', ar: 'أمامي' }, language)
                  : tText({ en: 'Posterior', ar: 'خلفي' }, language)}
              </span>
            </div>
          </div>

          {/* Centerpiece Figure Stage with Architectural Callouts */}
          <div className="relative flex items-center justify-center py-2 min-h-[390px] sm:min-h-[460px]">
            {/* Desktop Left Callout Stack */}
            <div className="hidden md:flex flex-col gap-2.5 z-10 w-36">
              {leftCallouts.map((mId) => {
                const isSelected = selectedMuscle === mId;
                const isTarget = effectiveTargetMuscle === mId;
                return (
                  <button
                    key={mId}
                    type="button"
                    onClick={() => selectMuscle(mId, true)}
                    onMouseEnter={() => setHoveredMuscle(mId)}
                    onMouseLeave={() => setHoveredMuscle(null)}
                    className="group flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all duration-200 cursor-pointer text-start"
                    style={{
                      backgroundColor: isSelected
                        ? isTarget
                          ? 'var(--terracotta-deep)'
                          : 'var(--peach)'
                        : isTarget
                        ? 'rgba(165, 111, 99, 0.18)'
                        : 'var(--bg-subtle)',
                      borderColor: isSelected
                        ? 'var(--peach)'
                        : isTarget
                        ? 'var(--terracotta)'
                        : 'var(--border-color)',
                      color: isSelected
                        ? isTarget
                          ? 'var(--on-terracotta)'
                          : 'var(--on-peach)'
                        : 'var(--text-primary)',
                    }}
                  >
                    <span className="flex flex-col">
                      <span>{tText(MUSCLE_GROUPS[mId].name, language)}</span>
                      {isTarget && (
                        <span
                          className="text-[10px] font-normal opacity-90"
                          style={{
                            color: isSelected ? 'inherit' : 'var(--terracotta)',
                          }}
                        >
                          {tText(UI_STRINGS.anatomy.todaysTargetLegend, language)}
                        </span>
                      )}
                    </span>
                    <span
                      className="w-2 h-2 rounded-full shrink-0 transition-transform group-hover:scale-125"
                      style={{
                        backgroundColor: isTarget
                          ? '#A56F63'
                          : isSelected
                          ? '#0F3040'
                          : 'var(--text-muted)',
                      }}
                    />
                  </button>
                );
              })}
            </div>

            {/* Realistic Anatomical SVG Canvas */}
            <div className="relative flex-1 flex items-center justify-center max-w-[270px] sm:max-w-[305px] mx-auto select-none">
              <svg
                viewBox={anatomyConfig.viewBox}
                className="w-full h-[380px] sm:h-[445px] drop-shadow-sm transition-opacity duration-300"
                role="img"
                aria-label={tText(UI_STRINGS.anatomy.sectionLabel, language)}
              >
                <defs>
                  {/* Distinctive Darker Highlight for Today's Target Muscle */}
                  <linearGradient id="grad-target-only" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#A56F63" />
                    <stop offset="55%" stopColor="#8B5144" />
                    <stop offset="100%" stopColor="#6E3D32" />
                  </linearGradient>

                  {/* Today's Target when ALSO Selected */}
                  <linearGradient id="grad-target-selected" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C48372" />
                    <stop offset="50%" stopColor="#9B5B4D" />
                    <stop offset="100%" stopColor="#794337" />
                  </linearGradient>

                  {/* Selected Muscle Highlight (Warm Peach -> Terracotta) */}
                  <linearGradient id="grad-selected" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#E4B097" />
                    <stop offset="55%" stopColor="#D99B7F" />
                    <stop offset="100%" stopColor="#B47866" />
                  </linearGradient>

                  {/* Hover Muscle Preview */}
                  <linearGradient id="grad-hovered" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#D99B7F" stopOpacity="0.82" />
                    <stop offset="100%" stopColor="#A56F63" stopOpacity="0.82" />
                  </linearGradient>

                  <filter id="anatomy-soft-glow" x="-15%" y="-15%" width="130%" height="130%">
                    <feDropShadow dx="0" dy="2" stdDeviation="6" floodColor="#D99B7F" floodOpacity="0.32" />
                  </filter>
                </defs>

                {/* Subtle Floor Grounding Shadow */}
                <ellipse
                  cx={anatomyConfig.footShadow.cx}
                  cy={anatomyConfig.footShadow.cy}
                  rx={anatomyConfig.footShadow.rx}
                  ry={anatomyConfig.footShadow.ry}
                  fill="var(--anatomy-structural)"
                  opacity="0.55"
                />

                {/* Full Human Body Silhouette Contour */}
                {!anatomyConfig.headTransform && (
                  <path
                    d={anatomyConfig.outline}
                    fill="var(--anatomy-silhouette)"
                    stroke="var(--anatomy-outline)"
                    strokeWidth="2.2"
                    vectorEffect="non-scaling-stroke"
                  />
                )}

                {/* Anatomical Muscle Bundles */}
                {anatomyConfig.parts.map((part) => {
                  const mapped = SLUG_TO_MUSCLE[part.slug] ?? null;
                  const style = getPartAppearance(part);
                  const allPaths = [
                    ...(part.path.common ?? []),
                    ...(part.path.left ?? []),
                    ...(part.path.right ?? []),
                  ];
                  const isHeadPart =
                    anatomyConfig.headTransform && (part.slug === 'head' || part.slug === 'hair');

                  if (!mapped) {
                    return (
                      <g
                        key={part.slug}
                        transform={isHeadPart ? anatomyConfig.headTransform : undefined}
                        aria-hidden="true"
                      >
                        {allPaths.map((d, idx) => (
                          <path
                            key={idx}
                            d={d}
                            fill={style.fill}
                            stroke={style.stroke}
                            strokeWidth={style.strokeWidth}
                            opacity={style.opacity}
                            vectorEffect="non-scaling-stroke"
                          />
                        ))}
                      </g>
                    );
                  }

                  const groupLabel = `${tText(MUSCLE_GROUPS[mapped].name, language)} (${part.slug})`;

                  return (
                    <g
                      key={part.slug}
                      role="button"
                      tabIndex={0}
                      aria-label={groupLabel}
                      data-muscle-group={mapped}
                      data-anatomy-slug={part.slug}
                      className="anatomy-muscle-group"
                      onClick={() => selectMuscle(mapped, true)}
                      onMouseEnter={() => setHoveredMuscle(mapped)}
                      onMouseLeave={() => setHoveredMuscle(null)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          selectMuscle(mapped, true);
                        }
                      }}
                    >
                      <title>{tText(MUSCLE_GROUPS[mapped].name, language)}</title>
                      {allPaths.map((d, idx) => (
                        <path
                          key={idx}
                          d={d}
                          fill={style.fill}
                          stroke={style.stroke}
                          strokeWidth={style.strokeWidth}
                          opacity={style.opacity}
                          filter={style.filter}
                          vectorEffect="non-scaling-stroke"
                          className="anatomy-muscle-path"
                        />
                      ))}
                    </g>
                  );
                })}

                {/* Today's Target Muscle Focal Pulse Marker */}
                {targetBeacon && (
                  <g
                    className="pointer-events-none"
                    transform={`translate(${targetBeacon.cx}, ${targetBeacon.cy})`}
                  >
                    <circle
                      r="20"
                      fill="none"
                      stroke="#D99B7F"
                      strokeWidth="2.5"
                      className="animate-target-pulse"
                    />
                    <circle r="7.5" fill="#0F3040" stroke="#D99B7F" strokeWidth="2.5" />
                    <circle r="3" fill="#D99B7F" />
                  </g>
                )}
              </svg>
            </div>

            {/* Desktop Right Callout Stack */}
            <div className="hidden md:flex flex-col gap-2.5 z-10 w-36">
              {rightCallouts.map((mId) => {
                const isSelected = selectedMuscle === mId;
                const isTarget = effectiveTargetMuscle === mId;
                return (
                  <button
                    key={mId}
                    type="button"
                    onClick={() => selectMuscle(mId, true)}
                    onMouseEnter={() => setHoveredMuscle(mId)}
                    onMouseLeave={() => setHoveredMuscle(null)}
                    className="group flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all duration-200 cursor-pointer text-start"
                    style={{
                      backgroundColor: isSelected
                        ? isTarget
                          ? 'var(--terracotta-deep)'
                          : 'var(--peach)'
                        : isTarget
                        ? 'rgba(165, 111, 99, 0.18)'
                        : 'var(--bg-subtle)',
                      borderColor: isSelected
                        ? 'var(--peach)'
                        : isTarget
                        ? 'var(--terracotta)'
                        : 'var(--border-color)',
                      color: isSelected
                        ? isTarget
                          ? 'var(--on-terracotta)'
                          : 'var(--on-peach)'
                        : 'var(--text-primary)',
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0 transition-transform group-hover:scale-125"
                      style={{
                        backgroundColor: isTarget
                          ? '#A56F63'
                          : isSelected
                          ? '#0F3040'
                          : 'var(--text-muted)',
                      }}
                    />
                    <span className="flex flex-col items-end">
                      <span>{tText(MUSCLE_GROUPS[mId].name, language)}</span>
                      {isTarget && (
                        <span
                          className="text-[10px] font-normal opacity-90"
                          style={{
                            color: isSelected ? 'inherit' : 'var(--terracotta)',
                          }}
                        >
                          {tText(UI_STRINGS.anatomy.todaysTargetLegend, language)}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Touch-Friendly 6-Muscle Selector Bar (Desktop uses flanking callout cards) */}
          <div className="md:hidden grid grid-cols-3 gap-2 pt-2">
            {MUSCLE_ORDER.map((mId) => {
              const isSelected = selectedMuscle === mId;
              const isTarget = effectiveTargetMuscle === mId;
              return (
                <button
                  key={mId}
                  type="button"
                  onClick={() => selectMuscle(mId, true)}
                  className="relative px-2.5 py-2.5 rounded-xl border text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5"
                  style={{
                    backgroundColor: isSelected
                      ? isTarget
                        ? 'var(--terracotta-deep)'
                        : 'var(--peach)'
                      : isTarget
                      ? 'rgba(165, 111, 99, 0.16)'
                      : 'var(--bg-subtle)',
                    borderColor: isSelected
                      ? 'var(--peach)'
                      : isTarget
                      ? 'var(--terracotta)'
                      : 'var(--border-color)',
                    color: isSelected
                      ? isTarget
                        ? 'var(--on-terracotta)'
                        : 'var(--on-peach)'
                      : 'var(--text-primary)',
                  }}
                >
                  {isTarget && (
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: isSelected ? '#D99B7F' : '#A56F63' }}
                    />
                  )}
                  <span className="truncate">{tText(MUSCLE_GROUPS[mId].name, language)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT / BOTTOM PANEL: Selected Muscle Workout Information (5 cols on XL) */}
        <div className="xl:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5 animate-panel-enter" key={selectedMuscle}>
          <div>
            {/* Muscle Header */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                    style={{
                      backgroundColor:
                        effectiveTargetMuscle === selectedMuscle
                          ? 'var(--terracotta)'
                          : 'var(--bg-subtle)',
                      color:
                        effectiveTargetMuscle === selectedMuscle
                          ? 'var(--on-terracotta)'
                          : 'var(--text-secondary)',
                    }}
                  >
                    {effectiveTargetMuscle === selectedMuscle
                      ? tText(UI_STRINGS.anatomy.todaysTargetLegend, language)
                      : tText(UI_STRINGS.anatomy.selectedLegend, language)}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 text-xs"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    {formatNumber(selectedMeta.estimatedMinutes, language)}{' '}
                    {tText(UI_STRINGS.dashboard.minutesEst, language)}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 text-xs font-medium"
                    style={{ color: 'var(--peach)' }}
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>
                      {language === 'ar' ? '\u061C≈ ' : '~'}
                      {formatNumber(
                        estimateSessionCalories(
                          selectedMuscle,
                          selectedMeta.estimatedMinutes,
                          profile.bodyWeightKg,
                          profile.dumbbellWeightKg
                        ),
                        language
                      )}{' '}
                      {tText(UI_STRINGS.dashboard.kcalUnit, language)}
                    </span>
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold font-display mt-2">
                  {tText(selectedMeta.workoutTitle, language)}
                </h3>
                <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                  {tText(selectedMeta.tagline, language)}
                </p>
              </div>
            </div>

            {/* Anatomical Sub-Muscles & Form Cue Box */}
            <div
              className="mt-4 p-3.5 rounded-2xl border space-y-2"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-color)',
              }}
            >
              <div>
                <div
                  className="text-[11px] font-semibold uppercase"
                  style={{ color: 'var(--terracotta)' }}
                >
                  {tText(UI_STRINGS.anatomy.anatomicalFocus, language)}
                </div>
                <div className="text-xs font-medium mt-0.5" style={{ color: 'var(--text-primary)' }}>
                  {tText(selectedMeta.anatomicalNames, language)}
                </div>
              </div>
              <div
                className="pt-2 border-t flex items-start gap-2"
                style={{ borderColor: 'var(--border-color)' }}
              >
                <Sparkles
                  className="w-3.5 h-3.5 mt-0.5 shrink-0"
                  style={{ color: 'var(--peach)' }}
                />
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {tText(selectedMeta.focusTip, language)}
                </p>
              </div>
            </div>

            {/* Compact Dumbbell Exercises List for Selected Muscle */}
            <div className="mt-4 space-y-2.5">
              {muscleExercises.map((ex, idx) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setInspectedExercise(ex)}
                  className="w-full flex items-center gap-3 p-2.5 rounded-2xl border text-start transition-all duration-200 hover:scale-[1.01] cursor-pointer group"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  {/* Animated GIF Thumbnail */}
                  <div
                    className="w-14 h-14 rounded-xl overflow-hidden shrink-0 border flex items-center justify-center"
                    style={{
                      backgroundColor: 'var(--bg-gif-stage)',
                      borderColor: 'var(--border-color)',
                    }}
                  >
                    <img
                      src={ex.gifUrl}
                      alt={tText(ex.name, language)}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="text-[11px] font-bold tabular-nums"
                        style={{ color: 'var(--terracotta)' }}
                      >
                        0{idx + 1}
                      </span>
                      <h4 className="text-sm font-semibold truncate">
                        {tText(ex.name, language)}
                      </h4>
                    </div>
                    <div
                      className="flex flex-wrap items-center gap-2 text-xs mt-0.5"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span>
                        {formatNumber(ex.sets, language)} {tText(UI_STRINGS.workout.sets, language)}
                      </span>
                      <span>·</span>
                      <span>{tText(ex.reps, language)}</span>
                    </div>
                  </div>

                  <ChevronDir
                    className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                    style={{ color: 'var(--peach)' }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => startFullWorkout(selectedMuscle)}
              className="flex-1 py-3 px-4 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 transition-transform active:scale-[0.99] cursor-pointer shadow-sm"
              style={{
                backgroundColor: 'var(--peach)',
                color: 'var(--on-peach)',
              }}
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{tText(UI_STRINGS.anatomy.startMuscleSession, language)}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('workout')}
              className="py-3 px-4 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 border transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              <Dumbbell className="w-4 h-4" style={{ color: 'var(--terracotta)' }} />
              <span>{tText(UI_STRINGS.anatomy.openMuscleWorkout, language)}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
