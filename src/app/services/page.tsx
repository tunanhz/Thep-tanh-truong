"use client";

import React, { useState, useRef } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { supabase } from "@/lib/supabase";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

export default function ServicesPage() {
  const { locale, t } = useLanguage();
  const [formState, setFormState] = useState<"idle" | "submitting" | "success">("idle");
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [dragActive, setDragActive] = useState(false);

  const services = [
    { icon: "fabrication", title: t("services.s1"), desc: t("services.s1_desc") },
    { icon: "laser", title: t("services.s2"), desc: t("services.s2_desc") },
    { icon: "bending", title: t("services.s3"), desc: t("services.s3_desc") },
    { icon: "painting", title: t("services.s4"), desc: t("services.s4_desc") },
    { icon: "punching", title: t("services.s5"), desc: t("services.s5_desc") },
    { icon: "welding", title: t("services.s6"), desc: t("services.s6_desc") },
  ];

  const steps = [
    { num: "01", title: t("services.step1"), desc: t("services.step1_desc") },
    { num: "02", title: t("services.step2"), desc: t("services.step2_desc") },
    { num: "03", title: t("services.step3"), desc: t("services.step3_desc") },
    { num: "04", title: t("services.step4"), desc: t("services.step4_desc") },
  ];

  const serviceOptions = [
    t("services.s1"),
    t("services.s2"),
    t("services.s3"),
    t("services.s4"),
    t("services.s5"),
    t("services.s6"),
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileName(file ? file.name : null);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) {
      setFileName(e.dataTransfer.files[0].name);
      if (fileInputRef.current) {
        fileInputRef.current.files = e.dataTransfer.files;
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");

    try {
      // 1. Upload file thiết kế (nếu có)
      let fileUrl: string | null = null;
      const fileInput = fileInputRef.current;
      if (fileInput?.files?.[0]) {
        const file = fileInput.files[0];
        const fileExt = file.name.split(".").pop();
        const filePath = `requests/${Date.now()}_${Math.random().toString(36).slice(2)}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from("design-files")
          .upload(filePath, file);

        if (!uploadError) {
          const { data: urlData } = supabase.storage
            .from("design-files")
            .getPublicUrl(filePath);
          fileUrl = urlData.publicUrl;
        }
      }

      // 2. Lưu thông tin vào database
      const form = formRef.current!;
      const formData = new FormData(form);

      const { error } = await supabase.from("service_requests").insert({
        full_name: formData.get("name") as string,
        phone: formData.get("phone") as string,
        email: formData.get("email") as string,
        company: (formData.get("company") as string) || null,
        service_type: formData.get("service") as string,
        description: formData.get("description") as string,
        file_url: fileUrl,
      });

      if (error) throw error;
      setFormState("success");
    } catch (err) {
      console.error("Error submitting:", err);
      alert(
        locale === "vi"
          ? "Có lỗi xảy ra. Vui lòng thử lại."
          : "Something went wrong. Please try again."
      );
      setFormState("idle");
    }
  };

  const handleReset = () => {
    setFormState("idle");
    setFileName(null);
    formRef.current?.reset();
  };

  const getServiceIcon = (icon: string) => {
    switch (icon) {
      case "fabrication":
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <path d="M3 9h18" />
            <path d="M9 21V9" />
          </svg>
        );
      case "laser":
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
          </svg>
        );
      case "bending":
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22" />
            <path d="m18 2 4 4-4 4" />
            <path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2" />
            <path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8" />
          </svg>
        );
      case "painting":
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z" />
            <path d="m5 2 5 5" />
            <path d="M2 13h6" />
            <path d="m20 21.5c0 .8-.7 1.5-1.5 1.5S17 22.3 17 21.5 18.5 19 18.5 19s1.5 1.7 1.5 2.5Z" />
          </svg>
        );
      case "punching":
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="2" />
          </svg>
        );
      case "welding":
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <TopBar />
      <Navbar />

      <section className="services-page">
        {/* Header */}
        <div className="services-page-header">
          <div className="container">
            <h1>{t("services.page_title")}</h1>
            <p>{t("services.page_subtitle")}</p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="services-page-grid-section">
          <div className="container">
            <div className="services-page-grid">
              {services.map((service, idx) => (
                <div key={idx} className="service-page-card">
                  <div className="service-page-card-icon">
                    {getServiceIcon(service.icon)}
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Process Section */}
        <div className="services-process-section">
          <div className="container">
            <h2 className="section-heading">{t("services.process_title")}</h2>
            <div className="process-timeline">
              {steps.map((step, idx) => (
                <div key={idx} className="process-step">
                  <div className="process-step-number">{step.num}</div>
                  <div className="process-step-content">
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                  {idx < steps.length - 1 && <div className="process-step-connector" />}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Design Request Form */}
        <div className="services-form-section" id="design-form">
          <div className="container">
            <div className="form-section-header">
              <div className="form-header-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                  <polyline points="14 2 14 8 20 8" />
                  <path d="M12 18v-6" />
                  <path d="m9 15 3-3 3 3" />
                </svg>
              </div>
              <h2>{t("services.form_title")}</h2>
              <p>{t("services.form_subtitle")}</p>
            </div>

            {formState === "success" ? (
              <div className="form-success">
                <div className="form-success-icon">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <h3>{t("services.form_success_title")}</h3>
                <p>{t("services.form_success_desc")}</p>
                <button className="form-reset-btn" onClick={handleReset}>
                  {t("services.form_send_another")}
                </button>
              </div>
            ) : (
              <form ref={formRef} className="design-request-form" onSubmit={handleSubmit}>
                <div className="form-grid">
                  {/* Name */}
                  <div className="form-group">
                    <label htmlFor="form-name">
                      {t("services.form_name")} <span className="required">*</span>
                    </label>
                    <input
                      id="form-name"
                      name="name"
                      type="text"
                      placeholder={t("services.form_name_placeholder")}
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div className="form-group">
                    <label htmlFor="form-phone">
                      {t("services.form_phone")} <span className="required">*</span>
                    </label>
                    <input
                      id="form-phone"
                      name="phone"
                      type="tel"
                      placeholder={t("services.form_phone_placeholder")}
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="form-group">
                    <label htmlFor="form-email">
                      {t("services.form_email")} <span className="required">*</span>
                    </label>
                    <input
                      id="form-email"
                      name="email"
                      type="email"
                      placeholder={t("services.form_email_placeholder")}
                      required
                    />
                  </div>

                  {/* Company */}
                  <div className="form-group">
                    <label htmlFor="form-company">{t("services.form_company")}</label>
                    <input
                      id="form-company"
                      name="company"
                      type="text"
                      placeholder={t("services.form_company_placeholder")}
                    />
                  </div>

                  {/* Service Select */}
                  <div className="form-group form-group-full">
                    <label htmlFor="form-service">
                      {t("services.form_service")} <span className="required">*</span>
                    </label>
                    <select id="form-service" name="service" required defaultValue="">
                      <option value="" disabled>
                        {t("services.form_service_placeholder")}
                      </option>
                      {serviceOptions.map((opt, idx) => (
                        <option key={idx} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Description */}
                  <div className="form-group form-group-full">
                    <label htmlFor="form-desc">
                      {t("services.form_description")} <span className="required">*</span>
                    </label>
                    <textarea
                      id="form-desc"
                      name="description"
                      rows={5}
                      placeholder={t("services.form_description_placeholder")}
                      required
                    />
                  </div>

                  {/* File Upload */}
                  <div className="form-group form-group-full">
                    <label>{t("services.form_file")}</label>
                    <div
                      className={`file-upload-area ${dragActive ? "drag-active" : ""} ${fileName ? "has-file" : ""}`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.dwg,.dxf,.step,.stp,.jpg,.jpeg,.png,.webp"
                        onChange={handleFileChange}
                        style={{ display: "none" }}
                      />
                      {fileName ? (
                        <div className="file-upload-selected">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                            <polyline points="14 2 14 8 20 8" />
                          </svg>
                          <span>{fileName}</span>
                          <button
                            type="button"
                            className="file-remove-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              setFileName(null);
                              if (fileInputRef.current) fileInputRef.current.value = "";
                            }}
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <div className="file-upload-placeholder">
                          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="17 8 12 3 7 8" />
                            <line x1="12" x2="12" y1="3" y2="15" />
                          </svg>
                          <div>
                            <span className="file-browse-link">{t("services.form_file_browse")}</span>{" "}
                            {t("services.form_file_or_drag")}
                          </div>
                          <small>{t("services.form_file_desc")}</small>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="form-submit-btn"
                  disabled={formState === "submitting"}
                >
                  {formState === "submitting" ? (
                    <>
                      <span className="spinner" />
                      {t("services.form_submitting")}
                    </>
                  ) : (
                    <>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m22 2-7 20-4-9-9-4Z" />
                        <path d="M22 2 11 13" />
                      </svg>
                      {t("services.form_submit")}
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </>
  );
}
