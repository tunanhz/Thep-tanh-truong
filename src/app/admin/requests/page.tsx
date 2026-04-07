"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminRequestsPage() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchRequests();
  }, [filter]);

  async function fetchRequests() {
    setLoading(true);
    try {
      let query = supabase
        .from("service_requests")
        .select("*")
        .order("created_at", { ascending: false });

      if (filter !== "all") {
        query = query.eq("status", filter);
      }

      const { data, error } = await query;

      if (error) throw error;
      if (data) setRequests(data);
    } catch (err) {
      console.error("Error fetching requests:", err);
      alert("Không thể tải danh sách yêu cầu.");
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(id: string, currentStatus: string) {
    const statuses = ["pending", "processing", "completed", "cancelled"];
    
    // Find next status
    const currentIndex = statuses.indexOf(currentStatus);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];
    
    const statusLabels: Record<string, string> = {
      pending: "Chờ xử lý",
      processing: "Đang xử lý",
      completed: "Hoàn thành",
      cancelled: "Đã hủy"
    };

    if (!confirm(`Chuyển trạng thái yêu cầu này thành "${statusLabels[nextStatus]}"?`)) return;

    try {
      const { error } = await supabase
        .from("service_requests")
        .update({ status: nextStatus })
        .eq("id", id);

      if (error) throw error;

      // Update UI
      setRequests(requests.map(req => 
        req.id === id ? { ...req, status: nextStatus } : req
      ));
    } catch (err) {
      console.error("Error updating status:", err);
      alert("Lỗi khi cập nhật trạng thái.");
    }
  }

  const getStatusLabel = (status: string) => {
    switch(status) {
      case "pending": return "Chờ xử lý";
      case "processing": return "Đang xử lý";
      case "completed": return "Hoàn thành";
      case "cancelled": return "Đã hủy";
      default: return status;
    }
  };

  return (
    <div className="admin-page-container">
      <div className="admin-page-header">
        <div>
          <h1>Yêu cầu dịch vụ</h1>
          <p>Quản lý các yêu cầu thiết kế và thi công từ khách hàng</p>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-header" style={{ display: "flex", gap: "10px", padding: "15px 24px" }}>
          <button 
            className={`admin-btn-sm ${filter === "all" ? "admin-btn" : "admin-btn-outline"}`}
            onClick={() => setFilter("all")}
          >Tất cả</button>
          <button 
            className={`admin-btn-sm ${filter === "pending" ? "admin-btn" : "admin-btn-outline"}`}
            onClick={() => setFilter("pending")}
          >Chờ xử lý</button>
          <button 
            className={`admin-btn-sm ${filter === "processing" ? "admin-btn" : "admin-btn-outline"}`}
            onClick={() => setFilter("processing")}
          >Đang xử lý</button>
          <button 
            className={`admin-btn-sm ${filter === "completed" ? "admin-btn" : "admin-btn-outline"}`}
            onClick={() => setFilter("completed")}
          >Hoàn thành</button>
        </div>

        <div className="admin-table-container">
          {loading ? (
            <div style={{ padding: "40px", textAlign: "center" }}><span className="admin-spinner"></span></div>
          ) : requests.length === 0 ? (
            <div className="admin-empty-state">Không có yêu cầu dịch vụ nào.</div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Ngày gửi</th>
                  <th>Khách hàng</th>
                  <th>Liên hệ</th>
                  <th>Dịch vụ & Mô tả</th>
                  <th>File đính kèm</th>
                  <th>Trạng thái</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((req) => (
                  <tr key={req.id}>
                    <td style={{ whiteSpace: "nowrap" }}>
                      {new Date(req.created_at).toLocaleString("vi-VN", { 
                        day: "2-digit", month: "2-digit", year: "numeric",
                        hour: "2-digit", minute: "2-digit"
                      })}
                    </td>
                    <td className="font-medium">{req.name}</td>
                    <td>
                      <div>{req.phone}</div>
                      <div style={{ fontSize: 13, color: "#6b7280" }}>{req.email}</div>
                    </td>
                    <td style={{ maxWidth: "250px" }}>
                      <div className="font-medium" style={{ color: "#0d2137" }}>{req.service_type}</div>
                      <div style={{ fontSize: 13, color: "#4b5563", marginTop: 4, whiteSpace: "pre-wrap" }}>
                        {req.description}
                      </div>
                    </td>
                    <td>
                      {req.file_url ? (
                        <a href={req.file_url} target="_blank" rel="noopener noreferrer" className="admin-btn-outline admin-btn-sm" style={{ display: "inline-flex", gap: "5px" }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                          </svg>
                          Tải file
                        </a>
                      ) : (
                        <span style={{ color: "#9ca3af", fontStyle: "italic", fontSize: 13 }}>Không có file</span>
                      )}
                    </td>
                    <td>
                      <span className={`admin-status-badge status-${req.status}`}>
                        {getStatusLabel(req.status)}
                      </span>
                    </td>
                    <td>
                      <button 
                        onClick={() => handleStatusChange(req.id, req.status)}
                        className="admin-btn-outline admin-btn-sm"
                      >
                        Đổi trạng thái
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
