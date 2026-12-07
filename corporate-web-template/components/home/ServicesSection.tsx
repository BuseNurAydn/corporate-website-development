
"use client";
import Button from "../ui/Button";
import { useEffect, useRef, useState } from "react";
import { Code2, Palette, Settings2, Sparkles, ArrowUpRight, ChevronLeft, ChevronRight, } from "lucide-react";
import Image from "next/image";
const services = [
    {
        number: "01",
        title: "Lorem 1",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae sem at neque consequat tincidunt.",
        icon: Code2,
        image:"/images/services/service-1.jpg"
    },
    {
        number: "02",
        title: "Lorem 2",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae sem at neque consequat tincidunt.",
        icon: Palette,
          image:"/images/services/service-1.jpg"
    },
    {
        number: "03",
        title: "Lorem 3",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae sem at neque consequat tincidunt.",
        icon: Settings2,
         image:"/images/services/service-1.jpg"
    },
    {
        number: "04",
        title: "Lorem 4",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae sem at neque consequat tincidunt.",
        icon: Sparkles,
       image:"/images/services/service-1.jpg"
    },
    {
        number: "05",
        title: "Lorem 5",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae sem at neque consequat tincidunt.",
        icon: Code2,
       image:"/images/services/service-1.jpg"
    },
    {
        number: "06",
        title: "Lorem 6",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae sem at neque consequat tincidunt.",
        icon: Palette,
         image:"/images/services/service-1.jpg"
    },
];

export default function ServicesSection() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const maxIndex = Math.max(services.length - 4, 0);
    const [isVisible, setIsVisible] = useState(false);

    const headerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!headerRef.current) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.25,
            }
        );

        observer.observe(headerRef.current);

        return () => observer.disconnect();
    }, []);

    const nextSlide = () => {
        setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
    };

    const canGoPrev = currentIndex > 0;
    const canGoNext = currentIndex < maxIndex;

    return (
        <section className="bg-white py-8 ">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="relative flex flex-col items-center justify-center py-16 text-center">
                    {/* Arka planda dev ve silik başlık efekti */}
                    <span className="absolute text-6xl sm:text-8xl font-black text-gray-100 tracking-widest select-none uppercase">
                        Gryvax
                    </span>

                    <div className="relative z-10">
                        <span className="text-xs font-medium uppercase tracking-[0.4em] text-orange-500 mb-2 block">
                            Nasıl Çalışıyoruz?
                        </span>
                        <h2 className="text-3xl font-semibold tracking-tight sm:text-2xl lg:text-4xl ">
                            Süreçler
                        </h2>
                        <div className="mt-2 mx-auto h-1 w-20 bg-orange-500 rounded-full" />
                    </div>
                </div>
                {/* ========================= ÜST BAŞLIK ========================= */}
                <div ref={headerRef} className="grid gap-8 lg:grid-cols-2 lg:items-end">

                    <div className={`transition-all duration-1000 ease-out
                        ${isVisible
                            ? "translate-x-0 opacity-100"
                            : "-translate-x-20 opacity-0"
                        }
                       `}
                    >
                        <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
                        > Dijital dünyada,
                            <br />
                            <span className="text-amber-600">fark yaratan çözümler</span>
                        </h2>
                    </div>

                    {/* SAĞ TARAF - P */}
                    <div className={`lg:pb-2 transition-all duration-1000 ease-out delay-300
                           ${isVisible
                            ? "translate-x-0 opacity-100"
                            : "translate-x-20 opacity-0"
                        }
                     `}
                    >
                        <p className="max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse potenti. Integer vitae sem at neque consequat tincidunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse potenti. Integer vitae sem at neque consequat
                            tincidunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse potenti. Integer vitae sem at neque consequat tincidunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse potenti. Integer vitae sem at neque consequat
                            tincidunt.
                        </p>
                    </div>
                </div>

                {/* ========================= SLIDER ========================= */}
                <div className="mt-16">
                {/* Kartların görünen alanı */}

<div className="overflow-hidden">
    <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${currentIndex * 25}%)` }}>

        {services.map((service, index) => {
            return (
                <div key={service.number} className="w-1/4 shrink-0 px-2">
                    <div className="group relative min-h-[300px] flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-slate-50 hover:bg-orange-50 p-6 hover:border-orange-300 hover:shadow-xl cursor-pointer">
                        
                        {/* Üst Kısım: Numara ve Resim */}
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-orange-500">
                                    {service.number}
                                </span>
                            </div>

                            {/* Resim Alanı */}
                            {service.image && (
                                <div className="relative w-full h-36 mb-4 overflow-hidden ">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                            )}
                        </div>

                        {/* Alt Kısım: Başlık ve Açıklama */}
                        <div className="relative z-10">
                            <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                                {service.title}
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-slate-500">
                                {service.description}
                            </p>
                        </div>

                        {/* Arka Plandaki Büyük Numara Efekti */}
                        <span className="pointer-events-none absolute -bottom-6 -right-3 text-[120px] font-bold leading-none text-slate-200/70 transition-all duration-500 group-hover:text-slate-200">
                            {index + 1}
                        </span>
                    </div>
                </div>
            );
        })}
    </div>
</div>

                    {/* ========================= ALT KONTROLLER ========================= */}
                    <div className="mt-8 flex items-center justify-between">

                        {/* Pozisyon göstergeleri */}
                        <div className="flex items-center gap-2">
                            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                                <span
                                    key={index}
                                    className={` h-1.5 rounded-full transition-all duration-500
                                ${index === currentIndex
                                            ? "w-8 bg-orange-500"
                                            : "w-2 bg-slate-200"
                                        }
                  `}
                                />
                            ))}
                        </div>
                        {/* ===================== OKLAR  ===================== */}
                        <div className="flex items-center gap-3">

                            <button
                                type="button"
                                onClick={prevSlide}
                                disabled={!canGoPrev}
                                aria-label="Önceki hizmetler"
                                className="flex h-12 w-12 items-center justify-center rounded-full border bg-white
                  text-slate-700 transition-all duration-300 hover:border-orange-400 hover:bg-orange-50 hover:text-orange-500 disabled:cursor-not-allowed disabled:opacity-30  cursor-pointer disabled:hover:border-slate-200 disabled:hover:bg-white disabled:hover:text-slate-700"
                            > <ChevronLeft size={20} />
                            </button>

                            <button type="button" onClick={nextSlide}  disabled={!canGoNext} aria-label="Sonraki hizmetler" className=" flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-all duration-300 hover:border-orange-400 hover:bg-orange-50 hover:text-orange-500 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-slate-200 disabled:hover:bg-white disabled:hover:text-slate-700 cursor-pointer "
                            > <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}


