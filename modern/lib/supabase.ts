import { createClient, type SupabaseClient } from "@supabase/supabase-js";
let browserClient: SupabaseClient | null = null;
export function getSupabase() {
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  if (!browserClient) browserClient=createClient(url,key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  return browserClient;
}
export const whatsappNumber=(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"923067341386").replace(/\D/g,"");
export function whatsappUrl(message:string) { return "https://wa.me/"+whatsappNumber+"?text="+encodeURIComponent(message); }
export function formatPrice(value:number) { return "Rs. "+Number(value||0).toLocaleString("en-PK"); }