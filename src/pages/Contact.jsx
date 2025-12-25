import React from 'react';

const Contact = () => {
    return (
        <div className="min-h-screen bg-black text-white pt-40 px-6 lg:px-20 flex flex-col justify-between">
            <div>
                <h1 className="text-[14vw] lg:text-[10vw] uppercase font-[font2] leading-none mb-10 text-[#D3FD50]">
                    Let&apos;s<br />Talk
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-6xl">
                    <div>
                        <h3 className="text-zinc-500 uppercase text-sm tracking-widest mb-6">Inquiries</h3>
                        <a href="mailto:hello@sanjib.dev" className="text-3xl lg:text-5xl font-[font1] hover:text-[#D3FD50] transition-colors block mb-2">
                            hello@sanjib.dev
                        </a>
                    </div>

                    <div>
                        <h3 className="text-zinc-500 uppercase text-sm tracking-widest mb-6">Socials</h3>
                        <ul className="flex flex-col gap-4 text-2xl lg:text-3xl font-[font1]">
                            <li><a href="#" className="hover:text-[#D3FD50] transition-colors">Twitter / X</a></li>
                            <li><a href="#" className="hover:text-[#D3FD50] transition-colors">LinkedIn</a></li>
                            <li><a href="#" className="hover:text-[#D3FD50] transition-colors">Instagram</a></li>
                            <li><a href="#" className="hover:text-[#D3FD50] transition-colors">GitHub</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="pb-20 pt-20">
                <p className="text-zinc-600 uppercase text-xs tracking-widest">
                    Based in the digital void. Available worldwide.
                </p>
            </div>
        </div>
    );
};

export default Contact;
