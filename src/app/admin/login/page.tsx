"use client";

import React, { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<"credentials" | "otp">("credentials");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Step 1: Verify password
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError("Email hoặc mật khẩu không đúng");
        setLoading(false);
        return;
      }

      // Sign out immediately after verifying password
      await supabase.auth.signOut();

      // Step 2: Send OTP to email
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email,
        options: { shouldCreateUser: false },
      });

      if (otpError) {
        // If OTP not supported, just login with password directly
        const { error: err2 } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (!err2) {
          router.push("/admin");
          return;
        }
        setError("Không thể gửi mã xác nhận");
        setLoading(false);
        return;
      }

      setStep("otp");
    } catch {
      setError("Có lỗi xảy ra. Vui lòng thử lại.");
    }
    setLoading(false);
  };

  const handleOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { error: verifyError } = await supabase.auth.verifyOtp({
        email,
        token: otp,
        type: "email",
      });

      if (verifyError) {
        setError("Mã OTP không đúng hoặc đã hết hạn");
        setLoading(false);
        return;
      }

      router.push("/admin");
    } catch {
      setError("Có lỗi xảy ra. Vui lòng thử lại.");
    }
    setLoading(false);
  };

  return (
    <div className="admin-login-wrapper">
      <div className="admin-login-card">
        <div className="admin-login-header">
          <div className="admin-login-logo">
            <span className="admin-login-logo-icon">TTA</span>
          </div>
          <h1>ADMIN PANEL</h1>
          <p>Trưởng Tuấn Anh - Quản trị hệ thống</p>
        </div>

        {error && <div className="admin-login-error">{error}</div>}

        {step === "credentials" ? (
          <form onSubmit={handleCredentials} className="admin-login-form">
            <div className="admin-form-group">
              <label htmlFor="admin-email">Email</label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                required
              />
            </div>
            <div className="admin-form-group">
              <label htmlFor="admin-password">Mật khẩu</label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>
            <button type="submit" className="admin-login-btn" disabled={loading}>
              {loading ? (
                <><span className="admin-spinner" /> Đang gửi yêu cầu...</>
              ) : (
                "Đăng nhập"
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleOtp} className="admin-login-form">
            <div className="admin-otp-notice">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span>Mã xác nhận đã được gửi tới <strong>{email}</strong></span>
            </div>
            <div className="admin-form-group">
              <label htmlFor="admin-otp">Mã xác nhận (OTP)</label>
              <input
                id="admin-otp"
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value.trim())}
                placeholder="Nhập mã xác nhận"
                maxLength={8}
                required
                autoFocus
                style={{ textAlign: "center", fontSize: "1.5rem", letterSpacing: "0.5em" }}
              />
            </div>
            <button type="submit" className="admin-login-btn" disabled={loading}>
              {loading ? (
                <><span className="admin-spinner" /> Đang xác thực...</>
              ) : (
                "Xác nhận"
              )}
            </button>
            <button
              type="button"
              className="admin-login-back"
              onClick={() => { setStep("credentials"); setOtp(""); setError(""); }}
            >
              ← Quay lại
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
