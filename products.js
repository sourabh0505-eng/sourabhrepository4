let data = [
  {name:"Milk",price:20,cat:"milk",img:"https://via.placeholder.com/150?text=Milk"},
  {name:"Cheese",price:50,cat:"cheese",img:"https://via.placeholder.com/150?text=Cheese"},
  {name:"Butter",price:30,cat:"milk",img:"https://via.placeholder.com/150?text=Butter"}
];

let temp = [...data];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(i){
  cart.push(temp[i]);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert("Added to Cart ✅");
}

function updateCartCount(){
  let el = document.getElementById("cartCount");
  if(el) el.innerText = cart.length;
}

function show(){
  let div = document.getElementById("products");
  div.innerHTML = "";

  temp.forEach((p,i)=>{
   div.innerHTML += `
<div class="card">
  <img src="${p.img}">
  <h3>${p.name}</h3>
  <p>💰 ₹${p.price}</p>
  <button onclick="addToCart(${i})">Add to Cart</button>
</div>`;
  });
}

function filter(c){
  temp = c=="all"?data:data.filter(x=>x.cat==c);
  show();
}

function sort(type){
  temp.sort((a,b)=> type=="low"?a.price-b.price:b.price-a.price);
  show();
}

show();
updateCartCount();