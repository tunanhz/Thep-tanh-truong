import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Get public URL for a product image from Supabase Storage
 * @param folder - folder name (e.g. "tu-locker")
 * @param fileName - file name (e.g. "locker-1.png")
 */
export function getProductImageUrl(folder: string, fileName: string): string {
  return `${supabaseUrl}/storage/v1/object/public/product-images/${folder}/${fileName}`;
}
