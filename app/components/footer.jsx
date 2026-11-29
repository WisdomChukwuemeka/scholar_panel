"use client";


import Image from "next/image";
export const Footer = () => {
  return (
    <>
      <footer className="relative overflow-hidden bg-[#00549F] text-white">
        <div className="pointer-events-none absolute -top-32 right-0 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 pb-8 pt-14 md:grid-cols-3 md:px-12">
          {/* Column 1: Logo + Mission */}
          <div>
            <div>
              <Image
                            src="/logo/logo2.png"
                            alt="Logo"
                            width={150}
                            height={100}
                            priority
                            className="h-12 w-auto object-contain"
                          />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              Breaking barriers in academic publishing. Scippra is dedicated to
              making research accessible, afforadable, transparent, and globally impactful.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="mb-4 font-display text-lg font-semibold text-white">Quick Links</h3>
            {/* All links verified against real routes in the repo. */}
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <li><a href="/about" className="transition hover:text-[#EDBE87]">About Us</a></li>
              <li><a href="/publications/list" className="transition hover:text-[#EDBE87]">Journals</a></li>
              <li><a href="/conference/upcoming" className="transition hover:text-[#EDBE87]">Conferences</a></li>
              <li><a href="/guidelines/author" className="transition hover:text-[#EDBE87]">Guidelines</a></li>
              <li><a href="/our-services" className="transition hover:text-[#EDBE87]">Services</a></li>
              <li><a href="/contact" className="transition hover:text-[#EDBE87]">Contact</a></li>
              <li><a href="/authorspage" className="transition hover:text-[#EDBE87]">Authors</a></li>
              <li><a href="/terms" className="transition hover:text-[#EDBE87]">Terms</a></li>
            </ul>
          </div>

          {/* Column 3: Contact + Socials */}
          <div>
            <h3 className="mb-4 font-display text-lg font-semibold text-white">Get in Touch</h3>
            <p className="text-sm">📍 Port Harcourt, Rivers State, Nigeria</p>
            <p className="mt-1 text-sm">✉️ contact@Scippra.org</p>
            <p className="mb-4 mt-1 text-sm">📞 +234 800 123 4567</p>

            <div className="mt-1 flex space-x-3">
              <a href="#" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:border-[#0E64CC]/50 hover:bg-[#0E64CC]/20 hover:text-[#EDBE87]"><i className="bi bi-facebook text-lg"></i></a>
              <a href="#" aria-label="Twitter" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:border-[#0E64CC]/50 hover:bg-[#0E64CC]/20 hover:text-[#EDBE87]"><i className="bi bi-twitter text-lg"></i></a>
              <a href="#" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:border-[#0E64CC]/50 hover:bg-[#0E64CC]/20 hover:text-[#EDBE87]"><i className="bi bi-linkedin text-lg"></i></a>
              <a href="#" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:border-[#0E64CC]/50 hover:bg-[#0E64CC]/20 hover:text-[#EDBE87]"><i className="bi bi-instagram text-lg"></i></a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative border-t border-white/10 py-4 text-center text-xs text-white/80">
          © {new Date().getFullYear()} Scippra. All Rights Reserved.
        </div>
      </footer>
    </>
  );
};
