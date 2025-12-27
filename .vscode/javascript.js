let art=JSON.parse(local.storage.getItem("cart"))||[];
function login(e){
    e.preventDefault();
    window.location.href = "catalog.html";

}

function register(e){
    e.preventDefault();
    alert("Registration Successful");
window.location.href = "file.html";
}
function addT0Cart(name,price){
    cart.push({ name,price});
    local.storage.setItem("cart",JSON.stringify(cart));
    alert("Added to cart");
}
function localcart(){
    const cartDiv = document.getElementById("cart");
    if(!cartDiv) return;
    let total =0;
    cartDiv.innerHTML ="";
    cart.forEach(item=> {
        total +=item.price;
        cartDiv.innerHTML +='<div>${item.name}- ₹${item.price}</div>';
    })
    function loadcart(){
 
    document.getElementById("total").innerText = "Total: ₹" + total;
}
}