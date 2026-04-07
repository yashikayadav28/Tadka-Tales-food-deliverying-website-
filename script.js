let cart = []
let selectedItem = {}
let qty = 1
let selectedOffer = null
let discountAmount = 0

function openPopup(name, price, img){

selectedItem = {
name: name,
price: price,
img: img
}

qty = 1

document.getElementById("popup").style.display = "flex"
document.getElementById("popup-name").innerText = name
document.getElementById("popup-price").innerText = price
document.getElementById("popup-img").src = img
document.getElementById("quantity").innerText = qty
}

function closePopup(){
document.getElementById("popup").style.display = "none"
}

function increaseQty(){
qty++
document.getElementById("quantity").innerText = qty
}

function decreaseQty(){
if(qty > 1){
qty--
document.getElementById("quantity").innerText = qty
}
}

function addItemToCart(){

let existingItem = cart.find(item => item.name === selectedItem.name)

if(existingItem){
existingItem.quantity += qty
}
else{
cart.push({
name: selectedItem.name,
price: selectedItem.price,
img: selectedItem.img,
quantity: qty
})
}
function claimOffer(code, discount, minOrder){

selectedOffer = {
code: code,
discount: discount,
minOrder: minOrder
}

document.getElementById("offer-message").innerText =
"✅ Offer claimed successfully! It will be applied at checkout."

displayCart()
}
displayCart()
closePopup()
}

function displayCart(){

let cartItems = document.getElementById("cart-items")
let total = 0
discountAmount = 0

cartItems.innerHTML = ""

cart.forEach((item, index)=>{

let li = document.createElement("li")
li.innerHTML = `${item.name} - ${item.price} x ${item.quantity}`

let btn = document.createElement("button")
btn.innerText = "Remove"
btn.onclick = function(){
removeItem(index)
}

li.appendChild(btn)
cartItems.appendChild(li)

let itemPrice = parseInt(item.price.replace("₹",""))
total += itemPrice * item.quantity
})

/* APPLY OFFER */
if(selectedOffer && total >= selectedOffer.minOrder){

if(selectedOffer.code === "tenpercent"){
discountAmount = Math.floor((total * selectedOffer.discount) / 100)
}
else{
discountAmount = selectedOffer.discount
}

document.getElementById("offer-applied-text").innerText =
"Offer Applied: " + selectedOffer.code.toUpperCase()
}
else if(selectedOffer && total < selectedOffer.minOrder){
discountAmount = 0
document.getElementById("offer-applied-text").innerText =
"Offer selected, but minimum order not reached"
}
else{
document.getElementById("offer-applied-text").innerText = "Offer: None"
}

let finalTotal = total - discountAmount

document.getElementById("discount-price").innerText = "Discount: ₹" + discountAmount
document.getElementById("total-price").innerText = "Total: ₹" + finalTotal
document.getElementById("cart-count").innerText = cart.length
}
function removeItem(index){
cart.splice(index,1)
displayCart()
}

function toggleCart(){
let cartBox = document.getElementById("cart-box")

if(cartBox.style.display === "block"){
cartBox.style.display = "none"
}
else{
cartBox.style.display = "block"
}
}

function confirmOrder(){

if(cart.length === 0){
alert("Your cart is empty!")
return
}

let total = 0

cart.forEach(item=>{
let itemPrice = parseInt(item.price.replace("₹",""))
total += itemPrice * item.quantity
})

document.getElementById("confirm-total").innerText = "₹" + total
document.getElementById("order-id").innerText = "#TT" + Math.floor(1000 + Math.random() * 9000)

document.getElementById("order-confirm-section").style.display = "flex"
document.getElementById("order-confirm-section").scrollIntoView({behavior:"smooth"})

cart = []
displayCart()

document.getElementById("cart-box").style.display = "none"
}

function goToPayment(){

if(cart.length === 0){
alert("Your cart is empty!")
return
}

let total = 0

cart.forEach(item=>{
let itemPrice = parseInt(item.price.replace("₹",""))
total += itemPrice * item.quantity
})

let finalTotal = total - discountAmount

localStorage.setItem("cartData", JSON.stringify(cart))
localStorage.setItem("discountAmount", discountAmount)
localStorage.setItem("finalTotal", finalTotal)
localStorage.setItem("selectedOffer", selectedOffer ? selectedOffer.code : "None")

window.location.href = "payment.html"
}

function goHome(){
window.scrollTo({top:0, behavior:"smooth"})
document.getElementById("order-confirm-section").style.display = "none"
}

function orderMore(){
document.getElementById("order-confirm-section").style.display = "none"
document.getElementById("menu").scrollIntoView({behavior:"smooth"})
}

function filterFood(category){

let items = document.querySelectorAll(".food-card")

items.forEach(item=>{

if(category === "all"){
item.style.display = "block"
}
else if(item.classList.contains(category)){
item.style.display = "block"
}
else{
item.style.display = "none"
}

})
}