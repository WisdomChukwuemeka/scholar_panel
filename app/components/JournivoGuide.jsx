"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

/*
  Journivo Guide — on-site guide (NOT a live AI model)
  ------------------------------------------------------
  Client-side only, rule-based. There is no backend and no LLM API key
  on this site, so this guide answers from a fixed set of verified
  answers about Journivo and links to real pages. It NEVER invents
  prices, deadlines or features: anything it does not know, it points
  to the Contact page / the real page instead of guessing.
  To upgrade it to a live AI assistant later, replace `findAnswer`
  with a call to a backend API and keep the same links/fallbacks.
*/

const GUIDE_LABEL = "Journivo Guide — rule-based on-site guide";

const QUICK_REPLIES = [
  "What is Journivo?",
  "How do I publish?",
  "Pricing & payment",
  "Authors",
  "Conferences",
  "Take the tour",
];

const ANSWERS = [
  {
    keys: ["what is journivo", "what is scippra", "about", "what do you do", "who are you"],
    text: "Journivo (Scippra) is an academic publishing platform for researchers, educators and authors. It publishes journals, articles and books through open access and peer review, so research is freely accessible worldwide.",
    links: [{ label: "About Journivo", href: "/about" }],
  },
  {
    keys: ["publish", "submit", "article", "journal", "book", "how do i publish", "upload"],
    text: "To publish, sign in, then open Submit Article and follow the submission form. You can also browse what is already published first — and the author guidelines explain what reviewers look for.",
    links: [
      { label: "Submit an article", href: "/publications/create" },
      { label: "Browse publications", href: "/publications/list" },
      { label: "Guidelines for authors", href: "/guidelines/author" },
    ],
  },
  {
    keys: ["price", "pricing", "payment", "pay", "cost", "fee", "subscription"],
    text: "I don't have a price list to quote here — I won't guess at fees. For payment and subscription details, check the payment pages in your dashboard, or contact the team and they will confirm the current options.",
    links: [
      { label: "Contact the team", href: "/contact" },
      { label: "Your dashboard", href: "/dashboard" },
    ],
  },
  {
    keys: ["dashboard", "account", "profile", "login", "sign in"],
    text: "Your dashboard is where you manage submissions, tasks and payments after signing in. If you are not signed in, start at the login page.",
    links: [
      { label: "Log in", href: "/login" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "Your profile", href: "/profile" },
    ],
  },
  {
    keys: ["author", "authors", "editor", "editorial"],
    text: "Authors publish journals, articles and books here, and an editorial board oversees peer review. You can meet the authors and editors on the authors page.",
    links: [
      { label: "Authors & editorial board", href: "/authorspage" },
      { label: "Guidelines for authors", href: "/guidelines/author" },
    ],
  },
  {
    keys: ["conference"],
    text: "Journivo lists upcoming and past conferences. Start with the upcoming conferences page.",
    links: [
      { label: "Upcoming conferences", href: "/conference/upcoming" },
      { label: "Past conferences", href: "/conference/past" },
    ],
  },
  {
    keys: ["contact", "help", "support", "email", "phone", "talk to"],
    text: "You can reach the team from the Contact page — it has a message form and the team's contact details.",
    links: [{ label: "Contact us", href: "/contact" }],
  },
  {
    keys: ["service", "services"],
    text: "Journivo's services cover publishing support for authors — see the services page for the full list.",
    links: [{ label: "Our services", href: "/our-services" }],
  },
  {
    keys: ["resource", "resources", "guideline"],
    text: "Resources and guidelines for authors, reviewers and editors are on the resources and guidelines pages.",
    links: [
      { label: "Resources", href: "/resources" },
      { label: "Guidelines for authors", href: "/guidelines/author" },
    ],
  },
  {
    keys: ["hello", "hi", "hey", "good morning", "good afternoon"],
    text: "Hello! I'm the Journivo Guide. Ask me how to publish, about authors or conferences — or tap 'Take the tour' and I'll show you around.",
    links: [],
  },
];

function findAnswer(input) {
  const q = input.toLowerCase();
  for (const a of ANSWERS) {
    if (a.keys.some((k) => q.includes(k))) return a;
  }
  return {
    text: "I can help with publishing, authors, conferences, your dashboard, services and contacting the team — but I don't know the answer to that one, and I won't guess. Try one of the quick replies, or contact the team directly.",
    links: [{ label: "Contact the team", href: "/contact" }],
  };
}

/* Guided tour — every step targets an element that really exists.
   Steps whose target is missing on the current page are skipped. */
const TOUR_STEPS = [
  { selector: "#hero", title: "Welcome to Journivo", text: "This is the home of open-access academic publishing — journals, articles and books, peer-reviewed and shared worldwide." },
  { selector: "#tour-publications", title: "Explore publications", text: "Click here to browse published journals and articles." },
  { selector: "#tour-submit", title: "Submit / publish your work", text: "Click here when you are ready to submit an article for publication." },
  { selector: "#tour-articles", title: "Recent articles", text: "The latest published articles, with their authors — open any one to read it." },
  { selector: "#tour-authors", title: "Meet the authors & editors", text: "Click here to see the authors and the editorial board behind peer review." },
  { selector: 'a[href="/about"]', title: "About Journivo", text: "Click About in the menu to read our mission and how publishing works here." },
  { selector: 'a[href="/contact"]', title: "Contact the team", text: "And Contact is where you can send a message or find the team's details." },
];

export default function JournivoGuide() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "guide",
      text: "Hello, welcome to Journivo! I'm the Journivo Guide — a built-in, rule-based guide (not a live AI model yet). I can show you around, explain how publishing works here, and point you to the right page. Want a quick tour?",
      links: [],
    },
  ]);
  const [tourStep, setTourStep] = useState(-1); // -1 = tour not running
  const [tourDone, setTourDone] = useState(false);
  const timerRef = useRef(null);
  const endRef = useRef(null);

  // Open on first visit only, with the friendly welcome.
  useEffect(() => {
    try {
      const seen = localStorage.getItem("journivo-guide-welcomed");
      const done = localStorage.getItem("journivo-tour-done");
      if (done) setTourDone(true);
      if (!seen) {
        timerRef.current = setTimeout(() => {
          setOpen(true);
          localStorage.setItem("journivo-guide-welcomed", "1");
        }, 1200);
      }
    } catch {
      // localStorage unavailable — guide still works, just opens closed.
    }
    return () => clearTimeout(timerRef.current);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, open, typing]);

  // Highlight the current tour target; skip missing targets.
  useEffect(() => {
    if (tourStep < 0) return;
    const step = TOUR_STEPS[tourStep];
    if (!step) { setTourStep(-1); return; }
    const el = document.querySelector(step.selector);
    if (!el) {
      // Target is not on this page — skip to the next step.
      setTourStep((s) => (s + 1 < TOUR_STEPS.length ? s + 1 : -1));
      return;
    }
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("journivo-tour-highlight");
    return () => el.classList.remove("journivo-tour-highlight");
  }, [tourStep]);

  const endTour = () => {
    setTourStep(-1);
    setTourDone(true);
    try { localStorage.setItem("journivo-tour-done", "1"); } catch {}
  };

  const startTour = () => {
    setTourDone(false);
    setTourStep(0);
    setOpen(false);
  };

  const send = (raw) => {
    const text = (raw ?? input).trim();
    if (!text) return;
    if (text === "Take the tour") { setInput(""); startTour(); return; }
    setMessages((m) => [...m, { from: "user", text, links: [] }]);
    setInput("");
    setTyping(true);
    const answer = findAnswer(text);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "guide", text: answer.text, links: answer.links }]);
    }, 450);
  };

  const step = tourStep >= 0 ? TOUR_STEPS[tourStep] : null;

  return (
    <>
      {/* Floating chat widget — bottom-right */}
      <div className="fixed bottom-5 right-5 z-[90] flex flex-col items-end gap-3">
        {open && (
          <div className="flex h-[480px] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-3xl bg-white shadow-2xl shadow-slate-900/25 ring-1 ring-slate-900/10">
            <div className="bg-[#063B73] px-4 py-3 text-white">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E64CC] text-lg font-bold">J</span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-base font-semibold leading-tight">Journivo Guide</p>
                  <p className="truncate text-[11px] text-[#DBE9F5]">{GUIDE_LABEL}</p>
                </div>
                <button onClick={() => setOpen(false)} aria-label="Close guide" className="rounded-full px-2 py-1 text-slate-300 hover:bg-white/10 hover:text-white">✕</button>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm">
              {messages.map((m, i) => (
                <div key={i} className={m.from === "user" ? "flex justify-end" : "flex justify-start"}>
                  <div className={m.from === "user" ? "max-w-[85%] rounded-2xl rounded-br-sm bg-[#0E64CC] px-3.5 py-2.5 text-white" : "max-w-[85%] rounded-2xl rounded-bl-sm bg-slate-100 px-3.5 py-2.5 text-slate-800"}>
                    <p className="leading-relaxed">{m.text}</p>
                    {m.links?.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {m.links.map((l) => (
                          <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#00549F] ring-1 ring-[#0E64CC]/30 hover:bg-[#DBE9F5]">
                            {l.label} →
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {typing && <p className="text-xs italic text-slate-400">Guide is typing…</p>}
              <div ref={endRef} />
            </div>

            <div className="border-t border-slate-100 px-3 pb-2 pt-3">
              <div className="mb-2 flex flex-wrap gap-1.5">
                {QUICK_REPLIES.map((q) => (
                  <button key={q} onClick={() => send(q)} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-[#DBE9F5] hover:text-[#00549F]">
                    {q}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => { e.preventDefault(); send(); }}
                className="flex items-center gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about publishing, authors…"
                  aria-label="Ask the Journivo Guide"
                  className="min-w-0 flex-1 rounded-full border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-[#0E64CC]"
                />
                <button type="submit" className="shrink-0 rounded-full bg-[#0E64CC] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0E64CC]">Send</button>
              </form>
              <div className="mt-2 flex items-center justify-between">
                <button onClick={startTour} className="text-xs font-semibold text-[#00549F] hover:underline">
                  {tourDone ? "Take the tour again" : "Take the guided tour"}
                </button>
                <span className="text-[10px] text-slate-400">Rule-based guide · no live AI yet</span>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Open the Journivo Guide"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#063B73] to-[#0E64CC] text-2xl text-white shadow-xl shadow-[#0E64CC]/30 transition hover:scale-105"
        >
          {open ? "✕" : "💬"}
        </button>
      </div>

      {/* Guided tour overlay */}
      {step && (
        <div className="pointer-events-none fixed inset-0 z-[80]">
          <div className="pointer-events-auto absolute bottom-24 left-1/2 w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 rounded-3xl bg-white p-5 shadow-2xl shadow-slate-900/25 ring-1 ring-slate-900/10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00549F]">
              Guided tour · Step {tourStep + 1} of {TOUR_STEPS.length}
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#063B73]">{step.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.text}</p>
            <div className="mt-4 flex items-center justify-between">
              <button onClick={endTour} className="text-sm font-medium text-slate-500 hover:underline">Skip tour</button>
              <button
                onClick={() => (tourStep + 1 < TOUR_STEPS.length ? setTourStep(tourStep + 1) : endTour())}
                className="rounded-full bg-[#0E64CC] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0E64CC]"
              >
                {tourStep + 1 < TOUR_STEPS.length ? "Next →" : "Finish"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
