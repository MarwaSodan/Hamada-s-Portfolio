import React, { useState, useEffect } from "react";

const Stats = () => {
  // القيم النهائية (من التصميم)
  const statsData = [
    { label: "Projects Completed", value: 20 },
    { label: "Happy Clients", value: 10 },
    { label: "Years Experience", value: 3 },
  ];

  const [counts, setCounts] = useState(statsData.map(() => 0));

  useEffect(() => {
    const interval = setInterval(() => {
      setCounts((prev) =>
        prev.map((count, i) =>
          count < statsData[i].value ? count + 1 : count
        )
      );
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-[#0B0C2A] text-white py-20">
      <div className="max-w-6xl mx-auto px-10 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
        {statsData.map((stat, i) => (
          <div key={i} className="space-y-3">
   <h3
  className="text-7xl md:text-8xl font-extrabold text-transparent bg-clip-text tracking-wide font-['Poppins'] animate-gradient"
  style={{
    backgroundImage: "linear-gradient(90deg, #D946EF, #A8309B, #1BBDFF)",
    backgroundSize: "300% 300%",
  }}
>
  {counts[i]}+
</h3>




            <p className="text-lg text-gray-300">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
