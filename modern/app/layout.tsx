import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title:"Alkareem Matching Centre | Quality Fabrics & Clothing", description:"Discover quality fabrics and clothing at Alkareem Matching Centre, Fateh Pur." };
export const runtime = "nodejs";
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}