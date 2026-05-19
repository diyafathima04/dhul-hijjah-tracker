export type TaskType = "checkbox" | "counter" | "textarea";

export interface Task {
  id: string;
  label: string;
  type: TaskType;
  goal?: number;
  placeholder?: string;
  arabic?: string;
}

export interface Section {
  id: string;
  title: string;
  icon: string;
  tasks: Task[];
}

export interface DayConfig {
  day: number;
  title: string;
  subtitle: string;
  moonPhase: string;
  sections: Section[];
}

const standardSections = (dayNum: number): Section[] => [
  {
    id: "morning",
    title: "Morning",
    icon: "🌅",
    tasks: [
      { id: `d${dayNum}_fast`, label: "Fast", type: "checkbox" },
      { id: `d${dayNum}_fajr`, label: "Fajr Prayer", type: "checkbox" },
      { id: `d${dayNum}_quran`, label: "Quran Recitation", type: "checkbox" },
      { id: `d${dayNum}_dhikr`, label: "Morning Dhikr", type: "checkbox" },
      {
        id: `d${dayNum}_intention`,
        label: "Set Intention",
        type: "textarea",
        placeholder: "Write your intention for today...",
      },
    ],
  },
  {
    id: "afternoon",
    title: "Afternoon",
    icon: "☀️",
    tasks: [
      { id: `d${dayNum}_ghusl`, label: "Ghusl", type: "checkbox" },
      { id: `d${dayNum}_dhuhr`, label: "Dhuhr Prayer", type: "checkbox" },
      { id: `d${dayNum}_asr`, label: "Asr Prayer", type: "checkbox" },
      {
        id: `d${dayNum}_charity`,
        label: "Charity / Help Someone",
        type: "checkbox",
      },
      {
        id: `d${dayNum}_salawat_pm`,
        label: "Salawat",
        type: "counter",
        goal: 100,
      },
    ],
  },
  {
    id: "evening",
    title: "Evening",
    icon: "🌆",
    tasks: [
      {
        id: `d${dayNum}_maghrib`,
        label: "Maghrib Prayer",
        type: "checkbox",
      },
      {
        id: `d${dayNum}_isha`,
        label: "Isha Prayer",
        type: "checkbox",
      },
      {
        id: `d${dayNum}_dua`,
        label: "Dua",
        type: "checkbox",
      },
      {
        id: `d${dayNum}_reflection`,
        label: "Reflection / Journaling",
        type: "textarea",
        placeholder: "Reflect on your day...",
      },
    ],
  },
  {
    id: "night",
    title: "Night",
    icon: "🌙",
    tasks: [
      {
        id: `d${dayNum}_istighfar`,
        label: "Istighfar",
        type: "counter",
        goal: 100,
      },
      {
        id: `d${dayNum}_salawat_night`,
        label: "Salawat (Night)",
        type: "counter",
        goal: 100,
      },
      {
        id: `d${dayNum}_tahajjud`,
        label: "Tahajjud Prayer",
        type: "checkbox",
      },
    ],
  },
];

const day9Sections: Section[] = [
  {
    id: "arafah",
    title: "Day of Arafah",
    icon: "🤲",
    tasks: [
      { id: "d9_fast", label: "Fast", type: "checkbox" },
      { id: "d9_fajr", label: "Fajr Prayer", type: "checkbox" },
      { id: "d9_ghusl", label: "Ghusl", type: "checkbox" },
      {
        id: "d9_dua_arafah",
        label: "Dua Arafah",
        type: "checkbox",
      },
      {
        id: "d9_ziyarat",
        label: "Ziyarat Imam Husayn (AS)",
        type: "checkbox",
      },
    ],
  },
];

const day10Sections: Section[] = [
  {
    id: "eid",
    title: "Eid al-Adha",
    icon: "🎊",
    tasks: [
      {
        id: "d10_ghusl",
        label: "Ghusl",
        type: "checkbox",
      },
      {
        id: "d10_eid_prayer",
        label: "Eid Prayer",
        type: "checkbox",
      },
      {
        id: "d10_clothes",
        label: "Wear Good Clothes & Fragrance",
        type: "checkbox",
      },
      {
        id: "d10_takbeer",
        label: "Recite Takbeer",
        type: "checkbox",
      },
    ],
  },
];

const moonPhases = [
  "🌑",
  "🌒",
  "🌓",
  "🌔",
  "🌕",
  "🌖",
  "🌗",
  "🌘",
  "🌕",
  "🌕",
];

const dayTitles = [
  { title: "First Day", subtitle: "Plant the seed of intention" },
  { title: "Second Day", subtitle: "Strengthen your resolve" },
  { title: "Third Day", subtitle: "Deepen your worship" },
  { title: "Fourth Day", subtitle: "Purify your heart" },
  { title: "Fifth Day", subtitle: "Increase your remembrance" },
  { title: "Sixth Day", subtitle: "Give generously" },
  { title: "Seventh Day", subtitle: "Seek forgiveness" },
  { title: "Eighth Day", subtitle: "Prepare your soul" },
  { title: "Day of Arafah", subtitle: "The Greatest Day" },
  { title: "Eid al-Adha", subtitle: "Celebrate & Give Thanks" },
];

export const ALL_DAYS: DayConfig[] = Array.from(
  { length: 10 },
  (_, i) => {
    const day = i + 1;

    return {
      day,
      title: dayTitles[i].title,
      subtitle: dayTitles[i].subtitle,
      moonPhase: moonPhases[i],
      sections:
        day <= 8
          ? standardSections(day)
          : day === 9
          ? day9Sections
          : day10Sections,
    };
  }
);

export interface TrackerState {
  checks: Record<string, boolean>;
  counters: Record<string, number>;
  texts: Record<string, string>;
  streak: number;
  lastCompletedDay: number | null;
  completedDays: number[];
}

export const defaultState: TrackerState = {
  checks: {},
  counters: {},
  texts: {},
  streak: 0,
  lastCompletedDay: null,
  completedDays: [],
};

export function calcDayProgress(
  day: DayConfig,
  state: TrackerState
): number {
  if (!state || !state.checks) return 0;

  const checkboxTasks = day.sections.flatMap((section) =>
    section.tasks.filter((task) => task.type === "checkbox")
  );

  if (checkboxTasks.length === 0) return 0;

  const completed = checkboxTasks.filter(
    (task) => state.checks[task.id]
  ).length;

  return Math.round(
    (completed / checkboxTasks.length) * 100
  );
}

export function calcOverallProgress(
  state: TrackerState
): number {
  if (!state || !state.checks) return 0;

  const allCheckboxes = ALL_DAYS.flatMap((day) =>
    day.sections.flatMap((section) =>
      section.tasks.filter((task) => task.type === "checkbox")
    )
  );

  if (allCheckboxes.length === 0) return 0;

  const completed = allCheckboxes.filter(
    (task) => state.checks[task.id]
  ).length;

  return Math.round(
    (completed / allCheckboxes.length) * 100
  );
}