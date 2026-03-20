// Data and Configuration
const PRODUCTS = [
    { id: 1, name: "Greek Yogurt", icon: "🥣", zone: "Dairy", price: "$3.99", shelf: "Aisle 3, Shelf A" },
    { id: 2, name: "Fish Sauce", icon: "🍶", zone: "Canned Goods", price: "$4.50", shelf: "Aisle 7, Shelf C" },
    { id: 3, name: "Whole Wheat Bread", icon: "🍞", zone: "Bakery", price: "$2.99", shelf: "Aisle 1, Shelf B" },
    { id: 4, name: "Organic Milk", icon: "🥛", zone: "Dairy", price: "$5.99", shelf: "Aisle 3, Shelf B" },
    { id: 5, name: "Olive Oil", icon: "🫒", zone: "Canned Goods", price: "$8.99", shelf: "Aisle 7, Shelf A" },
    { id: 6, name: "Apple", icon: "🍎", zone: "Fresh Produce", price: "$1.49", shelf: "Aisle 2" },
    { id: 7, name: "Banana", icon: "🍌", zone: "Fresh Produce", price: "$0.99", shelf: "Aisle 2" },
    { id: 8, name: "Eggs", icon: "🥚", zone: "Dairy", price: "$3.49", shelf: "Aisle 3" },
    { id: 9, name: "Cheese", icon: "🧀", zone: "Dairy", price: "$4.99", shelf: "Aisle 3" },
    { id: 10, name: "Pizza", icon: "🍕", zone: "Frozen", price: "$6.99", shelf: "Aisle 5" },
    { id: 11, name: "Ice Cream", icon: "🍦", zone: "Frozen", price: "$4.49", shelf: "Aisle 5" },
    { id: 12, name: "Soda", icon: "🥤", zone: "Beverage", price: "$1.99", shelf: "Aisle 4" },
    { id: 13, name: "Water", icon: "💧", zone: "Beverage", price: "$0.99", shelf: "Aisle 4" },
    { id: 14, name: "Coffee", icon: "☕", zone: "Beverage", price: "$7.99", shelf: "Aisle 4" },
    { id: 15, name: "Chips", icon: "🥔", zone: "Snacks", price: "$2.49", shelf: "Aisle 6" },
    { id: 16, name: "Chocolate", icon: "🍫", zone: "Snacks", price: "$1.99", shelf: "Aisle 6" },
    { id: 17, name: "Croissant", icon: "🥐", zone: "Bakery", price: "$2.99", shelf: "Aisle 1" },
    { id: 18, name: "Soup", icon: "🥫", zone: "Canned Goods", price: "$2.49", shelf: "Aisle 8" },
    { id: 19, name: "Tuna", icon: "🐟", zone: "Canned Goods", price: "$3.49", shelf: "Aisle 9" },
    { id: 20, name: "Soap", icon: "🧼", zone: "Personal Care", price: "$1.49", shelf: "Aisle 10" },
    { id: 21, name: "Shampoo", icon: "🧴", zone: "Personal Care", price: "$4.99", shelf: "Aisle 11" },
    { id: 22, name: "Detergent", icon: "🧺", zone: "Cleaning", price: "$8.99", shelf: "Aisle 10" },
    { id: 23, name: "Sponge", icon: "🧽", zone: "Cleaning", price: "$2.99", shelf: "Aisle 10" },
    { id: 24, name: "Tissue", icon: "🧻", zone: "Home", price: "$5.99", shelf: "Aisle 12" },
    { id: 25, name: "Lightbulb", icon: "💡", zone: "Home", price: "$3.99", shelf: "Aisle 12" }
];

const ZONE_LOCATIONS = {
    "Fresh Produce": { x: 1.5, y: 1.5 },
    "Meat": { x: 1.5, y: 5.5 },
    "Seafood": { x: 1.5, y: 9.5 },
    "Dairy": { x: 4.5, y: 1.5 },
    "Frozen": { x: 4.5, y: 5.5 },
    "Beverage": { x: 4.5, y: 9.5 },
    "Snacks": { x: 7.5, y: 1.5 },
    "Bakery": { x: 7.5, y: 5.5 },
    "Canned Goods": { x: 7.5, y: 9.5 },
    "Personal Care": { x: 10.5, y: 1.5 },
    "Cleaning": { x: 10.5, y: 5.5 },
    "Home": { x: 10.5, y: 9.5 }
};

const SHELVES = [
    { x: 2, y: 1, w: 2, h: 3 }, { x: 5, y: 1, w: 2, h: 3 }, { x: 8, y: 1, w: 2, h: 3 }, { x: 11, y: 1, w: 2, h: 3 },
    { x: 2, y: 5, w: 2, h: 3 }, { x: 5, y: 5, w: 2, h: 3 }, { x: 8, y: 5, w: 2, h: 3 }, { x: 11, y: 5, w: 2, h: 3 },
    { x: 2, y: 9, w: 2, h: 3 }, { x: 5, y: 9, w: 2, h: 3 }, { x: 8, y: 9, w: 2, h: 3 }, { x: 11, y: 9, w: 2, h: 3 }
];

const GRID_SIZE = 14;
const PROMOS = [
    { zone: "Snacks", title: "Snack Time!", desc: "Get 20% off all chips when you buy 2!" },
    { zone: "Beverage", title: "Refreshment", desc: "Buy 1 Get 1 Free on all sodas!" },
    { zone: "Bakery", title: "Morning Fresh", desc: "Half price on all croissants!" },
    { zone: "Meat", title: "Weekend BBQ", desc: "Special discount on Pork ribs!" }
];

// App State
let selectedProducts = [];
let currentView = 'selection';
let currentPath = [];
let fullVisualPath = [];
let userPosition = { x: 0, y: 0 };
let currentTargetIndex = 0; // Legacy
let isAnimating = false;
let animationTarget = null;
let currentWaypoints = [];
let currentWaypointIndex = 0;
let pickedCount = 0;
let hasStartedWalking = false; // Track if user has started walking

// DOM Elements
const selectionView = document.getElementById('selection-view');
const mapHubView = document.getElementById('map-hub-view');
const navigationView = document.getElementById('navigation-view');
const summaryView = document.getElementById('summary-view');

const gridList = document.getElementById('product-list'); // changed to match index.html
const startBtn = document.getElementById('start-navigation');
const itemCountText = document.getElementById('item-count');
const cartTotalText = document.getElementById('cart-total');

const btnBackHub = document.getElementById('btn-back-hub');
const btnStartAr = document.getElementById('btn-start-ar');
const btnBackAr = document.getElementById('btn-back');
const nextStepBtn = document.getElementById('btn-next-step');
const btnHome = document.getElementById('btn-home');

const canvas = document.getElementById('map-canvas');
const ctx = canvas.getContext('2d');
const miniMapCanvas = document.getElementById('mini-map-canvas');
let miniMapCtx = null;
const promoModal = document.getElementById('promo-modal');
const closePromoBtn = document.getElementById('close-promo');

// Initialization
function init() {
    renderProducts();
    setupEventListeners();
    resizeCanvas();
}

function renderProducts(searchTerm = '', categoryFilter = '') {
    gridList.innerHTML = '';
    
    let filteredProducts = PRODUCTS;
    
    // Apply search filter
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(searchTerm) ||
            p.zone.toLowerCase().includes(searchTerm) ||
            p.shelf.toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply category filter
    if (categoryFilter && categoryFilter !== 'All') {
        filteredProducts = filteredProducts.filter(p => p.zone === categoryFilter);
    }
    
    filteredProducts.forEach(p => {
        const isSelected = selectedProducts.some(sp => sp.id === p.id);
        const card = document.createElement('div');
        card.className = `product-card ${isSelected ? 'selected' : ''}`;
        
        card.innerHTML = `
            <div class="product-icon-container">
                <span class="product-icon">${p.icon}</span>
            </div>
            <div class="product-info">
                <h3>${p.name}</h3>
                <p>${p.shelf}</p>
                <div class="price-action">
                    <span class="price">${p.price}</span>
                    <button class="btn btn-action ${isSelected ? 'remove' : 'add'}">
                        ${isSelected ? '− Remove' : '+ Add'}
                    </button>
                </div>
            </div>
        `;
        card.onclick = () => toggleProduct(p);
        gridList.appendChild(card);
    });
}

function toggleProduct(product) {
    const index = selectedProducts.findIndex(p => p.id === product.id);
    if (index === -1) {
        selectedProducts.push(product);
    } else {
        selectedProducts.splice(index, 1);
    }
    
    updateSummary();
    renderProducts();
}

function updateSummary() {
    const count = selectedProducts.length;
    let total = 0;
    selectedProducts.forEach(p => {
        total += parseFloat(p.price.replace('$', ''));
    });
    
    itemCountText.textContent = `${count} item${count !== 1 ? 's' : ''} in cart`;
    if (cartTotalText) cartTotalText.textContent = `$${total.toFixed(2)}`;
    startBtn.disabled = count === 0;
}

function setupEventListeners() {
    startBtn.onclick = () => switchView('hub');
    if (btnBackHub) btnBackHub.onclick = () => switchView('selection');
    if (btnStartAr) btnStartAr.onclick = () => switchView('navigation');
    if (btnBackAr) btnBackAr.onclick = () => switchView('selection');
    if (btnHome) btnHome.onclick = () => {
        selectedProducts = [];
        toggleProduct({id: -1, price: '$0'});
        switchView('selection');
    };
    if (nextStepBtn) nextStepBtn.onclick = handlePickUp;
    if (closePromoBtn) closePromoBtn.onclick = () => promoModal.classList.add('hidden');
    window.onresize = resizeCanvas;
    
    // Search functionality
    const searchInput = document.getElementById('product-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            renderProducts(searchTerm);
        });
    }
    
    // Category pills functionality
    const categoryPills = document.querySelectorAll('.cat-pill');
    categoryPills.forEach(pill => {
        pill.addEventListener('click', () => {
            // Remove active from all
            categoryPills.forEach(p => p.classList.remove('active'));
            // Add active to clicked
            pill.classList.add('active');
            
            const category = pill.textContent.trim();
            if (category === 'All') {
                renderProducts('');
            } else if (category === 'Produce') {
                renderProducts('', 'Fresh Produce');
            } else {
                renderProducts('', category);
            }
        });
    });
}

function handlePickUp() {
    if (isAnimating) return; // Cannot pick up while walking
    
    // First time clicking "Start Walking" - don't increment, just start navigation
    if (!hasStartedWalking) {
        hasStartedWalking = true;
        setupNextSegment();
        return;
    }
    
    // If we're here, user clicked "Got it" after arriving at destination
    // Increment pickedCount to mark this item as collected
    pickedCount++;
    
    // Update progress bar (will also update the number display)
    updateProgressBar();
    
    // Check if there are more items to collect
    if (pickedCount < selectedProducts.length) {
        // Move to next item
        setupNextSegment();
    } else {
        // All items collected - go to summary
        switchView('summary');
    }
}

function switchView(view) {
    currentView = view;
    selectionView.classList.add('hidden');
    mapHubView.classList.add('hidden');
    navigationView.classList.add('hidden');
    summaryView.classList.add('hidden');
    isAnimating = false; // Stop animations unless needed

    if (view === 'selection') {
        selectionView.classList.remove('hidden');
    } else if (view === 'hub') {
        mapHubView.classList.remove('hidden');
        sortProductsTSP();
        
        // Reset user position to entrance
        const startLoc = { x: 7, y: 13.5 };
        userPosition = {
            x: (startLoc.x / GRID_SIZE) * canvas.width,
            y: (startLoc.y / GRID_SIZE) * canvas.height
        };
        
        // Ensure canvas is sized first
        resizeCanvas();
        
        // Wait for canvas to be ready, then generate path and draw
        setTimeout(() => {
            // Update userPosition again after canvas resize
            userPosition = {
                x: (startLoc.x / GRID_SIZE) * canvas.width,
                y: (startLoc.y / GRID_SIZE) * canvas.height
            };
            generateFullVisualPath();
            updateRouteStatsDisplay(); // Update stats based on actual route
            drawMap();
        }, 150);
    } else if (view === 'navigation') {
        navigationView.classList.remove('hidden');
        
        // Initialize mini-map canvas
        if (miniMapCanvas && !miniMapCtx) {
            miniMapCanvas.width = 120;
            miniMapCanvas.height = 120;
            miniMapCtx = miniMapCanvas.getContext('2d');
        }
        
        // Reset navigation state
        pickedCount = 0;
        hasStartedWalking = false;
        
        const progressTotal = document.getElementById('ar-progress-total');
        if (progressTotal) progressTotal.textContent = selectedProducts.length;
        const progressCurrent = document.getElementById('ar-progress-current');
        if (progressCurrent) progressCurrent.textContent = pickedCount;
        document.getElementById('ar-progress-fill').style.width = `0%`;
        
        // Set user position to entrance but DON'T start animation yet
        const startLoc = { x: 7, y: 13.5 };
        userPosition = {
            x: (startLoc.x / GRID_SIZE) * canvas.width,
            y: (startLoc.y / GRID_SIZE) * canvas.height
        };
        
        // Setup first segment UI but don't animate
        if (selectedProducts.length > 0) {
            const targetProduct = selectedProducts[0];
            document.getElementById('current-instruction').textContent = targetProduct.name;
            document.getElementById('sub-instruction').textContent = targetProduct.shelf;
            document.getElementById('ar-nav-label').textContent = `→ ${targetProduct.shelf.split(',')[0]}`;
            
            // Setup upcoming product
            const upcomingProduct = selectedProducts[1];
            const upcomingPreview = document.getElementById('upcoming-item-preview');
            if (upcomingProduct && upcomingPreview) {
                upcomingPreview.style.display = 'flex';
                document.getElementById('upcoming-badge').textContent = '2';
                document.getElementById('future-instruction').textContent = upcomingProduct.name;
                document.getElementById('future-sub').textContent = upcomingProduct.shelf;
            } else if (upcomingPreview) {
                upcomingPreview.style.display = 'none';
            }
            
            // Enable "Got it" button to start navigation
            if (nextStepBtn) {
                nextStepBtn.disabled = false;
                nextStepBtn.innerHTML = "<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><polyline points='20 6 9 17 4 12'></polyline></svg> Start Walking";
            }
        }
        
        // Don't call setupNextSegment() here - wait for user to click "Got it"
        isAnimating = false;
        
        lastTime = 0;
        requestAnimationFrame(gameLoop);
    } else if (view === 'summary') {
        summaryView.classList.remove('hidden');
        
        // Update summary with actual stats
        const stats = calculateRouteStats();
        document.getElementById('sum-items').textContent = `${selectedProducts.length}/${selectedProducts.length}`;
        
        // Update summary stats
        const sumBoxes = document.querySelectorAll('.summary-stats-grid .sum-box');
        if (sumBoxes.length >= 3) {
            // Time
            sumBoxes[0].querySelector('h2').textContent = `${stats.time}m`;
            // Calories
            sumBoxes[1].querySelector('h2').textContent = `${stats.calories}`;
        }
    }
}

function sortProductsTSP() {
    const startLoc = { x: 7, y: 13.5 };
    const sortedProducts = [];
    const unvisited = [...selectedProducts];
    let currentLoc = startLoc;
    
    while (unvisited.length > 0) {
        let nearestIdx = 0;
        let minVisualDist = Infinity;
        for (let i = 0; i < unvisited.length; i++) {
            const loc = ZONE_LOCATIONS[unvisited[i].zone];
            const dist = Math.abs(loc.x - currentLoc.x) + Math.abs(loc.y - currentLoc.y);
            if (dist < minVisualDist) {
                minVisualDist = dist;
                nearestIdx = i;
            }
        }
        const nextProduct = unvisited.splice(nearestIdx, 1)[0];
        sortedProducts.push(nextProduct);
        currentLoc = ZONE_LOCATIONS[nextProduct.zone];
    }
    selectedProducts = sortedProducts;
}

function generateFullVisualPath() {
    const startLoc = { x: 7, y: 13.5 };
    fullVisualPath = [{
        x: (startLoc.x / GRID_SIZE) * canvas.width,
        y: (startLoc.y / GRID_SIZE) * canvas.height
    }];
    
    let prevLoc = startLoc;
    selectedProducts.forEach(p => {
        const loc = ZONE_LOCATIONS[p.zone];
        const route = routeAisle(prevLoc, loc);
        route.forEach(pt => {
            fullVisualPath.push({
                x: (pt.x / GRID_SIZE) * canvas.width,
                y: (pt.y / GRID_SIZE) * canvas.height
            });
        });
        prevLoc = loc;
    });
}

function calculateRouteStats() {
    // Calculate total distance in grid units
    let totalDistance = 0;
    const startLoc = { x: 7, y: 13.5 };
    let prevLoc = startLoc;
    
    selectedProducts.forEach(p => {
        const loc = ZONE_LOCATIONS[p.zone];
        const route = routeAisle(prevLoc, loc);
        
        // Calculate distance for this segment
        let segmentStart = prevLoc;
        route.forEach(pt => {
            const dx = pt.x - segmentStart.x;
            const dy = pt.y - segmentStart.y;
            totalDistance += Math.sqrt(dx * dx + dy * dy);
            segmentStart = pt;
        });
        
        prevLoc = loc;
    });
    
    // Convert grid units to meters (assume each grid unit = 3 meters)
    const distanceInMeters = Math.round(totalDistance * 3);
    
    // Calculate time (assume walking speed of 1.4 m/s or 5 km/h)
    const walkingSpeed = 1.4; // meters per second
    const timeInSeconds = distanceInMeters / walkingSpeed;
    const timeInMinutes = Math.ceil(timeInSeconds / 60);
    
    // Calculate calories (assume 0.04 calories per meter walked)
    const caloriesPerMeter = 0.04;
    const calories = Math.round(distanceInMeters * caloriesPerMeter);
    
    return {
        distance: distanceInMeters,
        time: timeInMinutes,
        calories: calories
    };
}

function updateRouteStatsDisplay() {
    const stats = calculateRouteStats();
    
    // Update the stats display in hub view
    const statsBoxes = document.querySelectorAll('.map-hub-stats .stat-box');
    if (statsBoxes.length >= 3) {
        // Time
        statsBoxes[0].querySelector('strong').textContent = `${stats.time}m`;
        // Distance
        statsBoxes[1].querySelector('strong').textContent = `${stats.distance}m`;
        // Calories
        statsBoxes[2].querySelector('strong').textContent = `${stats.calories}`;
    }
}

function setupNextSegment() {
    if (pickedCount >= selectedProducts.length) return;

    const targetProduct = selectedProducts[pickedCount];
    const upcomingProduct = selectedProducts[pickedCount + 1];
    
    // Update UI Card
    document.getElementById('current-instruction').textContent = targetProduct.name;
    document.getElementById('sub-instruction').textContent = targetProduct.shelf;
    document.getElementById('ar-nav-label').textContent = `→ ${targetProduct.shelf.split(',')[0]}`;
    
    // Upcoming logic
    const upcomingPreview = document.getElementById('upcoming-item-preview');
    if (upcomingProduct && upcomingPreview) {
        upcomingPreview.style.display = 'flex';
        document.getElementById('upcoming-badge').textContent = pickedCount + 2;
        document.getElementById('future-instruction').textContent = upcomingProduct.name;
        document.getElementById('future-sub').textContent = upcomingProduct.shelf;
    } else if (upcomingPreview) {
        upcomingPreview.style.display = 'none';
    }
    
    if (nextStepBtn) {
        nextStepBtn.disabled = true;
        nextStepBtn.innerHTML = "<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><polyline points='20 6 9 17 4 12'></polyline></svg> Navigating...";
    }

    const startObj = pickedCount === 0 ? { x: 7, y: 13.5 } : ZONE_LOCATIONS[selectedProducts[pickedCount - 1].zone];
    const targetObj = ZONE_LOCATIONS[targetProduct.zone];
    
    // Only set userPosition on first segment (pickedCount === 0)
    // For subsequent segments, user is already at the previous destination
    if (pickedCount === 0) {
        userPosition = {
            x: (startObj.x / GRID_SIZE) * canvas.width,
            y: (startObj.y / GRID_SIZE) * canvas.height
        };
    }

    const routeGrid = routeAisle(startObj, targetObj);
    currentWaypoints = routeGrid.map(pt => ({
        x: (pt.x / GRID_SIZE) * canvas.width,
        y: (pt.y / GRID_SIZE) * canvas.height
    }));
    
    currentWaypointIndex = 0;
    if (currentWaypoints.length > 0) {
         animationTarget = currentWaypoints[currentWaypointIndex];
         isAnimating = true;
    } else {
         isAnimating = false; // Already there
         if (nextStepBtn) {
             nextStepBtn.disabled = false;
             nextStepBtn.innerHTML = "<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><polyline points='20 6 9 17 4 12'></polyline></svg> Got it";
         }
    }
}

// Routing Helpers
function routeAisle(from, to) {
    if (from.x === to.x && from.y === to.y) return [to];
    const crossYs = [0.5, 4.5, 8.5, 12.5, 13.5];
    let bestCrossY = crossYs[0];
    let minVertDist = Infinity;
    
    for (let cy of crossYs) {
        const isBetween = (cy >= Math.min(from.y, to.y) && cy <= Math.max(from.y, to.y));
        if (isBetween) {
            let d = Math.abs(from.y - cy);
            if (d < minVertDist) {
                minVertDist = d;
                bestCrossY = cy;
            }
        }
    }
    
    if (minVertDist === Infinity) {
        for (let cy of crossYs) {
            let d = Math.abs(from.y - cy);
            if (d < minVertDist) {
                minVertDist = d;
                bestCrossY = cy;
            }
        }
    }
    
    const points = [];
    if (from.y !== bestCrossY) points.push({ x: from.x, y: bestCrossY });
    if (from.x !== to.x) points.push({ x: to.x, y: bestCrossY });
    points.push({ x: to.x, y: to.y });
    return points;
}

function resizeCanvas() {
    const container = canvas.parentElement;
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
}

// Simple Pathfinding & Navigation
// ... logic moved to sortProductsTSP and setupNextSegment ...

function drawMap() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const cellW = canvas.width / GRID_SIZE;
    const cellH = canvas.height / GRID_SIZE;

    // Draw Grid Lines (Subtle)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath(); ctx.moveTo(i * cellW, 0); ctx.lineTo(i * cellW, canvas.height); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i * cellH); ctx.lineTo(canvas.width, i * cellH); ctx.stroke();
    }

    // Draw Shelves (Store Layout)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    SHELVES.forEach(s => {
        ctx.fillRect(s.x * cellW, s.y * cellH, s.w * cellW, s.h * cellH);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.strokeRect(s.x * cellW, s.y * cellH, s.w * cellW, s.h * cellH);
    });

    // Draw Zones
    Object.keys(ZONE_LOCATIONS).forEach(zone => {
        const loc = ZONE_LOCATIONS[zone];
        const x = (loc.x / GRID_SIZE) * canvas.width;
        const y = (loc.y / GRID_SIZE) * canvas.height;
        
        // Zone pulse effect
        const pulse = (Math.sin(Date.now() / 500) + 1) / 2;
        const maxRadius = Math.min(cellW, cellH) * 0.45;
        const baseRadius = maxRadius * 0.8;
        
        ctx.fillStyle = `rgba(59, 130, 246, ${0.1 + pulse * 0.1})`;
        ctx.beginPath();
        ctx.arc(x, y, baseRadius + (pulse * maxRadius * 0.2), 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        const fontSize = Math.max(9, Math.min(12, cellH * 0.3));
        ctx.font = `600 ${fontSize}px Outfit`;
        ctx.textAlign = 'center';
        ctx.fillText(zone, x, y + baseRadius + fontSize + 2);
    });

    // Draw Path
    if (fullVisualPath.length > 1) {
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = Math.max(3, cellW * 0.12);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#3b82f6';
        ctx.beginPath();
        ctx.moveTo(fullVisualPath[0].x, fullVisualPath[0].y);
        for (let i = 1; i < fullVisualPath.length; i++) {
            ctx.lineTo(fullVisualPath[i].x, fullVisualPath[i].y);
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
    }

    // Draw Product Markers (only for items not yet collected)
    selectedProducts.forEach((product, index) => {
        // Only draw markers for items that haven't been picked up yet
        if (index < pickedCount) return;
        
        const loc = ZONE_LOCATIONS[product.zone];
        const x = (loc.x / GRID_SIZE) * canvas.width;
        const y = (loc.y / GRID_SIZE) * canvas.height;
        
        const markerRadius = Math.max(5, Math.min(8, cellW * 0.15));
        
        // Highlight current target with larger glow
        const isCurrentTarget = (index === pickedCount);
        
        // Outer glow
        ctx.fillStyle = isCurrentTarget ? 'rgba(230, 0, 0, 0.4)' : 'rgba(230, 0, 0, 0.2)';
        ctx.beginPath();
        ctx.arc(x, y, markerRadius * (isCurrentTarget ? 2.2 : 1.8), 0, Math.PI * 2);
        ctx.fill();
        
        // Main red dot
        ctx.fillStyle = '#e60000';
        ctx.shadowBlur = isCurrentTarget ? markerRadius * 2 : markerRadius * 1.5;
        ctx.shadowColor = '#e60000';
        ctx.beginPath();
        ctx.arc(x, y, markerRadius, 0, Math.PI * 2);
        ctx.fill();
        
        // Inner white dot
        ctx.fillStyle = '#ffffff';
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(x, y, markerRadius * 0.35, 0, Math.PI * 2);
        ctx.fill();
        
        // Number label
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${Math.max(8, cellW * 0.2)}px Outfit`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText((index + 1).toString(), x, y);
    });
    ctx.shadowBlur = 0;

    // Draw User (Premium looking dot)
    const dotRadius = Math.max(6, Math.min(10, cellW * 0.2));
    ctx.fillStyle = '#ec4899';
    ctx.shadowBlur = dotRadius * 2;
    ctx.shadowColor = '#ec4899';
    ctx.beginPath();
    ctx.arc(userPosition.x, userPosition.y, dotRadius, 0, Math.PI * 2);
    ctx.fill();
    // Inner white dot
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(userPosition.x, userPosition.y, dotRadius * 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
}

function drawMiniMap() {
    if (!miniMapCtx || currentView !== 'navigation') return;
    
    const miniCanvas = miniMapCanvas;
    miniMapCtx.clearRect(0, 0, miniCanvas.width, miniCanvas.height);
    
    const cellW = miniCanvas.width / GRID_SIZE;
    const cellH = miniCanvas.height / GRID_SIZE;

    // Draw Shelves (Store Layout) - simplified
    miniMapCtx.fillStyle = 'rgba(100, 100, 100, 0.15)';
    SHELVES.forEach(s => {
        miniMapCtx.fillRect(s.x * cellW, s.y * cellH, s.w * cellW, s.h * cellH);
    });

    // Draw Zones - simplified
    Object.keys(ZONE_LOCATIONS).forEach(zone => {
        const loc = ZONE_LOCATIONS[zone];
        const x = (loc.x / GRID_SIZE) * miniCanvas.width;
        const y = (loc.y / GRID_SIZE) * miniCanvas.height;
        
        const baseRadius = Math.min(cellW, cellH) * 0.3;
        
        miniMapCtx.fillStyle = 'rgba(59, 130, 246, 0.2)';
        miniMapCtx.beginPath();
        miniMapCtx.arc(x, y, baseRadius, 0, Math.PI * 2);
        miniMapCtx.fill();
    });

    // Draw Path - use grid coordinates directly
    if (fullVisualPath.length > 1 && selectedProducts.length > 0) {
        miniMapCtx.strokeStyle = '#3b82f6';
        miniMapCtx.lineWidth = Math.max(1.5, cellW * 0.08);
        miniMapCtx.lineCap = 'round';
        miniMapCtx.lineJoin = 'round';
        miniMapCtx.beginPath();
        
        // Redraw path using grid coordinates
        const startLoc = { x: 7, y: 13.5 };
        let prevLoc = startLoc;
        
        // Start point
        miniMapCtx.moveTo(
            (startLoc.x / GRID_SIZE) * miniCanvas.width,
            (startLoc.y / GRID_SIZE) * miniCanvas.height
        );
        
        // Draw path through all products
        selectedProducts.forEach(p => {
            const loc = ZONE_LOCATIONS[p.zone];
            const route = routeAisle(prevLoc, loc);
            route.forEach(pt => {
                miniMapCtx.lineTo(
                    (pt.x / GRID_SIZE) * miniCanvas.width,
                    (pt.y / GRID_SIZE) * miniCanvas.height
                );
            });
            prevLoc = loc;
        });
        
        miniMapCtx.stroke();
    }

    // Draw Product Markers on mini-map (only uncollected items)
    selectedProducts.forEach((product, index) => {
        if (index < pickedCount) return; // Skip collected items
        
        const loc = ZONE_LOCATIONS[product.zone];
        const x = (loc.x / GRID_SIZE) * miniCanvas.width;
        const y = (loc.y / GRID_SIZE) * miniCanvas.height;
        
        const markerRadius = Math.max(2, Math.min(4, cellW * 0.12));
        const isCurrentTarget = (index === pickedCount);
        
        // Main red dot
        miniMapCtx.fillStyle = '#e60000';
        miniMapCtx.beginPath();
        miniMapCtx.arc(x, y, markerRadius, 0, Math.PI * 2);
        miniMapCtx.fill();
        
        // White center
        miniMapCtx.fillStyle = '#ffffff';
        miniMapCtx.beginPath();
        miniMapCtx.arc(x, y, markerRadius * 0.4, 0, Math.PI * 2);
        miniMapCtx.fill();
    });

    // Draw User Position - use grid coordinates
    const userGridX = (userPosition.x / canvas.width) * GRID_SIZE;
    const userGridY = (userPosition.y / canvas.height) * GRID_SIZE;
    const miniUserX = (userGridX / GRID_SIZE) * miniCanvas.width;
    const miniUserY = (userGridY / GRID_SIZE) * miniCanvas.height;
    
    const dotRadius = Math.max(3, Math.min(5, cellW * 0.15));
    miniMapCtx.fillStyle = '#ec4899';
    miniMapCtx.beginPath();
    miniMapCtx.arc(miniUserX, miniUserY, dotRadius, 0, Math.PI * 2);
    miniMapCtx.fill();
    
    // Inner white dot
    miniMapCtx.fillStyle = '#ffffff';
    miniMapCtx.beginPath();
    miniMapCtx.arc(miniUserX, miniUserY, dotRadius * 0.4, 0, Math.PI * 2);
    miniMapCtx.fill();
}

// Mock Simulation
let lastTime = 0;
let moveSpeed = 0.05;

function gameLoop(timestamp) {
    if (currentView !== 'navigation') return;
    
    if (!lastTime) lastTime = timestamp;
    const deltaTime = timestamp - lastTime;
    
    if (isAnimating && animationTarget) {
        updateUserPosition(deltaTime);
    }
    drawMap();
    drawMiniMap();
    
    lastTime = timestamp;
    requestAnimationFrame(gameLoop);
}

function updateUserPosition(deltaTime) {
    if (!isAnimating || pickedCount >= selectedProducts.length) return;

    const dx = animationTarget.x - userPosition.x;
    const dy = animationTarget.y - userPosition.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < 5) {
        // Waypoint reached
        userPosition.x = animationTarget.x;
        userPosition.y = animationTarget.y;
        
        currentWaypointIndex++;
        if (currentWaypointIndex < currentWaypoints.length) {
            animationTarget = currentWaypoints[currentWaypointIndex];
        } else {
            // Final destination for this segment reached
            isAnimating = false;
            
            if (nextStepBtn) {
                nextStepBtn.disabled = false;
                nextStepBtn.innerHTML = "<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><polyline points='20 6 9 17 4 12'></polyline></svg> Got it";
            }
            
            // Check for promotions when reaching destination in navigation view
            if (currentView === 'navigation') {
                checkForPromos();
            }
        }
    } else {
        const speed = 0.05 * deltaTime; // very slow, simulates walking in AR
        userPosition.x += (dx / dist) * speed;
        userPosition.y += (dy / dist) * speed;
        
        // Update arrow direction based on movement
        updateArrowDirection(dx, dy);
    }
    
    // Always update progress bar during movement
    updateProgressBar();
}

function updateProgressBar() {
    const progressFill = document.getElementById('ar-progress-fill');
    const progressCurrent = document.getElementById('ar-progress-current');
    if (!progressFill || selectedProducts.length === 0) return;
    
    // Calculate progress within current segment
    let segmentProgress = 0;
    if (currentWaypoints.length > 0 && isAnimating) {
        // Calculate how far we've traveled in current segment
        const totalWaypoints = currentWaypoints.length;
        const completedWaypoints = currentWaypointIndex;
        
        // Progress to current waypoint
        if (animationTarget && currentWaypointIndex < totalWaypoints) {
            const dx = animationTarget.x - userPosition.x;
            const dy = animationTarget.y - userPosition.y;
            const distToTarget = Math.sqrt(dx * dx + dy * dy);
            
            // Estimate total distance of current leg
            const startX = currentWaypointIndex > 0 ? currentWaypoints[currentWaypointIndex - 1].x : userPosition.x;
            const startY = currentWaypointIndex > 0 ? currentWaypoints[currentWaypointIndex - 1].y : userPosition.y;
            const totalDist = Math.sqrt(
                Math.pow(animationTarget.x - startX, 2) + 
                Math.pow(animationTarget.y - startY, 2)
            );
            
            const legProgress = totalDist > 0 ? Math.max(0, 1 - (distToTarget / totalDist)) : 1;
            segmentProgress = (completedWaypoints + legProgress) / totalWaypoints;
        }
    } else {
        segmentProgress = 1; // Segment complete
    }
    
    // Total progress = (completed items + current segment progress) / total items
    const totalProgress = (pickedCount + segmentProgress) / selectedProducts.length;
    const fillPercent = Math.min(100, totalProgress * 100);
    
    // Update progress bar
    progressFill.style.transition = 'width 0.1s linear';
    progressFill.style.width = `${fillPercent}%`;
    
    // Update progress text to match the bar (show current progress, not just picked count)
    // This makes the number sync with the bar
    if (progressCurrent) {
        const displayCount = Math.floor(totalProgress * selectedProducts.length);
        progressCurrent.textContent = displayCount;
    }
}

function updateArrowDirection(dx, dy) {
    const arrowLabel = document.getElementById('ar-nav-label');
    const arrowSvg = document.querySelector('.ar-nav-arrow svg');
    
    if (!arrowSvg) return;
    
    // Calculate angle in degrees
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);
    
    // Rotate arrow to point in direction of movement
    arrowSvg.style.transform = `rotate(${angle + 90}deg)`;
    
    // Update direction text
    let direction = '';
    if (Math.abs(dx) > Math.abs(dy)) {
        direction = dx > 0 ? '→ Right' : '← Left';
    } else {
        direction = dy > 0 ? '↓ Forward' : '↑ Back';
    }
    
    if (arrowLabel) {
        const product = selectedProducts[pickedCount];
        if (product) {
            arrowLabel.textContent = `${direction} to ${product.zone}`;
        }
    }
}

function updateInstructions() {
    // Current target index points to the next product in selectedProducts
    // because currentPath[0] is the entrance and selectedProducts[0] is currentPath[1].
    const product = selectedProducts[currentTargetIndex - 1];

    if (product) {
        document.getElementById('current-instruction').textContent = `Next: ${product.name}`;
        document.getElementById('sub-instruction').textContent = `Locate in ${product.zone} zone`;
    }
}

function checkForPromos() {
    // Check promos for the zone we just arrived at
    if (pickedCount >= selectedProducts.length) return;
    const targetProduct = selectedProducts[pickedCount];
    if (!targetProduct) return;
    
    const zone = targetProduct.zone;
    const promo = PROMOS.find(p => p.zone === zone && !p.shown);
    if (promo) {
        showPromo(promo);
        promo.shown = true; // Mark as shown to prevent repeating
    }
}

function showPromo(promo) {
    document.getElementById('promo-title').textContent = promo.title;
    document.getElementById('promo-desc').textContent = promo.desc;
    promoModal.classList.remove('hidden');
}

// Initial Position
userPosition = { x: 50, y: 50 };

init();
