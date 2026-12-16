
// CAMPUSMARKET - ASSIGNMENT 5
// Products are loaded from products.json using Fetch API.

let products = [];
let filteredProducts = [];
let galleryIndex = 0;
let cartCount = 0;

// PRODUCT ELEMENTS
const productGrid = document.querySelector("#product-grid");
const productSearch = document.querySelector("#product-search");
const categoryFilter = document.querySelector("#category-filter");
const productCount = document.querySelector("#product-count");
const noResults = document.querySelector("#no-results");
const fetchError = document.querySelector("#fetch-error");
const retryFetch = document.querySelector("#retry-fetch");

// GALLERY ELEMENTS
const galleryImage = document.querySelector("#gallery-image");
const galleryCaption = document.querySelector("#gallery-caption");
const galleryPosition = document.querySelector("#gallery-position");
const galleryDots = document.querySelector("#gallery-dots");
const galleryPrevious = document.querySelector("#gallery-prev");
const galleryNext = document.querySelector("#gallery-next");

// CHECKOUT ELEMENTS
const checkoutForm = document.querySelector("#checkout-form");
const customerName = document.querySelector("#customer-name");
const customerEmail = document.querySelector("#customer-email");
const checkoutProduct = document.querySelector("#checkout-product");
const quantityInput = document.querySelector("#quantity");
const selectedPrice = document.querySelector("#selected-price");
const runningTotal = document.querySelector("#running-total");
const formStatus = document.querySelector("#form-status");

// NAVIGATION ELEMENTS
const menuToggle = document.querySelector("#menu-toggle");
const mainNavigation = document.querySelector("#main-navigation");

// FORMAT CURRENCY
function formatCurrency(amount) {
    return `KSh ${amount.toLocaleString("en-KE")}`;
}

// LOAD PRODUCTS FROM JSON
async function loadProducts() {
    productCount.textContent = "Loading products...";
    fetchError.hidden = true;
    retryFetch.disabled = true;

    try {
        const response = await fetch("products.json");

        // Check whether the server returned a successful response.
        if (!response.ok) {
            throw new Error(
                `Unable to load products. Server returned ${response.status}.`
            );
        }

        // Convert the response into JavaScript data.
        const data = await response.json();

        // Confirm that the JSON contains a valid product array.
        if (!Array.isArray(data) || data.length === 0) {
            throw new Error("The product data is empty or invalid.");
        }

        products = data;
        filteredProducts = [...products];

        populateCategories();
        populateCheckoutProducts();
        renderProducts();
        updateRunningTotal();

        productCount.textContent =
            `${products.length} products loaded successfully.`;

        fetchError.hidden = true;

    } catch (error) {
        console.error("Product loading error:", error);

        products = [];
        filteredProducts = [];

        productGrid.replaceChildren();
        galleryDots.replaceChildren();

        productCount.textContent = "Products could not be loaded.";
        noResults.hidden = true;

        galleryImage.removeAttribute("src");
        galleryImage.alt = "No product selected";
        galleryCaption.textContent = "Gallery unavailable.";
        galleryPosition.textContent = "0 of 0";

        galleryPrevious.disabled = true;
        galleryNext.disabled = true;

        checkoutProduct.replaceChildren();

        const option = document.createElement("option");
        option.value = "";
        option.textContent = "Products unavailable";
        checkoutProduct.appendChild(option);

        selectedPrice.textContent = "KSh 0";
        runningTotal.textContent = "KSh 0";

        fetchError.hidden = false;

    } finally {
        retryFetch.disabled = false;
    }
}

// CREATE PRODUCT CARD
function createProductCard(product) {
    const article = document.createElement("article");
    article.className = "product-card";

    const imageContainer = document.createElement("div");
    imageContainer.className = "product-image";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.alt;
    image.loading = "lazy";

    const details = document.createElement("div");
    details.className = "product-details";

    const category = document.createElement("span");
    category.className = "category";
    category.textContent = product.category;

    const title = document.createElement("h3");
    title.className = "product-title";
    title.textContent = product.name;

    const description = document.createElement("p");
    description.className = "product-desc";
    description.textContent = product.description;

    const purchaseRow = document.createElement("div");
    purchaseRow.className = "purchase-row";

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = formatCurrency(product.price);

    const button = document.createElement("button");
    button.className = "btn";
    button.type = "button";
    button.textContent = "Add to Cart";

    const cartMessage = document.createElement("p");
    cartMessage.className = "cart-status";
    cartMessage.setAttribute("aria-live", "polite");

    button.addEventListener("click", () => {
        cartCount += 1;

        cartMessage.textContent =
            `Added to cart. Cart items: ${cartCount}.`;

        cartMessage.classList.add("success-animation");
        button.textContent = "Added ✓";

        setTimeout(() => {
            button.textContent = "Add to Cart";
            cartMessage.classList.remove("success-animation");
        }, 1200);
    });

    imageContainer.appendChild(image);

    purchaseRow.appendChild(price);
    purchaseRow.appendChild(button);

    details.appendChild(category);
    details.appendChild(title);
    details.appendChild(description);
    details.appendChild(purchaseRow);
    details.appendChild(cartMessage);

    article.appendChild(imageContainer);
    article.appendChild(details);

    return article;
}

// DISPLAY PRODUCTS
function renderProducts() {
    productGrid.replaceChildren();

    productCount.textContent =
        `${filteredProducts.length} product${filteredProducts.length === 1 ? "" : "s"}`;

    if (filteredProducts.length === 0) {
        noResults.hidden = false;
        renderGallery();
        return;
    }

    noResults.hidden = true;

    filteredProducts.forEach((product) => {
        productGrid.appendChild(createProductCard(product));
    });

    renderGallery();
}

// POPULATE CATEGORY FILTER
function populateCategories() {
    categoryFilter.replaceChildren();

    const allOption = document.createElement("option");
    allOption.value = "all";
    allOption.textContent = "All categories";
    categoryFilter.appendChild(allOption);

    const categories = [
        ...new Set(products.map((product) => product.category))
    ];

    categories.sort();

    categories.forEach((category) => {
        const option = document.createElement("option");
        option.value = category.toLowerCase();
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}

// POPULATE CHECKOUT PRODUCTS
function populateCheckoutProducts() {
    checkoutProduct.replaceChildren();

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Choose a product";
    checkoutProduct.appendChild(defaultOption);

    products.forEach((product) => {
        const option = document.createElement("option");
        option.value = product.id;
        option.textContent =
            `${product.name} - ${formatCurrency(product.price)}`;

        checkoutProduct.appendChild(option);
    });
}

// DISPLAY GALLERY
function renderGallery() {
    galleryDots.replaceChildren();

    if (filteredProducts.length === 0) {
        galleryImage.removeAttribute("src");
        galleryImage.alt = "No product selected";
        galleryCaption.textContent =
            "No products are available for this filter.";

        galleryPosition.textContent = "0 of 0";
        galleryPrevious.disabled = true;
        galleryNext.disabled = true;

        return;
    }

    galleryPrevious.disabled = false;
    galleryNext.disabled = false;

    if (galleryIndex >= filteredProducts.length) {
        galleryIndex = 0;
    }

    const currentProduct = filteredProducts[galleryIndex];

    galleryImage.src = currentProduct.image;
    galleryImage.alt = currentProduct.alt;

    galleryCaption.textContent =
        `${currentProduct.name} — ${currentProduct.description}`;

    galleryPosition.textContent =
        `${galleryIndex + 1} of ${filteredProducts.length}`;

    filteredProducts.forEach((product, index) => {
        const dot = document.createElement("button");

        dot.type = "button";
        dot.className = "gallery-dot";

        dot.setAttribute("aria-label", `Show ${product.name}`);
        dot.setAttribute(
            "aria-current",
            index === galleryIndex ? "true" : "false"
        );

        dot.addEventListener("click", () => {
            galleryIndex = index;
            renderGallery();
        });

        galleryDots.appendChild(dot);
    });
}

// MOVE GALLERY
function moveGallery(direction) {
    if (filteredProducts.length === 0) {
        return;
    }

    galleryIndex += direction;

    if (galleryIndex < 0) {
        galleryIndex = filteredProducts.length - 1;
    } else if (galleryIndex >= filteredProducts.length) {
        galleryIndex = 0;
    }

    renderGallery();
}

// FILTER PRODUCTS
function filterProducts() {
    const searchTerm = productSearch.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;

    filteredProducts = products.filter((product) => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category.toLowerCase() === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    galleryIndex = 0;
    renderProducts();
}

// GET SELECTED CHECKOUT PRODUCT
function getSelectedProduct() {
    const productId = Number(checkoutProduct.value);

    return products.find((product) => product.id === productId);
}

// UPDATE ORDER TOTAL
function updateRunningTotal() {
    const product = getSelectedProduct();
    const quantity = Number(quantityInput.value);

    if (
        !product ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 20
    ) {
        selectedPrice.textContent = "KSh 0";
        runningTotal.textContent = "KSh 0";
        return;
    }

    selectedPrice.textContent = formatCurrency(product.price);

    runningTotal.textContent =
        formatCurrency(product.price * quantity);
}

// SHOW VALIDATION ERROR
function showError(input, errorElement, message) {
    input.setAttribute("aria-invalid", "true");
    errorElement.textContent = message;
    errorElement.classList.add("is-visible");
}

// CLEAR VALIDATION ERROR
function clearError(input, errorElement) {
    input.removeAttribute("aria-invalid");
    errorElement.textContent = "";
    errorElement.classList.remove("is-visible");
}

// VALIDATE CHECKOUT FORM
function validateCheckoutForm() {
    let isValid = true;

    const nameError = document.querySelector("#customer-name-error");
    const emailError = document.querySelector("#customer-email-error");
    const productError = document.querySelector("#checkout-product-error");
    const quantityError = document.querySelector("#quantity-error");

    clearError(customerName, nameError);
    clearError(customerEmail, emailError);
    clearError(checkoutProduct, productError);
    clearError(quantityInput, quantityError);

    // Validate full name.
    if (customerName.value.trim() === "") {
        showError(
            customerName,
            nameError,
            "Full name is required."
        );

        isValid = false;

    } else if (customerName.value.trim().length < 3) {
        showError(
            customerName,
            nameError,
            "Full name must contain at least 3 characters."
        );

        isValid = false;
    }

    // Validate email address.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (customerEmail.value.trim() === "") {
        showError(
            customerEmail,
            emailError,
            "Email address is required."
        );

        isValid = false;

    } else if (!emailPattern.test(customerEmail.value.trim())) {
        showError(
            customerEmail,
            emailError,
            "Email must contain an @ symbol and a valid domain."
        );

        isValid = false;
    }

    // Validate selected product.
    if (!getSelectedProduct()) {
        showError(
            checkoutProduct,
            productError,
            "Please select a product."
        );

        isValid = false;
    }

    // Validate quantity.
    const quantity = Number(quantityInput.value);

    if (quantityInput.value.trim() === "") {
        showError(
            quantityInput,
            quantityError,
            "Quantity is required."
        );

        isValid = false;

    } else if (!Number.isInteger(quantity)) {
        showError(
            quantityInput,
            quantityError,
            "Quantity must be a whole number."
        );

        isValid = false;

    } else if (quantity <= 0) {
        showError(
            quantityInput,
            quantityError,
            "Quantity must be greater than zero."
        );

        isValid = false;

    } else if (quantity > 20) {
        showError(
            quantityInput,
            quantityError,
            "Quantity cannot be more than 20."
        );

        isValid = false;
    }

    return isValid;
}

// HANDLE CHECKOUT
checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formStatus.classList.remove(
        "success-animation",
        "form-error"
    );

    formStatus.textContent = "";

    const isValid = validateCheckoutForm();

    if (!isValid) {
        formStatus.textContent =
            "Please correct the highlighted fields before placing your order.";

        formStatus.classList.add("form-error");
        return;
    }

    const product = getSelectedProduct();
    const quantity = Number(quantityInput.value);
    const total = product.price * quantity;

    formStatus.classList.remove("form-error");

    formStatus.textContent =
        `Order submitted successfully! ${quantity} × ${product.name} = ${formatCurrency(total)}.`;

    formStatus.classList.add("success-animation");
});

// EVENT LISTENERS
productSearch.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

galleryPrevious.addEventListener("click", () => {
    moveGallery(-1);
});

galleryNext.addEventListener("click", () => {
    moveGallery(1);
});

checkoutProduct.addEventListener("change", updateRunningTotal);
quantityInput.addEventListener("input", updateRunningTotal);

// RETRY PRODUCT FETCH
retryFetch.addEventListener("click", loadProducts);

// MOBILE NAVIGATION
if (menuToggle && mainNavigation) {
    menuToggle.addEventListener("click", () => {
        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

        mainNavigation.classList.toggle("is-open");
    });
}

// START THE APPLICATION
loadProducts();
