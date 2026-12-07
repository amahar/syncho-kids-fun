// Approved program facts shared by the public pages.
export const program = {
  "minAge": 9,
  "maxAge": 17,
  "levelCount": 6,
  "aiStartLevel": 5,
  "hoursPerWeek": "2–3",
  "daysToWebsite": 90,
  "trialDays": 14,
  "installmentCount": 2,
  "installmentPrice": 97,
  /** Donated to a children's education charity for every enrolled (paying) student. */
  "donationPerStudent": 25
};

/** Everything a family ever pays: two monthly payments after the free trial. */
export const programTotal = program.installmentCount * program.installmentPrice;

// Kajabi links. Replace checkoutUrl with the new 14-day-free offer when it exists.
export const links = {
  checkoutUrl: "https://learn.syncho.ai/offers/FxDHkrZf/checkout",
  // Kajabi opt-in form for the senior (13–17) waitlist. Paste the form's submit URL here,
  // e.g. "https://learn.syncho.ai/forms/1234567/form_submissions". Empty = form shows a "not connected" notice.
  seniorWaitlistFormUrl: "",
  // Kajabi opt-in form for the ages 5–9 app waitlist. Same format as above.
  littleKidsWaitlistFormUrl: "",
};
export const projects = [
  {
    "level": "Level 1",
    "emoji": "🌐",
    "title": "About Me Page",
    "body": "Their very first website (name, photo, favorite things) built by hand in HTML.",
    "color": "bg-mint"
  },
  {
    "level": "Level 2",
    "emoji": "🛍️",
    "title": "Dream Shop",
    "body": "A fully styled online shop with custom colors, layout, and design. Real CSS, no templates.",
    "color": "bg-sun"
  },
  {
    "level": "Level 3",
    "emoji": "🎮",
    "title": "Quiz Game",
    "body": "An interactive quiz on any topic they choose, built from scratch in JavaScript.",
    "color": "bg-secondary"
  },
  {
    "level": "Level 4",
    "emoji": "✂️",
    "title": "Rock, Paper, Scissors Game",
    "body": "A playable game with score-tracking logic, where everything from Levels 1–4 comes together.",
    "color": "bg-primary text-primary-foreground"
  },
  {
    "level": "Level 5",
    "emoji": "🗳️",
    "title": "Fan Voting Page",
    "body": "A real multi-page website with working forms, debugged with the help of an AI coding assistant, used safely and deliberately for the first time.",
    "color": "bg-grape text-grape-foreground"
  },
  {
    "level": "Level 6",
    "emoji": "🕹️",
    "title": "Capstone Game, Published Live",
    "body": "A finished browser game, built from scratch and published to a real, live web address using GitHub Pages. This is the one they'll actually send to grandma.",
    "color": "bg-accent"
  }
];
export const faqs = [
  {
    "q": "What is Syncho Academy?",
    "a": "An online coding program where kids and teens 9–17 learn real JavaScript, HTML, and CSS to build websites and beginner-friendly web apps, then publish their own work live on the internet."
  },
  {
    "q": "Does my child need prior coding experience?",
    "a": "Zero. If your child can turn on a laptop or iPad, they're ready to start. We take care of the rest."
  },
  {
    "q": "Is this really for both a 9-year-old and a 17-year-old?",
    "a": "Yes. Everyone follows the same core curriculum, and live mentor sessions are grouped by age so students learn alongside kids at their own stage. Junior (9–12) enrollment and sessions are open now. Senior (13–17) sessions are coming soon. Join the waitlist and we'll email you first."
  },
  {
    "q": "Who runs the live sessions? Is my child safe?",
    "a": "Every live session is run personally by our founder, Asim Mahar, a dad of two himself. Live mentor sessions are group-only Zoom calls, grouped by age. We take child safety seriously and never share student data with third parties."
  },
  {
    "q": "When does my child use AI?",
    "a": "Not until Level 5, and only after a dedicated safety lesson. Before that, students learn to write real HTML, CSS, and JavaScript by hand, with no shortcuts. When AI is introduced, it's used as a debugging tool, not a way to skip learning."
  },
  {
    "q": "Will this help with regular schoolwork?",
    "a": "Yes. Coding builds critical thinking, problem-solving, and digital literacy that carry over to every subject."
  },
  {
    "q": "What equipment do we need?",
    "a": "A computer or laptop with a reliable internet connection. Most activities are browser-based."
  },
  {
    "q": "How do live mentor sessions work?",
    "a": "Junior sessions run live on Zoom at least three times a week, and we add more as more students join (plus extra sessions during school holidays). Your child brings a bug, a question, or a project to show off, shares their screen, and our founder guides them to the fix instead of just fixing it for them. Sessions are included in your plan from day one, even during the 14 free days, with no extra cost, ever."
  },
  {
    "q": "How does pricing work?",
    "a": "Your first 14 days are completely free. If you stay, it's two monthly payments of $97 ($194 total), and that's it. No subscription, no renewals. Your child keeps lifetime access to every lesson, every update, and every live mentor session."
  },
  {
    "q": "What if it's not a fit?",
    "a": "Cancel anytime during your 14 free days and you won't be charged a cent."
  }
];
export const featureCopy = [
  {
    "title": "6 full levels",
    "body": "Hundreds of code examples, quizzes, and real projects, from first webpage to a published game."
  },
  {
    "title": "AI coding assistant (Level 5+)",
    "body": "Once the fundamentals are solid, students learn to debug with AI the way real developers do. It's introduced deliberately, with safety first."
  },
  {
    "title": "Live mentor sessions with the founder",
    "body": "3+ live Zoom sessions every week to get unstuck and share work, run personally by our founder. Grouped by age, group-only, and included for life, even in your free trial."
  },
  {
    "title": "Parent updates",
    "body": "Weekly progress emails so you always know what your child is learning and building."
  },
  {
    "title": "Certificate + a live website",
    "body": "Students graduate with a shareable certificate and a real project published on the internet with its own URL."
  },
  {
    "title": "Lifetime access",
    "body": "Pay twice, keep everything forever: every lesson, every update, and every live mentor session. No subscription."
  }
];
export const pillarCopy = [
  {
    "title": "Real fundamentals first",
    "body": "Before any shortcuts, students learn to actually write HTML, CSS, and JavaScript by hand. No drag-and-drop, no templates."
  },
  {
    "title": "AI, when they're ready",
    "body": "Once the fundamentals are solid, students learn to use AI the way real developers do: as a debugging partner, not a crutch. It's introduced deliberately, with a dedicated safety lesson first."
  },
  {
    "title": "Build the future",
    "body": "Kids ship real websites and games instead of just watching tutorials. By graduation, their final project is published live on the internet with its own real URL."
  }
];
export type OfficeSession = {
  day: string;
  /** Display label, Eastern Time. */
  time: string;
  /** 24h Eastern Time start/end, used to compute the next live session. */
  start: string;
  end: string;
};

export type OfficeGroup = {
  name: string;
  minAge: number;
  maxAge: number;
  status: "open" | "coming-soon";
  sessions: OfficeSession[];
};

export const officeGroups: OfficeGroup[] = [
  {
    name: "Junior",
    minAge: 9,
    maxAge: 12,
    status: "open",
    sessions: [
      { day: "Tuesday", time: "5:30–7:00 PM", start: "17:30", end: "19:00" },
      { day: "Wednesday", time: "5:30–7:00 PM", start: "17:30", end: "19:00" },
      { day: "Saturday", time: "12:00–12:45 PM", start: "12:00", end: "12:45" },
    ],
  },
  {
    name: "Senior",
    minAge: 13,
    maxAge: 17,
    status: "coming-soon",
    sessions: [],
  },
];

const minutesOf = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** Live mentor minutes per week for a group. */
export function weeklyMentorMinutes(group: OfficeGroup): number {
  return group.sessions.reduce((sum, s) => sum + minutesOf(s.end) - minutesOf(s.start), 0);
}

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Current weekday + minutes-since-midnight in US Eastern time. */
export function easternNow(date: Date): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find(p => p.type === type)?.value ?? "";
  return { day: DAYS.indexOf(get("weekday")), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

/** The session that is live now, or the next one to start, with minutes until it starts (0 if live). */
export function nextSession(group: OfficeGroup, now: { day: number; minutes: number }) {
  const WEEK = 7 * 24 * 60;
  const nowAbs = now.day * 24 * 60 + now.minutes;
  let best: { session: OfficeSession; minutesUntil: number; live: boolean } | null = null;
  for (const session of group.sessions) {
    const startAbs = DAYS.indexOf(session.day) * 24 * 60 + minutesOf(session.start);
    const endAbs = startAbs + minutesOf(session.end) - minutesOf(session.start);
    if (nowAbs >= startAbs && nowAbs < endAbs) return { session, minutesUntil: 0, live: true };
    const until = (startAbs - nowAbs + WEEK) % WEEK;
    if (!best || until < best.minutesUntil) best = { session, minutesUntil: until, live: false };
  }
  return best;
}

export const juniorGroup = officeGroups[0];
export const sessionsPerWeek = juniorGroup.sessions.length;
/** Rounded-down hours of live mentor time each week (junior). */
export const weeklyMentorHours = Math.floor((weeklyMentorMinutes(juniorGroup) / 60) * 2) / 2;
/** Minimum live sessions in the 90 days it takes to reach a live website (whole weeks only). */
export const first90DaySessions = sessionsPerWeek * Math.floor(program.daysToWebsite / 7);
/** Cost per live session if a family only counted those first 90 days, rounded up to the cent. */
export const costPerSessionFirst90Days = Math.ceil((programTotal / first90DaySessions) * 100) / 100;

export const sessionSteps = [
  { title: "Bring the bug", body: "Stuck on a lesson, a broken game, or a wild idea? Your child joins the Zoom with it." },
  { title: "Share the screen", body: "Our founder looks at their actual code, not a generic answer from a forum." },
  { title: "Guided, not fixed", body: "He asks the right questions so your child finds the fix themselves. That's how it sticks." },
  { title: "Leave unstuck", body: "Working code, a new skill, and the confidence to keep going on their own." },
];

export const comparison = {
  columns: ["Self-paced coding apps", "Private coding tutor", "Syncho Academy"],
  rows: [
    { label: "A real human to help when they're stuck", values: ["no", "1 hour, when booked", "3+ live sessions every week"] },
    { label: "Learning alongside kids their own age", values: ["no", "No, 1-on-1 only", "yes"] },
    { label: "Structured path to a published live website", values: ["varies", "depends on tutor", "6 levels, start to finish"] },
    { label: "Help from the person who built the curriculum", values: ["no", "no", "Asim, the founder, in every session"] },
    { label: "Weekly parent progress updates", values: ["rarely", "varies", "yes"] },
  ],
  // Year-one cost. Assumptions are shown under the table: apps/courses ~$37/mo; tutor 1 hr/week × 50 weeks at $40/hr.
  price: {
    label: "What you pay in year one",
    values: [
      { big: "$440+", note: "and again every year, with no live help" },
      { big: "$2,000+", note: "for just 1 hour a week" },
      { big: "$194", note: "once, with 3+ live sessions a week for life" },
    ],
  },
};

export const pricingIncludes = [
  "Personalized learning platform",
  "Live mentor sessions with the founder 3+ times a week, included for life",
  "Short on-demand lessons + project feedback",
  "Structured 6-level curriculum",
  "Certificate upon completion, plus a live published project",
  "Lifetime access: no subscription, no renewals"
];

export const fitCheck = {
  yes: [
    "Kids and teens 9–17 who love building, tinkering, or asking questions",
    "Total beginners (zero coding experience required)",
    "Minecraft, Roblox or block-coding kids ready to type real code",
    "Parents who want a real human to help when their child gets stuck",
    "Busy families that want 2–3 focused hours a week",
  ],
  no: [
    "Children under 9",
    "Families ready to spend thousands on private 1-on-1 tutoring",
    "Parents who want their child to just watch passive videos",
    "Parents looking for a screen-time babysitter",
    "Anyone hoping for a magic shortcut (real skills take real practice)",
  ],
};
