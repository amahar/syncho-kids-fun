import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight, Bell, Bug, Calendar, Check, GraduationCap, HeartHandshake, Lightbulb, MessagesSquare, MonitorUp,
  PartyPopper, Radio, Smartphone, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  comparison, costPerSessionFirst90Days, easternNow, first90DaySessions, links, nextSession, officeGroups,
  program, programTotal, sessionSteps, sessionsPerWeek, weeklyMentorHours, type OfficeGroup,
} from "@/lib/academy-content";
import { WatchItBuild } from "@/components/site/WatchItBuild";
import founderPhoto from "@/assets/founder-mahar.jpg";

const INK = "var(--color-border)";

function SparkDoodle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
      <polygon points="23,12 15.9,9.8 17.5,2.5 12,7.5 6.5,2.5 8.1,9.8 1,12 8.1,14.2 6.5,21.5 12,16.5 17.5,21.5 15.9,14.2" />
    </svg>
  );
}

function PlusDoodle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      <polygon points="9,2 15,2 15,9 22,9 22,15 15,15 15,22 9,22 9,15 2,15 2,9 9,9" />
    </svg>
  );
}

function ZigzagDoodle({ className }: { className?: string }) {
  const d = "M3 14 L9 6 L15 14 L21 6 L27 14 L33 6 L39 14 L45 6";
  return (
    <svg viewBox="0 0 48 20" className={className} fill="none" aria-hidden="true">
      <path d={d} stroke={INK} strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} stroke="currentColor" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

export function FounderIntro() {
  return (
    <section id="founder" className="border-y-[2.5px] border-border bg-mint/30 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="mb-4 inline-block rounded-full bg-sun px-3 py-1 text-xs font-bold ink-border pop-sm">MEET THE FOUNDER</span>
        <h2 className="mb-10 font-display text-4xl font-bold sm:text-5xl">Why I built Syncho Academy</h2>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div className="group relative mx-auto w-full max-w-md">
            {/* Doodle accents peeking from behind the frame */}
            <SparkDoodle className="absolute -left-7 -top-7 z-20 h-14 w-14 -rotate-6 text-accent" />
            <PlusDoodle className="absolute -right-5 top-12 z-20 h-9 w-9 rotate-12 text-sun" />
            <ZigzagDoodle className="absolute -bottom-7 -right-6 z-20 h-9 w-28 rotate-6 text-primary" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-card ink-border pop">
              <img
                src={founderPhoto}
                alt="Mahar, founder of Syncho Academy, standing on a stone terrace overlooking a hillside city"
                width={900}
                height={1200}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[center_45%] transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
          <div className="space-y-5 text-lg text-muted-foreground">
            <h3 className="font-display text-2xl font-bold text-foreground">Hi, I'm Asim (Aw-sim), founder of Syncho Academy and a dad of two.</h3>
            <p>I started Syncho Academy because, as a parent, I kept seeing the same thing: kids finishing "coding" apps that never taught them to actually write code. Drag-and-drop blocks, gamified badges, nothing they could point to and say "I built that." I wanted something different: a place where a 9-year-old (or a 17-year-old) writes real HTML, CSS, and JavaScript by hand, gets stuck, gets unstuck by an actual human on a Zoom call (that human is me, since I run every live session), and finishes with something real. A website that's actually live on the internet.</p>
            <p>That's the approach we take with every lesson at Syncho. Not to make coding look easy, but to make it real, and to make kids proud of what they made.</p>
            <p className="font-display font-semibold text-foreground">Asim Mahar, Founder</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BeforeAfter() {
  return (
    <section id="before-after" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <span className="mb-4 inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold ink-border pop-sm">BEFORE / AFTER</span>
        <h2 className="font-display text-4xl font-bold sm:text-5xl">From blank file to live website</h2>
      </div>
      <WatchItBuild />
      <p className="mt-6 text-center text-lg text-muted-foreground">That blank screen is where every student starts. This is where they finish.</p>
    </section>
  );
}

/* ---------------------- LIVE MENTOR SESSIONS: THE VALUE ---------------------- */

const STEP_ICONS = [Bug, MonitorUp, Lightbulb, PartyPopper];
const STEP_COLORS = ["bg-sun", "bg-mint", "bg-accent", "bg-grape text-grape-foreground"];

export function OfficeHoursValue() {
  const stats = [
    { big: `${sessionsPerWeek}+`, label: "live mentor sessions every week, minimum", color: "bg-sun" },
    { big: `${weeklyMentorHours}+ hrs`, label: "of live, human help every week", color: "bg-mint" },
    { big: `~$${costPerSessionFirst90Days.toFixed(2)}`, label: `per live session in the first ${program.daysToWebsite} days*`, color: "bg-accent" },
  ];
  return (
    <section id="office-hours" className="border-y-[2.5px] border-border bg-accent/20 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-card px-3 py-1 text-xs font-bold ink-border pop-sm">
            <Radio className="h-4 w-4 text-primary" /> LIVE HELP · EVERY WEEK
          </span>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">Your child will never be stuck alone.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Stuck on a bug Tuesday night? Our founder is live on Zoom that evening. Live mentor sessions are built into
            Syncho. Not an upsell, not a someday-maybe. They're included for life, for as long as it takes your child to
            finish the course and beyond.
          </p>
        </div>

        <div className="mx-auto mb-8 flex w-fit flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-2xl bg-mint ink-border pop-sm px-5 py-3 text-center font-bold">
          <Check className="h-5 w-5 shrink-0" strokeWidth={3} />
          <span>Included in your plan, even during your {program.trialDays} free days.</span>
          <span className="font-semibold">No add-ons. No extra fees. Ever.</span>
        </div>

        {/* Stat strip */}
        <div className="grid gap-5 sm:grid-cols-3">
          {stats.map((s, i) => (
            <div key={s.label} className={`rounded-3xl ${s.color} ink-border pop-sm p-6 text-center`} style={{ transform: `rotate(${[-1, 0.5, -0.5][i]}deg)` }}>
              <div className="font-display text-5xl font-bold">{s.big}</div>
              <p className="mt-1 font-semibold">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          *Not an extra charge. It's what your ${programTotal} plan works out to if you only counted the first {program.daysToWebsite} days: ${programTotal} ÷ {first90DaySessions} live sessions.
          After that, sessions keep going for life at no extra cost.
        </p>

        {/* Minimum, not maximum */}
        <div className="mx-auto mt-8 flex max-w-3xl items-start gap-4 rounded-3xl bg-card ink-border pop-sm p-6">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sun ink-border font-display text-xl font-bold">{sessionsPerWeek}+</span>
          <div>
            <h3 className="font-display text-xl font-bold">{sessionsPerWeek} sessions a week is the minimum, not the limit.</h3>
            <p className="mt-1 text-muted-foreground">
              As more students join, we add more live sessions, and during school holidays there are even more. There will always be enough help to go around.
            </p>
          </div>
        </div>

        {/* Why it matters + founder commitment */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-card ink-border pop-sm p-7">
            <h3 className="font-display text-2xl font-bold">Kids don't quit coding because it's hard.</h3>
            <p className="mt-2 text-lg text-muted-foreground">They quit when they're stuck and nobody's there to ask. One stubborn bug turns into “I'm just not good at this.”</p>
            <ul className="mt-5 space-y-3">
              {[
                "No waiting days for an email reply",
                "No googling answers at 9 PM",
                "No “Can you help me?” at the kitchen table when you don't know JavaScript",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 font-semibold">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint ink-border">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl bg-sun/40 ink-border p-4 font-display text-lg font-bold">
              You don't need to know code. That's what live mentor sessions are for.
            </p>
          </div>

          <figure className="relative flex flex-col justify-between rounded-3xl bg-primary text-primary-foreground ink-border pop p-7">
            <span className="w-fit rounded-full bg-card text-card-foreground px-3 py-1 text-xs font-bold ink-border pop-sm">THE FOUNDER'S COMMITMENT</span>
            <blockquote className="mt-5 font-display text-2xl font-bold leading-snug sm:text-3xl">
              “I run these sessions myself. If your child is stuck, I want to see their screen, and I want them to leave knowing exactly how they fixed it.”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-4">
              <img src={founderPhoto} alt="" width={56} height={56} loading="lazy" className="h-14 w-14 rounded-full object-cover object-[center_30%] ink-border" />
              <div>
                <div className="font-display text-lg font-bold">Asim Mahar</div>
                <div className="text-sm opacity-90">Founder, Syncho Academy</div>
              </div>
            </figcaption>
          </figure>
        </div>

        {/* What happens in a session */}
        <div className="mt-16">
          <h3 className="mb-8 text-center font-display text-3xl font-bold sm:text-4xl">What actually happens in a session</h3>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sessionSteps.map((step, i) => {
              const Icon = STEP_ICONS[i];
              return (
                <li key={step.title} className="relative rounded-3xl bg-card ink-border pop-sm p-6">
                  <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${STEP_COLORS[i]} ink-border`}>
                    <Icon className="h-6 w-6" strokeWidth={2.5} />
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Step {i + 1}</div>
                  <h4 className="font-display text-xl font-bold">{step.title}</h4>
                  <p className="mt-1 text-muted-foreground">{step.body}</p>
                </li>
              );
            })}
          </ol>
          <p className="mt-6 text-center text-muted-foreground">Group-only sessions, grouped by age, and run personally by our founder every time.</p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ COMPARISON ------------------------------ */

function ComparisonCell({ value, highlight }: { value: string; highlight: boolean }) {
  if (value === "no") {
    return <span className="inline-flex items-center gap-1.5 text-muted-foreground"><X className="h-5 w-5 text-destructive" strokeWidth={3} /> No</span>;
  }
  if (highlight) {
    return <span className="inline-flex items-start gap-1.5 font-bold"><Check className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={3} /> {value === "yes" ? "Yes" : value}</span>;
  }
  return <span className="text-muted-foreground">{value.charAt(0).toUpperCase() + value.slice(1)}</span>;
}

export function ValueComparison() {
  const last = comparison.columns.length - 1;
  return (
    <section id="compare" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto mb-10 max-w-3xl text-center">
        <span className="mb-4 inline-block rounded-full bg-sun px-3 py-1 text-xs font-bold ink-border pop-sm">COMPARE</span>
        <h2 className="font-display text-4xl font-bold sm:text-5xl">Most programs leave kids on their own. We don't.</h2>
        <p className="mt-4 text-lg text-muted-foreground">Self-paced apps are cheap but silent when your child gets stuck. Private tutors help, but every hour costs more. Syncho gives you both, for one price.</p>
      </div>
      {/* Mobile: one card per row, Syncho answer first */}
      <ul className="grid gap-4 md:hidden">
        {comparison.rows.map((row) => (
          <li key={row.label} className="rounded-3xl bg-card ink-border pop-sm p-5">
            <h3 className="font-display text-lg font-bold">{row.label}</h3>
            <div className="mt-3 rounded-2xl bg-primary/10 p-3">
              <div className="text-xs font-bold uppercase tracking-wide text-primary">{comparison.columns[last]}</div>
              <ComparisonCell value={row.values[last]} highlight />
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              {comparison.columns.slice(0, last).map((c, i) => (
                <div key={c}>
                  <dt className="font-bold">{c}</dt>
                  <dd><ComparisonCell value={row.values[i]} highlight={false} /></dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
        <li className="rounded-3xl bg-card ink-border pop-sm p-5">
          <h3 className="font-display text-lg font-bold">{comparison.price.label}</h3>
          <div className="mt-3 rounded-2xl bg-primary/10 p-3">
            <div className="text-xs font-bold uppercase tracking-wide text-primary">{comparison.columns[last]}</div>
            <div className="font-display text-4xl font-bold text-primary">{comparison.price.values[last].big}</div>
            <div className="text-sm font-bold">{comparison.price.values[last].note}</div>
          </div>
          <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
            {comparison.columns.slice(0, last).map((c, i) => (
              <div key={c}>
                <dt className="font-bold">{c}</dt>
                <dd className="font-display text-2xl font-bold text-muted-foreground">{comparison.price.values[i].big}</dd>
                <dd className="text-muted-foreground">{comparison.price.values[i].note}</dd>
              </div>
            ))}
          </dl>
        </li>
      </ul>
      <div className="hidden overflow-x-auto rounded-3xl bg-card ink-border pop md:block">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr>
              <th className="p-4 sm:p-5"><span className="sr-only">Feature</span></th>
              {comparison.columns.map((c, i) => (
                <th key={c} scope="col" className={`p-4 font-display text-lg font-bold sm:p-5 ${i === last ? "bg-primary text-primary-foreground" : ""}`}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row) => (
              <tr key={row.label} className="border-t-2 border-border/20">
                <th scope="row" className="p-4 font-semibold sm:p-5">{row.label}</th>
                {row.values.map((v, i) => (
                  <td key={i} className={`p-4 sm:p-5 ${i === last ? "bg-primary/10" : ""}`}>
                    <ComparisonCell value={v} highlight={i === last} />
                  </td>
                ))}
              </tr>
            ))}
            <tr className="border-t-[2.5px] border-border">
              <th scope="row" className="p-4 font-display text-lg font-bold sm:p-5">{comparison.price.label}</th>
              {comparison.price.values.map((v, i) => (
                <td key={i} className={`p-4 sm:p-5 ${i === last ? "bg-primary/10" : ""}`}>
                  <div className={`font-display text-4xl font-bold ${i === last ? "text-primary" : "text-muted-foreground"}`}>{v.big}</div>
                  <div className={`mt-1 text-sm ${i === last ? "font-bold" : "text-muted-foreground"}`}>{v.note}</div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-center text-sm text-muted-foreground">Estimates: popular kids' coding apps and courses at ~$37/month; private coding tutors at a typical $40/hour, 1 hour a week for 50 weeks.</p>
    </section>
  );
}

/* ------------------------ LIVE MENTOR SESSIONS: SCHEDULE ------------------------ */

function formatWait(minutes: number) {
  const d = Math.floor(minutes / 1440);
  const h = Math.floor((minutes % 1440) / 60);
  const m = minutes % 60;
  if (d > 0) return `${d} day${d > 1 ? "s" : ""}${h ? ` ${h} hr` : ""}`;
  if (h > 0) return `${h} hr${m ? ` ${m} min` : ""}`;
  return `${m} min`;
}

function to12h(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

function NextSessionBadge({ group }: { group: OfficeGroup }) {
  // Computed after mount so server and client HTML match.
  const [next, setNext] = useState<ReturnType<typeof nextSession>>(null);
  useEffect(() => {
    const update = () => setNext(nextSession(group, easternNow(new Date())));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, [group]);
  return (
    <div className="mb-6 rounded-3xl bg-primary text-primary-foreground ink-border pop p-6" aria-live="polite">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-card opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-card" />
        </span>
        {next?.live ? "Live right now" : "Next live session"}
      </div>
      {/* Fixed-height placeholder until the client computes the time, so nothing jumps */}
      <div className="mt-2 font-display text-3xl font-bold sm:text-4xl">
        {next ? `${next.session.day}, ${to12h(next.session.start)} EST` : "\u00a0"}
      </div>
      <div className="mt-1 text-lg font-semibold opacity-95">
        {next ? (next.live ? `Happening now · until ${to12h(next.session.end)} EST` : `Starts in ${formatWait(next.minutesUntil)}`) : "\u00a0"}
      </div>
      <a href="#pricing" className="mt-4 inline-flex items-center gap-2 rounded-full bg-card px-5 py-2.5 font-bold text-card-foreground ink-border pop-sm pop-hover">
        Start free & join this one <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}

export function OfficeHoursSchedule() {
  return (
    <section id="schedule" className="border-y-[2.5px] border-border bg-mint/20 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-card px-3 py-1 text-xs font-bold ink-border pop-sm"><Calendar className="h-4 w-4" /> WEEKLY · EASTERN TIME</span>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">Live mentor sessions, grouped by age</h2>
          <p className="mt-4 text-lg text-muted-foreground">Kids learn best next to kids their own age, so each age group gets its own sessions.</p>
        </div>
        <div className="mx-auto mb-10 flex max-w-3xl items-start gap-3 rounded-2xl bg-sun ink-border pop-sm px-5 py-4 font-semibold">
          <span className="text-2xl" aria-hidden="true">📈</span>
          <p>
            <strong className="font-display text-lg">More sessions on the way.</strong> We add live mentor sessions as more students
            join, plus extra ones during school holidays, so there's always enough support for your child.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {officeGroups.map((group) => (
            <div key={group.name} className="flex flex-col">
              <h3 className="mb-3 font-display text-2xl font-bold">
                {group.name} sessions <span className="text-muted-foreground">(ages {group.minAge}–{group.maxAge})</span>
              </h3>
              {group.status === "open" ? (
                <>
                  <NextSessionBadge group={group} />
                  <div className="grid gap-4">
                    {group.sessions.map((session) => (
                      <div key={session.day} className="flex items-center justify-between gap-3 rounded-lg bg-card p-4 ink-border pop-sm">
                        <div>
                          <p className="font-display text-xl font-bold">{session.day}</p>
                          <p className="text-sm text-muted-foreground">{session.time} EST</p>
                        </div>
                        <Button asChild className="rounded-full font-bold ink-border pop-sm">
                          <a href="#pricing" aria-label={`Join ${group.name.toLowerCase()} ${session.day} session`}>Join <ArrowRight /></a>
                        </Button>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex flex-1 min-h-72 flex-col items-center justify-center rounded-3xl border-[2.5px] border-dashed border-border bg-card/70 p-8 text-center">
                  <span className="mb-4 rounded-full bg-sun px-3 py-1 text-xs font-bold ink-border pop-sm">COMING SOON</span>
                  <p className="font-display text-2xl font-bold">Senior live mentor sessions are on the way</p>
                  <p className="mt-2 max-w-sm text-muted-foreground">We're building a dedicated track and sessions for teens {group.minAge}–{group.maxAge}. Waitlist families hear first.</p>
                  <a href="#senior-waitlist" className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground ink-border pop-sm pop-hover">
                    <Bell className="h-4 w-4" /> Join the waitlist
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- WAITLISTS -------------------------------- */

export function SeniorWaitlistForm() {
  return <WaitlistForm action={links.seniorWaitlistFormUrl} idPrefix="senior" />;
}

function WaitlistForm({ action, idPrefix }: { action: string; idPrefix: string }) {
  const [notice, setNotice] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    if (!action) {
      e.preventDefault();
      setNotice("The waitlist isn't connected yet. Please check back soon.");
    }
  };

  return (
    <form action={action || undefined} method="post" onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <label className="sr-only" htmlFor={`${idPrefix}-waitlist-name`}>Parent first name</label>
      <input
        id={`${idPrefix}-waitlist-name`}
        name="form_submission[name]"
        autoComplete="given-name"
        placeholder="Your first name"
        className="min-w-0 flex-1 rounded-full bg-background px-5 py-3 font-semibold ink-border placeholder:text-muted-foreground focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
      />
      <label className="sr-only" htmlFor={`${idPrefix}-waitlist-email`}>Parent email</label>
      <input
        id={`${idPrefix}-waitlist-email`}
        name="form_submission[email]"
        type="email"
        required
        autoComplete="email"
        placeholder="you@email.com"
        className="min-w-0 flex-[1.4] rounded-full bg-background px-5 py-3 font-semibold ink-border placeholder:text-muted-foreground focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
      />
      <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 font-bold text-background ink-border pop-sm pop-hover">
        <Bell className="h-4 w-4" /> Notify me
      </button>
      {notice && <p role="status" className="text-sm font-semibold sm:basis-full">{notice}</p>}
    </form>
  );
}

/* -------------------------------- GIVING BACK -------------------------------- */

export function GivingBack() {
  return (
    <section id="giving" className="border-y-[2.5px] border-border bg-grape/15 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8">
        <div>
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-card px-3 py-1 text-xs font-bold ink-border pop-sm">
            <HeartHandshake className="h-4 w-4 text-primary" /> EDUCATION FOR EVERY CHILD
          </span>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">When your child learns, another child gets to learn too.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We started Syncho because we care about how kids learn. And we believe every child in the world deserves a
            great education, not just the ones whose families can pay for it.
          </p>
          <p className="mt-4 text-lg text-muted-foreground">
            So for every student who enrolls, we donate <strong className="text-foreground">${program.donationPerStudent}</strong> to
            a children's education charity. No extra cost to you. It comes out of what you already pay.
          </p>
        </div>
        <div className="rounded-[2rem] bg-primary text-primary-foreground ink-border pop p-8 text-center" style={{ transform: "rotate(1.5deg)" }}>
          <GraduationCap className="mx-auto h-10 w-10" strokeWidth={2.5} />
          <div className="mt-3 font-display text-7xl font-bold">${program.donationPerStudent}</div>
          <p className="mt-2 font-display text-xl font-bold">to children's education</p>
          <p className="mt-1 opacity-90">for every student who enrolls</p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- COMING SOON -------------------------------- */

export function ComingSoon() {
  return (
    <section id="coming-soon" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="mb-4 inline-block rounded-full bg-sun px-3 py-1 text-xs font-bold ink-border pop-sm">COMING SOON</span>
        <h2 className="font-display text-4xl font-bold sm:text-5xl">What we're building next</h2>
        <p className="mt-4 text-lg text-muted-foreground">Syncho keeps growing, and families who join now get every new feature included.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative rounded-[2rem] bg-card ink-border pop-sm p-8" style={{ transform: "rotate(-1deg)" }}>
          <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-mint ink-border pop-sm">
            <MessagesSquare className="h-7 w-7" strokeWidth={2.5} />
          </div>
          <h3 className="font-display text-2xl font-bold">Student chat: a community of young coders</h3>
          <p className="mt-2 text-muted-foreground">
            A place where students build together. They'll share what they're making, help each other through bugs, team up on
            side projects of their own, and get quick help from mentors right in the chat, between live sessions.
          </p>
          <ul className="mt-5 space-y-2">
            {["Collaborate and work on projects together", "Help each other (the best way to learn)", "Start side projects with friends", "Quick answers from mentors"].map((t) => (
              <li key={t} className="flex items-start gap-3 font-semibold">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint ink-border">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm font-bold text-primary">Included for every enrolled student when it launches.</p>
        </div>

        <div id="little-kids-waitlist" className="relative scroll-mt-24 rounded-[2rem] border-[2.5px] border-dashed border-border bg-card/80 p-8" style={{ transform: "rotate(1deg)" }}>
          <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent ink-border pop-sm">
            <Smartphone className="h-7 w-7" strokeWidth={2.5} />
          </div>
          <h3 className="font-display text-2xl font-bold">A coding app for ages 5–9</h3>
          <p className="mt-2 text-muted-foreground">
            Got a younger one who wants to join in? We're building a playful app that teaches little kids to think like coders,
            years before they're ready for Syncho Academy. Join the waitlist and you'll be the first to try it.
          </p>
          <div className="mt-6">
            <WaitlistForm action={links.littleKidsWaitlistFormUrl} idPrefix="little-kids" />
          </div>
        </div>
      </div>
    </section>
  );
}
