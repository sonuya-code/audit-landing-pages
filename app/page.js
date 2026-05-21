// ─────────────────────────────────────────────────────────────
//  Loom Audit Landing Page
//  Stack: Next.js 14 App Router · Tailwind CSS · No TypeScript
//  Performance targets: Lighthouse 90+ · CWV green
// ─────────────────────────────────────────────────────────────


// ─── Data ────────────────────────────────────────────────────

const PROBLEMS = [
  {
    icon: (
      <svg
        aria-hidden="true"
        className="w-6 h-6 text-indigo-600"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: 'Slow load times bleed revenue',
    body: 'Every extra second of load time costs ~7% in conversions. Most SaaS sites fail Core Web Vitals without even knowing it.',
  },
  {
    icon: (
      <svg
        aria-hidden="true"
        className="w-6 h-6 text-indigo-600"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: 'Confusing UX drives users away',
    body: 'If a visitor can\'t understand your value prop in 10 seconds, they\'re gone. Confusing nav, poor hierarchy, and weak CTAs silently kill signups.',
  },
  {
    icon: (
      <svg
        aria-hidden="true"
        className="w-6 h-6 text-indigo-600"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"
        />
      </svg>
    ),
    title: 'High bounce = wasted ad spend',
    body: 'Paying for traffic that bounces in 3 seconds is burning money. A slow, unclear site makes every growth channel less effective.',
  },
]

const DELIVERABLES = [
  {
    num: '01',
    title: '5-minute Loom walkthrough',
    body: 'A recorded video audit of your site delivered to your inbox. Watch it on your own time. Share it with your team.',
  },
  {
    num: '02',
    title: 'Performance deep-dive',
    body: 'We check page speed, Core Web Vitals (LCP, CLS, FID), mobile scores, and third-party script bloat.',
  },
  {
    num: '03',
    title: 'UX issues surfaced',
    body: 'Navigation clarity, value proposition strength, CTA placement, friction points, and visual hierarchy — all reviewed.',
  },
  {
    num: '04',
    title: 'Ranked, actionable fixes',
    body: 'Not vague suggestions. Specific things to fix, ordered by impact. You\'ll know exactly what to tackle first.',
  },
]

const STEPS = [
  {
    step: '1',
    title: 'Submit your URL',
    body: 'Fill out a short form with your site URL and any specific areas of concern. Takes 30 seconds.',
  },
  {
    step: '2',
    title: 'We audit within 24h',
    body: 'We run a full performance and UX review. No automated tools — a real, experienced eye on your site.',
  },
  {
    step: '3',
    title: 'Watch your Loom',
    body: 'You receive a 5-minute Loom video with clear findings and prioritised fixes. No calls needed.',
  },
]

const TRUST_BADGES = [
  'No credit card',
  'No calls required',
  'Delivered in 24h',
  'No commitments',
]

// ─── Reusable Components ─────────────────────────────────────

/**
 * Primary CTA button — consistent across the page.
 * Uses an anchor tag so it works without JS.
 */
function CTAButton({ size = 'default', className = '', label = 'Get Free 5-min Audit →' }) {
  const base =
    'inline-flex items-center justify-center font-semibold rounded-lg transition-colors duration-150 ' +
    'bg-indigo-600 text-white hover:bg-indigo-700 ' +
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'

  const sizes = {
    sm: 'px-5 py-2.5 text-sm',
    default: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <a href="#audit-form" className={`${base} ${sizes[size]} ${className}`}>
      {label}
    </a>
  )
}

// ─── Page ────────────────────────────────────────────────────

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">

      {/* ══════════════════════════════════════════════
          NAV — sticky, blurred glass effect
      ══════════════════════════════════════════════ */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Wordmark */}
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-600 text-white text-xs font-bold"
            >
              GA
            </span>
            <span className="text-lg font-bold tracking-tight text-gray-900">getsaasaudit</span>
          </div>

          {/* Nav CTA */}
          <CTAButton size="sm" />
        </div>
      </header>

      <main>

        {/* ══════════════════════════════════════════════
            HERO
        ══════════════════════════════════════════════ */}
        <section className="px-4 pb-24 pt-20 sm:px-6 sm:pb-32 sm:pt-28 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">

            {/* Live badge */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700">
              <span
                aria-hidden="true"
                className="h-2 w-2 animate-pulse rounded-full bg-indigo-500"
              />
              Free · No credit card · Delivered in 24h
            </div>

            {/* Headline */}
            <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-[3.5rem]">
              Your SaaS is losing customers.{' '}
              <span className="text-indigo-600">You just don&apos;t know why yet.</span>
            </h1>

            {/* Sub-headline */}
            <p className="mx-auto mb-10 max-w-2xl text-xl leading-relaxed text-gray-500">
              Get a free, no-fluff 5-minute Loom audit of your SaaS website.
              We pinpoint exactly what&apos;s slowing you down and costing you conversions — then tell you how to fix it.
            </p>

            {/* CTAs */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <CTAButton size="lg" />
              <span className="text-sm text-gray-400">30 seconds to submit. Completely free.</span>
            </div>

            {/* Trust micro-copy */}
            <ul
              aria-label="Included with the free audit"
              className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-gray-400"
            >
              {TRUST_BADGES.map((badge) => (
                <li key={badge} className="flex items-center gap-1.5">
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 text-indigo-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {badge}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            PROBLEM — pain-driven, direct copy
        ══════════════════════════════════════════════ */}
        <section
          aria-labelledby="problem-heading"
          className="bg-gray-50 px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-5xl">

            {/* Section header */}
            <div className="mb-14 text-center">
              <h2
                id="problem-heading"
                className="mb-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
              >
                Slow sites kill conversions.{' '}
                <span className="text-indigo-600">Bad UX kills retention.</span>
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-gray-500">
                Most SaaS founders obsess over features while users quietly bounce because the site is broken.
              </p>
            </div>

            {/* Problem cards */}
            <div className="grid gap-6 sm:grid-cols-3">
              {PROBLEMS.map((p) => (
                <div
                  key={p.title}
                  className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50">
                    {p.icon}
                  </div>
                  <h3 className="mb-2 font-semibold text-gray-900">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-500">{p.body}</p>
                </div>
              ))}
            </div>

            {/* Stat callout */}
            <div className="mt-10 rounded-xl border border-indigo-100 bg-indigo-50 px-6 py-5 text-center">
              <p className="text-base font-medium text-indigo-900">
                A{' '}
                <strong className="font-bold">1-second delay</strong> in page load time drops
                conversions by up to{' '}
                <strong className="font-bold">7%.</strong> A confusing homepage means users who
                never return.
              </p>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            WHAT YOU GET
        ══════════════════════════════════════════════ */}
        <section
          aria-labelledby="deliverables-heading"
          className="px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-5xl">

            {/* Section header */}
            <div className="mb-14 text-center">
              <h2
                id="deliverables-heading"
                className="mb-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
              >
                What you get — for free
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-gray-500">
                A concise, high-signal audit delivered as a Loom video. No fluff. No sales pitch.
                Just real findings.
              </p>
            </div>

            {/* Deliverable cards */}
            <div className="grid gap-6 sm:grid-cols-2">
              {DELIVERABLES.map((d) => (
                <div
                  key={d.num}
                  className="flex gap-5 rounded-xl border border-gray-100 bg-gray-50 p-6"
                >
                  {/* Number badge */}
                  <div
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700"
                  >
                    {d.num}
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-gray-900">{d.title}</h3>
                    <p className="text-sm leading-relaxed text-gray-500">{d.body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Inline CTA nudge */}
            <p className="mt-10 text-center text-sm text-gray-400">
              Want yours?{' '}
              <a
                href="#audit-form"
                className="font-medium text-indigo-600 underline-offset-2 hover:underline"
              >
                Submit your site URL →
              </a>
            </p>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            HOW IT WORKS — 3 steps
        ══════════════════════════════════════════════ */}
        <section
          aria-labelledby="how-heading"
          className="bg-gray-50 px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-4xl">

            {/* Section header */}
            <div className="mb-14 text-center">
              <h2
                id="how-heading"
                className="mb-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
              >
                Three steps. No friction.
              </h2>
              <p className="text-lg text-gray-500">
                You submit a URL. We do the work. You get actionable video feedback.
              </p>
            </div>

            {/* Steps */}
            <div className="grid gap-6 sm:grid-cols-3">
              {STEPS.map((s) => (
                <div
                  key={s.step}
                  className="relative rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
                >
                  {/* Giant step number — decorative */}
                  <span
                    aria-hidden="true"
                    className="mb-4 block text-5xl font-black leading-none text-indigo-50 select-none"
                  >
                    {s.step}
                  </span>
                  <h3 className="mb-2 font-semibold text-gray-900">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-500">{s.body}</p>
                </div>
              ))}
            </div>

            {/* CTA under steps */}
            <div className="mt-14 text-center">
              <CTAButton size="lg" />
              <p className="mt-3 text-sm text-gray-400">Reviewed by a real person, not an automated tool.</p>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            LOOM EXAMPLE VIDEO
        ══════════════════════════════════════════════ */}
        <section
          aria-labelledby="loom-heading"
          className="px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-3xl">
            <h2
              id="loom-heading"
              className="mb-8 text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
            >
              Here&apos;s an example of what you&apos;ll receive:
            </h2>
            <div className="overflow-hidden rounded-xl border border-gray-100 shadow-sm">
              <iframe
                src="https://www.loom.com/embed/2330ccce93f448b7baf490ac7888ce4e"
                allowFullScreen
                style={{ width: '100%', height: '400px', border: 0 }}
                title="Audit example video"
              />
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            FOUNDER
        ══════════════════════════════════════════════ */}
        <section
          aria-labelledby="founder-heading"
          className="bg-gray-50 px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-md text-center">
            <img
              src="/founder.jpg"
              alt="Sonu Yadav"
              width={400}
              height={400}
              className="mx-auto mb-7 h-[400px] w-[400px] rounded-full object-cover"
            />
            <h2
              id="founder-heading"
              className="mb-3 text-2xl font-bold text-gray-900"
            >
              Sonu Yadav
            </h2>
            <p className="mb-3 text-lg leading-relaxed text-gray-600">
              Frontend Developer helping businesses stop losing customers to slow websites
            </p>
            <p className="text-base text-gray-400">
              Based in Janakpur — working with businesses worldwide
            </p>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            CTA SECTION + FORM — the conversion money shot
        ══════════════════════════════════════════════ */}
        <section
          id="audit-form"
          aria-labelledby="cta-heading"
          className="bg-indigo-600 px-4 py-24 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="cta-heading"
              className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Ready to find out what&apos;s costing you customers?
            </h2>
            <p className="mb-10 text-lg leading-relaxed text-indigo-200">
              Submit your site URL and get a free 5-minute Loom audit within 24 hours.
              No sales call. No commitment. Just real feedback.
            </p>

            {/* ── Form ── */}
            {/*
              In production, wire `action` to your form endpoint (e.g. Formspree,
              Typeform embed, or your own API route) and add a honeypot field.
              The form is fully functional without JS as-is.
            */}
            <form
              className="mx-auto flex max-w-md flex-col gap-3"
              action="https://formspree.io/f/mpqkprvr"
              method="POST"
            >
              {/* Honeypot — hidden from real users, traps bots */}
              <input type="text" name="_gotcha" className="hidden" aria-hidden="true" tabIndex={-1} />

              <label htmlFor="site-url" className="sr-only">Your website URL</label>
              <input
                id="site-url"
                type="url"
                name="url"
                placeholder="https://yoursite.com"
                required
                autoComplete="url"
                className="w-full rounded-lg border border-transparent bg-white px-4 py-3.5 text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-600"
              />

              <label htmlFor="email" className="sr-only">Your email address</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@company.com"
                required
                autoComplete="email"
                className="w-full rounded-lg border border-transparent bg-white px-4 py-3.5 text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-600"
              />

              <label htmlFor="focus" className="sr-only">What should we focus on? (optional)</label>
              <input
                id="focus"
                type="text"
                name="focus"
                placeholder="Anything specific to focus on? (optional)"
                autoComplete="off"
                className="w-full rounded-lg border border-transparent bg-white px-4 py-3.5 text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-600"
              />

              <button
                type="submit"
                className="mt-1 w-full rounded-lg bg-white px-6 py-4 text-lg font-bold text-indigo-600 shadow-sm transition-colors duration-150 hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Get My Free 5-min Audit →
              </button>
            </form>

            {/* Reassurance */}
            <ul
              aria-label="Audit guarantees"
              className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-indigo-200"
            >
              {TRUST_BADGES.map((badge) => (
                <li key={badge} className="flex items-center gap-1.5">
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 text-indigo-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {badge}
                </li>
              ))}
            </ul>
          </div>
        </section>

      </main>

      {/* ══════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════ */}
      <footer className="bg-gray-900 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">

          {/* Wordmark */}
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="flex h-6 w-6 items-center justify-center rounded bg-indigo-500 text-white text-xs font-bold"
            >
              GA
            </span>
            <span className="font-bold text-white">getsaasaudit</span>
          </div>

          <p className="text-center text-sm text-gray-400">
            © {new Date().getFullYear()} getsaasaudit · Free SaaS performance &amp; UX audits.
          </p>

          {/* Footer links */}
          <nav aria-label="Footer navigation">
            <ul className="flex gap-6 text-sm text-gray-400">
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Terms
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </footer>

    </div>
  )
}