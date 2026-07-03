"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-[78vh] flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-purple-100 px-6 py-10">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl w-full text-center"
      >
        <div className="inline-block px-4 py-2 rounded-full bg-pink-100 text-pink-600 font-semibold mb-4">
          🌸 AI Companion for Every Girl
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold text-pink-600">
          Sakhi
        </h1>

        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Your personal AI companion for health, safety, emotional wellbeing
          and everyday support.
        </p>

        <div className="mt-8 flex justify-center gap-4">

          <Link href="/login">
            <button className="px-8 py-3 rounded-full bg-pink-600 text-white font-semibold hover:bg-pink-700 shadow-xl transition">
              Get Started
            </button>
          </Link>

          <button className="px-8 py-3 rounded-full border border-pink-300 bg-white hover:bg-pink-50 font-semibold transition">
            Learn More
          </button>

        </div>

        <div className="mt-10 bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-6 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-pink-600">
            🌸 One App. Every Support.
          </h2>

          <p className="mt-3 text-gray-600">
            Track Periods • AI Companion • SOS • Mood Journal • Resource Hub • Community
          </p>
        </div>

      </motion.div>
    </section>
  );
}