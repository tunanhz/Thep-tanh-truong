"use client";

import React from "react";
import { LanguageProvider } from "@/i18n/LanguageContext";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProductCategory from "@/components/ProductCategory";
import ServicesSection from "@/components/ServicesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { productCategories } from "@/data/products";

function HomePage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <HeroSection />
      <AboutSection />

      {/* Products Section */}
      <section id="products" style={{ paddingTop: "40px", paddingBottom: "40px" }}>
        {productCategories.map((category) => (
          <ProductCategory
            key={category.number}
            number={category.number}
            title={category.title}
            products={category.products}
          />
        ))}
      </section>

      <ServicesSection />
      <ContactSection />
      <Footer />
      <FloatingButtons />
    </>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <HomePage />
    </LanguageProvider>
  );
}
