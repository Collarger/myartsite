"use client";
import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.target);

    try {
      /*
        Replace YOUR_FORMSPREE_ID with your form ID from formspree.io
        Example: https://formspree.io/f/xpzgkwrq
        Sign up at formspree.io, create a form, and paste your ID here.
        Formspree will forward submissions to your email without exposing it.
      */
      const response = await fetch("https://formspree.io/f/xaqpnjwe", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("success");
        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <div>
        <label className="block text-xs tracking-[0.2em] uppercase text-white/50 mb-3">
          Name
        </label>
        <input
          type="text"
          name="name"
          required
          className="w-full border-b border-white/20 pb-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/60 transition-colors bg-transparent"
        />
      </div>
      <div>
        <label className="block text-xs tracking-[0.2em] uppercase text-white/50 mb-3">
          Email
        </label>
        <input
          type="email"
          name="email"
          required
          className="w-full border-b border-white/20 pb-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/60 transition-colors bg-transparent"
        />
      </div>
      <div>
        <label className="block text-xs tracking-[0.2em] uppercase text-white/50 mb-3">
          Message
        </label>
        <textarea
          name="message"
          required
          rows={5}
          className="w-full border-b border-white/20 pb-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/60 transition-colors bg-transparent resize-none"
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="text-xs tracking-[0.3em] uppercase border border-white/40 px-10 py-3 text-white hover:bg-white hover:text-black transition-colors disabled:opacity-40"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
      {status === "success" && (
        <p className="text-xs tracking-wide text-white/60">
          Message sent — I will be in touch soon.
        </p>
      )}
      {status === "error" && (
        <p className="text-xs tracking-wide text-red-400">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
