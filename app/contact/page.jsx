"use client";

import Image from "next/image";
import { useState } from "react";
import { MessageAPI } from "@/app/services/api"; //  your Django API integration
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from 'framer-motion'

/*
  Contact — Journivo / Scippra
  Restyled in the Kimpact style (Playfair Display + Inter, blues #0E64CC/#00549F/#063B73).
  Contact details below are the ones already in this repo (CEO card):
  wisdomchukwuemeka97@gmail.com and +234 905 998 7650 — nothing new
  was invented.

  FORM / BACKEND NOTE — read before wiring anything else:
  This form still submits through the site's existing message service
  (MessageAPI.create, as before). It is NOT wired directly to an email
  inbox or to any new backend. If that service is unavailable, the form
  shows an error, nothing is sent, and the visitor is pointed to the
  email address above. Client-side validation + success state are new;
  the submission path itself is unchanged.
*/

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    subject: "",
    text: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const validate = () => {
    const next = {};
    if (formData.full_name.trim().length < 2) next.full_name = "Please enter your full name.";
    if (!EMAIL_RE.test(formData.email.trim())) next.email = "Please enter a valid email address.";
    if (!formData.subject.trim()) next.subject = "Please choose or enter a subject.";
    if (formData.text.trim().length < 10) next.text = "Please write a message of at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSendError("");
    if (!validate()) return;
    setIsSubmitting(true);

    try {
      // Same API shape as before: { full_name, email, text }.
      // Subject is carried inside the message text so the API is unchanged.
      await MessageAPI.create({
        full_name: formData.full_name.trim(),
        email: formData.email.trim(),
        text: `[${formData.subject.trim()}] ${formData.text.trim()}`,
      });
      toast.success("✅ Message sent successfully!", {
        position: "top-right",
        autoClose: 4000,
        theme: "colored",
      });
      setSent(true);
      setFormData({ full_name: "", email: "", subject: "", text: "" });
    } catch (error) {
      console.error("Message send error:", error);
      setSendError("Your message was not sent — the message service could not be reached. Please try again, or email wisdomchukwuemeka97@gmail.com directly.");
      toast.error("❌ Failed to send message. Please try again.", {
        position: "top-right",
        autoClose: 4000,
        theme: "colored",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (hasError) =>
    `w-full rounded-xl border bg-white p-3 shadow-sm outline-none transition focus:ring-2 focus:ring-[#0E64CC] ${hasError ? "border-red-500" : "border-slate-200"}`;

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#063B73] px-6 py-16 text-white md:py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mx-auto max-w-7xl">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#DBE9F5]">
            Contact
          </span>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">Contact Us</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-300">
            We’d love to hear from you. Whether you’re an author, reviewer,
            editor, or partner, Scippra is here to connect with you.
          </p>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-12">
        <ToastContainer />
        <div className="grid gap-10 lg:grid-cols-5">
          {/* CEO Info — details as in the repo */}
          <div className="lg:col-span-2">
            <div className="rounded-3xl bg-white p-8 shadow-xl shadow-slate-900/5 ring-1 ring-slate-900/5">
              <div className="flex flex-col items-center text-center">
                <Image
                  src="/ceo/ceo1.png"
                  alt="CEO - Chukwuemeka Wisdom Chinagorom"
                  width={200}
                  height={200}
                  className="h-44 w-44 rounded-full object-cover ring-4 ring-[#0E64CC]/30"
                />
                <h2 className="mt-5 font-display text-2xl font-semibold text-[#063B73]">Editor in Chief</h2>
                <p className="text-slate-500">Founder & CEO, Scippra</p>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                <li>
                  <strong className="text-[#063B73]">Email:</strong>{" "}
                  <a href="mailto:wisdomchukwuemeka97@gmail.com" className="text-[#00549F] hover:underline">
                    wisdomchukwuemeka97@gmail.com
                  </a>
                </li>
                <li>
                  <strong className="text-[#063B73]">Phone:</strong>{" "}
                  <a href="tel:+2349059987650" className="text-[#00549F] hover:underline">
                    +234 905 998 7650
                  </a>
                </li>
              </ul>
              <p className="mt-6 border-l-4 border-l-[#EDBE87] bg-[#DBE9F5] p-4 text-xs leading-relaxed text-slate-600">
                Prefer email? Write to the address above and mention whether
                your message is about publishing, reviewing, or a partnership.
              </p>
            </div>
          </div>

          {/* General Contact Form */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl bg-white p-8 shadow-xl shadow-slate-900/5 ring-1 ring-slate-900/5">
              <h2 className="font-display text-2xl font-semibold text-[#063B73]">Send Us a Message</h2>

              {sent ? (
                <div className="mt-6 border-l-4 border-l-[#EDBE87] bg-[#DBE9F5] p-6 text-center">
                  <p className="text-4xl">✅</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#063B73]">Message sent — thank you!</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Your message was received. The team will get back to you at the email address you provided.
                  </p>
                  <button onClick={() => setSent(false)} className="btn btn-primary mt-5 px-5 py-2.5">
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
                  <div>
                    <label htmlFor="full_name" className="mb-2 block font-medium text-slate-700">Full Name</label>
                    <input id="full_name" type="text" name="full_name" value={formData.full_name} onChange={handleChange} className={inputClass(errors.full_name)} placeholder="Your name" />
                    {errors.full_name && <p className="mt-1 text-sm text-red-600">{errors.full_name}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block font-medium text-slate-700">Email</label>
                    <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} className={inputClass(errors.email)} placeholder="Your email" />
                    {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="subject" className="mb-2 block font-medium text-slate-700">Subject</label>
                    <select id="subject" name="subject" value={formData.subject} onChange={handleChange} className={inputClass(errors.subject)}>
                      <option value="">Choose a subject…</option>
                      <option value="Publishing a journal or article">Publishing a journal or article</option>
                      <option value="Publishing a book">Publishing a book</option>
                      <option value="Reviewing / editorial">Reviewing / editorial</option>
                      <option value="Conferences">Conferences</option>
                      <option value="Payment or subscription">Payment or subscription</option>
                      <option value="Partnership">Partnership</option>
                      <option value="Something else">Something else</option>
                    </select>
                    {errors.subject && <p className="mt-1 text-sm text-red-600">{errors.subject}</p>}
                  </div>

                  <div>
                    <label htmlFor="text" className="mb-2 block font-medium text-slate-700">Message</label>
                    <textarea id="text" rows="5" name="text" value={formData.text} onChange={handleChange} className={inputClass(errors.text)} placeholder="Write your message..."></textarea>
                    {errors.text && <p className="mt-1 text-sm text-red-600">{errors.text}</p>}
                  </div>

                  {sendError && (
                    <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm leading-relaxed text-red-700">{sendError}</p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`${isSubmitting ? "bg-slate-400" : "bg-[#0E64CC] hover:bg-[#0E64CC]"} rounded-full px-6 py-3 font-semibold text-white shadow-lg shadow-[#0E64CC]/25 transition`}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>

                  <p className="text-xs leading-relaxed text-slate-500">
                    This form sends through the site’s existing message service. It is not wired
                    directly to an email inbox — if sending fails, the form will tell you and
                    you can email the team at the address on this page instead.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
