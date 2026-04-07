"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useLanguage } from "@/i18n/LanguageContext";
import "swiper/css";
import "swiper/css/navigation";

interface Product {
  name: { vi: string; en: string };
  image: string;
}

interface ProductCategoryProps {
  number: string;
  title: { vi: string; en: string };
  products: Product[];
}

export default function ProductCategory({ number, title, products }: ProductCategoryProps) {
  const { locale, t } = useLanguage();

  return (
    <div className="product-category-section">
      <div className="category-header">
        <div className="category-number">{number}</div>
        <h2 className="category-title">{title[locale]}</h2>
      </div>

      <div className="category-slider">
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="category-swiper"
        >
          {products.map((product, idx) => (
            <SwiperSlide key={idx}>
              <div className="product-card">
                <div className="product-card-image-wrapper">
                  <img
                    src={product.image}
                    alt={product.name[locale]}
                    className="product-card-image"
                    loading="lazy"
                  />
                </div>
                <div className="product-card-body">
                  <div className="product-card-name">
                    {product.name[locale]}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </div>
                  <a href="#contact" className="product-card-contact">{t("category.contact")}</a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="category-view-all">
        <a href="#">
          {t("category.view_all")} {title[locale]}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      </div>
    </div>
  );
}
