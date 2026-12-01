"use client";

import Link from "next/link";
// import {useState, useEffect } from "react";
// import { motion } from 'framer-motion'

export default function ServicesPage() {
  // const [loading, setLoading] = useState(true);
  
    // Simulate 5-second loading
  //   useEffect(() => {
  //   const timer = setTimeout(() => setLoading(false), 2000); // 2 seconds
  //   return () => clearTimeout(timer);
  // }, []);

  // if (loading) {
  //   const colors = ["bg-[#9C3B22]", "bg-red-500", "bg-green-500", "bg-yellow-500"];

  //   return (
  //     <div className="flex items-center justify-center h-screen space-x-4">
  //       {colors.map((color, index) => (
  //         <motion.div
  //           key={index}
  //           className={`h-6 w-6 rounded-full ${color}`}
  //           animate={{ y: [0, -20, 0] }}
  //           transition={{
  //             duration: 0.6,
  //             repeat: Infinity,
  //             repeatType: "loop",
  //             delay: index * 0.15, // stagger bounce
  //           }}
  //         />
  //       ))}
  //     </div>
  //   );
  // }
  

  return (
    <section className="bg-gray-50 py-16 px-6 sm:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        {/* Page Heading */}
        <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">
          Our Services
        </h2>
        <p className="text-center text-lg text-gray-600 mb-12">
          At Journivo, we care about getting good research out into the world,
          with careful publishing, honest editorial help, and research that
          reaches people everywhere.
        </p>

        {/* Services Grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Academic Publishing
            </h3>
            <p className="text-gray-600">
              We publish peer reviewed journals, conference proceedings, and research reports across many fields, so scholars and institutions get seen around the world.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Editorial & Peer Review
            </h3>
            <p className="text-gray-600">
              Our editorial board and reviewers hold work to high academic standards, and give kind, useful feedback that makes each publication stronger.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Indexing & Archiving
            </h3>
            <p className="text-gray-600">
              We make sure your research is indexed, easy to find, and kept safe in leading databases and repositories, so it stays visible for years to come.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Conference Publishing
            </h3>
            <p className="text-gray-600">
              We work with academic institutions to publish conference proceedings, so the research people share at events reaches a much wider audience.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Research Promotion
            </h3>
            <p className="text-gray-600">
              With digital marketing, open access strategies, and collaborations, Journivo helps your research reach further and matter more.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Author Support
            </h3>
            <p className="text-gray-600">
              From formatting your manuscript to guiding you through publication, we stay with you at every step, so publishing feels smooth, not stressful.
            </p>
          </div>
        </div>

        {/* Payment Plans Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">
            Publishing Payment Plans
          </h2>
          <p className="text-center text-gray-600 mb-12">
            We offer affordable, clear, and flexible publishing plans for authors and institutions.
          </p>

          {/* Static Pricing Plans */}
          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Publication Fee</h3>
              <p className="text-2xl font-bold text-[#9C3B22] mb-4">₦25,000</p>
              <p className="text-gray-600">One time fee for initial publication submission.</p>
            </div>
            <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Review Fee</h3>
              <p className="text-2xl font-bold text-[#9C3B22] mb-4">₦3,000</p>
              <p className="text-gray-600">Per review after two free reviews are used.</p>
            </div>
            {/* <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
              <Link href="/publications/create" className="inline-block w-full">
                <button className="w-full bg-[#9C3B22] text-white p-2 rounded hover:bg-[#7C2D18] transition">
                  Submit Publication
                </button>
              </Link>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}