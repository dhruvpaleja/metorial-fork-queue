import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FIXES, MAIN } from "./data.js";
import { easeOut, Arrow } from "./motion.jsx";

const WORDS = ["on forks.", "outside main.", "for 65 days."];
const reduce = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Swap() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce()) return;
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2800);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative block overflow-hidden pb-[0.08em] text-blue3">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={i} className="inline-flex whitespace-pre" initial="h" animate="s" exit="x">
          {WORDS[i].split("").map((c, k) => (
            <motion.span key={k} className="inline-block whitespace-pre"
              variants={{ h: { y: "100%", opacity: 0, filter: "blur(6px)" }, s: { y: 0, opacity: 1, filter: "blur(0px)" }, x: { y: "-100%", opacity: 0, filter: "blur(6px)", transition: { duration: 0.2, delay: k * 0.008, ease: "easeIn" } } }}
              transition={{ duration: 0.6, delay: k * 0.022, ease: easeOut }}>{c}</motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// Live: combined time the nine fixes have been waiting, ticking every second.
function Waiting() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const ms = FIXES.reduce((a, f) => a + (now - new Date(f.created).getTime()), 0);
  const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
  const p = (x) => String(x).padStart(2, "0");
  return (
    <div className="flex items-baseline gap-3 text-white">
      <span className="font-mono text-[clamp(26px,3vw,40px)] font-medium tracking-[-0.04em] tnum">{d} days {p(h)}:{p(m)}:{p(s)}</span>
    </div>
  );
}

const LINES = FIXES.map((f) => ({
  cmd: `merge-tree ${f.repo === "metorial" ? "" : "node/"}#${f.n}`,
  out: f.status === "clean" ? "clean" : f.status === "rebased" ? "conflict → rebased" : f.status === "superseded" ? "superseded?" : "needs lockfile",
  tone: f.status === "clean" ? "text-[#4ade80]" : f.status === "rebased" ? "text-[#7cc4ff]" : "text-[#fbbf24]",
}));

function Terminal() {
  const [n, setN] = useState(reduce() ? LINES.length : 0);
  useEffect(() => {
    if (reduce()) return;
    const t = setInterval(() => setN((v) => (v >= LINES.length + 4 ? 0 : v + 1)), 650);
    return () => clearInterval(t);
  }, []);
  const shown = LINES.slice(0, Math.min(n, LINES.length));
  return (
    <div className="overflow-hidden rounded-[18px] border border-white/15 bg-term/95 shadow-[0_50px_100px_-40px_rgba(3,30,70,.8)] backdrop-blur">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" /><span className="h-2.5 w-2.5 rounded-full bg-white/20" /><span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="ml-2 font-mono text-[11.5px] text-white/45">main @ {MAIN}</span>
      </div>
      <div className="h-[330px] px-4 py-4 font-mono text-[12.5px] leading-[1.95] sm:h-[352px] sm:text-[13px]">
        {shown.map((l, k) => (
          <motion.div key={k} initial={{ opacity: 0, y: 6, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.35, ease: easeOut }} className="flex justify-between gap-4">
            <span className="truncate text-white/70"><span className="text-white/35">$ </span><span className="hidden sm:inline">git </span>{l.cmd}</span>
            <span className={`shrink-0 ${l.tone}`}>{l.out}</span>
          </motion.div>
        ))}
        {n >= LINES.length ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1 text-white">5 clean · 2 rebased · 1 superseded · 1 to check</motion.div>
        ) : (
          <span className="caret inline-block h-[15px] w-[8px] translate-y-[3px] bg-white/80" />
        )}
      </div>
    </div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBlob = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const yTerm = useTransform(scrollYProgress, [0, 1], [0, -90]);
  return (
    <section ref={ref} id="top" className="px-3 pt-[104px] sm:px-5">
      <div className="relative overflow-hidden rounded-[22px] bg-[#1678c9] sm:rounded-[28px]">
        <motion.div aria-hidden style={{ y: yBlob }} className="pointer-events-none absolute inset-0">
          <div className="absolute -left-[10%] -top-[30%] h-[80%] w-[55%] rounded-full bg-[#0984e3] blur-[60px]" />
          <div className="absolute right-[-10%] top-[-10%] h-[70%] w-[50%] rounded-full bg-[#53b0e3] blur-[80px]" />
          <div className="absolute bottom-[-30%] left-[30%] h-[70%] w-[45%] rounded-full bg-[#0b5fa8] blur-[70px]" />
          <div className="absolute bottom-[-10%] right-[10%] h-[45%] w-[30%] rounded-full bg-[#2799ff] blur-[60px]" />
        </motion.div>
        <div className="relative mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 pb-14 pt-16 sm:px-10 sm:pb-20 sm:pt-24 lg:grid-cols-[1.15fr_.85fr]">
          <motion.div style={{ y: yText }}>
            <p className="rise inline-flex items-center gap-2 text-[13px] font-medium text-white/80"><img src="./mark.svg" alt="" className="h-5 w-5 rounded-[5px] bg-white" /> Community fix triage · checked 6 Dec 2026</p>
            <h1 className="rise kin mt-6 text-[clamp(44px,6.4vw,92px)] leading-[0.98] text-white" style={{ animationDelay: ".06s" }}>
              <span className="block">Nine fixes are</span>
              <span className="block">waiting</span>
              <Swap />
            </h1>
            <p className="rise mt-7 max-w-[540px] text-[16.5px] leading-[1.65] text-white/85" style={{ animationDelay: ".16s" }}>
              Outside contributors can't open pull requests on metorial/metorial, so they post "fix ready on a fork" issues. I checked all nine against today's main with git merge-tree and rebased the two that had drifted.
            </p>
            <div className="rise mt-8" style={{ animationDelay: ".22s" }}>
              <p className="text-[12.5px] font-medium text-white/60">Combined time waiting, live</p>
              <Waiting />
            </div>
            <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: ".28s" }}>
              <a href="#queue" className="group inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-ink transition hover:bg-blue3 active:scale-[.98]">Open the queue <Arrow className="h-4 w-4 transition group-hover:translate-x-0.5" /></a>
              <a href="#method" className="inline-flex h-[48px] items-center justify-center rounded-full border border-white/35 px-6 text-[15px] font-medium text-white transition hover:bg-white/10">How I checked</a>
            </div>
          </motion.div>
          <motion.div style={{ y: yTerm }}><div className="rise" style={{ animationDelay: ".3s" }}>
            <Terminal /></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
