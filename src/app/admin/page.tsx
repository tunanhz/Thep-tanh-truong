"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    newRequests: 0,
    totalRequests: 0,
  });
  const [recentRequests, setRecentRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        // 1. Get total products
        const { count: productsCount } = await supabase
          .from("products")
          .select("*", { count: "exact", head: true });

        // 2. Get total requests
        const { count: reqCount } = await supabase
          .from("service_requests")
          .select("*", { count: "exact", head: true });

        // 3. Get pending (new) requests
        const { count: pendingCount } = await supabase
          .from("service_requests")
          .select("*", { count: "exact", head: true })
          .eq("status", "pending");

        // 4. Get recent requests
        const { data: recent } = await supabase
          .from("service_requests")
          .select("id, name, service_type, status, created_at")
          .order("created_at", { ascending: false })
          .limit(5);

        setStats({
          totalProducts: productsCount || 0,
          newRequests: pendingCount || 0,
          totalRequests: reqCount || 0,
        });

        if (recent) setRecentRequests(recent);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="admin-page-loading">
        <div className="admin-spinner"></div>
      </div>
    );
  }

  return (
    <div className="admin-page-container">
      <div className="admin-page-header">
        <h1>Tổng quan Dashboard</h1>
        <p>Thống kê hệ thống Trưởng Tuấn Anh</p>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="stat-icon" style={{ backgroundColor: "rgba(0, 104, 255, 0.1)", color: "#0068ff" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
          </div>
          <div className="stat-info">
            <h3>Tổng Sản Phẩm</h3>
            <h2>{stats.totalProducts}</h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon" style={{ backgroundColor: "rgba(255, 152, 0, 0.1)", color: "#f57c00" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
            </svg>
          </div>
          <div className="stat-info">
            <h3>Yêu Cầu Mới</h3>
            <h2>{stats.newRequests}</h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon" style={{ backgroundColor: "rgba(76, 175, 80, 0.1)", color: "#4caf50" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
            </svg>
          </div>
          <div className="stat-info">
            <h3>Tổng Yêu Cầu</h3>
            <h2>{stats.totalRequests}</h2>
          </div>
        </div>
      </div>

      <div className="admin-dashboard-row">
        <div className="admin-panel full-width">
          <div className="admin-panel-header">
            <h3>Yêu cầu dịch vụ gần đây</h3>
            <Link href="/admin/requests" className="admin-btn-outline admin-btn-sm">
              Xem tất cả
            </Link>
          </div>
          
          <div className="admin-table-container">
            {recentRequests.length === 0 ? (
              <div className="admin-empty-state">Chưa có yêu cầu nào</div>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Khách hàng</th>
                    <th>Ngày gửi</th>
                    <th>Dịch vụ</th>
                    <th>Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  {recentRequests.map((req) => (
                    <tr key={req.id}>
                      <td className="font-medium">{req.name}</td>
                      <td>{new Date(req.created_at).toLocaleDateString("vi-VN")}</td>
                      <td>{req.service_type}</td>
                      <td>
                        <span className={`admin-status-badge status-${req.status}`}>
                          {req.status === "pending" ? "Chờ xử lý" : 
                           req.status === "processing" ? "Đang xử lý" : 
                           req.status === "completed" ? "Hoàn thành" : "Đã hủy"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
