import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Zap, Image, Code2, Download, Star, ArrowRight, Sparkles, Layers, Palette, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";

const FEATURES = [
  {
    icon: Image,
    title: "Screenshot Mode",
    desc: "Drag, drop, or paste any screenshot. Instantly wrap it in a beautiful glassmorphic frame with glowing backgrounds.",
  },
  {
    icon: Code2,
    title: "Code Beautifier",
    desc: "Paste code snippets with real syntax highlighting. Multiple themes, line numbers, and Mac-style window controls.",
  },
  {
    icon: Monitor,
    title: "MacBook Mockup",
    desc: "Show your content inside a stunning MacBook or browser window frame — with beautiful wallpapers behind it.",
  },
  {
    icon: Layers,
    title: "Orientation Control",
    desc: "Switch between landscape, portrait, and square layouts. Perfect for every platform preset.",
  },
  {
    icon: Palette,
    title: "Glow Backgrounds",
    desc: "Radial glows, mesh gradients, solid colors — 5 color presets and a custom color picker.",
  },
  {
    icon: Download,
    title: "Platform Presets",
    desc: "Export optimized for 17 platform presets — Twitter, LinkedIn, Instagram, YouTube, 4K, and more.",
  },
];

const SOCIAL_PRESETS = [
  { name: "Twitter / X", size: "1200 × 675" },
  { name: "LinkedIn Post", size: "1200 × 627" },
  { name: "Instagram Square", size: "1080 × 1080" },
  { name: "YouTube Thumbnail", size: "1280 × 720" },
  { name: "Instagram Story", size: "1080 × 1920" },
  { name: "4K Presentation", size: "3840 × 2160" },
];

export default function Landing() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-white/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-sm">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-semibold text-gray-900 text-sm tracking-tight">Beautify</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {["Features", "Presets", "Examples"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-gray-500 hover:text-gray-900 transition-colors font-medium">
                {item}
              </a>
            ))}
          </nav>
          <Button
            onClick={() => navigate("/editor")}
            className="h-8 px-4 text-sm font-semibold bg-gray-900 hover:bg-gray-700 text-white rounded-full shadow-sm"
          >
            Open Editor
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-blue-50/40 to-white pt-24 pb-20">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-blue-400/10 blur-3xl" />
          <div className="absolute top-32 left-1/4 w-64 h-64 rounded-full bg-violet-400/10 blur-2xl" />
          <div className="absolute top-32 right-1/4 w-64 h-64 rounded-full bg-blue-400/08 blur-2xl" />
        </div>

        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold mb-6 shadow-sm">
              <Sparkles className="w-3 h-3" />
              100% Free · No Backend · Works Offline
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.08] tracking-tight mb-6">
              Turn screenshots into
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-violet-600">
                premium visuals.
              </span>
            </h1>

            <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
              Wrap any screenshot or code snippet in a beautiful glassmorphic frame with glowing backgrounds. 
              Export in 17 platform-optimized sizes — instantly.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                onClick={() => navigate("/editor")}
                className="h-12 px-8 text-base font-semibold bg-gray-900 hover:bg-gray-700 text-white rounded-full shadow-lg shadow-gray-900/20 group"
              >
                Start Beautifying
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-transform" />
              </Button>
              <p className="text-sm text-gray-400 sm:ml-2">No sign-up required</p>
            </div>
          </motion.div>

          {/* App Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 relative"
          >
            <div className="relative mx-auto max-w-4xl rounded-2xl overflow-hidden shadow-2xl shadow-gray-900/15 border border-black/[0.06]">
              {/* Fake browser chrome */}
              <div className="bg-[#f0f0f0] h-9 flex items-center px-4 gap-2 border-b border-black/[0.06]">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-white rounded-md h-5 max-w-xs mx-auto flex items-center justify-center">
                    <span className="text-[10px] text-gray-400 font-mono">beautify.app/editor</span>
                  </div>
                </div>
              </div>
              {/* Preview screenshot — a simulated card */}
              <div className="bg-[#f5f5f7] h-72 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-purple-500 blur-[80px] opacity-40" />
                </div>
                <div className="relative z-10 flex gap-6">
                  {/* Simulated sidebar */}
                  <div className="w-36 bg-white/80 backdrop-blur rounded-xl shadow-sm border border-black/5 p-3 space-y-3">
                    {[80, 60, 90, 70, 50].map((w, i) => (
                      <div key={i} className="space-y-1">
                        <div className="h-1.5 rounded-full bg-gray-200" style={{ width: `${w}%` }} />
                        <div className="h-4 rounded-md bg-gray-100 w-full" />
                      </div>
                    ))}
                  </div>
                  {/* Simulated canvas */}
                  <div className="w-64 h-48 rounded-2xl overflow-hidden shadow-xl relative flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#1a0533 0%,#0a0a1a 100%)' }}>
                    <div className="absolute w-40 h-40 rounded-full bg-purple-500 blur-[60px] opacity-50" />
                    <div className="relative z-10 bg-white/10 backdrop-blur border border-white/20 rounded-xl w-44 h-32 flex items-center justify-center shadow-2xl">
                      <div className="text-white/60 text-xs font-mono text-center space-y-1">
                        <div className="text-purple-300 font-semibold">function <span className="text-yellow-300">hello</span>()</div>
                        <div className="text-gray-400 ml-2">return <span className="text-green-300">'world'</span></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Everything you need</h2>
            <p className="text-lg text-gray-500 max-w-xl mx-auto font-light">
              A powerful toolkit for developers who want their content to look premium.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="bg-gray-50 rounded-2xl p-6 border border-black/[0.05] hover:border-black/[0.10] hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-black/[0.06] flex items-center justify-center mb-4 group-hover:shadow-md transition-shadow">
                  <f.icon className="w-5 h-5 text-blue-500" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Presets */}
      <section id="presets" className="py-24 bg-gray-50 border-y border-black/[0.05]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Platform-Optimized Exports</h2>
            <p className="text-lg text-gray-500 font-light">
              17 pre-built sizes — from TikTok stories to 4K presentations.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {SOCIAL_PRESETS.map((p) => (
              <div key={p.name} className="bg-white rounded-2xl p-4 text-center border border-black/[0.05] shadow-sm hover:shadow-md transition-shadow">
                <div className="font-semibold text-gray-900 text-sm mb-1">{p.name}</div>
                <div className="text-xs text-gray-400 font-mono">{p.size}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 bg-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/25">
            <Zap className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            Ready to make your screenshots look incredible?
          </h2>
          <p className="text-lg text-gray-500 mb-8 font-light">
            Open the editor and go from raw to beautiful in under 10 seconds.
          </p>
          <Button
            onClick={() => navigate("/editor")}
            className="h-12 px-10 text-base font-semibold bg-gray-900 hover:bg-gray-700 text-white rounded-full shadow-lg group"
          >
            Open Editor — It's Free
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-transform" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/[0.06] py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
              <Zap className="w-2.5 h-2.5 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-900">Beautify</span>
          </div>
          <p className="text-sm text-gray-400">100% frontend · No data collected · Works offline</p>
          <div className="flex items-center gap-1 text-sm text-gray-400">
            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
            Made with craft
          </div>
        </div>
      </footer>
    </div>
  );
}
