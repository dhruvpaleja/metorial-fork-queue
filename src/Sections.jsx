import { AnimatePresence, LayoutGroup, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { FIXES, STATUS, FETCH, MAIN, LOGOS, NAMES, daysSince } from "./data.js";
import { Reveal, easeOut, Arrow } from "./motion.jsx";

const MAIL = "mailto:chindhru@gmail.com?subject=Metorial%20fork%20fixes";

export function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 30));
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-ink px-4 py-1.5 text-center text-[11px] text-white/85 sm:text-[12px]">Concept by Dhruv Paleja · not Metorial's official site</div>
      <motion.nav animate={{ backgroundColor: solid ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,1)", borderColor: solid ? "#ebebeb" : "rgba(235,235,235,0)" }} className="border-b backdrop-blur-[12px]">
        <div className="mx-auto flex h-[60px] max-w-[1280px] items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5 text-[16px] font-semibold tracking-[-0.02em]"><img src="./mark.svg" alt="" className="h-6 w-6" />Metorial <span className="hidden font-normal text-mute sm:inline">/ fork-fix queue</span></a>
          <div className="flex items-center gap-1 text-[14px]">
            <a href="#queue" className="hidden px-3 py-2 text-mute transition hover:text-ink md:block">Queue</a>
            <a href="#method" className="hidden px-3 py-2 text-mute transition hover:text-ink md:block">Method</a>
            <a href={MAIL} className="ml-2 rounded-full bg-blue px-4 py-2 font-medium text-white transition hover:bg-deep">Talk to Dhruv</a>
          </div>
        </div>
      </motion.nav>
    </header>
  );
}

const authors = [...new Map(FIXES.map((f) => [f.author, f])).values()];
export function Marquee() {
  const a = [...authors, ...authors, ...authors, ...authors];
  const l = [...LOGOS, ...LOGOS];
  return (
    <section className="py-12 sm:py-16">
      <p className="px-5 text-center text-[13px] text-mute">Six outside contributors, fixing the catalog your customers plug in</p>
      <div className="marquee mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="track flex w-max gap-3 pl-3" style={{ animation: "ticker 46s linear infinite" }}>
          {a.map((f, k) => (
            <a key={k} href={`https://github.com/${f.author}`} className="flex shrink-0 items-center gap-2.5 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 text-[13.5px] transition hover:border-blue/40">
              <img src={`./av/${f.author}.png`} alt="" className="h-7 w-7 rounded-full bg-paper" />@{f.author}
            </a>
          ))}
        </div>
        <div className="track mt-3 flex w-max gap-3 pl-3" style={{ animation: "tickerR 40s linear infinite" }}>
          {l.map((n, k) => (
            <span key={k} className="flex shrink-0 items-center gap-2.5 rounded-[14px] border border-line bg-paper px-4 py-2.5 text-[13.5px] capitalize">
              <img src={`./logos/${n}.svg`} alt="" className="h-5 w-5" />{NAMES[n] || n}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const FILTERS = [["all", "All"], ["clean", "Clean"], ["rebased", "Rebased"], ["superseded", "Superseded"], ["todo", "To check"]];

function Detail({ f, onCopy, copied }) {
  return (
    <div>
      <p className="font-mono text-[12px] text-mute">{f.repo} · #{f.n} · by @{f.author}</p>
      <h3 className="kin mt-3 text-[clamp(24px,2.4vw,32px)] leading-[1.1] tracking-[-0.035em]">{f.title}</h3>
      <dl className="mt-6 grid gap-5 text-[15px] leading-[1.6]">
        <div><dt className="text-[12.5px] font-medium text-mute">What it costs users</dt><dd className="mt-1">{f.hurts}</dd></div>
        <div><dt className="text-[12.5px] font-medium text-mute">The fix</dt><dd className="mt-1">{f.fix}</dd></div>
        <div><dt className="text-[12.5px] font-medium text-mute">Against main {MAIN}</dt><dd className={`mt-1 flex items-center gap-2 font-medium ${STATUS[f.status].tone}`}><span className={`h-2 w-2 rounded-full ${STATUS[f.status].dot}`} />{STATUS[f.status].label}</dd></div>
      </dl>
      <div className="mt-6 flex flex-wrap gap-2">
        {f.links.map(([t, u]) => (
          <a key={u} href={u} className="group inline-flex h-[40px] items-center gap-1.5 rounded-full border border-line px-4 text-[13.5px] font-medium transition hover:border-blue hover:text-blue">{t} <Arrow className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" /></a>
        ))}
        {f.branch && (
          <button type="button" onClick={() => onCopy(`git fetch https://github.com/dhruvpaleja/metorial ${f.branch}`)} className="inline-flex h-[40px] items-center rounded-full bg-ink px-4 font-mono text-[12.5px] text-white transition hover:bg-blue">{copied ? "copied" : "copy git fetch"}</button>
        )}
      </div>
    </div>
  );
}

export function Queue() {
  const [filter, setFilter] = useState("all");
  const [sel, setSel] = useState(FIXES[0].n);
  const [landed, setLanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const copy = (t) => { navigator.clipboard?.writeText(t).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 1400); };
  const list = FIXES.filter((f) => filter === "all" || f.status === filter);
  const ordered = landed ? [...list.filter((f) => f.status !== "clean"), ...list.filter((f) => f.status === "clean")] : list;
  const waiting = landed ? FIXES.filter((f) => f.status !== "clean").length : FIXES.length;
  const cur = FIXES.find((f) => f.n === sel) || FIXES[0];
  const count = (k) => (k === "all" ? FIXES.length : FIXES.filter((f) => f.status === k).length);
  return (
    <section id="queue" className="border-t border-line bg-paper px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-8 lg:grid-cols-[1fr_auto]">
          <Reveal>
            <p className="text-[13px] font-medium text-blue">The queue</p>
            <h2 className="kin mt-3 text-[clamp(38px,5vw,72px)] leading-[0.98]">
              <motion.span key={waiting} initial={{ opacity: 0, y: 18, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.6, ease: easeOut }} className="inline-block tnum">{waiting}</motion.span> waiting. <span className="text-mute">{landed ? "The rest need a look." : "Five can land today."}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <button type="button" onClick={() => setLanded((v) => !v)} aria-pressed={landed}
              className={`group inline-flex h-[50px] items-center gap-2 rounded-full px-6 text-[15px] font-medium transition active:scale-[.98] ${landed ? "border border-line bg-white text-ink" : "bg-blue text-white hover:bg-deep"}`}>
              {landed ? "Undo preview" : "Preview: land the 5 clean ones"}
            </button>
          </Reveal>
        </div>

        <div className="mt-10 flex gap-1 overflow-x-auto rounded-full border border-line bg-white p-1 text-[13.5px] [scrollbar-width:none] sm:w-max">
          {FILTERS.map(([k, t]) => (
            <button key={k} type="button" onClick={() => { setFilter(k); const first = FIXES.find((f) => k === "all" || f.status === k); if (first) setSel(first.n); }} className="relative shrink-0 rounded-full px-4 py-2 font-medium">
              {filter === k && <motion.span layoutId="seg" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.4, ease: easeOut }} />}
              <span className={`relative ${filter === k ? "text-white" : "text-mute"}`}>{t} <span className="tnum opacity-60">{count(k)}</span></span>
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <LayoutGroup>
            <ul className="grid content-start gap-2">
              <AnimatePresence initial={false} mode="popLayout">
                {ordered.map((f) => {
                  const done = landed && f.status === "clean";
                  const on = sel === f.n;
                  return (
                    <motion.li key={f.n} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: done ? 0.55 : 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.5, ease: easeOut }}>
                      <button type="button" onClick={() => setSel(f.n)} aria-expanded={on}
                        className={`grid w-full grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-3 rounded-[16px] border px-4 py-4 text-left transition sm:gap-4 sm:px-5 ${on ? "border-blue bg-white shadow-[0_20px_50px_-30px_rgba(9,132,227,.6)]" : "border-line bg-white hover:border-blue/40"}`}>
                        <span className="font-mono text-[13px] text-mute">#{f.n}</span>
                        <span className="min-w-0">
                          <span className={`block text-[15px] font-medium leading-[1.35] tracking-[-0.01em] ${done ? "line-through decoration-ok/60" : ""}`}>{f.title}</span>
                          <span className="mt-1 flex items-center gap-2 text-[12.5px] text-mute">
                            <span className={`h-1.5 w-1.5 rounded-full ${done ? "bg-ok" : STATUS[f.status].dot}`} />
                            {done ? "landed (preview)" : STATUS[f.status].label} · {f.repo}
                          </span>
                        </span>
                        <span className="text-right text-[12.5px] text-mute tnum">{daysSince(f.created)}d</span>
                      </button>
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.div key="d" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: easeOut }} className="overflow-hidden lg:hidden">
                            <div className="mt-2 rounded-[16px] border border-line bg-white p-5"><Detail f={f} onCopy={copy} copied={copied} /></div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          </LayoutGroup>
          <div className="hidden lg:block">
            <div className="sticky top-[120px] rounded-[22px] border border-line bg-white p-8">
              <AnimatePresence mode="wait">
                <motion.div key={cur.n} initial={{ opacity: 0, y: 18, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -8, filter: "blur(4px)" }} transition={{ duration: 0.5, ease: easeOut }}>
                  <Detail f={cur} onCopy={copy} copied={copied} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  ["Checked every fork against main", `Each fork branch went through git merge-tree against main ${MAIN}, the same main as today. Five merge with no conflicts.`],
  ["Rebased the two that drifted", "#174 and #168 conflicted with newer work on main. I rebased both, kept each contributor's change and credit, and moved their tests onto main's current helpers."],
  ["Flagged what main already fixed", "#167's status mapping now exists in main as createApiServiceError and upstreamStatus. It likely only needs a thank-you and a close."],
];

export function Method() {
  const [copied, setCopied] = useState(false);
  return (
    <section id="method" className="grid-bg border-t border-line px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[.85fr_1.15fr]">
        <Reveal>
          <p className="text-[13px] font-medium text-blue">How I checked</p>
          <h2 className="kin mt-3 text-[clamp(38px,4.6vw,66px)] leading-[0.98]">Three passes. <span className="text-mute">No guesses.</span></h2>
          <p className="mt-5 max-w-[440px] text-[16px] leading-[1.65] text-ink/75">Fixes belong to their original authors. My branches only rebase them. Test suites were not run locally (no bun on this machine), so treat the rebased two as ready for CI, not as proven.</p>
        </Reveal>
        <div>
          <ol className="border-t border-line bg-white/70">
            {STEPS.map(([h, d], k) => (
              <motion.li key={h} initial={{ opacity: 0, y: 18, filter: "blur(8px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.9, delay: k * 0.06, ease: easeOut }}
                className="grid grid-cols-[56px_minmax(0,1fr)] gap-4 border-b border-line px-1 py-7">
                <span className="kin text-[34px] leading-none text-blue">0{k + 1}</span>
                <span><span className="block text-[20px] font-semibold tracking-[-0.03em]">{h}</span><span className="mt-2 block text-[15px] leading-[1.6] text-mute">{d}</span></span>
              </motion.li>
            ))}
          </ol>
          <Reveal delay={0.1} className="mt-8">
            <div className="overflow-hidden rounded-[16px] bg-term">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[11.5px] text-white/45"><span>both rebased branches</span>
                <button type="button" onClick={() => { navigator.clipboard?.writeText(FETCH.replace("\\\n  ", "")).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 1400); }} className="rounded-full border border-white/15 px-3 py-1 text-white/80 transition hover:bg-white/10">{copied ? "copied" : "copy"}</button>
              </div>
              <pre className="overflow-x-auto px-4 py-4 font-mono text-[12.5px] leading-[1.8] text-[#7cc4ff]">{FETCH}</pre>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Final() {
  return (
    <section className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative overflow-hidden rounded-[22px] bg-ink px-5 pb-10 pt-20 text-white sm:rounded-[28px] sm:px-10 sm:pt-32">
        <div aria-hidden className="pointer-events-none absolute -right-[15%] -top-[40%] h-[90%] w-[60%] rounded-full bg-blue/40 blur-[90px]" />
        <div className="relative mx-auto max-w-[1240px]">
          <Reveal>
            <h2 className="kin max-w-[980px] text-[clamp(42px,6.6vw,100px)] leading-[0.96]">I'd like to keep this queue <span className="text-blue2">at zero.</span></h2>
            <p className="mt-7 max-w-[560px] text-[16.5px] leading-[1.65] text-white/70">5 years building TypeScript and Node backends. Remote, can join immediately, as an engineer or on contract. The triage and both branches are yours either way.</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={MAIL} className="group inline-flex h-[50px] items-center justify-center gap-2 rounded-full bg-blue px-7 text-[15px] font-medium text-white transition hover:bg-blue2">Email Dhruv <Arrow className="h-4 w-4 transition group-hover:translate-x-0.5" /></a>
              <a href="https://github.com/dhruvpaleja" className="inline-flex h-[50px] items-center justify-center rounded-full border border-white/25 px-7 text-[15px] font-medium transition hover:bg-white/10">github.com/dhruvpaleja</a>
            </div>
          </Reveal>
          <div className="mt-24 flex flex-col justify-between gap-4 border-t border-white/15 pt-7 text-[12px] leading-[1.6] text-white/50 sm:flex-row">
            <span>Triage and page by Dhruv Paleja</span>
            <span className="max-w-[620px] sm:text-right">Unsolicited, not affiliated with Metorial. The Metorial mark and integration logos belong to their owners. Checked with git merge-tree against main {MAIN} on 5 to 6 Dec 2026.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
