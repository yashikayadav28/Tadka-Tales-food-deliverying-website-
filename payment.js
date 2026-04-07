window.onload = function(){

selectMethod('card')

let cart = JSON.parse(localStorage.getItem("cartData")) || []
let discount = localStorage.getItem("discountAmount") || 0
let finalTotal = localStorage.getItem("finalTotal") || 0
let selectedOffer = localStorage.getItem("selectedOffer") || "None"

let paymentCartItems = document.getElementById("payment-cart-items")

paymentCartItems.innerHTML = ""

cart.forEach(item=>{
let li = document.createElement("li")
li.innerText = `${item.name} - ${item.price} x ${item.quantity}`
paymentCartItems.appendChild(li)
})

document.getElementById("payment-offer").innerText = selectedOffer
document.getElementById("payment-discount").innerText = "₹" + discount
document.getElementById("payment-total").innerText = "₹" + finalTotal
}

function selectMethod(method){

document.getElementById("card-form").style.display = "none"
document.getElementById("upi-form").style.display = "none"
document.getElementById("cod-form").style.display = "none"

document.querySelectorAll(".payment-options button")
.forEach(btn => btn.classList.remove("active"))

if(method === "card"){
document.getElementById("card-form").style.display = "flex"
document.querySelectorAll(".payment-options button")[0].classList.add("active")
}
else if(method === "upi"){
document.getElementById("upi-form").style.display = "flex"
document.querySelectorAll(".payment-options button")[1].classList.add("active")
}
else{
document.getElementById("cod-form").style.display = "flex"
document.querySelectorAll(".payment-options button")[2].classList.add("active")
}

}

function payNow(){

let cardVisible = document.getElementById("card-form").style.display === "flex"
let upiVisible = document.getElementById("upi-form").style.display === "flex"
let codVisible = document.getElementById("cod-form").style.display === "flex"

if(!cardVisible && !upiVisible && !codVisible){
alert("Please select a payment method!")
return
}

if(cardVisible){
alert("🎉 Payment Successful!\nYour order has been placed.")
}
else if(upiVisible){
alert("🎉 UPI Payment Successful!\nYour order has been placed.")
}
else if(codVisible){
alert("🎉 Order Placed Successfully!\nPay cash on delivery 💵")
}
localStorage.removeItem("cartData")
window.location.href = "index.html"

}
function loadOrderSummary(){

let cart = JSON.parse(localStorage.getItem("cartData")) || []
let summaryItems = document.getElementById("summary-items")
let summaryTotal = document.getElementById("summary-total")

let total = 0
summaryItems.innerHTML = ""

cart.forEach(item => {
let itemPrice = parseInt(item.price.replace("₹",""))
let itemTotal = itemPrice * item.quantity
total += itemTotal

let li = document.createElement("li")
li.innerText = `${item.name} × ${item.quantity} = ₹${itemTotal}`
summaryItems.appendChild(li)
})

summaryTotal.innerHTML = `<strong>Total: ₹${total}</strong>`
}

