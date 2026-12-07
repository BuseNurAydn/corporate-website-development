"use client";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { ArrowUpRight } from "lucide-react";

export default function HeroSlider() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Hero Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/hero1-video.mp4" type="video/mp4" />
      </video>

      {/* Koyu overlay */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Hero içerik */}
      <div className="relative z-10 flex min-h-screen items-center justify-center">
        <Container>
          <div className="mx-auto max-w-3xl pt-20 text-center text-white">
            <h1 className="animate-[fadeInUp_0.9s_ease-out_forwards] text-2xl font-semibold leading-tight sm:text-xl lg:text-4xl">
              Dijital Dünyada Güçlü Çözümler
            </h1>

            <p className="animate-[fadeInUp_0.9s_ease-out_0.3s_forwards] mx-auto mt-6 max-w-2xl text-base leading-7 text-white/90 sm:text-lg">
              Modern, hızlı ve kullanıcı odaklı dijital deneyimler
              oluşturuyoruz.
            </p>

            <div className=" animate-[fadeInUp_0.9s_ease-out_0.6s_forwards] mt-8 flex justify-center items-center">
              <span className="text-orange-500 font-semibold uppercase text-sm pr-1">Hakkımızda</span>
              <Button
                variant="circle-icon"
                href="/hakkimizda"
                icon={<ArrowUpRight size={18} />}
              />
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}