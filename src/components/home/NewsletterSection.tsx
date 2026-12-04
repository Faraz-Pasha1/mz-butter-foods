"use client";

import React, { useState } from "react";
import { Mail, CheckCircle2, Send, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { AnimatePresence, m } from "motion/react";
import { FadeUp, LUXURY_EASE, TextReveal } from "@/components/motion/DairyMotion";

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setIsLoading(true);

    const subject = encodeURIComponent("New Community Subscription - " + email);
    const body = encodeURIComponent(
      `Hello MZ Butter & Foods,\n\nPlease add my email to your community list for fresh dairy updates, batches, and discounts:\n\nEmail: ${email}\n\nThank you!`
    );

    // Open mail client addressed directly to mzbutterfoods.info@gmail.com
    window.open(`mailto:${siteConfig.email}?subject=${subject}&body=${body}`, "_blank");

    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      setEmail("");
    }, 400);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-[#29150B] to-[#1C0E07] text-white relative overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Badge */}
        <FadeUp>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Exclusive VIP Dairy Updates</span>
          </div>
        </FadeUp>

        {/* Heading */}
        <TextReveal delay={0.06}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight max-w-2xl mx-auto">
            Join our community with subscribe for update
          </h2>
        </TextReveal>

        <FadeUp delay={0.12}>
          <p className="text-sm sm:text-base text-amber-100/80 mt-3 max-w-xl mx-auto leading-relaxed">
            Be the first to hear about fresh seasonal churn batches, special discounts, and secret culinary dessert recipes.
          </p>
        </FadeUp>

        {/* Email Subscribe Section */}
        <FadeUp delay={0.18} className="mt-8 max-w-lg mx-auto">
          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <m.div
                key="submitted"
                initial={{ opacity: 0, y: 12, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: LUXURY_EASE }}
                className="p-5 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 flex items-center justify-center gap-3"
              >
                <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                <div className="text-left">
                  <h4 className="text-sm font-bold text-white">
                    Welcome to MZ Butter &amp; Foods Community!
                  </h4>
                  <p className="text-xs text-emerald-200/90 mt-0.5">
                    Your subscription details have been dispatched to <strong>{siteConfig.email}</strong>. Check your inbox for updates!
                  </p>
                </div>
              </m.div>
            ) : (
              <m.form
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: LUXURY_EASE }}
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <div className="relative flex-1 group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-400/70 transition-colors duration-250 group-focus-within:text-amber-300" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white/10 border border-amber-400/30 text-white placeholder:text-amber-200/50 text-sm focus:outline-none focus:bg-white/15 focus:ring-2 focus:ring-amber-400 focus:border-transparent focus:shadow-[0_0_24px_rgba(251,191,36,0.2)] backdrop-blur-md transition-all duration-300"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="group py-3.5 px-8 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-black text-sm tracking-wide shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 cursor-pointer shrink-0 disabled:opacity-50 btn-interactive"
                >
                  {isLoading ? (
                    <span>Subscribing...</span>
                  ) : (
                    <>
                      <span>Subscribe</span>
                      <Send className="w-4 h-4 icon-arrow-right" />
                    </>
                  )}
                </button>
              </m.form>
            )}
          </AnimatePresence>

          <p className="text-[11px] text-amber-200/60 mt-3">
            Subscription details are sent directly to{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-amber-300 font-bold hover:underline"
            >
              {siteConfig.email}
            </a>
            . No spam, only pure dairy updates.
          </p>
        </FadeUp>
      </div>
    </section>
  );
};
