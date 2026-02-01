"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import gsap from "gsap";
import { BlogPost } from "@/lib/blogs";
import { TextScramble } from "@/components/TextScramble";

interface BlogPostClientProps {
    blog: BlogPost;
    children: React.ReactNode;
}

export default function BlogPostClient({ blog, children }: BlogPostClientProps) {
    const containerRef = useRef<HTMLElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Initial State
            gsap.set(".animate-meta", { opacity: 0, scale: 0.8 });
            gsap.set(".animate-image", { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }); // Curtain reveal
            gsap.set(".animate-content", { opacity: 0, y: 50 });

            const tl = gsap.timeline({ defaults: { ease: "circ.out" } });

            // 2. Meta tags pop in like vintage UI
            tl.to(".animate-meta", {
                opacity: 1,
                scale: 1,
                duration: 0.4,
                stagger: 0.1,
            });

            // Image wipes vertically
            tl.to(".animate-image", {
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
                duration: 1.0,
                ease: "power4.inOut"
            }, "-=0.2");

            // Content bounce
            tl.to(".animate-content", {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "back.out(1.7)"
            }, "-=0.5");

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <article ref={containerRef} className="min-h-screen bg-[#f3f3f3] text-[#111] overflow-x-hidden">
            <div className="max-w-[1200px] mx-auto p-4 md:p-12">
                {/* Navigation & Utilities */}
                <div className="flex justify-between items-center mb-12 animate-meta opacity-0">
                    <Link href="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase hover:bg-[#ff3300] hover:text-white transition-all border border-black px-4 py-2 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                        <ArrowLeft className="w-4 h-4" /> RE: GRID_SYSTEM
                    </Link>
                    <div className="font-mono text-[10px] hidden md:block border border-dashed border-black px-2 py-1">
                        STATUS: <span className="animate-pulse text-[#ff3300]">READING</span>
                    </div>
                </div>

                {/* Header Section */}
                <header className="mb-24 relative">


                    {/* Meta Top */}
                    <div className="flex flex-col md:flex-row justify-between items-end border-b-4 border-black pb-6 mb-12 gap-6">
                        <div className="flex flex-col gap-2 animate-meta opacity-0">
                            <div className="inline-block bg-black text-white px-2 py-1 font-mono text-xs font-bold uppercase transform -rotate-2">
                                Date: {blog.date}
                            </div>
                            <div className="font-mono text-xs uppercase tracking-widest pl-2">
                                ID: {blog.slug.substring(0, 4).toUpperCase()}
                            </div>
                        </div>
                        <div className="text-6xl font-black hidden md:block animate-meta opacity-0 text-[#ff3300]">
                            <TextScramble duration={1.5} characterSet="£¥€§¶‡†Ω∑√∂∫≈≠≡≤≥">
                                
                            </TextScramble>
                        </div>
                    </div>

                    {/* Title - MASSIVE & SCRAMBLED */}
                    <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-[0.8] mb-12 mix-blend-darken break-words">
                        {blog.title.split(" ").map((word, i) => (
                            <span key={i} className="block hover:text-outline-black hover:text-transparent transition-all duration-300 cursor-default">
                                <TextScramble
                                    duration={1.2}
                                    speed={0.05}
                                    className="hover:text-[#ff3300] transition-colors"
                                    characterSet="Ω£¥§¶‡†∑√∂∫≈≠≡≤≥LO$TF☺UND"
                                >
                                    {word}
                                </TextScramble>
                            </span>
                        ))}
                    </h1>

                    {/* Header Image or Graphic Fallback */}
                    {blog.headerImage ? (
                        <div className="animate-image relative aspect-21/9 w-full overflow-hidden border-2 border-black mb-16 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
                            <Image
                                src={blog.headerImage}
                                alt={blog.title}
                                fill
                                className="object-cover grayscale hover:grayscale-0 transition-all duration-500 hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay pointer-events-none"></div>

                            {/* Image Overlay UI */}
                            <div className="absolute top-4 left-4 bg-[#ff3300] text-white px-3 py-1 font-black text-xl uppercase border border-black rotate-12 shadow-lg">
                                RAW.IMG
                            </div>
                            <div className="absolute bottom-4 right-4 bg-white text-black px-2 py-1 font-mono text-xs border border-black">
                                ( {blog.slug} )
                            </div>
                        </div>
                    ) : (
                        <div className="animate-image w-full h-32 border-y-4 border-double border-black/20 flex items-center justify-center font-mono text-xl opacity-40 mb-16 text-[#ff3300]">
                            <TextScramble duration={2} characterSet=". ">
                                [ IMAGE_DATA_CORRUPTED ]
                            </TextScramble>
                        </div>
                    )}

                    <div className="flex flex-col md:flex-row gap-12 items-start animate-content opacity-0">
                        <div className="w-[120px] shrink-0 font-serif italic text-6xl text-[#ff3300] hidden md:block pt-2 select-none">
                            &
                        </div>
                        <p className="text-xl md:text-3xl font-medium leading-tight max-w-3xl border-l-4 border-[#ff3300] pl-6 py-2">
                            {blog.excerpt}
                        </p>
                    </div>
                </header>

                {/* Content */}
                <div className="animate-content opacity-0 prose prose-xl prose-neutral max-w-none font-mono selection:bg-black selection:text-[#ff3300]">
                    {children}
                </div>

                {/* Footer */}
                <div className="mt-32 pt-12 border-t-2 border-black mr-auto flex flex-col md:flex-row justify-between items-center font-mono text-sm uppercase opacity-40 hover:opacity-100 transition-opacity gap-8">
                    <div className="flex gap-4 items-center">
                        <span className="text-4xl animate-spin-slow">❋</span>
                        <span>End of File</span>
                    </div>

                    <div className="flex gap-8 text-2xl font-bold">
                        <span>⌘</span>
                        <span>⌥</span>
                        <span>⎋</span>
                    </div>

                    <Link href="#" className="hover:underline decoration-wavy underline-offset-4">Top of Page ↑</Link>
                </div>
            </div>
        </article>
    );
}
