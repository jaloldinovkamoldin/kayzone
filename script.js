
const imageList = [
"https://assets3.razerzone.com/MjPU263TofW0UNneMSYOwBTtnbA=/1920x1280/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fh62%2Fh24%2F9980311044126%2Fhuntsman-v3-pro-8khz-b-500x500.png",
"https://assets3.razerzone.com/iajuRCuAMNuncojOMjSjzRZzBNY=/1920x1280/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fhb9%2Fh24%2F9980311076894%2Fhuntsman-v3-pro-tkl-8khz-b-500x500.png",
"https://assets3.razerzone.com/3RIpibCj5bZjHtMtZLRdCKZT3v8=/1920x1280/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fhb8%2Fh66%2F9705254125598%2Fhuntsman-v3-pro-2-500x500.png",
"https://assets3.razerzone.com/hX5FTTxuLq08WzPrp5TbJuX-BhY=/1920x1280/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fhf6%2Fh65%2F9705254191134%2Fhuntsman-v3-pro-tkl-2-500x500.png",
"https://assets3.razerzone.com/UlO7M9ve3GFB1SN-qmQewbOYgVM=/1920x1280/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fh61%2Fh66%2F9705254158366%2Fhuntsman-v3-pro-mini-2-500x500.png",
"https://assets3.razerzone.com/DOmBASBH3fNxsGEUbJRDDJJ06gM=/1920x1280/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fh2a%2Fhd3%2F9538807103518%2Fblackwidow-v3-black-5-500x500.png",
"https://assets3.razerzone.com/z7qOgRBHlJKt86M4N5FX9zngJ2k=/1920x1280/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fhf6%2Fh4f%2F9946834731038%2Fbw-v4-low-hyperspeed-500x500.png",
"https://assets3.razerzone.com/nefwL6E8EF7LUXslA3aO11xsFBg=/1920x1280/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fh9f%2Fh4f%2F9946834763806%2Fbw-v4-low-tkl-hyperspeed-500x500.png",
"https://assets3.razerzone.com/QIIkDNpB4_OhJcfdzwTJnUNb_l8=/1920x1280/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fh48%2Fh9f%2F9533909991454%2Fdeathstalker-v2-pro-4-500x500.png",
"https://assets3.razerzone.com/7V8u_H31NKu3bYFw6OWid9a4Kug=/1920x1280/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fh7d%2Fh59%2F9533910089758%2Fdeathstalker-v2-pro-tkl-4-500x500.png",
"https://assets3.razerzone.com/sBVjAhXHjHnmzyJRA4IhC6Bm3dI=/1920x1280/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fhcf%2Fh58%2F9533910024222%2Fdeathstalker-v2-4-500x500.png",
"https://assets3.razerzone.com/YxMo7s08G40xD_d7WKKjEMD70lk=/1920x1280/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fhfd%2Fh73%2F9533910810654%2Fornata-v3-4-500x500.png",
"https://assets3.razerzone.com/Y0amplZwr2z5PH8J1CQZ6fWcbyc=/1920x1280/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fhec%2Fh70%2F9533910745118%2Fornata-v3-tkl-4-500x500.png",
"https://assets3.razerzone.com/TO21gC25eHr0JutQQhGPzOPd1zs=/1920x1280/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fhd8%2Fh69%2F9502654332958%2Fornata-v3-2-x-500x500.png",
"https://redragonshop.com/cdn/shop/files/redragonk596gamingkeyboard_dfd47adf-bf0f-4145-b8aa-5a49831b12ea_1200x1200.jpg?v=1697449558",
"https://www.achorao.com/cdn/shop/files/blackwidowv4xportada.jpg?v=1755724010",
"https://www.cosmicgameshub.com/images/guide-keyboards.jpg",
"https://cdn.shopify.com/s/files/1/0814/7284/8167/files/Blackwidow_V4_75-768_R1.webp?v=1732674229",
"https://m.media-amazon.com/images/I/61a%2BWT9dpKL._AC_SL1500_.jpg",
"https://m.media-amazon.com/images/I/812ueHh82QL.jpg"
];

const names = [
["Razer Huntsman V3 Pro","Razer","Gaming",2350000,15,"Windows PC"],
["Razer Huntsman V3 Pro TKL","Razer","Gaming",2150000,10,"Windows PC"],
["Razer Huntsman V3 Mini","Razer","Mexanik",1950000,12,"Windows PC"],
["Razer Huntsman V3 Pro 8KHz","Razer","Gaming",2750000,15,"Windows PC"],
["Razer Huntsman Mini","Razer","Mexanik",1450000,10,"Windows PC"],
["Razer BlackWidow V4 Pro","Razer","Gaming",2850000,15,"Windows PC"],
["Razer BlackWidow V4 Low Profile","Razer","Simsiz",2250000,10,"Windows PC"],
["Razer BlackWidow V4 TKL","Razer","Mexanik",1850000,12,"Windows PC"],
["Razer DeathStalker V2 Pro","Razer","Simsiz",2650000,15,"Windows PC"],
["Razer DeathStalker V2 TKL","Razer","Simsiz",2150000,10,"Windows PC"],
["Razer DeathStalker V2","Razer","Gaming",1850000,8,"Windows PC"],
["Razer Ornata V3","Razer","Membranali",950000,10,"Windows PC"],
["Razer Ornata V3 TKL","Razer","Membranali",850000,8,"Windows PC"],
["Razer Ornata V3 X","Razer","Membranali",750000,5,"Windows PC"],
["Redragon K596","Redragon","Gaming",1150000,12,"Windows PC"],
["Redragon K552 Kumara","Redragon","Mexanik",650000,10,"Windows PC"],
["Redragon K617 Fizz","Redragon","Gaming",580000,8,"Windows PC"],
["Redragon K530 Draconic","Redragon","Simsiz",850000,10,"Windows / Android"],
["Redragon K588","Redragon","Gaming",950000,8,"Windows PC"],
["Redragon K556","Redragon","Mexanik",1050000,10,"Windows PC"],
["Logitech G Pro X TKL","Logitech","Gaming",2100000,15,"Windows PC"],
["Logitech G213 Prodigy","Logitech","Membranali",850000,8,"Windows PC"],
["Logitech G915 Lightspeed","Logitech","Simsiz",2750000,15,"Windows / Mac"],
["Logitech G512 Carbon","Logitech","Mexanik",1450000,10,"Windows PC"],
["Logitech G413 SE","Logitech","Mexanik",1150000,8,"Windows PC"],
["Logitech G715 Wireless","Logitech","Simsiz",2250000,12,"Windows / Mac"],
["Logitech MX Keys S","Logitech","Simsiz",1650000,10,"Windows / Mac"],
["Logitech K380","Logitech","Simsiz",550000,5,"Windows / Mac / Android"],
["Corsair K70 Pro","Corsair","Gaming",2250000,15,"Windows PC"],
["Corsair K100 RGB","Corsair","Mexanik",3100000,15,"Windows PC"],
["Corsair K65 Mini","Corsair","Gaming",1250000,10,"Windows PC"],
["Corsair K55 RGB Pro","Corsair","Membranali",850000,8,"Windows PC"],
["Corsair K70 RGB MK.2","Corsair","Mexanik",1750000,12,"Windows PC"],
["Keychron K2","Keychron","Mexanik",1150000,10,"Windows / Mac"],
["Keychron K4","Keychron","Mexanik",1350000,8,"Windows / Mac"],
["Keychron K6","Keychron","Simsiz",1450000,10,"Windows / Mac"],
["Keychron K8 Pro","Keychron","Mexanik",1750000,12,"Windows / Mac"],
["Keychron K10","Keychron","Mexanik",1550000,8,"Windows / Mac"],
["ASUS ROG Strix Scope II","ASUS","Gaming",2350000,12,"Windows PC"],
["ASUS ROG Azoth","ASUS","Simsiz",3250000,15,"Windows PC"],
["HyperX Alloy Origins","HyperX","Mexanik",1350000,10,"Windows PC"],
["SteelSeries Apex 3","SteelSeries","Membranali",950000,8,"Windows PC"]
];

// Rasmlarni faqat haqiqiy, alohida model fotosuratlari bilan to'ldiring.
// 20 ta tekshirilgan rasm manbasi mavjud. Qolgan modellar uchun
// bir xil rasmni qayta ishlatmaslik maqsadida alohida rasm URL talab qilinadi.

const products = names.map((x,i)=>({
  id:i+1,
  name:x[0],
  brand:x[1],
  category:x[2],
  price:x[3],
  discount:x[4],
  pc:x[5],
  image:imageList[i] || ""
}));

let cart=[];
let activeCategory="Barchasi";
let promo=0;
let promoCode="";
let slide=0;
let slideTimer;
const $=id=>document.getElementById(id);
const money=n=>Math.round(n).toLocaleString("uz-UZ")+" so‘m";
const salePrice=p=>p.price*(1-p.discount/100);

// Mahsulotlarni chiqarish
function renderProducts(){
  const search=$("searchInput").value.toLowerCase();
  let result=products.filter(p=>
    (activeCategory==="Barchasi"||p.category===activeCategory)&&
    (p.name.toLowerCase().includes(search)||
     p.brand.toLowerCase().includes(search)||
     p.pc.toLowerCase().includes(search))
  );

  if($("sortSelect").value==="cheap")result.sort((a,b)=>salePrice(a)-salePrice(b));
  if($("sortSelect").value==="expensive")result.sort((a,b)=>salePrice(b)-salePrice(a));

  $("productGrid").innerHTML=result.map(p=>`
    <article class="product-card">
      ${p.discount?`<span class="sale">-${p.discount}%</span>`:""}
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy"
          onerror="this.parentElement.innerHTML='<span style=&quot;color:#00e5ff;font-weight:800&quot;>⌨ ${p.brand}</span>'">
      </div>
      <div class="product-info">
        <span class="product-brand">${p.brand} / ${p.category}</span>
        <h3>${p.name}</h3>
        <p>Qulay dizayn, sifatli tugmalar va kundalik foydalanish uchun.</p>
        <div class="compat">💻 Mos kompyuter: ${p.pc}</div>
        <div class="price-line">
          <span class="price">${money(salePrice(p))}</span>
          ${p.discount?`<span class="old-price">${money(p.price)}</span>`:""}
        </div>
        <button class="add-btn" onclick="addToCart(${p.id})">＋ SAVATCHAGA QO‘SHISH</button>
      </div>
    </article>
  `).join("")||"<p>Mahsulot topilmadi.</p>";
}

$("filters").addEventListener("click",e=>{
  const b=e.target.closest("button[data-cat]");
  if(!b)return;
  document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
  b.classList.add("active");
  activeCategory=b.dataset.cat;
  renderProducts();
});
$("searchInput").addEventListener("input",renderProducts);
$("sortSelect").addEventListener("change",renderProducts);

// Savatcha
function addToCart(id){
  const found=cart.find(x=>x.id===id);
  if(found)found.qty++;
  else cart.push({id,qty:1});
  updateCart();
}

function changeQty(id,delta){
  const item=cart.find(x=>x.id===id);
  if(!item)return;
  item.qty+=delta;
  if(item.qty<=0)cart=cart.filter(x=>x.id!==id);
  updateCart();
}

function removeItem(id){
  cart=cart.filter(x=>x.id!==id);
  updateCart();
}

function getTotal(){
  return cart.reduce((sum,item)=>{
    const p=products.find(x=>x.id===item.id);
    return sum+salePrice(p)*item.qty;
  },0);
}

function updateCart(){
  $("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
  $("cartItems").innerHTML=cart.length?cart.map(item=>{
    const p=products.find(x=>x.id===item.id);
    return `<div class="cart-item">
      <div><p><b>${p.name}</b></p><p>${money(salePrice(p))}</p><p>Soni: ${item.qty}</p></div>
      <div class="cart-actions">
        <button onclick="changeQty(${p.id},-1)">−</button>
        <button onclick="changeQty(${p.id},1)">+</button>
        <button class="remove" onclick="removeItem(${p.id})">×</button>
      </div>
    </div>`;
  }).join(""):"<p>Savatcha bo‘sh.</p>";

  const total=getTotal();
  const discount=Math.round(total*promo/100);
  $("subtotal").textContent=money(total);
  $("discountAmount").textContent=money(discount);
  $("grandTotal").textContent=money(total-discount);
}

function openCart(){
  updateCart();
  $("cartModal").classList.add("show");
}
function closeCart(){$("cartModal").classList.remove("show");}

// Promokod
$("promoBtn").addEventListener("click",()=>{
  const code=$("promoInput").value.trim().toUpperCase();
  const codes={KEY10:10,GAMING15:15,SALE20:20};

  if(codes[code]){
    promo=codes[code];
    promoCode=code;
    $("promoMessage").textContent=`✓ ${promo}% chegirma qo‘llandi!`;
    $("promoMessage").style.color="#00e5a0";
  }else{
    promo=0;
    promoCode="";
    $("promoMessage").textContent="✕ Promokod noto‘g‘ri!";
    $("promoMessage").style.color="#ff426b";
  }
  updateCart();
});

// Buyurtma
function checkout(){
  if(!cart.length){alert("Savatcha bo‘sh!");return;}
  closeCart();
  $("orderModal").classList.add("show");
}
function closeOrder(){$("orderModal").classList.remove("show");}

$("orderForm").addEventListener("submit",e=>{
  e.preventDefault();
  const order={
    name:$("customerName").value.trim(),
    phone:$("customerPhone").value.trim(),
    address:$("customerAddress").value.trim(),
    note:$("customerNote").value.trim(),
    items:cart.map(item=>{
      const p=products.find(x=>x.id===item.id);
      return `${p.name} x ${item.qty}`;
    }),
    promo:promoCode,
    total:money(getTotal()*(1-promo/100))
  };

  console.log("BUYURTMA:",order);
  alert("Rahmat, "+order.name+"! Buyurtmangiz qabul qilindi.");

  cart=[];
  promo=0;
  promoCode="";
  $("orderForm").reset();
  $("promoInput").value="";
  $("promoMessage").textContent="KEY10 · GAMING15 · SALE20";
  updateCart();
  closeOrder();
});

// Tun / kunduz
$("themeBtn").addEventListener("click",()=>{
  document.body.classList.toggle("light");
  $("themeBtn").textContent=
    document.body.classList.contains("light")?"☾":"☀";
});

// Mobil navbar
$("menuBtn").addEventListener("click",()=>{
  $("navbar").classList.toggle("open");
});
document.querySelectorAll("#navbar a").forEach(a=>{
  a.addEventListener("click",()=>$("navbar").classList.remove("open"));
});

// Haqiqiy avtomatik carousel
const track=$("carouselTrack");
const totalSlides=track.children.length;

function showSlide(){
  track.style.transform=`translateX(-${slide*100}%)`;
  $("sliderProgress").style.width=`${(slide+1)/totalSlides*100}%`;
}
function nextSlide(){
  slide=(slide+1)%totalSlides;
  showSlide();
}
function prevSlide(){
  slide=(slide-1+totalSlides)%totalSlides;
  showSlide();
}
function startCarousel(){
  clearInterval(slideTimer);
  slideTimer=setInterval(nextSlide,5000);
}
$("nextSlide").addEventListener("click",()=>{
  nextSlide();
  startCarousel();
});
$("prevSlide").addEventListener("click",()=>{
  prevSlide();
  startCarousel();
});

// Boshlash
renderProducts();
updateCart();
showSlide();
startCarousel();
