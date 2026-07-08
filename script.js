
let button = document.getElementById("add")
let products = []
function addp(){
    let product={
    "pname":document.getElementById("pname").value,
    "pprice":document.getElementById("pprice").value,
}

products.push(product)
console.log(products);
document.getElementById("name+food").innerText = product.pname
document.getElementById("food+price").innerText = product.pprice



}

