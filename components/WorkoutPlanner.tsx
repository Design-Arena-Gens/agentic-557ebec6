"use client";

import classNames from "classnames";
import { useMemo, useState } from "react";

type IntensityLevel = "recovery" | "moderate" | "intense";
type WorkoutCategory = "strength" | "hypertrophy" | "conditioning" | "mobility" | "skill";

type Workout = {
  id: string;
  title: string;
  duration: number;
  focus: string;
  category: WorkoutCategory;
  intensity: IntensityLevel;
  equipment: string[];
  completed: boolean;
};

type DaySchedule = {
  id: string;
  day: string;
  emphasis: string;
  readiness: "high" | "medium" | "low";
  targetEnergy: "push" | "balance" | "recover";
  sessions: Workout[];
  notes?: string;
  isRestDay: boolean;
};

type FocusBlock = {
  id: string;
  label: string;
  description: string;
  priority: string[];
};

const focusBlocks: FocusBlock[] = [
  {
    id: "strength-foundation",
    label: "Strength Foundation",
    description: "Compound lifts with accessory support to build baseline power.",
    priority: ["Lower Body", "Upper Pull", "Core Stability"]
  },
  {
    id: "athletic",
    label: "Athletic Build",
    description: "Hybrid block blending strength, speed, and conditioning.",
    priority: ["Speed Work", "Hypertrophy", "Energy Systems"]
  },
  {
    id: "lean-performance",
    label: "Lean Performance",
    description: "High tempo sessions with mobility to stay light and fast.",
    priority: ["Metabolic Conditioning", "Core Stability", "Mobility"]
  }
];

type QuickAddItem = {
  id: string;
  label: string;
  focus: string;
  duration: number;
  category: WorkoutCategory;
  intensity: IntensityLevel;
  equipment: string[];
};

const quickAddWorkouts: QuickAddItem[] = [
  {
    id: "quick-strength",
    label: "Power Circuit",
    focus: "Explosive strength + sled pushes",
    duration: 35,
    category: "strength",
    intensity: "intense",
    equipment: ["sled", "kettlebell"]
  },
  {
    id: "quick-conditioning",
    label: "Tempo Conditioning",
    focus: "EMOM bike + row intervals",
    duration: 28,
    category: "conditioning",
    intensity: "moderate",
    equipment: ["assault bike", "rower"]
  },
  {
    id: "quick-mobility",
    label: "Mobility Reset",
    focus: "Spine waves + 90/90 flows",
    duration: 18,
    category: "mobility",
    intensity: "recovery",
    equipment: ["floor mat"]
  },
  {
    id: "quick-core",
    label: "Core Density",
    focus: "Anti-rotation core & carries",
    duration: 22,
    category: "hypertrophy",
    intensity: "moderate",
    equipment: ["cable stack", "dumbbells"]
  }
];

const workoutLibrary: Workout[] = [
  {
    id: "lib-back-squat",
    title: "Back Squat Ladder",
    duration: 45,
    focus: "Heavy triples + accessory split squats",
    category: "strength",
    intensity: "intense",
    equipment: ["barbell", "squat rack", "dumbbells"],
    completed: false
  },
  {
    id: "lib-upper-pull",
    title: "Pull Volume Builder",
    duration: 36,
    focus: "Weighted pull-ups + tempo rows",
    category: "hypertrophy",
    intensity: "moderate",
    equipment: ["pull-up bar", "gymnastic rings", "dumbbells"],
    completed: false
  },
  {
    id: "lib-conditioning",
    title: "Threshold Run + Hurdle Bounds",
    duration: 32,
    focus: "2x15' tempo run with explosive bounds",
    category: "conditioning",
    intensity: "intense",
    equipment: ["track", "mini hurdles"],
    completed: false
  },
  {
    id: "lib-mobility",
    title: "Thoracic Flow",
    duration: 20,
    focus: "Segmental cat-cows, rib rotations",
    category: "mobility",
    intensity: "recovery",
    equipment: ["foam roller", "floor mat"],
    completed: false
  },
  {
    id: "lib-skills",
    title: "Plyo Skill Lab",
    duration: 26,
    focus: "Depth drops + unilateral hops progression",
    category: "skill",
    intensity: "moderate",
    equipment: ["plyo boxes"],
    completed: false
  }
];

const defaultSchedule: DaySchedule[] = [
  {
    id: "monday",
    day: "Monday",
    emphasis: "Lower Body Strength",
    readiness: "high",
    targetEnergy: "push",
    notes: "Dial-in bracing. Load jumps only if RPE < 7.",
    isRestDay: false,
    sessions: [
      {
        id: "monday-strength",
        title: "Post Activation Potentiation",
        duration: 50,
        focus: "Heavy back squat triples + banded jumps",
        category: "strength",
        intensity: "intense",
        equipment: ["barbell", "resistance bands", "plyo boxes"],
        completed: false
      },
      {
        id: "monday-accessory",
        title: "Accessory Strength",
        duration: 25,
        focus: "Split squats, GHR, Copenhagen plank ladder",
        category: "hypertrophy",
        intensity: "moderate",
        equipment: ["dumbbells", "glute ham developer"],
        completed: false
      }
    ]
  },
  {
    id: "tuesday",
    day: "Tuesday",
    emphasis: "Engine + Mobility",
    readiness: "medium",
    targetEnergy: "balance",
    notes: "Keep HR < 150 bpm on machines. Finish with soft tissue work.",
    isRestDay: false,
    sessions: [
      {
        id: "tuesday-conditioning",
        title: "Aerobic Power Builder",
        duration: 40,
        focus: "Bike / row pacing ladder",
        category: "conditioning",
        intensity: "moderate",
        equipment: ["assault bike", "rower"],
        completed: false
      },
      {
        id: "tuesday-mobility",
        title: "Hip Flow Reset",
        duration: 20,
        focus: "90/90 transitions + CARS",
        category: "mobility",
        intensity: "recovery",
        equipment: ["floor mat"],
        completed: false
      }
    ]
  },
  {
    id: "wednesday",
    day: "Wednesday",
    emphasis: "Upper Body Power",
    readiness: "high",
    targetEnergy: "push",
    notes: "Track bar speed with vitals sensor.",
    isRestDay: false,
    sessions: [
      {
        id: "wednesday-power",
        title: "Contrast Push Session",
        duration: 48,
        focus: "Heavy bench triples + med ball throws",
        category: "strength",
        intensity: "intense",
        equipment: ["barbell", "medicine balls"],
        completed: false
      },
      {
        id: "wednesday-accessory",
        title: "Upper Pull Focus",
        duration: 28,
        focus: "Weighted pull-ups, tempo rows, face pulls",
        category: "hypertrophy",
        intensity: "moderate",
        equipment: ["pull-up bar", "dumbbells", "cable stack"],
        completed: false
      }
    ]
  },
  {
    id: "thursday",
    day: "Thursday",
    emphasis: "Regeneration Day",
    readiness: "low",
    targetEnergy: "recover",
    notes: "Emphasize breath work + lymph flush.",
    isRestDay: false,
    sessions: [
      {
        id: "thursday-mobility",
        title: "Tissue Recovery",
        duration: 35,
        focus: "Foam roll, flow mobility, nasal breathing",
        category: "mobility",
        intensity: "recovery",
        equipment: ["foam roller", "lacrosse ball"],
        completed: false
      }
    ]
  },
  {
    id: "friday",
    day: "Friday",
    emphasis: "Speed & CNS",
    readiness: "high",
    targetEnergy: "push",
    notes: "Avoid fatigue; quality > volume.",
    isRestDay: false,
    sessions: [
      {
        id: "friday-speed",
        title: "Max Velocity Sprint",
        duration: 38,
        focus: "Fly-in sprints + wicket runs",
        category: "skill",
        intensity: "intense",
        equipment: ["track", "mini hurdles"],
        completed: false
      },
      {
        id: "friday-strength",
        title: "Olympic Lift Complex",
        duration: 30,
        focus: "Hang clean clusters + overhead stability",
        category: "strength",
        intensity: "intense",
        equipment: ["barbell", "bumper plates"],
        completed: false
      }
    ]
  },
  {
    id: "saturday",
    day: "Saturday",
    emphasis: "Hybrid Conditioning",
    readiness: "medium",
    targetEnergy: "balance",
    notes: "Bring training partner for pacing.",
    isRestDay: false,
    sessions: [
      {
        id: "saturday-conditioning",
        title: "Mixed Modal Grinder",
        duration: 45,
        focus: "Row, burpee box jump, farmer carry ladder",
        category: "conditioning",
        intensity: "intense",
        equipment: ["rower", "plyo boxes", "kettlebells"],
        completed: false
      }
    ]
  },
  {
    id: "sunday",
    day: "Sunday",
    emphasis: "Full Reset",
    readiness: "medium",
    targetEnergy: "recover",
    notes: "15k steps, sunlight, hydration.",
    isRestDay: true,
    sessions: []
  }
];

const readinessCopy: Record<DaySchedule["readiness"], string> = {
  high: "High Readiness",
  medium: "Moderate Load",
  low: "Active Recovery"
};

const intensityStyles: Record<IntensityLevel, string> = {
  intense: "bg-rose-500/15 text-rose-300 border-rose-500/40",
  moderate: "bg-amber-500/15 text-amber-300 border-amber-500/40",
  recovery: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40"
};

const categoryPalette: Record<WorkoutCategory, string> = {
  strength: "text-blue-300 bg-blue-500/10 border-blue-500/30",
  hypertrophy: "text-purple-300 bg-purple-500/10 border-purple-500/30",
  conditioning: "text-teal-300 bg-teal-500/10 border-teal-500/30",
  mobility: "text-sky-200 bg-sky-500/10 border-sky-500/30",
  skill: "text-orange-200 bg-orange-500/10 border-orange-500/30"
};

const generateId = () => Math.random().toString(36).slice(2, 11);

function InsightBadge({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass flex flex-col rounded-xl px-4 py-3 shadow-lg shadow-primary/10">
      <span className="text-xs uppercase tracking-wide text-zinc-400">{label}</span>
      <span className="text-lg font-semibold text-white">{value}</span>
    </div>
  );
}

function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={classNames("inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-wide", className)}>
      {children}
    </span>
  );
}

function EquipmentList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2 text-[11px] text-zinc-400">
      {items.map((item) => (
        <span key={item} className="rounded-full bg-zinc-800/70 px-2 py-1">
          {item}
        </span>
      ))}
    </div>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="flex flex-col">
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      {subtitle ? <p className="text-sm text-zinc-400">{subtitle}</p> : null}
    </div>
  );
}

type AddDrawerState =
  | {
      open: false;
      dayId?: never;
    }
  | {
      open: true;
      dayId: string;
    };

export default function WorkoutPlanner() {
  const [schedule, setSchedule] = useState<DaySchedule[]>(defaultSchedule);
  const [activeBlockId, setActiveBlockId] = useState<string>("athletic");
  const [drawerState, setDrawerState] = useState<AddDrawerState>({ open: false });
  const [filter, setFilter] = useState<WorkoutCategory | "all">("all");

  const stats = useMemo(() => {
    const totals = schedule.reduce(
      (acc, day) => {
        acc.planned += day.sessions.length;
        acc.completed += day.sessions.filter((session) => session.completed).length;
        acc.trainingMinutes += day.sessions.reduce((minutes, session) => minutes + session.duration, 0);
        acc.restDays += day.isRestDay ? 1 : 0;
        return acc;
      },
      { planned: 0, completed: 0, trainingMinutes: 0, restDays: 0 }
    );

    const consistencyScore = totals.planned === 0 ? 0 : Math.round((totals.completed / totals.planned) * 100);
    const averageSession = totals.planned === 0 ? 0 : Math.round(totals.trainingMinutes / totals.planned);

    return { ...totals, consistencyScore, averageSession };
  }, [schedule]);

  const recommendations = useMemo(() => {
    const highIntensityDays = schedule.filter((day) => day.sessions.some((session) => session.intensity === "intense")).length;
    const mobilityDays = schedule.filter((day) => day.sessions.some((session) => session.category === "mobility")).length;
    const hasTwoRest = schedule.filter((day) => day.isRestDay).length >= 2;

    const tips: string[] = [];

    if (highIntensityDays > 3) {
      tips.push("Cap intense days at 3 to keep CNS fresh. Consider converting Saturday to low impact conditioning.");
    }
    if (mobilityDays < 2) {
      tips.push("Add a mobility finisher to balance joint loading twice a week.");
    }
    if (!hasTwoRest) {
      tips.push("Schedule a second true off-day or convert Sunday into full recovery.");
    }
    if (tips.length === 0) {
      tips.push("Load vs recovery balance looks dialed. Keep tracking HRV to validate readiness.");
    }
    return tips;
  }, [schedule]);

  const handleToggleCompletion = (dayId: string, sessionId: string) => {
    setSchedule((prev) =>
      prev.map((day) =>
        day.id === dayId
          ? {
              ...day,
              sessions: day.sessions.map((session) =>
                session.id === sessionId ? { ...session, completed: !session.completed } : session
              )
            }
          : day
      )
    );
  };

  const handleToggleRestDay = (dayId: string) => {
    setSchedule((prev) =>
      prev.map((day) =>
        day.id === dayId
          ? {
              ...day,
              isRestDay: !day.isRestDay,
              sessions: !day.isRestDay ? [] : day.sessions
            }
          : day
      )
    );
  };

  const handleAddQuickWorkout = (dayId: string, quickItem: QuickAddItem) => {
    setSchedule((prev) =>
      prev.map((day) =>
        day.id === dayId
          ? {
              ...day,
              isRestDay: false,
              sessions: [
                ...day.sessions,
                {
                  id: `${dayId}-${generateId()}`,
                  title: quickItem.label,
                  duration: quickItem.duration,
                  focus: quickItem.focus,
                  category: quickItem.category,
                  intensity: quickItem.intensity,
                  equipment: quickItem.equipment,
                  completed: false
                }
              ]
            }
          : day
      )
    );
  };

  const handleAssignLibraryWorkout = (dayId: string, workout: Workout) => {
    setSchedule((prev) =>
      prev.map((day) =>
        day.id === dayId
          ? {
              ...day,
              isRestDay: false,
              sessions: [
                ...day.sessions,
                {
                  ...workout,
                  id: `${dayId}-${generateId()}`,
                  completed: false
                }
              ]
            }
          : day
      )
    );
    setDrawerState({ open: false });
  };

  const filteredLibrary = workoutLibrary.filter((workout) => filter === "all" || workout.category === filter);

  return (
    <div className="relative flex min-h-screen flex-col gap-6 px-5 pb-20 pt-10">
      <header className="glass relative overflow-hidden rounded-3xl border border-zinc-800/70 px-6 py-7 shadow-planner">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/25 via-transparent to-transparent" />
        <div className="relative flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-sm uppercase tracking-[0.2em] text-zinc-400">Week 21 • Performance Block</span>
            <h1 className="text-3xl font-bold text-white">Hybrid Athlete Planner</h1>
            <p className="text-sm text-zinc-400">
              Build and adjust your weekly training stack. Track completion, readiness, and equipment in one mobile dashboard.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <InsightBadge label="Consistency" value={`${stats.consistencyScore}%`} />
            <InsightBadge label="Sessions Planned" value={`${stats.planned}`} />
            <InsightBadge label="Avg Session Time" value={`${stats.averageSession} min`} />
            <InsightBadge label="Rest Days" value={`${stats.restDays}`} />
          </div>
        </div>
      </header>

      <section className="flex flex-col gap-4">
        <SectionTitle title="Training Focus" subtitle="Lock in the block that aligns with your next target." />
        <div className="flex snap-x gap-3 overflow-auto pb-2">
          {focusBlocks.map((block) => {
            const active = block.id === activeBlockId;
            return (
              <button
                key={block.id}
                onClick={() => setActiveBlockId(block.id)}
                className={classNames(
                  "glass min-w-[240px] flex-1 rounded-2xl border px-4 py-4 text-left transition",
                  active ? "border-primary/60 bg-primary/20 shadow-lg shadow-primary/30" : "border-zinc-800"
                )}
              >
                <div className="flex flex-col gap-2">
                  <span className={classNames("text-sm font-semibold", active ? "text-white" : "text-zinc-200")}>{block.label}</span>
                  <p className="text-sm text-zinc-400">{block.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {block.priority.map((priority) => (
                      <Tag key={priority} className={active ? "border-primary/40 text-primary-100 bg-primary/15" : "border-zinc-700 text-zinc-400"}>
                        {priority}
                      </Tag>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <SectionTitle title="Quick Stack" subtitle="Drop proven micro-sessions into the days that need support." />
        <div className="grid grid-cols-2 gap-3">
          {quickAddWorkouts.map((item) => (
            <div key={item.id} className="glass flex flex-col gap-3 rounded-2xl border border-zinc-800 px-4 py-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-white">{item.label}</p>
                  <p className="text-xs text-zinc-400">{item.focus}</p>
                </div>
                <Tag className={classNames("text-[10px]", intensityStyles[item.intensity])}>{item.intensity}</Tag>
              </div>
              <p className="text-xs font-medium text-zinc-300">{item.duration} min • {item.category}</p>
              <EquipmentList items={item.equipment} />
              <div className="flex gap-2">
                {schedule.map((day) => (
                  <button
                    key={`${item.id}-${day.id}`}
                    onClick={() => handleAddQuickWorkout(day.id, item)}
                    className="flex-1 rounded-xl bg-zinc-900/60 px-2 py-2 text-[11px] font-semibold uppercase text-zinc-300 transition hover:bg-primary/20 hover:text-white"
                  >
                    {day.day.slice(0, 2)}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <SectionTitle title="Weekly Schedule" subtitle="Tap a session to mark it complete or open the builder to add more." />
        <div className="flex flex-col gap-4">
          {schedule.map((day) => (
            <article
              key={day.id}
              className="glass relative flex flex-col gap-4 rounded-3xl border border-zinc-800/80 px-5 py-5 shadow-lg shadow-zinc-950/40"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">{day.day}</h3>
                  <p className="text-sm text-zinc-400">{day.emphasis}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Tag className={classNames("text-[11px]", intensityStyles[day.sessions.some((session) => session.intensity === "intense") ? "intense" : "moderate"])}>
                    {readinessCopy[day.readiness]}
                  </Tag>
                  <button
                    onClick={() => handleToggleRestDay(day.id)}
                    className={classNames(
                      "rounded-xl px-3 py-2 text-xs font-semibold uppercase tracking-wide transition",
                      day.isRestDay ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/40" : "border border-zinc-700 text-zinc-300 hover:border-primary/60 hover:text-white"
                    )}
                  >
                    {day.isRestDay ? "Rest" : "Train"}
                  </button>
                </div>
              </div>

              {!day.isRestDay ? (
                <div className="flex flex-col gap-3">
                  {day.sessions.map((session) => (
                    <button
                      key={session.id}
                      onClick={() => handleToggleCompletion(day.id, session.id)}
                      className={classNames(
                        "group flex flex-col gap-2 rounded-2xl border px-4 py-3 text-left transition",
                        session.completed
                          ? "border-emerald-500/40 bg-emerald-500/15"
                          : "border-zinc-800 bg-zinc-900/60 hover:border-primary/50"
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-white">{session.title}</p>
                          <p className="text-xs text-zinc-400">{session.focus}</p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <Tag className={classNames("text-[10px]", categoryPalette[session.category])}>{session.category}</Tag>
                          <Tag className={classNames("text-[10px]", intensityStyles[session.intensity])}>{session.intensity}</Tag>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-zinc-400">
                        <span>{session.duration} min</span>
                        <span className="rounded-full bg-zinc-800/70 px-2 py-1 text-[11px] tracking-wide uppercase">
                          {session.completed ? "Completed" : "Mark complete"}
                        </span>
                      </div>
                      <EquipmentList items={session.equipment} />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3">
                  <p className="text-sm font-semibold text-emerald-300">Active Recovery Protocol</p>
                  <p className="text-xs text-emerald-200">Hydrate, 12k steps minimum, nasal breathing walks, 10 minute mobility flow.</p>
                </div>
              )}

              <div className="flex items-center justify-between pt-2 text-xs text-zinc-500">
                <span>{day.notes}</span>
                <button
                  onClick={() => setDrawerState({ open: true, dayId: day.id })}
                  className="rounded-full border border-primary/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary transition hover:bg-primary/10"
                >
                  Add session
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <SectionTitle title="Weekly Intel" subtitle="Use data to decide if you should push or pull back." />
        <div className="glass flex flex-col gap-4 rounded-3xl border border-zinc-800 px-5 py-5">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl border border-primary/40 bg-primary/10 px-4 py-4 text-primary-100">
              <p className="text-xs uppercase text-primary-200/80">Training Load</p>
              <p className="text-2xl font-bold text-white">
                {stats.trainingMinutes}
                <span className="ml-1 text-xs text-primary-200">min</span>
              </p>
              <p className="text-xs text-primary-100/70">Keep total volume between 320-380 for hybrid block.</p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 px-4 py-4 text-zinc-300">
              <p className="text-xs uppercase text-zinc-400">Intensity Spread</p>
              <p className="text-2xl font-bold text-white">
                {schedule.filter((day) => day.sessions.some((session) => session.intensity === "intense")).length}
                <span className="ml-1 text-xs text-zinc-400">days high</span>
              </p>
              <p className="text-xs text-zinc-500">Keep back-to-back high CNS days to max 2.</p>
            </div>
          </div>
          <ul className="flex list-disc flex-col gap-2 pl-5 text-sm text-zinc-300">
            {recommendations.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
        </div>
      </section>

      {drawerState.open ? (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/60 backdrop-blur-md" onClick={() => setDrawerState({ open: false })}>
          <div
            className="edge-fade glass relative max-h-[70vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-zinc-800 bg-zinc-950/95 px-6 py-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-zinc-500">Workout Library</p>
                <h3 className="text-2xl font-semibold text-white">Drop a session</h3>
              </div>
              <button
                onClick={() => setDrawerState({ open: false })}
                className="rounded-full border border-zinc-700 px-3 py-1 text-xs uppercase tracking-wide text-zinc-400 hover:border-primary/40 hover:text-white"
              >
                Close
              </button>
            </div>

            <div className="mb-4 flex gap-2 overflow-auto pb-2">
              <button
                onClick={() => setFilter("all")}
                className={classNames(
                  "rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide",
                  filter === "all" ? "border-primary/40 bg-primary/15 text-primary-100" : "border-zinc-700 text-zinc-400"
                )}
              >
                All
              </button>
              {(["strength", "hypertrophy", "conditioning", "mobility", "skill"] satisfies WorkoutCategory[]).map((category) => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={classNames(
                    "rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide",
                    filter === category ? "border-primary/40 bg-primary/15 text-primary-100" : "border-zinc-700 text-zinc-400"
                  )}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              {filteredLibrary.map((workout) => (
                <div key={workout.id} className="glass flex flex-col gap-3 rounded-2xl border border-zinc-800 px-4 py-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-white">{workout.title}</p>
                      <p className="text-xs text-zinc-400">{workout.focus}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Tag className={classNames("text-[10px]", categoryPalette[workout.category])}>{workout.category}</Tag>
                      <Tag className={classNames("text-[10px]", intensityStyles[workout.intensity])}>{workout.intensity}</Tag>
                    </div>
                  </div>
                  <p className="text-xs font-medium text-zinc-300">{workout.duration} min</p>
                  <EquipmentList items={workout.equipment} />
                  <button
                    onClick={() => handleAssignLibraryWorkout(drawerState.dayId, workout)}
                    className="rounded-xl border border-primary/40 bg-primary/15 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-primary transition hover:bg-primary/25"
                  >
                    Add to day
                  </button>
                </div>
              ))}
              {filteredLibrary.length === 0 ? <p className="text-sm text-zinc-400">No workouts in this category yet.</p> : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
