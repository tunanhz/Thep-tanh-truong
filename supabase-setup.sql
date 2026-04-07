-- =============================================
-- SUPABASE SQL - TRƯỞNG TUẤN ANH WEBSITE
-- Chạy trong SQL Editor của Supabase Dashboard
-- =============================================

-- ========== 1. BẢNG DANH MỤC SẢN PHẨM (products.ts) ==========
CREATE TABLE product_categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  number TEXT NOT NULL UNIQUE,           -- "01", "02", ...
  title_vi TEXT NOT NULL,                -- "TỦ LOCKER"
  title_en TEXT NOT NULL,                -- "LOCKER CABINETS"
  sort_order INT DEFAULT 0,             -- Thứ tự hiển thị
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ========== 2. BẢNG SẢN PHẨM TRONG DANH MỤC ==========
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category_id UUID REFERENCES product_categories(id) ON DELETE CASCADE,
  name_vi TEXT NOT NULL,                 -- "TỦ LOCKER 6 NGĂN"
  name_en TEXT NOT NULL,                 -- "6-COMPARTMENT LOCKER"
  image_url TEXT NOT NULL,               -- URL ảnh từ Storage
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ========== 3. BẢNG THÔNG SỐ KỸ THUẬT (productSpecs.ts) ==========
CREATE TABLE product_specs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,             -- "tu-locker-sat"
  name_vi TEXT NOT NULL,                 -- "TỦ LOCKER SẮT"
  name_en TEXT NOT NULL,                 -- "STEEL LOCKER CABINET"
  general_features_vi TEXT NOT NULL,     -- Đặc điểm chung (tiếng Việt)
  general_features_en TEXT NOT NULL,     -- Đặc điểm chung (tiếng Anh)
  image_url TEXT NOT NULL,               -- Ảnh đại diện
  category_id UUID REFERENCES product_categories(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ========== 4. BẢNG ẢNH GALLERY CỦA SPEC ==========
CREATE TABLE product_spec_gallery (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  spec_id UUID REFERENCES product_specs(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  sort_order INT DEFAULT 0
);

-- ========== 5. BẢNG CỘT THÔNG SỐ (columns definition) ==========
CREATE TABLE spec_columns (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  spec_id UUID REFERENCES product_specs(id) ON DELETE CASCADE,
  col_key TEXT NOT NULL,                 -- "type", "size", "material"...
  label_vi TEXT NOT NULL,                -- "Loại Tủ"
  label_en TEXT NOT NULL,                -- "Type"
  sort_order INT DEFAULT 0
);

-- ========== 6. BẢNG HÀNG DỮ LIỆU (rows data) ==========
CREATE TABLE spec_rows (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  spec_id UUID REFERENCES product_specs(id) ON DELETE CASCADE,
  row_data JSONB NOT NULL,               -- {"type": "Tủ locker 4 ngăn", "size": "1830x400x450", ...}
  sort_order INT DEFAULT 0
);

-- ========== 7. BẢNG YÊU CẦU DỊCH VỤ ==========
CREATE TABLE service_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  service_type TEXT NOT NULL,
  description TEXT NOT NULL,
  file_url TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'cancelled')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =============================================

-- Bật RLS cho tất cả bảng
ALTER TABLE product_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_specs ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_spec_gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE spec_columns ENABLE ROW LEVEL SECURITY;
ALTER TABLE spec_rows ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_requests ENABLE ROW LEVEL SECURITY;

-- Cho phép ANYONE đọc dữ liệu sản phẩm (hiển thị trên web)
CREATE POLICY "Public read product_categories" ON product_categories FOR SELECT TO anon USING (true);
CREATE POLICY "Public read products" ON products FOR SELECT TO anon USING (true);
CREATE POLICY "Public read product_specs" ON product_specs FOR SELECT TO anon USING (true);
CREATE POLICY "Public read spec_gallery" ON product_spec_gallery FOR SELECT TO anon USING (true);
CREATE POLICY "Public read spec_columns" ON spec_columns FOR SELECT TO anon USING (true);
CREATE POLICY "Public read spec_rows" ON spec_rows FOR SELECT TO anon USING (true);

-- Cho phép ANYONE gửi yêu cầu dịch vụ (form submit)
CREATE POLICY "Anyone can submit service request" ON service_requests FOR INSERT TO anon WITH CHECK (true);

-- Chỉ AUTHENTICATED users mới đọc/sửa/xóa được yêu cầu dịch vụ (admin)
CREATE POLICY "Auth read service_requests" ON service_requests FOR SELECT TO authenticated USING (true);
CREATE POLICY "Auth update service_requests" ON service_requests FOR UPDATE TO authenticated USING (true);

-- Cho phép AUTHENTICATED users quản lý sản phẩm (admin thêm/sửa/xóa)
CREATE POLICY "Auth manage categories" ON product_categories FOR ALL TO authenticated USING (true);
CREATE POLICY "Auth manage products" ON products FOR ALL TO authenticated USING (true);
CREATE POLICY "Auth manage specs" ON product_specs FOR ALL TO authenticated USING (true);
CREATE POLICY "Auth manage gallery" ON product_spec_gallery FOR ALL TO authenticated USING (true);
CREATE POLICY "Auth manage columns" ON spec_columns FOR ALL TO authenticated USING (true);
CREATE POLICY "Auth manage rows" ON spec_rows FOR ALL TO authenticated USING (true);

-- =============================================
-- STORAGE BUCKETS
-- =============================================

-- Bucket cho ảnh sản phẩm (public - hiển thị trên web)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('product-images', 'product-images', true, 5242880, ARRAY['image/png','image/jpeg','image/webp'])
ON CONFLICT (id) DO NOTHING;

-- Bucket cho file thiết kế khách gửi (private - chỉ admin xem)
INSERT INTO storage.buckets (id, name, public, file_size_limit)
VALUES ('design-files', 'design-files', false, 10485760)
ON CONFLICT (id) DO NOTHING;

-- Policy: Anyone có thể xem ảnh sản phẩm
CREATE POLICY "Public read product images" ON storage.objects FOR SELECT TO anon USING (bucket_id = 'product-images');

-- Policy: Anyone có thể upload file thiết kế
CREATE POLICY "Anyone upload design files" ON storage.objects FOR INSERT TO anon WITH CHECK (bucket_id = 'design-files');

-- Policy: Authenticated users quản lý tất cả storage
CREATE POLICY "Auth manage product images" ON storage.objects FOR ALL TO authenticated USING (bucket_id = 'product-images');
CREATE POLICY "Auth manage design files" ON storage.objects FOR ALL TO authenticated USING (bucket_id = 'design-files');

-- =============================================
-- AUTO UPDATE TRIGGER
-- =============================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_service_requests_updated_at
  BEFORE UPDATE ON service_requests
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- =============================================
-- INSERT DỮ LIỆU MẪU (Từ products.ts)
-- =============================================

-- Danh mục sản phẩm
INSERT INTO product_categories (number, title_vi, title_en, sort_order) VALUES
  ('01', 'ĐỒ GIA DỤNG, NỘI THẤT GIA ĐÌNH', 'HOME APPLIANCES & FURNITURE', 1),
  ('02', 'TỦ LOCKER', 'LOCKER CABINETS', 2),
  ('03', 'TỦ ĐIỆN CÔNG NGHIỆP', 'INDUSTRIAL ELECTRICAL CABINETS', 3),
  ('04', 'BÀN THAO TÁC TRONG SẢN XUẤT', 'PRODUCTION WORKBENCHES', 4),
  ('05', 'XE ĐẨY TRONG SẢN XUẤT', 'INDUSTRIAL TROLLEYS', 5),
  ('06', 'XE ĐẨY, TỦ, GIƯỜNG BỆNH VIỆN', 'HOSPITAL TROLLEYS, CABINETS & BEDS', 6),
  ('07', 'GIÁ KỆ KHO', 'WAREHOUSE SHELVING', 7),
  ('08', 'KỆ SIÊU THỊ', 'SUPERMARKET SHELVES', 8),
  ('09', 'CHUỒNG THÚ (CHÓ, MÈO...)', 'PET CAGES (DOGS, CATS...)', 9);
