// localStorage.setItem("first watch" , "Rolex")           //عشان تخزن البيانات اللى عندك
// console.log(localStorage.getItem("first watch"))        // عشان تستدعى البيانات اللى انت خزنتها

// localStorage.removeItem("first watch")                  //عشان لو عاوز تحذف البيانات اللى انت عاوز تحذفها

// localStorage.clear()                                    //دى لو عاوز تحذف جميع البيانات

////////////////////////////////////////////////////////////////////////////

var userinfo = document.querySelector("#user-info")

var userdata = document.querySelector("#user")

var links =   document.querySelector("#link")

if(localStorage.getItem ("username")){
    links.remove()
    userinfo.style.display = "flex"
    userdata.innerHTML = localStorage.getItem("username")
    
}
//دى رصة محفوظة بتتكتب
///////////////////////////////////////////////////////////////////////////
var logoutbtn = document.querySelector("#logout")
logoutbtn.addEventListener ("click" , function(){
    localStorage.clear();
    setTimeout(() => {
        window.location = "Login.html";
    } , 1000)
})
const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", function() {
    const searchTerm = this.value.toLowerCase();

    // نجيب كل المنتجات العادية اللي في الصفحة
    const allProductItems = document.querySelectorAll(".product-item:not(.favourite)");

    allProductItems.forEach(item => {
        const title = item.querySelector(".bw").textContent.toLowerCase();

        if(title.includes(searchTerm)){
            item.style.display = "flex"; // أو "block" حسب التنسيق عندك
        } else {
            item.style.display = "none";
        }
    });
});


var allproducts = document.querySelector(".products")
var products = [
    {
        id : 1,
        title : " Wristwatch",
        price : "$400",
        imageurl : "download (2).jpg",
    },
    {
        id : 2,
        title :  " Wristwatch",
         price : "$500",
        imageurl : "download.jpg",
    },
    {
        id : 3,
        title :  " Wristwatch",
         price : "$300",
        imageurl : "cl10.jpg",
    },

    {
        id : 4,
        title :  " Accessories",
         price : "$900",
        imageurl : "س1.jpeg",
    },
    {
        id : 5,
        title :  "  Accessories",
         price : "$700",
        imageurl : "س2.jpeg",
    },
    {
        id : 6,
        title :  " Accessories",
         price : "$1000",
        imageurl : "س3.jpeg",
    },
   {
        id : 7,
        title :  " Silver ring",
         price : "$1000",
        imageurl : "p1.jpeg",
    },
    {
        id : 8,
        title :  " Silver ring",
         price : "$950",
        imageurl : "p2.jpeg",
    },
    {
        id : 9,
        title :  " Silver ring",
         price : "$850",
        imageurl : "p3.jpeg",
    },
   
]


function drawitems(){
    var y = products.map((item) => {
        return`
         <div class="product-item">

                <img class="product-item-image" src="${(item.imageurl)}" alt="">
                <div class="product-item-desc">
                    <p class="bw"><strong>${(item.title)}</strong></p>
                    <p class="price">price: ${(item.price)}</p>
                </div>          

                 <div class="product-item-actions">
                
                    <button class="add-to-cart" onClick="addtocart(${item.id})">Add to cart</button>  
               <i class="far fa-heart" onclick="addToFavorites(${item.id})"></i>


                 </div>   
            </div>    
              `
    })

    allproducts.innerHTML = y;
}
drawitems ()



var cartproductdiv = document.querySelector(".carts-product div")
var badge = document.querySelector(".badge")


// var addeditem = [];
var addeditem = localStorage.getItem("productsincart") ? JSON.parse(localStorage.getItem("productsincart")) : [];

if(addeditem){
    addeditem.map(item =>{
        cartproductdiv.innerHTML += `<p>${item.title}</p>`;
    })
    badge.style.display = "block";
     badge.innerHTML= addeditem.length;
}
    if(localStorage.getItem=("username")){
       function addtocart(id){
    var choosennitem = products.find((item) => item.id== id);
    cartproductdiv.innerHTML += `<p>${choosennitem.title}</p> `

    addeditem = [...addeditem , choosennitem]
    localStorage.setItem("productsincart" , JSON.stringify(addeditem))

    var cartproductlength = document.querySelectorAll(".carts-product div p")
    badge.style.display="block";
    badge.innerHTML= cartproductlength.length;
}

    }else{
        window.location= "Login.html"
    }
////////////////////////////////////////////////////////////////////////////
 var shoppingcarticon = document.querySelector(".shopping-cart")
 var cartsproduct = document.querySelector(".carts-product")
 shoppingcarticon.addEventListener("click" , opencart)

 function opencart(){
    if(cartproductdiv.innerHTML !=""){
        if(cartsproduct.style.display=="block"){
            cartsproduct.style.display="none"
        }else{
            cartsproduct.style.display="block"
        }

    }
 }


 


