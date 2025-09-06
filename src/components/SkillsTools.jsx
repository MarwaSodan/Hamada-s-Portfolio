import React from "react";
import { Code, Layout, Workflow, Laptop, Palette } from "lucide-react";

export default function SkillsTools() {
  return (
    <section className="bg-[#0B0C2A] text-white py-20 px-6">
      {/* Skills & Expertise */}
      <div className="max-w-5xl mx-auto mb-16">
        <h2 className="text-3xl font-bold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-blue-400">
          Skills & Expertise
        </h2>
        <div className="space-y-6">
          {[
            { icon: <Code />, title: "Frontend Development" },
            { icon: <Laptop />, title: "Performance & Optimization" },
            { icon: <Layout />, title: "WordPress Expert" },
            { icon: <Workflow />, title: "Tools & Workflow" },
            { icon: <Palette />, title: "Web Design" },
          ].map((skill, i) => (
            <div key={i}>
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2 text-lg">
                  {skill.icon}
                  <span>{skill.title}</span>
                </div>
                <span>100%</span>
              </div>
              <div className="w-full bg-gray-700 h-[3px]">
                <div className="h-[3px] bg-gradient-to-r from-pink-500 to-blue-400 w-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tools I Use */}
      <div className="max-w-5xl mx-auto mb-16 text-center">
        <h2 className="text-2xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-blue-400">
          Tools I Use
        </h2>
        <div className="bg-[#14163A] p-8 rounded-xl">
          <h3 className="text-xl mb-6 font-semibold">PROGRAMMING LANGUAGES</h3>
          <div className="flex justify-center gap-10 mb-10 flex-wrap">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="w-12 h-12" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML" className="w-12 h-12" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS" className="w-12 h-12" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" className="w-12 h-12" />
          </div>
          <h3 className="text-xl mb-6 font-semibold">TOOLS</h3>
          <div className="flex justify-center gap-10 flex-wrap">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg" alt="Slack" className="w-12 h-12" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" alt="Canva" className="w-12 h-12" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" alt="Figma" className="w-12 h-12" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub" className="w-12 h-12" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cpanel/cpanel-original.svg" alt="cPanel" className="w-12 h-12" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" className="w-12 h-12" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" alt="Google Analytics" className="w-12 h-12" />
          </div>
        </div>
      </div>
    </section>
  );
}
