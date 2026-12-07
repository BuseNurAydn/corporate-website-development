"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const navigationItems = [
    {
        label: "Hakkımızda",
        href: "/hakkimizda",
    },
    {
        label: "Hizmetler",
        href: "/hizmetler",
    },
    {
        label: "Projeler",
        href: "/projeler",
    },
    {
        label: "Blog",
        href: "/blog",
    },
    {
        label: "İletişim",
        href: "/iletisim",
    },
];

export default function Navbar() {
    const pathname = usePathname();

    const isHomePage = pathname === "/";

    return (
        <header
            className={`absolute inset-x-0 top-0 z-50 w-full border-b ${isHomePage
                    ? "border-white/20 bg-black/10 text-white backdrop-blur-[2px]"
                    : "border-slate-200 bg-white text-slate-900"
                }`}
        >
            <Container>
                <nav className="flex h-20 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <img
                            src="/images/logo.png"
                            alt="Gryvax"
                            className="h-16 w-auto"
                        />
                    </Link>

                    {/* Menü */}
                    <div className="hidden items-center gap-8 md:flex">
                        {navigationItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`text-base font-semibold transition-colors  ${isHomePage
                                        ? "text-white hover:text-white"
                                        : "text-slate-600 hover:text-slate-900"
                                    }`}
                            >
                                {item.label}
                            </Link>
                        ))}

                    </div>

                    {/* Mobil menü */}
                    <button
                        type="button"
                        aria-label="Menüyü aç"
                        className={`rounded-md p-2 md:hidden ${isHomePage ? "text-white" : "text-slate-900"
                            }`}
                    >
                        ☰
                    </button>
                </nav>
            </Container>
        </header>
    );
}