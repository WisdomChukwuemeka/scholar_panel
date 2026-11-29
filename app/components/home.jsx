"use client";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import { highlights, sections, editorialBoard, articles } from "./image";

// Text data in an array


 // Card animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    hover: { scale: 1.03, boxShadow: "0px 8px 20px rgba(0,0,0,0.15)" },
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



export default function HomePage () {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoggin, setIsLoggin] = useState(false);
  

  // Auto change highlight every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % highlights.length);
    }, 10000); // 10 seconds
    return () => clearInterval(interval);
  }, []);

  // (Floating customer-care icon removed — the Journivo Guide in
  // layout.js now sits bottom-right and links to /contact.)


  return (
    <>
      {/* First Section — captivating photo hero.
          Photography: /hero/hero-researchers.jpg — generated for Journivo:
          diverse polished researchers in a bright futuristic library.
          The old /logo/book.png background did not show people. */}
      <section id="hero" data-tour="hero" className="relative overflow-hidden bg-[#0a1633] text-white">
        <div className="absolute inset-0">
          <Image
            src="/hero/hero-researchers.jpg"
            alt="Diverse researchers collaborating in a bright modern library"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060d24]/95 via-[#0a1633]/75 to-[#0a1633]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1633] via-transparent to-[#0a1633]/30" />
        </div>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="relative mx-auto flex min-h-[560px] max-w-7xl flex-col justify-center px-6 py-20 md:min-h-[640px] md:py-28"
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-teal-200 backdrop-blur">
            Open Access &bull; Peer-Reviewed &bull; Global
          </span>
          <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.05] md:text-7xl">
            Publications, <span className="gradient-text">reimagined</span>
            <br />
            for the future of research.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 md:text-xl">
            We make publishing your work super easy from the comfort of your home.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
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
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-slate-200">
            <span className="flex items-center gap-2"><i className="bi bi-patch-check text-teal-300" /> Rigorous peer review</span>
            <span className="flex items-center gap-2"><i className="bi bi-globe text-teal-300" /> Open to the world</span>
            <span className="flex items-center gap-2"><i className="bi bi-lightning-charge text-teal-300" /> Prompt publishing</span>
          </div>
        </motion.div>
      </section>

      {/* Second Section */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-16 md:grid-cols-2 md:px-12 lg:py-20">
        {/* Left Images — fixed aspect ratios, object-cover, no stretching */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 gap-4"
        >
          <div className="col-span-2 overflow-hidden rounded-3xl shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5">
            <Image
              src="/library/bookfour.png"
              alt="Open Book"
              width={500}
              height={375}
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="overflow-hidden rounded-3xl shadow-lg shadow-slate-900/10 ring-1 ring-slate-900/5">
            <Image
              src="/library/booktwo.png"
              alt="Lab Experiment"
              width={250}
              height={250}
              className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="overflow-hidden rounded-3xl shadow-lg shadow-slate-900/10 ring-1 ring-slate-900/5">
            <Image
              src="/library/bookthree.png"
              alt="Molecular Research"
              width={250}
              height={250}
              className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </motion.div>

        {/* Right Text (slideshow with animation) */}
        <div className="space-y-2 flex flex-col items-center w-full overflow-hidden">
          <section className="relative w-full px-1 py-12 min-h-[250px] flex items-center justify-center md:px-0">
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
                <h2 className="text-3xl font-semibold text-[#0a1633] md:text-4xl">
                {highlights[currentIndex].title}
                </h2>
                <p className="max-w-xl leading-relaxed text-slate-600">
                  {highlights[currentIndex].description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Buttons */}
          <div className="absolute bottom-0 flex gap-4 pt-4">
            <Link href="/publications/create">
              <span className="btn btn-primary px-4 py-2.5 text-sm md:text-base">
              Submit Article
            </span>
            </Link>
        
            <Link href="/publications/list">
            <span className="btn border border-teal-600 px-4 py-2.5 text-sm text-teal-700 transition hover:bg-teal-600 hover:text-white md:text-base">
              View All Publications
            </span>
            </Link>
          </div>
          </section>      
        </div>
      </section>

      {/* Photo feature — researchers at work (generated for Journivo) */}
      <section className="relative mx-auto max-w-7xl px-6 pb-4 md:px-12">
        <div className="relative h-64 overflow-hidden rounded-3xl shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5 md:h-80">
          <Image
            src="/hero/lab-collaboration.jpg"
            alt="Two researchers reviewing a paper together in a bright modern study space"
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1633]/80 via-[#0a1633]/30 to-transparent" />
          <div className="absolute bottom-0 left-0 max-w-xl p-6 md:p-8">
            <p className="font-display text-2xl font-semibold leading-snug text-white md:text-3xl">
              Research, reviewed with care — and shared with the world.
            </p>
          </div>
        </div>
      </section>

      {/* Recent Publications */}
       <section id="tour-articles" data-tour="articles" className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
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
            <h2 className="mt-3 text-3xl font-semibold text-[#0a1633] md:text-4xl">
              Recent Articles
            </h2>
          </div>
          <div className="flex items-center gap-6 text-sm font-medium text-teal-700">
            <button className="flex items-center gap-1 hover:underline">
              <i className="bi bi-arrow-left"></i> Previous
            </button>
            <button className="hover:underline">View All</button>
            <button className="flex items-center gap-1 hover:underline">
              Next <i className="bi bi-arrow-right"></i>
            </button>
          </div>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <motion.div
              key={article.id}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              whileHover="hover"
              transition={{ delay: (index % 3) * 0.12 }}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-900/5 transition-shadow hover:shadow-2xl hover:shadow-teal-600/10"
            >
              {/* Thumbnail — fixed height, object-cover */}
              <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#0a1633]/85 px-3 py-1 text-xs font-semibold text-teal-200 backdrop-blur">
                  Peer-reviewed
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-between p-6">
                <h3 className="mb-3 font-display text-lg font-semibold leading-snug text-[#0a1633]">
                  {article.title}
                </h3>
                <p className="mb-5 font-medium text-slate-600">
                  {article.author}
                </p>
                <button className="self-start rounded-full border border-teal-600 px-4 py-2 text-sm font-semibold text-teal-700 transition hover:bg-teal-600 hover:text-white">
                  VIEW FULL ARTICLE
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section>
  <div className="mx-auto w-full max-w-7xl px-6 py-16 md:px-8">
      {/* Section Title */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mb-10 text-center"
      >
        <span className="eyebrow">Our promise</span>
        <h2 className="mt-3 text-3xl font-semibold text-[#0a1633] md:text-4xl">
          Our Publishing Commitments
        </h2>
      </motion.div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 md:gap-8">
        {sections.map((section, index) => (
          <motion.div
            key={index}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: (index % 3) * 0.1 }}
            className="group flex flex-col items-start rounded-3xl border border-slate-900/5 bg-white p-6 shadow-lg shadow-slate-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-600/10"
          >
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0a1633] to-teal-600 text-white shadow-lg shadow-teal-600/25">
              <i
                className={`${section.icon} text-xl`}
              ></i>
            </span>
            <h3 className="mb-2 font-display text-lg font-semibold leading-tight text-[#0a1633]">
              {section.title}
            </h3>
            <p className="grow text-sm leading-relaxed text-slate-600">
              {section.description}
            </p>
          </motion.div>
        ))}
      </div>
  </div>
</section>


<section id="tour-authors" data-tour="authors" className="overflow-hidden bg-[#0a1633] py-16 text-white">
      
          <div className="mb-10 flex flex-col items-center gap-4 px-6 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">
              Editorial board
            </span>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Guided by leading scholars
            </h2>
            <Link href={"/authorspage"}>
            <span className="btn btn-primary mt-2 px-5 py-3">
              View Full Editorial Board
            </span>
            </Link>
          </div>
      

      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {/* Sliding container */}
        <div className="marquee space-x-6 pr-6">
          {/* Duplicate array for smooth infinite loop */}
          {[...editorialBoard, ...editorialBoard].map((member, idx) => (
            <div
              key={idx}
              className="flex min-w-[260px] flex-col items-center rounded-3xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur transition hover:border-teal-400/40 hover:bg-white/10"
            >
              <img
                src={member.image}
                alt={member.name}
                loading="eager"            // Forces browser to load these immediately
                decoding="async"           // Decodes images asynchronously (non-blocking
                className="mb-4 h-28 w-28 rounded-full object-cover ring-4 ring-teal-400/30"
              />
              <h3 className="font-semibold text-teal-200">{member.name}</h3>
              <p className="font-bold text-white">{member.title}</p>
              <p className="mt-2 text-sm text-slate-300">
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Floating customer-care button removed: the Journivo Guide
        (mounted in layout.js, bottom-right) now handles contact help
        and links to /contact — keeping both would overlap. */}

    </>
  );
};
