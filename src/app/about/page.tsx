"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { VscArrowLeft } from "react-icons/vsc";
import ScrollProgress from "../components/ScrollProgress";
import MobileOptimizations from "../components/MobileOptimizations";
import ParticleSystem from "../components/ParticleSystem";

type AboutData = {
  company_name: string;
  description: string;
  mission: string;
  vision: string;
  image_url: string;
};

export default function AboutPage() {
  const [about, setAbout] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const res = await fetch("/api/about");
        const data = await res.json();
        setAbout(data);
      } finally {
        setLoading(false);
      }
    };

    fetchAbout();
  }, []);

  return (
    <>
      <ScrollProgress />
      <MobileOptimizations />
      <div className="relative min-h-screen bg-black text-white">
        <ParticleSystem />
        <div className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-br from-blue-900/20 via-black/40 to-black/60" />

        <div className="relative z-10 container mx-auto px-6 py-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-8">
            <Link href="/" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors">
              <VscArrowLeft size={20} /> Back to Home
            </Link>
          </motion.div>

          {loading ? (
            <div className="mx-auto max-w-3xl rounded-xl border border-neutral-800 bg-neutral-900/50 p-8 text-center text-neutral-300">
              Loading About content...
            </div>
          ) : (
            <section className="mx-auto max-w-4xl rounded-2xl border border-neutral-800/50 bg-neutral-900/30 p-8 backdrop-blur-sm md:p-10">
              <h1 className="mb-6 text-4xl font-bold text-blue-400 md:text-5xl">{about?.company_name || "About"}</h1>

              {about?.image_url && (
                <div className="mb-8 overflow-hidden rounded-xl border border-neutral-700">
                  <img src={about.image_url} alt={about.company_name || "About Image"} className="h-auto w-full object-cover" />
                </div>
              )}

              <div className="space-y-8 leading-relaxed text-neutral-200">
                <div>
                  <h2 className="mb-2 text-2xl font-semibold text-blue-300">Description</h2>
                  <p>{about?.description || "No description configured yet."}</p>
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-semibold text-blue-300">Mission</h2>
                  <p>{about?.mission || "No mission configured yet."}</p>
                </div>
                <div>
                  <h2 className="mb-2 text-2xl font-semibold text-blue-300">Vision</h2>
                  <p>{about?.vision || "No vision configured yet."}</p>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
