"use client";

import Image from "next/image";

/*
  Footer — Journivo (2026-12-01 restyle)
  Branding is Journivo throughout, matching the header. Contact details
  are the ones already in this repo (header / Contact page):
  wisdomchukwuemeka97@gmail.com and +234 905 998 7650.
*/
export const Footer = () => {
  return (
    <>
      <footer className="relative overflow-hidden bg-[#1C1A16] text-white">
        <div className="pointer-events-none absolute -top-32 right-0 h-64 w-64 rounded-full bg-[#9C3B22]/25 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 rounded-full bg-[#1E4A38]/40 blur-3xl" />
        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-4 pb-8 pt-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {/* Column 1: Logo + Mission */}
          <div>
            <div>
              <Image
                src="/logo/logo2.png"
                alt="Journivo logo"
                width={150}
                height={100}
                priority
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              We are breaking down the barriers in academic publishing, so
              research stays accessible, affordable and transparent, and
              reaches people all over the world.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="mb-4 font-display text-lg font-semibold text-white">Quick Links</h3>
            {/* All links verified against real routes in the repo. */}
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <li><a href="/about" className="transition hover:text-[#F0EAE0] hover:underline">About Us</a></li>
              <li><a href="/publications/list" className="transition hover:text-[#F0EAE0] hover:underline">Journals</a></li>
              <li><a href="/conference/upcoming" className="transition hover:text-[#F0EAE0] hover:underline">Conferences</a></li>
              <li><a href="/guidelines/author" className="transition hover:text-[#F0EAE0] hover:underline">Guidelines</a></li>
              <li><a href="/our-services" className="transition hover:text-[#F0EAE0] hover:underline">Services</a></li>
              <li><a href="/contact" className="transition hover:text-[#F0EAE0] hover:underline">Contact</a></li>
              <li><a href="/authorspage" className="transition hover:text-[#F0EAE0] hover:underline">Authors</a></li>
              <li><a href="/terms" className="transition hover:text-[#F0EAE0] hover:underline">Terms</a></li>
            </ul>
          </div>

          {/* Column 3: Contact + Socials */}
          <div>
            <h3 className="mb-4 font-display text-lg font-semibold text-white">Get in Touch</h3>
            <p className="text-sm text-white/75">📍 Port Harcourt, Rivers State, Nigeria</p>
            <p className="mt-1 text-sm">
              ✉️{" "}
              <a href="mailto:wisdomchukwuemeka97@gmail.com" className="break-all text-white/75 hover:text-white hover:underline">
                wisdomchukwuemeka97@gmail.com
              </a>
            </p>
            <p className="mb-4 mt-1 text-sm">
              📞{" "}
              <a href="tel:+2349059987650" className="text-white/75 hover:text-white hover:underline">
                +234 905 998 7650
              </a>
            </p>

            <div className="mt-1 flex flex-wrap gap-3">
              <a href="#" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:border-[#9C3B22] hover:bg-[#9C3B22]/30"><i className="bi bi-facebook text-lg"></i></a>
              <a href="#" aria-label="Twitter" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:border-[#9C3B22] hover:bg-[#9C3B22]/30"><i className="bi bi-twitter text-lg"></i></a>
              <a href="#" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:border-[#9C3B22] hover:bg-[#9C3B22]/30"><i className="bi bi-linkedin text-lg"></i></a>
              <a href="#" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:border-[#9C3B22] hover:bg-[#9C3B22]/30"><i className="bi bi-instagram text-lg"></i></a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative border-t border-white/10 px-4 py-4 text-center text-xs text-white/70">
          © {new Date().getFullYear()} Journivo. All Rights Reserved.
        </div>
      </footer>
    </>
  );
};
