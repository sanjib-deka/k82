import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="min-h-screen bg-black text-white pt-32 px-6 lg:px-20 font-[font2]">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-6xl mx-auto"
            >
                <h1 className="text-[15vw] lg:text-[8vw] uppercase leading-none mb-10 text-[#D3FD50]">
                    About Me
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
                    <div className="text-xl lg:text-2xl leading-relaxed font-[font1] opacity-90">
                        <p className="mb-8">
                            I am Sanjib Kumar Deka, a digital craftsman passionate about identifying the "spark" that brings a brand to life.
                        </p>
                        <p className="mb-8">
                            My work oscillates between technical precision and creative chaos. I build websites that are not just viewed but experienced. Inspired by the bold philosophy of agencies like K72, I aim to push the boundaries of what is possible on the web.
                        </p>
                        <p>
                            From interactive gaming experiences to high-end corporate portfolios, I treat every project as an experiment in engagement.
                        </p>
                    </div>

                    <div className="flex flex-col gap-10">
                        <div className="border-t border-white/20 pt-6">
                            <h3 className="uppercase text-sm tracking-widest text-[#D3FD50] mb-4">Core Skills</h3>
                            <ul className="grid grid-cols-2 gap-2 text-lg font-[font1]">
                                <li>React / Next.js</li>
                                <li>Three.js / R3F</li>
                                <li>GSAP / Framer Motion</li>
                                <li>WebGL / Shaders</li>
                                <li>UI/UX Design</li>
                                <li>Node.js / Backend</li>
                            </ul>
                        </div>

                        <div className="border-t border-white/20 pt-6">
                            <h3 className="uppercase text-sm tracking-widest text-[#D3FD50] mb-4">Philosophy</h3>
                            <p className="text-lg font-[font1]">
                                "Normal is boring. I create digital chaos that makes sense."
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default About;
