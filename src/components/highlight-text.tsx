"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface HighlightTextProps {
    children: React.ReactNode;
    className?: string;
    parallaxSpeed?: number;
}

export function HighlightText({ children, className = "", parallaxSpeed = 0.5 }: HighlightTextProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", `${20 * parallaxSpeed}%`]);

    return (
        <span ref={ref} className={`relative inline-block  ${className}`}>
            <motion.span style={{ x }} className="relative z-10 inline-block text-[#ff3300]">
                {children}
            </motion.span>
            <span className="absolute left-0 top-0 text-[#ff3300] opacity-30 blur-sm">
                {children}
            </span>
        </span>
    );
}
