/* =========================================================
   SURAIYA - FINAL PRODUCT PAGE JAVASCRIPT
   ========================================================= */


document.addEventListener(
    "DOMContentLoaded",
    function () {


        /* =========================
           GET PRODUCT
           ========================= */

        const urlParams =
            new URLSearchParams(
                window.location.search
            );


        const productId =
            urlParams.get("id") || "1";


        let product = null;


        if (
            typeof getProductById ===
            "function"
        ) {

            product =
                getProductById(productId);

        }


        if (!product) {

            return;

        }


        /* =========================
           PRODUCT INFORMATION
           ========================= */

        const nameElement =
            document.getElementById(
                "product-name"
            );


        const categoryElement =
            document.getElementById(
                "product-category"
            );


        const priceElement =
            document.getElementById(
                "product-price"
            );


        const descriptionElement =
            document.getElementById(
                "product-description"
            );


        if (nameElement) {

            nameElement.textContent =
                product.name;

        }


        if (categoryElement) {

            categoryElement.textContent =
                product.category.toUpperCase();

        }


        if (priceElement) {

            priceElement.textContent =
                "PKR " +
                Number(
                    product.price
                ).toLocaleString();

        }


        if (descriptionElement) {

            descriptionElement.textContent =
                product.description;

        }


        /* =========================
           PRODUCT VISUAL
           ========================= */

        const productImage =
            document.querySelector(
                ".product-large-image"
            );


        if (productImage) {

            const productClass =
                "product-" +
                product.id;


            productImage.classList.add(
                productClass
            );

        }


        /* =========================
           QUANTITY
           ========================= */

        let quantity = 1;


        const quantityDisplay =
            document.getElementById(
                "product-quantity"
            );


        const plusButton =
            document.getElementById(
                "quantity-plus"
            );


        const minusButton =
            document.getElementById(
                "quantity-minus"
            );


        function updateQuantity() {

            if (quantityDisplay) {

                quantityDisplay.textContent =
                    quantity;

            }

        }


        if (plusButton) {

            plusButton.addEventListener(
                "click",
                function () {

                    quantity++;

                    updateQuantity();

                }
            );

        }


        if (minusButton) {

            minusButton.addEventListener(
                "click",
                function () {

                    if (quantity > 1) {

                        quantity--;

                    }

                    updateQuantity();

                }
            );

        }


        /* =========================
           ADD TO CART
           ========================= */

        const addButton =
            document.getElementById(
                "product-add-button"
            );


        if (addButton) {

            addButton.addEventListener(
                "click",
                function () {


                    if (
                        typeof addToCart !==
                        "function"
                    ) {

                        alert(
                            "Cart system is not available."
                        );

                        return;

                    }


                    for (
                        let i = 0;
                        i < quantity;
                        i++
                    ) {

                        addToCart(
                            product.name,
                            product.price
                        );

                    }


                    alert(
                        quantity +
                        " × " +
                        product.name +
                        " added to your cart!"
                    );

                }
            );

        }

    }
);