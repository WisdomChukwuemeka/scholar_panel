"use client";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import { highlights, sections, editorialBoard, articles } from "./image";
import { UPCOMING_CONFERENCES } from "../conference/conferences-data";

// Card animation variants (below-the-fold sections only — the hero
// renders immediately with no fade-in, so its headline is readable
// at once on every screen).
const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  hover: { scale: 1.02, boxShadow: "0px 8px 20px rgba(28,26,22,0.12)" },
};

// Animation variants
const slideVariants = {
  hidden: { opacity: 0, x: 100 },
  visible: { opacity: 1, x: 0, transition: { duration: 1 } },
  exit: { opacity: 0, x: -100, transition: { duration: 1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const formatConfDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

export default function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoggin, setIsLoggin] = useState(false);
  const [velaDownloading, setVelaDownloading] = useState(false);

  // Auto change highlight every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % highlights.length);
    }, 10000); // 10 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Hero — full-bleed dimmed background image, fitted to the whole
          hero (object-cover, never stretched). The photo is
          /hero/hero-researchers.jpg, dimmed with a dark ink overlay so
          the white headline and buttons sit clearly on top of it.
          Headline renders immediately with no fade-in. */}
      <section id="hero" data-tour="hero" className="relative overflow-hidden bg-[#143527] text-white">
        <div className="absolute inset-0">
          <Image
            src="/hero/hero-researchers.jpg"
            alt="Diverse researchers collaborating in a bright modern library"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Dim the photo so the text shows clearly on top of it. */}
          <div className="absolute inset-0 bg-[#1C1A16]/65" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C1A16]/85 via-[#1C1A16]/55 to-[#1C1A16]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A16]/70 via-transparent to-[#1C1A16]/30" />
        </div>
        <div className="wrap relative py-16 md:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F0EAE0] backdrop-blur">
              Open Access &bull; Peer-Reviewed &bull; Global
            </span>
            <h1 className="h-display mt-6 text-white">
              Publications, reimagined
              <br />
              for the <span className="text-[#E9C893]">future of research</span>.
            </h1>
            <p className="lead mt-5 max-w-xl text-white/85">
              Journivo is where professors and scholars publish their work —
              journals, articles and books, reviewed with care and shared
              openly with the world, from the comfort of home.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link href="/publications/create" id="tour-submit">
                <span className="btn btn-primary px-6 py-3 text-base">
                  Submit Article
                </span>
              </Link>
              <Link href="/publications/list" id="tour-publications">
                <span className="btn btn-ghost-light px-6 py-3 text-base">
                  View All Publications
                </span>
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-white/85">
              <span className="flex items-center gap-2"><i className="bi bi-patch-check text-[#E9C893]" /> Rigorous peer review</span>
              <span className="flex items-center gap-2"><i className="bi bi-globe text-[#E9C893]" /> Open to the world</span>
              <span className="flex items-center gap-2"><i className="bi bi-lightning-charge text-[#E9C893]" /> Prompt publishing</span>
            </div>
            <div className="mt-8 flex max-w-2xl flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur">
              <p className="text-sm leading-relaxed text-white/85">
                <span className="font-semibold text-white">For authors, reviewers and editors</span>
                {" — "}a clear path from manuscript to publication, with
                guidelines for every role.
              </p>
              <Link href="/guidelines/author" className="whitespace-nowrap text-sm font-bold uppercase tracking-[0.12em] text-[#E9C893] underline underline-offset-4 hover:text-white">
                Author guidelines
              </Link>
            </div>
          </div>
        </div>

        {/* Intro line — the journal&apos;s promise, in one clear sentence. */}
        <div className="wrap relative pb-12 md:pb-16">
          <div className="card flex flex-wrap items-center justify-between gap-6 px-6 py-8 md:px-10">
            <p className="max-w-3xl font-display text-2xl font-semibold leading-snug text-[#1C1A16] md:text-4xl">
              Research, reviewed with care — and shared with the world.
            </p>
            <Link href="/about" className="whitespace-nowrap text-sm font-bold uppercase tracking-[0.14em] text-[#9C3B22] underline underline-offset-4 hover:text-[#7C2D18]">
              Learn more
            </Link>
          </div>
        </div>
      </section>

      {/* Just Read teleprompter app download */}
      <section className="wrap py-12">
        <div className="card flex flex-col items-start gap-6 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="max-w-2xl">
            <span className="eyebrow">Just Read teleprompter</span>
            <h2 className="h-section mt-3 text-[#1C1A16]">
              Read your script with ease
            </h2>
            <p className="mt-3 leading-relaxed text-[#5B5344]">
              Read is a teleprompter for your phone. Paste your script,
              press play, and read it as it scrolls gently on the screen.
              Sign in to save your scripts and books, and float the words
              on screen while you read.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#5B5344]">
              Free download for Android, about 0.4 MB. Your phone will ask
              once to allow installs from your browser, then it opens like
              any other app.
            </p>
          </div>
          <a
            href="/downloads/read.apk"
            download="Read.apk"
            className="btn btn-primary shrink-0 px-6 py-3 text-base"
          >
            Download Read App
          </a>
        </div>
      </section>

      {/* BookTalk app download */}
      <section className="wrap py-12">
        <div className="card flex flex-col items-start gap-6 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="max-w-2xl">
            <span className="eyebrow">BookTalk</span>
            <h2 className="h-section mt-3 text-[#1C1A16]">
              Chat, read and grow together
            </h2>
            <p className="mt-3 leading-relaxed text-[#5B5344]">
              BookTalk is a friendly place to chat with friends, join book
              club rooms, share voice notes, and read together. It is a
              separate app from Read, with its own download below.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#5B5344]">
              Free download for Android, about 0.2 MB. Your phone will ask
              once to allow installs from your browser, then it opens like
              any other app.
            </p>
          </div>
          <a
            href="/downloads/booktalk.apk"
            download="BookTalk.apk"
            className="btn btn-primary shrink-0 px-6 py-3 text-base"
          >
            Download BookTalk App
          </a>
        </div>
      </section>
      {/* Vela app download */} <section className="wrap py-12"><div className="card flex flex-col items-start gap-6 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10"><div className="max-w-2xl"><span className="eyebrow">Vela</span><h2 className="h-section mt-3 text-[#1C1A16]">Find the scholarship that fits you</h2><p className="mt-3 leading-relaxed text-[#5B5344]">Vela is a scholarship tracker for students. It lists open and upcoming scholarships, the documents you need, and the deadlines to watch. It is a separate app from Read and BookTalk, with its own download below.</p><p className="mt-2 text-sm leading-relaxed text-[#5B5344]">Free download for Android. Your phone will ask once to allow installs from your browser, then it opens like any other app.</p></div><div className="flex shrink-0 flex-col items-stretch gap-3"><a href="/downloads/vela.apk" download="Vela.apk" aria-disabled={velaDownloading} onClick={() => { if (velaDownloading) return; setVelaDownloading(true); window.setTimeout(() => setVelaDownloading(false), 6000); }} className={`btn btn-primary px-6 py-3 text-center text-base ${velaDownloading ? "pointer-events-none opacity-80" : ""}`}>{velaDownloading ? "Downloading Vela... please wait" : "Download Vela App"}</a><span className="text-center text-sm text-[#5B5344]">{velaDownloading ? "Your download has started" : "Current build, about 5.2 MB"}</span></div></div></section>

      {/* Why Journivo */}
      <section className="wrap grid grid-cols-1 items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
        {/* Left Images — smaller, fitted, with a short caption beside each one */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mx-auto grid w-full max-w-xl grid-cols-2 gap-3"
        >
          <div className="card col-span-2 overflow-hidden">
            <Image
              src="/library/bookfour.png"
              alt="Open Book"
              width={500}
              height={281}
              className="aspect-[16/9] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <p className="px-4 py-3 text-sm leading-snug text-[#5B5344]">
              <span className="font-semibold text-[#1C1A16]">Open books.</span>{" "}
              Reading, reviewed with care before it reaches you.
            </p>
          </div>
          <div className="card overflow-hidden">
            <Image
              src="/library/booktwo.png"
              alt="Lab Experiment"
              width={250}
              height={188}
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <p className="px-4 py-3 text-sm leading-snug text-[#5B5344]">
              <span className="font-semibold text-[#1C1A16]">In the lab.</span>{" "}
              Research in progress, checked step by step.
            </p>
          </div>
          <div className="card overflow-hidden">
            <Image
              src="/library/bookthree.png"
              alt="Molecular Research"
              width={250}
              height={188}
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <p className="px-4 py-3 text-sm leading-snug text-[#5B5344]">
              <span className="font-semibold text-[#1C1A16]">New discoveries.</span>{" "}
              Shared openly with the world.
            </p>
          </div>
        </motion.div>

        {/* Right Text (slideshow with animation) */}
        <div className="flex w-full flex-col items-center space-y-2 overflow-hidden">
          <section className="relative flex min-h-[250px] w-full items-center justify-center px-1 py-12 md:px-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                variants={slideVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="mb-10 flex w-full flex-col items-center justify-center space-y-4 pb-5 text-center"
              >
                <span className="eyebrow">Why Journivo</span>
                <h2 className="h-section text-[#1C1A16]">
                  {highlights[currentIndex].title}
                </h2>
                <p className="max-w-xl leading-relaxed text-[#5B5344]">
                  {highlights[currentIndex].description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Buttons */}
            <div className="absolute bottom-0 flex flex-wrap justify-center gap-4 pt-4">
              <Link href="/publications/create">
                <span className="btn btn-primary px-4 py-2.5 text-sm md:text-base">
                  Submit Article
                </span>
              </Link>
              <Link href="/publications/list">
                <span className="btn btn-outline px-4 py-2.5 text-sm md:text-base">
                  View All Publications
                </span>
              </Link>
            </div>
          </section>
        </div>
      </section>

      {/* Photo feature — researchers at work */}
      <section className="wrap pb-4">
        <div className="relative h-64 overflow-hidden rounded-3xl border border-[#E3DACB] md:h-80">
          <Image
            src="/hero/lab-collaboration.jpg"
            alt="Two researchers reviewing a paper together in a bright modern study space"
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#143527]/85 via-[#143527]/35 to-transparent" />
          <div className="absolute bottom-0 left-0 max-w-xl p-6 md:p-8">
            <p className="font-display text-2xl font-semibold leading-snug text-white md:text-3xl">
              Research, reviewed with care — and shared with the world.
            </p>
          </div>
        </div>
      </section>

      {/* Recent Publications */}
      <section id="tour-articles" data-tour="articles" className="bg-[#FAF8F3] py-16">
        <div className="wrap">
          {/* Section Heading */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-10 flex flex-wrap items-end justify-between gap-4"
          >
            <div>
              <span className="eyebrow">Latest research</span>
              <h2 className="h-section mt-3 text-[#1C1A16]">
                Recent Articles
              </h2>
            </div>
            <Link href="/publications/list" className="text-sm font-semibold text-[#9C3B22] hover:underline">
              View All →
            </Link>
          </motion.div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {articles.map((article, index) => (
              <motion.article
                key={article.id}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                whileHover="hover"
                transition={{ delay: (index % 3) * 0.12 }}
                className="card card-hover group flex flex-col overflow-hidden"
              >
                {/* Thumbnail — fixed height, object-cover */}
                <div className="relative h-52 w-full overflow-hidden bg-[#F0EAE0]">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#1E4A38]/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    Peer-reviewed
                  </span>
                </div>

                {/* Content */}
                <div className="flex grow flex-col justify-between p-6">
                  <h3 className="h-card mb-3 leading-snug text-[#1C1A16]">
                    {article.title}
                  </h3>
                  <p className="mb-5 font-medium text-[#5B5344]">
                    {article.author}
                  </p>
                  <span className="self-start rounded-xl border border-[#9C3B22] px-4 py-2 text-sm font-semibold text-[#9C3B22] transition group-hover:bg-[#9C3B22] group-hover:text-white">
                    VIEW FULL ARTICLE
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Publishing commitments */}
      <section>
        <div className="wrap w-full py-16">
          {/* Section Title */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-10 text-center"
          >
            <span className="eyebrow">Our promise</span>
            <h2 className="h-section mt-3 text-[#1C1A16]">
              Our Publishing Commitments
            </h2>
          </motion.div>

          {/* Grid Section */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: (index % 3) * 0.1 }}
                className="card card-hover group flex flex-col items-start p-6"
              >
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#9C3B22] text-white">
                  <i className={`${section.icon} text-xl`}></i>
                </span>
                <h3 className="h-card mb-2 leading-tight text-[#1C1A16]">
                  {section.title}
                </h3>
                <p className="grow text-sm leading-relaxed text-[#5B5344]">
                  {section.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial board — each editor shown exactly once, in a
          responsive grid. (The old marquee duplicated the same 4 people
          to fill the loop, so the board looked repeated.) */}
      <section id="tour-authors" data-tour="authors" className="overflow-hidden bg-[#143527] py-16 text-white">
        <div className="wrap">
          <div className="mb-10 flex flex-col items-center gap-4 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F0EAE0]">
              Editorial board
            </span>
            <h2 className="h-section text-white">
              Guided by leading scholars
            </h2>
            <p className="max-w-2xl leading-relaxed text-white/75">
              Editors-in-chief across medicine, surgery, nursing and health
              science oversee peer review at Journivo.
            </p>
            <Link href={"/authorspage"}>
              <span className="btn mt-2 bg-white px-5 py-3 text-[#143527] hover:bg-[#F0EAE0]">
                View Full Editorial Board
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {editorialBoard.map((member) => (
              <div
                key={member.name}
                className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur transition hover:bg-white/10"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                  className="mb-4 h-28 w-28 rounded-full object-cover ring-4 ring-white/20"
                />
                <h3 className="font-semibold text-[#F0EAE0]">{member.name}</h3>
                <p className="font-bold text-white">{member.title}</p>
                <p className="mt-2 text-sm text-white/70">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conferences — the verified external directory, first three.
          These are well-known conferences listed as a directory; they
          are not hosted or organised by Journivo. */}
      <section className="wrap py-16">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-10 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <span className="eyebrow">Conferences</span>
            <h2 className="h-section mt-3 text-[#1C1A16]">
              Where scholars meet
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-[#5B5344]">
              A directory of major academic conferences — check dates and
              registration on each conference&apos;s official website.
            </p>
          </div>
          <Link href="/conference/upcoming" className="text-sm font-semibold text-[#9C3B22] hover:underline">
            All upcoming conferences →
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {UPCOMING_CONFERENCES.slice(0, 3).map((conf) => (
            <article key={conf.id} className="card card-hover flex flex-col p-6">
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#F6E8E2] px-3 py-1 text-xs font-bold text-[#9C3B22]">{conf.type}</span>
                <span className="rounded-full bg-[#F0EAE0] px-3 py-1 text-xs font-bold text-[#5B5344]">{conf.mode}</span>
              </div>
              <h3 className="h-card leading-snug text-[#1C1A16]">{conf.name}</h3>
              <p className="mt-3 grow text-sm leading-relaxed text-[#5B5344]">{conf.description}</p>
              <p className="mt-4 text-sm font-medium text-[#1C1A16]">
                <i className="bi bi-calendar3 mr-2 text-[#9C3B22]"></i>
                {formatConfDate(conf.start_date)} — {formatConfDate(conf.end_date)}
              </p>
              <p className="mt-1 text-sm text-[#5B5344]">
                <i className="bi bi-geo-alt mr-2 text-[#9C3B22]"></i>
                {conf.location}
              </p>
              <a href={conf.website} target="_blank" rel="noopener noreferrer" className="mt-5 text-sm font-semibold text-[#9C3B22] hover:underline">
                Visit conference website →
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Final call to action */}
      <section className="wrap pb-16 md:pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-[#1E4A38] px-6 py-12 text-center text-white md:px-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#9C3B22]/30 blur-3xl" />
          <div className="relative">
            <h2 className="h-section mx-auto max-w-2xl text-white">
              Ready to publish your work?
            </h2>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-white/80">
              Submit your manuscript for peer review, or read the author
              guidelines first — every step is explained.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/publications/create">
                <span className="btn bg-white px-6 py-3 text-[#143527] hover:bg-[#F0EAE0]">
                  Submit Article
                </span>
              </Link>
              <Link href="/guidelines/author">
                <span className="btn btn-ghost-light px-6 py-3">
                  Read author guidelines
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
