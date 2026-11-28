"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedHamburger } from "../ui/AnimatedHamburger";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/dienstleistungen", label: "Dienstleistungen" },
    { href: "/ausstellungen", label: "Ausstellungen" },
    { href: "/erfolgsstories", label: "Erfolgsstories" },
    { href: "/ueber-uns", label: "Über Uns" },
    { href: "/#oeffnungszeiten", label: "Öffnungszeiten" },
];

export function Header() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const headerRef = useRef<HTMLElement>(null);
    const prevPathnameRef = useRef(pathname);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToElementById = useCallback((id: string) => {
        const element = document.getElementById(id);
        if (!element) return false;

        const headerHeight = headerRef.current?.offsetHeight ?? 84;
        const targetY = Math.max(
            0,
            element.getBoundingClientRect().top + window.scrollY - headerHeight + 4
        );
        window.scrollTo({ top: targetY, behavior: "smooth" });
        return true;
    }, []);

    // Reliable iOS Safari scroll reset on route changes + cross-page hash scrolling
    useEffect(() => {
        if (prevPathnameRef.current === pathname) return;
        prevPathnameRef.current = pathname;

        const hash = window.location.hash.replace(/^#/, "");
        if (hash) {
            // Wait briefly for the new page layout to settle before scrolling to the anchor
            const rafId = requestAnimationFrame(() => {
                if (!scrollToElementById(hash)) {
                    setTimeout(() => scrollToElementById(hash), 120);
                }
            });
            return () => cancelAnimationFrame(rafId);
        }

        // Force instant scroll-to-top overriding html { scroll-behavior: smooth } on iOS Safari
        const scrollTopInstant = () => {
            window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;
        };
        scrollTopInstant();
        const rafId = requestAnimationFrame(scrollTopInstant);
        return () => cancelAnimationFrame(rafId);
    }, [pathname, scrollToElementById]);

    const handleNavClick = (
        e: React.MouseEvent<HTMLAnchorElement>,
        href: string,
        closeMobileMenu = false
    ) => {
        if (closeMobileMenu) {
            setIsMobileMenuOpen(false);
        }

        const isHashLink = href.startsWith("/#") || href.startsWith("#");
        if (isHashLink) {
            const [targetPath, id] = href.split("#");
            const isSamePage =
                href.startsWith("#") ||
                targetPath === "" ||
                targetPath === pathname ||
                (targetPath === "/" && pathname === "/");

            if (isSamePage && id) {
                const element = document.getElementById(id);
                if (element) {
                    // Prevent Next.js Link from competing with our smooth scroll on iOS Safari
                    e.preventDefault();
                    window.history.replaceState(null, "", `${pathname}#${id}`);
                    requestAnimationFrame(() => {
                        scrollToElementById(id);
                    });
                }
            }
            return;
        }

        // Clicking the currently active route scrolls cleanly back to top
        if (href === pathname) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <div className="sticky top-0 z-50">
            {/* Main Header */}
            <header
                ref={headerRef}
                className={`transition-all duration-500 ${
                    isScrolled || isMobileMenuOpen
                        ? "bg-cream/95 backdrop-blur-md shadow-md py-3"
                        : "bg-transparent py-6"
                }`}
            >
                <div className="container flex items-center justify-between">
                    {/* Logo */}
                    <Link
                        href="/"
                        onClick={(e) => handleNavClick(e, "/", true)}
                        className="group touch-manipulation"
                    >
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="flex flex-col"
                        >
                            <span
                                className="text-2xl md:text-3xl tracking-wide"
                                style={{ fontFamily: "var(--font-playfair)", fontWeight: 500 }}
                            >
                                <span className="text-gradient-gold">Galleria</span>{" "}
                                <span className="text-charcoal">Flury</span>
                            </span>
                            <span
                                className="text-xs tracking-[0.3em] text-warm-gray uppercase mt-1 whitespace-nowrap"
                                style={{ fontFamily: "var(--font-josefin)" }}
                            >
                                Kunst • Bilder • Rahmen
                            </span>
                        </motion.div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-4 xl:gap-8">
                        {navLinks.map((link, index) => (
                            <motion.div
                                key={link.href}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                            >
                                <Link
                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href)}
                                    className="text-nav gold-underline text-charcoal hover:text-gold transition-colors whitespace-nowrap"
                                >
                                    {link.label}
                                </Link>
                            </motion.div>
                        ))}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: 0.5 }}
                        >
                            <Link
                                href="#kontakt"
                                className="btn btn-primary"
                                onClick={(e) => handleNavClick(e, "#kontakt")}
                            >
                                Kontakt
                            </Link>
                        </motion.div>
                    </nav>

                    {/* Mobile Menu Button */}
                    <AnimatedHamburger
                        isOpen={isMobileMenuOpen}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="lg:hidden hover:opacity-80 transition-opacity touch-manipulation"
                    />
                </div>
            </header>

            {/* Mobile Menu — absolute overlay below Header so opening/closing NEVER shifts
                page scroll coordinates on iOS Safari! */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:hidden absolute top-full left-0 right-0 bg-cream/98 backdrop-blur-md border-b border-gold/20 shadow-lg"
                    >
                        <div className="py-6">
                            <nav className="container flex flex-col gap-3">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className="text-nav text-base text-charcoal active:text-gold transition-colors block py-2.5 touch-manipulation"
                                        onClick={(e) => handleNavClick(e, link.href, true)}
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                                <div className="pt-3 pb-1">
                                    <Link
                                        href="#kontakt"
                                        className="btn btn-primary w-full touch-manipulation"
                                        onClick={(e) => handleNavClick(e, "#kontakt", true)}
                                    >
                                        Kontakt
                                    </Link>
                                </div>
                            </nav>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
