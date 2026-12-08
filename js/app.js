
// ==========================================
// WALLCRAFT WEBSITE
// Beginner-Friendly JavaScript
// ==========================================


// ==========================================
// 1. LOCAL STORAGE KEYS
// ==========================================

const CART_KEY = "wallcraft-cart";
const WISHLIST_KEY = "wallcraft-wishlist";


// ==========================================
// 2. FORMAT PRICE
// ==========================================

function money(price) {
    return "Rs. " + Number(price).toLocaleString("en-IN");
}


// ==========================================
// 3. PAGE AND IMAGE PATHS
// ==========================================

// Check whether the current page is inside the pages folder

let isPagesFolder = window.location.pathname.includes("/pages/");


// Create page links

function pageLink(fileName) {

    if (isPagesFolder) {
        return fileName;
    }

    return "pages/" + fileName;
}


// Create homepage link

function homeLink() {

    if (isPagesFolder) {
        return "../index.html";
    }

    return "index.html";
}


// Create image paths

function imageLink(imagePath) {

    if (isPagesFolder) {
        return "../" + imagePath;
    }

    return imagePath;
}


// ==========================================
// 4. LOCAL STORAGE FUNCTIONS
// ==========================================

// Get cart products from LocalStorage

function getCart() {

    let cart = localStorage.getItem(CART_KEY);

    if (cart === null) {
        return [];
    }

    return JSON.parse(cart);
}


// Save cart products

function saveCart(cart) {

    localStorage.setItem(CART_KEY, JSON.stringify(cart));

    updateHeaderCounts();
}


// Get wishlist products

function getWishlist() {

    let wishlist = localStorage.getItem(WISHLIST_KEY);

    if (wishlist === null) {
        return [];
    }

    return JSON.parse(wishlist);
}


// Save wishlist products

function saveWishlist(wishlist) {

    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));

    updateHeaderCounts();
}


// Find a product using its ID

function findProduct(productId) {

    for (let i = 0; i < PRODUCTS.length; i++) {

        if (PRODUCTS[i].id === productId) {
            return PRODUCTS[i];
        }

    }

    return null;
}


// ==========================================
// 5. HEADER CART AND WISHLIST COUNTS
// ==========================================

function updateHeaderCounts() {

    let cart = getCart();
    let wishlist = getWishlist();

    let cartCount = 0;

    // Count all cart quantities

    for (let i = 0; i < cart.length; i++) {
        cartCount += cart[i].quantity;
    }

    // Update cart count in header

    let cartElements = document.querySelectorAll("#cart-count");

    for (let i = 0; i < cartElements.length; i++) {
        cartElements[i].textContent = cartCount;
    }

    // Update wishlist count in header

    let wishlistElements = document.querySelectorAll("#wishlist-count");

    for (let i = 0; i < wishlistElements.length; i++) {
        wishlistElements[i].textContent = wishlist.length;
    }

}


// ==========================================
// 6. CREATE PRODUCT CARD
// ==========================================

function productCard(product) {

    let wishlist = getWishlist();

    let wished = wishlist.includes(product.id);

    let heart = "♡";
    let wishClass = "";

    if (wished) {
        heart = "♥";
        wishClass = "is-wished";
    }

    let oldPrice = "";

    if (product.oldPrice) {
        oldPrice = `<del>${money(product.oldPrice)}</del>`;
    }

    let productTag = "";

    if (product.tag) {
        productTag = `<span class="product-tag">${product.tag}</span>`;
    }

    let html = `

        <article class="product-card">

            <div class="product-image-wrap">

                <a href="${pageLink("product.html")}?id=${product.id}">

                    <img
                        src="${imageLink(product.image)}"
                        alt="${product.name}"
                        loading="lazy"
                    >

                </a>

                ${productTag}

                <button
                    class="wish-button ${wishClass}"
                    data-wish="${product.id}"
                    aria-label="Add ${product.name} to wishlist"
                >
                    ${heart}
                </button>

            </div>

            <div class="product-info">

                <p class="product-category">
                    ${product.categoryLabel}
                </p>

                <a
                    class="product-name"
                    href="${pageLink("product.html")}?id=${product.id}"
                >
                    ${product.name}
                </a>

                <div class="product-price">
                    ${money(product.price)}
                    ${oldPrice}
                </div>

                <button class="quick-add" data-add="${product.id}">

                    Add to bag <span>+</span>

                </button>

            </div>

        </article>

    `;

    return html;
}


// ==========================================
// 7. DISPLAY PRODUCTS
// ==========================================

function renderProducts(target, products) {

    if (!target) {
        return;
    }

    let html = "";

    // Create a card for every product

    for (let i = 0; i < products.length; i++) {

        html += productCard(products[i]);

    }

    target.innerHTML = html;

    // Activate product buttons

    attachProductButtons(target);
}


// ==========================================
// 8. PRODUCT BUTTON EVENTS
// ==========================================

function attachProductButtons(container) {

    // Add to cart buttons

    let addButtons = container.querySelectorAll("[data-add]");

    for (let i = 0; i < addButtons.length; i++) {

        addButtons[i].addEventListener("click", function() {

            let productId = this.getAttribute("data-add");

            addToCart(productId);

        });

    }


    // Wishlist buttons

    let wishButtons = container.querySelectorAll("[data-wish]");

    for (let i = 0; i < wishButtons.length; i++) {

        wishButtons[i].addEventListener("click", function() {

            let productId = this.getAttribute("data-wish");

            toggleWishlist(productId);

        });

    }

}


// ==========================================
// 9. ADD PRODUCT TO CART
// ==========================================

function addToCart(productId) {

    let cart = getCart();

    let existingProduct = null;

    // Check whether the product is already in the cart

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id === productId) {

            existingProduct = cart[i];

            break;
        }

    }


    // Increase quantity or add a new product

    if (existingProduct !== null) {

        existingProduct.quantity += 1;

    } else {

        let newProduct = {
            id: productId,
            quantity: 1
        };

        cart.push(newProduct);

    }


    saveCart(cart);

    showToast("Added to your bag");

}


// ==========================================
// 10. ADD OR REMOVE WISHLIST
// ==========================================

function toggleWishlist(productId) {

    let wishlist = getWishlist();

    let productExists = wishlist.includes(productId);


    if (productExists) {

        let newWishlist = [];

        for (let i = 0; i < wishlist.length; i++) {

            if (wishlist[i] !== productId) {
                newWishlist.push(wishlist[i]);
            }

        }

        wishlist = newWishlist;

        showToast("Removed from wishlist");

    } else {

        wishlist.push(productId);

        showToast("Saved to your wishlist");

    }


    saveWishlist(wishlist);


    // Refresh wishlist page if currently open

    let wishlistPage = document.getElementById("wishlist-products");

    if (wishlistPage) {

        renderWishlist();

    } else {

        // Update the heart button

        let buttons = document.querySelectorAll(
            `[data-wish="${productId}"]`
        );

        for (let i = 0; i < buttons.length; i++) {

            if (wishlist.includes(productId)) {

                buttons[i].classList.add("is-wished");
                buttons[i].textContent = "♥";

            } else {

                buttons[i].classList.remove("is-wished");
                buttons[i].textContent = "♡";

            }

        }

    }

}


// ==========================================
// 11. TOAST NOTIFICATION
// ==========================================

function showToast(message) {

    let toast = document.getElementById("toast");


    // Create notification if it does not exist

    if (!toast) {

        toast = document.createElement("div");

        toast.id = "toast";
        toast.className = "toast";

        document.body.appendChild(toast);

    }


    toast.textContent = message;

    toast.classList.add("show");


    // Remove previous notification timer

    clearTimeout(window.wallcraftToastTimer);


    // Hide notification after 2.2 seconds

    window.wallcraftToastTimer = setTimeout(function() {

        toast.classList.remove("show");

    }, 2200);

}


// ==========================================
// 12. HOMEPAGE
// ==========================================

function initHome() {

    let target = document.getElementById("featured-products");

    if (!target) {
        return;
    }

    let featuredProducts = [];

    // Select four featured products

    for (let i = 0; i < PRODUCTS.length; i++) {

        let product = PRODUCTS[i];

        if (
            product.id === "wp01" ||
            product.id === "sc01" ||
            product.id === "fp01" ||
            product.id === "wp02"
        ) {

            featuredProducts.push(product);

        }

    }

    renderProducts(target, featuredProducts);

}


// ==========================================
// 13. SHOP PAGE
// ==========================================

function initShop() {

    let target = document.getElementById("shop-products");

    if (!target) {
        return;
    }


    // Get search and filter elements

    let search = document.getElementById("product-search");

    let category = document.getElementById("category-filter");

    let sort = document.getElementById("sort-filter");


    // Read category from URL

    let params = new URLSearchParams(window.location.search);

    let selectedCategory = params.get("category");

    if (selectedCategory) {
        category.value = selectedCategory;
    }


    // Update product display

    function updateProducts() {

        let searchText = search.value.trim().toLowerCase();

        let selectedCategory = category.value;

        let selectedSort = sort.value;

        let filteredProducts = [];


        // Search products

        for (let i = 0; i < PRODUCTS.length; i++) {

            let product = PRODUCTS[i];

            let matchesCategory = false;

            let matchesSearch = false;


            // Check category

            if (
                selectedCategory === "all" ||
                product.category === selectedCategory
            ) {

                matchesCategory = true;

            }


            // Check search text

            if (
                product.name.toLowerCase().includes(searchText) ||
                product.categoryLabel.toLowerCase().includes(searchText) ||
                product.description.toLowerCase().includes(searchText)
            ) {

                matchesSearch = true;

            }


            // Add matching products

            if (matchesCategory && matchesSearch) {

                filteredProducts.push(product);

            }

        }


        // Sort products by price

        if (selectedSort === "price-low") {

            filteredProducts.sort(function(a, b) {
                return a.price - b.price;
            });

        }

        if (selectedSort === "price-high") {

            filteredProducts.sort(function(a, b) {
                return b.price - a.price;
            });

        }


        // Sort products by name

        if (selectedSort === "name") {

            filteredProducts.sort(function(a, b) {
                return a.name.localeCompare(b.name);
            });

        }


        // Update product count

        let resultCount = document.getElementById("product-result-count");

        if (resultCount) {

            let count = filteredProducts.length;

            let word = "designs";

            if (count === 1) {
                word = "design";
            }

            resultCount.textContent = count + " " + word;

        }


        // Show or hide empty message

        let noProducts = document.getElementById("no-products");

        if (noProducts) {

            if (filteredProducts.length === 0) {

                noProducts.classList.remove("hidden");

            } else {

                noProducts.classList.add("hidden");

            }

        }


        renderProducts(target, filteredProducts);

    }


    // Search when the user types

    search.addEventListener("input", updateProducts);


    // Filter when the category changes

    category.addEventListener("change", updateProducts);


    // Sort when the sorting option changes

    sort.addEventListener("change", updateProducts);


    // Clear all filters

    let clearButton = document.getElementById("clear-filters");

    if (clearButton) {

        clearButton.addEventListener("click", function() {

            search.value = "";
            category.value = "all";
            sort.value = "featured";

            updateProducts();

        });

    }


    // Display products when page opens

    updateProducts();

}


// ==========================================
// 14. PRODUCT DETAILS PAGE
// ==========================================

function initProduct() {

    let target = document.getElementById("product-detail");

    if (!target) {
        return;
    }


    // Get product ID from URL

    let params = new URLSearchParams(window.location.search);

    let productId = params.get("id");

    let product = findProduct(productId);


    // If product is not found, show the first product

    if (!product) {
        product = PRODUCTS[0];
    }


    document.title = product.name + " | WallCraft";


    // Display product details

    let oldPrice = "";

    if (product.oldPrice) {
        oldPrice = `<del>${money(product.oldPrice)}</del>`;
    }


    target.innerHTML = `

        <div class="breadcrumbs">

            <a href="${homeLink()}">Home</a> /

            <a href="${pageLink("shop.html")}">Shop</a> /

            ${product.name}

        </div>


        <div class="product-detail-layout">

            <div class="detail-image">

                <img
                    src="${imageLink(product.image)}"
                    alt="${product.name}"
                >

            </div>


            <div class="detail-copy">

                <p class="eyebrow">
                    ${product.categoryLabel}
                </p>

                <h1>${product.name}</h1>

                <div class="detail-price">
                    ${money(product.price)}
                    ${oldPrice}
                </div>

                <p class="detail-description">
                    ${product.description}
                </p>

                <div class="detail-spec">
                    <span>Product type</span>
                    <b>${product.categoryLabel}</b>
                </div>

                <div class="detail-spec">
                    <span>Size / format</span>
                    <b>${product.size}</b>
                </div>

                <div class="detail-spec">
                    <span>Availability</span>
                    <b class="stock">In stock (demo)</b>
                </div>


                <div class="quantity-row">

                    <label for="detail-quantity">Quantity</label>

                    <input
                        type="number"
                        id="detail-quantity"
                        min="1"
                        max="20"
                        value="1"
                    >

                </div>


                <button
                    class="btn btn-dark full-btn"
                    id="detail-add"
                >
                    Add to bag — ${money(product.price)}
                </button>


                <button
                    class="btn btn-outline full-btn"
                    id="detail-wish"
                >
                    ♡ Add to wishlist
                </button>


                <p class="small-note">
                    Sample product information for a student demonstration project.
                </p>

            </div>

        </div>


        <section class="related-section">

            <div class="section-heading">

                <div>

                    <p class="eyebrow">YOU MAY ALSO LIKE</p>

                    <h2>More to explore</h2>

                </div>

                <a class="text-link" href="${pageLink("shop.html")}">
                    Shop all →
                </a>

            </div>

            <div class="product-grid" id="related-products"></div>

        </section>

    `;


    // Add product to cart

    let addButton = document.getElementById("detail-add");

    addButton.addEventListener("click", function() {

        let quantityInput = document.getElementById("detail-quantity");

        let quantity = Number(quantityInput.value);

        if (quantity < 1 || isNaN(quantity)) {
            quantity = 1;
        }

        if (quantity > 20) {
            quantity = 20;
        }


        let cart = getCart();

        let existingProduct = null;


        // Check whether product already exists

        for (let i = 0; i < cart.length; i++) {

            if (cart[i].id === product.id) {

                existingProduct = cart[i];

                break;

            }

        }


        // Add or update quantity

        if (existingProduct !== null) {

            existingProduct.quantity = Math.min(
                20,
                existingProduct.quantity + quantity
            );

        } else {

            cart.push({
                id: product.id,
                quantity: quantity
            });

        }


        saveCart(cart);

        showToast("Added to your bag");

    });


    // Add product to wishlist

    let wishButton = document.getElementById("detail-wish");

    wishButton.addEventListener("click", function() {

        toggleWishlist(product.id);

    });


    // Display related products

    let relatedProducts = [];

    for (let i = 0; i < PRODUCTS.length; i++) {

        if (
            PRODUCTS[i].category === product.category &&
            PRODUCTS[i].id !== product.id
        ) {

            relatedProducts.push(PRODUCTS[i]);

        }

    }


    // Show only three related products

    relatedProducts = relatedProducts.slice(0, 3);

    let relatedTarget = document.getElementById("related-products");

    renderProducts(relatedTarget, relatedProducts);

}


// ==========================================
// 15. SHOPPING CART PAGE
// ==========================================

function renderCart() {

    let target = document.getElementById("cart-content");

    if (!target) {
        return;
    }


    let cart = getCart();

    let validCart = [];


    // Remove products that do not exist

    for (let i = 0; i < cart.length; i++) {

        if (findProduct(cart[i].id)) {
            validCart.push(cart[i]);
        }

    }

    cart = validCart;


    // Save the updated cart

    if (cart.length !== getCart().length) {
        saveCart(cart);
    }


    // Check whether cart is empty

    if (cart.length === 0) {

        target.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">♡</div>

                <h3>Your bag is currently empty</h3>

                <p>Find something lovely for your walls.</p>

                <a class="btn btn-dark" href="${pageLink("shop.html")}">
                    Explore the collection
                </a>

            </div>

        `;

        return;

    }


    // Calculate subtotal

    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {

        let product = findProduct(cart[i].id);

        subtotal += product.price * cart[i].quantity;

    }


    // Create cart HTML

    let cartHTML = "";


    for (let i = 0; i < cart.length; i++) {

        let item = cart[i];

        let product = findProduct(item.id);


        cartHTML += `

            <article class="cart-item">

                <a href="${pageLink("product.html")}?id=${product.id}">

                    <img
                        src="${imageLink(product.image)}"
                        alt="${product.name}"
                    >

                </a>


                <div class="cart-item-info">

                    <p class="product-category">
                        ${product.categoryLabel}
                    </p>

                    <a
                        class="product-name"
                        href="${pageLink("product.html")}?id=${product.id}"
                    >
                        ${product.name}
                    </a>

                    <p>${money(product.price)}</p>


                    <div class="cart-quantity">

                        <button
                            data-qty="${product.id}"
                            data-change="-1"
                        >
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button
                            data-qty="${product.id}"
                            data-change="1"
                        >
                            +
                        </button>

                    </div>

                </div>


                <button
                    class="remove-link"
                    data-remove="${product.id}"
                >
                    Remove
                </button>

            </article>

        `;

    }


    // Display cart and order summary

    target.innerHTML = `

        <div class="cart-layout">

            <div class="cart-items">

                ${cartHTML}

            </div>


            <aside class="order-summary">

                <h3>Order summary</h3>


                <div class="summary-line">

                    <span>Subtotal</span>

                    <b>${money(subtotal)}</b>

                </div>


                <div class="summary-line">

                    <span>Delivery</span>

                    <span>Calculated later</span>

                </div>


                <div class="summary-total">

                    <span>Total</span>

                    <b>${money(subtotal)}</b>

                </div>


                <button
                    class="btn btn-dark full-btn"
                    id="checkout-button"
                >
                    Continue to checkout
                </button>


                <p class="small-note">
                    Demo checkout only. No real payment will be collected.
                </p>


                <a
                    class="text-link"
                    href="${pageLink("shop.html")}"
                >
                    ← Continue shopping
                </a>

            </aside>

        </div>

    `;


    // Increase or decrease quantity

    let quantityButtons = target.querySelectorAll("[data-qty]");

    for (let i = 0; i < quantityButtons.length; i++) {

        quantityButtons[i].addEventListener("click", function() {

            let productId = this.getAttribute("data-qty");

            let change = Number(this.getAttribute("data-change"));

            let cart = getCart();


            for (let j = 0; j < cart.length; j++) {

                if (cart[j].id === productId) {

                    cart[j].quantity += change;

                    // Minimum quantity is 1

                    if (cart[j].quantity < 1) {
                        cart[j].quantity = 1;
                    }

                    // Maximum quantity is 20

                    if (cart[j].quantity > 20) {
                        cart[j].quantity = 20;
                    }

                    break;

                }

            }


            saveCart(cart);

            renderCart();

        });

    }


    // Remove product from cart

    let removeButtons = target.querySelectorAll("[data-remove]");

    for (let i = 0; i < removeButtons.length; i++) {

        removeButtons[i].addEventListener("click", function() {

            let productId = this.getAttribute("data-remove");

            let cart = getCart();

            let updatedCart = [];


            for (let j = 0; j < cart.length; j++) {

                if (cart[j].id !== productId) {
                    updatedCart.push(cart[j]);
                }

            }


            saveCart(updatedCart);

            renderCart();

        });

    }


    // Open checkout

    let checkoutButton = document.getElementById("checkout-button");

    checkoutButton.addEventListener("click", demoCheckout);

}


// ==========================================
// 16. DEMO CHECKOUT
// ==========================================

function demoCheckout() {

    let target = document.getElementById("cart-content");


    target.innerHTML = `

        <div class="checkout-panel">

            <p class="eyebrow">DEMO CHECKOUT</p>

            <h2>Delivery details</h2>

            <p>
                Enter sample details to complete the demonstration order.
            </p>


            <form id="checkout-form" class="checkout-form">


                <label>

                    Full name

                    <input
                        required
                        id="checkout-name"
                        placeholder="Your name"
                    >

                </label>


                <label>

                    Phone number

                    <input
                        required
                        id="checkout-phone"
                        type="tel"
                        placeholder="98XXXXXXXX"
                    >

                </label>


                <label>

                    Delivery address

                    <textarea
                        required
                        id="checkout-address"
                        rows="3"
                        placeholder="Street, area, city"
                    ></textarea>

                </label>


                <label>

                    Payment method

                    <select id="checkout-payment">

                        <option>Cash on delivery (demo)</option>

                        <option>Online payment (not connected)</option>

                    </select>

                </label>


                <button
                    class="btn btn-dark full-btn"
                    type="submit"
                >
                    Place demo order
                </button>


            </form>

        </div>

    `;


    // Handle checkout form

    let form = document.getElementById("checkout-form");

    form.addEventListener("submit", function(event) {

        event.preventDefault();


        let customerName = document.getElementById("checkout-name").value;

        let orderId = "WC" + Date.now().toString().slice(-6);


        // Clear cart after demonstration checkout

        localStorage.removeItem(CART_KEY);

        updateHeaderCounts();


        // Show confirmation message

        target.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">✓</div>

                <p class="eyebrow">ORDER DEMONSTRATION COMPLETE</p>

                <h2>Thank you, ${customerName}!</h2>

                <p>

                    Your sample order reference is

                    <b>${orderId}</b>.

                    This is a frontend demo; no real order or payment was processed.

                </p>


                <a
                    class="btn btn-dark"
                    href="${pageLink("shop.html")}"
                >
                    Continue shopping
                </a>

            </div>

        `;

    });

}


// ==========================================
// 17. WISHLIST PAGE
// ==========================================

function renderWishlist() {

    let target = document.getElementById("wishlist-products");

    if (!target) {
        return;
    }


    let wishlist = getWishlist();

    let wishlistProducts = [];


    // Find products saved in wishlist

    for (let i = 0; i < wishlist.length; i++) {

        let product = findProduct(wishlist[i]);

        if (product !== null) {
            wishlistProducts.push(product);
        }

    }


    // Display wishlist products

    renderProducts(target, wishlistProducts);


    // Show or hide empty message

    let emptyMessage = document.getElementById("wishlist-empty");

    if (emptyMessage) {

        if (wishlistProducts.length === 0) {

            emptyMessage.classList.remove("hidden");

        } else {

            emptyMessage.classList.add("hidden");

        }

    }

}


// ==========================================
// 18. CONTACT PAGE AND NEWSLETTER
// ==========================================

function initContact() {

    // Contact form

    let contactForm = document.getElementById("contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", function(event) {

            event.preventDefault();

            let feedback = document.getElementById("contact-feedback");

            feedback.textContent =
                "Thank you! Your message has been recorded for this demo.";

            contactForm.reset();

        });

    }


    // Newsletter form

    let newsletterForm = document.getElementById("newsletter-form");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", function(event) {

            event.preventDefault();

            let message = document.getElementById("newsletter-message");

            message.textContent =
                "Thank you for subscribing! (Demo)";

            newsletterForm.reset();

        });

    }

}


// ==========================================
// 19. MOBILE MENU
// ==========================================

function initMenu() {

    let menuButton = document.querySelector(".menu-toggle");

    let navigation = document.querySelector(".main-nav");


    if (menuButton && navigation) {

        menuButton.addEventListener("click", function() {

            // Open or close navigation menu

            navigation.classList.toggle("nav-open");


            let menuIsOpen = navigation.classList.contains("nav-open");


            // Update accessibility information

            menuButton.setAttribute("aria-expanded", menuIsOpen);


            // Change menu icon

            if (menuIsOpen) {

                menuButton.textContent = "×";

            } else {

                menuButton.textContent = "☰";

            }

        });

    }

}


// ==========================================
// 20. START THE WEBSITE
// ==========================================

document.addEventListener("DOMContentLoaded", function() {

    // Update cart and wishlist numbers

    updateHeaderCounts();


    // Activate mobile navigation

    initMenu();


    // Load homepage products

    initHome();


    // Activate shop page

    initShop();


    // Load product details

    initProduct();


    // Display shopping cart

    renderCart();


    // Display wishlist

    renderWishlist();


    // Activate contact and newsletter forms

    initContact();

});
