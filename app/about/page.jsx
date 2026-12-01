"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

/*
  About — Journivo
  Restyled in the "Paper & Ink" editorial style (2026-12-01): warm paper,
  ink, rust and pine. All mission / vision / values copy below is the
  original text from the repo's About page, kept verbatim (brand name
  updated to Journivo). "What we publish" and "How it works" use only
  what the site itself states: journals, articles and books, open
  access, peer review, prompt publishing. No prices, deadlines or
  statistics are claimed here. The hero headline renders immediately
  with no entrance fade, so it is readable at once.
*/

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#143527] text-white">
        <div className="absolute inset-0">
          <Image
            src="/about/about-scholars.jpg"
            alt="Scholars discussing a book in a bright modern library"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C1A16]/95 via-[#143527]/85 to-[#143527]/40" />
        </div>
        <div className="relative wrap py-20 md:py-28">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F0EAE0] backdrop-blur">
            About Journivo
          </span>
          <h1 className="h-display mt-6 max-w-3xl text-white">
            Knowledge, open to <span className="text-[#F0EAE0] underline decoration-[#9C3B22] decoration-4 underline-offset-8">everyone</span>.
          </h1>
          <p className="lead mt-5 max-w-2xl text-white/85">
            Journivo is an academic publishing platform dedicated to
            empowering researchers, educators, and professionals by providing a
            transparent, accessible, and impactful way to share knowledge with the
            world.
          </p>
        </div>
      </section>

      <div className="wrap py-16">
        {/* What we publish */}
        <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
          <span className="eyebrow">What we publish</span>
          <h2 className="h-section mt-3 text-[#1C1A16]">Journals, articles &amp; books</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-[#5B5344]">
            Publish your journal, article, or book from the comfort of your home —
            and make it freely available to readers, students and researchers
            around the world through open access.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: "bi-journal-text", title: "Journals", text: "Peer-reviewed journals across disciplines, published openly for the global research community." },
              { icon: "bi-file-earmark-text", title: "Articles", text: "Research articles, reviewed thoroughly for scientific accuracy and logical outcomes." },
              { icon: "bi-book", title: "Books", text: "Books and longer works from authors and editors, shared without barriers to readers." },
            ].map((c) => (
              <div key={c.title} className="card card-hover p-6">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#9C3B22] text-white">
                  <i className={`${c.icon} text-xl`}></i>
                </span>
                <h3 className="h-card text-[#1C1A16]">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5B5344]">{c.text}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* How it works */}
        <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="mt-20">
          <span className="eyebrow">How it works</span>
          <h2 className="h-section mt-3 text-[#1C1A16]">From manuscript to the world</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", title: "Submit", text: "Send your work through the submission form, with the author guidelines to help you prepare it." },
              { n: "02", title: "Peer review", text: "Editors and reviewers check the work thoroughly for accuracy, quality and integrity." },
              { n: "03", title: "Publish", text: "Accepted work is published promptly, so research reaches readers without long delays." },
              { n: "04", title: "Share openly", text: "Published work is open access — readers anywhere can find, read and build on it." },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl bg-[#1E4A38] p-6 text-white">
                <p className="font-display text-3xl font-semibold text-[#F0EAE0]">{s.n}</p>
                <h3 className="mt-2 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/publications/create"><span className="btn btn-primary px-5 py-2.5">Submit an article</span></Link>
            <Link href="/guidelines/author"><span className="btn btn-outline px-5 py-2.5">Read author guidelines</span></Link>
          </div>
        </motion.section>

        {/* Mission & Vision — original copy, kept verbatim */}
        <div className="mt-20 grid gap-8 md:grid-cols-2">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="card p-8">
            <h2 className="font-display text-2xl font-semibold text-[#1C1A16]">Our Mission</h2>
            <p className="mt-3 leading-relaxed text-[#5B5344]">
              To advance global scholarship by providing authors, reviewers, and
              editors with a fair, fast, and inclusive publishing experience.
              Journivo bridges the gap between research and real-world impact
              through open access and academic excellence.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="card p-8">
            <h2 className="font-display text-2xl font-semibold text-[#1C1A16]">Our Vision</h2>
            <p className="mt-3 leading-relaxed text-[#5B5344]">
              To become a trusted hub for knowledge dissemination, where
              high-quality research is freely accessible and scholars worldwide
              can collaborate, learn, and inspire meaningful change.
            </p>
          </motion.div>
        </div>

        {/* Core Values — original copy, kept verbatim */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="mt-20">
          <h2 className="h-section text-center text-[#1C1A16]">Our Core Values</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card p-6 text-center">
              <h3 className="font-display text-xl font-semibold text-[#1C1A16]">Integrity</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5B5344]">
                We uphold the highest standards of ethics, transparency, and
                accountability in research publishing.
              </p>
            </div>
            <div className="card p-6 text-center">
              <h3 className="font-display text-xl font-semibold text-[#1C1A16]">Collaboration</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5B5344]">
                We foster partnerships between authors, reviewers, and editors to
                strengthen knowledge exchange.
              </p>
            </div>
            <div className="card p-6 text-center">
              <h3 className="font-display text-xl font-semibold text-[#1C1A16]">Accessibility</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5B5344]">
                We believe knowledge should be open and accessible to all,
                regardless of geography or institution.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Closing — original copy, kept verbatim */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="mt-20 rounded-3xl bg-[#143527] px-6 py-12 text-center text-white md:px-12">
          <p className="mx-auto max-w-3xl text-lg leading-relaxed">
            At Journivo, we are not just a platform—we are a community committed
            to advancing scholarship and shaping the future of academic
            publishing.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href="/publications/list"><span className="btn bg-white px-5 py-2.5 text-[#143527] hover:bg-[#F0EAE0]">Explore publications</span></Link>
            <Link href="/contact"><span className="btn btn-ghost-light px-5 py-2.5">Contact us</span></Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
