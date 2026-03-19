import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, MessageSquare, Trophy, Rocket, Shield, Users, ArrowRight, Star, Clock, CheckCircle } from 'lucide-react';

export function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-900/20 via-gray-950 to-gray-950" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-brand-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full text-brand-400 text-sm font-medium mb-8">
              <Star className="w-4 h-4" />
              The Verified Academic Intelligence Platform
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-6">
              Prove What You
              <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent"> Actually </span>
              Can Do
            </h1>
            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              StudZ builds your verified academic identity from Day 1 of college. Get doubts solved by verified peers, build a tamper-proof reputation, and get hired by companies that trust real skill over resumes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/login"
                className="flex items-center gap-2 px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold text-lg transition-all shadow-lg shadow-brand-600/25 hover:shadow-brand-600/40"
              >
                Get Started Free <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#features"
                className="flex items-center gap-2 px-8 py-4 bg-gray-800/50 hover:bg-gray-800 text-gray-300 rounded-xl font-medium text-lg border border-gray-700 transition-all"
              >
                See How It Works
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-20 max-w-xl mx-auto">
              <div>
                <p className="text-3xl font-bold text-white">40M+</p>
                <p className="text-sm text-gray-500 mt-1">Engineering Students</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">&lt;30%</p>
                <p className="text-sm text-gray-500 mt-1">Get Matching Jobs</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">0</p>
                <p className="text-sm text-gray-500 mt-1">Verified Skill Proof</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
              The Problem Nobody Solves
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Companies hate resumes because everyone lies. StudZ commoditizes Trust - replacing unverifiable claims with a platform-audited Reputation Score.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: MessageSquare, title: "Can't get doubts solved", desc: 'WhatsApp groups give unverified answers with zero accountability', color: 'text-red-400' },
              { icon: Users, title: "Can't find collaborators", desc: 'LinkedIn has fake profiles with no skill proof or structure', color: 'text-orange-400' },
              { icon: Shield, title: "Can't prove real skill", desc: 'Resume + CGPA is easily faked with no real-world validation', color: 'text-yellow-400' },
              { icon: Rocket, title: "Can't launch safely", desc: 'IP theft risk, wrong co-founders, no guidance for startups', color: 'text-pink-400' },
            ].map((item, i) => (
              <div key={i} className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors">
                <item.icon className={`w-8 h-8 ${item.color} mb-4`} />
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
              Four Modules. One Verified Identity.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Doubt Engine */}
            <div className="bg-gradient-to-br from-brand-900/30 to-gray-900/50 border border-brand-800/30 rounded-2xl p-8">
              <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center mb-6">
                <MessageSquare className="w-6 h-6 text-brand-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">The Doubt Engine</h3>
              <p className="text-gray-400 mb-6">Get your doubt matched to the most qualified solver in under 2 minutes. Zero spam, zero harassment, automatic knowledge caching.</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Clock className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>Elite-first matching in 120 seconds</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Shield className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>Double-blind encrypted chat rooms</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <CheckCircle className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>Solutions cached for future students</span>
                </div>
              </div>
            </div>

            {/* Z-Fuel Economy */}
            <div className="bg-gradient-to-br from-zfuel-900/30 to-gray-900/50 border border-zfuel-800/30 rounded-2xl p-8">
              <div className="w-12 h-12 bg-zfuel-500/10 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-zfuel-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Dual Currency Economy</h3>
              <p className="text-gray-400 mb-6">Z-Fuel for daily engagement. Z-Rep for permanent reputation. Elite status cannot be bought - only earned through verified performance.</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Zap className="w-4 h-4 text-zfuel-400 shrink-0" />
                  <span>Z-Fuel: earn and spend on doubt bounties</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Star className="w-4 h-4 text-zfuel-400 shrink-0" />
                  <span>Z-Rep: permanent, unspendable reputation</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Trophy className="w-4 h-4 text-zfuel-400 shrink-0" />
                  <span>Top 1% unlocks Z-Elite Gold Card</span>
                </div>
              </div>
            </div>

            {/* Contests */}
            <div className="bg-gradient-to-br from-purple-900/30 to-gray-900/50 border border-purple-800/30 rounded-2xl p-8">
              <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-6">
                <Trophy className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Z-Contests & Witness Mode</h3>
              <p className="text-gray-400 mb-6">Bi-weekly contests with Google-proof questions. Peer witnessing ensures integrity without surveillance.</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Clock className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Every Tuesday & Saturday at 9 PM</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Users className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Peer witnesses with decoy auditing</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Shield className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Z-Rank: 3-pillar verified score</span>
                </div>
              </div>
            </div>

            {/* Incubator */}
            <div className="bg-gradient-to-br from-emerald-900/30 to-gray-900/50 border border-emerald-800/30 rounded-2xl p-8">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-6">
                <Rocket className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Z-Incubator</h3>
              <p className="text-gray-400 mb-6">AI-gated idea pipeline with Trust Sandbox. 90-day verified teamwork trail that investors trust more than any pitch deck.</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Star className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>AI Gatekeeper refines your ideas</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Trust Sandbox prevents IP theft</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Rocket className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>VC Bridge for top ventures</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-gray-800/50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-gradient-to-br from-brand-900/40 to-gray-900/50 border border-brand-800/30 rounded-3xl p-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
              Your College Rank Means Nothing.<br />
              Your Z-Rank Means Everything.
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto mb-8">
              Join StudZ today. Build your verified academic identity. Let companies find you based on what you can actually do.
            </p>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold text-lg transition-all shadow-lg shadow-brand-600/25"
            >
              Join StudZ Now <ArrowRight className="w-5 h-5" />
            </Link>
            <p className="text-sm text-gray-500 mt-4">Free forever for students. No credit card needed.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800/50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-brand-500 to-brand-700 rounded flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-display font-bold text-gray-400">StudZ</span>
              <span className="text-sm text-gray-600">- Student Dynamic Zenith</span>
            </div>
            <p className="text-sm text-gray-600">Building the Verified Academic Intelligence Graph of India</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
