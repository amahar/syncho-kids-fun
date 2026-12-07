import { createFileRoute } from "@tanstack/react-router";
import {
  Sparkles, Rocket, Code2, Bot, Users, MessageCircle,
  Trophy, Check, Star, Zap, Heart, PlayCircle,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StickyMobileCTA } from "@/components/site/StickyMobileCTA";
import {
  FounderIntro, BeforeAfter, OfficeHoursValue, ValueComparison, OfficeHoursSchedule, SeniorWaitlistForm,
  GivingBack, ComingSoon,
} from "@/components/site/AcademySections";
import {
  projects as approvedProjects, faqs as approvedFaqs, featureCopy, pillarCopy, pricingIncludes, program, programTotal,
  links, sessionsPerWeek, fitCheck,
} from "@/lib/academy-content";
import heroKids from "@/assets/hero-kids.png";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [{"title": "Syncho Academy | Kids Learn to Code by Building Websites with AI (Ages 9–17)"}, 
          {"name": "description", "content": "A fun, beginner-friendly online program where kids and teens 9–17 build real websites and apps, then publish them live on the internet. Their own live website in 90 days, founder-led live mentor sessions 3+ times a week, parent updates. Start with 14 days free."},
          {"property": "og:title", "content": "Syncho Academy | Kids Learn to Code by Building Websites with AI (Ages 9–17)"}, 
          {"property": "og:description", "content": "Ages 9–17 build real websites & apps, and publish them live. Their own live website in 90 days, founder-led live help 3+ times a week, parent progress reports. 14 days free."},
          {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"},
          {"property": "og:url", "content": "https://syncho.ai/"},
          {"property": "og:image", "content": "https://syncho.ai/og-image.jpg"},
          {"property": "og:image:width", "content": "1024"}, {"property": "og:image:height", "content": "537"},
          {"property": "og:image:alt", "content": "Syncho Academy: kids ages 9–17 learn to build real websites"},
          {"name": "twitter:image", "content": "https://syncho.ai/og-image.jpg"}],
    links: [{ rel: "canonical", href: "https://syncho.ai/" }],
  }),
  component: Index,
});

const TRUST = ["Ages 9–17", "No experience needed", "2–3 hrs / week", "Live website in 90 days", "100% Online", "Live help 3+ times a week"];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <main>
        {/* Order: show it → how long → what they build → live help → proof → who → why → fit → value → price → giving → next */}
        <Hero />
        <Marquee />
        <BeforeAfter />
        <HowItWorks />
        <Projects />
        <OfficeHoursValue />
        <Testimonials />
        <FounderIntro />
        <Pillars />
        <WhoFor />
        <WhatYouGet />
        <ValueComparison />
        <OfficeHoursSchedule />
        <Pricing />
        <GivingBack />
        <FAQ />
        <ComingSoon />
        <FinalCTA />
      </main>
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}

/* -------------------------------- HERO -------------------------------- */
function Hero() {
  return (
    <section id="hero" className="relative">
      <div className="absolute inset-0 dot-paper opacity-60" />
      <div className="absolute top-20 -left-16 h-72 w-72 bg-sun/40 animate-blob -z-0" />
      <div className="absolute top-40 -right-20 h-80 w-80 bg-accent/30 animate-blob -z-0" style={{ animationDelay: "-4s" }} />
      <div className="absolute bottom-0 left-1/3 h-64 w-64 bg-grape/20 animate-blob -z-0" style={{ animationDelay: "-8s" }} />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-sun ink-border pop-sm px-4 py-1.5 mb-6 animate-wobble" style={{ ["--r" as string]: "0deg" }}>
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-bold">Live help {sessionsPerWeek}+ times a week · {program.trialDays} days free</span>
          </div>

          <h1 className="font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-[3.6rem] xl:text-[4rem]">
            From zero to{" "}
            {/* Background highlight (not an absolute bar) so it follows the phrase when it wraps */}
            <span className="bg-[linear-gradient(transparent_64%,var(--color-accent)_64%,var(--color-accent)_90%,transparent_90%)] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
              their own website and&nbsp;games
            </span>{" "}
            in {program.daysToWebsite}&nbsp;days<span className="inline-block animate-wobble ml-2"></span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
            Syncho Academy teaches kids and teens <strong className="whitespace-nowrap text-foreground">9–17</strong> to write real code, not drag blocks around. Just{" "}
            <strong className="whitespace-nowrap text-foreground">{program.hoursPerWeek} hours</strong> <strong className="text-foreground">a week</strong>, no experience needed.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-4 text-base font-bold ink-border pop pop-hover"
            >
              <Rocket className="h-5 w-5" />
              Start {program.trialDays} days free
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-full bg-card text-foreground px-7 py-4 text-base font-bold ink-border pop-sm pop-hover"
            >
              <PlayCircle className="h-5 w-5" />
              See how it works
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-muted-foreground">
            <div className="flex items-center gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4 fill-sun text-sun" />
              ))}
            </div>
            <span>Loved by parents &amp; kids · Live help every week</span>
          </div>

        </div>

        <div className="relative flex items-center justify-center px-2 sm:px-10">
          <div className="absolute top-2 left-4 sm:left-2 rotate-[-8deg] rounded-2xl bg-mint ink-border pop-sm px-3 py-2 text-sm font-bold animate-float z-10" style={{ ["--r" as string]: "-8deg" } as React.CSSProperties}>
            ⚡ Real projects
          </div>
          <div className="absolute bottom-4 right-4 sm:right-2 rotate-[6deg] rounded-2xl bg-grape text-grape-foreground ink-border pop-sm px-3 py-2 text-sm font-bold animate-float z-10" style={{ animationDelay: "-2s", ["--r" as string]: "6deg" } as React.CSSProperties}>
            🌐 Published live
          </div>
          <div className="absolute top-1/2 right-2 sm:right-0 rotate-[10deg] rounded-2xl bg-sun ink-border pop-sm px-3 py-2 text-sm font-bold animate-float z-10" style={{ animationDelay: "-3.5s", ["--r" as string]: "10deg" } as React.CSSProperties}>
            🏆 Certificate
          </div>

          <div className="relative w-full max-w-lg rounded-[2rem] bg-card ink-border pop p-6">
            <img
              src={heroKids}
              alt="Three happy kids coding together with AI"
              width={1024}
              height={1024}
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- MARQUEE ------------------------------ */
function Marquee() {
  const items = [...TRUST, ...TRUST, ...TRUST];
  return (
    <div className="border-y-[2.5px] border-border bg-foreground text-background py-4 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap gap-10 font-display text-lg font-semibold">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <span>{t}</span>
            <Sparkles className="h-5 w-5 text-sun" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------- PILLARS ------------------------------ */
function Pillars() {
  const pillars = pillarCopy.map((p, i) => ({ ...p, icon: [Code2, Bot, Rocket][i], color: ["bg-mint", "bg-accent", "bg-sun"][i] }));

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center mb-12">
        <span className="inline-block bg-grape text-grape-foreground rounded-full px-3 py-1 text-xs font-bold ink-border pop-sm mb-4">
          WHY SYNCHO
        </span>
        <h2 className="font-display text-4xl font-bold sm:text-5xl">
          The skills{" "}
          <span className="bg-[linear-gradient(transparent_62%,color-mix(in_oklab,var(--color-primary)_30%,transparent)_62%,color-mix(in_oklab,var(--color-primary)_30%,transparent)_92%,transparent_92%)] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
            every future job
          </span>{" "}
          needs
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Doctor, designer, founder, engineer: every career is becoming a tech career. Syncho gives kids the real thing early:
          code they write themselves, AI they know how to use responsibly, and work the world can actually see.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {pillars.map((p, i) => (
          <div
            key={p.title}
            className="relative rounded-3xl bg-card ink-border pop-sm pop-hover p-7"
            style={{ transform: `rotate(${i % 2 === 0 ? "-1deg" : "1deg"})` }}
          >
            <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${p.color} ink-border pop-sm`}>
              <p.icon className="h-7 w-7" strokeWidth={2.5} />
            </div>
            <h3 className="font-display text-2xl font-bold">{p.title}</h3>
            <p className="mt-2 text-muted-foreground">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------ WHO FOR ------------------------------- */
function WhoFor() {
  return (
    <section id="fit" className="bg-secondary/30 border-y-[2.5px] border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <span className="inline-block bg-primary text-primary-foreground rounded-full px-3 py-1 text-xs font-bold ink-border pop-sm mb-4">
            IS THIS RIGHT FOR YOUR CHILD?
          </span>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">
            Made for curious kids and teens <span className="text-primary">9–17</span>
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-card ink-border pop-sm p-7" style={{ transform: "rotate(-1deg)" }}>
            <h3 className="font-display text-2xl font-bold mb-4">✅ Perfect if…</h3>
            <ul className="space-y-3">
              {fitCheck.yes.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-mint ink-border shrink-0">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <span className="font-semibold">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-card ink-border pop-sm p-7" style={{ transform: "rotate(1deg)" }}>
            <h3 className="font-display text-2xl font-bold mb-4">🚫 Probably not for…</h3>
            <ul className="space-y-3">
              {fitCheck.no.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-destructive/20 ink-border shrink-0 font-bold" aria-hidden="true">
                    ×
                  </span>
                  <span className="font-semibold text-muted-foreground">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-10 w-fit rounded-2xl sm:rounded-full bg-card px-5 py-2.5 text-center text-sm font-semibold ink-border pop-sm">
          🧒 Ages 9–12 can start today · 🧑‍🎓 Teens 13–17: senior track coming soon.{" "}
          <a href="#senior-waitlist" className="font-bold text-primary underline underline-offset-2">Join the waitlist</a>
        </p>
      </div>
    </section>
  );
}

/* ----------------------------- TESTIMONIALS --------------------------- */
// Parent stories approved in the supplied website copy.
function Testimonials() {
  const testimonials = [
    {
      quote: "My 11-year-old built her own website in 3 weeks. She showed it to her whole class. I've never seen her more proud of anything she's made.",
      name: "Sara M.",
      role: "Mom of Maya, age 11",
      stars: 5,
    },
    {
      quote: "We've tried coding apps before and they always quit after a week. Two months in, my son still looks forward to it every Tuesday. That says everything.",
      name: "James T.",
      role: "Dad of Eli, age 13",
      stars: 5,
    },
    {
      quote: "The live mentor sessions are worth the price alone. My daughter had Asim, the founder himself, help her debug her first game. She was ecstatic, and so was I.",
      name: "Rekha P.",
      role: "Mom of Asha, age 12",
      stars: 5,
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center mb-12">
        <span className="inline-block bg-sun text-sun-foreground rounded-full px-3 py-1 text-xs font-bold ink-border pop-sm mb-4">
          PARENT STORIES
        </span>
        <h2 className="font-display text-4xl font-bold sm:text-5xl">
          Don't take our word for it
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Here's what parents say after the first month.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="relative rounded-3xl bg-card ink-border pop-sm p-7 flex flex-col gap-4"
            style={{ transform: `rotate(${i % 2 === 0 ? "-1deg" : "1deg"})` }}
          >
            <div className="flex gap-1">
              {Array.from({ length: t.stars }).map((_, s) => (
                <Star key={s} className="h-4 w-4 fill-sun text-sun" />
              ))}
            </div>
            <p className="text-muted-foreground flex-1">"{t.quote}"</p>
            <div>
              <div className="font-display font-bold">{t.name}</div>
              <div className="text-sm text-muted-foreground">{t.role}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------ PROJECTS ------------------------------ */
function Projects() {
  const projects = approvedProjects;

  return (
    <section className="bg-secondary/30 border-y-[2.5px] border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <span className="inline-block bg-accent rounded-full px-3 py-1 text-xs font-bold ink-border pop-sm mb-4">
            WHAT THEY BUILD
          </span>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">
            Real projects.{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Real pride. Six levels, six real builds.</span>
              <span className="absolute inset-x-0 bottom-1 h-3 bg-primary/30 -z-0 rounded" />
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Not just videos and quizzes. Your child ships things they can show the world, and by the end, publishes their work live.
          </p>
        </div>
        <p className="mb-8 text-center text-muted-foreground">No blocks. No drag-and-drop. Real HTML, CSS, and JavaScript, the same languages professional developers use every day.</p>
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <div
              key={i}
              className="rounded-3xl bg-card ink-border pop-sm pop-hover p-7"
              style={{ transform: `rotate(${i % 2 === 0 ? "-1deg" : "1deg"})` }}
            >
              <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${p.color} ink-border pop-sm text-2xl`}>
                {p.emoji}
              </div>
              <div className="text-xs font-bold text-muted-foreground mb-1 uppercase tracking-wide">{p.level}</div>
              <h3 className="font-display text-2xl font-bold">{p.title}</h3>
              <p className="mt-2 text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ HOW IT WORKS -------------------------- */
function HowItWorks() {
  const steps = [
    { n: "1", title: "Sign up", body: `Start your ${program.trialDays} free days and begin Level 1 instantly.`, color: "bg-primary text-primary-foreground" },
    { n: "2", title: "Learn", body: "Bite-size lessons + parent progress emails.", color: "bg-accent" },
    { n: "3", title: "Quiz", body: "Quick checks lock in the concepts.", color: "bg-sun" },
    { n: "4", title: "Build", body: "Real websites, mini-games, and showcase projects.", color: "bg-mint" },
    { n: "5", title: "Get help", body: `Drop into LIVE mentor sessions with the founder ${sessionsPerWeek}+ times a week, included for life.`, color: "bg-grape text-grape-foreground" },
    { n: "6", title: "Earn it", body: "Finish strong with a certificate and a live, published project to show off.", color: "bg-secondary" },
  ];
  return (
    <section id="how" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center mb-12">
        <span className="inline-block bg-mint rounded-full px-3 py-1 text-xs font-bold ink-border pop-sm mb-4">
          HOW IT WORKS
        </span>
        <h2 className="font-display text-4xl font-bold sm:text-5xl">
          From zero to their own live website in <span className="text-primary">{program.daysToWebsite} days</span>
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">No guessing how long it takes. Here's the path, at {program.hoursPerWeek} hours a week.</p>
      </div>
      <div className="mb-10 grid gap-4 sm:grid-cols-3">
        {[
          { big: "Day 1", label: "Their very first webpage, written by hand", color: "bg-sun" },
          { big: `${program.hoursPerWeek} hrs`, label: "a week of lessons, projects, and live help", color: "bg-mint" },
          { big: `Day ${program.daysToWebsite}`, label: "Their own website, live on the internet", color: "bg-accent" },
        ].map((m) => (
          <div key={m.big} className={`rounded-3xl ${m.color} ink-border pop-sm p-5 text-center`}>
            <div className="font-display text-4xl font-bold">{m.big}</div>
            <p className="mt-1 font-semibold">{m.label}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((s) => (
          <div key={s.n} className="rounded-3xl bg-card ink-border pop-sm pop-hover p-6">
            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${s.color} ink-border font-display text-xl font-bold mb-4`}>
              {s.n}
            </div>
            <h3 className="font-display text-2xl font-bold">{s.title}</h3>
            <p className="mt-1 text-muted-foreground">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------- WHAT YOU GET --------------------------- */
function WhatYouGet() {
  const features = featureCopy.map((f, i) => ({ ...f, icon: [Code2, Zap, Users, MessageCircle, Trophy, Heart][i] }));
  return (
    <section id="what" className="bg-foreground text-background py-20 border-y-[2.5px] border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <span className="inline-block bg-sun text-sun-foreground rounded-full px-3 py-1 text-xs font-bold ink-border pop-sm mb-4">
            WHAT YOU GET
          </span>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">
            One price. <span className="text-sun">Everything included.</span>
          </h2>
          <p className="mt-4 text-lg text-background/80">
            No upsells, no add-ons, no “premium tier” later. Every lesson, every live session, and every update is yours
            for life.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-3xl bg-card text-card-foreground ink-border pop-sm pop-hover p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground ink-border">
                <f.icon className="h-6 w-6" strokeWidth={2.5} />
              </div>
              <h3 className="font-display text-xl font-bold">{f.title}</h3>
              <p className="mt-1 text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- PRICING ------------------------------ */
function Pricing() {
  const includes = pricingIncludes;
  return (
    <section id="pricing" className="relative py-20 grid-paper">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block bg-primary text-primary-foreground rounded-full px-3 py-1 text-xs font-bold ink-border pop-sm mb-4">
            START TODAY
          </span>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">Start free. Pay twice. Keep it forever.</h2>
          <p className="mt-3 text-lg text-muted-foreground">{program.trialDays} days free, then two payments. No subscription, ever.</p>
        </div>

        <div className="relative rounded-[2rem] bg-card ink-border pop p-8 sm:p-10">
          <div className="absolute -top-4 left-8 bg-sun ink-border rounded-full px-4 py-1 text-sm font-bold pop-sm rotate-[-3deg]">
            🧒 Junior Program · Ages 9–12
          </div>
          <div className="grid gap-8 md:grid-cols-2 items-start">
            <div>
              <div className="font-display text-2xl font-bold">Full program + live mentor sessions</div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-6xl font-bold text-primary">Free</span>
                <span className="text-muted-foreground">for {program.trialDays} days</span>
              </div>
              <p className="mt-4 text-muted-foreground">
                Then <strong className="text-foreground">{program.installmentCount} monthly payments of ${program.installmentPrice}</strong>{" "}
                (${programTotal} total). That's it: lifetime access, no renewals.
              </p>
              <div className="mt-4 rounded-2xl bg-mint/40 ink-border p-4 text-sm font-semibold">
                📅 Includes live mentor sessions {sessionsPerWeek}+ times every week, starting in your free trial and for life. No add-ons, ever.
              </div>
              <a
                href={links.checkoutUrl}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-4 text-lg font-bold ink-border pop pop-hover"
              >
                <Rocket className="h-5 w-5" />
                Start {program.trialDays} days free
              </a>
              <p className="mt-3 text-center text-sm text-muted-foreground">
                Cancel within {program.trialDays} days and pay $0
              </p>
            </div>
            <ul className="space-y-3">
              {includes.map((i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-mint ink-border shrink-0">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <span className="font-semibold">{i}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div id="senior-waitlist" className="relative mt-10 scroll-mt-24 rounded-[2rem] border-[2.5px] border-dashed border-border bg-card/80 p-8 sm:p-10">
          <div className="absolute -top-4 left-8 bg-grape text-grape-foreground ink-border rounded-full px-4 py-1 text-sm font-bold pop-sm rotate-[2deg]">
            🔒 Coming soon
          </div>
          <div className="font-display text-2xl font-bold">Senior Program · Ages 13–17</div>
          <p className="mt-2 text-muted-foreground">
            A teen track with its own live mentor sessions is on the way. Join the waitlist and you'll be the first to know when
            enrollment opens.
          </p>
          <div className="mt-5">
            <SeniorWaitlistForm />
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- FAQ -------------------------------- */
function FAQ() {
  const faqs = approvedFaqs;
  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <span className="inline-block bg-grape text-grape-foreground rounded-full px-3 py-1 text-xs font-bold ink-border pop-sm mb-4">
          QUESTIONS
        </span>
        <h2 className="font-display text-4xl font-bold sm:text-5xl">Parents ask, we answer</h2>
      </div>
      <div className="grid gap-4">
        {faqs.map((f, i) => (
          <details
            key={i}
            className="group rounded-2xl bg-card ink-border pop-sm p-5 open:bg-sun/30 transition-colors"
          >
            <summary className="flex cursor-pointer items-center justify-between gap-4 list-none">
              <h3 className="font-display text-lg font-bold">{f.q}</h3>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground ink-border font-bold text-xl group-open:rotate-45 transition-transform">
                +
              </span>
            </summary>
            <p className="mt-3 text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------- CTA --------------------------------- */
function FinalCTA() {
  return (
    <section id="final-cta" className="px-4 pb-20 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-5xl rounded-[2rem] bg-primary text-primary-foreground ink-border pop p-10 sm:p-16 text-center overflow-hidden">
        <div className="absolute top-6 left-8 animate-float text-4xl" style={{ ["--r" as string]: "-15deg" } as React.CSSProperties}>⭐</div>
        <div className="absolute bottom-8 right-10 animate-float text-4xl" style={{ animationDelay: "-2s", ["--r" as string]: "12deg" } as React.CSSProperties}>🚀</div>
        <div className="absolute top-1/2 right-6 animate-float text-3xl" style={{ animationDelay: "-3s", ["--r" as string]: "20deg" } as React.CSSProperties}>✨</div>

        <h2 className="font-display text-4xl font-bold sm:text-6xl">Your child's first line of code is 5 minutes away.</h2>
        <p className="mt-4 text-lg sm:text-xl opacity-95">
          Start with {program.trialDays} days free, live mentor sessions included. Not a fit? Cancel before day {program.trialDays} and pay nothing.
        </p>
        <a
          href={links.checkoutUrl}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-card text-card-foreground px-8 py-5 text-lg font-bold ink-border pop pop-hover"
        >
          <Sparkles className="h-5 w-5" />
          Start {program.trialDays} days free
        </a>
        <p className="mt-4 text-sm opacity-90">Then {program.installmentCount} × ${program.installmentPrice} · No subscription · Keep everything forever</p>
      </div>
    </section>
  );
}
