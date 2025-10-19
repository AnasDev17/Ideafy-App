import React from "react";
import { Link } from "react-router";
import Header from "../components/Header";
export default function HomePage() {
  return (
    <div className="bg-[#fafafa] text-gray-900 min-h-screen font-inter">
      {/* ===== Navbar ===== */}
      <Header/>
      {/* ===== Hero Section ===== */}
      <section className="flex flex-col items-center text-center px-6 mt-20">
        <h2 className="text-5xl sm:text-6xl font-extrabold mb-6 tracking-tight">
          Turn Your <span className="text-gray-600">Idea</span> Into a <br />
          Winning <span className="underline decoration-gray-900">Pitch</span>
        </h2>
        <p className="text-gray-600 text-lg sm:text-xl max-w-2xl mb-10">
          Craft clean, investor-ready startup pitches with{" "}
          <span className="font-semibold text-gray-900">Google Gemini AI</span>.
        </p>
        <button className="px-8 py-3 rounded-lg bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-all">
          <Link to={'./main'}>Get Started 🚀</Link> 
        </button>
      </section>

      {/* ===== Features Section ===== */}
      <section className="max-w-6xl mx-auto mt-28 px-6">
        <h3 className="text-3xl sm:text-4xl font-bold text-center mb-16">
          Why Choose <span className="text-gray-700">PitchCraft?</span>
        </h3>

        <div className="grid sm:grid-cols-3 gap-8">
          {[
            {
              title: "Smart Idea Analysis",
              desc: "Gemini AI dissects your concept and highlights unique strengths."
            },
            {
              title: "Instant AI Pitch",
              desc: "Generate catchy names, taglines, and summaries in seconds."
            },
            {
              title: "Save & Share",
              desc: "Store your generated pitches and share them easily with others."
            }
          ].map((f, i) => (
            <div
              key={i}
              className="p-8 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
            >
              <h4 className="text-xl font-semibold mb-3">{f.title}</h4>
              <p className="text-gray-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== How It Works ===== */}
      <section className="max-w-6xl mx-auto mt-28 px-6 text-center">
        <h3 className="text-3xl sm:text-4xl font-bold mb-12">
          How It <span className="text-gray-700">Works</span>
        </h3>
        <div className="grid sm:grid-cols-3 gap-8">
          {[
            { step: "1️⃣", text: "Describe your startup idea" },
            { step: "2️⃣", text: "Gemini crafts your perfect pitch" },
            { step: "3️⃣", text: "Save & share your results instantly" }
          ].map((s, i) => (
            <div
              key={i}
              className="p-8 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
            >
              <span className="text-4xl mb-4 block">{s.step}</span>
              <p className="text-gray-700 font-medium">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA Section ===== */}
      <section className="mt-28 text-center px-6">
        <div className="bg-gray-900 text-white rounded-3xl p-10 sm:p-16 mx-auto max-w-4xl">
          <h3 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Create Your Pitch?
          </h3>
          <p className="text-gray-300 text-lg mb-8">
            Let AI turn your raw ideas into professional startup stories.
          </p>
          <button className="px-10 py-4 bg-white text-gray-900 rounded-xl font-semibold hover:scale-105 hover:shadow-lg transition-all">
            Try PitchCraft Now
          </button>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="mt-28 border-t border-gray-200 py-10 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} PitchCraft — Built with 🤍 by Team Hackathon
      </footer>
    </div>
  );
}
