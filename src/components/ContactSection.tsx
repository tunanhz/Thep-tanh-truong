"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function ContactSection() {
  const { t } = useLanguage();

  return (
    <section className="contact-section" id="contact">
      <div
        className="contact-bg"
        style={{
          backgroundImage:
            "url(https://picsum.photos/seed/contactbg/1920/800)",
        }}
      />
      <div className="contact-overlay" />
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2>{t("contact.title")}</h2>
            <p>{t("contact.desc_full")}</p>
            <a href="tel:+84973083516" className="contact-call-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {t("contact.cta")}
            </a>
          </div>

          <div className="contact-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.0!2d105.85!3d21.03!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDAyJzAwLjAiTiAxMDXCsDUxJzAwLjAiRQ!5e0!3m2!1svi!2svn!4v1"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Trưởng Tuấn Anh"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
