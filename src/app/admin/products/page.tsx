"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import Image from "next/image";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const { data, error } = await supabase
        .from("products")
        .select(`
          *,
          product_categories (
            title_vi,
            title_en
          )
        `)
        .order("created_at", { ascending: false });

      if (error) throw error;
      if (data) setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
      alert("Không thể tải danh sách sản phẩm.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string, imagePath: string) {
    if (!confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) return;

    try {
      // 1. Delete image from storage if it exists
      if (imagePath) {
        // extract path after public/product-images/ if using full url
        // Assuming imagePath is full URL for now
        const urlParts = imagePath.split("/product-images/");
        if (urlParts.length > 1) {
          const filePath = urlParts[1];
          await supabase.storage.from("product-images").remove([filePath]);
        }
      }

      // 2. Delete from DB
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) throw error;

      // 3. Update UI
      setProducts(products.filter(p => p.id !== id));
      alert("Đã xóa sản phẩm thành công!");
    } catch (err) {
      console.error("Error deleting product:", err);
      alert("Lỗi khi xóa sản phẩm.");
    }
  }

  if (loading) {
    return <div className="admin-page-loading"><div className="admin-spinner"></div></div>;
  }

  return (
    <div className="admin-page-container">
      <div className="admin-page-header">
        <div>
          <h1>Quản lý Sản phẩm</h1>
          <p>Thêm, sửa, xóa sản phẩm trong danh mục</p>
        </div>
        <Link href="/admin/products/new" className="admin-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Thêm sản phẩm mới
        </Link>
      </div>

      <div className="admin-panel">
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Hình ảnh</th>
                <th>Tên sản phẩm</th>
                <th>Danh mục</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan={4} className="admin-empty-state">Không có sản phẩm nào. Hãy thêm sản phẩm mới.</td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id}>
                    <td>
                      {product.image_url ? (
                        <div style={{ width: 60, height: 40, position: "relative", borderRadius: 4, overflow: "hidden" }}>
                          <Image
                            src={product.image_url}
                            alt={product.name_vi}
                            fill
                            style={{ objectFit: "cover" }}
                            unoptimized
                          />
                        </div>
                      ) : (
                        <div style={{ width: 60, height: 40, background: "#e5e7eb", borderRadius: 4 }} />
                      )}
                    </td>
                    <td>
                      <div className="font-medium">{product.name_vi}</div>
                      <div style={{ fontSize: 13, color: "#6b7280" }}>{product.name_en}</div>
                    </td>
                    <td>{product.product_categories?.title_vi || "Không có danh mục"}</td>
                    <td>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <button 
                          onClick={() => handleDelete(product.id, product.image_url)}
                          className="admin-btn-outline admin-btn-sm" 
                          style={{ color: "#dc2626", borderColor: "#fecaca" }}
                        >
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
