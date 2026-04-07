"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { productSpecs } from "@/data/productSpecs";
import { productCategories } from "@/data/products";
import { useLanguage } from "@/i18n/LanguageContext";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

// Map productSpecs to their parent category from productCategories
function getCategoryForSpec(specName: string): string | null {
  for (const cat of productCategories) {
    const titleLower = cat.title.vi.toLowerCase();
    const specLower = specName.toLowerCase();
    if (
      titleLower.includes(specLower) ||
      specLower.includes(titleLower) ||
      titleLower
        .split(/[\s,]+/)
        .filter((w) => w.length > 2)
        .some((word) => specLower.includes(word)) ||
      specLower
        .split(/[\s,]+/)
        .filter((w) => w.length > 2)
        .some((word) => titleLower.includes(word))
    ) {
      return cat.title.vi;
    }
  }
  return null;
}

// Build unique categories that actually have matching specs
const specCategories = Array.from(
  new Set(
    productSpecs
      .map((spec) => getCategoryForSpec(spec.name.vi))
      .filter(Boolean) as string[]
  )
);

export default function ProductsPage() {
  const { locale, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return productSpecs.filter((product) => {
      // Search filter
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        product.name.vi.toLowerCase().includes(query) ||
        product.name.en.toLowerCase().includes(query) ||
        product.generalFeatures.vi.toLowerCase().includes(query) ||
        product.generalFeatures.en.toLowerCase().includes(query);

      // Category filter
      const matchesCategory =
        !activeCategory || getCategoryForSpec(product.name.vi) === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const handleResetFilter = () => {
    setSearchQuery("");
    setActiveCategory(null);
  };

  return (
    <>
      <TopBar />
      <Navbar />

      <section className="products-page">
        <div className="products-page-header">
          <div className="container">
            <h1>{t("products.page_title")}</h1>
            <p>
              {locale === "vi"
                ? "Khám phá danh mục sản phẩm đa dạng của chúng tôi với bảng thông số kỹ thuật chi tiết."
                : "Explore our diverse product catalog with detailed technical specification sheets."}
            </p>

            {/* Search Bar */}
            <div className="products-search-wrapper">
              <div className="products-search-bar">
                <svg
                  className="search-icon"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  id="product-search-input"
                  type="text"
                  placeholder={t("products.search_placeholder")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button
                    className="search-clear-btn"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="products-filter-bar">
          <div className="container">
            <div className="filter-bar-inner">
              <span className="filter-label">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                </svg>
                {t("products.filter_label")}:
              </span>
              <div className="filter-chips-scroll">
                <div className="filter-chips">
                  <button
                    className={`filter-chip ${activeCategory === null ? "active" : ""}`}
                    onClick={() => setActiveCategory(null)}
                  >
                    {t("products.all_categories")}
                    <span className="filter-chip-count">{productSpecs.length}</span>
                  </button>
                  {specCategories.map((catVi) => {
                    const catData = productCategories.find((c) => c.title.vi === catVi);
                    const count = productSpecs.filter(
                      (s) => getCategoryForSpec(s.name.vi) === catVi
                    ).length;
                    return (
                      <button
                        key={catVi}
                        className={`filter-chip ${activeCategory === catVi ? "active" : ""}`}
                        onClick={() =>
                          setActiveCategory(activeCategory === catVi ? null : catVi)
                        }
                      >
                        {catData ? catData.title[locale] : catVi}
                        <span className="filter-chip-count">{count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          {/* Results count */}
          <div className="products-results-bar">
            <span className="results-count">
              <strong>{filteredProducts.length}</strong> {t("products.results_count")}
            </span>
            {(searchQuery || activeCategory) && (
              <button className="reset-filter-btn" onClick={handleResetFilter}>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
                {t("products.reset_filter")}
              </button>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="products-listing-grid">
              {filteredProducts.map((product) => (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  className="product-listing-card"
                >
                  <div className="product-listing-image-wrapper">
                    <img
                      src={product.image}
                      alt={product.name[locale]}
                      className="product-listing-image"
                      loading="lazy"
                    />
                    <div className="product-listing-badge">
                      {product.rows.length}{" "}
                      {locale === "vi" ? "loại" : "types"}
                    </div>
                  </div>
                  <div className="product-listing-body">
                    <h2>{product.name[locale]}</h2>
                    <p>{product.generalFeatures[locale]}</p>
                    <span className="product-listing-link">
                      {t("products.view_detail")}
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="products-no-results">
              <div className="no-results-icon">
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                  <path d="M8 11h6" />
                </svg>
              </div>
              <h3>{t("products.no_results")}</h3>
              <p>{t("products.no_results_desc")}</p>
              <button className="reset-filter-btn large" onClick={handleResetFilter}>
                {t("products.reset_filter")}
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </>
  );
}
