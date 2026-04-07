"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function ServicesSection() {
  const { t } = useLanguage();

  const services = [
    {
      title: t("services.s1"),
      image: "/asert/service/service1.png",
    },
    {
      title: t("services.s2"),
      image: "/asert/service/service2.png",
    },
    {
      title: t("services.s3"),
      image: "/asert/service/service3.png",
    },
  ];

  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-title">
          <h2>{t("services.title")}</h2>
        </div>
      </div>
      <div className="services-grid">
        {services.map((service, idx) => (
          <div key={idx} className="service-card">
            <img
              src={service.image}
              alt={service.title}
              className="service-card-image"
              loading="lazy"
            />
            <div className="service-card-overlay">
              <div className="service-card-title">
                {service.title}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
