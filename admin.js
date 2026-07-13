// tapeswaram-devi-foods/admin.js

// Admin Authentication State
let isAuthenticated = false;

// Global state arrays (loaded from localStorage)
let products = [];
let orders = [];
let coupons = [];
let reviews = [];

// Track order IDs to avoid duplicate notification popups
let processedOrderIds = new Set();

// Synthetic sound generator (Web Audio API)
function playNotificationSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        
        // Double beep sound
        const playBeep = (freq, time, duration) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc.type = "sine";
            osc.frequency.value = freq;
            
            gain.gain.setValueAtTime(0.3, time);
            gain.gain.exponentialRampToValueAtTime(0.01, time + duration);
            
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.start(time);
            osc.stop(time + duration);
        };
        
        const now = audioCtx.currentTime;
        playBeep(880, now, 0.15); // A5 note
        playBeep(880, now + 0.25, 0.25); // Repeat
    } catch (e) {
        console.warn("Audio Context blocked or unsupported:", e);
    }
}

let newProductImageBase64 = "";

// Initial authentication check on load
document.addEventListener("DOMContentLoaded", () => {
    // Seed and load initial state
    loadAdminState();

    // File change listener for adding products
    const addImgFile = document.getElementById("add-img-file");
    if (addImgFile) {
        addImgFile.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    newProductImageBase64 = event.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // File change listener for editing products
    const editImgFile = document.getElementById("edit-img-file");
    if (editImgFile) {
        editImgFile.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const base64 = event.target.result;
                    document.getElementById("edit-img-preview").src = base64;
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // Auth login validation form handler
    const loginForm = document.getElementById("admin-login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", handleLogin);
    }

    // Tab Navigation setup
    setupTabNavigation();

    // Check if user has already logged in during this session
    if (sessionStorage.getItem("admin_logged_in") === "true") {
        showDashboard();
    }

    // Listen to storage changes from customer tab
    window.addEventListener("storage", (e) => {
        if (e.key === "devi_orders" || e.key === "devi_products" || e.key === "devi_reviews" || e.key === "devi_coupons") {
            loadAdminState();
            if (isAuthenticated) {
                renderDashboardMetrics();
                renderAdminOrders();
                renderAdminProducts();
                renderAdminCoupons();
                renderAdminReviews();
                checkForNewOrders();
            }
        }
    });

    // Snappy focus & tab-switch updates for owner dashboard
    const syncAdminDashboard = () => {
        loadAdminState();
        if (isAuthenticated) {
            renderDashboardMetrics();
            renderAdminOrders();
            renderAdminProducts();
            renderAdminCoupons();
            renderAdminReviews();
        }
    };

    window.addEventListener("focus", syncAdminDashboard);
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") {
            syncAdminDashboard();
        }
    });

    // Forms submission handlers
    document.getElementById("add-product-form")?.addEventListener("submit", handleAddProduct);
    document.getElementById("add-coupon-form")?.addEventListener("submit", handleAddCoupon);
});

// Load state from local storage
function loadAdminState() {
    products = JSON.parse(localStorage.getItem("devi_products")) || [];
    orders = JSON.parse(localStorage.getItem("devi_orders")) || [];
    coupons = JSON.parse(localStorage.getItem("devi_coupons")) || [];
    reviews = JSON.parse(localStorage.getItem("devi_reviews")) || [];

    // Pre-populate processed order IDs to ignore previous orders on first boot
    if (processedOrderIds.size === 0) {
        orders.forEach(o => processedOrderIds.add(o.orderNumber));
    }
}

// Save state to local storage and trigger window storage sync
function saveAdminState() {
    localStorage.setItem("devi_products", JSON.stringify(products));
    localStorage.setItem("devi_orders", JSON.stringify(orders));
    localStorage.setItem("devi_coupons", JSON.stringify(coupons));
    localStorage.setItem("devi_reviews", JSON.stringify(reviews));
}

// Handle login submissions
function handleLogin(e) {
    e.preventDefault();
    const user = document.getElementById("login-user").value.trim();
    const pass = document.getElementById("login-pass").value.trim();

    if (user === "admin" && pass === "admin123") {
        sessionStorage.setItem("admin_logged_in", "true");
        showDashboard();
    } else {
        const errorEl = document.getElementById("login-error");
        if (errorEl) {
            errorEl.innerText = "Invalid credentials. Use admin / admin123";
            errorEl.style.display = "block";
        }
    }
}

// Logout session
function handleLogout() {
    sessionStorage.removeItem("admin_logged_in");
    isAuthenticated = false;
    document.getElementById("login-card").style.display = "block";
    document.getElementById("admin-portal-dashboard").style.display = "none";
}

// Show Admin Dashboard view
function showDashboard() {
    isAuthenticated = true;
    document.getElementById("login-card").style.display = "none";
    document.getElementById("admin-portal-dashboard").style.display = "grid";
    
    // Initial Render of sections
    renderDashboardMetrics();
    renderAdminOrders();
    renderAdminProducts();
    renderAdminCoupons();
    renderAdminReviews();
    renderAnalyticsCharts();
    
    // Start polling or checking for updates
    setInterval(checkForNewOrders, 3000);
}

// Check for new incoming orders in localStorage
function checkForNewOrders() {
    const rawOrders = JSON.parse(localStorage.getItem("devi_orders")) || [];
    
    rawOrders.forEach(o => {
        if (!processedOrderIds.has(o.orderNumber)) {
            // New order received!
            processedOrderIds.add(o.orderNumber);
            triggerNewOrderNotification(o);
        }
    });

    // Update global list
    orders = rawOrders;
}

// Trigger popup visual/audio alerts for incoming orders
function triggerNewOrderNotification(order) {
    playNotificationSound();
    
    const container = document.getElementById("notification-toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = "notification-toast";
    toast.style.background = "var(--secondary)";
    toast.style.color = "var(--white)";
    toast.style.border = "2px solid var(--gold)";
    toast.style.padding = "20px";
    toast.style.borderRadius = "12px";
    toast.style.marginBottom = "10px";
    toast.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
    toast.style.display = "flex";
    toast.style.flexDirection = "column";
    toast.style.gap = "8px";
    toast.style.position = "relative";
    toast.style.animation = "float 4s ease-in-out infinite, fadeIn 0.3s ease forwards";

    toast.innerHTML = `
        <div style="font-weight:bold; font-size:1.05rem; display:flex; justify-content:space-between; align-items:center;">
            <span>🔔 NEW ORDER RECEIVED!</span>
            <span style="color:var(--gold); font-size:0.9rem;">#${order.orderNumber}</span>
        </div>
        <div style="font-size:0.8rem; opacity:0.95;">
            <strong>Customer:</strong> ${order.customer.name} (${order.customer.phone})<br>
            <strong>Total value:</strong> ₹${order.totalValue} (${order.paymentMethod})
        </div>
        <div style="display:flex; gap:10px; margin-top:8px;">
            <button class="btn btn-primary btn-sm" onclick="acceptOrder('${order.orderNumber}', this)" style="padding:6px 12px; font-size:0.75rem; flex:1;">Accept</button>
            <button class="btn btn-secondary btn-sm" onclick="rejectOrder('${order.orderNumber}', this)" style="padding:6px 12px; font-size:0.75rem; flex:1; background-color:rgba(255,255,255,0.1); border-color:var(--white); color:var(--white);">Reject</button>
            <button class="btn btn-outline-gold btn-sm" onclick="viewOrderDetails('${order.orderNumber}'); this.parentElement.parentElement.remove();" style="padding:6px 12px; font-size:0.75rem; flex:1;">Details</button>
        </div>
    `;

    container.appendChild(toast);
}

// Accept new order from popup
function acceptOrder(orderNum, buttonEl) {
    const idx = orders.findIndex(o => o.orderNumber === orderNum);
    if (idx > -1) {
        orders[idx].status = "Accepted";
        saveAdminState();
        renderAdminOrders();
        renderDashboardMetrics();
    }
    // Remove notification toast
    if (buttonEl) buttonEl.parentElement.parentElement.remove();
}

// Reject/Cancel order from popup
function rejectOrder(orderNum, buttonEl) {
    const idx = orders.findIndex(o => o.orderNumber === orderNum);
    if (idx > -1) {
        orders[idx].status = "Cancelled";
        saveAdminState();
        renderAdminOrders();
        renderDashboardMetrics();
    }
    if (buttonEl) buttonEl.parentElement.parentElement.remove();
}

// Tab navigation handler
function setupTabNavigation() {
    const sidebarLinks = document.querySelectorAll(".sidebar-nav a");
    const contents = document.querySelectorAll(".admin-tab-content");

    sidebarLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const tabId = link.getAttribute("href").substring(1);
            
            sidebarLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");

            contents.forEach(c => {
                c.classList.remove("active");
                if (c.getAttribute("id") === tabId) {
                    c.classList.add("active");
                }
            });

            // Re-render charts if analytics section is opened
            if (tabId === "analytics") {
                renderAnalyticsCharts();
            }
        });
    });
}

// Render overview dashboard metrics cards
function renderDashboardMetrics() {
    const totalOrdersEl = document.getElementById("metric-total-orders");
    const revenueEl = document.getElementById("metric-revenue");
    const freshTodayEl = document.getElementById("metric-fresh-today");
    const pendingOrdersEl = document.getElementById("metric-pending-orders");

    if (!totalOrdersEl) return;

    // Totals calculations
    const todayStr = new Date().toISOString().substring(0, 10);
    const todayOrders = orders.filter(o => o.orderTime.startsWith(todayStr));
    const activeOrders = orders.filter(o => o.status !== "Delivered" && o.status !== "Cancelled");
    
    // Revenue calculations (of completed or preparing orders)
    const revenue = orders.filter(o => o.status !== "Cancelled").reduce((sum, o) => sum + o.totalValue, 0);

    // Count products listed fresh today
    const freshCount = products.filter(p => p.status === "fresh").length;

    totalOrdersEl.innerText = orders.length;
    revenueEl.innerText = `₹${revenue}`;
    freshTodayEl.innerText = freshCount;
    pendingOrdersEl.innerText = activeOrders.length;
}

// Render Orders Tab
function renderAdminOrders() {
    const tbody = document.getElementById("orders-table-body");
    if (!tbody) return;

    tbody.innerHTML = "";
    if (orders.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:30px; opacity:0.7;">No orders placed yet.</td></tr>`;
        return;
    }

    orders.slice().reverse().forEach(o => {
        let itemsSummary = o.items.map(item => `${item.name} (${item.weight}) × ${item.qty}`).join(", ");
        
        let statusSelectHTML = `
            <select class="filter-select select-sm" style="font-size:0.75rem; padding: 4px;" onchange="updateOrderStatus('${o.orderNumber}', this.value)">
                <option value="New" ${o.status === 'New' ? 'selected' : ''}>New</option>
                <option value="Accepted" ${o.status === 'Accepted' ? 'selected' : ''}>Accepted</option>
                <option value="Preparing" ${o.status === 'Preparing' ? 'selected' : ''}>Preparing</option>
                <option value="Packed" ${o.status === 'Packed' ? 'selected' : ''}>Packed</option>
                <option value="Out for Delivery" ${o.status === 'Out for Delivery' ? 'selected' : ''}>Out for Delivery</option>
                <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                <option value="Cancelled" ${o.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
            </select>
        `;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>#${o.orderNumber}</strong></td>
            <td>
                <strong>${o.customer.name}</strong><br>
                <span style="font-size:0.75rem; opacity:0.8;">${o.customer.phone}</span>
            </td>
            <td style="max-width:250px; font-size:0.8rem; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${itemsSummary}">${itemsSummary}</td>
            <td>₹${o.totalValue}</td>
            <td>${statusSelectHTML}</td>
            <td>
                <button class="btn btn-outline-gold btn-sm" style="padding: 4px 10px; font-size:0.75rem;" onclick="viewOrderDetails('${o.orderNumber}')">View Details</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Update order status on select dropdown changes
function updateOrderStatus(orderNum, newStatus) {
    const idx = orders.findIndex(o => o.orderNumber === orderNum);
    if (idx > -1) {
        orders[idx].status = newStatus;
        saveAdminState();
        renderAdminOrders();
        renderDashboardMetrics();
    }
}

// Show detailed view of selected order
function viewOrderDetails(orderNum) {
    const order = orders.find(o => o.orderNumber === orderNum);
    if (!order) return;

    const modalBody = document.getElementById("admin-order-details-body");
    if (!modalBody) return;

    let itemsHTML = order.items.map(item => `
        <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:0.85rem;">
            <span>${item.name} (${item.weight}) × ${item.qty}</span>
            <span>₹${getPriceForWeight(item.basePrice, item.weight) * item.qty}</span>
        </div>
    `).join("");

    modalBody.innerHTML = `
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:20px; border-bottom:1px solid var(--gray-light); padding-bottom:16px; margin-bottom:16px;">
            <div>
                <strong>Order ID:</strong> ${order.orderNumber}<br>
                <strong>Time:</strong> ${order.orderTime.substring(0, 19).replace('T', ' ')}<br>
                <strong>Status:</strong> <span style="font-weight:bold; color:var(--primary);">${order.status}</span><br>
                <strong>Instructions:</strong> ${order.instructions || "None"}
            </div>
            <div>
                <strong>Customer Name:</strong> ${order.customer.name}<br>
                <strong>Phone:</strong> ${order.customer.phone}<br>
                <strong>Email:</strong> ${order.customer.email}<br>
                <strong>Address:</strong> ${order.customer.address.house}, ${order.customer.address.street}, ${order.customer.address.area}, ${order.customer.address.city}, ${order.customer.address.state} - ${order.customer.address.pincode}
            </div>
        </div>

        <h4 style="margin-bottom:10px;">Ordered items:</h4>
        <div style="margin-bottom:16px; border-bottom:1px solid var(--gray-light); padding-bottom:12px;">
            ${itemsHTML}
        </div>

        <div style="max-width:300px; margin-left:auto; font-size:0.85rem;">
            <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                <span>Subtotal:</span>
                <span>₹${order.subtotal}</span>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:4px; color:var(--success);">
                <span>Discount:</span>
                <span>-₹${order.discount}</span>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                <span>GST (5%):</span>
                <span>₹${order.gst}</span>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                <span>Shipping:</span>
                <span>${order.shipping === 0 ? 'FREE' : '₹' + order.shipping}</span>
            </div>
            <div style="display:flex; justify-content:space-between; font-weight:bold; font-size:1.1rem; border-top:1px solid var(--gray-dark); padding-top:6px; margin-top:6px;">
                <span>Grand Total:</span>
                <span>₹${order.totalValue}</span>
            </div>
        </div>
    `;

    // Open detail modal
    document.getElementById("admin-order-modal").classList.add("open");
}

function closeAdminOrderModal() {
    document.getElementById("admin-order-modal").classList.remove("open");
}

// Render Products list and inventory manager
function renderAdminProducts() {
    const grid = document.getElementById("admin-products-list");
    if (!grid) return;

    grid.innerHTML = "";
    products.forEach(p => {
        const item = document.createElement("div");
        item.className = "product-card";
        item.style.padding = "16px";
        item.style.position = "relative";

        let statusClass = "fresh";
        if (p.status === "limited") statusClass = "limited";
        if (p.status === "soldout") statusClass = "soldout";

        item.innerHTML = `
            <img src="${p.img}" alt="${p.name}" style="width:100%; height:120px; object-fit:cover; border-radius:8px; margin-bottom:10px;">
            <h4 style="color:var(--secondary); font-size:1.05rem; margin-bottom:6px;">${p.name}</h4>
            <div style="font-size:0.75rem; opacity:0.8; margin-bottom:10px;">
                <strong>Category:</strong> ${p.category}<br>
                <strong>Base Price (250g):</strong> ₹${p.basePrice}<br>
                <strong>Shelf Life:</strong> ${p.shelfLife}
            </div>

            <!-- Inventory Quick Actions Form -->
            <div style="margin-top:auto;">
                <div class="form-group" style="margin-bottom:8px;">
                    <label class="form-label" style="font-size:0.65rem;">Stock Status:</label>
                    <select class="filter-select select-sm" style="width:100%; font-size:0.75rem; padding:4px;" onchange="updateProductStatus('${p.id}', this.value)">
                        <option value="fresh" ${p.status === 'fresh' ? 'selected' : ''}>🟢 Fresh Prepared</option>
                        <option value="limited" ${p.status === 'limited' ? 'selected' : ''}>🟡 Limited Stock</option>
                        <option value="soldout" ${p.status === 'soldout' ? 'selected' : ''}>🔴 Sold Out</option>
                    </select>
                </div>
                
                <div class="form-group" style="margin-bottom:12px;">
                    <label class="form-label" style="font-size:0.65rem;">Weight price adjustments (Base ₹):</label>
                    <input type="number" class="form-input" style="padding: 4px 8px; font-size:0.8rem;" value="${p.basePrice}" onchange="updateProductPrice('${p.id}', this.value)">
                </div>

                <div style="display:flex; gap:8px;">
                    <button class="btn btn-outline-gold btn-sm" style="flex:1; padding: 4px 8px; font-size:0.75rem;" onclick="openEditProductModal('${p.id}')">
                        <i class="fa-solid fa-pen-to-square"></i> Edit
                    </button>
                    <button class="btn btn-secondary btn-sm" style="flex:1; padding: 4px 8px; font-size:0.75rem;" onclick="deleteProduct('${p.id}')">
                        <i class="fa-solid fa-trash-can"></i> Delete
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(item);
    });
}

function updateProductStatus(prodId, newStatus) {
    const idx = products.findIndex(p => p.id === prodId);
    if (idx > -1) {
        products[idx].status = newStatus;
        saveAdminState();
        renderAdminProducts();
        renderDashboardMetrics();
    }
}

function updateProductPrice(prodId, newPrice) {
    const idx = products.findIndex(p => p.id === prodId);
    if (idx > -1) {
        products[idx].basePrice = Math.max(1, parseInt(newPrice));
        saveAdminState();
        renderAdminProducts();
    }
}

function deleteProduct(prodId) {
    if (confirm("Are you sure you want to delete this product from the menu?")) {
        products = products.filter(p => p.id !== prodId);
        saveAdminState();
        renderAdminProducts();
        renderDashboardMetrics();
    }
}

// Add a new product to catalogue
function handleAddProduct(e) {
    e.preventDefault();

    const name = document.getElementById("add-name").value.trim();
    const category = document.getElementById("add-category").value;
    const basePrice = parseInt(document.getElementById("add-price").value);
    const shelfLife = document.getElementById("add-shelflife").value.trim();
    const ingredients = document.getElementById("add-ingredients").value.trim();
    const desc = document.getElementById("add-desc").value.trim();
    const imgUrl = newProductImageBase64 || "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&q=80&w=400";

    const newProd = {
        id: "p" + (products.length + 100),
        name: name,
        category: category,
        desc: desc,
        ingredients: ingredients,
        shelfLife: shelfLife,
        status: "fresh",
        stock: 30,
        bestSeller: false,
        basePrice: basePrice,
        img: imgUrl
    };

    products.push(newProd);
    saveAdminState();
    renderAdminProducts();
    renderDashboardMetrics();

    // Reset Form & show success
    document.getElementById("add-product-form").reset();
    newProductImageBase64 = ""; // Reset temp image string
    alert("New product added to digital menu!");
}

// Render Coupons Manager
function renderAdminCoupons() {
    const list = document.getElementById("admin-coupons-list");
    if (!list) return;

    list.innerHTML = "";
    coupons.forEach((c, idx) => {
        const item = document.createElement("div");
        item.style.border = "1px dashed var(--gold)";
        item.style.borderRadius = "8px";
        item.style.padding = "16px";
        item.style.marginBottom = "12px";
        item.style.backgroundColor = "rgba(212,175,55,0.03)";
        item.style.display = "flex";
        item.style.justifyContent = "space-between";
        item.style.alignItems = "center";

        let discType = c.type === "percent" ? `${c.value}% OFF` : `₹${c.value} FLAT OFF`;

        item.innerHTML = `
            <div>
                <strong style="color:var(--primary); font-size:1.1rem; letter-spacing:1px;">${c.code}</strong><br>
                <span style="font-size:0.8rem; opacity:0.9;"><strong>Value:</strong> ${discType} | <strong>Min Order:</strong> ₹${c.minOrder}</span><br>
                <span style="font-size:0.75rem; opacity:0.7;">Expires: ${c.expiry}</span>
            </div>
            <button class="btn btn-secondary btn-sm" style="padding: 4px 10px; font-size:0.75rem;" onclick="deleteCoupon(${idx})">Remove</button>
        `;
        list.appendChild(item);
    });
}

function deleteCoupon(index) {
    if (confirm("Are you sure you want to remove this discount coupon?")) {
        coupons.splice(index, 1);
        saveAdminState();
        renderAdminCoupons();
    }
}

function handleAddCoupon(e) {
    e.preventDefault();
    const code = document.getElementById("cp-code").value.trim().toUpperCase();
    const type = document.getElementById("cp-type").value;
    const val = parseInt(document.getElementById("cp-value").value);
    const minOrder = parseInt(document.getElementById("cp-minorder").value);
    const expiry = document.getElementById("cp-expiry").value;

    const newCp = {
        code: code,
        type: type,
        value: val,
        minOrder: minOrder,
        expiry: expiry
    };

    coupons.push(newCp);
    saveAdminState();
    renderAdminCoupons();

    document.getElementById("add-coupon-form").reset();
    alert("New discount coupon added successfully!");
}

// Render customer reviews list
function renderAdminReviews() {
    const list = document.getElementById("admin-reviews-list");
    if (!list) return;

    list.innerHTML = "";
    reviews.forEach((r, idx) => {
        const item = document.createElement("div");
        item.style.border = "1px solid var(--gray-light)";
        item.style.borderRadius = "8px";
        item.style.padding = "16px";
        item.style.marginBottom = "12px";

        let stars = "";
        for (let i = 1; i <= 5; i++) {
            stars += i <= r.rating ? '★' : '☆';
        }

        item.innerHTML = `
            <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                <strong>${r.name}</strong>
                <span style="color:var(--gold);">${stars}</span>
            </div>
            <p style="font-size:0.8rem; font-style:italic; opacity:0.9; margin-bottom:8px;">"${r.comment}"</p>
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:0.7rem; opacity:0.6;">Date: ${r.date}</span>
                <button class="btn btn-secondary btn-sm" style="padding: 2px 6px; font-size:0.7rem;" onclick="deleteReview(${idx})">Delete Review</button>
            </div>
        `;
        list.appendChild(item);
    });
}

function deleteReview(index) {
    if (confirm("Are you sure you want to delete this customer review?")) {
        reviews.splice(index, 1);
        saveAdminState();
        renderAdminReviews();
    }
}

// Helper: Calculate base price for weight scaling
function getPriceForWeight(basePrice, weight) {
    switch (weight) {
        case "250g": return basePrice;
        case "500g": return Math.round(basePrice * 1.9);
        case "1kg": return Math.round(basePrice * 3.6);
        case "2kg": return Math.round(basePrice * 7.0);
        default: return basePrice;
    }
}

// Render Sales Analytics charts using Chart.js
let salesChart = null;
let categoryChart = null;

function renderAnalyticsCharts() {
    const salesCtx = document.getElementById("salesTrendChart")?.getContext("2d");
    const catCtx = document.getElementById("categoryShareChart")?.getContext("2d");
    
    if (!salesCtx || !catCtx) return;

    // Destroy existing charts to reload fresh inputs
    if (salesChart) salesChart.destroy();
    if (categoryChart) categoryChart.destroy();

    // Map simulated data based on orders
    const daysLabel = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const dailySales = [12, 19, 15, 8, 22, 34, 45]; // default baseline

    // Map real order quantities
    if (orders.length > 0) {
        // Just mock scaling based on actual order volume
        dailySales[6] += orders.length * 5;
    }

    // Chart 1: Sales Trend Chart
    salesChart = new Chart(salesCtx, {
        type: 'line',
        data: {
            labels: daysLabel,
            datasets: [{
                label: 'Revenue Trend (₹)',
                data: dailySales.map(s => s * 250), // Scale to money
                borderColor: '#F57C00',
                backgroundColor: 'rgba(245, 124, 0, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

    // Count categories in catalog
    let signatureCount = products.filter(p => p.category === "Signature Sweets").length;
    let traditionalCount = products.filter(p => p.category === "Traditional Sweets").length;
    let snacksCount = products.filter(p => p.category === "Snacks").length;

    // Chart 2: Category Share Chart
    categoryChart = new Chart(catCtx, {
        type: 'doughnut',
        data: {
            labels: ['Signature Sweets', 'Traditional Sweets', 'Crispy Snacks'],
            datasets: [{
                data: [signatureCount, traditionalCount, snacksCount],
                backgroundColor: ['#7B1E1E', '#F57C00', '#D4AF37'],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

// Edit Product Modal Handlers
function openEditProductModal(prodId) {
    const p = products.find(prod => prod.id === prodId);
    if (!p) return;

    document.getElementById("edit-id").value = p.id;
    document.getElementById("edit-name").value = p.name;
    document.getElementById("edit-category").value = p.category;
    document.getElementById("edit-price").value = p.basePrice;
    document.getElementById("edit-shelflife").value = p.shelfLife;
    document.getElementById("edit-status").value = p.status;
    document.getElementById("edit-ingredients").value = p.ingredients;
    document.getElementById("edit-desc").value = p.desc;
    document.getElementById("edit-img-preview").src = p.img;

    document.getElementById("admin-edit-product-modal").classList.add("open");
}

function closeAdminEditProductModal() {
    document.getElementById("admin-edit-product-modal").classList.remove("open");
}

// Edit Form Submission Handler
document.addEventListener("DOMContentLoaded", () => {
    const editForm = document.getElementById("edit-product-form");
    if (editForm) {
        editForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const id = document.getElementById("edit-id").value;
            const name = document.getElementById("edit-name").value.trim();
            const category = document.getElementById("edit-category").value;
            const basePrice = parseInt(document.getElementById("edit-price").value);
            const shelfLife = document.getElementById("edit-shelflife").value.trim();
            const status = document.getElementById("edit-status").value;
            const ingredients = document.getElementById("edit-ingredients").value.trim();
            const desc = document.getElementById("edit-desc").value.trim();
            const img = document.getElementById("edit-img-preview").src;

            const idx = products.findIndex(prod => prod.id === id);
            if (idx > -1) {
                products[idx].name = name;
                products[idx].category = category;
                products[idx].basePrice = basePrice;
                products[idx].shelfLife = shelfLife;
                products[idx].status = status;
                products[idx].ingredients = ingredients;
                products[idx].desc = desc;
                products[idx].img = img;

                saveAdminState();
                renderAdminProducts();
                renderDashboardMetrics();
                closeAdminEditProductModal();
                alert(`Product "${name}" updated successfully! Both admin and customer portals are synchronized.`);
            }
        });
    }
});
