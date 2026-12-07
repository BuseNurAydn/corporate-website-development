"use client";

import Button from "../ui/Button";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const projects = [
    {
        number: "01",
        title: "Novera Commerce",
        category: "E-Commerce Platform",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae sem at neque consequat tincidunt.",
        image:
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85",
    },
    {
        number: "02",
        title: "Digital Experience",
        category: "Web Design & Development",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae sem at neque consequat tincidunt.",
        image:
            "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1400&q=85",
    },
    {
        number: "03",
        title: "Smart Platform",
        category: "Custom Software",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae sem at neque consequat tincidunt.",
        image:
            "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85",
    },
];

export default function ProjectsSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const [visibleItems, setVisibleItems] = useState<number[]>([]);

    useEffect(() => {
        if (!sectionRef.current) return;

        const elements =
            sectionRef.current.querySelectorAll("[data-project]");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = Number(
                            entry.target.getAttribute("data-project")
                        );

                        setVisibleItems((prev) =>
                            prev.includes(index) ? prev : [...prev, index]
                        );
                    }
                });
            },
            {
                threshold: 0.25,
            }
        );

        elements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative overflow-hidden bg-slate-50/50 py-16 lg:py-24"
        >
           
            {/* 2. Hareketli Turuncu Aura Işığı */}
            <div className="pointer-events-none absolute -top-20 -left-20 h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-[140px] animate-pulse duration-[8000ms]" />

            {/* 3. Hareketli Lacivert Aura Işığı */}
            <div className="pointer-events-none absolute top-1/2 -right-32 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-blue-600/10 blur-[160px] animate-pulse duration-[10000ms]" />

            {/* 4. Alt Kısım Vurgu Işığı */}
            <div className="pointer-events-none absolute -bottom-32 left-1/3 h-[450px] w-[450px] rounded-full bg-orange-400/10 blur-[130px]" />

            {/* --- CONTENT CONTAINER --- */}
            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
                {/* Top Section Badge */}
                <div className="relative flex flex-col items-center justify-center py-8 text-center">
                    <span className="absolute text-6xl sm:text-8xl font-black text-slate-200/50 tracking-widest select-none uppercase">
                        Projeler
                    </span>

                    <div className="relative z-10">
                        <h2 className="text-3xl font-semibold tracking-tight sm:text-2xl lg:text-4xl text-[#0D1A4C]">
                            Projelerimiz
                        </h2>
                        <div className="mt-2 mx-auto h-1 w-20 bg-orange-500 rounded-full" />
                    </div>
                </div>

                {/* Header */}
                <div className="mb-20 grid gap-8 lg:grid-cols-[1fr_1fr]">
                    <div>
                        <h2 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-[#0D1A4C] sm:text-5xl lg:text-6xl">
                            Fikirleri,
                            <br />
                            <span className="text-slate-400">
                                dijital deneyimlere dönüştürüyoruz.
                            </span>
                        </h2>
                    </div>

                    <p
                        className={`max-w-xl text-sm leading-8 text-slate-600 lg:ml-auto lg:text-lg transition-all duration-1000 ease-out ${
                            visibleItems.length > 0
                                ? "translate-x-0 opacity-100"
                                : "translate-x-20 opacity-0"
                        }`}
                    >
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Integer vitae sem at neque consequat tincidunt. Donec
                        malesuada, lectus at tincidunt consequat.
                    </p>
                </div>

                {/* Projects List */}
                <div className="border-t border-slate-200/80">
                    {projects.map((project, index) => {
                        const isVisible = visibleItems.includes(index);

                        return (
                            <div
                                key={project.number}
                                data-project={index}
                                className={`group relative border-b border-slate-200/80 py-8 transition-all duration-700 lg:py-10 ${
                                    isVisible
                                        ? "translate-y-0 opacity-100"
                                        : "translate-y-12 opacity-0"
                                }`}
                            >
                                {/* Satır Hover Efekti (Glassmorphic Arka Plan) */}
                                <div className="absolute inset-0 -mx-4 rounded-2xl bg-white/40 opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100 group-hover:shadow-lg group-hover:shadow-slate-200/50 sm:-mx-6" />

                                <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[80px_1fr_1fr_60px]">
                                    {/* Number */}
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-medium text-slate-400 transition-colors duration-300 group-hover:text-orange-500">
                                            {project.number}
                                        </span>

                                        <span className="h-px w-5 bg-slate-300 transition-all duration-500 group-hover:w-8 group-hover:bg-orange-500" />
                                    </div>

                                    {/* Title */}
                                    <div>
                                        <h3 className="text-2xl font-semibold capitalize tracking-tight text-[#0D1A4C] transition-all duration-500 group-hover:translate-x-2 sm:text-3xl">
                                            {project.title}
                                        </h3>

                                        <p className="mt-2 text-xs uppercase tracking-[0.15em] text-slate-500">
                                            {project.category}
                                        </p>
                                    </div>

                                    {/* Image + Description */}
                                    <div className="flex items-center gap-6">
                                        <div className="relative hidden h-24 w-40 shrink-0 overflow-hidden rounded-xl border border-slate-200/60 shadow-sm sm:block">
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
                                            />
                                            <div className="absolute inset-0 bg-[#0D1A4C]/10 transition-opacity duration-500 group-hover:opacity-0" />
                                        </div>

                                        <p className="hidden max-w-xs text-sm leading-6 text-slate-500 xl:block">
                                            {project.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Mobile Image */}
                                <div className="relative z-10 mt-6 overflow-hidden rounded-xl sm:hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom Call-To-Action */}
                <div className="mt-12 flex items-center justify-between">
                    <span />

                    <span className="group flex items-center gap-3 text-sm font-semibold text-[#0D1A4C]">
                        Tüm Projeleri İnceleyin
                        <Button
                            variant="circle-icon"
                            href="/projeler"
                            icon={<ArrowUpRight size={18} />}
                        />
                    </span>
                </div>
            </div>
        </section>
    );
}