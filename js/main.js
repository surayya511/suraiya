```javascript
/* =========================================================
   SURAIYA - MAIN JAVASCRIPT
   ========================================================= */


/* =========================================================
   MOBILE NAVIGATION
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const header = document.querySelector(".header");
    const navbar = document.querySelector(".navbar");

    if (!header || !navbar) {
        return;
    }


    // Prevent creating the menu button more than once

    if (document.querySelector(".mobile-menu-button")) {
        return;
    }


    const menuButton =
        document.createElement("button");

    menuButton.className =
        "mobile-menu-button";

    menuButton.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

    menuButton.innerHTML = "☰";


    const headerActions =
        document.querySelector(".header-actions");


    if (headerActions) {

        header.insertBefore(
            menuButton,
            headerActions
        );

    } else {

        header.appendChild(menuButton);

    }


    menuButton.addEventListener(
        "click",
        function () {

            navbar.classList.toggle(
                "mobile-open"
            );


            if (
                navbar.classList.contains(
                    "mobile-open"
                )
            ) {

                menuButton.innerHTML = "✕";

            } else {

                menuButton.innerHTML = "☰";

            }

        }
    );


    navbar
        .querySelectorAll("a")
        .forEach(function (link) {

            link.addEventListener(
                "click",
                function () {

                    navbar.classList.remove(
                        "mobile-open"
                    );

                    menuButton.innerHTML =
                        "☰";

                }
            );

        });

});


/* =========================================================
   SEARCH
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const searchIcon =
        document.querySelector(".search-icon");


    if (!searchIcon) {
        return;
    }


    searchIcon.addEventListener(
        "click",
        function (event) {

            event.preventDefault();


            const searchText =
                prompt(
                    "What are you looking for?"
                );


            if (!searchText) {
                return;
            }


            const search =
                searchText
                    .toLowerCase()
                    .trim();


            if (
                search.includes("women") ||
                search.includes("dress") ||
                search.includes("blazer") ||
                search.includes("fashion set")
            ) {

                window.location.href =
                    "shop.html?category=women";

            }

            else if (
                search.includes("men") ||
                search.includes("jacket") ||
                search.includes("streetwear") ||
                search.includes("outfit")
            ) {

                window.location.href =
                    "shop.html?category=men";

            }

            else if (
                search.includes("shoe") ||
                search.includes("sneaker") ||
                search.includes("heel")
            ) {

                window.location.href =
                    "shop.html?category=shoes";

            }

            else {

                window.location.href =
                    "shop.html";

            }

        }
    );

});


/* =========================================================
   NEWSLETTER FORM
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const forms =
        document.querySelectorAll(
            ".newsletter form"
        );


    forms.forEach(function (form) {

        form.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const input =
                    form.querySelector("input");


                if (
                    !input ||
                    !input.value.trim()
                ) {

                    alert(
                        "Please enter your email address."
                    );

                    return;
                }


                const email =
                    input.value.trim();


                if (!email.includes("@")) {

                    alert(
                        "Please enter a valid email address."
                    );

                    return;
                }


                alert(
                    "Thank you for joining the SURAIYA community!"
                );


                input.value = "";

            }
        );

    });

});


/* =========================================================
   CONTACT FORM
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const contactForm =
        document.querySelector(
            ".contact-form form"
        );


    if (!contactForm) {
        return;
    }


    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            alert(
                "Thank you for contacting SURAIYA. We will get back to you soon!"
            );


            contactForm.reset();

        }
    );

});


/* =========================================================
   CURRENT YEAR
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const yearElements =
        document.querySelectorAll(
            ".current-year"
        );


    yearElements.forEach(function (element) {

        element.textContent =
            new Date().getFullYear();

    });

});


/* =========================================================
   SCROLL ANIMATION
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const elements =
        document.querySelectorAll(
            ".product-card, .category-card, .feature, .shop-product-card, .value-card, .faq-card"
        );


    if (!elements.length) {
        return;
    }


    if (
        !("IntersectionObserver" in window)
    ) {

        elements.forEach(function (element) {

            element.style.opacity = "1";

            element.style.transform =
                "translateY(0)";

        });

        return;
    }


    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(
                    function (entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "show-element"
                            );


                            entry.target.style.opacity =
                                "1";


                            entry.target.style.transform =
                                "translateY(0)";


                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.12
            }
        );


    elements.forEach(function (element) {

        element.style.opacity = "0";

        element.style.transform =
           