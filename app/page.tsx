"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="relative overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-prism-yellow to-ai-cyan rounded-lg" />
            <span className="text-xl font-bold tracking-tight">Prism</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-zinc-400 hover:text-white transition-colors text-sm">
              Features
            </a>
            <a href="#how-it-works" className="text-zinc-400 hover:text-white transition-colors text-sm">
              How It Works
            </a>
            <a href="#privacy" className="text-zinc-400 hover:text-white transition-colors text-sm">
              Privacy
            </a>
          </div>
          <button className="px-6 py-2.5 bg-prism-yellow text-void-black rounded-full font-medium text-sm hover:bg-opacity-90 transition-all">
            Join Waitlist
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative px-6 pt-20">
        {/* Animated background grid */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
              `,
              backgroundSize: "80px 80px",
              transform: `translateY(${scrollY * 0.5}px)`,
            }}
          />
        </div>

        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-prism-yellow opacity-10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-ai-cyan opacity-10 blur-[120px] rounded-full animate-pulse delay-1000" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8">
            <div className="w-2 h-2 bg-ai-cyan rounded-full animate-pulse" />
            <span className="text-sm text-zinc-400">Powered by Advanced AI Recognition</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight text-balance">
            Share moments.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-yellow to-ai-cyan">
              Not everyone.
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-zinc-400 mb-12 max-w-3xl mx-auto text-balance">
            Prism intelligently recognizes faces in your photos and shares them only with the people who matter.
            No tags. No awkward exclusions. Just intelligent privacy.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 py-4 bg-prism-yellow text-void-black rounded-full font-semibold text-lg hover:scale-105 transition-transform shadow-lg shadow-prism-yellow/20">
              Get Early Access
            </button>
            <button className="px-8 py-4 glass rounded-full font-semibold text-lg hover:bg-white/10 transition-all flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
              </svg>
              Watch Demo
            </button>
          </div>

          {/* Hero visual */}
          <div className="mt-20 relative">
            <div className="glass rounded-3xl p-8 max-w-4xl mx-auto">
              <div className="aspect-video bg-gradient-to-br from-deep-surface to-void-black rounded-2xl relative overflow-hidden">
                {/* Mock photo grid */}
                <div className="absolute inset-0 grid grid-cols-3 gap-4 p-8">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className="bg-white/5 rounded-xl relative overflow-hidden group hover:scale-105 transition-transform cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-prism-yellow/20 to-neon-pink/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute top-2 right-2 w-8 h-8 bg-neon-pink/80 rounded-full border-2 border-white/30 flex items-center justify-center">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  ))}
                </div>
                {/* AI processing overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="glass px-6 py-3 rounded-full flex items-center gap-2">
                    <div className="w-2 h-2 bg-ai-cyan rounded-full animate-pulse" />
                    <span className="text-sm">AI Processing...</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              Intelligence meets
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-yellow to-neon-pink"> privacy</span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Advanced AI that understands context, relationships, and consent.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
                  </svg>
                ),
                title: "Face ID Recognition",
                description: "Military-grade facial recognition that identifies friends instantly. One-time setup, lifetime intelligence.",
                accent: "neon-pink",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                ),
                title: "Zero-Tag Sharing",
                description: "No manual tagging. No awkward selections. AI determines who gets what, automatically and privately.",
                accent: "prism-yellow",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                  </svg>
                ),
                title: "Selective Privacy",
                description: "Create micro-circles. Beach trip? Only beach friends see it. Wedding? Family and close friends only.",
                accent: "ai-cyan",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="glass rounded-3xl p-8 hover:bg-white/5 transition-all group cursor-pointer"
                onMouseEnter={() => setActiveFeature(idx)}
              >
                <div
                  className={`w-16 h-16 rounded-2xl bg-${feature.accent}/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <div className={`text-${feature.accent}`}>{feature.icon}</div>
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              Three steps to
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-ai-cyan to-prism-yellow"> intelligent sharing</span>
            </h2>
          </div>

          <div className="space-y-24">
            {[
              {
                step: "01",
                title: "Train Your AI",
                description: "Import your contacts. Prism learns faces from existing photos or quick selfie captures. One-time setup, powered by on-device ML.",
                visual: "face-scan",
              },
              {
                step: "02",
                title: "Upload & Analyze",
                description: "Drop your photos. Our AI instantly identifies every face, location context, and event type. Processing happens in milliseconds.",
                visual: "processing",
              },
              {
                step: "03",
                title: "Auto-Distribute",
                description: "Photos instantly route to the right people. Your friends receive only photos they're in. Zero effort. Maximum privacy.",
                visual: "sharing",
              },
            ].map((item, idx) => (
              <div key={idx} className="grid md:grid-cols-2 gap-12 items-center">
                <div className={idx % 2 === 1 ? "md:order-2" : ""}>
                  <div className="text-6xl font-bold text-white/5 mb-4">{item.step}</div>
                  <h3 className="text-4xl font-bold mb-6">{item.title}</h3>
                  <p className="text-xl text-zinc-400 leading-relaxed">{item.description}</p>
                </div>
                <div className={idx % 2 === 1 ? "md:order-1" : ""}>
                  <div className="glass rounded-3xl p-8 aspect-square flex items-center justify-center">
                    <div className="text-8xl">
                      {idx === 0 && "👤"}
                      {idx === 1 && "⚡"}
                      {idx === 2 && "✨"}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section id="privacy" className="py-32 px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8">
            <svg className="w-4 h-4 text-ai-cyan" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm text-zinc-400">Privacy-First Architecture</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            Your data. Your control.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-ai-cyan">
              Always.
            </span>
          </h2>

          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
            End-to-end encryption. On-device processing. Zero data mining. We don't see your photos. We don't sell your data. Period.
          </p>

          <div className="grid md:grid-cols-3 gap-6 text-left">
            {[
              {
                title: "E2E Encrypted",
                desc: "Military-grade encryption from upload to delivery",
              },
              {
                title: "On-Device ML",
                desc: "Face recognition happens on your device, not our servers",
              },
              {
                title: "GDPR Compliant",
                desc: "Full data portability and deletion rights",
              },
            ].map((item, idx) => (
              <div key={idx} className="glass rounded-2xl p-6">
                <h4 className="font-bold mb-2">{item.title}</h4>
                <p className="text-sm text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-[3rem] p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-prism-yellow/10 to-ai-cyan/10" />
            <div className="relative z-10">
              <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
                Ready to share
                <br />
                intelligently?
              </h2>
              <p className="text-xl text-zinc-400 mb-10">
                Join 10,000+ early adopters redefining photo privacy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-6 py-4 bg-white/5 border border-white/10 rounded-full text-white placeholder-zinc-400 focus:outline-none focus:border-prism-yellow/50 transition-colors min-w-[300px]"
                />
                <button className="px-8 py-4 bg-prism-yellow text-void-black rounded-full font-semibold hover:scale-105 transition-transform shadow-lg shadow-prism-yellow/20">
                  Get Early Access
                </button>
              </div>
              <p className="text-sm text-zinc-400 mt-6">
                Launch Q2 2025 · iOS & Android · Invitation only
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-prism-yellow to-ai-cyan rounded-lg" />
              <span className="text-xl font-bold tracking-tight">Prism</span>
            </div>
            <div className="flex gap-8 text-sm text-zinc-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            <div className="flex gap-4">
              {["twitter", "instagram", "github"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                  <span className="text-xs">{social[0].toUpperCase()}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="text-center text-sm text-zinc-400 mt-8">
            © 2025 Prism. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
