"use client";

import { motion } from "framer-motion";
import { ContactCTA } from "@/components/home/ContactCTA";
import { Exhibition } from "@/data/exhibitions";
import { ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { MaskedReveal, GoldHairline } from "@/components/ui/EditorialMotion";

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

function FeaturedExhibitionCard({ exhibition }: { exhibition: Exhibition }) {
    const imageUrl = exhibition.image || "/images/exhibition.png";

    return (
        <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
            className="will-change-transform"
        >
            <Link href={`/ausstellungen/${exhibition.id}`} className="block group">
                <div className="bg-cream border border-gold/30 p-4 sm:p-6 lg:p-8 shadow-[0_18px_50px_rgba(44,44,44,0.07)] hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_24px_60px_rgba(44,44,44,0.11)] transition-[transform,border-color,box-shadow] duration-300 ease-out">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                        {/* Passepartout-Framed Artwork */}
                        <div className="lg:col-span-7 bg-paper p-3 sm:p-4 border border-gold/20">
                            <div className="relative aspect-[16/10] w-full overflow-hidden ring-1 ring-charcoal/10">
                                <Image
                                    src={imageUrl}
                                    alt={exhibition.title}
                                    fill
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    sizes="(max-width: 1024px) 92vw, 54vw"
                                />
                            </div>
                        </div>

                        {/* Editorial Info */}
                        <div className="lg:col-span-5 px-1 sm:px-2">
                            <div className="inline-flex items-center gap-2.5 mb-4">
                                <span className="w-2 h-2 rounded-full bg-gold shadow-[0_0_8px_rgba(184,134,11,0.6)]" />
                                <span
                                    className="text-gold text-xs uppercase tracking-[0.26em]"
                                    style={{ fontFamily: "var(--font-josefin)" }}
                                >
                                    Aktuelle Ausstellung
                                </span>
                            </div>

                            <div className="flex items-center gap-2 text-warm-gray mb-3">
                                <Calendar size={14} className="text-gold shrink-0" />
                                <span
                                    className="text-xs tracking-[0.16em] uppercase"
                                    style={{ fontFamily: "var(--font-josefin)" }}
                                >
                                    {exhibition.dateFrom} – {exhibition.dateTo}
                                </span>
                            </div>

                            <h3
                                className="text-2xl sm:text-3xl text-charcoal group-hover:text-gold transition-colors duration-300 mb-4"
                                style={{ fontFamily: "var(--font-playfair)" }}
                            >
                                {exhibition.title}
                            </h3>

                            <div className="w-12 h-[1px] bg-gold/40 mb-5" />

                            <p
                                className="text-warm-gray leading-relaxed mb-7"
                                style={{
                                    fontFamily: "var(--font-cormorant)",
                                    fontSize: "1.18rem",
                                }}
                            >
                                {exhibition.description}
                            </p>

                            <span
                                className="inline-flex items-center gap-2 text-gold text-xs uppercase tracking-[0.22em]"
                                style={{ fontFamily: "var(--font-josefin)" }}
                            >
                                Ausstellung entdecken
                                <ArrowRight
                                    size={14}
                                    className="group-hover:translate-x-1.5 transition-transform duration-300"
                                />
                            </span>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.article>
    );
}

function ExhibitionCard({
    exhibition,
    index,
}: {
    exhibition: Exhibition;
    index: number;
}) {
    const imageUrl = exhibition.image || "/images/exhibition.png";
    const photoCount = exhibition.gallery?.length ?? 0;

    return (
        <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{
                duration: 0.72,
                delay: (index % 2) * 0.08,
                ease: LUXURY_EASE,
            }}
            className="h-full will-change-transform"
        >
            <Link href={`/ausstellungen/${exhibition.id}`} className="block h-full group">
                <div className="relative h-full flex flex-col bg-cream border border-gold/25 p-4 sm:p-5 shadow-[0_12px_36px_rgba(44,44,44,0.05)] hover:-translate-y-1 hover:border-gold/55 hover:shadow-[0_20px_50px_rgba(44,44,44,0.10)] transition-[transform,border-color,box-shadow] duration-300 ease-out">
                    {/* Subtle Corner Hairlines */}
                    <div className="absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t border-l border-gold/35 group-hover:border-gold transition-colors duration-300 pointer-events-none" />
                    <div className="absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b border-r border-gold/35 group-hover:border-gold transition-colors duration-300 pointer-events-none" />

                    {/* Passepartout-Mounted Artwork Preview */}
                    <div className="bg-paper p-2.5 sm:p-3 border border-gold/15 mb-5">
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal/5 ring-1 ring-charcoal/10">
                            <Image
                                src={imageUrl}
                                alt={exhibition.title}
                                fill
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                sizes="(max-width: 768px) 90vw, 44vw"
                            />
                        </div>
                    </div>

                    {/* Catalog Metadata & Typography */}
                    <div className="flex flex-col flex-1 px-1 pb-1">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div className="flex items-center gap-2 text-gold">
                                <Calendar size={13} className="shrink-0" />
                                <span
                                    className="text-[0.72rem] tracking-[0.16em] uppercase"
                                    style={{ fontFamily: "var(--font-josefin)" }}
                                >
                                    {exhibition.dateFrom} – {exhibition.dateTo}
                                </span>
                            </div>

                            {photoCount > 0 && (
                                <span
                                    className="text-[0.68rem] uppercase tracking-[0.18em] text-warm-gray-light"
                                    style={{ fontFamily: "var(--font-josefin)" }}
                                >
                                    {photoCount} {photoCount === 1 ? "Werk" : "Werke"}
                                </span>
                            )}
                        </div>

                        <h3
                            className="text-xl sm:text-2xl text-charcoal group-hover:text-gold transition-colors duration-300 mb-3"
                            style={{ fontFamily: "var(--font-playfair)" }}
                        >
                            {exhibition.title}
                        </h3>

                        <div className="w-8 h-[1px] bg-gold/35 mb-4" />

                        <p
                            className="text-warm-gray leading-relaxed mb-6 flex-1"
                            style={{
                                fontFamily: "var(--font-cormorant)",
                                fontSize: "1.1rem",
                            }}
                        >
                            {exhibition.description}
                        </p>

                        <div
                            className="inline-flex items-center gap-2 text-gold text-xs uppercase tracking-[0.2em] pt-3 border-t border-gold/15"
                            style={{ fontFamily: "var(--font-josefin)" }}
                        >
                            <span>Ausstellung ansehen</span>
                            <ArrowRight
                                size={14}
                                className="group-hover:translate-x-1.5 transition-transform duration-300"
                            />
                        </div>
                    </div>
                </div>
            </Link>
        </motion.article>
    );
}

export function AusstellungenClient({ exhibitions }: { exhibitions: Exhibition[] }) {
    const activeExhibitions = exhibitions.filter((e) => !e.past);
    const pastExhibitions = exhibitions.filter((e) => e.past);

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
                            Kunst erleben
                        </motion.span>

                        <MaskedReveal>
                            <h1
                                className="text-charcoal mb-6"
                                style={{ fontFamily: "var(--font-playfair)" }}
                            >
                                Ausstellungen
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
                            {activeExhibitions.length > 0
                                ? "Entdecken Sie unsere aktuellen Kunstausstellungen und blättern Sie im Rückblick durch vergangene Höhepunkte unserer Galerie."
                                : "Ein Rückblick auf unsere vergangenen Ausstellungen – lassen Sie sich von Kunst, Kreativität und meisterhafter Rahmenkunst inspirieren."}
                        </motion.p>
                    </div>
                </div>
            </section>

            {/* Current / Upcoming Exhibitions (automatically shown whenever an active exhibition exists) */}
            {activeExhibitions.length > 0 && (
                <section className="relative bg-cream py-16 md:py-24 border-t border-gold/15">
                    <div className="container">
                        <div className="space-y-10">
                            {activeExhibitions.map((exhibition) => (
                                <FeaturedExhibitionCard
                                    key={exhibition.id}
                                    exhibition={exhibition}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Light Gallery Catalog – Past Exhibitions */}
            {pastExhibitions.length > 0 && (
                <section className="relative bg-paper py-20 md:py-28 border-t border-gold/15">
                    <div className="absolute inset-0 pattern-dots opacity-15 pointer-events-none" />

                    <div className="container relative z-10">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
                            <div>
                                <motion.span
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.4 }}
                                    transition={{ duration: 0.7, ease: LUXURY_EASE }}
                                    className="text-nav text-gold mb-3 block tracking-[0.3em]"
                                    style={{ fontSize: "0.75rem" }}
                                >
                                    Rückblick
                                </motion.span>
                                <MaskedReveal>
                                    <h2
                                        className="text-charcoal"
                                        style={{ fontFamily: "var(--font-playfair)" }}
                                    >
                                        Vergangene Ausstellungen
                                    </h2>
                                </MaskedReveal>
                                <GoldHairline className="w-24 mt-5" />
                            </div>

                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: 0.15, ease: LUXURY_EASE }}
                                className="text-xs uppercase tracking-[0.22em] text-warm-gray self-start md:self-end"
                                style={{ fontFamily: "var(--font-josefin)" }}
                            >
                                {pastExhibitions.length} Ausstellungen im Archiv
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                            {pastExhibitions.map((exhibition, index) => (
                                <ExhibitionCard
                                    key={exhibition.id}
                                    exhibition={exhibition}
                                    index={index}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <ContactCTA />
        </>
    );
}
