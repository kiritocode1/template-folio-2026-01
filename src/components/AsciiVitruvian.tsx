"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HighlightText } from "@/components/highlight-text";

gsap.registerPlugin(ScrollTrigger);

export default function AsciiVitruvian() {
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current || !contentRef.current) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".reveal-text",
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                        toggleActions: "play none none reverse",
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    useEffect(() => {
        const embedScript = document.createElement('script');
        embedScript.type = 'text/javascript';
        embedScript.textContent = `
      !function(){
        if(!window.UnicornStudio){
          window.UnicornStudio={isInitialized:!1};
          var i=document.createElement("script");
          i.src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.33/dist/unicornStudio.umd.js";
          i.onload=function(){
            window.UnicornStudio.isInitialized||(UnicornStudio.init(),window.UnicornStudio.isInitialized=!0)
          };
          (document.head || document.body).appendChild(i)
        }
      }();
    `;
        document.head.appendChild(embedScript);

        // Add CSS to hide branding elements and crop canvas
        const style = document.createElement('style');
        style.textContent = `
      [data-us-project] {
        position: relative !important;
        overflow: hidden !important;
      }
      
      [data-us-project] canvas {
        clip-path: inset(0 0 10% 0) !important;
      }
      
      [data-us-project] * {
        pointer-events: none !important;
      }
      [data-us-project] a[href*="unicorn"],
      [data-us-project] button[title*="unicorn"],
      [data-us-project] div[title*="Made with"],
      [data-us-project] .unicorn-brand,
      [data-us-project] [class*="brand"],
      [data-us-project] [class*="credit"],
      [data-us-project] [class*="watermark"] {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        position: absolute !important;
        left: -9999px !important;
        top: -9999px !important;
      }
    `;
        document.head.appendChild(style);

        // Function to aggressively hide branding
        const hideBranding = () => {
            const projectDiv = document.querySelector('[data-us-project]');
            if (projectDiv) {
                // Find and remove any elements containing branding text
                const allElements = projectDiv.querySelectorAll('*');
                allElements.forEach(el => {
                    const text = (el.textContent || '').toLowerCase();
                    if (text.includes('made with') || text.includes('unicorn')) {
                        el.remove(); // Completely remove the element
                    }
                });
            }
        };

        // Run immediately and periodically
        hideBranding();
        const interval = setInterval(hideBranding, 100);

        // Also try after delays
        setTimeout(hideBranding, 1000);
        setTimeout(hideBranding, 3000);
        setTimeout(hideBranding, 5000);

        return () => {
            clearInterval(interval);
            if (document.head.contains(embedScript)) document.head.removeChild(embedScript);
            if (document.head.contains(style)) document.head.removeChild(style);
        };
    }, []);

    return (
        <section id="philosophy" ref={sectionRef} className="relative min-h-[800px] h-full overflow-hidden bg-black flex items-center border-b border-black/80">
            {/* Vitruvian man animation - hidden on mobile */}
            <div className="absolute inset-0 w-full h-full hidden lg:block opacity-60">
                <div
                    data-us-project="whwOGlfJ5Rz2rHaEUgHl"
                    style={{ width: '100%', height: '100%', minHeight: '100%' }}
                />
            </div>

            {/* Content Overlay */}
            <div ref={contentRef} className="relative z-10 w-full pl-6 md:pl-12 pr-6 md:pr-12 pointer-events-none">
                <div className="max-w-4xl">
                    <div className="mb-8 reveal-text">
                        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#ff3300]">02 / Philosophy</span>
                    </div>

                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-none mb-8 text-white reveal-text uppercase">
                        DIGITAL <br />
                        <HighlightText parallaxSpeed={0.6}>
                            SUPERBIA
                        </HighlightText>
                    </h2>

                    <div className="max-w-xl reveal-text">
                        <p className="font-mono text-sm md:text-base text-neutral-400 leading-relaxed mb-8">
                            Where geometry meets humanity. I am deeply committed to creating software that feels natural, intuitive, and alive. Every pixel, every interaction, and every line of code is crafted with intention.
                        </p>

                        <div className="h-px bg-white/20 w-24"></div>
                        <div className="mt-4 font-mono text-[10px] text-neutral-500 uppercase">
                            L'héritage de Vitruve / Digital Echoes
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
