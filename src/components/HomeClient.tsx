"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, Twitter, AtSign, FileText } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { projects } from "../data/projects";
import AsciiVitruvian from "@/components/AsciiVitruvian";
import TechStack from "@/components/TechStack";
import BlogSection from "@/components/BlogSection";
import Link from "next/link";

// Define the interface for the blog posts that matches what getAllBlogs returns
interface BlogPost {
    slug: string;
    title: string;
    date: string;
    excerpt: string;
    content: string;
}

const anim = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 } },
};

const stagger = {
    animate: { transition: { staggerChildren: 0.05 } },
};

const circledNumbers = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨", "⑩"];

export default function HomeClient({ blogs }: { blogs: BlogPost[] }) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [hoveredProject, setHoveredProject] = useState<number | null>(null);
    const [isInverted, setIsInverted] = useState(false);

    return (
        <main className={`min-h-screen bg-[#f3f3f3] text-[#111] p-2 md:p-6 selection:bg-[#ff3300] selection:text-white transition-[filter] duration-500 ease-in-out ${isInverted ? 'invert hue-rotate-180' : ''}`}>

            {/* MASTER GRID CONTAINER */}
            <div className="max-w-[1600px] mx-auto border border-black/80 flex flex-col relative bg-white shadow-2xl shadow-black/5">

                {/* HEADER ROW */}
                <header className="grid grid-cols-1 md:grid-cols-12 border-b border-black/80 divide-y md:divide-y-0 md:divide-x divide-black/80">
                    {/* LOGO BOX - Spans 4 cols */}
                    <div className="col-span-1 md:col-span-4 p-6 md:p-8 flex items-center justify-between bg-[#ff3300] text-white">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-3xl md:text-3xl font-bold tracking-tighter flex items-center gap-2"
                        >
                            <span>{"{ John Doe }"}</span>
                            <span className="text-2xl font-normal opacity-80 rotate-90 inline-block ml-2">☺</span>
                        </motion.div>
                        <div className="text-4xl font-bold opacity-50 hidden md:block ">
                            
                        </div>
                    </div>

                    {/* INFO BOXES */}
                    <div className="col-span-1 md:col-span-3 p-6 flex flex-col justify-between border-r border-black/80">
                        <div className="flex justify-between items-start">
                            <span className="text-xs font-mono uppercase tracking-widest opacity-60">Rôle / Role</span>
                            <span className="text-xs font-bold border border-black/20 px-1 rounded">1st</span>
                        </div>
                        <div className="text-xl font-medium mt-2 flex items-center gap-2">
                            <span className="text-[#ff3300]">●</span> Stagiaire / Intern
                        </div>
                    </div>

                    <div className="col-span-1 md:col-span-3 p-6 flex flex-col justify-between border-r border-black/80">
                        <span className="text-xs font-mono uppercase tracking-widest opacity-60">Mode / Theme</span>
                        <div className="text-xl font-medium mt-2 flex justify-between items-center group cursor-pointer" onClick={() => setIsInverted(!isInverted)}>
                            <span className="group-hover:text-[#ff3300] transition-colors select-none">{isInverted ? "Inversé" : "Standard"}</span>
                            <button className="text-sm font-mono opacity-50 border border-black/20 rounded-full px-2 py-1 hover:bg-black hover:text-white transition-all">
                                {isInverted ? '● OFF' : '○ ON'}
                            </button>
                        </div>
                    </div>

                    <div className="col-span-1 md:col-span-2 p-6 flex items-center justify-center bg-neutral-100 hover:bg-[#ff3300] hover:text-white transition-colors cursor-pointer group">
                        <span className="text-lg font-bold group-hover:hidden">LO$T</span>
                        <span className="text-4xl hidden group-hover:block rotate-45 transition-transform duration-300">
                            🡵
                        </span>
                    </div>
                </header>

                {/* HERO SECTION */}
                <section className="grid grid-cols-1 md:grid-cols-12 border-b border-black/80 divide-y md:divide-y-0 md:divide-x divide-black/80 min-h-[60vh]">
                    {/* BIG TEXT */}
                    <div className="col-span-1 md:col-span-8 p-6 md:p-12 flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute top-4 right-4 text-xs font-mono border border-black px-2 py-1 rounded-full bg-white z-10">
                            v.②.⓪.②.⑥
                        </div>

                        <div className="mt-12 md:mt-0">
                            <motion.h1
                                initial="initial"
                                animate="animate"
                                variants={stagger}
                                className="text-[14vw] md:text-[9vw] leading-[0.85] font-black tracking-tight uppercase flex flex-col"
                            >
                                <motion.span variants={anim} className="flex items-start gap-4">
                                    DIGITAL <span className="text-[4vw] align-top text-[#ff3300] mt-2 font-serif italic">Re#</span>
                                </motion.span>
                                <motion.span variants={anim} className="flex items-center gap-4">
                                    Wait... <span className="font-mono text-base md:text-xl tracking-normal normal-case opacity-50 max-w-xs leading-tight ml-4 hidden md:block">
                                        l'art de l'invisible, codé pour l'humain.
                                    </span>
                                </motion.span>
                                <motion.span variants={anim} className="ml-0 md:ml-12 text-outline-black text-transparent hover:text-black transition-colors duration-500 cursor-none flex items-baseline gap-4">
                                    POLYMATH <span className="text-4xl text-black font-normal align-super opacity-30">£</span>
                                </motion.span>
                            </motion.h1>
                        </div>

                        <div className="flex justify-between items-end mt-12 md:mt-24">
                            <div className="font-mono text-sm max-w-md uppercase border-l-2 border-[#ff3300] pl-4">
                                Architecture logicielle et design d'interface.
                                <br />Based in Grid_System_01.
                            </div>
                            <div className="text-6xl hidden md:block animate-spin-slow opacity-20">
                                ❋
                            </div>
                        </div>
                    </div>

                    {/* SIDEBAR */}
                    <div className="col-span-1 md:col-span-4 flex flex-col divide-y divide-black/80">
                        <div className="flex-1 p-6 md:p-8 bg-neutral-50 relative group overflow-hidden flex flex-col justify-between">
                            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10"></div>

                            <div className="flex justify-between items-start">
                                <h3 className="text-4xl font-light mb-4 flex items-center gap-2">
                                    <span className="font-bold">Ω®01</span>
                                </h3>
                                <span className="text-xl font-mono">((⑧))?</span>
                            </div>

                            <p className="text-2xl font-medium leading-tight z-10">
                                "Visualiser les motifs invisibles entre l'intention humaine et l'exécution de la machine."
                            </p>

                        </div>
                        <div className="p-6 md:p-8 flex flex-col justify-center border-t border-black/80">
                            <div className="flex flex-col gap-2 font-mono text-sm">
                                <div className="flex justify-between">
                                    <span>EXP</span>
                                    <span className="border-b border-black/50 flex-1 mx-2"></span>
                                    <span>Fullstack</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>OUTILS</span>
                                    <span className="border-b border-black/50 flex-1 mx-2"></span>
                                    <span>Next.js</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>ANNÉE</span>
                                    <span className="border-b border-black/50 flex-1 mx-2"></span>
                                    <span>②⓪②6</span>
                                </div>
                            </div>
                        </div>
                        <div className="p-6 md:p-8 bg-[#111] text-white flex items-center justify-center text-center border-t border-black/80">
                            <span className="text-4xl font-mono tracking-widest">
                                \{"·o·"}/
                            </span>
                        </div>
                    </div>
                </section>

                {/* VITRUVIAN / PHILOSOPHY SPLIT */}
                <section className="grid grid-cols-1 md:grid-cols-2 border-b border-black/80 divide-y md:divide-y-0 md:divide-x divide-black/80">
                    {/* Left Half: Ascii Vitruvian */}
                    <div className="col-span-1 h-full min-h-[600px] bg-black text-white relative overflow-hidden">
                        <AsciiVitruvian />
                    </div>

                    {/* Right Half: Philosophy or Context */}
                    <div className="col-span-1 p-8 md:p-12 flex flex-col justify-between bg-[#111] text-white">
                        <div>
                            <span className="text-xs font-mono uppercase text-[#ff3300] mb-4 block">03 / Manifeste</span>
                            <h2 className="text-4xl md:text-5xl font-bold leading-tight uppercase mb-8">
                                Chaos <br />
                                <span className="text-outline-white text-transparent">Control</span>
                            </h2>
                            <p className="text-lg md:text-xl font-light text-neutral-400 leading-relaxed max-w-md">
                                Dans un monde saturé de bruit, je cherche la clarté. La structure. La vérité du code.
                                Il ne s'agit pas seulement de construire des sites web, mais de créer des systèmes qui respirent.
                            </p>
                        </div>
                        <div className="flex justify-end mt-12">
                            <div className="text-[120px] leading-none font-bold opacity-10">
                                &
                            </div>
                        </div>
                    </div>
                </section>

                {/* TECH STACK SECTION */}
                <TechStack />

                {/* BLOG SECTION - Passing blogs prop */}
                <BlogSection blogs={blogs} />

                {/* BANNER */}
                <div className="border-b border-black/80 p-3 bg-[#e0e0e0] flex overflow-hidden">
                    <div className="flex gap-12 animate-marquee font-mono text-sm uppercase tracking-widest whitespace-nowrap">
                        <span>Système: Optimal</span>
                        <span>++ Initialisation du Design ++</span>
                        <span>Bienvenue sur la grille</span>
                        <span>(⑧)‽ Avertissement: Aesthetic Overload</span>
                        <span>System Status: Optimal</span>
                        <span>++ Design Initiated ++</span>
                        <span>Welcome to the grid</span>
                        <span>(⑧)‽ Warning: Aesthetic Overload</span>
                    </div>
                </div>

                {/* PROJECTS GRID */}
                <section className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-black/80 border-b border-black/80">
                    {projects.map((project, index) => {
                        const lastRowStartIndex = (Math.ceil(projects.length / 2) - 1) * 2;
                        return (
                            <div
                                key={project.id}
                                className={`group relative flex flex-col border-b border-black/80 last:border-b-0 md:border-b-0 ${
                                    // Add bottom border if not in the last row
                                    index < lastRowStartIndex ? 'md:border-b-black/80' : ''
                                    } ${
                                    // On mobile, all have bottom borders except last
                                    'border-b-black/80 md:border-b-0'
                                    }`}
                            >
                                {/* Project Header */}
                                <div className="p-4 flex justify-between items-center border-b border-black/10 bg-white z-10 transition-colors group-hover:bg-[#ff3300] group-hover:text-white group-hover:border-transparent">
                                    <div className="flex items-center gap-3">
                                        <span className="text-3xl font-light">{circledNumbers[index]}</span>
                                        <h3 className="text-xl font-bold uppercase tracking-tight">{project.title}</h3>
                                    </div>
                                    <div className="px-2 py-1 border border-black/20 group-hover:border-white/20 rounded text-xs font-mono uppercase bg-neutral-50 group-hover:bg-white/10 group-hover:text-white text-black">
                                        {project.category}
                                    </div>
                                </div>

                                {/* Project Image Area */}
                                <div className="relative aspect-4/3 overflow-hidden bg-neutral-200">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover mix-blend-normal grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out"
                                        style={{ filter: isInverted ? 'invert(1) hue-rotate(180deg)' : 'none' }}
                                    />

                                    {/* Overlay Info */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 p-8">
                                        <div className="bg-white text-black p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all">
                                            <span className="text-sm font-bold uppercase flex items-center gap-2">
                                                Voir le projet <ArrowUpRight className="w-4 h-4" />
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="p-6 bg-white flex-1 flex flex-col justify-between">
                                    <p className="font-mono text-sm leading-relaxed opacity-70">
                                        {project.description}
                                    </p>
                                    <div className="mt-4 pt-4 border-t border-dashed border-black/20 flex justify-between text-xs uppercase font-bold text-black/40">
                                        <span>Année: {project.year}</span>
                                        <span>Re#00{project.id}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                    {/* FILLER BOX (if odd number of projects to complete grid) */}
                    {projects.length % 2 !== 0 && (
                        <div className="bg-[#f3f3f3] p-12 flex flex-col items-center justify-center text-center opacity-50">
                            <div className="text-6xl mb-4">☹</div>
                            <p className="font-mono text-xs uppercase">Fin de la transmission</p>
                        </div>
                    )}
                </section>

                {/* FOOTER */}
                <footer className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-black/80 bg-white">
                    <div className="col-span-1 p-8 flex flex-col justify-between h-48 md:h-64 cursor-pointer hover:bg-black hover:text-white transition-colors group">
                        <span className="text-xs font-mono uppercase text-[#ff3300]">Réseau / Social</span>
                        <div className="flex flex-col gap-2">
                            <a href="https://x.com/johndoe" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#ff3300] transition-colors">
                                <Twitter className="w-5 h-5" /> @johndoe
                            </a>
                            <a href="https://github.com/johndoe" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#ff3300] transition-colors">
                                <Github className="w-5 h-5" /> /johndoe
                            </a>
                            <a href="https://www.linkedin.com/in/john-doe/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#ff3300] transition-colors">
                                <Linkedin className="w-5 h-5" /> /in/john-doe
                            </a>
                            <a href="https://peerlist.io/johndoe/resume" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#ff3300] transition-colors">
                                <FileText className="w-5 h-5" /> /resume
                            </a>
                            <a href="https://www.threads.net/@johndoe" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#ff3300] transition-colors">
                                <AtSign className="w-5 h-5" /> @johndoe
                            </a>
                        </div>
                    </div>

                    <div className="col-span-1 p-8 flex flex-col justify-between h-48 md:h-64 cursor-pointer hover:bg-[#ff3300] hover:text-white transition-colors group border-r border-black/80">
                        <span className="text-xs font-mono uppercase text-[#ff3300] group-hover:text-white">LO$T & F☺UND</span>
                        <div>
                            <p className="text-2xl font-bold mb-2">Bonjour?</p>
                            <a href="mailto:john.doe@example.com" className="text-sm underline decoration-wavy underline-offset-4">john.doe@example.com</a>
                        </div>
                        <Mail className="w-8 h-8 opacity-20 group-hover:opacity-100 transition-opacity" />
                    </div>

                    <div className="col-span-1 md:col-span-2 p-8 flex flex-col justify-between h-48 md:h-64 bg-neutral-50">
                        <div className="flex justify-between items-start">
                            <span className="text-xs font-mono uppercase">Colophon</span>
                            <div className="text-4xl font-black opacity-10">2026</div>
                        </div>

                        <div className="grid grid-cols-2 gap-8 text-sm opacity-60">
                            <div>
                                <p className="font-bold mb-1">Typographie</p>
                                <p>Absans & Geist Mono</p>
                            </div>
                            <div>
                                <p className="font-bold mb-1">Architecture</p>
                                <p>Next.js, Tailwind, Motion</p>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-black/10 flex justify-between items-center text-xs">
                            <span>© John Doe</span>
                            <span><span className="font-mono">[</span> Tous droits réservés <span className="font-mono">]</span></span>
                        </div>
                    </div>
                </footer>

            </div>

            {/* BACKGROUND DECORATION */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1] flex items-center justify-center opacity-[0.02]">
                <span className="text-[40vw] font-black leading-none">
                    GRID
                </span>
            </div>

        </main>
    );
}
