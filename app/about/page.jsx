"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

/*
  About — Journivo / Scippra
  Restyled in the Kimpact style (Playfair Display + Inter, blues #0E64CC/#00549F/#063B73).
  All mission / vision / values copy below is the original text from
  the repo's About page, kept verbatim. "What we publish" and
  "How it works" use only what the site itself states: journals,
  articles and books, open access, peer review, prompt publishing.
  No prices, deadlines or statistics are claimed here.
*/

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#063B73] text-white">
        <div className="absolute inset-0">
          <Image
            src="/about/about-scholars.jpg"
            alt="Scholars discussing a book in a bright modern library"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A2458]/95 via-[#063B73]/80 to-[#063B73]/30" />
        </div>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="relative mx-auto max-w-7xl px-6 py-20 md:py-28"
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#DBE9F5] backdrop-blur">
            About Scippra
          </span>
          <motion.h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.05] md:text-6xl">
            Knowledge, open to <span className="gradient-text">everyone</span>.
          </motion.h1>
          <motion.p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200">
            Scippra is an academic publishing platform dedicated to
            empowering researchers, educators, and professionals by providing a
            transparent, accessible, and impactful way to share knowledge with the
            world.
          </motion.p>
        </motion.div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-16 md:px-12">
        {/* What we publish */}
        <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
          <span className="eyebrow">What we publish</span>
          <h2 className="mt-3 text-4xl font-bold text-[#063B73] md:text-6xl">Journals, articles &amp; books</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
            Publish your journal, article, or book from the comfort of your home —
            and make it freely available to readers, students and researchers
            around the world through open access.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { icon: "bi-journal-text", title: "Journals", text: "Peer-reviewed journals across disciplines, published openly for the global research community." },
              { icon: "bi-file-earmark-text", title: "Articles", text: "Research articles, reviewed thoroughly for scientific accuracy and logical outcomes." },
              { icon: "bi-book", title: "Books", text: "Books and longer works from authors and editors, shared without barriers to readers." },
            ].map((c) => (
              <div key={c.title} className="border border-slate-900/10 border-l-4 border-l-[#EDBE87] bg-white p-6 transition hover:-translate-y-1">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0E64CC] text-white">
                  <i className={`${c.icon} text-xl`}></i>
                </span>
                <h3 className="font-display text-lg font-semibold text-[#063B73]">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.text}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* How it works */}
        <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="mt-20">
          <span className="eyebrow">How it works</span>
          <h2 className="mt-3 text-4xl font-bold text-[#063B73] md:text-6xl">From manuscript to the world</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {[
              { n: "01", title: "Submit", text: "Send your work through the submission form, with the author guidelines to help you prepare it." },
              { n: "02", title: "Peer review", text: "Editors and reviewers check the work thoroughly for accuracy, quality and integrity." },
              { n: "03", title: "Publish", text: "Accepted work is published promptly, so research reaches readers without long delays." },
              { n: "04", title: "Share openly", text: "Published work is open access — readers anywhere can find, read and build on it." },
            ].map((s) => (
              <div key={s.n} className="bg-[#00549F] p-6 text-white">
                <p className="font-display text-3xl font-semibold text-[#DBE9F5]">{s.n}</p>
                <h3 className="mt-2 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/publications/create"><span className="btn btn-primary px-5 py-2.5">Submit an article</span></Link>
            <Link href="/guidelines/author"><span className="btn border border-[#0E64CC] px-5 py-2.5 text-[#00549F] hover:bg-[#0E64CC] hover:text-white">Read author guidelines</span></Link>
          </div>
        </motion.section>

        {/* Mission & Vision — original copy, kept verbatim */}
        <div className="mt-20 grid gap-8 md:grid-cols-2">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="border border-slate-900/10 border-l-4 border-l-[#EDBE87] bg-white p-8">
            <h2 className="font-display text-2xl font-semibold text-[#063B73]">Our Mission</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              To advance global scholarship by providing authors, reviewers, and
              editors with a fair, fast, and inclusive publishing experience.
              Scippra bridges the gap between research and real-world impact
              through open access and academic excellence.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="border border-slate-900/10 border-l-4 border-l-[#EDBE87] bg-white p-8">
            <h2 className="font-display text-2xl font-semibold text-[#063B73]">Our Vision</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              To become a trusted hub for knowledge dissemination, where
              high-quality research is freely accessible and scholars worldwide
              can collaborate, learn, and inspire meaningful change.
            </p>
          </motion.div>
        </div>

        {/* Core Values — original copy, kept verbatim */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="mt-20">
          <h2 className="text-center text-4xl font-bold text-[#063B73] md:text-6xl">Our Core Values</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="border border-slate-900/10 border-l-4 border-l-[#EDBE87] bg-white p-6 text-center">
              <h3 className="font-display text-xl font-semibold text-[#063B73]">Integrity</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                We uphold the highest standards of ethics, transparency, and
                accountability in research publishing.
              </p>
            </div>
            <div className="border border-slate-900/10 border-l-4 border-l-[#EDBE87] bg-white p-6 text-center">
              <h3 className="font-display text-xl font-semibold text-[#063B73]">Collaboration</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                We foster partnerships between authors, reviewers, and editors to
                strengthen knowledge exchange.
              </p>
            </div>
            <div className="border border-slate-900/10 border-l-4 border-l-[#EDBE87] bg-white p-6 text-center">
              <h3 className="font-display text-xl font-semibold text-[#063B73]">Accessibility</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                We believe knowledge should be open and accessible to all,
                regardless of geography or institution.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Closing — original copy, kept verbatim */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="mt-20 bg-[#063B73] px-6 py-12 text-center text-white md:px-12">
          <p className="mx-auto max-w-3xl text-lg leading-relaxed">
            At Scippra, we are not just a platform—we are a community committed
            to advancing scholarship and shaping the future of academic
            publishing.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href="/publications/list"><span className="btn btn-primary px-5 py-2.5">Explore publications</span></Link>
            <Link href="/contact"><span className="btn btn-ghost-light px-5 py-2.5">Contact us</span></Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
