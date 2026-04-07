"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function TopBar() {
  const { t } = useLanguage();

  return (
    <div className="top-bar">
      <div className="top-bar-inner">
        {/* Email */}
        <a href="mailto:kimloaitruongtanh@gmail.com" className="top-bar-email">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <div>
            <div className="top-bar-label">{t("topbar.email_label")}</div>
            <span style={{ fontWeight: 600 }}>kimloaitruongtanh@gmail.com</span>
          </div>
        </a>

        {/* Logo */}
        <a href="#" className="top-bar-logo">
          <img src="/logo.png" alt="Trưởng Tuấn Anh Logo" style={{ width: 60, height: 60, objectFit: "contain", borderRadius: 8 }} />
          <div className="logo-text">
            <h1>TRƯỞNG TUẤN ANH</h1>
            <p>{t("topbar.subtitle")}</p>
          </div>
        </a>

        {/* Phone */}
        <a href="tel:+84973083516" className="top-bar-phone">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <div>
            <div className="top-bar-label">{t("topbar.phone_label")}</div>
            <span>0973.083.516</span>
          </div>
        </a>
      </div>
    </div>
  );
}
