"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { productSpecs } from "@/data/productSpecs";
import { useLanguage } from "@/i18n/LanguageContext";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { locale, t } = useLanguage();
  const product = productSpecs.find((p) => p.slug === slug);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <>
        <TopBar />
        <Navbar />
        <div className="product-not-found">
          <h1>404</h1>
          <p>{locale === "vi" ? "Sản phẩm không tìm thấy" : "Product not found"}</p>
          <Link href="/products">← {locale === "vi" ? "Quay lại" : "Go back"}</Link>
        </div>
        <Footer />
      </>
    );
  }

  const allImages = [product.image, ...product.gallery];

  return (
    <>
      <TopBar />
      <Navbar />

      <section className="product-detail-page">
        {/* Breadcrumb */}
        <div className="product-detail-breadcrumb">
          <div className="container">
            <Link href="/" className="breadcrumb-link">
              {t("nav.home")}
            </Link>
            <span className="breadcrumb-sep">/</span>
            <Link href="/products" className="breadcrumb-link">
              {t("nav.products")}
            </Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">{product.name[locale]}</span>
          </div>
        </div>

        {/* Product Header */}
        <div className="product-detail-header">
          <div className="container">
            <h1>{product.name[locale]}</h1>
            <div className="product-detail-features">
              <span className="features-label">{t("products.general_features")}:</span>
              <span>{product.generalFeatures[locale]}</span>
            </div>
          </div>
        </div>

        {/* Product Image Gallery */}
        <div className="product-gallery-section">
          <div className="container">
            <div className="product-gallery">
              {/* Main Image */}
              <div className="gallery-main">
                <div className="gallery-main-image-wrapper">
                  <img
                    src={allImages[selectedImage]}
                    alt={`${product.name[locale]} - ${selectedImage + 1}`}
                    className="gallery-main-image"
                  />
                  <div className="gallery-image-counter">
                    {selectedImage + 1} / {allImages.length}
                  </div>

                  {/* Navigation arrows */}
                  {allImages.length > 1 && (
                    <>
                      <button
                        className="gallery-nav gallery-nav-prev"
                        onClick={() => setSelectedImage((prev) => (prev === 0 ? allImages.length - 1 : prev - 1))}
                        aria-label="Previous image"
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m15 18-6-6 6-6" />
                        </svg>
                      </button>
                      <button
                        className="gallery-nav gallery-nav-next"
                        onClick={() => setSelectedImage((prev) => (prev === allImages.length - 1 ? 0 : prev + 1))}
                        aria-label="Next image"
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Thumbnails */}
              <div className="gallery-thumbnails">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    className={`gallery-thumb ${selectedImage === idx ? "active" : ""}`}
                    onClick={() => setSelectedImage(idx)}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <img
                      src={img}
                      alt={`${product.name[locale]} thumbnail ${idx + 1}`}
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Spec Sheet */}
        <div className="product-spec-sheet-container">
          <div className="container">
            <div className="spec-sheet-title-bar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
              </svg>
              <h2>{t("products.spec_sheet")}</h2>
            </div>

            <div className="spec-table-wrapper">
              <table className="spec-table">
                <thead>
                  <tr>
                    {product.columns.map((col) => (
                      <th key={col.key}>{col[locale]}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {product.rows.map((row, rowIdx) => (
                    <tr key={rowIdx}>
                      {product.columns.map((col) => (
                        <td key={col.key} data-label={col[locale]}>
                          {col.key === "type" ? (
                            <strong>{row[col.key]}</strong>
                          ) : (
                            row[col.key]
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* CTA */}
            <div className="spec-cta">
              <p>
                {locale === "vi"
                  ? "Bạn cần báo giá hoặc tùy chỉnh kích thước? Liên hệ ngay để được tư vấn!"
                  : "Need a quote or custom sizing? Contact us now for consultation!"}
              </p>
              <a href="tel:+84973083516" className="spec-cta-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                {locale === "vi" ? "Gọi ngay: 0973.083.516" : "Call now: 0973.083.516"}
              </a>
              <a href="mailto:kimloaitruongtanh@gmail.com" className="spec-cta-btn spec-cta-btn-outline">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                Email
              </a>
            </div>
          </div>
        </div>

        {/* Back link */}
        <div className="container" style={{ padding: "24px" }}>
          <Link href="/products" className="back-to-products">
            {t("products.back")}
          </Link>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </>
  );
}
