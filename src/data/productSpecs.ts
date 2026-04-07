export interface SpecRow {
  [key: string]: string;
}

export interface ProductSpec {
  slug: string;
  name: { vi: string; en: string };
  generalFeatures: { vi: string; en: string };
  image: string;
  gallery: string[];
  columns: { key: string; vi: string; en: string }[];
  rows: SpecRow[];
}

export const productSpecs: ProductSpec[] = [
  {
    slug: "tu-locker-sat",
    name: { vi: "TỦ LOCKER SẮT", en: "STEEL LOCKER CABINET" },
    generalFeatures: {
      vi: "Thường dùng thép cán nguội, sơn tĩnh điện chống rỉ sét. Tủ đựng đồ cá nhân.",
      en: "Typically uses cold-rolled steel, electrostatic anti-rust coating. Personal storage cabinet.",
    },
    image: "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/tu-locker/locker-1.png",
    gallery: [
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/tu-locker/locker-1.png",
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/tu-locker/locker-2.png",
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/tu-locker/locker-3.png",
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/tu-locker/locker-4.png",
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/tu-locker/locker-5.png",
    ],
    columns: [
      { key: "type", vi: "Loại Tủ", en: "Type" },
      { key: "size", vi: "Kích thước tổng (CxRxS mm)", en: "Overall Size (HxWxD mm)" },
      { key: "compartment", vi: "Kích thước 1 ngăn (CxRxS mm)", en: "Compartment Size (HxWxD mm)" },
      { key: "material", vi: "Chất liệu & Độ dày", en: "Material & Thickness" },
      { key: "surface", vi: "Bề mặt & Màu sắc", en: "Surface & Color" },
      { key: "accessories", vi: "Chi tiết phụ kiện / 1 ngăn", en: "Accessories / Compartment" },
    ],
    rows: [
      { type: "Tủ locker 4 ngăn (1 cột)", size: "1830 x 400 x 450", compartment: "430 x 400 x 450", material: "Thép tấm (0.5mm - 0.7mm)", surface: "Sơn tĩnh điện (Ghi sáng)", accessories: "1 ổ khóa, 1 tay nắm, khe thông gió" },
      { type: "Tủ locker 6 ngăn (2 cột)", size: "1830 x 620 x 450", compartment: "585 x 310 x 450", material: "Thép tấm (0.5mm - 0.7mm)", surface: "Sơn tĩnh điện (Ghi sáng)", accessories: "1 ổ khóa, 1 tay nắm, khe thông gió" },
      { type: "Tủ locker 9 ngăn (3 cột)", size: "1830 x 915 x 450", compartment: "585 x 305 x 450", material: "Thép tấm (0.5mm - 0.7mm)", surface: "Sơn tĩnh điện (Ghi sáng)", accessories: "1 ổ khóa, 1 tay nắm, khe thông gió" },
      { type: "Tủ locker 18 ngăn (3 cột)", size: "1830 x 915 x 450", compartment: "285 x 305 x 450", material: "Thép tấm (0.5mm - 0.7mm)", surface: "Sơn tĩnh điện (Ghi sáng)", accessories: "1 ổ khóa, 1 bảng tên, khe thông gió" },
      { type: "Tủ locker 30 ngăn (5 cột)", size: "1830 x 1500 x 450", compartment: "285 x 300 x 450", material: "Thép tấm (0.5mm - 0.7mm)", surface: "Sơn tĩnh điện (Ghi sáng)", accessories: "1 ổ khóa, khe thông gió" },
    ],
  },
  {
    slug: "tu-dien-cong-nghiep",
    name: { vi: "TỦ ĐIỆN CÔNG NGHIỆP", en: "INDUSTRIAL ELECTRICAL CABINET" },
    generalFeatures: {
      vi: "Yêu cầu khắt khe về độ dày thép chịu lực, bản lề, và cấp bảo vệ chống bụi/nước (Chỉ số IP).",
      en: "Strict requirements for load-bearing steel thickness, hinges, and dust/water protection rating (IP Index).",
    },
    image: "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/tu-dien/tu-dien-1.png",
    gallery: [
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/tu-dien/tu-dien-1.png",
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/tu-dien/tu-dien-2.png",
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/tu-dien/tu-dien-3.png",
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/tu-dien/tu-dien-4.png",
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/tu-dien/tu-dien-5.png",
    ],
    columns: [
      { key: "type", vi: "Phân loại", en: "Classification" },
      { key: "size", vi: "Kích thước phổ biến (CxRxS mm)", en: "Common Size (HxWxD mm)" },
      { key: "thickness", vi: "Độ dày vật liệu (mm)", en: "Material Thickness (mm)" },
      { key: "material", vi: "Chất liệu cấu thành", en: "Material Composition" },
      { key: "surface", vi: "Xử lý bề mặt", en: "Surface Treatment" },
      { key: "protection", vi: "Cấp bảo vệ (IP) / Phụ kiện", en: "Protection Rating (IP) / Accessories" },
    ],
    rows: [
      { type: "Tủ điện nổi (Trong nhà)", size: "300x200x150 đến 800x600x250", thickness: "1.0mm - 1.2mm", material: "Thép tấm / Inox 304", surface: "Sơn tĩnh điện (Ghi sần/Kem)", protection: "IP43 - IP54, 1 lớp cánh, khóa bật" },
      { type: "Tủ điện âm tường", size: "200x200x100 đến 600x400x150", thickness: "0.8mm - 1.0mm", material: "Thép tấm", surface: "Sơn tĩnh điện (Trắng/Ghi)", protection: "IP43, Cánh phẳng có viền che khe hở" },
      { type: "Tủ điện ngoài trời", size: "400x300x200 đến 1200x800x350", thickness: "1.2mm - 2.0mm", material: "Thép tấm / Inox 304/316", surface: "Sơn tĩnh điện ngoài trời / Không rỉ", protection: "IP54 - IP65, Có mái che (mái xéo), chóp chống nước" },
      { type: "Tủ phân phối tổng (MSB)", size: "1200x800x400 đến 2200x1200x800", thickness: "1.5mm - 2.5mm", material: "Thép tấm (Khung chịu lực)", surface: "Sơn tĩnh điện cường độ cao", protection: "IP43 - IP54, Đứng sàn, form chia ngăn 2b/3b/4b" },
    ],
  },
  {
    slug: "thang-mang-cap-dien",
    name: { vi: "THANG MÁNG CÁP ĐIỆN", en: "CABLE TRAY & LADDER" },
    generalFeatures: {
      vi: "Bán theo mét dài, độ dày thép và lớp mạ cực kỳ quan trọng để đánh giá độ bền.",
      en: "Sold per linear meter, steel thickness and coating layer are extremely important for durability assessment.",
    },
    image: "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/gia-ke-kho/ke-kho-1.png",
    gallery: [
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/gia-ke-kho/ke-kho-1.png",
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/gia-ke-kho/ke-kho-2.png",
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/gia-ke-kho/ke-kho-3.png",
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/gia-ke-kho/ke-kho-4.png",
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/gia-ke-kho/ke-kho-5.png",
    ],
    columns: [
      { key: "type", vi: "Loại sản phẩm", en: "Product Type" },
      { key: "width", vi: "Chiều rộng W (mm)", en: "Width W (mm)" },
      { key: "height", vi: "Chiều cao H (mm)", en: "Height H (mm)" },
      { key: "length", vi: "Chiều dài tiêu chuẩn (m)", en: "Standard Length (m)" },
      { key: "thickness", vi: "Độ dày thép (mm)", en: "Steel Thickness (mm)" },
      { key: "surface", vi: "Xử lý bề mặt", en: "Surface Treatment" },
      { key: "accessories", vi: "Phụ kiện đồng bộ", en: "Matching Accessories" },
    ],
    rows: [
      { type: "Máng cáp (Trunking)", width: "50, 100, 150... đến 1000", height: "50, 75, 100... đến 200", length: "2.5m - 3.0m / cây", thickness: "1.0, 1.2, 1.5, 2.0, 2.5", surface: "Sơn tĩnh điện / Mạ kẽm nhúng nóng / Tôn ZAM", accessories: "Nối máng, Co ngang (Góc L), Tê (Chữ T), Ngã tư" },
      { type: "Thang cáp (Ladder)", width: "100, 200, 300... đến 1000", height: "50, 75, 100... đến 200", length: "2.5m - 3.0m / cây", thickness: "1.2, 1.5, 2.0, 2.5", surface: "Sơn tĩnh điện / Mạ kẽm nhúng nóng / Mạ điện phân", accessories: "Nối thang, Co lên, Co xuống, Bát kẹp" },
      { type: "Khay cáp (Tray)", width: "100, 200, 300... đến 1000", height: "50, 75, 100... đến 200", length: "2.5m - 3.0m / cây", thickness: "1.0, 1.2, 1.5, 2.0", surface: "Sơn tĩnh điện / Mạ kẽm nhúng nóng (Có đục lỗ)", accessories: "Tương tự máng cáp, kèm nắp đậy (Tùy chọn)" },
    ],
  },
  {
    slug: "xe-day-san-xuat",
    name: { vi: "XE ĐẨY TRONG SẢN XUẤT", en: "INDUSTRIAL PRODUCTION TROLLEY" },
    generalFeatures: {
      vi: "Yêu cầu cứng cáp, chịu lực va đập, đặc biệt quan tâm đến loại bánh xe (chi tiết hao mòn nhiều nhất).",
      en: "Requires sturdiness, impact resistance, with special attention to wheel type (the most worn component).",
    },
    image: "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/xe-day-san-xuat/xe-day-1.png",
    gallery: [
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/xe-day-san-xuat/xe-day-1.png",
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/xe-day-san-xuat/xe-day-2.png",
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/xe-day-san-xuat/xe-day-3.png",
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/xe-day-san-xuat/xe-day-4.png",
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/xe-day-san-xuat/xe-day-5.png",
      "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images/xe-day-san-xuat/xe-day-6.png",
    ],
    columns: [
      { key: "type", vi: "Loại xe đẩy", en: "Trolley Type" },
      { key: "size", vi: "Kích thước mặt sàn (DxRxC mm)", en: "Platform Size (LxWxH mm)" },
      { key: "load", vi: "Tải trọng tối đa (Kg)", en: "Max Load (Kg)" },
      { key: "material", vi: "Chất liệu khung & Mặt sàn", en: "Frame & Platform Material" },
      { key: "surface", vi: "Xử lý bề mặt khung", en: "Frame Surface Treatment" },
      { key: "wheels", vi: "Loại bánh xe (Thông số)", en: "Wheel Type (Specs)" },
    ],
    rows: [
      { type: "Xe đẩy tay gập (1 tầng)", size: "700x450x850 / 900x600x890", load: "150kg / 300kg", material: "Khung thép ống / Mặt thép tấm dập gân nhám", surface: "Sơn tĩnh điện / Mạ kẽm", wheels: "Bánh cao su đúc (Ø100 - Ø130mm), 2 xoay 2 cố định" },
      { type: "Xe đẩy công nghiệp tĩnh (1 tầng)", size: "1200x800x900 / 1500x900x900", load: "500kg - 1000kg", material: "Khung thép V chịu lực / Mặt sàn thép tấm 2-3mm", surface: "Sơn tĩnh điện chống trầy", wheels: "Bánh xe PU/Nylon (Ø150 - Ø200mm) chịu tải nặng, có phanh hãm" },
      { type: "Xe đẩy lưới thép (Lồng thép)", size: "800x600x1700 / 1100x800x1700", load: "300kg - 500kg", material: "Khung thép ống / Lưới thép hàn (Mắt 50x50mm)", surface: "Sơn tĩnh điện / Mạ kẽm", wheels: "Bánh xe cao su/PU, có cửa mở nửa cánh hoặc toàn phần" },
      { type: "Xe đẩy 2 tầng / 3 tầng", size: "900x600x950 / 1100x700x1000", load: "200kg - 400kg", material: "Khung thép ống / Mặt khay thép dập thành cao 30-50mm", surface: "Sơn tĩnh điện", wheels: "Bánh xe cao su êm ái, chống ồn (dùng trong nhà xưởng, y tế)" },
    ],
  },
];
