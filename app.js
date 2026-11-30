(() => {
const cfg=window.ALKAREEM_CONFIG||{}, phone=cfg.WHATSAPP_NUMBER||"923067341386";
const demo=[
{id:"demo-1",name:"Premium Unstitched Fabric",category:"Unstitched",price:2450,description:"A refined fabric choice for everyday elegance.",image_url:"",in_stock:true},
{id:"demo-2",name:"Classic Men's Wash & Wear",category:"Men",price:3200,description:"Comfortable, versatile fabric for a polished look.",image_url:"",in_stock:true},
{id:"demo-3",name:"Elegant Ladies Suit",category:"Women",price:3850,description:"A graceful style for everyday and special occasions.",image_url:"",in_stock:true},
{id:"demo-4",name:"Kids Cotton Collection",category:"Kids",price:1850,description:"Soft, comfortable fabric for little ones.",image_url:"",in_stock:true}
];
let products=[...demo],category="All",cart=[];
const $=id=>document.getElementById(id), money=n=>"Rs. "+Number(n||0).toLocaleString("en-PK");
function waLink(message){return "https://wa.me/"+phone+"?text="+encodeURIComponent(message)}
function renderCategories(){const cats=["All",...new Set(products.map(p=>p.category).filter(Boolean))];$("categories").innerHTML=cats.map(c=>'<button class="category '+(category===c?"active":"")+'" data-category="'+escapeHtml(c)+'">'+escapeHtml(c==="All"?"All items":c)+'</button>').join("");}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderProducts(){const q=$("searchInput").value.toLowerCase();const list=products.filter(p=>(category==="All"||p.category===category)&&[p.name,p.category,p.description].join(" ").toLowerCase().includes(q));$("productGrid").innerHTML=list.length?list.map(p=>'<article class="product-card"><div class="product-image">'+(p.image_url?'<img src="'+escapeHtml(p.image_url)+'" alt="'+escapeHtml(p.name)+'" loading="lazy">':'<div class="image-placeholder">ALKAREEM</div>')+'<span class="stock-tag '+(!p.in_stock?"out":"")+'">'+(p.in_stock?"IN STOCK":"OUT OF STOCK")+'</span></div><div class="product-info"><span class="product-category">'+escapeHtml(p.category)+'</span><h3>'+escapeHtml(p.name)+'</h3><p class="product-description">'+escapeHtml(p.description||"")+'</p><div class="product-bottom"><span class="price">'+money(p.price)+'</span></div><button class="order-button" data-order="'+escapeHtml(p.id)+'" '+(!p.in_stock?"disabled":"")+'>'+(p.in_stock?"ORDER NOW ON WHATSAPP":"CURRENTLY UNAVAILABLE")+'</button></div></article>').join(""):'<p class="no-products">No products found. Please try another search.</p>';}
function renderCart(){$("cartCount").textContent=cart.reduce((n,x)=>n+x.qty,0);$("cartItems").innerHTML=cart.length?cart.map(x=>'<div class="cart-row"><div><strong>'+escapeHtml(x.name)+'</strong><br>'+x.qty+' × '+money(x.price)+'</div><div>'+money(x.qty*x.price)+'<br><button data-remove="'+x.id+'">Remove</button></div></div>').join(""):'<p class="empty-cart">Your bag is empty.</p>';$("cartTotal").textContent=money(cart.reduce((n,x)=>n+x.qty*x.price,0));}
function orderProduct(p){const msg="Assalam-o-Alaikum! I would like to order:\nProduct: "+p.name+"\nPrice: "+money(p.price)+"\nPlease confirm availability and delivery details.\n\nAlkareem Matching Centre";window.open(waLink(msg),"_blank","noopener");}
async function loadProducts(){if(cfg.SUPABASE_URL&&cfg.SUPABASE_ANON_KEY&&window.supabase){try{const client=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY);const {data,error}=await client.from("products").select("*").order("created_at",{ascending:false});if(error)throw error;if(data)products=data;}catch(e){console.warn("Using sample products until Supabase is configured:",e.message);}}renderCategories();renderProducts();}
$("categories").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(b){category=b.dataset.category;renderCategories();renderProducts();}});
$("productGrid").addEventListener("click",e=>{const b=e.target.closest("[data-order]");if(b){const p=products.find(x=>x.id===b.dataset.order);if(p&&p.in_stock)orderProduct(p);}});
$("searchInput").addEventListener("input",renderProducts);
$("cartOpen").onclick=()=>{$("cartDrawer").classList.add("open");$("drawerBackdrop").classList.add("open")};
function closeCart(){$("cartDrawer").classList.remove("open");$("drawerBackdrop").classList.remove("open")}
$("cartClose").onclick=closeCart;$("drawerBackdrop").onclick=closeCart;
$("productGrid").addEventListener("contextmenu",e=>e.preventDefault());
$("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(b){cart=cart.filter(x=>x.id!==b.dataset.remove);renderCart();}});
$("checkoutButton").onclick=()=>{if(!cart.length)return;const lines=cart.map(x=>x.name+" × "+x.qty+" — "+money(x.price*x.qty)).join("\n");const total=cart.reduce((n,x)=>n+x.qty*x.price,0);window.open(waLink("Assalam-o-Alaikum! I would like to place an order:\n"+lines+"\nEstimated total: "+money(total)+"\nPlease confirm availability and delivery details."),"_blank","noopener");};
$("menuToggle").onclick=()=>$("mainNav").classList.toggle("open");
$("mainNav").addEventListener("click",e=>{if(e.target.tagName==="A")$("mainNav").classList.remove("open")});
$("year").textContent=new Date().getFullYear();renderCart();loadProducts();
})();