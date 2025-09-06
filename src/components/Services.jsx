import React from "react";
import { Palette, Star, Award, Rocket } from "lucide-react";

const services = [
  {
    icon: <Palette size={32} className="text-pink-400 mx-auto mb-3" />,
    title: "Custom & Modern design",
    desc: "Building unique, responsive, and user-friendly interfaces that fit any brand identity.",
  },
  {
    icon: <Award size={32} className="text-yellow-400 mx-auto mb-3" />,
    title: "Frontend Excellence",
    desc: "Clean, optimized, and scalable code with the latest frontend technologies.",
  },
  {
    icon: <Star size={32} className="text-yellow-300 mx-auto mb-3" />,
    title: "WordPress Expert",
    desc: "Creating and customizing WordPress websites with powerful themes & plugins.",
  },
  {
    icon: <Rocket size={32} className="text-blue-400 mx-auto mb-3" />,
    title: "Performance & SEO Ready",
    desc: "Fast-loading, secure, and SEO-optimized websites to boost online visibility.",
  },
];

export default function Services() {
  return (
    <section className="bg-[#0B0C2A] py-20 px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {services.map((s, i) => (
          <div
            key={i}
            className="bg-[#14163A] p-8 rounded-xl shadow-md hover:shadow-lg transition text-center"
          >
            {s.icon}
            <h3 className="font-bold text-lg text-white">{s.title}</h3>
            <p className="text-white mt-2">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
