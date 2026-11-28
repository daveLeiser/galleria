"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { GalleryFrameScene } from "./GalleryFrameScene";

export function Hero3D() {
    const containerRef = useRef<HTMLDivElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    // Zero-re-render ref linking CTA hover resonance directly to the 3D atelier lighting
    const ctaHoveredRef = useRef<boolean>(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Pillar 3: Cinematic Rack Focus — headline softly recedes into depth & blur
    // as the camera pulls focus onto the sculpting Blattgold frame & 4 layers
    const headlineOpacity = useTransform(scrollYProgress, [0, 0.10, 0.28], [1, 0.88, 0]);
    const headlineY = useTransform(scrollYProgress, [0, 0.28], [0, -22]);
    const headlineScale = useTransform(scrollYProgress, [0, 0.28], [1, 0.92]);
    const headlineBlurVal = useTransform(scrollYProgress, [0.02, 0.28], [0, 7]);
    const headlineFilter = useMotionTemplate`blur(${headlineBlurVal}px)`;
    const headlinePointerEvents = useTransform(scrollYProgress, (v) =>
        v > 0.18 ? "none" : "auto"
    );

    // Scroll indicator fades out immediately when scrolling starts
    const indicatorOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

    // Frame stays pinned in place and dissolves completely to 0 BEFORE unpinning,
    // while ServicesPreview scrolls cleanly up from below over the disappearing frame
    const canvasOpacity = useTransform(scrollYProgress, [0.54, 0.84], [1, 0]);
    const backdropOpacity = useTransform(scrollYProgress, [0.64, 0.92], [1, 0]);

    // Minimalist golden scroll progress line
    const progressScaleY = useTransform(scrollYProgress, [0, 0.85], [0, 1]);
    const progressLineOpacity = useTransform(scrollYProgress, [0.72, 0.88], [1, 0]);

    const handleCtaEnter = () => {
        ctaHoveredRef.current = true;
    };
    const handleCtaLeave = () => {
        ctaHoveredRef.current = false;
    };

    return (
        <section
            ref={containerRef}
            className="relative z-0 -mt-[104px] h-[235vh] mb-[-60vh]"
            aria-label="Galleria Flury – Meisterhafte Rahmenkunst"
        >
            {/* Sticky Pinned Gallery Stage — CSS vars synced directly to live 3D aperture */}
            <div
                ref={stageRef}
                className="sticky top-0 h-[100svh] w-full overflow-hidden"
                style={
                    {
                        "--frame-center-y": "53%",
                        "--frame-aperture-w": "min(76vw, 760px)",
                        "--frame-aperture-h": "min(56svh, 520px)",
                        "--frame-cue-bottom": "14px",
                    } as React.CSSProperties
                }
            >
                {/* Warm Atelier Wall Backdrop with seamless top blend behind transparent Header */}
                <motion.div
                    style={{ opacity: backdropOpacity }}
                    className="absolute inset-0 pointer-events-none"
                >
                    <div
                        className="absolute inset-0"
                        style={{
                            background:
                                "radial-gradient(ellipse 80% 72% at 50% 50%, #FDFBF7 0%, #FAF8F5 52%, #EFE8DC 100%)",
                        }}
                    />
                    {/* Seamless top feather into body Cream (#FAF8F5) so zero seam ever appears behind Header */}
                    <div className="absolute top-0 left-0 right-0 h-36 bg-gradient-to-b from-cream via-cream/75 to-transparent" />

                    {/* Subtle museum paper dot pattern */}
                    <div className="absolute inset-0 pattern-dots opacity-20" />

                    {/* Subtle warm gallery light aura */}
                    <motion.div
                        className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-gradient-to-br from-gold/8 to-transparent blur-3xl"
                        animate={{
                            scale: [1, 1.15, 1],
                            opacity: [0.35, 0.55, 0.35],
                        }}
                        transition={{
                            duration: 9,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                    <motion.div
                        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-gradient-to-br from-burgundy/5 to-transparent blur-3xl"
                        animate={{
                            scale: [1.15, 1, 1.15],
                            opacity: [0.2, 0.38, 0.2],
                        }}
                        transition={{
                            duration: 11,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                </motion.div>

                {/* Interactive High-Definition 3D Blattgold Gallery Frame */}
                <motion.div
                    style={{ opacity: canvasOpacity }}
                    className="absolute inset-0 z-10 pointer-events-none"
                >
                    <GalleryFrameScene
                        sectionRef={containerRef}
                        stageRef={stageRef}
                        ctaHoveredRef={ctaHoveredRef}
                    />
                </motion.div>

                {/* Phase 1: Centered Hero Typography locked to exact live 3D Passepartout Aperture
                    Adapts fluidly to ANY viewport size (iPhone, iPad portrait/landscape, 13" laptop, 4K) */}
                <div
                    className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center"
                    style={{
                        top: "var(--frame-center-y)",
                        width: "calc(var(--frame-aperture-w) - 24px)",
                        maxWidth: "740px",
                    }}
                >
                    <motion.div
                        style={{
                            opacity: headlineOpacity,
                            y: headlineY,
                            scale: headlineScale,
                            filter: headlineFilter,
                            pointerEvents: headlinePointerEvents,
                        }}
                        className="w-full text-center px-2 sm:px-4 will-change-transform"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                        >
                            {/* Subtitle */}
                            <motion.span
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.22, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                                className="text-nav text-gold block tracking-[0.2em] sm:tracking-[0.28em]"
                                style={{
                                    fontSize: "clamp(0.62rem, min(1.3vw, 1.35svh), 0.8125rem)",
                                    marginBottom: "clamp(0.45rem, 1.4svh, 1.25rem)",
                                }}
                            >
                                Atelier für Kunst &amp; Rahmen
                            </motion.span>

                            {/* Main Title */}
                            <motion.h1
                                initial={{ opacity: 0, y: 22 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.38, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                                className="!leading-[1.12]"
                                style={{
                                    fontFamily: "var(--font-playfair)",
                                    fontSize: "clamp(1.75rem, min(5.4vw, 6.2svh), 4.25rem)",
                                    marginBottom: "clamp(0.5rem, 1.5svh, 1.25rem)",
                                }}
                            >
                                <span className="block text-charcoal">Meisterhafte</span>
                                <span className="block text-gradient-gold">Rahmenkunst</span>
                            </motion.h1>

                            {/* Description */}
                            <motion.p
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.56, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                                className="text-warm-gray mx-auto"
                                style={{
                                    fontFamily: "var(--font-cormorant)",
                                    fontSize: "clamp(0.875rem, min(1.8vw, 2.05svh), 1.3125rem)",
                                    lineHeight: 1.55,
                                    maxWidth: "min(100%, 34rem)",
                                    marginBottom: "clamp(0.85rem, 2.2svh, 2rem)",
                                }}
                            >
                                Seit Generationen verbinden wir Tradition mit Innovation.
                                Entdecken Sie exquisite Bilderrahmen, einzigartige Kunstwerke
                                und massgeschneiderte Lösungen für Ihre wertvollsten Stücke.
                            </motion.p>

                            {/* CTA Buttons — wrap cleanly on narrow portrait apertures, side-by-side on wide */}
                            <motion.div
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.74, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                                className="flex flex-wrap gap-2 sm:gap-3 justify-center items-center"
                            >
                                <Link
                                    href="/dienstleistungen"
                                    onMouseEnter={handleCtaEnter}
                                    onMouseLeave={handleCtaLeave}
                                    onFocus={handleCtaEnter}
                                    onBlur={handleCtaLeave}
                                    className="btn btn-primary group whitespace-nowrap"
                                    style={{
                                        padding:
                                            "clamp(0.55rem, 1.35svh, 0.95rem) clamp(1.1rem, 2.4vw, 2.25rem)",
                                        fontSize: "clamp(0.68rem, min(1.25vw, 1.35svh), 0.85rem)",
                                    }}
                                >
                                    Unsere Leistungen
                                    <ArrowRight
                                        size={15}
                                        className="ml-1 group-hover:translate-x-1 transition-transform"
                                    />
                                </Link>
                                <Link
                                    href="#kontakt"
                                    onMouseEnter={handleCtaEnter}
                                    onMouseLeave={handleCtaLeave}
                                    onFocus={handleCtaEnter}
                                    onBlur={handleCtaLeave}
                                    className="btn btn-outline bg-cream/65 backdrop-blur-[2px] whitespace-nowrap"
                                    style={{
                                        padding:
                                            "clamp(0.55rem, 1.35svh, 0.95rem) clamp(1.1rem, 2.4vw, 2.25rem)",
                                        fontSize: "clamp(0.68rem, min(1.25vw, 1.35svh), 0.85rem)",
                                    }}
                                >
                                    Beratung anfragen
                                </Link>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Scroll Indicator (bottom center, safely below the 3D frame on all heights) */}
                <motion.div
                    style={{ opacity: indicatorOpacity, bottom: "var(--frame-cue-bottom)" }}
                    className="absolute left-1/2 -translate-x-1/2 z-20 pointer-events-none"
                >
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.3, duration: 0.9 }}
                    >
                        <motion.div
                            animate={{ y: [0, 5, 0] }}
                            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                            className="flex flex-col items-center gap-0.5 text-warm-gray"
                        >
                            <span
                                className="text-nav text-[0.62rem] sm:text-[0.68rem] tracking-[0.28em]"
                                style={{ fontFamily: "var(--font-josefin)" }}
                            >
                                Entdecken
                            </span>
                            <ChevronDown size={15} className="text-gold" />
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* Minimalist Vertical Gold Scroll Progress Indicator (Desktop) */}
                <motion.div
                    style={{ opacity: progressLineOpacity }}
                    className="hidden lg:flex flex-col items-center gap-2 absolute right-8 top-1/2 -translate-y-1/2 z-20 pointer-events-none"
                    aria-hidden="true"
                >
                    <div className="w-[1px] h-28 bg-gold/20 relative overflow-hidden">
                        <motion.div
                            style={{ scaleY: progressScaleY, transformOrigin: "top" }}
                            className="absolute inset-0 bg-gold"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
