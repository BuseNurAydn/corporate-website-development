"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Button from "../ui/Button";

interface ServiceItem {
  number: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

const items: ServiceItem[] = [
  {
    number: "01",
    title: "MODERN TEKNOLOJİ YAPI TAŞLARI",
    description:
      "En güncel yazılım mimarileri ve yüksek performanslı bulut altyapıları ile iş süreçlerinizi geleceğe taşıyoruz.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
    tags: ["Cloud Native", "High Performance", "Security"],
  },
  {
    number: "02",
    title: "KULLANICI ODAKLI TASARIM",
    description:
      "Hedef kitlenizin davranışlarını analiz ederek, hem estetik hem de dönüşüm oranı yüksek sezgisel arayüzler tasarlıyoruz.",
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=1200&auto=format&fit=crop",
    tags: ["UI/UX Design", "Prototyping", "User Research"],
  },
  {
    number: "03",
    title: "ÖLÇEKLENEBİLİR ÇÖZÜMLER",
    description:
      "Büyüyen verinizi ve kullanıcı sayınızı sorunsuz yönetecek, esnek ve sürdürülebilir sistemler inşa ediyoruz.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    tags: ["Scalability", "Microservices", "Big Data"],
  },
];

export default function WhyNoveraSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = sectionRef.current.offsetHeight;
      const viewportHeight = window.innerHeight;

      const totalScrollableDistance = sectionHeight - viewportHeight;
      if (totalScrollableDistance <= 0) return;

      const progress = Math.min(
        Math.max(-rect.top / totalScrollableDistance, 0),
        1
      );

      const index = Math.min(
        Math.floor(progress * items.length),
        items.length - 1
      );

      setActiveIndex(index);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[300vh] bg-[#0b1020] text-white"
    >
      {/* Arka Plan Grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="pointer-events-none absolute right-[-10%] top-[20%] h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-[130px]" />

      {/* Sticky Alan: İçerik kaydırma boyunca ekranda kalır */}
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-8 py-12">

          {/* Bütün İçeriği Kapsayan Genel Animasyon*/}
          <div
            className={`transition-all duration-600 ease-out ${
              visible
                ? "translate-y-0 opacity-100 blur-none"
                : "translate-y-16 opacity-0 blur-sm"
            }`}
          >
            {/* Section Başlığı */}
            <div className="mb-10 text-center">
              <div className="flex flex-col items-center justify-center mb-4">
                 <h2 className="text-sm font-semibold tracking-widest uppercase text-orange-500">
                    Neden Gryvax ?
                 </h2>
                 <div className="mt-2 mx-auto h-1 w-12 bg-orange-500 rounded-full" />
              </div>

              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Dijital dünyada
                <span className="text-white/40"> farklı düşünmek.</span>
              </h2>
            </div>

            {/* İçerik ve Görsel Grid Yapısı */}
            <div className="grid items-center gap-12 lg:grid-cols-12">
              
              {/* Sol Taraf: Metinler */}
              <div className="relative min-h-[280px] lg:col-span-7">
                {items.map((item, index) => (
                  <div
                    key={item.number}
                    className={`transition-all duration-700 ease-in-out ${
                      activeIndex === index
                        ? "pointer-events-auto relative opacity-100 translate-x-0"
                        : "pointer-events-none absolute inset-0 opacity-0 -translate-x-10"
                    }`}
                  >
                    <div className="flex items-baseline gap-4 mb-3">
                      <span className="text-4xl lg:text-5xl font-extrabold text-orange-500 tracking-tighter">
                        {item.number}
                      </span>
                      <span className="text-xs uppercase tracking-widest text-white/40">
                        / 0{items.length}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold sm:text-2xl lg:text-3xl text-white"> 
                      {item.title} 
                    </h3>

                    <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-white/70">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/80 border border-white/10"
                        >
                          <CheckCircle2 size={12} className="text-orange-500" />
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6">
                      <div className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-orange-400">
                        <span>Detayları İnceleyin</span>
                        <Button
                          variant="circle-icon"
                          href="/hakkimizda"
                          icon={<ArrowUpRight size={18} />}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Sağ Taraf: Resimler ve İlerleme Göstergesi */}
              <div className="relative hidden lg:col-span-5 lg:block">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-sm shadow-2xl">
                  {items.map((item, index) => (
                    <div
                      key={item.number}
                      className={`absolute inset-2 overflow-hidden rounded-xl transition-all duration-700 ease-in-out ${
                        activeIndex === index
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-95"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1020]/80 via-transparent to-transparent" />
                    </div>
                  ))}
                </div>

                {/* Progress Çubukları */}
                <div className="mt-6 flex items-center justify-between px-2">
                  <div className="flex gap-2">
                    {items.map((_, index) => (
                      <div
                        key={index}
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          activeIndex === index
                            ? "w-8 bg-orange-500"
                            : "w-2 bg-white/20"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-white/40">
                    {String(activeIndex + 1).padStart(2, "0")} / 0{items.length}
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}