"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ContactCTA } from "@/components/home/ContactCTA";
import { MaskedReveal, GoldHairline } from "@/components/ui/EditorialMotion";

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

const atelierServices = [
    {
        num: "01",
        tag: "Kollektion & Fertigung",
        title: "Kunstrahmen aller Arten",
        description:
            "In unserem Atelier fertigen wir Kunstrahmen aller Stilrichtungen – vom opulenten Barockrahmen über klassische Goldrahmen bis hin zu modernen Schattenfugenrahmen. Jeder Rahmen wird mit Liebe zum Detail und handwerklicher Präzision hergestellt.",
    },
    {
        num: "02",
        tag: "Massarbeit",
        title: "Einrahmen nach Kundenwunsch",
        description:
            "Bringen Sie uns Ihre Schätze – ob Familienfotos, Zertifikate, Textilien oder wertvolle Kunstwerke. Wir beraten Sie individuell und fertigen die perfekte Rahmenlösung nach Ihren Wünschen und passend zu Ihrem Interieur.",
    },
    {
        num: "03",
        tag: "Konservierung",
        title: "Restauration von Bildern",
        description:
            "Mit Fachkenntnis und Sorgfalt restaurieren wir beschädigte Rahmen und Bilder. Unsere Expertise umfasst die Reparatur alter Rahmen, die Reinigung von Vergoldungen und die fachgerechte Konservierung wertvoller Stücke.",
    },
];

const promiseStats = [
    { value: "30+", label: "Jahre Erfahrung" },
    { value: "1’000+", label: "Zufriedene Kunden" },
    { value: "100%", label: "Handarbeit im Atelier" },
];

export default function Dienstleistungen() {
    const atelierSectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: atelierSectionRef,
        offset: ["start end", "end start"],
    });
    const bgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

    return (
        <>
            {/* Editorial Page Hero (seamless behind transparent Header) */}
            <section className="relative -mt-[104px] pt-36 sm:pt-44 pb-16 sm:pb-24 bg-cream overflow-hidden">
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            "radial-gradient(ellipse 80% 75% at 50% 45%, #FDFBF7 0%, #FAF8F5 55%, #F0EBE3 100%)",
                    }}
                />
                <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-cream via-cream/80 to-transparent pointer-events-none" />
                <div className="absolute inset-0 pattern-dots opacity-20 pointer-events-none" />

                <div className="container relative z-10">
                    <div className="text-center max-w-3xl mx-auto">
                        <motion.span
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, ease: LUXURY_EASE }}
                            className="text-nav text-gold mb-4 block tracking-[0.3em]"
                            style={{ fontSize: "0.75rem" }}
                        >
                            Unser Angebot
                        </motion.span>

                        <MaskedReveal>
                            <h1
                                className="text-charcoal mb-6"
                                style={{ fontFamily: "var(--font-playfair)" }}
                            >
                                Dienstleistungen
                            </h1>
                        </MaskedReveal>

                        <GoldHairline origin="center" className="w-24 mx-auto mb-7" />

                        <motion.p
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.85, delay: 0.18, ease: LUXURY_EASE }}
                            className="text-warm-gray leading-relaxed"
                            style={{
                                fontFamily: "var(--font-cormorant)",
                                fontSize: "clamp(1.125rem, 1.9vw, 1.35rem)",
                                lineHeight: 1.8,
                            }}
                        >
                            Von der Auswahl des perfekten Kunstwerks bis zur massgeschneiderten
                            Rahmung – wir begleiten Sie mit Expertise und Leidenschaft auf dem
                            Weg zu Ihrer idealen Lösung.
                        </motion.p>
                    </div>
                </div>
            </section>

            {/* Im eigenen Atelier hergestellt */}
            <section
                ref={atelierSectionRef}
                className="relative py-24 md:py-32 bg-paper overflow-hidden border-t border-gold/15"
            >
                {/* Subtle Parallax Background Photo */}
                <motion.div
                    style={{
                        y: bgY,
                        backgroundImage: "url('/images/uploads/Atelier.jpg')",
                        backgroundPosition: "center 40%",
                    }}
                    className="absolute -inset-y-16 inset-x-0 bg-cover bg-center scale-105 opacity-25 pointer-events-none"
                />
                {/* Calm Warm Archival Overlay for Effortless Legibility */}
                <div className="absolute inset-0 bg-gradient-to-b from-paper/90 via-paper/82 to-paper/92 pointer-events-none" />

                <div className="container relative z-10">
                    <div className="max-w-2xl mx-auto text-center mb-14 md:mb-20">
                        <motion.span
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.7, ease: LUXURY_EASE }}
                            className="text-nav text-gold mb-4 block tracking-[0.3em]"
                            style={{ fontSize: "0.75rem" }}
                        >
                            Handwerk
                        </motion.span>

                        <MaskedReveal>
                            <h2
                                className="text-charcoal mb-5"
                                style={{ fontFamily: "var(--font-playfair)" }}
                            >
                                Im eigenen Atelier hergestellt
                            </h2>
                        </MaskedReveal>

                        <GoldHairline origin="center" className="w-24 mx-auto mb-6" />

                        <motion.p
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.8, delay: 0.12, ease: LUXURY_EASE }}
                            className="text-warm-gray"
                            style={{
                                fontFamily: "var(--font-cormorant)",
                                fontSize: "clamp(1.125rem, 1.8vw, 1.28rem)",
                            }}
                        >
                            Tradition trifft Präzision – unsere Handwerkskunst in Perfektion.
                        </motion.p>
                    </div>

                    {/* Smooth 60fps Cards: Framer Motion exclusively owns reveal (opacity/y),
                        inner static wrapper handles subtle hover lift & border without CSS conflict */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                        {atelierServices.map((service, idx) => (
                            <motion.article
                                key={service.num}
                                initial={{ opacity: 0, y: 22 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.18 }}
                                transition={{
                                    duration: 0.72,
                                    delay: idx * 0.08,
                                    ease: LUXURY_EASE,
                                }}
                                className="h-full will-change-transform"
                            >
                                <div className="group relative h-full flex flex-col bg-cream/95 backdrop-blur-sm border border-gold/25 p-8 sm:p-9 shadow-[0_10px_34px_rgba(44,44,44,0.05)] hover:-translate-y-1 hover:border-gold/55 hover:shadow-[0_18px_45px_rgba(44,44,44,0.09)] transition-[transform,border-color,box-shadow] duration-300 ease-out">
                                    {/* Subtle corner hairlines */}
                                    <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-gold/40 group-hover:border-gold transition-colors duration-300" />
                                    <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-gold/40 group-hover:border-gold transition-colors duration-300" />

                                    {/* Number & Category Tag */}
                                    <div className="flex items-center gap-3 mb-6">
                                        <span
                                            className="text-gold text-xs tracking-[0.25em]"
                                            style={{ fontFamily: "var(--font-josefin)" }}
                                        >
                                            {service.num}
                                        </span>
                                        <span className="w-6 h-[1px] bg-gold/40" />
                                        <span
                                            className="text-warm-gray-light text-[0.68rem] uppercase tracking-[0.2em]"
                                            style={{ fontFamily: "var(--font-josefin)" }}
                                        >
                                            {service.tag}
                                        </span>
                                    </div>

                                    <h3
                                        className="text-xl sm:text-2xl text-charcoal group-hover:text-gold transition-colors duration-300 mb-4"
                                        style={{ fontFamily: "var(--font-playfair)" }}
                                    >
                                        {service.title}
                                    </h3>

                                    <div className="w-10 h-[1px] bg-gold/30 mb-5" />

                                    <p
                                        className="text-warm-gray leading-relaxed flex-1"
                                        style={{
                                            fontFamily: "var(--font-cormorant)",
                                            fontSize: "1.125rem",
                                        }}
                                    >
                                        {service.description}
                                    </p>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quality Promise (Architectural Charcoal Anchor) */}
            <section className="relative bg-charcoal py-24 md:py-32 overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

                <div className="container relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <motion.span
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.7, ease: LUXURY_EASE }}
                            className="text-nav text-gold-light mb-4 block tracking-[0.3em]"
                            style={{ fontSize: "0.75rem" }}
                        >
                            Garantie &amp; Vertrauen
                        </motion.span>

                        <MaskedReveal>
                            <h2
                                className="text-cream mb-5"
                                style={{ fontFamily: "var(--font-playfair)" }}
                            >
                                Unser Qualitätsversprechen
                            </h2>
                        </MaskedReveal>

                        <GoldHairline origin="center" className="w-24 mx-auto mb-8" />

                        <motion.p
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.8, delay: 0.12, ease: LUXURY_EASE }}
                            className="mb-14 leading-relaxed"
                            style={{
                                fontFamily: "var(--font-cormorant)",
                                fontSize: "clamp(1.15rem, 1.9vw, 1.35rem)",
                                lineHeight: 1.8,
                                color: "rgba(250, 248, 245, 0.90)",
                            }}
                        >
                            Jedes Werk, das unser Atelier verlässt, unterliegt strengen
                            Qualitätskontrollen. Sollte wider Erwarten ein Produkt nicht Ihren
                            Erwartungen entsprechen, tauschen wir es selbstverständlich
                            anstandslos aus. Ihr Vertrauen ist unser höchstes Gut.
                        </motion.p>

                        {/* Clean Architectural Stats Strip */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gold/20 border-y border-gold/20">
                            {promiseStats.map((stat, idx) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 14 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.3 }}
                                    transition={{
                                        duration: 0.65,
                                        delay: 0.12 + idx * 0.08,
                                        ease: LUXURY_EASE,
                                    }}
                                    className="py-7 sm:py-8 px-4 text-center"
                                >
                                    <div
                                        className="text-3xl sm:text-4xl text-gold-light mb-2"
                                        style={{ fontFamily: "var(--font-playfair)" }}
                                    >
                                        {stat.value}
                                    </div>
                                    <div
                                        className="text-xs uppercase tracking-[0.22em]"
                                        style={{
                                            fontFamily: "var(--font-josefin)",
                                            color: "rgba(250, 248, 245, 0.72)",
                                        }}
                                    >
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <ContactCTA />
        </>
    );
}
