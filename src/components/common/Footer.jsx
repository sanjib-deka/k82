import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="w-full bg-black text-white pt-20 pb-10 px-6 md:px-12 border-t border-zinc-900">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
                
                {/* Brand / Name */}
                <div className="flex flex-col gap-2">
                    <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter leading-none">
                        Sanjib Kumar<br />Deka
                    </h2>
                    <p className="text-zinc-500 text-sm uppercase tracking-widest mt-2">
                        Digital Experience Designer & Developer
                    </p>
                </div>

                {/* Links */}
                <div className="flex gap-12 md:gap-24 text-sm uppercase tracking-wide">
                    <div className="flex flex-col gap-4">
                        <span className="text-zinc-500 mb-2">Socials</span>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-400 transition-colors">Twitter</a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-400 transition-colors">LinkedIn</a>
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-400 transition-colors">GitHub</a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-400 transition-colors">Instagram</a>
                    </div>
                    <div className="flex flex-col gap-4">
                        <span className="text-zinc-500 mb-2">Sitemap</span>
                        <Link to="/" className="hover:text-zinc-400 transition-colors">Home</Link>
                        <Link to="/about" className="hover:text-zinc-400 transition-colors">About</Link>
                        <Link to="/projects" className="hover:text-zinc-400 transition-colors">Projects</Link>
                        <Link to="/contact" className="hover:text-zinc-400 transition-colors">Contact</Link>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-zinc-900 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-600 uppercase tracking-widest">
                <span>© {new Date().getFullYear()} Sanjib Kumar Deka. All rights reserved.</span>
                <span className="mt-2 md:mt-0">Inspired by K72</span>
            </div>
        </footer>
    );
};

export default Footer;
