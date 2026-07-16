// ============================================
// PRODUCT DATA
// ============================================
const products = [
	{
		id: 1,
		name: "Classic White Minimalist",
		price: 15.0,
		category: "minimalist",
		defaultColor: "white",
		variants: {
			white: {
				image: "https://i.ibb.co/8gt5bx7d/photo-1650959858546-d09833d5317b.avif",
				stock: 15
			},
			black: {
				image: "https://i.ibb.co/8nfGHj0C/59ca41be-9c81-4fec-98ff-c32475e8d608.png",
				stock: 5
			},
			grey: {
				image: "https://i.ibb.co/PZH6X495/c369c820-56f9-4ca4-bc2b-802e542bee1a.png",
				stock: 0 // Out of stock example
			}
		},
		badge: "New",
		description:
			"Elegant ceramic mug perfect for everyday use. This handcrafted piece features a smooth finish and ergonomic handle for the perfect grip. Designed to withstand daily use while maintaining its pristine appearance.",
		rating: 4.5,
		reviews: 28
	},
	{
		id: 2,
		name: "Modern Studio Series",
		price: 18.0,
		category: "modern",
		defaultColor: "black",
		variants: {
			black: {
				image: "https://i.ibb.co/gMb9bNBV/1bebae0a-4dcd-4648-9e3e-1ba8eba93b4a.png",
				stock: 8
			},
			white: {
				image: "https://i.ibb.co/DPJh8kTL/6eacdb95-24a7-439b-a013-af92bb6a5988.png",
				stock: 12
			}
		},
		badge: "Best Seller",
		description:
			"Sleek design with modern aesthetics. The Studio Series brings a professional look to your desk, combining functionality with high-end ceramic materials that keep your drink at the perfect temperature.",
		rating: 4.8,
		reviews: 45
	},
	{
		id: 3,
		name: "Artisan Earthy Set",
		price: 19.0,
		category: "artistic",
		defaultColor: "terracotta",
		variants: {
			terracotta: {
				image: "https://i.ibb.co/23tXJ7Tn/2d7e6d52-b3cf-44b5-91f5-3c1451a3a202.png",
				stock: 5
			},
			clay: {
				image: "https://i.ibb.co/3mTyCbHK/a811acd5-d757-4fe2-952b-c6af6736bd8c.png",
				stock: 3
			}
		},
		badge: "Handmade",
		description:
			"Handcrafted ceramic mugs with earthy tones. Each set is unique, featuring natural variations in glaze and texture that celebrate the artisan's touch. A perfect gift for those who appreciate the beauty of imperfection.",
		rating: 4.9,
		reviews: 32
	},
	{
		id: 4,
		name: "Sleek Urban Morning",
		price: 12.0,
		category: "minimalist",
		defaultColor: "grey",
		variants: {
			grey: {
				image: "https://i.ibb.co/XwZJ5XL/pexels-photo-1809127.jpg",
				stock: 20
			},
			blue: {
				image: "https://i.ibb.co/Fk6Lb3Nv/9cef4483-5f7c-4384-865a-076b3fd5fe3e.png",
				stock: 10
			}
		},
		description:
			"Minimalist mug with clean lines and a sophisticated matte finish. Ideal for those who prefer a quiet, focused start to their day without any distractions.",
		rating: 4.3,
		reviews: 18
	},
	{
		id: 5,
		name: "Botanical Garden Collection",
		price: 21.0,
		category: "artistic",
		defaultColor: "pattern",
		variants: {
			pattern: {
				image: "https://i.ibb.co/6xJ2B54/a4d73c76-b5e3-41d1-a652-4ce31c1056bc.png",
				stock: 12
			}
		},
		badge: "Featured",
		description:
			"Beautiful botanical design inspired by nature's intricate patterns. This collection brings the garden to your table, featuring vibrant illustrations that won't fade over time.",
		rating: 4.7,
		reviews: 35
	},
	{
		id: 6,
		name: "Rustic Heritage Cup",
		price: 19.0,
		category: "artistic",
		defaultColor: "brown",
		variants: {
			brown: {
				image:
					"https://i.ibb.co/MkRJQm5L/b2c08b71-f7ad-4c7e-bd59-a05b884e05a1-cleanup.png",
				stock: 10
			}
		},
		description:
			"Rustic mug with traditional craftsmanship. Inspired by heritage pottery techniques, this cup offers a tactile experience that connects you to the history of ceramic art.",
		rating: 4.4,
		reviews: 22
	},
	{
		id: 7,
		name: "Custom Canvas Pro",
		price: 17.0,
		category: "modern",
		defaultColor: "abstract",
		variants: {
			abstract: {
				image: "https://i.ibb.co/7tVg34xb/e31e2912-6c4c-4999-b403-10d674decad7.png",
				stock: 6
			}
		},
		badge: "Limited",
		description:
			"Modern design with custom artistic patterns. This limited edition release features a wrap-around design that looks stunning from every angle. Truly a collector's item for mug enthusiasts.",
		rating: 4.6,
		reviews: 29
	},
	{
		id: 8,
		name: "Metro Daily Mug",
		price: 14.0,
		category: "minimalist",
		defaultColor: "standard",
		variants: {
			standard: {
				image: "https://i.ibb.co/0yV7vWyR/8469fa9f-1276-4970-abd4-8cbd0e4b59ac.png",
				stock: 18
			}
		},
		description:
			"Your perfect companion for the daily grind. Robust, stylish, and sized just right for your favorite beverage. It's the mug you'll reach for every single morning.",
		rating: 4.5,
		reviews: 25
	}
];

// ============================================
// STATE MANAGEMENT
// ============================================
let cart = [];
const STORAGE_KEY = "mugly_cart";
const DISCOUNT_CODE = "SAVE10";
const DISCOUNT_PERCENT = 10;
const SHIPPING_COST = 5.0;

// ============================================
// DOM ELEMENTS
// ============================================
const productGrid = document.getElementById("product-grid");
const cartBtn = document.getElementById("cart-btn");
const closeCart = document.getElementById("close-cart");
const cartSidebar = document.getElementById("cart-sidebar");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartShipping = document.getElementById("cart-shipping");
const cartDiscount = document.getElementById("cart-discount");
const discountRow = document.getElementById("discount-row");
const cartCount = document.querySelector(".cart-count");
const filterBtns = document.querySelectorAll(".filter-btn");
const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
const navLinks = document.getElementById("nav-links");
const applyCouponBtn = document.getElementById("apply-coupon");
const couponInput = document.getElementById("coupon-input");
const toast = document.getElementById("toast");

// ============================================
// INITIALIZATION
// ============================================
function initStore() {
	loadCartFromStorage();
	renderProducts(products);
	setupEventListeners();
	updateCart();
}

// ============================================
// PRODUCT RENDERING
// ============================================
function renderProducts(productsToRender) {
	productGrid.innerHTML = "";
	productsToRender.forEach((product) => {
		const productCard = document.createElement("article");
		productCard.className = "product-card";
		productCard.setAttribute("data-category", product.category);
		productCard.setAttribute("data-product-id", product.id);

		const defaultVariant = product.variants[product.defaultColor];
		const stockStatus =
			defaultVariant.stock > 10
				? "stock-available"
				: defaultVariant.stock > 0
				? "stock-low"
				: "stock-out";
		const stockText =
			defaultVariant.stock > 0
				? `${defaultVariant.stock} in stock`
				: "Out of stock";
		const starsHTML = generateStars(product.rating);

		// Generate Color Swatches
		let colorSwatchesHTML = "";
		const colors = Object.keys(product.variants);
		if (colors.length > 1) {
			colorSwatchesHTML = `
                <div class="color-options">
                    ${colors
																					.map(
																						(color) => `
                        <button 
                            class="color-swatch ${
																													color === product.defaultColor ? "active" : ""
																												}" 
                            style="background-color: ${getColorHex(color)}" 
                            data-color="${color}"
                            onclick="changeProductColor(${
																													product.id
																												}, '${color}', this)"
                            aria-label="Select ${color} color"
                        ></button>
                    `
																					)
																					.join("")}
                </div>
            `;
		}

		productCard.innerHTML = `
            <div class="product-image-container">
                ${
																	product.badge
																		? `<span class="product-badge">${product.badge}</span>`
																		: ""
																}
                <img src="${defaultVariant.image}" alt="${
			product.name
		}" class="product-main-image" id="img-${product.id}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                
                <div class="product-rating">
                    <span class="stars">${starsHTML}</span>
                    <span class="review-count">(${product.reviews})</span>
                </div>
                
                <div class="product-stock ${stockStatus}" id="stock-${
			product.id
		}">
                    ${stockText}
                </div>
                
                <div class="product-variants-ui">
                    <div class="variant-group">
                        <label>Size</label>
                        <div class="size-options">
                            <button class="size-btn" onclick="selectSize(this)">S</button>
                            <button class="size-btn active" onclick="selectSize(this)">M</button>
                            <button class="size-btn" onclick="selectSize(this)">L</button>
                        </div>
                    </div>
                    ${
																					colorSwatchesHTML
																						? `
                        <div class="variant-group">
                            <label>Color</label>
                            ${colorSwatchesHTML}
                        </div>
                    `
																						: ""
																				}
                </div>
                
                <div class="product-footer">
                    <div class="product-price">$${product.price.toFixed(
																					2
																				)}</div>
                    <button class="btn add-to-cart-btn" onclick="addToCart(${
																					product.id
																				}, event)" aria-label="Add ${product.name} to cart" ${
			defaultVariant.stock === 0 ? "disabled" : ""
		}>
                        <i class="fas fa-plus" aria-hidden="true"></i>
                        <span>Add to Cart</span>
                    </button>
                </div>
            </div>
        `;
		productGrid.appendChild(productCard);
	});
}

// Color Sync Logic
function changeProductColor(productId, color, btnElement) {
	const product = products.find((p) => p.id === productId);
	if (!product) return;

	const variant = product.variants[color];
	const imgElement = document.getElementById(`img-${productId}`);
	const stockElement = document.getElementById(`stock-${productId}`);
	const cardElement = btnElement.closest(".product-card");
	const addToCartBtn = cardElement.querySelector(".add-to-cart-btn");

	// Update Swatches
	const swatches = btnElement.parentElement.querySelectorAll(".color-swatch");
	swatches.forEach((s) => s.classList.remove("active"));
	btnElement.classList.add("active");

	// Transition Image
	imgElement.style.opacity = "0";
	setTimeout(() => {
		imgElement.src = variant.image;
		imgElement.onload = () => {
			imgElement.style.opacity = "1";
		};
	}, 200);

	// Update Stock Status
	const stockStatus =
		variant.stock > 10
			? "stock-available"
			: variant.stock > 0
			? "stock-low"
			: "stock-out";
	const stockText =
		variant.stock > 0 ? `${variant.stock} in stock` : "Out of stock";

	stockElement.className = `product-stock ${stockStatus}`;
	stockElement.textContent = stockText;

	// Update Add to Cart Button
	if (variant.stock === 0) {
		addToCartBtn.disabled = true;
		addToCartBtn.querySelector("span").textContent = "Out of Stock";
	} else {
		addToCartBtn.disabled = false;
		addToCartBtn.querySelector("span").textContent = "Add to Cart";
	}
}

function selectSize(btn) {
	const btns = btn.parentElement.querySelectorAll(".size-btn");
	btns.forEach((b) => b.classList.remove("active"));
	btn.classList.add("active");
}

function getColorHex(color) {
	const colors = {
		white: "#ffffff",
		black: "#2d3436",
		grey: "#b2bec3",
		blue: "#0984e3",
		terracotta: "#e17055",
		clay: "#a29bfe",
		pattern: "#fdcb6e",
		abstract: "#fab1a0",
		standard: "#dfe6e9"
	};
	return colors[color] || "#ccc";
}

// ============================================
// HELPER FUNCTIONS
// ============================================
function generateStars(rating) {
	const fullStars = Math.floor(rating);
	const hasHalfStar = rating % 1 !== 0;
	let stars = "";
	for (let i = 0; i < fullStars; i++) {
		stars += '<i class="fas fa-star"></i>';
	}
	if (hasHalfStar) {
		stars += '<i class="fas fa-star-half-alt"></i>';
	}
	const emptyStars = 5 - Math.ceil(rating);
	for (let i = 0; i < emptyStars; i++) {
		stars += '<i class="far fa-star"></i>';
	}
	return stars;
}

function showToast(message, type = "success") {
	toast.textContent = message;
	toast.className = `toast show ${type}`;
	setTimeout(() => {
		toast.classList.remove("show");
	}, 3000);
}

// ============================================
// CART FUNCTIONS
// ============================================
function toggleCart() {
	cartSidebar.classList.toggle("active");
	document.body.style.overflow = cartSidebar.classList.contains("active")
		? "hidden"
		: "auto";
}

function addToCart(productId, event) {
	const product = products.find((p) => p.id === productId);
	if (!product) return;

	const card = event.currentTarget.closest(".product-card");
	const selectedSize = card.querySelector(".size-btn.active").textContent;
	const activeSwatch = card.querySelector(".color-swatch.active");
	const selectedColor = activeSwatch
		? activeSwatch.dataset.color
		: product.defaultColor;

	const variant = product.variants[selectedColor];
	if (variant.stock <= 0) {
		showToast("Sorry, this item is out of stock", "error");
		return;
	}

	const cartItemId = `${productId}-${selectedSize}-${selectedColor}`;
	const existingItem = cart.find((item) => item.cartItemId === cartItemId);

	if (existingItem) {
		existingItem.quantity++;
	} else {
		cart.push({
			...product,
			cartItemId,
			selectedSize,
			selectedColor,
			image: variant.image,
			quantity: 1
		});
	}

	// Enhanced Micro-interaction: Fly to cart
	const btn = event.currentTarget;
	const cartBtnIcon = document.getElementById("cart-btn");
	const rect = btn.getBoundingClientRect();
	const cartRect = cartBtnIcon.getBoundingClientRect();

	const flyer = document.createElement("div");
	flyer.className = "cart-flyer";
	flyer.innerHTML = `<img src="${variant.image}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
	flyer.style.setProperty("--tx", `${cartRect.left - rect.left}px`);
	flyer.style.setProperty("--ty", `${cartRect.top - rect.top}px`);
	flyer.style.left = `${rect.left + rect.width / 2}px`;
	flyer.style.top = `${rect.top + rect.height / 2}px`;
	document.body.appendChild(flyer);

	// Button feedback
	const originalContent = btn.innerHTML;
	btn.classList.add("added");
	btn.innerHTML = `<i class="fas fa-check"></i> <span>Added!</span>`;
	btn.disabled = true;

	setTimeout(() => {
		flyer.remove();
		btn.classList.remove("added");
		btn.innerHTML = originalContent;
		btn.disabled = false;
	}, 800);

	// Cart pulse animation
	cartBtnIcon.classList.add("pulse");
	setTimeout(() => cartBtnIcon.classList.remove("pulse"), 500);

	saveCartToStorage();
	updateCart();
	showToast(`${product.name} added to cart!`);
}

function removeFromCart(cartItemId) {
	cart = cart.filter((item) => item.cartItemId !== cartItemId);
	saveCartToStorage();
	updateCart();
	showToast("Item removed from cart");
}

function changeQuantity(cartItemId, delta) {
	const item = cart.find((item) => item.cartItemId === cartItemId);
	if (item) {
		item.quantity += delta;
		if (item.quantity <= 0) {
			removeFromCart(cartItemId);
		} else {
			saveCartToStorage();
			updateCart();
		}
	}
}

function updateCart() {
	const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
	cartCount.textContent = totalItems;

	if (cart.length === 0) {
		cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-basket" aria-hidden="true"></i>
                <p>Your cart is empty</p>
                <a href="#products" class="btn btn-primary" onclick="toggleCart()">Start Shopping</a>
            </div>
        `;
	} else {
		cartItemsContainer.innerHTML = "";
		cart.forEach((item) => {
			const itemEl = document.createElement("div");
			itemEl.className = "cart-item";
			itemEl.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <small>${item.selectedSize} | ${item.selectedColor}</small>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="changeQuantity('${
																									item.cartItemId
																								}', -1)">−</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQuantity('${
																									item.cartItemId
																								}', 1)">+</button>
                    </div>
                    <p>$${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <button class="remove-item" onclick="removeFromCart('${
																	item.cartItemId
																}')">
                    <i class="fas fa-trash"></i>
                </button>
            `;
			cartItemsContainer.appendChild(itemEl);
		});
	}
	calculateCartTotals();
}

function calculateCartTotals() {
	const subtotal = cart.reduce(
		(sum, item) => sum + item.price * item.quantity,
		0
	);
	let discount = 0;
	if (couponInput.dataset.applied === "true") {
		discount = subtotal * (DISCOUNT_PERCENT / 100);
		discountRow.style.display = "flex";
		cartDiscount.textContent = `-$${discount.toFixed(2)}`;
	} else {
		discountRow.style.display = "none";
	}
	const shipping = cart.length > 0 ? SHIPPING_COST : 0;
	const total = subtotal - discount + shipping;
	cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
	cartShipping.textContent = `$${shipping.toFixed(2)}`;
	cartTotal.textContent = `$${total.toFixed(2)}`;
}

function applyCoupon() {
	const code = couponInput.value.trim().toUpperCase();
	if (code === DISCOUNT_CODE) {
		couponInput.dataset.applied = "true";
		couponInput.disabled = true;
		applyCouponBtn.disabled = true;
		showToast(`Coupon applied!`, "success");
		calculateCartTotals();
	} else {
		showToast("Invalid coupon", "error");
	}
}

function saveCartToStorage() {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function loadCartFromStorage() {
	const saved = localStorage.getItem(STORAGE_KEY);
	if (saved) {
		try {
			cart = JSON.parse(saved);
		} catch (e) {
			cart = [];
		}
	}
}

function setupEventListeners() {
	cartBtn.addEventListener("click", toggleCart);
	closeCart.addEventListener("click", toggleCart);

	mobileMenuToggle.addEventListener("click", () => {
		navLinks.classList.toggle("active");
		mobileMenuToggle.classList.toggle("active");
	});

	filterBtns.forEach((btn) => {
		btn.addEventListener("click", () => {
			filterBtns.forEach((b) => b.classList.remove("active"));
			btn.classList.add("active");
			const filter = btn.dataset.filter;
			const filteredProducts =
				filter === "all" ? products : products.filter((p) => p.category === filter);
			renderProducts(filteredProducts);
		});
	});

	applyCouponBtn.addEventListener("click", applyCoupon);
}

document.addEventListener("DOMContentLoaded", initStore);

// stronger mobile menu handling
document.addEventListener("DOMContentLoaded", () => {
	const btn = document.getElementById("mobile-menu-toggle");
	const nav = document.getElementById("nav-links");
	if (btn && nav) {
		btn.addEventListener("click", () => nav.classList.toggle("active"));
		nav
			.querySelectorAll("a")
			.forEach((a) =>
				a.addEventListener("click", () => nav.classList.remove("active"))
			);
	}
});

window.addEventListener("load", () => {
	const btn = document.querySelector("#mobile-menu-toggle,.menu-toggle");
	const nav = document.querySelector("#nav-links,.nav-links");
	if (btn && nav) {
		btn.onclick = () => nav.classList.toggle("active");
	}
});

const startYear = 2020;
const currentYear = new Date().getFullYear();

document.getElementById("copyright").textContent =
    currentYear > startYear
        ? `${startYear} - ${currentYear}`
        : currentYear;