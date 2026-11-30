(() => {
const cfg=window.ALKAREEM_CONFIG||{},phone=cfg.WHATSAPP_NUMBER||"923067341386";
const demo=[
{id:"demo-1",name:"Premium Unstitched Fabric",category:"Unstitched",price:2450,description:"A refined fabric choice for everyday elegance.",image_url:"",in_stock:true},
{id:"demo-2",name:"Classic Men's Wash & Wear",category:"Men",price:3200,description:"Comfortable, versatile fabric for a polished look.",image_url:"",in_stock:true},
{id:"demo-3",name:"Elegant Ladies Suit",category:"Women",price:3850,description:"A graceful style for everyday and special occasions.",image_url:"",in_stock:true},
{id:"demo-4",name:"Kids Cotton Collection",category:"Kids",price:1850,description:"Soft, comfortable fabric for little ones.",image_url:"",in_stock:true}
];
const root=document.getElementById("productDetail"),id=new URLSearchParams(location.search).get("id");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>"Rs. "+Number(n||0).toLocaleString("en-PK");
function whatsapp(p){const msg="Assalam-o-Alaikum! I would like to order:\nProduct: "+p.name+"\nPrice: "+money(p.price)+"\nProduct link: "+location.href+"\nPlease confirm availability and delivery details.\n\nAlkareem Matching Centre";window.open("https://wa.me/"+phone+"?text="+encodeURIComponent(msg),"_blank","noopener");}
function render(p){
document.title=p.name+" | Alkareem Matching Centre";
root.innerHTML='<div class="product-detail-image">'+(p.image_url?'<img src="'+esc(p.image_url)+'" alt="'+esc(p.name)+'">':'<div class="image-placeholder">ALKAREEM</div>')+'</div><div class="product-detail-copy"><span class="eyebrow">'+esc(p.category)+'</span><h1>'+esc(p.name)+'</h1><p>'+esc(p.description||"Contact us for more product details.")+'</p><span class="price">'+money(p.price)+'</span><p><strong>'+(p.in_stock?"IN STOCK":"OUT OF STOCK")+'</strong></p><button class="order-button" id="orderProduct" '+(!p.in_stock?"disabled":"")+'>'+(p.in_stock?"ORDER NOW ON WHATSAPP":"CURRENTLY UNAVAILABLE")+'</button><button class="copy-link-button" id="copyProductLink">COPY THIS PRODUCT LINK</button><a class="back-shop" href="index.html#shop">← Back to all products</a></div>';
const order=document.getElementById("orderProduct");if(order&&!order.disabled)order.onclick=()=>whatsapp(p);
document.getElementById("copyProductLink").onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(location.href);b.textContent="LINK COPIED ✓";}catch(err){window.prompt("Copy this product link:",location.href);} };
}
async function init(){
if(!id){root.innerHTML='<p class="no-products">No product was selected. <a href="index.html#shop">Browse products</a>.</p>';return;}
let products=demo;
if(cfg.SUPABASE_URL&&cfg.SUPABASE_ANON_KEY&&window.supabase){try{const client=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY);const {data,error}=await client.from("products").select("*").eq("id",id).limit(1);if(error)throw error;products=data||[];}catch(e){console.error("Could not load product:",e);products=demo;}}
const product=products.find(p=>String(p.id)===id);
if(!product){root.innerHTML='<p class="no-products">This product could not be found. <a href="index.html#shop">Browse all products</a>.</p>';return;}
render(product);
}
init();
})();