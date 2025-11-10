"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white via-indigo-50 to-indigo-100 text-gray-800">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 flex justify-between items-center px-10 py-4 bg-white/80 backdrop-blur-md shadow-sm border-b border-indigo-100">
        <h1 className="text-2xl font-extrabold text-indigo-700 tracking-tight">Skilldaan</h1>
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <Link href="#features" className="hover:text-indigo-600 transition-colors">Features</Link>
          <Link href="#how-it-works" className="hover:text-indigo-600 transition-colors">How it Works</Link>
          <Link href="#about" className="hover:text-indigo-600 transition-colors">About</Link>
          <Link href="#contact" className="hover:text-indigo-600 transition-colors">Contact</Link>
        </div>
        <div className="flex gap-3">
          <button className="border border-indigo-600 text-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-50 transition-all">Login</button>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-all">Sign Up</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-center gap-10 px-8 py-24 md:py-32 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 text-center md:text-left"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold text-indigo-700 leading-tight mb-6">
            Exchange Skills. <br /> Empower Each Other.
          </h2>
          <p className="text-lg text-gray-700 max-w-lg mb-8">
            Skilldaan connects people who want to share and learn from one another. Swap your skills — teach what you know and learn what you love, all in one place.
          </p>
          <button className="bg-indigo-600 text-white text-lg px-8 py-4 rounded-full hover:bg-indigo-700 transition-transform hover:scale-105">
            Get Started
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex-1 flex justify-center"
        >
          <img
            src="/illustrations/skill-exchange.svg"
            alt="Skill Exchange Illustration"
            className="w-4/5 md:w-3/4 drop-shadow-lg"
          />
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white border-t border-indigo-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold text-indigo-700 mb-12">How Skilldaan Works</h3>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="p-6 shadow-md rounded-2xl bg-indigo-50 hover:shadow-lg transition-all">
              <h4 className="text-xl font-semibold mb-2 text-indigo-700">1. Create Profile</h4>
              <p>Sign up and add the skills you can teach and the ones you want to learn.</p>
            </div>
            <div className="p-6 shadow-md rounded-2xl bg-indigo-50 hover:shadow-lg transition-all">
              <h4 className="text-xl font-semibold mb-2 text-indigo-700">2. Find Match</h4>
              <p>Browse users who share your interests or want to learn your skills.</p>
            </div>
            <div className="p-6 shadow-md rounded-2xl bg-indigo-50 hover:shadow-lg transition-all">
              <h4 className="text-xl font-semibold mb-2 text-indigo-700">3. Exchange Skills</h4>
              <p>Connect and start learning from each other through sessions or chat.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-indigo-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold text-indigo-700 mb-12">Why Choose Skilldaan?</h3>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="p-6 shadow-lg rounded-2xl bg-white hover:shadow-xl transition-all">
              <h4 className="text-xl font-semibold mb-2 text-indigo-700">Skill Swapping</h4>
              <p>Trade your skills directly with others and learn something new without spending money.</p>
            </div>
            <div className="p-6 shadow-lg rounded-2xl bg-white hover:shadow-xl transition-all">
              <h4 className="text-xl font-semibold mb-2 text-indigo-700">Community Driven</h4>
              <p>Join a growing network of learners and teachers passionate about growth and collaboration.</p>
            </div>
            <div className="p-6 shadow-lg rounded-2xl bg-white hover:shadow-xl transition-all">
              <h4 className="text-xl font-semibold mb-2 text-indigo-700">Smart Matching</h4>
              <p>Get personalized skill matches using our intelligent pairing algorithm.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-indigo-700 text-white py-10 text-center">
        <div className="max-w-6xl mx-auto px-6">
          <h4 className="text-xl font-semibold mb-3">Skilldaan</h4>
          <p className="text-sm mb-4 opacity-80">Swap your skills, learn together, and grow as a community.</p>
          <p className="text-xs opacity-60">© {new Date().getFullYear()} Skilldaan. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
