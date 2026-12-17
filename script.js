const WHATSAPP_NUMBER="919461588804";
const products=[["Embellished Faux Pearl & Mirror Work Handcrafted Potli Clutch Bag for Women - Gold","Potli Bags",800,800,"₹800 Fixed Price","Gold","gold-mirror-potli.webp"],["Embroidered Ethnic Handheld Bag with Pearl Handles – Off White","Potli Bags",800,800,"₹800 Fixed Price","Off White","embroidered-pearl-handbag.webp"],["Elegant Floral Embroidery Bag & Ethnic Clutch with Pearl Beaded Handle","Potli Bags",800,800,"₹800 Fixed Price","Floral","floral-pearl-potli.webp"],["Embellished Faux Pearl & Mirror Work Handcrafted Potli Clutch Bag for Women - Pink","Potli Bags",800,800,"₹800 Fixed Price","Pink","pink-mirror-potli.webp"],["Structured Potli Bag | Glitter Evening Bag & Metallic Top-Handle Bag","Potli Bags",800,800,"₹800 Fixed Price","Gold","structured-potli-gold.webp"],["Elegant Gold Embroidered Potli Bag with Fringes","Potli Bags",800,800,"₹800 Fixed Price","Gold","gold-fringe-potli.webp"],["Elegant Embroidered Handbag | Off-White Pearl Handle Clutch | Premium Ethnic Purse & Festive Bag","Potli Bags",800,800,"₹800 Fixed Price","Off White","offwhite-pearl-clutch.webp"],["Beige Velvet Clutch Bag with Gold Leaf Clasp","Women Handbags",800,800,"₹800 Fixed Price","Beige","beige-leaf-clutch.webp"],["Black Velvet Clutch Bag with Gold Leaf Clasp","Women Handbags",800,800,"₹800 Fixed Price","Black","black-leaf-clutch.webp"],["Multicolor Floral Embroidered Bridal Box Clutch","Potli Bags",800,800,"₹800 Fixed Price","Multicolor","multicolor-bridal-clutch.webp"]];
const categories=["All","Women Handbags","Potli Bags","Sling Bags","Laptop Bags","Tote Bags","Combos"];
let active="All";
const grid=document.getElementById("grid");
const fmt=n=>"₹"+n.toLocaleString("en-IN");
function render(){
 let q=document.getElementById("search").value.toLowerCase(), sort=document.getElementById("sort").value;
 let list=products.filter(p=>(active==="All"||p[1]===active)&&p[0].toLowerCase().includes(q));
 if(sort==="low")list.sort((a,b)=>a[2]-b[2]); if(sort==="high")list.sort((a,b)=>b[2]-a[2]);
 document.getElementById("count").textContent=list.length+" styles";
 grid.innerHTML=list.map((p,i)=>`<article class="product"><div class="product-image"><span class="tag">${p[4]}</span>${p[6]?`<img src="${p[6]}" alt="${p[0]}" loading="lazy">`:`<span class="bag-word">ITALISH</span><span class="shade">${p[5]}</span>`}</div><h3>${p[0]}</h3><div><span class="price">${fmt(p[2])}</span></div><button class="order" onclick="order(${products.indexOf(p)})">Order on WhatsApp</button></article>`).join("");
 if(!list.length)grid.innerHTML="<p>No products found. Try another search.</p>";
}
function renderFilters(){document.getElementById("filters").innerHTML=categories.map(c=>`<button class="chip ${active===c?"active":""}" onclick="setCategory('${c}')">${c}</button>`).join("")}
function setCategory(c){active=c;renderFilters();render()}
function order(i){
 const p=products[i];
 const message=`Hello ITALISH! I want to place an order.%0A%0AProduct: ${encodeURIComponent(p[0])}%0ACategory: ${encodeURIComponent(p[1])}%0APrice: ${encodeURIComponent(fmt(p[2]))}%0AQuantity: 1%0A%0APlease share the next steps.`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,"_blank");
}
document.getElementById("search").addEventListener("input",render);
document.getElementById("sort").addEventListener("change",render);
document.querySelectorAll(".nav a[data-filter]").forEach(a=>a.addEventListener("click",()=>setCategory(a.dataset.filter)));
document.getElementById("year").textContent=new Date().getFullYear();
renderFilters();render();