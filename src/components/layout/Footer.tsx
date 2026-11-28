import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { businessInfo } from "@/config/businessInfo";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative bg-charcoal text-cream pt-16 sm:pt-20 overflow-hidden">
            {/* Fine Top Gold Hairline matching all Charcoal Sections */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

            {/* Main Footer */}
            <div className="pb-14 sm:pb-16">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-start">
                    {/* Brand Column */}
                    <div className="max-w-md">
                        <Link href="/" className="inline-flex flex-col mb-5 group">
                            <span
                                className="text-2xl sm:text-3xl tracking-wide"
                                style={{ fontFamily: "var(--font-playfair)", fontWeight: 500 }}
                            >
                                <span className="text-gold-light">Galleria</span>{" "}
                                <span className="text-cream">Flury</span>
                            </span>
                            <span
                                className="text-[0.68rem] tracking-[0.28em] uppercase mt-1"
                                style={{
                                    fontFamily: "var(--font-josefin)",
                                    color: "rgba(250, 248, 245, 0.65)",
                                }}
                            >
                                Kunst • Bilder • Rahmen
                            </span>
                        </Link>

                        <div className="w-12 h-[1px] bg-gold/40 mb-5" />

                        <p
                            className="leading-relaxed"
                            style={{
                                fontFamily: "var(--font-cormorant)",
                                fontSize: "1.125rem",
                                color: "rgba(250, 248, 245, 0.82)",
                            }}
                        >
                            {businessInfo.description}
                        </p>
                    </div>

                    {/* Contact Column */}
                    <div className="md:justify-self-end">
                        <span
                            className="block text-[0.7rem] uppercase tracking-[0.28em] text-gold-light mb-3"
                            style={{ fontFamily: "var(--font-josefin)" }}
                        >
                            Atelier &amp; Galerie
                        </span>
                        <h4
                            className="text-cream mb-6 text-xl"
                            style={{ fontFamily: "var(--font-playfair)" }}
                        >
                            Kontakt
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3.5">
                                <MapPin size={17} className="text-gold-light shrink-0 mt-1" />
                                <span
                                    className="leading-snug"
                                    style={{
                                        fontFamily: "var(--font-cormorant)",
                                        fontSize: "1.125rem",
                                        color: "rgba(250, 248, 245, 0.86)",
                                    }}
                                >
                                    {businessInfo.address.street}
                                    <br />
                                    {businessInfo.address.postalCode} {businessInfo.address.city}
                                </span>
                            </li>
                            <li className="flex items-center gap-3.5">
                                <Phone size={17} className="text-gold-light shrink-0" />
                                <a
                                    href={businessInfo.contact.phoneHref}
                                    className="hover:text-gold-light transition-colors"
                                    style={{
                                        fontFamily: "var(--font-cormorant)",
                                        fontSize: "1.125rem",
                                        color: "rgba(250, 248, 245, 0.86)",
                                    }}
                                >
                                    {businessInfo.contact.phoneDisplay}
                                </a>
                            </li>
                            <li className="flex items-center gap-3.5">
                                <Mail size={17} className="text-gold-light shrink-0" />
                                <a
                                    href={businessInfo.contact.emailHref}
                                    className="hover:text-gold-light transition-colors"
                                    style={{
                                        fontFamily: "var(--font-cormorant)",
                                        fontSize: "1.125rem",
                                        color: "rgba(250, 248, 245, 0.86)",
                                    }}
                                >
                                    {businessInfo.contact.email}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gold/20 py-6 sm:py-7">
                <div className="container flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p
                        className="text-xs tracking-[0.14em]"
                        style={{
                            fontFamily: "var(--font-josefin)",
                            color: "rgba(250, 248, 245, 0.65)",
                        }}
                    >
                        © {currentYear} Galleria Flury. Alle Rechte vorbehalten.
                    </p>
                    <div className="flex gap-6 text-xs tracking-[0.16em] uppercase">
                        <Link
                            href="/impressum"
                            className="hover:text-gold-light transition-colors"
                            style={{
                                fontFamily: "var(--font-josefin)",
                                color: "rgba(250, 248, 245, 0.65)",
                            }}
                        >
                            Impressum
                        </Link>
                        <Link
                            href="/datenschutz"
                            className="hover:text-gold-light transition-colors"
                            style={{
                                fontFamily: "var(--font-josefin)",
                                color: "rgba(250, 248, 245, 0.65)",
                            }}
                        >
                            Datenschutz
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
