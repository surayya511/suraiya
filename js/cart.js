// ==========================================
// SURAIYA - COMPLETE CART SYSTEM
// ==========================================

let cart = JSON.parse(localStorage.getItem("suraiyaCart")) || [];

// ------------------------------------------
// ADD PRODUCT TO CART
// ------------------------------------------
function addToCart(productName, productPrice) {

    let existingProduct = cart.find(
        product => product.name === productName
    );

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: productPrice,
            quantity: 1
        });
    }

    localStorage.setItem("suraiyaCart", JSON.stringify(cart));

    updateCartCount();

    alert(productName + " has been added to your cart!");
}


// ------------------------------------------
// UPDATE CART NUMBER
// ------------------------------------------
function updateCartCount() {

    const cartCount = document.getElementById("cart-count");

    if (!cartCount) return;

    let totalItems = 0;

    cart.forEach(function(product) {
        totalItems += product.quantity;
    });

    cartCount.textContent = totalItems;
}


// ------------------------------------------
// DISPLAY PRODUCTS ON CART PAGE
// ------------------------------------------
function displayCart() {

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛍</div>
                <h2>Your Cart Is Empty</h2>
                <p>You haven't added anything to your cart yet.</p>
                <a href="shop.html" class="continue-shopping">
                    CONTINUE SHOPPING
                </a>
            </div>
        `;

        if (cartTotal) {
            cartTotal.textContent = "PKR 0";
        }

        return;
    }

    let total = 0;

    cart.forEach(function(product, index) {

        let productTotal = product.price * product.quantity;

        total += productTotal;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div class="cart-product-image">
                    <span>SURAIYA</span>
                </div>

                <div class="cart-product-info">

                    <h3>${product.name}</h3>

                    <p class="cart-price">
                        PKR ${product.price.toLocaleString()}
                    </p>

                </div>

                <div class="quantity-box">

                    <button onclick="decreaseQuantity(${index})">
                        −
                    </button>

                    <span>${product.quantity}</span>

                    <button onclick="increaseQuantity(${index})">
                        +
                    </button>

                </div>

                <div class="cart-product-total">
                    PKR ${productTotal.toLocaleString()}
                </div>

                <button
                    class="remove-cart"
                    onclick="removeFromCart(${index})">
                    REMOVE
                </button>

            </div>
        `;
    });

    if (cartTotal) {
        cartTotal.textContent = "PKR " + total.toLocaleString();
    }
}


// ------------------------------------------
// INCREASE QUANTITY
// ------------------------------------------
function increaseQuantity(index) {

    cart[index].quantity += 1;

    saveCart();
}


// ------------------------------------------
// DECREASE QUANTITY
// ------------------------------------------
function decreaseQuantity(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity -= 1;

    } else {

        cart.splice(index, 1);
    }

    saveCart();
}


// ------------------------------------------
// REMOVE PRODUCT
// ------------------------------------------
function removeFromCart(index) {

    cart.splice(index, 1);

    saveCart();
}


// ------------------------------------------
// SAVE CART
// ------------------------------------------
function saveCart() {

    localStorage.setItem(
        "suraiyaCart",
        JSON.stringify(cart)
    );

    updateCartCount();

    displayCart();
}


// ------------------------------------------
// PAGE LOAD
// ------------------------------------------
document.addEventListener("DOMContentLoaded", function() {

    updateCartCount();

    displayCart();

});