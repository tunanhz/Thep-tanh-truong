"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { useLanguage } from "@/i18n/LanguageContext";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function HeroSection() {
  const { t } = useLanguage();

  const slides = [
    {
      title: t("hero.slide1.title"),
      description: t("hero.slide1.desc"),
      gradient: "linear-gradient(135deg, #0f2b3d 0%, #1a5276 40%, #1a6fa0 100%)",
    },
    {
      title: t("hero.slide2.title"),
      description: t("hero.slide2.desc"),
      gradient: "linear-gradient(135deg, #1b2838 0%, #2c3e50 40%, #34495e 100%)",
    },
    {
      title: t("hero.slide3.title"),
      description: t("hero.slide3.desc"),
      gradient: "linear-gradient(135deg, #0d2137 0%, #1a3a5c 40%, #2471a3 100%)",
    },
  ];

  return (
    <section className="hero-section" id="home">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        className="hero-swiper"
        style={{ width: "100%", height: "100%" }}
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div className="hero-slide" style={{ background: slide.gradient }}>
              {/* Decorative elements */}
              <div className="hero-decoration">
                <div className="hero-deco-circle hero-deco-1" />
                <div className="hero-deco-circle hero-deco-2" />
                <div className="hero-deco-line hero-deco-3" />
                <div className="hero-deco-line hero-deco-4" />
              </div>
              <div className="hero-content">
                <h2>{slide.title}</h2>
                <p>{slide.description}</p>
                <a href="#contact" className="hero-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  {t("hero.cta")}
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
