"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useParams} from "next/navigation";
import {formatPrice,getSupabase,whatsappUrl} from "@/lib/supabase";
import type {Product} from "@/lib/types";
export default function ProductPage(){
 const params=useParams<{id:string}>();const [product,setProduct]=useState<Product|null>(null);const [loading,setLoading]=useState(true);
 useEffect(()=>{let active=true;async function load(){const db=getSupabase();if(!db){setLoading(false);return;}const {data}=await db.from("products").select("*").eq("id",params.id).maybeSingle();if(active){setProduct(data as Product|null);setLoading(false);}}load();return()=>{active=false;};},[params.id]);
 if(loading)return <main className="center-state">Loading product…</main>;
 if(!product)return <main className="center-state"><h1>Product not found</h1><Link href="/">Back to store</Link></main>;
 const message="Assalam-o-Alaikum! I would like to order:\nProduct: "+product.name+"\nPrice: "+formatPrice(product.price)+"\nPlease confirm availability and delivery details.\n\nAlkareem Matching Centre";
 return <main><header className="site-header"><Link className="brand" href="/"><span className="brand-mark">AK</span><span><strong>ALKAREEM</strong><small>MATCHING CENTRE</small></span></Link><Link href="/#shop" className="text-link">← Back to collection</Link></header><section className="product-detail"><div className="detail-image">{product.image_url?<img src={product.image_url} alt={product.name}/>:<div className="image-placeholder">ALKAREEM</div>}</div><div className="detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><p>{product.description||"Contact us for more details."}</p><strong className="detail-price">{formatPrice(product.price)}</strong><p className={product.in_stock?"stock":"out-stock"}>{product.in_stock?"IN STOCK":"OUT OF STOCK"}</p><a className="button button-green" href={product.in_stock?whatsappUrl(message):undefined} aria-disabled={!product.in_stock}>{product.in_stock?"ORDER ON WHATSAPP ↗":"CURRENTLY UNAVAILABLE"}</a></div></section><footer className="footer"><span>© Alkareem Matching Centre</span><Link href="/#shop">Shop all products ↑</Link></footer></main>;
}