import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Experiment = {
  slug: string;
  month: string;
  number: string;
  status: string;
  title: string;
  question: string;
  summary: string;
  problem: string;
  hypothesis: string;
  criteria: string[];
  timebox: string;
  metrics: { value: string; label: string }[];
  updates: { date: string; title: string; text: string }[];
  lessons: string[];
  nextStep: string;
};

const experiments: Experiment[] = [
  {
    slug: "building-with-ai",
    month: "JANUARY 2026",
    number: "01",
    status: "ACTIVE",
    title: "Building with AI, deliberately",
    question: "Can AI accelerate solo development?",
    summary: "A month spent shipping real products with AI as a pair programmer — and measuring what actually improves.",
    problem: "Solo development creates useful momentum, but planning, implementation, and review can consume time that should go toward validating whether the product matters.",
    hypothesis: "AI will improve my shipping speed if I use it for implementation and repetitive analysis while keeping architecture, product decisions, and final quality review under my control.",
    criteria: ["Ship one genuinely useful tool", "Record at least ten focused build sessions", "Keep a written comparison of estimated and actual delivery time"],
    timebox: "31 days",
    metrics: [
      { value: "3", label: "Build sessions" },
      { value: "1", label: "Tool shipped" },
      { value: "6h", label: "Time saved" },
    ],
    updates: [
      { date: "JAN 18", title: "The first useful workflow", text: "After a week of experimentation, the clearest gain came from using AI to implement small, well-defined pieces rather than asking it to design whole features." },
      { date: "JAN 11", title: "A better use of constraints", text: "I documented the product constraints before prompting. This reduced revisions and made it easier to evaluate whether generated code was actually appropriate." },
      { date: "JAN 04", title: "Starting with a baseline", text: "I measured normal implementation time for a familiar feature before introducing AI into the process." },
    ],
    lessons: ["AI is fastest inside a clearly defined boundary.", "Review time does not disappear; it moves earlier and becomes more important.", "Speed only matters if it increases useful learning."],
    nextStep: "Continue for the rest of January, then decide whether to keep the workflow or redesign it.",
  },
  {
    slug: "talking-to-users",
    month: "FEBRUARY 2026",
    number: "02",
    status: "PLANNED",
    title: "Talk to 30 potential users",
    question: "Do customer conversations change what I build?",
    summary: "One month dedicated to listening before deciding on a product, with a target of thirty useful conversations.",
    problem: "Ideas become easier to defend the more time we spend with them. Without structured customer evidence, it is difficult to know whether a problem is real or simply familiar.",
    hypothesis: "Structured conversations will reveal a painful recurring problem that is more valuable than the idea I already have.",
    criteria: ["Complete 30 conversations", "Capture one quote per participant", "Identify at least three recurring problems"],
    timebox: "28 days",
    metrics: [
      { value: "0", label: "Interviews" },
      { value: "30", label: "Target" },
      { value: "3", label: "Patterns sought" },
    ],
    updates: [
      { date: "PREP", title: "Design the interview", text: "The first step will be to prepare neutral questions about recent behavior, existing workarounds, and costs of the problem." },
      { date: "PREP", title: "Choose an audience", text: "Recruitment will focus on one specific role instead of a broad audience with many unrelated problems." },
    ],
    lessons: ["The lesson section will be completed after the experiment rather than predicted in advance.", "Interview notes will include evidence, uncertainty, and contrary opinions."],
    nextStep: "Begin outreach at the start of the month and keep the first five calls exploratory.",
  },
  {
    slug: "tiny-saas",
    month: "MARCH 2026",
    number: "03",
    status: "PLANNED",
    title: "Ship a tiny SaaS",
    question: "Can a small tool find a first customer?",
    summary: "A deliberately small software product designed around one expensive problem and built for a specific first user.",
    problem: "Large product ambitions make validation slow and hide whether the core problem is valuable enough for someone to pay for.",
    hypothesis: "A narrow tool solving one expensive problem can earn its first paying customer without a large audience or team.",
    criteria: ["Define one payment-worthy outcome", "Launch to ten qualified people", "Reach the first successful payment"],
    timebox: "31 days",
    metrics: [
      { value: "0", label: "Users" },
      { value: "€0", label: "Revenue" },
      { value: "10", label: "Launch target" },
    ],
    updates: [
      { date: "PREP", title: "Wait for evidence", text: "This experiment will not be defined before February's interview findings reveal a credible problem." },
      { date: "PREP", title: "Keep the scope narrow", text: "The product will be judged on whether it solves one complete workflow, not whether it resembles a platform." },
    ],
    lessons: ["This section will record what happened after launch, not what is being hoped for now."],
    nextStep: "Select the smallest problem that repeatedly showed urgency, frequency, and willingness to change.",
  },
];

export function generateStaticParams() {
  return experiments.map((experiment) => ({ slug: experiment.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const experiment = experiments.find((item) => item.slug === slug);
    return {
      title: experiment ? `${experiment.title} — 12 Months` : "Experiment — 12 Months",
      description: experiment?.summary,
    };
  });
}

export default async function ExperimentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const experiment = experiments.find((item) => item.slug === slug);
  if (!experiment) notFound();

  return (
    <main className="detail-page">
      <header className="detail-header">
        <Link className="brand" href="/">
          <span className="brand-mark">12</span>
          <span>MONTHS</span>
        </Link>
        <Link className="back-link" href="/#experiments">← All experiments</Link>
      </header>

      <section className="detail-hero">
        <div className="detail-title">
          <p className="eyebrow">MONTH {experiment.number} · {experiment.month}</p>
          <span className="detail-status"><i /> {experiment.status}</span>
          <h1>{experiment.question}</h1>
        </div>
        <aside>
          <p>{experiment.summary}</p>
          <dl>
            <div><dt>Timebox</dt><dd>{experiment.timebox}</dd></div>
            <div><dt>Status</dt><dd>{experiment.status}</dd></div>
          </dl>
        </aside>
      </section>

      <section className="detail-metrics">
        {experiment.metrics.map((metric) => (
          <div key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </section>

      <section className="detail-content">
        <div className="detail-overview">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h2>Problem</h2>
            <p>{experiment.problem}</p>
          </div>
          <div>
            <h2>Hypothesis</h2>
            <p>{experiment.hypothesis}</p>
          </div>
          <div>
            <h2>Success criteria</h2>
            <ul>
              {experiment.criteria.map((criterion) => <li key={criterion}>{criterion}</li>)}
            </ul>
          </div>
        </div>

        <aside className="detail-index">
          <span>EXPERIMENT {experiment.number}</span>
          <span>01 / Overview</span>
          <span>02 / Build log</span>
          <span>03 / Lessons</span>
        </aside>
      </section>

      <section className="build-log">
        <div className="section-heading">
          <div>
            <p className="eyebrow">BUILD LOG</p>
            <h2>What happened.</h2>
          </div>
        </div>
        <div className="updates">
          {experiment.updates.map((update) => (
            <article key={update.title}>
              <time>{update.date}</time>
              <div>
                <h3>{update.title}</h3>
                <p>{update.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="lessons">
        <div>
          <p className="eyebrow">LESSONS LEARNED</p>
          <h2>What changed.</h2>
        </div>
        <ol>
          {experiment.lessons.map((lesson) => <li key={lesson}>{lesson}</li>)}
        </ol>
      </section>

      <section className="next-step">
        <p className="eyebrow">NEXT STEP</p>
        <blockquote>{experiment.nextStep}</blockquote>
        <Link href="/#experiments">Return to the year <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  );
}
