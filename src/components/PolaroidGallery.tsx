"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const images = [
    "/us/1.png",
    "/us/2.png",
    "/us/3.png",
    "/us/4.png",
    "/us/5.png",
];

export function PolaroidGallery() {
    const [zIndex, setZIndex] = useState(1);

    return (
        <div className="flex flex-col items-center gap-12 my-20">
            <div className="relative w-full max-w-[400px] h-[500px] mx-auto flex items-center justify-center">
                {images.map((src, index) => {
                    const rotation = (index % 2 === 0 ? 1 : -1) * (Math.abs((index * 17) % 10) + 2);
                    return (
                        <motion.div
                            key={src}
                            className="absolute w-[280px] sm:w-[320px] bg-white p-3 pb-12 shadow-2xl border border-white/20 transform-gpu cursor-grab active:cursor-grabbing"
                            style={{
                                borderRadius: "2px",
                                rotate: rotation,
                            }}
                            initial={{
                                scale: 1,
                                rotate: rotation
                            }}
                            whileHover={{
                                scale: 1.1,
                                rotate: 0,
                                zIndex: 50
                            }}
                            drag
                            dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
                            title="Drag me"
                        >
                            <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-900">
                                <Image
                                    src={src}
                                    alt={`Memory ${index + 1}`}
                                    fill
                                    className="object-cover pointer-events-none grayscale hover:grayscale-0 transition-all duration-500"
                                />

                                {/* Film grain overlay */}
                                <div className="absolute inset-0 bg-black/10 pointer-events-none mix-blend-overlay"></div>
                            </div>

                        </motion.div>
                    );
                })}
            </div>
            <div className="text-center font-mono text-[10px] uppercase tracking-widest text-white/30">
                Figures: 1—5 / Archive Class
            </div>
        </div>
    );
}
