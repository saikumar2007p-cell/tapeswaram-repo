// tapeswaram-devi-foods/app.js

// Initialize Global Data & State
const DEFAULT_PRODUCTS = [
    {
        id: "p1",
        name: "Madatha Kaja",
        category: "Signature Sweets",
        desc: "Famous traditional Andhra sweet from Tapeswaram, layered crispy pastry soaked in sugar cardamom syrup.",
        ingredients: "Maida (Refined Wheat Flour), Pure Ghee, Sugar, Cardamom.",
        shelfLife: "10 Days",
        status: "fresh",
        stock: 50,
        bestSeller: true,
        basePrice: 150,
        img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p2",
        name: "Dry Kaja",
        category: "Traditional Sweets",
        desc: "CRISP and dry version of the traditional Kaja, with a sweet powdered sugar coat.",
        ingredients: "Wheat Flour, Sugar, Cardamom, Edible Ghee.",
        shelfLife: "15 Days",
        status: "fresh",
        stock: 30,
        bestSeller: false,
        basePrice: 130,
        img: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p3",
        name: "Pootharekulu",
        category: "Signature Sweets",
        desc: "Paper-thin wafer sweet made from rice starch layered with jaggery/sugar, pure ghee, and loaded with dry fruits.",
        ingredients: "Atreyapuram rice paper, Organic Jaggery, Pure Ghee, Almonds, Cashews, Pistachios.",
        shelfLife: "25 Days",
        status: "fresh",
        stock: 80,
        bestSeller: true,
        basePrice: 200,
        img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p4",
        name: "Ariselu",
        category: "Signature Sweets",
        desc: "Traditional Andhra festival sweet made with rice flour and jaggery, fried in pure ghee, coated with sesame.",
        ingredients: "Raw Rice Flour, Organic Jaggery, Pure Ghee, Sesame Seeds.",
        shelfLife: "15 Days",
        status: "fresh",
        stock: 40,
        bestSeller: true,
        basePrice: 160,
        img: "https://images.unsplash.com/photo-1605697040924-852290f6e0d5?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p5",
        name: "Boondi Laddu",
        category: "Traditional Sweets",
        desc: "Classic sweet spheres made of golden gram flour pearls, fried in ghee and soaked in cardamom syrup.",
        ingredients: "Gram Flour, Sugar, Pure Ghee, Cashews, Raisins, Cardamom.",
        shelfLife: "12 Days",
        status: "limited",
        stock: 12,
        bestSeller: false,
        basePrice: 140,
        img: "https://images.unsplash.com/photo-1605697040924-852290f6e0d5?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p6",
        name: "Dry Fruit Laddu",
        category: "Signature Sweets",
        desc: "Nutritious and delicious sugar-free laddu prepared with finely chopped premium dry fruits and dates.",
        ingredients: "Dates, Figs, Cashews, Almonds, Pistachios, Cardamom, Pure Ghee.",
        shelfLife: "30 Days",
        status: "fresh",
        stock: 25,
        bestSeller: true,
        basePrice: 250,
        img: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p7",
        name: "Mysore Pak",
        category: "Traditional Sweets",
        desc: "Rich, porous and melt-in-mouth traditional ghee Mysore Pak that tastes heavenly.",
        ingredients: "Gram Flour (Besan), Pure Ghee, Sugar.",
        shelfLife: "15 Days",
        status: "fresh",
        stock: 28,
        bestSeller: true,
        basePrice: 170,
        img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p8",
        name: "Kaju Katli",
        category: "Traditional Sweets",
        desc: "Delectable diamond-shaped cashew fudge. Made with premium grade cashews.",
        ingredients: "Premium Cashew Nuts, Sugar, Water, Silver Foil.",
        shelfLife: "15 Days",
        status: "soldout",
        stock: 0,
        bestSeller: false,
        basePrice: 220,
        img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p9",
        name: "Milk Cake",
        category: "Traditional Sweets",
        desc: "Grainy sweet milk fudge prepared by reduction of fresh milk and cooked with sugar.",
        ingredients: "Fresh Whole Milk, Sugar, Citric Acid, Ghee, Cardamom.",
        shelfLife: "7 Days",
        status: "fresh",
        stock: 18,
        bestSeller: false,
        basePrice: 160,
        img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p10",
        name: "Badusha",
        category: "Traditional Sweets",
        desc: "Flaky, soft donuts made of refined flour dough, fried in ghee and glazed in sugar.",
        ingredients: "Maida, Curd, Ghee, Sugar Syrup, Pistachios.",
        shelfLife: "8 Days",
        status: "limited",
        stock: 8,
        bestSeller: false,
        basePrice: 140,
        img: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p11",
        name: "Rasgulla",
        category: "Traditional Sweets",
        desc: "Soft and spongy traditional cheese balls soaked in clear sugar syrup.",
        ingredients: "Chhena (Milk Curds), Sugar Syrup, Rose Water.",
        shelfLife: "5 Days",
        status: "fresh",
        stock: 45,
        bestSeller: false,
        basePrice: 120,
        img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p12",
        name: "Gulab Jamun",
        category: "Traditional Sweets",
        desc: "Golden fried milk solid dumplings soaked in sweet cardamom saffron syrup.",
        ingredients: "Khoya, Paneer, Maida, Sugar, Cardamom, Rose Water.",
        shelfLife: "6 Days",
        status: "fresh",
        stock: 60,
        bestSeller: true,
        basePrice: 130,
        img: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p13",
        name: "Kalakand",
        category: "Traditional Sweets",
        desc: "Exquisite moist milk cake with a grainy texture, flavoured with cardamom.",
        ingredients: "Reduced Whole Milk, Sugar, Paneer, Cardamom.",
        shelfLife: "5 Days",
        status: "limited",
        stock: 10,
        bestSeller: false,
        basePrice: 150,
        img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p14",
        name: "Murukulu",
        category: "Snacks",
        desc: "Crunchy spiral traditional snack made with seasoned rice and lentil flours.",
        ingredients: "Rice Flour, Urad Dal Flour, Butter, Carom Seeds (Ajwain), Sesame.",
        shelfLife: "45 Days",
        status: "fresh",
        stock: 40,
        bestSeller: false,
        basePrice: 100,
        img: "https://images.unsplash.com/photo-1536680465769-2365207b035e?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p15",
        name: "Chekkalu",
        category: "Snacks",
        desc: "Crispy flat rice crackers seasoned with green chillies, ginger and soaked chana dal.",
        ingredients: "Rice Flour, Chana Dal, Ginger, Green Chilli Paste, Curry Leaves, Butter.",
        shelfLife: "40 Days",
        status: "fresh",
        stock: 35,
        bestSeller: true,
        basePrice: 110,
        img: "https://images.unsplash.com/photo-1536680465769-2365207b035e?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p16",
        name: "Janthikalu",
        category: "Snacks",
        desc: "Savory crisp noodles made from rice and chickpea flour paste with a punch of ajwain.",
        ingredients: "Gram Flour, Rice Flour, Ajwain, Butter, Salt, Chili Powder.",
        shelfLife: "45 Days",
        status: "fresh",
        stock: 30,
        bestSeller: false,
        basePrice: 100,
        img: "https://images.unsplash.com/photo-1536680465769-2365207b035e?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p17",
        name: "Ribbon Pakoda",
        category: "Snacks",
        desc: "Ribbon shaped crispy gram flour strips spiced with red chili powder and hing.",
        ingredients: "Rice Flour, Besan, Butter, Chili Powder, Asafoetida (Hing).",
        shelfLife: "40 Days",
        status: "fresh",
        stock: 25,
        bestSeller: false,
        basePrice: 100,
        img: "https://images.unsplash.com/photo-1585651350868-b41b3039d67e?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p18",
        name: "Mixture",
        category: "Snacks",
        desc: "Andhra style hot cornflake-sev mixture loaded with peanuts and cashews.",
        ingredients: "Gram Flour, Cornflakes, Peanuts, Cashew Nuts, Curry Leaves, Spices.",
        shelfLife: "60 Days",
        status: "fresh",
        stock: 50,
        bestSeller: true,
        basePrice: 120,
        img: "https://images.unsplash.com/photo-1585651350868-b41b3039d67e?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p19",
        name: "Sev",
        category: "Snacks",
        desc: "Crispy seasoned gram flour noodles, fried to a perfect golden brown.",
        ingredients: "Chickpea Gram Flour, Turmeric, Chili Powder, Oil.",
        shelfLife: "60 Days",
        status: "fresh",
        stock: 20,
        bestSeller: false,
        basePrice: 90,
        img: "https://images.unsplash.com/photo-1585651350868-b41b3039d67e?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "p20",
        name: "Boondi Mixture",
        category: "Snacks",
        desc: "Golden gram flour balls mixed with spicy sev, fried peanuts, and curry leaves.",
        ingredients: "Gram Flour Boondi, Peanuts, Cashews, Spices, Curry Leaves.",
        shelfLife: "50 Days",
        status: "fresh",
        stock: 22,
        bestSeller: false,
        basePrice: 100,
        img: "https://images.unsplash.com/photo-1585651350868-b41b3039d67e?auto=format&fit=crop&w=400&q=80"
    }
];

const DEFAULT_COUPONS = [
    { code: "DEVI10", type: "percent", value: 10, minOrder: 500, expiry: "2026-12-31" },
    { code: "FESTIVE50", type: "flat", value: 50, minOrder: 800, expiry: "2026-11-30" },
    { code: "SWEETKRT", type: "percent", value: 15, minOrder: 1200, expiry: "2026-10-15" }
];

const DEFAULT_REVIEWS = [
    { name: "Srinivas Rao", rating: 5, date: "2026-07-01", comment: "Tapeswaram Madatha Kaja here is absolutely legendary. Pure ghee taste and perfect sweetness!" },
    { name: "Lakshmi Prasanna", rating: 5, date: "2026-07-05", comment: "The Atreyapuram Pootharekulu are paper-thin and fully packed with dry fruits. Best sweet shop in Vizag!" },
    { name: "Kiran Kumar", rating: 4, date: "2026-07-10", comment: "Tasty Janthikalu and Chekkalu snacks. Fresh packaging and quick self-pickup." }
];

// Helper: Seed localStorage
function initLocalStorage() {
    // Database Migration Utility (Force-updates cache to version 4.0 containing clean sweet/snack images)
    const currentDBVersion = "4.0";
    const savedDBVersion = localStorage.getItem("devi_db_version");
    if (savedDBVersion !== currentDBVersion) {
        localStorage.removeItem("devi_products");
        localStorage.removeItem("devi_coupons");
        localStorage.removeItem("devi_reviews");
        localStorage.setItem("devi_db_version", currentDBVersion);
    }

    const existingProducts = localStorage.getItem("devi_products");
    let needsUpdate = false;
    if (!existingProducts) {
        needsUpdate = true;
    } else {
        try {
            const parsed = JSON.parse(existingProducts);
            if (!Array.isArray(parsed) || parsed.length !== DEFAULT_PRODUCTS.length) {
                needsUpdate = true;
            } else if (parsed.length > 0) {
                const firstImg = parsed[0].img || "";
                if (firstImg.includes("wikimedia") || firstImg.includes("wikipedia") || firstImg.includes("photo-1587314168485")) {
                    needsUpdate = true;
                } else {
                    const hasVeggies = parsed.some(p => p.img && (p.img.includes("photo-1601050690597") || p.img.includes("photo-1626132647523")));
                    if (hasVeggies) {
                        needsUpdate = true;
                    }
                }
            }
        } catch (e) {
            needsUpdate = true;
        }
    }
                        
    if (needsUpdate) {
        localStorage.setItem("devi_products", JSON.stringify(DEFAULT_PRODUCTS));
    }
    if (!localStorage.getItem("devi_coupons")) {
        localStorage.setItem("devi_coupons", JSON.stringify(DEFAULT_COUPONS));
    }
    if (!localStorage.getItem("devi_reviews")) {
        localStorage.setItem("devi_reviews", JSON.stringify(DEFAULT_REVIEWS));
    }
    if (!localStorage.getItem("devi_orders")) {
        localStorage.setItem("devi_orders", JSON.stringify([]));
    }
    // Loyalty and Account State
    if (!localStorage.getItem("devi_user")) {
        localStorage.setItem("devi_user", JSON.stringify({
            name: "Devi Customer",
            email: "customer@devi.com",
            phone: "+91 98765 43210",
            address: {
                house: "Flat 402, Golden Residency",
                street: "Simhachalam Road",
                area: "Adavivaram",
                city: "Visakhapatnam",
                state: "Andhra Pradesh",
                pincode: "530028"
            },
            loyaltyPoints: 320,
            ordersHistory: []
        }));
    }
}

// Global Core Variables
let products = [];
let coupons = [];
let reviews = [];
let orders = [];
let cart = [];
let currentUser = null;
let activeCoupon = null;
let loyaltyRedeemed = false; // Whether points are redeemed for checkout

// Load state from local storage
function loadState() {
    products = JSON.parse(localStorage.getItem("devi_products"));
    coupons = JSON.parse(localStorage.getItem("devi_coupons"));
    reviews = JSON.parse(localStorage.getItem("devi_reviews"));
    orders = JSON.parse(localStorage.getItem("devi_orders"));
    currentUser = JSON.parse(localStorage.getItem("devi_user"));
    
    // Load active cart if any
    const savedCart = localStorage.getItem("devi_cart");
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Save state to local storage
function saveState() {
    localStorage.setItem("devi_products", JSON.stringify(products));
    localStorage.setItem("devi_reviews", JSON.stringify(reviews));
    localStorage.setItem("devi_orders", JSON.stringify(orders));
    localStorage.setItem("devi_user", JSON.stringify(currentUser));
    localStorage.setItem("devi_cart", JSON.stringify(cart));
}

// Helper: Calculate product price based on weight option
// Weight multipliers: 250g = 1.0, 500g = 1.9, 1kg = 3.6, 2kg = 7.0
function getPriceForWeight(basePrice, weight) {
    switch (weight) {
        case "250g": return basePrice;
        case "500g": return Math.round(basePrice * 1.9);
        case "1kg": return Math.round(basePrice * 3.6);
        case "2kg": return Math.round(basePrice * 7.0);
        default: return basePrice;
    }
}

// Customer Loyalty Tiers
// Bronze (<500), Silver (500-1500), Gold (1500-3000), Premium (>3000)
function getLoyaltyTier(points) {
    if (points < 500) return "Bronze";
    if (points < 1500) return "Silver";
    if (points < 3000) return "Gold";
    return "Premium";
}

// Initialize Application UI
document.addEventListener("DOMContentLoaded", () => {
    initLocalStorage();
    loadState();
    
    // Hide Loader
    setTimeout(() => {
        const loader = document.getElementById("loader");
        if (loader) loader.classList.add("fade-out");
    }, 600);

    // Initial renders
    renderProducts();
    renderTodayFresh();
    renderReviews();
    renderCart();
    updateLoyaltyUI();
    initTheme();
    initMobileNav();
    initScrollToTop();
    initGalleryHover();

    // Listen to Storage updates (triggers instant refresh when Admin dashboard modifies products/orders)
    window.addEventListener("storage", (e) => {
        if (e.key === "devi_products" || e.key === "devi_orders" || e.key === "devi_reviews") {
            loadState();
            renderProducts();
            renderTodayFresh();
            renderReviews();
            renderCart();
        }
    });

    // Snappy focus & tab-switch sync updates
    window.addEventListener("focus", () => {
        loadState();
        renderProducts();
        renderTodayFresh();
        renderCart();
    });

    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") {
            loadState();
            renderProducts();
            renderTodayFresh();
            renderCart();
        }
    });
});

// Theme Management
function initTheme() {
    const themeBtn = document.getElementById("theme-toggle");
    if (!themeBtn) return;
    
    // Check saved mode
    if (localStorage.getItem("dark_mode") === "true") {
        document.body.classList.add("dark-mode");
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        localStorage.setItem("dark_mode", isDark);
        themeBtn.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    });
}

// Mobile Navbar Toggle
function initMobileNav() {
    const toggle = document.querySelector(".mobile-nav-toggle");
    const nav = document.querySelector("nav");
    const navLinks = document.querySelectorAll("nav a");

    if (toggle && nav) {
        toggle.addEventListener("click", () => {
            nav.classList.toggle("open");
            const isOpen = nav.classList.contains("open");
            toggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
        });

        // Close on nav click
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                nav.classList.remove("open");
                toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            });
        });
    }

    // Scroll Sticky Header change
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
        
        // Highlight active navigation section
        let current = "";
        const sections = document.querySelectorAll("section");
        sections.forEach(sec => {
            const secTop = sec.offsetTop - 120;
            if (window.pageYOffset >= secTop) {
                current = sec.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    });
}

// Scroll to Top Button
function initScrollToTop() {
    const scrollBtn = document.getElementById("scroll-to-top");
    if (!scrollBtn) return;
    
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            scrollBtn.classList.add("visible");
        } else {
            scrollBtn.classList.remove("visible");
        }
    });

    scrollBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// Simple Gallery Hover Sound/Log
function initGalleryHover() {
    const galleryItems = document.querySelectorAll(".gallery-item");
    galleryItems.forEach(item => {
        item.addEventListener("mouseenter", () => {
            // Can trigger subtle sound or animation here
        });
    });
}

// Render Sweets Catalogue
function renderProducts() {
    const grid = document.getElementById("products-grid");
    if (!grid) return;

    // Filters
    const searchQuery = document.getElementById("search-box")?.value.toLowerCase() || "";
    const catFilter = document.querySelector(".filter-btn.active")?.dataset.category || "All";
    const statusFilter = document.getElementById("filter-status")?.value || "All";
    const sortFilter = document.getElementById("sort-by")?.value || "Default";

    let filtered = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchQuery) || p.desc.toLowerCase().includes(searchQuery) || p.ingredients.toLowerCase().includes(searchQuery);
        const matchesCat = (catFilter === "All") || (p.category === catFilter);
        
        let matchesStatus = true;
        if (statusFilter === "fresh") matchesStatus = (p.status === "fresh");
        if (statusFilter === "limited") matchesStatus = (p.status === "limited");
        if (statusFilter === "soldout") matchesStatus = (p.status === "soldout");
        if (statusFilter === "bestsellers") matchesStatus = p.bestSeller;

        return matchesSearch && matchesCat && matchesStatus;
    });

    // Sorting
    if (sortFilter === "PriceAsc") {
        filtered.sort((a, b) => a.basePrice - b.basePrice);
    } else if (sortFilter === "PriceDesc") {
        filtered.sort((a, b) => b.basePrice - a.basePrice);
    } else if (sortFilter === "ShelfLife") {
        filtered.sort((a, b) => parseInt(b.shelfLife) - parseInt(a.shelfLife));
    }

    grid.innerHTML = "";
    if (filtered.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; opacity: 0.7;">
            <i class="fa-solid fa-magnifying-glass" style="font-size: 2.5rem; color: var(--primary); margin-bottom:12px;"></i>
            <p>No products match your criteria. Try another search or filter!</p>
        </div>`;
        return;
    }

    filtered.forEach(p => {
        const selectedWeight = "500g"; // Default selection
        const price = getPriceForWeight(p.basePrice, selectedWeight);
        
        let statusBadge = "";
        if (p.status === "fresh") statusBadge = `<span class="product-status fresh"><i class="fa-solid fa-circle"></i> Fresh Today</span>`;
        else if (p.status === "limited") statusBadge = `<span class="product-status limited"><i class="fa-solid fa-circle"></i> Limited Stock</span>`;
        else statusBadge = `<span class="product-status soldout"><i class="fa-solid fa-circle"></i> Sold Out</span>`;

        const card = document.createElement("div");
        card.className = "product-card";
        card.id = `card-${p.id}`;
        
        const isBestseller = p.bestSeller ? `<span class="card-badge">BEST SELLER</span>` : "";
        
        // Wishlist active check
        const inWish = localStorage.getItem(`devi_wish_${p.id}`) === "true";
        const wishClass = inWish ? "active" : "";

        card.innerHTML = `
            ${isBestseller}
            <button class="card-wishlist-btn ${wishClass}" onclick="toggleWishlist('${p.id}')">
                <i class="fa-solid fa-heart"></i>
            </button>
            <div class="product-img-box">
                <img src="${p.img}" alt="${p.name}" class="product-img" loading="lazy">
            </div>
            <div class="product-info">
                <div class="product-meta">
                    ${statusBadge}
                    <span class="product-shelf-life"><i class="fa-solid fa-hourglass-half"></i> ${p.shelfLife}</span>
                </div>
                <h3 class="product-name">${p.name}</h3>
                <p class="product-desc">${p.desc}</p>
                
                <details class="product-details-dropdown">
                    <summary class="details-summary">View Ingredients & Shelf Life</summary>
                    <div class="details-content">
                        <p><strong>Ingredients:</strong> ${p.ingredients}</p>
                        <p><strong>Shelf Life:</strong> Keep fresh for up to ${p.shelfLife} in cool dry storage.</p>
                    </div>
                </details>

                <div class="card-options">
                    <div class="weight-selector-container">
                        <span class="weight-label">Select Weight:</span>
                        <div class="weight-chips">
                            <div class="weight-chip" onclick="setCardWeight('${p.id}', '250g')">250g</div>
                            <div class="weight-chip selected" onclick="setCardWeight('${p.id}', '500g')">500g</div>
                            <div class="weight-chip" onclick="setCardWeight('${p.id}', '1kg')">1kg</div>
                            <div class="weight-chip" onclick="setCardWeight('${p.id}', '2kg')">2kg</div>
                        </div>
                    </div>

                    <div class="price-qty-row">
                        <span class="product-price" id="price-${p.id}">₹${price}</span>
                        <div class="qty-selector">
                            <button class="qty-btn" onclick="adjustCardQty('${p.id}', -1)"><i class="fa-solid fa-minus"></i></button>
                            <span class="qty-val" id="qty-${p.id}">1</span>
                            <button class="qty-btn" onclick="adjustCardQty('${p.id}', 1)"><i class="fa-solid fa-plus"></i></button>
                        </div>
                    </div>

                    <div class="card-actions-row">
                        <button class="btn btn-secondary btn-sm" onclick="handleAddToCart('${p.id}')" ${p.status === 'soldout' ? 'disabled' : ''}>
                            <i class="fa-solid fa-cart-shopping"></i> Add
                        </button>
                        <button class="btn btn-primary btn-sm" onclick="handleBuyNow('${p.id}')" ${p.status === 'soldout' ? 'disabled' : ''}>
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Catalogue filter events
function filterCategory(element, catName) {
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    element.classList.add("active");
    renderProducts();
}

function handleSearch(e) {
    renderProducts();
}

function handleFilterChange() {
    renderProducts();
}

// Product Card Specific UI Interactions
const cardSelectedWeight = {}; // Tracks selected weights per product ID
const cardSelectedQty = {};    // Tracks quantity per product ID

function setCardWeight(prodId, weight) {
    cardSelectedWeight[prodId] = weight;
    
    // Highlight selected chip
    const chips = document.querySelectorAll(`#card-${prodId} .weight-chip`);
    chips.forEach(c => {
        c.classList.remove("selected");
        if (c.innerText === weight) c.classList.add("selected");
    });

    // Update Price display
    const p = products.find(prod => prod.id === prodId);
    if (p) {
        const price = getPriceForWeight(p.basePrice, weight);
        document.getElementById(`price-${prodId}`).innerText = `₹${price}`;
    }
}

function adjustCardQty(prodId, delta) {
    let currentQty = cardSelectedQty[prodId] || 1;
    currentQty += delta;
    if (currentQty < 1) currentQty = 1;
    cardSelectedQty[prodId] = currentQty;
    document.getElementById(`qty-${prodId}`).innerText = currentQty;
}

// Add to Cart Logic
function handleAddToCart(prodId) {
    const p = products.find(prod => prod.id === prodId);
    if (!p || p.status === "soldout") return;

    const weight = cardSelectedWeight[prodId] || "500g";
    const qty = cardSelectedQty[prodId] || 1;

    addToCart(p, weight, qty);
    
    // Reset card qty display
    cardSelectedQty[prodId] = 1;
    const qtyEl = document.getElementById(`qty-${prodId}`);
    if (qtyEl) qtyEl.innerText = 1;

    // Toast confirmation
    showToast(`Added ${qty} × ${p.name} (${weight}) to Cart!`);
}

function handleBuyNow(prodId) {
    handleAddToCart(prodId);
    openCartDrawer();
    openCheckoutModal();
}

function addToCart(product, weight, qty) {
    const existingIndex = cart.findIndex(item => item.id === product.id && item.weight === weight);
    if (existingIndex > -1) {
        cart[existingIndex].qty += qty;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            img: product.img,
            weight: weight,
            qty: qty,
            basePrice: product.basePrice,
            category: product.category
        });
    }
    saveState();
    renderCart();
    
    // AI Upsell recommendation prompt when item is added to cart
    triggerAiRecommendation(product.name, product.category);
}

// Toggle Wishlist
function toggleWishlist(prodId) {
    const inWish = localStorage.getItem(`devi_wish_${prodId}`) === "true";
    localStorage.setItem(`devi_wish_${prodId}`, !inWish);
    
    const btn = document.querySelector(`#card-${prodId} .card-wishlist-btn`);
    if (btn) {
        btn.classList.toggle("active");
    }
    showToast(!inWish ? "Added sweet to Wishlist!" : "Removed sweet from Wishlist.");
}

// Toast Notification
function showToast(message) {
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        container.style.position = "fixed";
        container.style.bottom = "30px";
        container.style.right = "30px";
        container.style.zIndex = "2000";
        container.style.display = "flex";
        container.style.flexDirection = "column";
        container.style.gap = "10px";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.style.background = "var(--secondary)";
    toast.style.color = "var(--bg-cream)";
    toast.style.border = "1px solid var(--gold)";
    toast.style.padding = "12px 24px";
    toast.style.borderRadius = "8px";
    toast.style.boxShadow = "0 4px 15px rgba(0,0,0,0.15)";
    toast.style.fontSize = "0.85rem";
    toast.style.fontWeight = "600";
    toast.style.display = "flex";
    toast.style.alignItems = "center";
    toast.style.gap = "8px";
    toast.style.animation = "slideInLeft 0.3s ease forwards";

    toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--gold);"></i> ${message}`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(20px)";
        toast.style.transition = "all 0.5s ease";
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// Shopping Cart Drawer Management
function openCartDrawer() {
    const drawer = document.getElementById("cart-drawer");
    if (drawer) drawer.classList.add("open");
}

function closeCartDrawer() {
    const drawer = document.getElementById("cart-drawer");
    if (drawer) drawer.classList.remove("open");
}

function renderCart() {
    const body = document.getElementById("cart-items-container");
    const badge = document.getElementById("cart-count-badge");
    if (!body) return;

    body.innerHTML = "";
    
    // Total count of items
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    if (badge) {
        badge.innerText = totalCount;
        badge.style.display = totalCount > 0 ? "flex" : "none";
    }

    if (cart.length === 0) {
        body.innerHTML = `
            <div class="cart-empty-state">
                <i class="fa-solid fa-basket-shopping"></i>
                <p>Your shopping cart is empty.<br>Select some tasty sweets to begin ordering!</p>
            </div>
        `;
        updateCartTotals(0);
        return;
    }

    cart.forEach((item, index) => {
        const itemPrice = getPriceForWeight(item.basePrice, item.weight);
        const itemTotal = itemPrice * item.qty;

        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
            <img src="${item.img}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-meta">Weight: ${item.weight} | Price: ₹${itemPrice}</div>
                <div class="cart-item-qty-actions">
                    <div class="qty-selector">
                        <button class="qty-btn" onclick="adjustCartQty(${index}, -1)"><i class="fa-solid fa-minus"></i></button>
                        <span class="qty-val">${item.qty}</span>
                        <button class="qty-btn" onclick="adjustCartQty(${index}, 1)"><i class="fa-solid fa-plus"></i></button>
                    </div>
                    <button class="cart-item-remove" onclick="removeCartItem(${index})"><i class="fa-solid fa-trash-can"></i> Remove</button>
                </div>
            </div>
            <div class="cart-item-price">₹${itemTotal}</div>
        `;
        body.appendChild(row);
    });

    // Subtotal
    const subtotal = cart.reduce((sum, item) => sum + (getPriceForWeight(item.basePrice, item.weight) * item.qty), 0);
    updateCartTotals(subtotal);
}

function adjustCartQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty < 1) cart[index].qty = 1;
    saveState();
    renderCart();
}

function removeCartItem(index) {
    cart.splice(index, 1);
    saveState();
    renderCart();
}

// Calculate totals including taxes, shipping, coupons, loyalty points
function updateCartTotals(subtotal) {
    const subtotalEl = document.getElementById("cart-subtotal");
    const discountEl = document.getElementById("cart-discount");
    const gstEl = document.getElementById("cart-gst");
    const shippingEl = document.getElementById("cart-shipping");
    const grandTotalEl = document.getElementById("cart-grand-total");

    if (!subtotalEl) return;

    // Calculations
    let discount = 0;
    
    // Apply Active Coupon
    if (activeCoupon) {
        if (subtotal >= activeCoupon.minOrder) {
            if (activeCoupon.type === "percent") {
                discount = Math.round(subtotal * (activeCoupon.value / 100));
            } else {
                discount = activeCoupon.value;
            }
            document.getElementById("coupon-feedback").innerText = `Coupon ${activeCoupon.code} applied! (-₹${discount})`;
            document.getElementById("coupon-feedback").style.color = "var(--success)";
        } else {
            activeCoupon = null;
            document.getElementById("coupon-feedback").innerText = `Min order ₹${activeCoupon ? activeCoupon.minOrder : 0} not met. Coupon removed.`;
            document.getElementById("coupon-feedback").style.color = "var(--danger)";
        }
    } else {
        document.getElementById("coupon-feedback").innerText = "";
    }

    // Apply loyalty points redemption discount at checkout
    let loyaltyDiscount = 0;
    if (loyaltyRedeemed && currentUser) {
        // Assume points can pay up to 20% of the cart value, 10 points = ₹1
        const maxRedeemCash = Math.round(subtotal * 0.2);
        const availableCashValue = Math.floor(currentUser.loyaltyPoints / 10);
        loyaltyDiscount = Math.min(availableCashValue, maxRedeemCash);
        discount += loyaltyDiscount;
        
        const redeemedPoints = loyaltyDiscount * 10;
        document.getElementById("loyalty-redeem-feedback").innerText = `Redeemed ${redeemedPoints} loyalty points (-₹${loyaltyDiscount})`;
        document.getElementById("loyalty-redeem-feedback").style.color = "var(--success)";
    }

    const netValue = subtotal - discount;
    const gst = Math.round(netValue * 0.05); // 5% GST on sweets
    
    // Delivery Charges (Free delivery for orders above ₹500, else ₹40)
    const shipping = (subtotal === 0 || netValue >= 500) ? 0 : 40;
    const grandTotal = Math.max(0, netValue + gst + shipping);

    // Render numbers
    subtotalEl.innerText = `₹${subtotal}`;
    discountEl.innerText = `-₹${discount}`;
    gstEl.innerText = `₹${gst}`;
    shippingEl.innerText = shipping === 0 ? "FREE" : `₹${shipping}`;
    grandTotalEl.innerText = `₹${grandTotal}`;
}

// Coupon Form
function applyCouponCode() {
    const code = document.getElementById("coupon-input").value.trim().toUpperCase();
    const feedback = document.getElementById("coupon-feedback");
    
    if (!code) {
        feedback.innerText = "Please enter a valid coupon code.";
        feedback.style.color = "var(--danger)";
        return;
    }

    const coupon = coupons.find(c => c.code === code);
    if (!coupon) {
        feedback.innerText = "Invalid Coupon Code.";
        feedback.style.color = "var(--danger)";
        return;
    }

    // Calculate subtotal
    const subtotal = cart.reduce((sum, item) => sum + (getPriceForWeight(item.basePrice, item.weight) * item.qty), 0);
    
    if (subtotal < coupon.minOrder) {
        feedback.innerText = `Minimum order value of ₹${coupon.minOrder} required for this coupon.`;
        feedback.style.color = "var(--danger)";
        return;
    }

    activeCoupon = coupon;
    renderCart();
}

// Toggle Loyalty points redemption
function toggleLoyaltyRedeem() {
    if (!currentUser || currentUser.loyaltyPoints < 10) {
        alert("You need at least 10 loyalty points to redeem a discount!");
        return;
    }
    loyaltyRedeemed = !loyaltyRedeemed;
    
    const btn = document.getElementById("btn-redeem-loyalty");
    if (btn) {
        btn.innerText = loyaltyRedeemed ? "Cancel Redemption" : "Redeem Points";
        btn.classList.toggle("btn-primary");
        btn.classList.toggle("btn-secondary");
    }
    
    if (!loyaltyRedeemed) {
        const feedback = document.getElementById("loyalty-redeem-feedback");
        if (feedback) feedback.innerText = "";
    }
    
    renderCart();
}

// Render "Today's Fresh" Section hero sweet
function renderTodayFresh() {
    const badge = document.getElementById("today-fresh-badge");
    const cardGrid = document.getElementById("today-fresh-grid");
    if (!cardGrid) return;

    // Filter products having status "fresh" and show them in a highlighted list
    const freshSweets = products.filter(p => p.status === "fresh");
    cardGrid.innerHTML = "";

    if (freshSweets.length === 0) {
        cardGrid.innerHTML = `<p>Check back later! Fresh batch in preparation.</p>`;
        return;
    }

    // Take the first fresh sweet as the highlights hero card
    const heroSweet = freshSweets[0];
    
    const container = document.createElement("div");
    container.className = "fresh-hero-card";
    container.innerHTML = `
        <div class="fresh-hero-info">
            <span class="fresh-badge"><i class="fa-solid fa-certificate"></i> Today's Highlight</span>
            <h3>${heroSweet.name}</h3>
            <p>${heroSweet.desc}</p>
            <div class="fresh-countdown">
                <div class="cd-box"><span class="cd-val">06</span><span class="cd-lbl">Hrs</span></div>
                <div class="cd-box"><span class="cd-val">42</span><span class="cd-lbl">Min</span></div>
                <div class="cd-box"><span class="cd-val">15</span><span class="cd-lbl">Sec</span></div>
            </div>
            <button class="btn btn-primary" onclick="scrollToElement('products')">Order Now</button>
        </div>
        <div class="fresh-img-container">
            <img src="${heroSweet.img}" alt="${heroSweet.name}">
        </div>
    `;
    cardGrid.appendChild(container);

    // Simple countdown timer mock
    setInterval(() => {
        const timerBoxes = document.querySelectorAll(".cd-val");
        if (timerBoxes.length === 3) {
            let hours = parseInt(timerBoxes[0].innerText);
            let mins = parseInt(timerBoxes[1].innerText);
            let secs = parseInt(timerBoxes[2].innerText);

            secs--;
            if (secs < 0) {
                secs = 59;
                mins--;
                if (mins < 0) {
                    mins = 59;
                    hours--;
                    if (hours < 0) {
                        hours = 12; // Reset
                    }
                }
            }

            timerBoxes[0].innerText = String(hours).padStart(2, '0');
            timerBoxes[1].innerText = String(mins).padStart(2, '0');
            timerBoxes[2].innerText = String(secs).padStart(2, '0');
        }
    }, 1000);
}

// Scroll navigation utility
function scrollToElement(id) {
    const el = document.getElementById(id);
    if (el) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = el.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }
}

// Render Customer Reviews
function renderReviews() {
    const container = document.getElementById("reviews-list");
    if (!container) return;

    container.innerHTML = "";
    reviews.forEach(r => {
        let stars = "";
        for (let i = 1; i <= 5; i++) {
            stars += i <= r.rating ? '<i class="fa-solid fa-star"></i>' : '<i class="fa-regular fa-star"></i>';
        }

        const card = document.createElement("div");
        card.className = "review-card";
        card.innerHTML = `
            <div class="review-header">
                <span class="reviewer-name">${r.name}</span>
                <span class="review-date">${r.date}</span>
            </div>
            <div class="star-rating">${stars}</div>
            <p class="review-comment">"${r.comment}"</p>
        `;
        container.appendChild(card);
    });
}

// Review stars input selection
let selectedRatingStars = 5;
function setRatingStar(rating) {
    selectedRatingStars = rating;
    const stars = document.querySelectorAll(".rating-select-stars i");
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add("active");
            star.classList.replace("fa-regular", "fa-solid");
        } else {
            star.classList.remove("active");
            star.classList.replace("fa-solid", "fa-regular");
        }
    });
}

// Submit Review Form
function submitReview(e) {
    e.preventDefault();
    const name = document.getElementById("review-name").value.trim();
    const comment = document.getElementById("review-comment").value.trim();

    if (!name || !comment) {
        alert("Please enter both your name and review comment!");
        return;
    }

    const newRev = {
        name: name,
        rating: selectedRatingStars,
        date: new Date().toISOString().split("T")[0],
        comment: comment
    };

    reviews.unshift(newRev);
    saveState();
    renderReviews();

    // Reset Form
    document.getElementById("review-name").value = "";
    document.getElementById("review-comment").value = "";
    setRatingStar(5);

    showToast("Thank you! Your review has been added.");
}

// Redirection helper for Google Reviews
function handleLeaveReviewRedirect() {
    alert("DEMO MODE: In production, this button redirects customers directly to the Google Maps Review page for Tapeswaram Vaari Devi Home Foods (Simhachalam branch).");
}

// Contact Form validation
function handleContactFormSubmit(event) {
    event.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const phone = document.getElementById("contact-phone").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-msg").value.trim();

    if (!name || !phone || !email || !message) {
        alert("Please fill in all the contact form fields!");
        return;
    }

    // Basic email / phone validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[0-9]{10,12}$/;

    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address!");
        return;
    }

    if (!phoneRegex.test(phone.replace(/\s+/g, ""))) {
        alert("Please enter a valid 10-digit phone number!");
        return;
    }

    alert(`Thank you, ${name}! Your feedback has been received. (Simulated message receipt in Demo Mode)`);
    
    // Clear form
    document.getElementById("contact-form").reset();
}

// Customer account section
function updateLoyaltyUI() {
    const tierEl = document.getElementById("loyalty-tier");
    const pointsEl = document.getElementById("loyalty-points");
    const progressEl = document.getElementById("loyalty-progress-fill");
    
    if (currentUser) {
        if (tierEl) tierEl.innerText = getLoyaltyTier(currentUser.loyaltyPoints);
        if (pointsEl) pointsEl.innerText = `${currentUser.loyaltyPoints} Points`;
        
        // Progress bar simulation (towards next tier cap, e.g. 1500 for Silver, 3000 for Gold)
        const points = currentUser.loyaltyPoints;
        let percentage = 0;
        let nextTier = "Silver";
        if (points < 500) {
            percentage = Math.round((points / 500) * 100);
            nextTier = "Silver";
        } else if (points < 1500) {
            percentage = Math.round(((points - 500) / 1000) * 100);
            nextTier = "Gold";
        } else if (points < 3000) {
            percentage = Math.round(((points - 1500) / 1500) * 100);
            nextTier = "Premium";
        } else {
            percentage = 100;
            nextTier = "None (MAX TIER)";
        }
        
        if (progressEl) progressEl.style.width = `${percentage}%`;
        const nextTierEl = document.getElementById("loyalty-next-tier");
        if (nextTierEl) nextTierEl.innerText = `${500 - (points % 500)} points remaining until ${nextTier} tier.`;

        // Render previous orders list in account dashboard
        renderOrdersHistory();
    }
}

function renderOrdersHistory() {
    const container = document.getElementById("orders-history-list");
    if (!container) return;

    // Filter orders matching customer email
    const userOrders = orders.filter(o => o.customer.email === currentUser.email);
    container.innerHTML = "";

    if (userOrders.length === 0) {
        container.innerHTML = `<p style="opacity:0.7; font-size:0.85rem;">You haven't placed any orders yet.</p>`;
        return;
    }

    userOrders.reverse().forEach(o => {
        const row = document.createElement("div");
        row.style.border = "1px solid rgba(123,30,30,0.1)";
        row.style.borderRadius = "8px";
        row.style.padding = "16px";
        row.style.marginBottom = "12px";
        row.style.fontSize = "0.8rem";
        
        let itemsDesc = o.items.map(item => `${item.name} (${item.weight}) × ${item.qty}`).join(", ");
        
        let statusBadgeClass = "fresh";
        if (o.status === "New") statusBadgeClass = "limited";
        if (o.status === "Cancelled" || o.status === "Rejected") statusBadgeClass = "soldout";

        row.innerHTML = `
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-weight:bold;">
                <span>Order #${o.orderNumber}</span>
                <span class="product-status ${statusBadgeClass}"><i class="fa-solid fa-circle"></i> ${o.status}</span>
            </div>
            <div style="margin-bottom:6px; opacity:0.8;"><strong>Items:</strong> ${itemsDesc}</div>
            <div style="margin-bottom:8px; opacity:0.8;"><strong>Total paid:</strong> ₹${o.totalValue} | <strong>Date:</strong> ${o.orderTime.substring(0, 10)}</div>
            <div style="display:flex; gap:8px;">
                <button class="btn btn-outline-gold btn-sm" style="padding: 4px 10px; font-size:0.75rem;" onclick="trackOrderDetails('${o.orderNumber}')">Track Order</button>
                <button class="btn btn-secondary btn-sm" style="padding: 4px 10px; font-size:0.75rem;" onclick="downloadInvoicePDF('${o.orderNumber}')"><i class="fa-solid fa-file-pdf"></i> Invoice</button>
            </div>
        `;
        container.appendChild(row);
    });
}

// Modal open/close helpers
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add("open");
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove("open");
}

// Populate Checkout Modal Address fields with Saved User fields
function openCheckoutModal() {
    closeCartDrawer();
    
    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    if (currentUser) {
        document.getElementById("chk-name").value = currentUser.name;
        document.getElementById("chk-phone").value = currentUser.phone;
        document.getElementById("chk-email").value = currentUser.email;
        document.getElementById("chk-house").value = currentUser.address.house;
        document.getElementById("chk-street").value = currentUser.address.street;
        document.getElementById("chk-area").value = currentUser.address.area;
        document.getElementById("chk-city").value = currentUser.address.city;
        document.getElementById("chk-pincode").value = currentUser.address.pincode;
    }

    // Set Default delivery date & time (tomorrow)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById("chk-date").value = tomorrow.toISOString().substring(0, 10);
    document.getElementById("chk-time").value = "12:00";

    // Summarize quantities and final total
    let subtotal = cart.reduce((sum, item) => sum + (getPriceForWeight(item.basePrice, item.weight) * item.qty), 0);
    
    let discount = 0;
    if (activeCoupon) {
        discount = activeCoupon.type === "percent" ? Math.round(subtotal * (activeCoupon.value / 100)) : activeCoupon.value;
    }
    if (loyaltyRedeemed) {
        const maxRedeem = Math.round(subtotal * 0.2);
        const pointsCash = Math.floor(currentUser.loyaltyPoints / 10);
        discount += Math.min(pointsCash, maxRedeem);
    }

    const netVal = subtotal - discount;
    const gst = Math.round(netVal * 0.05);
    const shipping = netVal >= 500 ? 0 : 40;
    const total = netVal + gst + shipping;

    document.getElementById("checkout-total-summary").innerText = `Order Total to Pay: ₹${total} (Includes ₹${gst} GST & ${shipping === 0 ? 'Free' : '₹40'} delivery)`;

    openModal("checkout-modal");
}

// Place Order Form Submission
function submitOrder(e) {
    e.preventDefault();

    const name = document.getElementById("chk-name").value.trim();
    const phone = document.getElementById("chk-phone").value.trim();
    const email = document.getElementById("chk-email").value.trim();
    const house = document.getElementById("chk-house").value.trim();
    const street = document.getElementById("chk-street").value.trim();
    const area = document.getElementById("chk-area").value.trim();
    const city = document.getElementById("chk-city").value.trim();
    const state = document.getElementById("chk-state").value;
    const pincode = document.getElementById("chk-pincode").value.trim();
    
    const deliveryDate = document.getElementById("chk-date").value;
    const deliveryTime = document.getElementById("chk-time").value;
    const paymentMethod = document.getElementById("chk-payment").value;
    const instructions = document.getElementById("chk-instructions").value.trim();

    if (!name || !phone || !email || !house || !street || !area || !city || !pincode) {
        alert("Please fill in all address and contact details!");
        return;
    }

    // Place Order Construction
    const orderNum = "DEV-" + Math.floor(100000 + Math.random() * 900000);
    
    // Totals calculations
    let subtotal = cart.reduce((sum, item) => sum + (getPriceForWeight(item.basePrice, item.weight) * item.qty), 0);
    let discount = 0;
    let loyaltyDiscount = 0;
    if (activeCoupon) {
        discount = activeCoupon.type === "percent" ? Math.round(subtotal * (activeCoupon.value / 100)) : activeCoupon.value;
    }
    if (loyaltyRedeemed && currentUser) {
        const maxRedeem = Math.round(subtotal * 0.2);
        const pointsCash = Math.floor(currentUser.loyaltyPoints / 10);
        loyaltyDiscount = Math.min(pointsCash, maxRedeem);
        discount += loyaltyDiscount;
        // Deduct loyalty points
        currentUser.loyaltyPoints -= loyaltyDiscount * 10;
    }

    const netVal = subtotal - discount;
    const gst = Math.round(netVal * 0.05);
    const shipping = netVal >= 500 ? 0 : 40;
    const grandTotal = netVal + gst + shipping;

    // Award Loyalty Points for new purchase (1 point per ₹10 spent)
    const earnedPoints = Math.round(grandTotal / 10);
    currentUser.loyaltyPoints += earnedPoints;

    const newOrder = {
        orderNumber: orderNum,
        orderTime: new Date().toISOString(),
        status: "New", // New, Accepted, Preparing, Packed, Out for Delivery, Delivered, Cancelled
        paymentMethod: paymentMethod,
        totalValue: grandTotal,
        subtotal: subtotal,
        discount: discount,
        gst: gst,
        shipping: shipping,
        earnedPoints: earnedPoints,
        items: [...cart],
        customer: {
            name: name,
            phone: phone,
            email: email,
            address: { house, street, area, city, state, pincode }
        },
        deliverySlot: { date: deliveryDate, time: deliveryTime },
        instructions: instructions
    };

    orders.push(newOrder);
    saveState();
    
    // Save updated address fields to account defaults
    currentUser.name = name;
    currentUser.phone = phone;
    currentUser.email = email;
    currentUser.address = { house, street, area, city, state, pincode };
    saveState();

    // Clear Cart
    cart = [];
    activeCoupon = null;
    loyaltyRedeemed = false;
    saveState();
    renderCart();
    updateLoyaltyUI();

    closeModal("checkout-modal");
    
    // Show Order Confirmation
    showOrderConfirmation(newOrder);
}

// Render Order Confirmation Modal
function showOrderConfirmation(order) {
    const container = document.getElementById("confirmation-modal-body");
    if (!container) return;

    let itemsDesc = order.items.map(item => `
        <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:0.85rem;">
            <span>${item.name} (${item.weight}) × ${item.qty}</span>
            <span>₹${getPriceForWeight(item.basePrice, item.weight) * item.qty}</span>
        </div>
    `).join("");

    container.innerHTML = `
        <div style="text-align: center; margin-bottom: 24px; color: var(--success);">
            <i class="fa-solid fa-circle-check" style="font-size: 3.5rem; margin-bottom: 12px; color:var(--primary);"></i>
            <h3>Order Placed Successfully!</h3>
            <p style="color:var(--text-dark); font-size:0.9rem;">Thank you, ${order.customer.name}. Your order has been registered.</p>
        </div>
        
        <div style="background-color:rgba(123,30,30,0.03); border:1px solid rgba(212,175,55,0.2); border-radius:8px; padding:16px; margin-bottom:20px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-weight:bold; font-size:0.9rem;">
                <span>Order Number:</span>
                <span style="color:var(--primary);">${order.orderNumber}</span>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:0.8rem; opacity:0.8;">
                <span>Estimated Delivery Slot:</span>
                <span>${order.deliverySlot.date} @ ${order.deliverySlot.time}</span>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:12px; font-size:0.8rem; opacity:0.8;">
                <span>Payment Method:</span>
                <span>${order.paymentMethod}</span>
            </div>
            
            <div style="border-top:1px dashed rgba(123,30,30,0.1); padding-top:12px; margin-bottom:12px;">
                <h4 style="font-size:0.85rem; margin-bottom:8px;">Order Details:</h4>
                ${itemsDesc}
            </div>

            <div style="border-top:1px dashed rgba(123,30,30,0.1); padding-top:12px; font-size:0.85rem;">
                <div style="display:flex; justify-content:space-between; margin-bottom:6px; opacity:0.8;">
                    <span>Subtotal:</span>
                    <span>₹${order.subtotal}</span>
                </div>
                <div style="display:flex; justify-content:space-between; margin-bottom:6px; color:var(--success);">
                    <span>Discount:</span>
                    <span>-₹${order.discount}</span>
                </div>
                <div style="display:flex; justify-content:space-between; margin-bottom:6px; opacity:0.8;">
                    <span>GST (5%):</span>
                    <span>₹${order.gst}</span>
                </div>
                <div style="display:flex; justify-content:space-between; margin-bottom:6px; opacity:0.8;">
                    <span>Delivery Charges:</span>
                    <span>${order.shipping === 0 ? 'FREE' : '₹' + order.shipping}</span>
                </div>
                <div style="display:flex; justify-content:space-between; font-weight:bold; font-size:1.05rem; border-top:1px solid rgba(123,30,30,0.1); padding-top:8px; margin-top:8px;">
                    <span>Grand Total:</span>
                    <span>₹${order.totalValue}</span>
                </div>
            </div>
        </div>

        <div style="text-align:center; font-size:0.8rem; margin-bottom:20px;">
            <i class="fa-solid fa-medal" style="color:var(--gold);"></i> You earned <strong>${order.earnedPoints} Loyalty Points</strong> on this order!
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
            <button class="btn btn-secondary" onclick="downloadInvoicePDF('${order.orderNumber}')">
                <i class="fa-solid fa-file-pdf"></i> Download Invoice
            </button>
            <button class="btn btn-primary" onclick="closeModal('confirmation-modal'); scrollToElement('orders-history');">
                Track Status
            </button>
        </div>
    `;
    openModal("confirmation-modal");
}

// Track Order Status detail popup
function trackOrderDetails(orderNum) {
    const order = orders.find(o => o.orderNumber === orderNum);
    if (!order) return;

    const modalBody = document.getElementById("order-tracking-modal-body");
    if (!modalBody) return;

    // Timeline marker rendering
    const steps = ["New", "Accepted", "Preparing", "Packed", "Out for Delivery", "Delivered"];
    const statusIndex = steps.indexOf(order.status);
    
    let timelineHTML = "";
    steps.forEach((step, idx) => {
        let stepClass = "";
        let details = "";
        
        if (idx < statusIndex) {
            stepClass = "completed";
            details = "Completed";
        } else if (idx === statusIndex) {
            stepClass = "active";
            details = "In Progress";
        } else {
            stepClass = "";
            details = "Pending";
        }

        // Custom details labels
        if (step === "New") details = "Order recorded on server.";
        else if (step === "Accepted") details = "Devi Sweet Chef accepted order.";
        else if (step === "Preparing") details = "Sweets fresh preparation in progress.";
        else if (step === "Packed") details = "Hygienically packaged with seal.";
        else if (step === "Out for Delivery") details = "Dispatch boy on way to location.";
        else if (step === "Delivered") details = "Delivered at your home. Enjoy!";

        timelineHTML += `
            <div class="timeline-step ${stepClass}">
                <div class="timeline-marker"></div>
                <div class="timeline-info">
                    <h5>${step}</h5>
                    <p>${details}</p>
                </div>
            </div>
        `;
    });

    if (order.status === "Cancelled") {
        timelineHTML = `
            <div class="timeline-step completed" style="border-left:none;">
                <div class="timeline-marker" style="background-color:var(--danger); box-shadow:0 0 0 2px var(--danger);"></div>
                <div class="timeline-info">
                    <h5 style="color:var(--danger);">Cancelled / Rejected</h5>
                    <p>Order has been cancelled by customer or admin. Please contact support.</p>
                </div>
            </div>
        `;
    }

    modalBody.innerHTML = `
        <div style="display:flex; justify-content:space-between; margin-bottom:16px; border-bottom:1px solid rgba(123,30,30,0.08); padding-bottom:12px;">
            <div>
                <strong>Order ID:</strong> ${order.orderNumber}<br>
                <span style="font-size:0.75rem; opacity:0.7;">Time: ${order.orderTime.substring(0, 16).replace('T', ' ')}</span>
            </div>
            <div style="text-align:right;">
                <strong>Est. Delivery Slot:</strong><br>
                <span style="font-size:0.85rem; color:var(--primary); font-weight:bold;">${order.deliverySlot.date} @ ${order.deliverySlot.time}</span>
            </div>
        </div>

        <h4>Timeline Progress:</h4>
        <div class="tracking-timeline">
            ${timelineHTML}
        </div>
    `;

    openModal("order-tracking-modal");
}

// Download PDF Invoice
function downloadInvoicePDF(orderNum) {
    const order = orders.find(o => o.orderNumber === orderNum);
    if (!order) return;

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Premium Gold Header
    doc.setFillColor(123, 30, 30); // Deep Maroon
    doc.rect(0, 0, 210, 40, "F");

    doc.setTextColor(255, 248, 231); // Cream White
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("Tapeswaram Vaari Devi Home Foods", 15, 20);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text("Adavivaram, Simhachalam, Visakhapatnam | +91 96521 59333", 15, 30);

    // Invoice Meta
    doc.setTextColor(40, 40, 40);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("INVOICE SUMMARY", 15, 55);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Invoice ID: ${order.orderNumber}`, 15, 65);
    doc.text(`Date & Time: ${order.orderTime.substring(0, 19).replace("T", " ")}`, 15, 71);
    doc.text(`Payment Mode: ${order.paymentMethod}`, 15, 77);

    // Customer info block
    doc.setFont("helvetica", "bold");
    doc.text("Delivery Address:", 120, 65);
    doc.setFont("helvetica", "normal");
    doc.text(order.customer.name, 120, 71);
    doc.text(`${order.customer.address.house}, ${order.customer.address.street}`, 120, 77);
    doc.text(`${order.customer.address.area}, ${order.customer.address.city}`, 120, 83);
    doc.text(`${order.customer.address.state} - ${order.customer.address.pincode}`, 120, 89);
    doc.text(`Phone: ${order.customer.phone}`, 120, 95);

    // Table Header
    doc.setFillColor(245, 124, 0); // Royal Orange
    doc.rect(15, 105, 180, 8, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.text("Item Name", 20, 110);
    doc.text("Weight", 90, 110);
    doc.text("Qty", 120, 110);
    doc.text("Price (ea)", 140, 110);
    doc.text("Total", 175, 110);

    // Table Content
    let y = 120;
    doc.setTextColor(60, 60, 60);
    doc.setFont("helvetica", "normal");
    
    order.items.forEach(item => {
        const ea = getPriceForWeight(item.basePrice, item.weight);
        const itemTotal = ea * item.qty;
        
        doc.text(item.name, 20, y);
        doc.text(item.weight, 90, y);
        doc.text(String(item.qty), 121, y);
        doc.text(`Rs.${ea}`, 140, y);
        doc.text(`Rs.${itemTotal}`, 175, y);
        
        y += 8;
    });

    // Summary lines
    y += 4;
    doc.line(15, y, 195, y);
    y += 8;
    
    doc.setFont("helvetica", "normal");
    doc.text("Subtotal:", 135, y);
    doc.text(`Rs.${order.subtotal}`, 175, y);
    
    y += 6;
    doc.setTextColor(40, 120, 40);
    doc.text("Discount Code Applied:", 135, y);
    doc.text(`-Rs.${order.discount}`, 175, y);
    
    y += 6;
    doc.setTextColor(60, 60, 60);
    doc.text("GST (5%):", 135, y);
    doc.text(`Rs.${order.gst}`, 175, y);
    
    y += 6;
    doc.text("Delivery Charges:", 135, y);
    doc.text(order.shipping === 0 ? "FREE" : `Rs.${order.shipping}`, 175, y);
    
    y += 8;
    doc.setFillColor(123, 30, 30);
    doc.rect(130, y - 5, 65, 8, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.text("Grand Total:", 135, y);
    doc.text(`Rs.${order.totalValue}`, 175, y);

    // Footnote
    doc.setTextColor(120, 120, 120);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    doc.text("Thank you for shopping at Devi Home Foods! Visit again to taste traditional love.", 50, 200);

    doc.save(`Devi_Foods_Invoice_${order.orderNumber}.pdf`);
}

// Generate Scanned QR Codes modal trigger
// qrious CDN will render direct inside canvas
function showQrCodeModal(type) {
    const modalBody = document.getElementById("qr-modal-body");
    if (!modalBody) return;

    let titleText = "Scan to Order Online";
    let linkUrl = window.location.href; // Fallback
    let helpText = "Scan this QR code with any mobile device camera to open our online ordering system directly in your browser. Place orders seamlessly!";

    if (type === "menu") {
        titleText = "Scan to View Digital Menu";
        // Append anchor
        linkUrl = window.location.origin + window.location.pathname + "#sweets";
        helpText = "Scan this QR code at our store table to view today's fresh digital menu, view ingredients, check availability, and bookmark your favorites.";
    }

    modalBody.innerHTML = `
        <h4 style="color:var(--secondary); font-size:1.15rem; margin-bottom:12px;">${titleText}</h4>
        <div class="qr-canvas-container">
            <canvas id="qr-element-canvas"></canvas>
        </div>
        <p style="font-size:0.8rem; max-width:80%; opacity:0.8; line-height:1.4;">${helpText}</p>
        <button class="btn btn-outline-gold" onclick="closeModal('qr-modal')">Close Window</button>
    `;

    openModal("qr-modal");

    // Construct the QR code on the canvas
    setTimeout(() => {
        new QRious({
            element: document.getElementById("qr-element-canvas"),
            value: linkUrl,
            size: 200,
            foreground: "#7B1E1E", // Deep Maroon matches theme!
            background: "#FFF8E7" // Cream White
        });
    }, 100);
}

// AI SWEET SHOP ASSISTANT ENGINE (Floating widget)
const aiChatWidget = {
    isOpen: false,
    
    toggle() {
        this.isOpen = !this.isOpen;
        const chatWindow = document.getElementById("ai-chat-window");
        if (chatWindow) {
            chatWindow.classList.toggle("open", this.isOpen);
            if (this.isOpen && document.getElementById("ai-messages-list").children.length === 0) {
                // Send initial greeting
                this.addMessage("Welcome to Tapeswaram Vaari Devi Home Foods! 🍬 I am your virtual sweet chef assistant. Ask me to add sweets to your cart, check ingredient list, shelf life, or recommend special combos. How may I help you today?", "ai");
            }
        }
    },

    addMessage(text, sender) {
        const list = document.getElementById("ai-messages-list");
        if (!list) return;

        const msg = document.createElement("div");
        msg.className = `message ${sender}`;
        msg.innerHTML = text;
        list.appendChild(msg);
        
        // Auto scroll to bottom
        list.scrollTop = list.scrollHeight;
    },

    sendInput() {
        const inputEl = document.getElementById("ai-chat-input-text");
        if (!inputEl) return;

        const text = inputEl.value.trim();
        if (!text) return;

        // Render user message
        this.addMessage(text, "user");
        inputEl.value = "";

        // Process message responses
        setTimeout(() => {
            const aiResponse = this.processNLP(text);
            this.addMessage(aiResponse, "ai");
        }, 600);
    },

    quickSuggestion(suggestionText) {
        this.addMessage(suggestionText, "user");
        setTimeout(() => {
            const response = this.processNLP(suggestionText);
            this.addMessage(response, "ai");
        }, 600);
    },

    processNLP(text) {
        const query = text.toLowerCase();
        
        // Match: Order sweet keywords ("1 kg madatha kaja", "add 500g ariselu", etc.)
        // Regex to parse quantities like: 1kg, 2 kg, 250g, 500 g, 500grams
        const qtyMatch = query.match(/(\d+)\s*(kg|kilo|kilos|g|grams|gm|gms|piece|pieces)?/);
        const qty = qtyMatch ? parseInt(qtyMatch[1]) : 1;
        let weight = "500g"; // Default if weight is specified
        if (query.includes("250g") || query.includes("250 g")) weight = "250g";
        else if (query.includes("1kg") || query.includes("1 kg") || query.includes("1kilo")) weight = "1kg";
        else if (query.includes("2kg") || query.includes("2 kg") || query.includes("2kilo")) weight = "2kg";
        else if (query.includes("500g") || query.includes("500 g")) weight = "500g";

        // Find match in products
        let targetProduct = null;
        products.forEach(p => {
            const nameTokens = p.name.toLowerCase().split(" ");
            // Match name tokens
            const matchCount = nameTokens.filter(t => query.includes(t)).length;
            if (matchCount >= 1) {
                targetProduct = p;
            }
        });

        // 1. Add to cart actions
        if (query.includes("add") || query.includes("order") || query.includes("buy") || query.includes("cart") || query.includes("need") || query.includes("want")) {
            if (targetProduct) {
                if (targetProduct.status === "soldout") {
                    return `Ah, I am so sorry! 😔 Our fresh batch of <strong>${targetProduct.name}</strong> is currently sold out for the day. Please check back tomorrow morning, or let me recommend our fresh <strong>Pootharekulu</strong> which is prepared just an hour ago.`;
                }
                
                addToCart(targetProduct, weight, qty);
                openCartDrawer(); // visually open drawer
                
                let upsellSweets = "Pootharekulu";
                if (targetProduct.name === "Pootharekulu") upsellSweets = "Madatha Kaja";

                return `Great choice! ✔ I've added **${qty} × ${targetProduct.name} (${weight})** to your cart.<br><br>
                Would you also like to add some **${upsellSweets}** or a **Festival Gift Box**? Customers usually order these together for traditional feasts.`;
            }
        }

        // 2. Pricing inquiries
        if (query.includes("price") || query.includes("how much") || query.includes("cost") || query.includes("rate")) {
            if (targetProduct) {
                const base = targetProduct.basePrice;
                return `Our <strong>${targetProduct.name}</strong> is priced as follows:<br>
                • 250g: ₹${base}<br>
                • 500g: ₹${Math.round(base * 1.9)}<br>
                • 1kg: ₹${Math.round(base * 3.6)}<br>
                • 2kg: ₹${Math.round(base * 7.0)}<br>
                All made with pure cow ghee! Would you like me to add some to your cart?`;
            }
        }

        // 3. Ingredients inquiries
        if (query.includes("ingredient") || query.includes("what is in") || query.includes("made of") || query.includes("contain")) {
            if (targetProduct) {
                return `Here are the authentic ingredients for <strong>${targetProduct.name}</strong>:<br>
                🍳 ${targetProduct.ingredients}<br><br>
                We do not add any artificial colors or preservatives! It is 100% home style.`;
            }
        }

        // 4. Shelf life inquiries
        if (query.includes("shelf") || query.includes("expire") || query.includes("spoil") || query.includes("how long") || query.includes("keep")) {
            if (targetProduct) {
                return `Our <strong>${targetProduct.name}</strong> remains fresh for up to <strong>${targetProduct.shelfLife}</strong> in normal dry storage. No need to refrigerate, just keep it in an airtight jar!`;
            }
        }

        // 5. Festival and gift box suggestions
        if (query.includes("festival") || query.includes("gift") || query.includes("box") || query.includes("combo") || query.includes("special")) {
            return `We offer premium custom **Festival Gift Boxes** containing assortments of our best-sellers (Kaja, Pootharekulu, Laddu, Ariselu). Perfect for weddings, corporate gifting, or family gatherings!<br><br>
            Current Specials:<br>
            ⭐ **Devi Premium Assortment Box (1kg):** ₹650<br>
            ⭐ **Sankranti Special Ghee Box (1.5kg):** ₹950<br><br>
            Would you like to search our festival catalogue section? Select "Festival Specials" on the navbar.`;
        }

        // 6. Contact and delivery queries
        if (query.includes("delivery") || query.includes("ship") || query.includes("address") || query.includes("location") || query.includes("phone") || query.includes("hour") || query.includes("time") || query.includes("directions")) {
            return `Here are our official shop details:<br>
            📍 **Address:** Q7H2+9F4, Old Adavivaram, Simhachalam, Visakhapatnam 530028<br>
            📞 **Phone:** +91 96521 59333<br>
            ⏰ **Hours:** 7:00 AM – 9:30 PM (Daily)<br>
            🚗 **Delivery:** Free delivery for orders above ₹500 in Visakhapatnam. We deliver fresh within 3 hours.`;
        }

        // Fallback default response
        return `I'm not sure I fully understood that. 🍬 As a traditional shop assistant, I can help you with:<br>
        • Recommending/adding sweets to cart (e.g. "I want 1kg Madatha Kaja")<br>
        • Checking prices & availability (e.g. "Price of Pootharekulu")<br>
        • Explaining ingredients (e.g. "Ingredients of Ariselu")<br>
        • Festival combo boxes & shelf life queries.<br><br>
        What traditional delight would you like to taste today?`;
    }
};

// Global toggle functions mapped to HTML buttons
function toggleAiChat() {
    aiChatWidget.toggle();
}

function sendAiMessage() {
    aiChatWidget.sendInput();
}

function handleChatSuggestion(text) {
    aiChatWidget.quickSuggestion(text);
}

// Triggers AI conversation automatically when product is added to cart
function triggerAiRecommendation(sweetName, category) {
    if (!aiChatWidget.isOpen) {
        aiChatWidget.toggle();
    }
    
    let recomSweet = "Atreyapuram Pootharekulu";
    if (sweetName.includes("Pootharekulu")) {
        recomSweet = "Madatha Kaja";
    } else if (category === "Snacks") {
        recomSweet = "Special Ghee Boondi Laddu";
    }

    setTimeout(() => {
        aiChatWidget.addMessage(`Added **${sweetName}** to your cart! 🍬 Excellent choice. Our master chefs recommend pairing this with our signature **${recomSweet}** for a complete feast experience. Shall I add 500g of that as well?`, "ai");
    }, 800);
}
