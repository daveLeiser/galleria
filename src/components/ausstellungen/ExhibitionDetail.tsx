"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Exhibition } from "@/data/exhibitions";
import {
    Calendar,
    ArrowLeft,
    ArrowRight,
    X,
    ChevronLeft,
    ChevronRight,
    Maximize2,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { ContactCTA } from "@/components/home/ContactCTA";
import { MaskedReveal, GoldHairline } from "@/components/ui/EditorialMotion";

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

interface AdjacentExhibition {
    id: string;
    title: string;
    dateFrom: string;
    dateTo: string;
}

interface ExhibitionDetailProps {
    exhibition: Exhibition;
    prevExhibition?: AdjacentExhibition | null;
    nextExhibition?: AdjacentExhibition | null;
}

export function ExhibitionDetail({
    exhibition,
    prevExhibition = null,
    nextExhibition = null,
}: ExhibitionDetailProps) {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState<number>(0);
    const touchStartX = useRef<number | null>(null);

    const coverUrl = exhibition.image || "/images/exhibition.png";
    const galleryImages = useMemo(() => exhibition.gallery ?? [], [exhibition.gallery]);

    // Unified Lightbox list: Cover first (deduped if already in gallery), then all gallery works
    const lightboxImages = useMemo(() => {
        const list = [coverUrl];
        for (const img of galleryImages) {
            if (img !== coverUrl) {
                list.push(img);
            }
        }
        return list;
    }, [coverUrl, galleryImages]);

    const openLightboxForSrc = (src: string) => {
        const idx = lightboxImages.indexOf(src);
        setLightboxIndex(idx >= 0 ? idx : 0);
        setLightboxOpen(true);
    };

    const closeLightbox = useCallback(() => {
        setLightboxOpen(false);
    }, []);

    const showPrev = useCallback(() => {
        setLightboxIndex(
            (i) => (i - 1 + lightboxImages.length) % lightboxImages.length
        );
    }, [lightboxImages.length]);

    const showNext = useCallback(() => {
        setLightboxIndex((i) => (i + 1) % lightboxImages.length);
    }, [lightboxImages.length]);

    // Keyboard navigation + Body scroll lock while Lightbox is open
    useEffect(() => {
        if (!lightboxOpen) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") showPrev();
            else if (e.key === "ArrowRight") showNext();
            else if (e.key === "Escape") closeLightbox();
        };
        window.addEventListener("keydown", handleKey);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", handleKey);
        };
    }, [lightboxOpen, showPrev, showNext, closeLightbox]);

    // Native touch swipe navigation for iPhone / iPad
    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartX.current === null || lightboxImages.length <= 1) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        touchStartX.current = null;

        if (Math.abs(delta) > 45) {
            if (delta < 0) showNext();
            else showPrev();
        }
    };

    const currentImage = lightboxImages[lightboxIndex] ?? coverUrl;

    return (
        <>
            {/* Editorial Catalog Header (seamless behind transparent Header) */}
            <section className="relative -mt-[104px] pt-36 sm:pt-44 pb-14 sm:pb-20 bg-cream overflow-hidden">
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
                    <div className="max-w-4xl">
                        {/* Back Link */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: LUXURY_EASE }}
                            className="mb-8 sm:mb-10"
                        >
                            <Link
                                href="/ausstellungen"
                                className="group inline-flex items-center gap-2 text-warm-gray hover:text-gold transition-colors text-xs uppercase tracking-[0.22em]"
                                style={{ fontFamily: "var(--font-josefin)" }}
                            >
                                <ArrowLeft
                                    size={15}
                                    className="group-hover:-translate-x-1 transition-transform duration-300"
                                />
                                Zurück zu allen Ausstellungen
                            </Link>
                        </motion.div>

                        {/* Date & Archive Tag */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.08, ease: LUXURY_EASE }}
                            className="flex flex-wrap items-center gap-3 text-gold mb-4"
                        >
                            <span
                                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em]"
                                style={{ fontFamily: "var(--font-josefin)" }}
                            >
                                <Calendar size={14} />
                                {exhibition.dateFrom} – {exhibition.dateTo}
                            </span>
                            <span className="w-5 h-[1px] bg-gold/40" />
                            <span
                                className="text-[0.7rem] uppercase tracking-[0.22em] text-warm-gray"
                                style={{ fontFamily: "var(--font-josefin)" }}
                            >
                                {exhibition.past ? "Ausstellungsarchiv" : "Aktuelle Ausstellung"}
                            </span>
                        </motion.div>

                        {/* Title */}
                        <MaskedReveal delay={0.12}>
                            <h1
                                className="text-charcoal mb-6"
                                style={{ fontFamily: "var(--font-playfair)" }}
                            >
                                {exhibition.title}
                            </h1>
                        </MaskedReveal>

                        <GoldHairline className="w-24 mb-7" delay={0.2} />

                        {/* Intro Description */}
                        <motion.p
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.85, delay: 0.22, ease: LUXURY_EASE }}
                            className="text-warm-gray max-w-3xl leading-relaxed"
                            style={{
                                fontFamily: "var(--font-cormorant)",
                                fontSize: "clamp(1.15rem, 1.9vw, 1.38rem)",
                                lineHeight: 1.8,
                            }}
                        >
                            {exhibition.description}
                        </motion.p>
                    </div>
                </div>
            </section>

            {/* Passepartout-Mounted Cover Artwork */}
            <section className="relative bg-paper py-14 sm:py-20 border-t border-gold/15">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.85, ease: LUXURY_EASE }}
                        className="max-w-5xl mx-auto will-change-transform"
                    >
                        <button
                            type="button"
                            onClick={() => openLightboxForSrc(coverUrl)}
                            className="group block w-full text-left bg-cream p-3.5 sm:p-6 border border-gold/25 shadow-[0_20px_60px_rgba(44,44,44,0.08)] hover:border-gold/55 transition-colors duration-300 cursor-pointer"
                            aria-label={`${exhibition.title} – Titelbild vergrössern`}
                        >
                            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-charcoal/5 ring-1 ring-charcoal/10">
                                <Image
                                    src={coverUrl}
                                    alt={exhibition.title}
                                    fill
                                    priority
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                    sizes="(max-width: 1024px) 92vw, 960px"
                                />
                                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-300" />
                                <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-cream/90 backdrop-blur-sm border border-gold/30 p-2 text-charcoal opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <Maximize2 size={15} className="text-gold" />
                                </div>
                            </div>
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Curatorial Long Description (High-Contrast Luminous Cream on Charcoal) */}
            {exhibition.longDescription && (
                <section className="relative bg-charcoal py-20 md:py-28 overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

                    <div className="container relative z-10">
                        <div className="max-w-3xl mx-auto text-center">
                            <motion.span
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={{ duration: 0.7, ease: LUXURY_EASE }}
                                className="text-nav text-gold-light mb-4 block tracking-[0.3em]"
                                style={{ fontSize: "0.75rem" }}
                            >
                                Über die Ausstellung
                            </motion.span>

                            <GoldHairline origin="center" className="w-20 mx-auto mb-8" />

                            <motion.p
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                                className="leading-relaxed"
                                style={{
                                    fontFamily: "var(--font-cormorant)",
                                    fontSize: "clamp(1.18rem, 2vw, 1.42rem)",
                                    lineHeight: 1.85,
                                    color: "rgba(250, 248, 245, 0.92)",
                                }}
                            >
                                {exhibition.longDescription}
                            </motion.p>
                        </div>
                    </div>
                </section>
            )}

            {/* Museum Gallery Grid */}
            {galleryImages.length > 0 && (
                <section className="relative bg-cream py-20 md:py-28">
                    <div className="container">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 md:mb-16">
                            <div>
                                <motion.span
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.4 }}
                                    transition={{ duration: 0.7, ease: LUXURY_EASE }}
                                    className="text-nav text-gold mb-3 block tracking-[0.3em]"
                                    style={{ fontSize: "0.75rem" }}
                                >
                                    Einblicke
                                </motion.span>
                                <MaskedReveal>
                                    <h2
                                        className="text-charcoal"
                                        style={{ fontFamily: "var(--font-playfair)" }}
                                    >
                                        Galerie
                                    </h2>
                                </MaskedReveal>
                                <GoldHairline className="w-20 mt-4" />
                            </div>

                            <p
                                className="text-xs uppercase tracking-[0.22em] text-warm-gray"
                                style={{ fontFamily: "var(--font-josefin)" }}
                            >
                                {galleryImages.length}{" "}
                                {galleryImages.length === 1 ? "Aufnahme" : "Aufnahmen"} · Zum
                                Vergrössern antippen
                            </p>
                        </div>

                        {/* Smooth row-staggered Passepartout Grid (zero transition-all conflict!) */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                            {galleryImages.map((image, index) => (
                                <motion.div
                                    key={`${image}-${index}`}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.14 }}
                                    transition={{
                                        duration: 0.68,
                                        delay: (index % 3) * 0.06,
                                        ease: LUXURY_EASE,
                                    }}
                                    className="will-change-transform"
                                >
                                    <button
                                        type="button"
                                        onClick={() => openLightboxForSrc(image)}
                                        className="group block w-full bg-paper p-3 border border-gold/20 shadow-[0_8px_28px_rgba(44,44,44,0.05)] hover:-translate-y-1 hover:border-gold/55 hover:shadow-[0_16px_40px_rgba(44,44,44,0.10)] transition-[transform,border-color,box-shadow] duration-300 ease-out cursor-pointer"
                                        aria-label={`${exhibition.title} – Bild ${index + 1} vergrössern`}
                                    >
                                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal/5 ring-1 ring-charcoal/10">
                                            <Image
                                                src={image}
                                                alt={`${exhibition.title} - Bild ${index + 1}`}
                                                fill
                                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                                            />
                                            <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/12 transition-colors duration-300" />
                                            <div className="absolute bottom-2.5 right-2.5 bg-cream/90 backdrop-blur-sm border border-gold/30 p-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                <Maximize2 size={13} className="text-gold" />
                                            </div>
                                        </div>
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Previous / Next Exhibition Navigation */}
            {(prevExhibition || nextExhibition) && (
                <nav
                    aria-label="Weitere Ausstellungen"
                    className="bg-cream border-t border-gold/20 py-14 sm:py-16"
                >
                    <div className="container">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                            {/* Previous */}
                            <div>
                                {prevExhibition && (
                                    <Link
                                        href={`/ausstellungen/${prevExhibition.id}`}
                                        className="group block p-6 bg-paper/70 hover:bg-paper border border-gold/20 hover:border-gold/50 transition-colors duration-300"
                                    >
                                        <span
                                            className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.22em] text-gold mb-2"
                                            style={{ fontFamily: "var(--font-josefin)" }}
                                        >
                                            <ArrowLeft
                                                size={14}
                                                className="group-hover:-translate-x-1 transition-transform duration-300"
                                            />
                                            Vorherige Ausstellung
                                        </span>
                                        <span
                                            className="block text-xl text-charcoal group-hover:text-gold transition-colors duration-300"
                                            style={{ fontFamily: "var(--font-playfair)" }}
                                        >
                                            {prevExhibition.title}
                                        </span>
                                        <span
                                            className="block text-xs text-warm-gray mt-1"
                                            style={{ fontFamily: "var(--font-josefin)" }}
                                        >
                                            {prevExhibition.dateFrom} – {prevExhibition.dateTo}
                                        </span>
                                    </Link>
                                )}
                            </div>

                            {/* Next */}
                            <div>
                                {nextExhibition && (
                                    <Link
                                        href={`/ausstellungen/${nextExhibition.id}`}
                                        className="group block p-6 bg-paper/70 hover:bg-paper border border-gold/20 hover:border-gold/50 transition-colors duration-300 sm:text-right"
                                    >
                                        <span
                                            className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.22em] text-gold mb-2 sm:justify-end"
                                            style={{ fontFamily: "var(--font-josefin)" }}
                                        >
                                            Nächste Ausstellung
                                            <ArrowRight
                                                size={14}
                                                className="group-hover:translate-x-1 transition-transform duration-300"
                                            />
                                        </span>
                                        <span
                                            className="block text-xl text-charcoal group-hover:text-gold transition-colors duration-300"
                                            style={{ fontFamily: "var(--font-playfair)" }}
                                        >
                                            {nextExhibition.title}
                                        </span>
                                        <span
                                            className="block text-xs text-warm-gray mt-1"
                                            style={{ fontFamily: "var(--font-josefin)" }}
                                        >
                                            {nextExhibition.dateFrom} – {nextExhibition.dateTo}
                                        </span>
                                    </Link>
                                )}
                            </div>
                        </div>

                        <div className="text-center mt-10">
                            <Link
                                href="/ausstellungen"
                                className="btn btn-ghost inline-flex items-center"
                            >
                                Alle Ausstellungen ansehen
                            </Link>
                        </div>
                    </div>
                </nav>
            )}

            <ContactCTA />

            {/* Museum Lightbox (z-[80] safely above Header & AnnouncementBanner, with Touch Swipe & Scroll Lock) */}
            <AnimatePresence>
                {lightboxOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 bg-charcoal/96 backdrop-blur-md z-[80] flex items-center justify-center p-4 sm:p-8"
                        onClick={closeLightbox}
                        onTouchStart={handleTouchStart}
                        onTouchEnd={handleTouchEnd}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${exhibition.title} – Bildansicht`}
                    >
                        {/* Close Button */}
                        <button
                            type="button"
                            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-cream/85 hover:text-gold-light transition-colors z-20 p-2.5 bg-charcoal/70 border border-gold/25"
                            onClick={closeLightbox}
                            aria-label="Schliessen"
                        >
                            <X size={24} />
                        </button>

                        {/* Prev Button */}
                        {lightboxImages.length > 1 && (
                            <button
                                type="button"
                                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 text-cream/85 hover:text-gold-light transition-colors z-20 bg-charcoal/70 border border-gold/25 p-2.5 sm:p-3"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    showPrev();
                                }}
                                aria-label="Vorheriges Bild"
                            >
                                <ChevronLeft size={28} />
                            </button>
                        )}

                        {/* Next Button */}
                        {lightboxImages.length > 1 && (
                            <button
                                type="button"
                                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 text-cream/85 hover:text-gold-light transition-colors z-20 bg-charcoal/70 border border-gold/25 p-2.5 sm:p-3"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    showNext();
                                }}
                                aria-label="Nächstes Bild"
                            >
                                <ChevronRight size={28} />
                            </button>
                        )}

                        {/* Image Stage */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentImage}
                                initial={{ opacity: 0, scale: 0.97 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.97 }}
                                transition={{ duration: 0.25, ease: LUXURY_EASE }}
                                className="relative max-w-6xl max-h-[82vh] w-full h-full"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <Image
                                    src={currentImage}
                                    alt={`${exhibition.title} – Bild ${lightboxIndex + 1} von ${lightboxImages.length}`}
                                    fill
                                    className="object-contain"
                                    sizes="95vw"
                                />
                            </motion.div>
                        </AnimatePresence>

                        {/* Counter & Mobile Swipe Hint */}
                        {lightboxImages.length > 1 && (
                            <div
                                className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-3 text-xs uppercase tracking-[0.25em] z-20"
                                style={{
                                    fontFamily: "var(--font-josefin)",
                                    color: "rgba(250, 248, 245, 0.78)",
                                }}
                            >
                                <span className="text-gold-light">
                                    {String(lightboxIndex + 1).padStart(2, "0")}
                                </span>
                                <span>/</span>
                                <span>{String(lightboxImages.length).padStart(2, "0")}</span>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
