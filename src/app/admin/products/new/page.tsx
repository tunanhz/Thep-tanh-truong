"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function NewProductPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  const [formData, setFormData] = useState({
    categoryId: "",
    nameVi: "",
    nameEn: "",
    slug: "",
  });

  useEffect(() => {
    async function loadCategories() {
      const { data } = await supabase
        .from("product_categories")
        .select("id, title_vi")
        .order("order_index", { ascending: true });
      if (data) {
        setCategories(data);
        if (data.length > 0) {
          setFormData(prev => ({ ...prev, categoryId: data[0].id }));
        }
      }
    }
    loadCategories();
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSlugify = (text: string) => {
    return text.toString().toLowerCase()
      .replace(/á|à|ả|ạ|ã|ă|ắ|ằ|ẳ|ẵ|ặ|â|ấ|ầ|ẩ|ẫ|ậ/gi, 'a')
      .replace(/é|è|ẻ|ẽ|ẹ|ê|ế|ề|ể|ễ|ệ/gi, 'e')
      .replace(/i|í|ì|ỉ|ĩ|ị/gi, 'i')
      .replace(/ó|ò|ỏ|õ|ọ|ô|ố|ồ|ổ|ỗ|ộ|ơ|ớ|ờ|ở|ỡ|ợ/gi, 'o')
      .replace(/ú|ù|ủ|ũ|ụ|ư|ứ|ừ|ử|ữ|ự/gi, 'u')
      .replace(/ý|ỳ|ỷ|ỹ|ỵ/gi, 'y')
      .replace(/đ/gi, 'd')
      .replace(/\s+/g, '-')
      .replace(/[^\w\-]+/g, '')
      .replace(/\-\-+/g, '-')
      .replace(/^-+/, '')
      .replace(/-+$/, '');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      // Auto generate slug from Vietnamese name if slug is empty or user is typing name
      if (name === "nameVi") {
        updated.slug = handleSlugify(value);
      }
      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.categoryId || !formData.nameVi || !formData.slug) {
      alert("Vui lòng điền đủ thông tin bắt buộc!");
      return;
    }

    setLoading(true);

    try {
      let imageUrl = null;

      // 1. Upload image
      if (imageFile) {
        const fileExt = imageFile.name.split('.').pop();
        const fileName = `${formData.slug}-${Date.now()}.${fileExt}`;
        const filePath = `uploads/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("product-images")
          .upload(filePath, imageFile);

        if (uploadError) throw uploadError;

        // Get public URL
        const { data: { publicUrl } } = supabase.storage
          .from("product-images")
          .getPublicUrl(filePath);
          
        imageUrl = publicUrl;
      }

      // 2. Insert product DB row
      const { error: insertError } = await supabase.from("products").insert({
        category_id: formData.categoryId,
        name_vi: formData.nameVi,
        name_en: formData.nameEn || formData.nameVi,
        slug: formData.slug,
        image_url: imageUrl
      });

      if (insertError) throw insertError;

      alert("Thêm sản phẩm thành công!");
      router.push("/admin/products");
      
    } catch (err: any) {
      console.error("Lỗi thêm sản phẩm:", err);
      alert("Đã xảy ra lỗi: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-page-container" style={{ maxWidth: 800 }}>
      <div className="admin-page-header">
        <div>
          <h1>Thêm Sản Phẩm Mới</h1>
          <p>Nhập thông tin sản phẩm để thêm vào danh mục</p>
        </div>
        <Link href="/admin/products" className="admin-btn-outline">
          Quay lại danh sách
        </Link>
      </div>

      <div className="admin-panel" style={{ padding: "30px 40px" }}>
        <form onSubmit={handleSubmit} className="admin-login-form" style={{ gap: "25px" }}>
          
          <div className="admin-form-group">
            <label>Danh mục sản phẩm <span style={{ color: "red" }}>*</span></label>
            <select 
              name="categoryId" 
              value={formData.categoryId} 
              onChange={handleChange}
              style={{ padding: "12px 15px", border: "1px solid #d1d5db", borderRadius: "8px" }}
              required
            >
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.title_vi}</option>
              ))}
            </select>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div className="admin-form-group">
              <label>Tên sản phẩm (Tiếng Việt) <span style={{ color: "red" }}>*</span></label>
              <input 
                name="nameVi" 
                value={formData.nameVi} 
                onChange={handleChange} 
                placeholder="VD: Tủ Locker 6 Ngăn"
                required 
              />
            </div>
            <div className="admin-form-group">
              <label>Tên sản phẩm (Tiếng Anh)</label>
              <input 
                name="nameEn" 
                value={formData.nameEn} 
                onChange={handleChange} 
                placeholder="VD: 6-Door Locker"
              />
            </div>
          </div>

          <div className="admin-form-group">
            <label>URL Slug <span style={{ color: "red" }}>*</span></label>
            <input 
              name="slug" 
              value={formData.slug} 
              onChange={handleChange} 
              placeholder="tu-locker-sat"
              required 
            />
            <small style={{ color: "#6b7280" }}>Đường dẫn tĩnh cho trang chi tiết (ví dụ: thep.vn/products/<strong>tu-locker-sat</strong>)</small>
          </div>

          <div className="admin-form-group">
            <label>Ảnh đại diện</label>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageChange}
              style={{ padding: 0, border: "none" }}
            />
            {preview && (
              <div style={{ marginTop: 10, width: "100%", height: 200, position: "relative", border: "1px solid #e5e7eb", borderRadius: 8, overflow: "hidden" }}>
                <Image src={preview} alt="Preview" fill style={{ objectFit: "contain" }} unoptimized />
              </div>
            )}
          </div>

          <div style={{ marginTop: 20 }}>
            <button type="submit" className="admin-btn" disabled={loading} style={{ width: "100%", justifyContent: "center" }}>
              {loading ? <><span className="admin-spinner" /> Đang lưu...</> : "Lưu sản phẩm"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
