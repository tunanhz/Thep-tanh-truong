const STORAGE_BASE = "https://yywgwmrcexrpxadxmnjt.supabase.co/storage/v1/object/public/product-images";

export interface CategoryData {
  number: string;
  title: { vi: string; en: string };
  products: { name: { vi: string; en: string }; image: string }[];
}

export const productCategories: CategoryData[] = [
  {
    number: "01",
    title: { vi: "ĐỒ GIA DỤNG, NỘI THẤT GIA ĐÌNH", en: "HOME APPLIANCES & FURNITURE" },
    products: [
      { name: { vi: "GHẾ NGỒI CAO CẤP", en: "PREMIUM CHAIR" }, image: `${STORAGE_BASE}/do-gia-dung/gia-dung-1.png` },
      { name: { vi: "GHẾ SOFA INOX", en: "STAINLESS STEEL SOFA" }, image: `${STORAGE_BASE}/do-gia-dung/gia-dung-2.png` },
      { name: { vi: "BÀN TRÀ KIM LOẠI", en: "METAL TEA TABLE" }, image: `${STORAGE_BASE}/do-gia-dung/gia-dung-3.png` },
      { name: { vi: "GIƯỜNG KIM LOẠI CAO CẤP", en: "PREMIUM METAL BED" }, image: `${STORAGE_BASE}/do-gia-dung/gia-dung-4.png` },
      { name: { vi: "TỦ QUẦN ÁO INOX", en: "STAINLESS STEEL WARDROBE" }, image: `${STORAGE_BASE}/do-gia-dung/gia-dung-5.png` },
      { name: { vi: "KỆ TRANG TRÍ", en: "DECORATIVE SHELF" }, image: `${STORAGE_BASE}/do-gia-dung/gia-dung-6.png` },
    ],
  },
  {
    number: "02",
    title: { vi: "TỦ LOCKER", en: "LOCKER CABINETS" },
    products: [
      { name: { vi: "TỦ LOCKER NHIỀU NGĂN KÍNH", en: "GLASS DOOR LOCKER" }, image: `${STORAGE_BASE}/tu-locker/locker-1.png` },
      { name: { vi: "TỦ LOCKER SẮT SƠN TĨNH ĐIỆN", en: "STEEL POWDER-COATED LOCKER" }, image: `${STORAGE_BASE}/tu-locker/locker-2.png` },
      { name: { vi: "TỦ LOCKER 6 NGĂN", en: "6-COMPARTMENT LOCKER" }, image: `${STORAGE_BASE}/tu-locker/locker-3.png` },
      { name: { vi: "TỦ LOCKER 12 NGĂN", en: "12-COMPARTMENT LOCKER" }, image: `${STORAGE_BASE}/tu-locker/locker-4.png` },
      { name: { vi: "TỦ LOCKER 24 NGĂN", en: "24-COMPARTMENT LOCKER" }, image: `${STORAGE_BASE}/tu-locker/locker-5.png` },
    ],
  },
  {
    number: "03",
    title: { vi: "TỦ ĐIỆN CÔNG NGHIỆP", en: "INDUSTRIAL ELECTRICAL CABINETS" },
    products: [
      { name: { vi: "TỦ ĐIỆN PHÂN PHỐI", en: "DISTRIBUTION CABINET" }, image: `${STORAGE_BASE}/tu-dien/tu-dien-1.png` },
      { name: { vi: "TỦ ĐIỆN HẠ THẾ", en: "LOW VOLTAGE CABINET" }, image: `${STORAGE_BASE}/tu-dien/tu-dien-2.png` },
      { name: { vi: "TỦ ĐIỆN ĐIỀU KHIỂN", en: "CONTROL CABINET" }, image: `${STORAGE_BASE}/tu-dien/tu-dien-3.png` },
      { name: { vi: "TỦ ĐIỆN NGOÀI TRỜI", en: "OUTDOOR ELECTRICAL CABINET" }, image: `${STORAGE_BASE}/tu-dien/tu-dien-4.png` },
      { name: { vi: "TỦ PHÂN PHỐI TỔNG (MSB)", en: "MAIN SWITCHBOARD (MSB)" }, image: `${STORAGE_BASE}/tu-dien/tu-dien-5.png` },
    ],
  },
  {
    number: "04",
    title: { vi: "TỦ TÀI LIỆU", en: "FILE CABINETS" },
    products: [
      { name: { vi: "TỦ TÀI LIỆU CỬA KÍNH TRƯỢT", en: "SLIDING GLASS DOOR FILE CABINET" }, image: `${STORAGE_BASE}/tu-tai-lieu/tu-tai-lieu-1.png` },
      { name: { vi: "TỦ HỒ SƠ SẮT", en: "STEEL FILE CABINET" }, image: `${STORAGE_BASE}/tu-tai-lieu/tu-tai-lieu-2.png` },
      { name: { vi: "TỦ TÀI LIỆU NGĂN KÉO", en: "DRAWER FILE CABINET" }, image: `${STORAGE_BASE}/tu-tai-lieu/tu-tai-lieu-3.png` },
      { name: { vi: "TỦ TÀI LIỆU CỬA LÙA", en: "SLIDING DOOR FILE CABINET" }, image: `${STORAGE_BASE}/tu-tai-lieu/tu-tai-lieu-4.png` },
    ],
  },
  {
    number: "05",
    title: { vi: "BÀN THAO TÁC TRONG SẢN XUẤT", en: "PRODUCTION WORKBENCHES" },
    products: [
      { name: { vi: "BÀN THAO TÁC NHÔM PROFILE", en: "ALUMINUM PROFILE WORKBENCH" }, image: `${STORAGE_BASE}/ban-thao-tac/ban-thao-tac-1.png` },
      { name: { vi: "BÀN THAO TÁC INOX", en: "STAINLESS STEEL WORKBENCH" }, image: `${STORAGE_BASE}/ban-thao-tac/ban-thao-tac-2.png` },
      { name: { vi: "BÀN THAO TÁC THÉP", en: "STEEL WORKBENCH" }, image: `${STORAGE_BASE}/ban-thao-tac/ban-thao-tac-3.png` },
      { name: { vi: "BÀN THAO TÁC CÓ KỆ", en: "WORKBENCH WITH SHELVES" }, image: `${STORAGE_BASE}/ban-thao-tac/ban-thao-tac-4.png` },
      { name: { vi: "BÀN THAO TÁC DÂY CHUYỀN", en: "ASSEMBLY LINE WORKBENCH" }, image: `${STORAGE_BASE}/ban-thao-tac/ban-thao-tac-5.png` },
    ],
  },
  {
    number: "06",
    title: { vi: "XE ĐẨY TRONG SẢN XUẤT", en: "INDUSTRIAL TROLLEYS" },
    products: [
      { name: { vi: "XE ĐẨY SÀN NHỰA TAY GẬP", en: "FOLDABLE PLATFORM TROLLEY" }, image: `${STORAGE_BASE}/xe-day-san-xuat/xe-day-1.png` },
      { name: { vi: "XE ĐẨY HÀNG HÓA", en: "CARGO TROLLEY" }, image: `${STORAGE_BASE}/xe-day-san-xuat/xe-day-2.png` },
      { name: { vi: "XE ĐẨY INOX", en: "STAINLESS STEEL TROLLEY" }, image: `${STORAGE_BASE}/xe-day-san-xuat/xe-day-3.png` },
      { name: { vi: "XE ĐẨY LƯỚI THÉP", en: "WIRE MESH TROLLEY" }, image: `${STORAGE_BASE}/xe-day-san-xuat/xe-day-4.png` },
      { name: { vi: "XE ĐẨY 2 TẦNG", en: "2-TIER TROLLEY" }, image: `${STORAGE_BASE}/xe-day-san-xuat/xe-day-5.png` },
      { name: { vi: "XE ĐẨY CÔNG NGHIỆP", en: "INDUSTRIAL CART" }, image: `${STORAGE_BASE}/xe-day-san-xuat/xe-day-6.png` },
    ],
  },
  {
    number: "07",
    title: { vi: "XE ĐẨY, TỦ, GIƯỜNG BỆNH VIỆN", en: "HOSPITAL TROLLEYS, CABINETS & BEDS" },
    products: [
      { name: { vi: "GIƯỜNG BỆNH VIỆN INOX", en: "STAINLESS STEEL HOSPITAL BED" }, image: `${STORAGE_BASE}/xe-day-giuong-benh-vien/benh-vien-1.png` },
      { name: { vi: "XE ĐẨY Y TẾ", en: "MEDICAL TROLLEY" }, image: `${STORAGE_BASE}/xe-day-giuong-benh-vien/benh-vien-2.png` },
      { name: { vi: "TỦ ĐẦU GIƯỜNG BỆNH VIỆN", en: "HOSPITAL BEDSIDE CABINET" }, image: `${STORAGE_BASE}/xe-day-giuong-benh-vien/benh-vien-3.png` },
      { name: { vi: "GIƯỜNG BỆNH NHÂN", en: "PATIENT BED" }, image: `${STORAGE_BASE}/xe-day-giuong-benh-vien/benh-vien-4.png` },
      { name: { vi: "XE ĐẨY THUỐC", en: "MEDICINE TROLLEY" }, image: `${STORAGE_BASE}/xe-day-giuong-benh-vien/benh-vien-5.png` },
    ],
  },
  {
    number: "08",
    title: { vi: "GIÁ KỆ KHO", en: "WAREHOUSE SHELVING" },
    products: [
      { name: { vi: "KỆ TRUNG TẢI 5 TẦNG", en: "5-TIER MEDIUM DUTY RACK" }, image: `${STORAGE_BASE}/gia-ke-kho/ke-kho-1.png` },
      { name: { vi: "KỆ CHỨA HÀNG", en: "STORAGE RACK" }, image: `${STORAGE_BASE}/gia-ke-kho/ke-kho-2.png` },
      { name: { vi: "KỆ PALLET", en: "PALLET RACK" }, image: `${STORAGE_BASE}/gia-ke-kho/ke-kho-3.png` },
      { name: { vi: "KỆ KHO NẶNG", en: "HEAVY DUTY RACK" }, image: `${STORAGE_BASE}/gia-ke-kho/ke-kho-4.png` },
      { name: { vi: "KỆ TRUNG TẢI LIÊN HOÀN", en: "LONG SPAN SHELVING" }, image: `${STORAGE_BASE}/gia-ke-kho/ke-kho-5.png` },
    ],
  },
  {
    number: "09",
    title: { vi: "KỆ SIÊU THỊ", en: "SUPERMARKET SHELVES" },
    products: [
      { name: { vi: "KỆ SIÊU THỊ ĐƠN", en: "SINGLE SUPERMARKET SHELF" }, image: `${STORAGE_BASE}/gia-sieu-thi/sieu-thi-1.png` },
      { name: { vi: "KỆ SIÊU THỊ ĐÔI", en: "DOUBLE SUPERMARKET SHELF" }, image: `${STORAGE_BASE}/gia-sieu-thi/sieu-thi-2.png` },
      { name: { vi: "KỆ TRƯNG BÀY", en: "DISPLAY SHELF" }, image: `${STORAGE_BASE}/gia-sieu-thi/sieu-thi-3.png` },
      { name: { vi: "KỆ GÓC SIÊU THỊ", en: "CORNER SUPERMARKET SHELF" }, image: `${STORAGE_BASE}/gia-sieu-thi/sieu-thi-4.png` },
      { name: { vi: "KỆ ĐẦU DÃY", en: "END CAP SHELF" }, image: `${STORAGE_BASE}/gia-sieu-thi/sieu-thi-5.png` },
    ],
  },
  {
    number: "10",
    title: { vi: "CHUỒNG THÚ (CHÓ, MÈO...)", en: "PET CAGES (DOGS, CATS...)" },
    products: [
      { name: { vi: "CHUỒNG CHÓ SẮT SƠN ĐEN", en: "BLACK POWDER-COATED DOG CAGE" }, image: `${STORAGE_BASE}/chuong-thu-cho-meo/chuong-thu-1.png` },
      { name: { vi: "CHUỒNG CHÓ INOX", en: "STAINLESS STEEL DOG CAGE" }, image: `${STORAGE_BASE}/chuong-thu-cho-meo/chuong-thu-2.png` },
      { name: { vi: "CHUỒNG MÈO ĐA TẦNG", en: "MULTI-TIER CAT CAGE" }, image: `${STORAGE_BASE}/chuong-thu-cho-meo/chuong-thu-3.png` },
      { name: { vi: "CHUỒNG THÚ LỚN", en: "LARGE PET CAGE" }, image: `${STORAGE_BASE}/chuong-thu-cho-meo/chuong-thu-4.png` },
      { name: { vi: "CHUỒNG THÚ ĐA NĂNG", en: "MULTI-PURPOSE PET CAGE" }, image: `${STORAGE_BASE}/chuong-thu-cho-meo/chuong-thu-5.png` },
      { name: { vi: "CHUỒNG THÚ CƯNG MINI", en: "MINI PET CAGE" }, image: `${STORAGE_BASE}/chuong-thu-cho-meo/chuong-thu-6.png` },
    ],
  },
];
