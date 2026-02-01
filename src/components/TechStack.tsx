"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Repo {
    language: string;
    name: string;
    topics?: string[];
}

const FALLBACK_STACK = [
    "Python", "PyTorch", "Markdown", "C", "CSS",
    "YAML", "Travis CI", "MkDocs", "WordPress", "JavaScript", "HTML",
    "React", "Next.js", "Tailwind", "WebGL", "Three.js", "Node.js"
];

const PILL_COLORS = [
    "bg-[#dae8fc]", // Blue
    "bg-[#d5e8d4]", // Green
    "bg-[#fff2cc]", // Yellow
    "bg-[#f8cecc]", // Red/Pink
    "bg-[#ffe6cc]", // Orange
    "bg-[#e1d5e7]", // Purple
];

const TAG_STYLES = [
    "border-black text-black",
    "border-black text-black",
    "border-[#ff3300] text-[#ff3300] bg-white",
];

export default function TechStack() {
    const [stack, setStack] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchGitHubData() {
            try {
                const res = await fetch("https://api.github.com/users/johndoe/repos?sort=updated&per_page=100");
                if (!res.ok) throw new Error("Failed to fetch");

                const repos: Repo[] = await res.json();
                const languages = new Set<string>();

                repos.forEach(repo => {
                    if (repo.language) languages.add(repo.language);
                    // Also check for common topics that might be tech stack items
                    repo.topics?.forEach(topic => {
                        // Simple filter to keep it technical-looking
                        if (topic.length < 15) languages.add(topic);
                    });
                });

                // If we found languages, use them, otherwise fallback (e.g. if rate limited)
                if (languages.size > 0) {
                    // Merge with some essentials if missing or just use found ones. 
                    // Let's mix them to ensure a robust list as user requested "latest thing"
                    const uniqueStack = Array.from(languages);
                    setStack(uniqueStack);
                } else {
                    setStack(FALLBACK_STACK);
                }
            } catch (error) {
                console.error("Error fetching GitHub data:", error);
                setStack(FALLBACK_STACK);
            } finally {
                setLoading(false);
            }
        }

        fetchGitHubData();
    }, []);

    // Display a refined list if the fetch returns too few items
    const displayStack = stack.length < 5 ? FALLBACK_STACK : stack;

    const GLYPHS = ["★", "⌘", "⌥", "⎋", "⌫", "→", "⚡", "▲", "●", "■", "☺", "☹", "♥", "♦", "♣", "♠"];

    return (
        <section className="bg-white border-b border-black/80 relative">
            <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row">
                {/* Header Column */}
                <div className="w-full md:w-1/4 p-6 md:p-8 border-r border-b md:border-b-0 border-black/80 bg-[#f3f3f3] flex flex-col justify-between min-h-[300px]">
                    <div>
                        <span className="font-mono text-xs uppercase tracking-widest text-[#ff3300] mb-2 block">
                            04 / Arsenal
                        </span>
                        <h2 className="text-4xl font-black uppercase tracking-tight leading-[0.9] text-balance">
                            TECH <br />
                            LANDSCAPE
                        </h2>
                    </div>
                    <div>
                        <div className="font-mono text-[10px] opacity-60 mb-2">RAW_DATA_STREAM</div>
                        <div className="h-px w-full bg-black/20 mb-2"></div>
                        <div className="font-mono text-xs max-w-xs opacity-60">
                            Data fetched from GitHub Protocol @johndoe
                        </div>
                    </div>
                </div>

                {/* Grid Column */}
                <div className="w-full md:w-3/4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
                    {loading ? (
                        // Loading Skeleton
                        Array.from({ length: 12 }).map((_, i) => (
                            <div key={i} className="aspect-square border-r border-b border-black/80 bg-neutral-50 animate-pulse" />
                        ))
                    ) : (
                        displayStack.map((tech, i) => {
                            const glyph = GLYPHS[i % GLYPHS.length];

                            return (
                                <motion.div
                                    key={tech}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.1, delay: i * 0.02 }}
                                    className="aspect-square border-r border-b border-black/80 p-4 flex flex-col justify-between group hover:bg-[#ff3300] hover:text-white transition-colors cursor-crosshair relative overflow-hidden bg-white"
                                >
                                    <div className="flex justify-between items-start font-mono text-[10px] uppercase opacity-50">
                                        <span>{String(i + 1).padStart(2, '0')}</span>
                                        <span className="group-hover:rotate-90 transition-transform duration-300">{glyph}</span>
                                    </div>

                                    <div className="font-bold text-lg md:text-xl break-words hyphens-auto uppercase tracking-tight z-10">
                                        {tech}
                                    </div>

                                    <div className="absolute -bottom-4 -right-4 text-6xl opacity-0 group-hover:opacity-10 transition-opacity rotate-12 font-serif italic">
                                        {tech.charAt(0)}
                                    </div>
                                </motion.div>
                            );
                        })
                    )}
                    {/* Filler boxes to complete the grid visually if needed */}
                    {displayStack.length % 4 !== 0 && Array.from({ length: 4 - (displayStack.length % 4) }).map((_, i) => (
                        <div key={`fill-${i}`} className="aspect-square border-r border-b border-black/80 bg-[url('/noise.png')] opacity-10 hidden lg:block" />
                    ))}
                </div>
            </div>
        </section>
    );
}
