"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Activity, BadgeCheck, HeartPulse, ShieldCheck } from "lucide-react";
import { BookButton, CallButton, WhatsAppButton } from "@/components/CTAButtons";
import { DoctorAvailabilityCard } from "@/components/DoctorAvailabilityCard";
import { clinicConfig } from "@/lib/clinicConfig";

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.to(".hero-float", {
        y: -16,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.25
      });
      gsap.to(".hero-visual", {
        yPercent: 4,
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden pb-16 pt-10 md:pb-24 md:pt-16">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_0.92fr]">
        <div>
          <motion.div
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#cfe0eb] bg-white px-4 py-2 text-sm font-bold text-[#087c8f] shadow-sm"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <ShieldCheck className="h-4 w-4" />
            Trusted doctors. Fast WhatsApp confirmation.
          </motion.div>
          <motion.h1
            className="max-w-4xl text-5xl font-bold tracking-normal text-[#102033] md:text-7xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
          >
            Expert Healthcare, Made Simple
          </motion.h1>
          <motion.p
            className="mt-6 max-w-2xl text-lg leading-8 text-[#5d7088] md:text-xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
          >
            Book appointments with trusted doctors and get personalized care at a modern clinic near you.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
          >
            <BookButton />
            <CallButton />
            <WhatsAppButton />
          </motion.div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {clinicConfig.trustBadges.map((badge) => (
              <span className="flex items-center gap-2 text-sm font-semibold text-[#42566d]" key={badge}>
                <BadgeCheck className="h-5 w-5 text-[#25b7b4]" />
                {badge}
              </span>
            ))}
          </div>
        </div>
        <div className="hero-visual relative">
          <div className="relative overflow-hidden rounded-[8px] border border-white bg-white shadow-2xl">
            <Image
              className="h-[520px] w-full object-cover"
              width={900}
              height={1040}
              priority
              src="https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1000&q=85"
              alt="Modern clinic doctor consultation"
            />
          </div>
          <div className="hero-float absolute -left-4 top-12 hidden rounded-[8px] bg-white p-4 shadow-xl sm:block">
            <HeartPulse className="mb-2 h-6 w-6 text-[#25b7b4]" />
            <p className="text-sm font-bold">24/7 urgent call support</p>
          </div>
          <div className="hero-float absolute -right-2 bottom-10 hidden w-72 rounded-[8px] bg-white p-4 shadow-xl md:block">
            <Activity className="mb-3 h-6 w-6 text-[#087c8f]" />
            <DoctorAvailabilityCard />
          </div>
        </div>
      </div>
    </section>
  );
}
