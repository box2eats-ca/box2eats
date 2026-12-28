// Weekly class timetable per gym, carried over from the old Shopify site's
// "Our Schedule" page (theme/templates/page.our-schedule.json, the
// ai_gen_block_bf7b439 schedule blocks). Times normalised to "6:00 PM" style;
// class names as the gym wrote them. Order follows the site nav.

export type ScheduleClass = { time: string; name: string };
export type ScheduleDay = { day: string; classes: ScheduleClass[] };
export type LocationSchedule = {
  slug: string;
  name: string;
  address: string;
  note?: string;
  days: ScheduleDay[];
};

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;

// Same classes every weekday, plus Saturday; Sunday closed.
function week(weekday: ScheduleClass[], saturday: ScheduleClass[]): ScheduleDay[] {
  return [
    ...WEEKDAYS.map((day) => ({ day, classes: weekday })),
    { day: "Saturday", classes: saturday },
    { day: "Sunday", classes: [] },
  ];
}

const c = (time: string, name: string): ScheduleClass => ({ time, name });

// White Rock: Kids Boxing at 4:00 PM runs Monday, Wednesday and Friday only.
// The 6:00 AM weekday Beast Camp was removed at the gym's request (2026-12-07).
// Weekday 9:00 AM She Hits runs at Cloverdale, not Langley (gym request, 2026-12-28).
const whiteRockWeekday = (kids: boolean): ScheduleClass[] => [
  c("11:00 AM", "Punch Out Parkinson's"),
  ...(kids ? [c("4:00 PM", "Kids Boxing")] : []),
  c("5:00 PM", "Fitness Boxing"),
  c("6:00 PM", "Technical Boxing"),
];

export const SCHEDULE: LocationSchedule[] = [
  {
    slug: "white-rock",
    name: "White Rock",
    address: "1522 Finley Street, Unit 216, White Rock, BC",
    note: "Second floor. Free underground parking: use the intercom and buzz 1216 when you arrive.",
    days: [
      { day: "Monday", classes: whiteRockWeekday(true) },
      { day: "Tuesday", classes: whiteRockWeekday(false) },
      { day: "Wednesday", classes: whiteRockWeekday(true) },
      { day: "Thursday", classes: whiteRockWeekday(false) },
      { day: "Friday", classes: whiteRockWeekday(true) },
      { day: "Saturday", classes: [c("9:00 AM", "She Hits"), c("10:00 AM", "Beast Camp")] },
      { day: "Sunday", classes: [] },
    ],
  },
  {
    slug: "langley-bypass",
    name: "Langley Bypass",
    address: "20560 Langley Bypass, Langley, BC",
    days: week(
      [
        c("9:00 AM", "Fitness Boxing"),
        c("11:00 AM", "Punch Out Parkinson's"),
        c("4:00 PM", "Kids Boxing"),
        c("5:00 PM", "Fitness Boxing"),
        c("6:00 PM", "Technical Boxing"),
        c("7:00 PM", "Youth Fitness & Confidence"),
      ],
      [c("10:00 AM", "Fitness Boxing")],
    ),
  },
  {
    slug: "cloverdale",
    name: "Cloverdale",
    address: "17767 64 Avenue, Unit 102, Cloverdale, BC",
    days: week(
      [
        c("6:00 AM", "Beast Camp"),
        c("9:00 AM", "She Hits"),
        c("5:00 PM", "Kids Boxing (Ages 6-11)"),
        c("6:00 PM", "Youth Fitness & Confidence"),
        c("7:00 PM", "Beast Camp"),
      ],
      [c("8:00 AM", "Beast Camp"), c("9:00 AM", "She Hits")],
    ),
  },
];
