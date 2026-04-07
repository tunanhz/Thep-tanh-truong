import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trưởng Tuấn Anh - Sản xuất & Gia công Kim loại Tấm | Cắt Laser, Chấn CNC, Đột CNC",
  description:
    "Công ty Sản xuất & Gia công Kim loại Tấm Trưởng Tuấn Anh - Chuyên gia công cắt laser CNC, chấn CNC, đột CNC, sơn tĩnh điện. Sản xuất tủ locker, xe đẩy, thiết bị công nghiệp theo yêu cầu.",
  keywords:
    "gia công kim loại tấm, cắt laser CNC, chấn CNC, đột CNC, sơn tĩnh điện, tủ locker, xe đẩy inox, thiết bị công nghiệp, Trưởng Tuấn Anh",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
