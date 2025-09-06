// ExperienceSection.jsx
import React from "react";

const experiences = [
  {
    year: "2024 - Present",
    company: "American Software",
    role: "Frontend WordPress Developer",
    description:
      "Developed and customized responsive WordPress themes, translating design mockups into fast user-friendly websites using HTML, CSS, JavaScript, and PHP.",
  },
  {
    year: "2023 - 2024",
    company: "Route",
    role: "Full-Stack Developer",
    description:
      "Developed and maintained responsive web applications using React, Next.js and Tailwind for frontend and Node.js, Express and MongoDB for backend.",
  },
  {
    year: "2022 - 2023",
    company: "iSchool",
    role: "Coding Instructor",
    description:
      "Taught fun and engaging coding lessons tailored for kids using Scratch, HTML, CSS, and JavaScript.",
  },
];

export default function Experience() {
  return (
    <section className="bg-[#0B0C2A] text-white py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-blue-400">
          My Experience
        </h2>

        <div className="relative">
          {/* الخط العمودي في النص */}
          <div className="absolute left-1/2 top-0 h-full w-[3px] bg-gradient-to-b from-pink-500 to-blue-400 transform -translate-x-1/2"></div>

          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0; // لو رقم زوجي = شمال، فردي = يمين
            return (
              <div
                key={index}
                className={`mb-12 flex flex-col md:flex-row md:items-center relative ${
                  isLeft ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* النقطة */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-5 h-5 bg-pink-500 rounded-full border-4 border-[#0B0C2A]"></div>

                {isLeft ? (
                  <>
                    {/* شمال: Role + Description */}
                    <div className="md:w-1/2 md:pr-10 text-right">
                      <h3 className="text-xl font-semibold">{exp.role}</h3>
                      <p className="mt-2 text-gray-300">{exp.description}</p>
                    </div>

                    {/* يمين: Date + Company */}
                    <div className="md:w-1/2 md:pl-10 mt-6 md:mt-0 text-left text-pink-400 font-semibold">
                      <p>{exp.year}</p>
                      <p>{exp.company}</p>
                    </div>
                  </>
                ) : (
                  <>
                    {/* شمال: Date + Company */}
                    <div className="md:w-1/2 md:pr-10 text-right text-pink-400 font-semibold">
                      <p>{exp.year}</p>
                      <p>{exp.company}</p>
                    </div>

                    {/* يمين: Role + Description */}
                    <div className="md:w-1/2 md:pl-10 mt-6 md:mt-0 text-left">
                      <h3 className="text-xl font-semibold">{exp.role}</h3>
                      <p className="mt-2 text-gray-300">{exp.description}</p>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
