import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Play, Sparkles } from "lucide-react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/prism";
import { codeExample, floatingCards } from "../data/codeExample";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState("App.jsx");

  useEffect(() => {
    function handleMouseMove(e) {
      if (window.innerWidth < 768) return;
      setMousePosition({ x: e.clientX, y: e.clientY });
    }

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // 🔥 BUTTON HANDLERS
  const handleWhatsApp = () => {
    window.open(
      "https://wa.me/923095720165?text=Hi%20I%20want%20to%20start%20coding%20with%20KhanTech",
      "_blank"
    );
  };

  const handleLiveDemo = () => {
    window.open("https://coderraza.vercel.app/", "_blank");
  };

  return (
    <section
      className="
        relative flex items-center justify-center overflow-hidden
        px-4 sm:px-6 lg:px-8

        /* ✅ MOBILE NAVBAR FIX */
        pt-[calc(4rem+env(safe-area-inset-top))]
        min-h-[calc(100vh-4rem)]

        sm:pt-20
        sm:min-h-screen
      "
    >
      {/* Cursor Glow */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: `radial-gradient(
            600px circle at ${mousePosition.x}px ${mousePosition.y}px,
            rgba(59,130,246,0.15),
            transparent 40%
          )`,
        }}
      />

      {/* Ambient Blobs */}
      <div className="absolute top-24 left-4 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-24 right-4 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="max-w-7xl mx-auto relative w-full">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* LEFT */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 bg-gradient-to-r from-blue-500/15 via-blue-400/10 to-cyan-400/15 border border-white/15 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-xs sm:text-sm font-medium text-blue-200">
                Introducing KhanTech
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-6 leading-tight">
              <span className="block bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
                Code Faster
              </span>
              <span className="block bg-gradient-to-b from-blue-500 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Build Better
              </span>
              <span className="block bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
                With KhanTech
              </span>
            </h1>

            {/* Description */}
            <p className="text-gray-400 text-base lg:text-lg max-w-2xl mx-auto lg:mx-0 mb-8">
              Accelerate your development workflow with intelligent code
              completion, automated testing, and smart debugging.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              {/* WHATSAPP */}
              <button
                onClick={handleWhatsApp}
                className="group px-8 py-4 bg-gradient-to-b from-blue-600 to-blue-400 rounded-lg font-semibold flex items-center justify-center gap-2 transition hover:scale-105"
              >
                Start Coding for Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* PORTFOLIO */}
              <button
                onClick={handleLiveDemo}
                className="group px-8 py-4 bg-white/5 border border-white/10 rounded-lg font-semibold flex items-center justify-center gap-3 hover:bg-white/10 transition"
              >
                <span className="p-2 bg-white/10 rounded-full">
                  <Play className="w-4 h-4 fill-white" />
                </span>
                Book a Live Demo
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative w-full">
            {/* 🌌 Outer Glow */}
            <div className="absolute -inset-1 rounded-[32px] bg-gradient-to-r from-blue-500/30 via-cyan-400/20 to-blue-500/30 blur-2xl opacity-70" />

            {/* 🧊 Glass Container */}
            <div className="relative rounded-[32px] bg-slate-900/70 backdrop-blur-2xl border border-white/10 p-4 sm:p-5 shadow-[0_0_90px_-25px_rgba(59,130,246,0.65)]">
              {/* 💻 IDE Shell */}
              <div className="relative h-[420px] sm:h-[460px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#0b1220]/90 to-[#020617]/90 border border-white/5">
                {/* 🧠 IDE Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-2">
                      <span className="w-3 h-3 rounded-full bg-red-500" />
                      <span className="w-3 h-3 rounded-full bg-yellow-400" />
                      <span className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <span className="text-sm font-medium tracking-wide text-gray-300">
                      KhanTech
                    </span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </div>

                {/* 📦 Content */}
                <div className="flex h-full flex-col p-4">
                  {/* 📑 Tabs */}
                  <div className="mb-4 flex gap-2 overflow-x-auto">
                    {["App.jsx", "Hero.jsx", "Navbar.jsx"].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 rounded-lg text-sm border whitespace-nowrap transition-all duration-300 ${
                          activeTab === tab
                            ? "bg-gradient-to-r from-blue-500/40 to-cyan-400/40 text-white border-blue-400/30 shadow-md"
                            : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  {/* 🧾 Code Area */}
                  <div className="relative flex-1 overflow-hidden rounded-xl border border-white/10">
                    <SyntaxHighlighter
                      language="javascript"
                      style={nightOwl}
                      wrapLines
                      wrapLongLines
                      customStyle={{
                        margin: 0,
                        padding: "16px",
                        fontSize: "12px",
                        height: "100%",
                        background: "transparent",
                        overflow: "hidden", 
                      }}
                      codeTagProps={{
                        style: {
                          whiteSpace: "pre-wrap",
                          wordBreak: "break-word",
                        },
                      }}
                    >
                      {codeExample[activeTab]}
                    </SyntaxHighlighter>

                    {/* 🤖 AI Scan Glow */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/5 to-transparent animate-pulse" />
                  </div>
                </div>
              </div>

              {/* 🧠 Floating AI Insight */}
              <div
                className={`hidden lg:block absolute -bottom-6 -right-6 w-80 rounded-2xl p-4 border border-white/20 backdrop-blur-2xl
      shadow-[0_25px_70px_-20px_rgba(59,130,246,0.65)]
      animate-float ${floatingCards[activeTab].bgColor}`}
              >
                <div className="mb-2 flex items-center gap-3">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-lg ${floatingCards[activeTab].iconColor}`}
                  >
                    {floatingCards[activeTab].icon}
                  </div>
                  <span
                    className={`text-sm font-semibold ${floatingCards[activeTab].textColor}`}
                  >
                    {floatingCards[activeTab].title}
                  </span>
                </div>

                <p
                  className={`text-sm leading-relaxed ${floatingCards[activeTab].contentColor}`}
                >
                  {floatingCards[activeTab].content}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
