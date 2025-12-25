import React, { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/all';

const projectData = {
    'music-prod': {
        title: 'Sonic Layers',
        subTitle: 'The Architecture of Sound',
        role: 'Production & Engineering',
        year: '2025',
        client: 'Sanjib Kumar Deka Originals',
        concept: 'To dissolve the barrier between listener and creator. We wanted to build an auditory landscape where every frequency has a physical weight.',
        challenge: 'Traditional beat-making often relies on rigid grids. Our challenge was to introduce a fluid, organic timing system that mimics heart-rate variability and neural oscillations.',
        process: 'Mapping biometric data to MIDI velocity. We recorded ambient noise from industrial environments and processed them through granular synthesis to create melodic textures.',
        outcome: 'A 12-track immersive experience that challenges the limits of contemporary sound design. The project reached #1 on the experimental charts within 48 hours.',
        techStack: ['Ableton Live', 'Max/MSP', 'Neural DSP', 'Analog Moog Sub37'],
        video: 'https://www.youtube.com/embed/DhxqbxnYMbo?si=RuAGSOSMmglwQ_mL',
        images: [
            'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1514525253361-b83f859b73c0?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop'
        ]
    },
    'mind-control': {
        title: 'Subconscious',
        subTitle: 'The Architecture of Choice',
        role: 'Sociological Research',
        year: '2025',
        client: 'Behavioral Science Inst.',
        concept: 'The Subconscious project is a deep-dive into the Jungian concept of the collective unconscious, re-contextualized for the era of algorithmic determinism. We explore how modern digital interfaces act as externalized cognitive structures, subtly nudging human behavior through a series of micro-targeted feedback loops.',
        challenge: 'In a world where attention is the primary currency, the challenge was to map the invisible infrastructure of influence. We sought to answer: At what point does an interface stop being a tool and start being an architect of the user\'s will? The research required synthesizing data from neuro-marketing, social psychology, and real-time interaction logs to visualize the "flow state" of manipulation.',
        process: 'Our methodology involved the creation of "Pulse-Maps"—visual representations of emotional volatility across digital sectors. We analyzed the breakdown of individual agency in echo chambers, observing how peer pressure is no longer a physical phenomenon but a mathematical one. By studying the "Nudge Theory," we identified 42 distinct UI patterns that bypass critical thinking and descend directly into the primal brain, triggering dopamine responses that override rational choice.',
        outcome: 'The result is a comprehensive framework for "Conscious Interaction." We demonstrated that by making the algorithmic bias visible, we can restore a degree of autonomy to the user. The project has been adopted as a foundational text in several digital ethics courses, sparking a global conversation on the necessity of "Cognitive Privacy" in the 21st century.',
        techStack: ['Python', 'TensorFlow', 'D3.js', 'Biometric Sensors'],
        images: [
            'https://images.unsplash.com/photo-1555679427-1f6dfcce943b?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop'
        ]
    },
    'game-strategy': {
        title: 'Primal Instinct',
        subTitle: 'Predator-Prey Logic in Gaming',
        role: 'Strategy & Animal Control',
        year: '2025',
        client: 'Global Gaming Alliance',
        concept: 'Primal Instinct bridges the gap between biological survival tactics and high-level competitive gaming. By studying animal control and the behavior of apex predators, we developed a strategy mapping kit that treats the digital map as a biological territory.',
        challenge: 'Esports athletes often focus on mechanical skill while neglecting the spatial psychology of the arena. The challenge was to translate "Wolf Pack" encirclement tactics and "Persistence Hunting" methodologies into actionable strategies for games like Valorant and League of Legends. We had to understand the animal brain—how it perceives threats and identifies weaknesses in a formation.',
        process: 'We began by observing the territorial behaviors of wolves and feral dogs, specifically how they use "herding" to isolate a single target from the group. In gaming, this translates to "Isolation Through Map Control." We built heat-maps that overlay animal movement patterns onto competitive maps, identifying "choke points" that trigger the same flight-or-fight response in humans as they do in prey. The research also delved into "Animal Control"—the techniques used by specialists to calm or direct wild animals—applying those same principles of rhythm and dominance to maintain control over a chaotic team fight.',
        outcome: 'The "Predator Protocol" was born—a 200-page strategic playbook. Pro-teams using this methodology reported a 28% increase in successful rotations and a significantly higher rate of "Initial Contact Win" due to superior territorial positioning. This project proves that while the environment is digital, the instinct is ancient.',
        techStack: ['C#', 'Replay Parser', 'Heatmap.js', 'Behavioral Analysis'],
        images: [
            'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1581456495146-65a71b2c8e52?q=80&w=1972&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1593305841991-05c29736f87e?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?q=80&w=2070&auto=format&fit=crop'
        ]
    },
    'net-sec': {
        title: 'Digital Shadows',
        subTitle: 'The Veiled Web & InfoSec',
        role: 'Security & Deep Research',
        year: '2025',
        client: 'Confidential Security Group',
        concept: 'Digital Shadows is a rigorous exploration of the Dark Web\'s architecture and the fundamental vulnerabilities of modern encryption protocols like SSL/TLS. This is not just a security audit; it is an investigation into the shadows where data resides when it is "off the grid."',
        challenge: 'The primary challenge was de-mystifying the Dark Web without compromising ethical boundaries. We needed to show the technical reality of "Onion Routing" and "Zero-Trust" architecture. Furthermore, we aimed to visualize the "Man-in-the-Middle" (MITM) attack path during a compromised SSL handshake, making the abstract concept of a cryptographic breach understandable and preventable.',
        process: 'Our research team established a series of "Honey-Pots" across unindexed sectors to observe the behavior of malicious actors in real-time. We documented the evolution of CCTV hacking—demonstrating how legacy firmware and unencrypted P2P protocols allow for remote access to private surveillance streams. By reverse-engineering the SSL handshake, we identified the 3 points of critical failure: the Certificate Authority trust-chain, the cipher suite negotiation, and the key exchange itself. The project visualizes these breaches as "Dark Data Flows," highlighting the fragility of digital privacy.',
        outcome: 'The project resulted in the "Shadow Guard" protocol—a set of hardening techniques for IoT and CCTV systems. It provides a clear roadmap for developers to move from simple encryption to true "Quantum-Resistant" security. Digital Shadows serves as a warning and a toolset for those who operate in the most high-stakes digital environments.',
        techStack: ['Go', 'Rust', 'Wireshark SDK', 'Tor Bridge Architecture'],
        images: [
            'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?q=80&w=1470&auto=format&fit=crop'
        ]
    },
    'pjc': {
        title: 'PJC',
        subTitle: 'Digital Health Ecosystem',
        role: 'UX & Product Strategy',
        year: '2024',
        client: 'Jean Coutu',
        concept: 'To modernize the relationship between pharmacist and patient through a seamless omnichannel experience.',
        challenge: 'Legacy pharmaceutical systems are often clinical and cold. We needed to create a platform that felt both secure and deeply personal.',
        process: 'Iterative prototyping with focus groups from various demographics, ensuring accessibility for senior users while providing advanced features for power users.',
        outcome: 'A 45% increase in mobile prescriptions and a significant boost in patient adherence through automated notification systems.',
        techStack: ['React Native', 'Swift', 'Kotlin', 'Firebase'],
        images: [
            'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg',
            'https://k72.ca/uploads/caseStudies/PJC/Header/PJC_SiteK72_Header_2500x1330.jpg',
            'https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=2070&auto=format&fit=crop'
        ]
    },
    'widescape': {
        title: 'Widescape',
        subTitle: 'The Future of Winter Sports',
        role: 'Creative Tech & Web',
        year: '2023',
        client: 'Widescape Inc.',
        concept: 'Communicating the thrill of the world\'s first stand-up snowmobile through an immersive web experience.',
        challenge: 'Explaining a completely new product category requires visual storytelling that bypasses the need for long technical manuals.',
        process: 'High-speed cinematography integrated with interactive scroll triggers to simulate the vertical riding experience in a browser.',
        outcome: 'Exceeded seasonal sales targets by 150% and won multiple design awards for digital innovation in the outdoor industry.',
        techStack: ['Webflow', 'GSAP', 'Lottie', 'Custom WebGL'],
        images: [
            'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg',
            'https://k72.ca/uploads/caseStudies/WIDESCAPE/Header/WS---K72.ca---Header.jpg',
            'https://images.unsplash.com/photo-1517231939513-df819349e17b?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1551009175-8a68da93d5f9?q=80&w=2070&auto=format&fit=crop'
        ]
    }
};

const ProjectDetails = () => {
    const { id } = useParams();
    const project = projectData[id] || projectData['music-prod'];
    const containerRef = useRef(null);

    useGSAP(() => {
        // Trigger for revealing sections
        const sections = gsap.utils.toArray('.project-section');

        sections.forEach((section) => {
            gsap.fromTo(section,
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 92%', // Trigger slightly later for better smooth-scroll sync
                        toggleActions: 'play none none reverse',
                        onEnter: () => console.log('Section Entered:', section), // Debug log
                    }
                }
            );
        });

        // Ensure refresh after a slight delay to account for layout shifts
        const refreshId = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 500);

        return () => clearTimeout(refreshId);
    }, { dependencies: [id], scope: containerRef });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    return (
        <div ref={containerRef} className="bg-[#0a0a0a] text-white min-h-screen font-[font2] selection:bg-[#D3FD50] selection:text-black">
            {/* Hero Section */}
            <div className="w-full h-screen overflow-hidden relative">
                <motion.img
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.4 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mb-6 flex items-center gap-4"
                    >
                        <div className="w-8 h-[1px] bg-[#D3FD50]"></div>
                        <span className="text-[#D3FD50] uppercase tracking-[0.5em] text-xs lg:text-sm">
                            CASE STUDY {project.year}
                        </span>
                        <div className="w-8 h-[1px] bg-[#D3FD50]"></div>
                    </motion.div>
                    <motion.h1
                        initial={{ y: 60, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.7, duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
                        className="text-[18vw] lg:text-[14vw] leading-[0.75] uppercase text-white font-[font2]"
                    >
                        {project.title}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 }}
                        className="mt-10 text-zinc-400 font-[font1] text-lg lg:text-2xl max-w-2xl tracking-tight"
                    >
                        {project.subTitle}
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
                >
                    <span className="text-zinc-500 uppercase text-[10px] tracking-widest">Explore Intelligence</span>
                    <div className="w-[1px] h-16 bg-gradient-to-b from-zinc-800 via-[#D3FD50] to-transparent"></div>
                </motion.div>
            </div>

            {/* Content Container */}
            <div className="max-w-[1600px] mx-auto px-6 lg:px-20">

                {/* Section 01: The Brief */}
                <div className="flex flex-col lg:flex-row gap-10 lg:gap-32 py-32 border-b border-zinc-900 project-section">
                    <div className="lg:w-1/3">
                        <span className="text-[#D3FD50] font-mono text-xs mb-8 block">[ 01 ] THE BRIEF</span>
                        <div className="grid grid-cols-1 gap-12">
                            <div>
                                <span className="text-zinc-600 uppercase text-[10px] tracking-widest block mb-1">Status</span>
                                <p className="text-lg font-[font1] uppercase text-zinc-300">Completed</p>
                            </div>
                            <div>
                                <span className="text-zinc-600 uppercase text-[10px] tracking-widest block mb-1">Collaboration</span>
                                <p className="text-lg font-[font1] uppercase text-zinc-300">{project.client}</p>
                            </div>
                            <div>
                                <span className="text-zinc-600 uppercase text-[10px] tracking-widest block mb-1">Service</span>
                                <p className="text-lg font-[font1] uppercase text-zinc-300">{project.role}</p>
                            </div>
                        </div>
                    </div>
                    <div className="lg:w-2/3">
                        <h2 className="text-3xl lg:text-6xl font-[font2] uppercase leading-[1] mb-16 text-zinc-100 italic">
                            &ldquo; {project.concept} &rdquo;
                        </h2>
                        <div className="space-y-8">
                            <p className="text-xl lg:text-3xl font-[font1] text-zinc-400 leading-relaxed indent-12 lg:indent-24">
                                {project.challenge}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Video Support (If applicable) */}
                {project.video && (
                    <div className="py-32 project-section">
                        <div className="w-full aspect-video rounded-3xl overflow-hidden border border-zinc-900 group relative">
                            <iframe
                                width="100%"
                                height="100%"
                                src={project.video}
                                title="Project Video"
                                className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            ></iframe>
                        </div>
                        <p className="mt-8 text-zinc-500 uppercase text-[10px] tracking-widest text-right">— Video Protocol 01</p>
                    </div>
                )}

                {/* Section 02: Methodology */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 py-32 border-b border-zinc-900 project-section items-start">
                    <div className="lg:col-span-1">
                        <span className="text-[#D3FD50] font-mono text-xs [writing-mode:vertical-lr] hidden lg:block uppercase tracking-widest">
                            Methodology / 02
                        </span>
                    </div>
                    <div className="lg:col-span-5">
                        <div className="overflow-hidden rounded-2xl group">
                            <img src={project.images[1]} alt="Process" className="w-full grayscale hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100" />
                        </div>
                    </div>
                    <div className="lg:col-span-6 flex flex-col justify-center pt-8 lg:pt-0">
                        <h3 className="text-4xl lg:text-6xl font-[font2] uppercase mb-10 tracking-tighter">The Process</h3>
                        <p className="text-lg lg:text-2xl font-[font1] text-zinc-400 leading-relaxed border-l-2 border-[#D3FD50] pl-8">
                            {project.process}
                        </p>
                    </div>
                </div>

                {/* Full Width Visual */}
                <div className="py-32 project-section">
                    <div className="overflow-hidden rounded-3xl h-[60vh] lg:h-[80vh] relative group">
                        <img src={project.images[2]} alt="Main Visual" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700"></div>
                        <div className="absolute bottom-10 right-10">
                            <div className="bg-[#D3FD50] text-black w-24 h-24 rounded-full flex items-center justify-center font-mono text-xs uppercase tracking-tighter">
                                Immersive
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section 03: Architecture & Impact */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 py-32 project-section">
                    <div className="lg:col-span-4 bg-zinc-950 p-12 rounded-3xl border border-zinc-900">
                        <span className="text-[#D3FD50] font-mono text-xs mb-10 block uppercase tracking-widest">Architecture / 03</span>
                        <h4 className="text-zinc-600 uppercase text-[10px] tracking-widest mb-10 border-b border-zinc-800 pb-4">Core Stack</h4>
                        <ul className="flex flex-col gap-6 font-[font1] text-xl lg:text-2xl uppercase tracking-tighter">
                            {project.techStack.map((tech, i) => (
                                <li key={i} className="flex items-center justify-between group">
                                    <span className="group-hover:text-[#D3FD50] transition-colors">{tech}</span>
                                    <span className="text-zinc-800 text-[10px] group-hover:text-[#D3FD50] transition-all">0{i + 1}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="lg:col-span-8 flex flex-col justify-center">
                        <span className="text-zinc-600 uppercase text-[10px] tracking-widest mb-4">Final Protocol</span>
                        <h3 className="text-4xl lg:text-8xl font-[font2] uppercase leading-[0.85] text-white">
                            {project.outcome}
                        </h3>
                    </div>
                </div>

                {/* Next Steps / CTA */}
                <div className="flex flex-col items-center justify-center py-40 bg-zinc-950 rounded-[4vw] mb-20 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-[#D3FD50] opacity-0 group-hover:opacity-[0.03] transition-opacity duration-700"></div>
                    <span className="text-zinc-500 uppercase text-[10px] tracking-[0.5em] mb-12 relative z-10">Terminal Protocol</span>
                    <Link to="/projects" className="text-4xl lg:text-[10vw] font-[font2] uppercase text-white hover:text-[#D3FD50] transition-colors duration-500 text-center leading-none relative z-10">
                        Return to<br /><span className="text-zinc-800 group-hover:text-[#D3FD50]/20 transition-colors">— Archives</span>
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default ProjectDetails;
