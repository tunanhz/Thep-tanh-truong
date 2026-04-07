"use client";

import React, { useEffect, useRef } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = sectionRef.current?.querySelectorAll(".fade-in");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          <div className="fade-in">
            <div className="about-images">
              <img
                src="/asert/ve-chung-toi/image.png"
                alt={t("about.image_alt")}
                className="about-image-main"
              />
              <div className="about-stats-overlay">
                <div className="stat-badge">
                  <div className="stat-number">500+</div>
                  <div className="stat-label">{t("about.stat.products")}</div>
                </div>
                <div className="stat-badge">
                  <div className="stat-number">1,000+</div>
                  <div className="stat-label">{t("about.stat.customers")}</div>
                </div>
                <div className="stat-badge">
                  <div className="stat-number">10+</div>
                  <div className="stat-label">{t("about.stat.years")}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="about-content fade-in">
            <h2>{t("about.title")}</h2>
            <h3>{t("about.heading")}</h3>
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
            <p>{t("about.p3")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
