"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ContactCTA } from "@/components/home/ContactCTA";
import { MaskedReveal, GoldHairline } from "@/components/ui/EditorialMotion";

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

const values = [
    {
        num: "01",
        tag: "Persönliche Beratung",
        title: "Ihr Berater für Kunst, Bilder und Rahmen",
        description:
            "Als kundenorientiertes Familienunternehmen bringen wir nicht nur jahrzehntelange Erfahrung mit, sondern auch eine Fülle persönlicher Ideen und kreativer Lösungen. Wir hören zu, verstehen Ihre Wünsche und setzen sie mit Leidenschaft um.",
    },
    {
        num: "02",
        tag: "Sorgfalt",
        title: "Qualität und Kundenzufriedenheit",
        description:
            "Jedes unserer Produkte durchläuft eine sorgfältige Qualitätskontrolle – von der Materialauswahl bis zur finalen Verarbeitung. Sollte wider Erwarten ein Produkt nicht Ihren Erwartungen entsprechen, wird es selbstverständlich anstandslos ersetzt. Ihre Zufriedenheit ist unser Antrieb.",
    },
    {
        num: "03",
        tag: "Vielfalt",
        title: "Das Richtige für Sie",
        description:
            "Durch unsere langjährigen Beziehungen zum regionalen Kunsthandwerk und zum internationalen Gewerbe bieten wir Ihnen in Merzligen (Region Biel/Seeland) das vielseitigste und reichhaltigste Angebot der Branche. Bei uns finden Sie garantiert das Richtige – oder wir fertigen es speziell für Sie an.",
    },
    {
        num: "04",
        tag: "Verlässlichkeit",
        title: "Faires Preis-Leistungs-Verhältnis",
        description:
            "Hochwertige Handwerkskunst zu fairen Preisen – das ist unser Versprechen. Wir glauben, dass exzellente Qualität erschwinglich sein sollte. Zudem sind spätere Serviceleistungen für uns eine Selbstverständlichkeit.",
    },
];

export default function UeberUns() {
    const valuesSectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: valuesSectionRef,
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
                            Lernen Sie uns kennen
                        </motion.span>

                        <MaskedReveal>
                            <h1
                                className="text-charcoal mb-6"
                                style={{ fontFamily: "var(--font-playfair)" }}
                            >
                                Über Uns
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
                            Ein Familienunternehmen mit Tradition, Leidenschaft und dem
                            unerschütterlichen Anspruch, Ihnen das Beste zu bieten.
                        </motion.p>
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="relative bg-cream py-20 md:py-28 border-t border-gold/15">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                        {/* Passepartout-Mounted Frame Diversity Photo (keeps frames-collage.jpg) */}
                        <motion.div
                            initial={{ opacity: 0, y: 22 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.85, ease: LUXURY_EASE }}
                            className="lg:col-span-6 will-change-transform"
                        >
                            <div className="bg-paper p-3.5 sm:p-5 border border-gold/25 shadow-[0_18px_50px_rgba(44,44,44,0.08)]">
                                <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3.4] w-full overflow-hidden ring-1 ring-charcoal/10">
                                    <Image
                                        src="/images/frames-collage.jpg"
                                        alt="Rahmenvielfalt – Tradition trifft Moderne"
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 1024px) 92vw, 46vw"
                                    />
                                </div>
                                <div className="flex items-center justify-between pt-3.5 px-1">
                                    <span
                                        className="text-warm-gray italic text-sm sm:text-base"
                                        style={{ fontFamily: "var(--font-cormorant)" }}
                                    >
                                        Auswahl aus unserer Leistenkollektion
                                    </span>
                                    <span
                                        className="text-[0.68rem] uppercase tracking-[0.2em] text-gold"
                                        style={{ fontFamily: "var(--font-josefin)" }}
                                    >
                                        Atelier Merzligen
                                    </span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Editorial Story Copy */}
                        <div className="lg:col-span-6">
                            <motion.span
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={{ duration: 0.7, ease: LUXURY_EASE }}
                                className="text-nav text-gold mb-4 block tracking-[0.3em]"
                                style={{ fontSize: "0.75rem" }}
                            >
                                Unsere Geschichte
                            </motion.span>

                            <MaskedReveal>
                                <h2
                                    className="text-charcoal mb-5"
                                    style={{ fontFamily: "var(--font-playfair)" }}
                                >
                                    Tradition trifft Moderne
                                </h2>
                            </MaskedReveal>

                            <GoldHairline className="w-24 mb-7" />

                            <motion.div
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: 0.8, delay: 0.14, ease: LUXURY_EASE }}
                                className="space-y-5"
                            >
                                <p
                                    className="text-warm-gray leading-relaxed"
                                    style={{
                                        fontFamily: "var(--font-cormorant)",
                                        fontSize: "1.15rem",
                                    }}
                                >
                                    Seit Generationen widmen wir uns der Kunst des Rahmens. Was als
                                    kleine Werkstatt begann, ist heute ein renommiertes Atelier, das
                                    Tradition und Innovation vereint.
                                </p>
                                <p
                                    className="text-warm-gray leading-relaxed"
                                    style={{
                                        fontFamily: "var(--font-cormorant)",
                                        fontSize: "1.15rem",
                                    }}
                                >
                                    Unser Handwerk wurde von Generation zu Generation weitergegeben,
                                    verfeinert und an die Anforderungen der modernen Kunst angepasst.
                                    Dabei haben wir nie vergessen, was uns antreibt: die Liebe zum
                                    Detail und die Freude daran, Kunst in Szene zu setzen.
                                </p>
                                <p
                                    className="text-warm-gray leading-relaxed"
                                    style={{
                                        fontFamily: "var(--font-cormorant)",
                                        fontSize: "1.15rem",
                                    }}
                                >
                                    In unserem neuen Atelier in Merzligen (nahe Biel/Lyss/Aarberg)
                                    verbinden wir traditionelle Handwerkstechniken mit modernem
                                    Design. Jeder Rahmen, der unsere Werkstatt verlässt, trägt die
                                    Handschrift unserer Leidenschaft.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section – Wofür wir stehen */}
            <section
                ref={valuesSectionRef}
                className="relative py-24 md:py-32 bg-paper overflow-hidden border-t border-gold/15"
            >
                {/* Subtle Parallax Background Photo – Atelier2.jpg */}
                <motion.div
                    style={{
                        y: bgY,
                        backgroundImage: "url('/images/uploads/Atelier2.jpg')",
                        backgroundPosition: "center 40%",
                    }}
                    className="absolute -inset-y-16 inset-x-0 bg-cover bg-center scale-105 opacity-22 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-paper/90 via-paper/84 to-paper/92 pointer-events-none" />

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
                            Unsere Werte
                        </motion.span>

                        <MaskedReveal>
                            <h2
                                className="text-charcoal mb-5"
                                style={{ fontFamily: "var(--font-playfair)" }}
                            >
                                Wofür wir stehen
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
                            Diese Grundsätze leiten unser Handeln seit Generationen.
                        </motion.p>
                    </div>

                    {/* Silky 60fps 2x2 Editorial Grid (zero CSS transition-all conflict!) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                        {values.map((value, idx) => (
                            <motion.article
                                key={value.num}
                                initial={{ opacity: 0, y: 22 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{
                                    duration: 0.72,
                                    delay: (idx % 2) * 0.08,
                                    ease: LUXURY_EASE,
                                }}
                                className="h-full will-change-transform"
                            >
                                <div className="group relative h-full flex flex-col bg-cream/95 backdrop-blur-sm border border-gold/25 p-8 sm:p-10 shadow-[0_10px_34px_rgba(44,44,44,0.05)] hover:-translate-y-1 hover:border-gold/55 hover:shadow-[0_18px_45px_rgba(44,44,44,0.09)] transition-[transform,border-color,box-shadow] duration-300 ease-out">
                                    {/* Subtle corner hairlines */}
                                    <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-gold/40 group-hover:border-gold transition-colors duration-300" />
                                    <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-gold/40 group-hover:border-gold transition-colors duration-300" />

                                    {/* Number & Tag */}
                                    <div className="flex items-center gap-3 mb-5">
                                        <span
                                            className="text-gold text-xs tracking-[0.25em]"
                                            style={{ fontFamily: "var(--font-josefin)" }}
                                        >
                                            {value.num}
                                        </span>
                                        <span className="w-6 h-[1px] bg-gold/40" />
                                        <span
                                            className="text-warm-gray-light text-[0.68rem] uppercase tracking-[0.2em]"
                                            style={{ fontFamily: "var(--font-josefin)" }}
                                        >
                                            {value.tag}
                                        </span>
                                    </div>

                                    <h3
                                        className="text-xl sm:text-2xl text-charcoal group-hover:text-gold transition-colors duration-300 mb-4"
                                        style={{ fontFamily: "var(--font-playfair)" }}
                                    >
                                        {value.title}
                                    </h3>

                                    <div className="w-10 h-[1px] bg-gold/30 mb-5" />

                                    <p
                                        className="text-warm-gray leading-relaxed flex-1"
                                        style={{
                                            fontFamily: "var(--font-cormorant)",
                                            fontSize: "1.125rem",
                                        }}
                                    >
                                        {value.description}
                                    </p>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Welcome Message (Refined Charcoal Statement) */}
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
                            Willkommen im Atelier
                        </motion.span>

                        <MaskedReveal>
                            <h2
                                className="text-cream mb-5"
                                style={{ fontFamily: "var(--font-playfair)" }}
                            >
                                Wir freuen uns auf Sie
                            </h2>
                        </MaskedReveal>

                        <GoldHairline origin="center" className="w-24 mx-auto mb-9" />

                        <motion.blockquote
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.85, delay: 0.12, ease: LUXURY_EASE }}
                            className="mb-6 italic leading-relaxed"
                            style={{
                                fontFamily: "var(--font-cormorant)",
                                fontSize: "clamp(1.25rem, 2.2vw, 1.6rem)",
                                lineHeight: 1.75,
                                color: "rgba(250, 248, 245, 0.92)",
                            }}
                        >
                            «Es würde uns freuen, Sie persönlich kennen zu lernen und Sie
                            schon bald zu der zufriedenen Galleria-Kundschaft zählen zu dürfen.»
                        </motion.blockquote>

                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.25 }}
                            className="text-gold-light tracking-wide"
                            style={{
                                fontFamily: "var(--font-playfair)",
                                fontSize: "1.125rem",
                                color: "var(--gold-light)",
                            }}
                        >
                            — Team Galleria
                        </motion.p>
                    </div>
                </div>
            </section>

            <ContactCTA />
        </>
    );
}
