import React from "react";
import heroImg from "../assets/hero.jpeg"; // ✨ حطي صورة الشخص هنا

const Hero = () => {
    return (
        <section className="bg-[#0B0C2A] text-white min-h-screen flex items-center pt-28 px-10">
            <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl mx-auto">
                {/* Left side (text) */}
                <div className="text-center md:text-center md:w-1/2 space-y-6">
                    <h1 className="text-4xl md:text-5xl font-bold">
                        Hello, I’m <span className="text-white">Ahmed Walid</span>
                    </h1>
                    <h2 className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-pink-500 to-cyan-400 text-transparent bg-clip-text">
                        Wordpress Expert
                    </h2>
                    <p className="text-gray-300 leading-relaxed">
                        I’m a passionate Frontend Developer dedicated to building interactive
                        and responsive web experiences. I bring designs to life with
                        precision, ensuring both beauty and functionality in every project.
                    </p>

                    {/* Buttons */}
                    <div className="flex justify-center md:justify-center space-x-4">
                        <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 font-medium hover:opacity-90">
                            View My Work
                        </button>
                        <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 font-medium hover:opacity-90">
                            Let’s Connect
                        </button>
                    </div>
                </div>

                {/* Right side (image) */}
                <div className="md:w-1/2 flex justify-start md:justify-center items-start mt-10 md:mt-0">
                    <img
                        src={heroImg}
                        alt="Ahmed Walid"
                        className="text-start w-[300px] md:w-[300px] lg:w-[300px] h-[500px] md:h-[550px] object-cover rounded-t-full rounded-b-full drop-shadow-2xl"
                    />
                </div>

            </div>
        </section>
    );
};

export default Hero;
