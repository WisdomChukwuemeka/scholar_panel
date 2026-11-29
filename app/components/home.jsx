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
      {/* First Section — Kimpact-style split hero: bright-blue text panel
          left (~38%), full-height Journivo photo right, with a white intro
          card overlapping the bottom. Journivo content, name and photo kept. */}
      <section id="hero" data-tour="hero" className="relative overflow-hidden bg-white">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-[38%_62%]">
          <div className="flex flex-col justify-center bg-[#0E64CC] px-6 py-16 text-white md:px-12 md:py-20">
            <motion.div variants={fadeUp} initial="hidden" animate="visible">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur">
                Open Access &bull; Peer-Reviewed &bull; Global
              </span>
              <h1 className="mt-6 text-5xl font-bold leading-[1.05] md:text-6xl">
                Publications, reimagined
                <br />
                for the future of research.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">
                We make publishing your work super easy from the comfort of your home.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/publications/create" id="tour-submit">
                  <span className="btn btn-navy px-6 py-3 text-base">
                    Submit Article
                  </span>
                </Link>
                <Link href="/publications/list" id="tour-publications">
                  <span className="btn bg-white px-6 py-3 text-base font-semibold text-[#0E64CC] hover:bg-[#DBE9F5]">
                    View All Publications
                  </span>
                </Link>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/90">
                <span className="flex items-center gap-2"><i className="bi bi-patch-check" /> Rigorous peer review</span>
                <span className="flex items-center gap-2"><i className="bi bi-globe" /> Open to the world</span>
                <span className="flex items-center gap-2"><i className="bi bi-lightning-charge" /> Prompt publishing</span>
              </div>
            </motion.div>
          </div>
          <div className="relative min-h-[420px] lg:min-h-[620px]">
            <Image
              src="/hero/hero-researchers.jpg"
              alt="Diverse researchers collaborating in a bright modern library"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 62vw"
              className="object-cover object-center"
            />
          </div>
        </div>
        {/* Overlapping white intro card, Kimpact style: gold left border,
            large navy serif headline left, red LEARN MORE at far right. */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex flex-wrap items-center justify-between gap-6 border-l-4 border-l-[#EDBE87] bg-white px-6 py-8 shadow-lg shadow-slate-900/5 md:-mt-16 md:px-10">
            <p className="max-w-3xl font-display text-3xl font-bold leading-tight text-[#063B73] md:text-5xl">
              Research, reviewed with care — and shared with the world.
            </p>
            <Link href="/publications/list" className="whitespace-nowrap text-sm font-bold uppercase tracking-[0.14em] text-[#A52A2A] underline underline-offset-4 hover:text-[#0E64CC]">
              Learn more
            </Link>
          </div>
        </div>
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
          <div className="col-span-2 overflow-hidden border border-slate-900/10 border-l-4 border-l-[#EDBE87] bg-white">
            <Image
              src="/library/bookfour.png"
              alt="Open Book"
              width={500}
              height={375}
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="overflow-hidden border border-slate-900/10 border-l-4 border-l-[#EDBE87] bg-white">
            <Image
              src="/library/booktwo.png"
              alt="Lab Experiment"
              width={250}
              height={250}
              className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="overflow-hidden border border-slate-900/10 border-l-4 border-l-[#EDBE87] bg-white">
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
                <h2 className="text-4xl font-bold text-[#063B73] md:text-6xl">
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
            <span className="btn border border-[#0E64CC] px-4 py-2.5 text-sm text-[#00549F] transition hover:bg-[#0E64CC] hover:text-white md:text-base">
              View All Publications
            </span>
            </Link>
          </div>
          </section>      
        </div>
      </section>

      {/* Photo feature — researchers at work (generated for Journivo) */}
      <section className="relative mx-auto max-w-7xl px-6 pb-4 md:px-12">
        <div className="relative h-64 overflow-hidden border border-slate-900/10 border-l-4 border-l-[#EDBE87] bg-white md:h-80">
          <Image
            src="/hero/lab-collaboration.jpg"
            alt="Two researchers reviewing a paper together in a bright modern study space"
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#063B73]/80 via-[#063B73]/30 to-transparent" />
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
            <h2 className="mt-3 text-4xl font-bold text-[#063B73] md:text-6xl">
              Recent Articles
            </h2>
          </div>
          <div className="flex items-center gap-6 text-sm font-medium text-[#00549F]">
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
              className="group overflow-hidden border border-slate-900/10 border-l-4 border-l-[#EDBE87] bg-white"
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
                <span className="absolute left-4 top-4 rounded-full bg-[#063B73]/85 px-3 py-1 text-xs font-semibold text-[#DBE9F5] backdrop-blur">
                  Peer-reviewed
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-between p-6">
                <h3 className="mb-3 font-display text-lg font-semibold leading-snug text-[#063B73]">
                  {article.title}
                </h3>
                <p className="mb-5 font-medium text-slate-600">
                  {article.author}
                </p>
                <button className="self-start rounded-full border border-[#0E64CC] px-4 py-2 text-sm font-semibold text-[#00549F] transition hover:bg-[#0E64CC] hover:text-white">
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
        <h2 className="mt-3 text-4xl font-bold text-[#063B73] md:text-6xl">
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
            className="group flex flex-col items-start border border-slate-900/10 border-l-4 border-l-[#EDBE87] bg-white p-6 transition-all duration-300 hover:-translate-y-1"
          >
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0E64CC] text-white">
              <i
                className={`${section.icon} text-xl`}
              ></i>
            </span>
            <h3 className="mb-2 font-display text-lg font-semibold leading-tight text-[#063B73]">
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


<section id="tour-authors" data-tour="authors" className="overflow-hidden bg-[#063B73] py-16 text-white">
      
          <div className="mb-10 flex flex-col items-center gap-4 px-6 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#DBE9F5]">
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
              className="flex min-w-[260px] flex-col items-center border border-white/10 border-l-4 border-l-[#EDBE87] bg-white/5 p-6 text-center backdrop-blur transition hover:bg-white/10"
            >
              <img
                src={member.image}
                alt={member.name}
                loading="eager"            // Forces browser to load these immediately
                decoding="async"           // Decodes images asynchronously (non-blocking
                className="mb-4 h-28 w-28 rounded-full object-cover ring-4 ring-[#0E64CC]/30"
              />
              <h3 className="font-semibold text-[#DBE9F5]">{member.name}</h3>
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
