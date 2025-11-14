var productsincart = localStorage.getItem("productsincart")
var allproducts = document.querySelector(".products")

if(productsincart){
    var item = JSON.parse(productsincart);
    drawCartProducts(item)
}
function drawCartProducts(products){
     var y = products.map((item) => {
        return`
         <div class="product-item">

                <img class="product-item-image" src="${(item.imageurl)}" alt="">
                <div class="product-item-desc">
                   <p class="bw"><strong>${(item.title)}</strong></p>
                    <p class="price">price: ${(item.price)}</p>
                </div>          

                 <div class="product-item-actions">
                    <button class="add-to-cart" onClick="removeFromCart(${item.id})">Remove From Cart</button>  
                    
                 </div>   
            </div>    
              `
    })

    allproducts.innerHTML = y;
}


document.addEventListener("DOMContentLoaded", () => {
  let products = JSON.parse(localStorage.getItem("productsincart")) || [];
  drawCartProducts(products);
  calculateTotalPrice(products);
});

function drawCartProducts(products) {
  let allproducts = document.querySelector(".products");
  allproducts.innerHTML = "";

  products.forEach(item => {
    allproducts.innerHTML += `
      <div class="product-item">
        <img class="product-item-image" src="${item.imageurl}" alt="">
        <div class="product-item-desc">
          <p class="bw"><strong>${item.title}</strong></p>
          <p class="price">Price: ${item.price}</p>
        </div>
      </div>
    `;
  });
}

// ✅ دالة حساب المجموع
function calculateTotalPrice(products) {
  let total = 0;

  products.forEach(item => {
    // شيل علامة الدولار وحوّل الرقم
    total += Number(item.price.replace("$", ""));
  });

  document.getElementById("totalPrice").textContent = total;
}




// -----------------------------
// عرض المنتجات داخل الكارت
// -----------------------------
var allproducts = document.querySelector(".products");

function drawCartProducts(products) {
  if (products.length === 0) {
    allproducts.innerHTML = "<p>No products in cart 🛒</p>";
    return;
  }

  let y = products.map((item) => {
    return `
      <div class="product-item">
        <img class="product-item-image" src="${item.imageurl}" alt="">
        <div class="product-item-desc">
          <p class="bw"><strong>${(item.title)}</strong></p>
            <p class="price">price: ${(item.price)}</p>
        </div>          
        <div class="product-item-actions">
          <button class="add-to-cart" onClick="removeFromCart(${item.id})">Remove From Cart</button>  
          <i class="far fa-heart" onclick="addToFavorites(${item.id})"></i>
        </div>   
      </div>    
    `;
  }).join("");

  allproducts.innerHTML = y;
}

document.addEventListener("DOMContentLoaded", () => {
  var productsincart = JSON.parse(localStorage.getItem("productsincart")) || [];
  drawCartProducts(productsincart);
});


// -----------------------------
// إزالة منتج من الكارت
// -----------------------------
function removeFromCart(id) {
  let productsincart = JSON.parse(localStorage.getItem("productsincart")) || [];
  productsincart = productsincart.filter((p) => p.id !== id);
  localStorage.setItem("productsincart", JSON.stringify(productsincart));
  drawCartProducts(productsincart);
}


var cartproductdiv = document.querySelector(".carts-product div")
var badge = document.querySelector(".badge")

var addeditem = localStorage.getItem("productsincart") 
      ? JSON.parse(localStorage.getItem("productsincart")) 
      : [];

if(addeditem.length){
    addeditem.map(item =>{
        cartproductdiv.innerHTML += `<p>${item.title}</p>`;
    })
    badge.style.display = "block";
    badge.innerHTML = addeditem.length;
} else {
    badge.style.display = "none";
}



// -----------------------------
// إعداد المتغيرات
// -----------------------------



