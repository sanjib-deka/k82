import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

const Studio = () => {
    gsap.registerPlugin(ScrollTrigger);
    const containerRef = useRef(null);

    useGSAP(() => {
        gsap.from('.reveal-text', {
            y: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            scrollTrigger: {
                trigger: '.philosophy-section',
                start: 'top 80%',
            }
        });
    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="min-h-screen bg-black text-white pt-32 pb-20">
            {/* Hero */}
            <div className="px-6 lg:px-20 mb-32">
                <h1 className="text-[12vw] lg:text-[8vw] uppercase font-[font2] leading-[0.85] mb-10 text-[#D3FD50]">
                    AI<br />Architecture
                </h1>
                <p className="text-2xl lg:text-3xl font-[font1] max-w-4xl leading-relaxed text-zinc-300">
                    We don&apos;t just post content; we engineer influence.
                    Our studio operates at the intersection of neural networks and social APIs, automating the creative loop from ideation to distribution.
                </p>
            </div>

            {/* Philosophy Section */}
            <div className="philosophy-section px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
                <div className="reveal-text border-t border-zinc-800 pt-6">
                    <h3 className="text-[#D3FD50] uppercase tracking-widest mb-4">The Pipeline</h3>
                    <p className="text-xl font-[font1] text-zinc-400">
                        1. <span className="text-white">Brain</span>: Strategic parameters defined by humans.<br />
                        2. <span className="text-white">AI Agent</span>: Generative models create visuals & copy.<br />
                        3. <span className="text-white">Integration</span>: Secure handshake via Secret Keys.<br />
                        4. <span className="text-white">Deployment</span>: Automated push to X & Instagram APIs.
                    </p>
                </div>
                <div className="reveal-text border-t border-zinc-800 pt-6">
                    <h3 className="text-[#D3FD50] uppercase tracking-widest mb-4">Research</h3>
                    <p className="text-xl font-[font1] text-zinc-400">
                        We are currently training models to predict viral trends with 89% accuracy.
                        By connecting LLMs directly to social graph data, we bypass the need for traditional marketing heuristics.
                    </p>
                </div>
            </div>

            {/* Visual Representation of Network */}
            <div className="w-full overflow-hidden relative h-[60vh] lg:h-[80vh] bg-zinc-900 flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-screen"></div>
                <div className="z-10 text-center">
                    <h2 className="text-[8vw] uppercase font-[font2] text-white">Neural<br />Sync</h2>
                    <span className="text-[#D3FD50] font-mono tracking-widest">STATUS: CONNECTED</span>
                </div>
            </div>
        </div>
    );
};

export default Studio;
