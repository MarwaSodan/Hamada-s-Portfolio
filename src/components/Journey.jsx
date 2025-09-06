import React from "react";

export default function Journey() {
  return (
    <section className="py-20 px-8 md:px-16 w-full" style={{ backgroundColor: "#0B0C2A" }}>
      <div className="text-center max-w-4xl mx-auto">
        {/* العنوان بالجراديانت */}
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#D946EF] via-[#A8309B] to-[#1BBDFF]">
          My Journey
        </h2>

        {/* الباراجراف */}
        <p className="text-white text-lg md:text-xl leading-relaxed">
          My journey began with a strong passion for coding and bringing creative
          ideas to life on the web. Over the years, that passion grew into a
          dedication to building modern, responsive, and user-friendly websites. I
          specialize in frontend development, crafting digital experiences that are
          not only visually appealing but also fast, accessible, and optimized for
          performance.
          <br />
          <br />
          I focus on turning complex problems into simple, elegant solutions using
          clean code and the latest technologies. Beyond coding, I'm constantly
          exploring new frameworks, studying user interactions, and pushing the
          boundaries of what web experiences can achieve.
        </p>
      </div>
    </section>
  );
}
