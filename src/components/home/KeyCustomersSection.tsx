"use client";

import React from "react";
import Image from "next/image";
import { customers } from "@/data/customers";
import { useReducedMotion } from "motion/react";
import { FadeUp, TextReveal } from "@/components/motion/DairyMotion";

export const KeyCustomersSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section className="py-20 bg-[#FAF7F2] border-t border-amber-200/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <TextReveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          {/* <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Trusted Culinary Partners</span>
          </div> */}
          <h2 className="text-3xl sm:text-4xl font-black text-[#29150B] tracking-tight">
            Business Partner
          </h2>
          {/* <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-2xl mx-auto">
            From Michelin-caliber pastry chefs and artisanal French bakeries to beloved heritage sweet shops and luxury cafes.
          </p> */}
        </TextReveal>

        {/* Desktop / Tablet: Smooth Continuous Horizontal Logo Carousel (static flex grid when reduced-motion is enabled) */}
        {prefersReduced ? (
          <FadeUp className="hidden md:flex flex-wrap items-center justify-center gap-4">
            {customers.map((cust) => (
              <div
                key={cust.id}
                title={cust.name}
                className="group w-36 lg:w-40 bg-white rounded-2xl border border-amber-100/90 p-2.5 shadow-2xs flex flex-col items-center justify-center"
              >
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-amber-50/40 flex items-center justify-center">
                  <Image
                    src={cust.image}
                    alt={cust.name}
                    fill
                    sizes="160px"
                    className="object-contain p-2"
                    unoptimized
                  />
                </div>
              </div>
            ))}
          </FadeUp>
        ) : (
          <FadeUp className="hidden md:block relative partner-marquee-wrapper overflow-hidden py-2">
            {/* Soft edge fade masks */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#FAF7F2] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#FAF7F2] to-transparent z-10" />

            <div className="animate-partner-marquee flex items-center gap-4">
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                  className="flex items-center gap-4 shrink-0"
                >
                  {customers.map((cust) => (
                    <div
                      key={`${dupIndex}-${cust.id}`}
                      title={cust.name}
                      className="group w-36 lg:w-40 shrink-0 bg-white rounded-2xl border border-amber-100/90 p-2.5 shadow-2xs hover:shadow-lg hover:border-amber-300/80 transition-[transform,box-shadow,border-color] duration-300 flex flex-col items-center justify-center hover:-translate-y-1"
                    >
                      <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-amber-50/40 flex items-center justify-center">
                        <Image
                          src={cust.image}
                          alt={cust.name}
                          fill
                          sizes="160px"
                          className="object-contain p-2 group-hover:scale-108 transition-transform duration-300"
                          unoptimized
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </FadeUp>
        )}

        {/* Mobile: Touch-Friendly Horizontal Swipe Carousel */}
        <FadeUp className="md:hidden -mx-4 px-4">
          <div
            className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-none touch-pan-x"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {customers.map((cust) => (
              <div
                key={cust.id}
                className="group w-28 sm:w-32 shrink-0 snap-start bg-white rounded-xl border border-amber-100/90 p-2 shadow-2xs flex flex-col items-center justify-center"
              >
                <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-amber-50/50 flex items-center justify-center">
                  <Image
                    src={cust.image}
                    alt={cust.name}
                    fill
                    sizes="128px"
                    className="object-contain p-1.5"
                    unoptimized
                  />
                </div>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* Bottom Trust Stat Bar */}
        {/* <div className="mt-12 p-6 rounded-3xl bg-amber-600 text-white flex flex-col sm:flex-row items-center justify-around gap-6 text-center shadow-xl shadow-amber-600/20">
          <div>
            <span className="text-3xl font-black block">1,500+</span>
            <span className="text-xs text-amber-100 uppercase tracking-wider font-semibold">
              Daily Household Deliveries
            </span>
          </div>
          <div className="hidden sm:block w-px h-10 bg-amber-500/50" />
          <div>
            <span className="text-3xl font-black block">85+</span>
            <span className="text-xs text-amber-100 uppercase tracking-wider font-semibold">
              Commercial Bakery Clients
            </span>
          </div>
          <div className="hidden sm:block w-px h-10 bg-amber-500/50" />
          <div>
            <span className="text-3xl font-black block">100%</span>
            <span className="text-xs text-amber-100 uppercase tracking-wider font-semibold">
              Purity &amp; Safety Rating
            </span>
          </div>
        </div> */}
      </div>
    </section>
  );
};
