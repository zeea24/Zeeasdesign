const services = [
    {
        id: 1,
        name: "Desain Jersey Kejuaraan Tampak Depan-Belakang",
        type: "jersey",
        tag: "Best Seller",
        basePrice: 85000,
        images: ["images/jersey1.jpg", "images/jersey2.jpg"],
        output: "PNG High-Res + Mockup Depan/Belakang + File Siap Cetak",
        desc: "Desain jersey event kejuaraan dengan kombinasi warna kontras, penempatan emblem perguruan di dada, dan nama event di punggung."
    },
    {
        id: 2,
        name: "Desain T-Shirt",
        type: "baju",
        tag: "T-Shirt Event Perguruan",
        basePrice: 95000,
        images: ["images/shirt1.jpg"], // 1 foto saja
        output: "PNG Transparan 300 DPI + Mockup Kaos + File Master",
        desc: "Desain kaos lengan panjang untuk acara internal perguruan."
    },
    {
        id: 3,
        name: "Desain Jaket / Tracktop Kontingen",
        type: "jaket",
        tag: "Jaket Tim",
        basePrice: 105000,
        images: ["images/jaket1.jpg", "images/jaket2.jpg"],
        output: "Mockup Jaket Depan-Belakang + Panduan Bordir/Sablon",
        desc: "Desain jaket kontingen untuk atlet, sekaligus memperkuat identitas daerah/tim."
    },
    {
        id: 4,
        name: "Desain Kaos",
        type: "baju",
        tag: "Kaos non jersey",
        basePrice: 85000,
        images: ["images/kaos1.jpg"],
        output: "Desain sablon untuk kaos non jersey",
        desc: "Desain untuk sablon kaos event kejuaraan."
    },
    {
        id: 5,
        name: "Paket Bundle Kontingen (Kaos + Jaket)",
        type: "baju",
        tag: "Hemat Paket",
        basePrice: 170000,
        images: ["images/kaos2.jpg", "images/jaket2.jpg"],
        output: "1 Konsep Seragam Terpadu untuk 2 Jenis Apparel",
        desc: "Satu tema desain konsisten untuk seluruh kebutuhan kejuaraan: kaos kontingen, dan jaket tim."
    }
];

let cart = JSON.parse(localStorage.getItem("zeeas_cart")) || [];
let currentService = null;
let activeType = "all";
const cardImageIndex = {};

const formatRupiah = (angka) => "Rp " + angka.toLocaleString("id-ID");

/* --- 1. LOGIKA CUSTOMIZER STUDIO --- */
let selectedGarment = "Jersey Kejuaraan";
let selectedBodyColor = "#162447";
let selectedAccentColor = "#a3e635";

const teamInput = document.getElementById("studio-team-input");
const subInput = document.getElementById("studio-sub-input");
const svgTeamText = document.getElementById("svg-team-text");
const svgSubText = document.getElementById("svg-sub-text");
const stageLabel = document.getElementById("stage-label");

teamInput.addEventListener("input", () => {
    svgTeamText.textContent = teamInput.value.toUpperCase() || "NAMA TIM";
});

subInput.addEventListener("input", () => {
    svgSubText.textContent = subInput.value.toUpperCase() || "KONTINGEN KEJUARAAN";
});

const garmentShapes = {
    short: {
        body: "M85,45 L125,30 Q160,48 195,30 L235,45 L285,95 L255,130 L225,105 L225,305 L95,305 L95,105 L65,130 L35,95 Z",
        collar: "M125,30 Q160,55 195,30 L188,42 Q160,64 132,42 Z",
        sleeveL: "42,88 72,122 65,130 35,95",
        sleeveR: "278,88 248,122 255,130 285,95",
        showJacketDetails: false
    },
    long: {
        body: "M85,45 L125,30 Q160,48 195,30 L235,45 L295,215 L262,226 L225,115 L225,305 L95,305 L95,115 L58,226 L25,215 Z",
        collar: "M125,30 Q160,55 195,30 L188,42 Q160,64 132,42 Z",
        sleeveL: "28,204 61,215 58,226 25,215",
        sleeveR: "292,204 259,215 262,226 295,215",
        showJacketDetails: false
    },
    jacket: {
        body: "M85,45 L122,22 L198,22 L235,45 L295,215 L260,226 L225,115 L225,305 L95,305 L95,115 L60,226 L25,215 Z",
        collar: "M122,22 L198,22 L192,44 L128,44 Z",
        sleeveL: "29,202 63,213 60,226 25,215",
        sleeveR: "291,202 257,213 260,226 295,215",
        showJacketDetails: true
    }
};

document.querySelectorAll("#studio-type-group .pill").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector("#studio-type-group .pill.active").classList.remove("active");
        btn.classList.add("active");
        selectedGarment = btn.dataset.garment;
        const shapeKey = btn.dataset.shape;
        const shape = garmentShapes[shapeKey];

        document.getElementById("svg-body").setAttribute("d", shape.body);
        document.getElementById("svg-collar").setAttribute("d", shape.collar);
        document.getElementById("svg-sleeve-l").setAttribute("points", shape.sleeveL);
        document.getElementById("svg-sleeve-r").setAttribute("points", shape.sleeveR);

        const displayJacket = shape.showJacketDetails ? "block" : "none";
        document.getElementById("svg-zipper").style.display = displayJacket;
        document.getElementById("svg-hem").style.display = displayJacket;

        stageLabel.textContent = `${selectedGarment.toUpperCase()} — SIMULASI KONSEP`;
    });
});

document.querySelectorAll("#body-swatches .swatch").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector("#body-swatches .swatch.active").classList.remove("active");
        btn.classList.add("active");
        selectedBodyColor = btn.dataset.color;
        document.getElementById("svg-body").setAttribute("fill", selectedBodyColor);
        svgSubText.setAttribute("fill", selectedBodyColor === "#f8fafc" ? "#0f172a" : "#e2e8f0");
    });
});

document.querySelectorAll("#accent-swatches .swatch").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector("#accent-swatches .swatch.active").classList.remove("active");
        btn.classList.add("active");
        selectedAccentColor = btn.dataset.color;
        ["svg-collar", "svg-sleeve-l", "svg-sleeve-r", "svg-side-l", "svg-side-r"].forEach(id => {
            document.getElementById(id).setAttribute("fill", selectedAccentColor);
        });
        svgTeamText.setAttribute("fill", selectedAccentColor);
    });
});

document.getElementById("send-studio-btn").addEventListener("click", () => {
    cart.push({
        cartId: Date.now(),
        name: `Custom Simulasi: ${selectedGarment}`,
        image: "images/designlogo.webp",
        side: "Depan + Belakang",
        speed: "Reguler (2-3 Hari)",
        eventName: `${teamInput.value || "-"} (${subInput.value || "-"})`,
        deadline: "-",
        notes: `Warna Dasar ${selectedBodyColor}, Aksen ${selectedAccentColor}`,
        price: 90000
    });
    saveAndRenderCart();
    openCart();
});

/* --- 2. RENDER KATALOG & FLIP FOTO --- */
const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");

function renderServices() {
    const query = searchInput.value.toLowerCase().trim();
    productGrid.innerHTML = "";

    const filtered = services.filter(item => {
        const matchType = activeType === "all" || item.type === activeType;
        const matchSearch =
            item.name.toLowerCase().includes(query) ||
            item.desc.toLowerCase().includes(query);
        return matchType && matchSearch;
    });

    if (filtered.length === 0) {
        productGrid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:#94a3b8;">Paket desain tidak ditemukan.</p>`;
        return;
    }

    filtered.forEach(item => {
        if (cardImageIndex[item.id] === undefined) cardImageIndex[item.id] = 0;
        const currentImg = item.images[cardImageIndex[item.id]];

        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div class="img-wrapper">
                <img id="card-img-${item.id}" src="${currentImg}" alt="${item.name}" onclick="openModal(${item.id})">
                <span class="type-tag">${item.tag}</span>
                <button type="button" class="flip-btn" onclick="flipCardImage(${item.id})">🔄 Foto ${cardImageIndex[item.id] + 1}/2</button>
            </div>
            <div class="card-body">
                <span class="category">Zeeas Championship Series</span>
                <h3>${item.name}</h3>
                <div class="price">Mulai ${formatRupiah(item.basePrice)}</div>
                <button class="btn-outline" onclick="openModal(${item.id})">Isi Brief & Pesan</button>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

function flipCardImage(id) {
    const item = services.find(s => s.id === id);
    if (!item) return;
    cardImageIndex[id] = (cardImageIndex[id] + 1) % item.images.length;
    const imgEl = document.getElementById(`card-img-${id}`);
    imgEl.src = item.images[cardImageIndex[id]];
    const btnEl = imgEl.parentElement.querySelector(".flip-btn");
    btnEl.textContent = `🔄 Foto ${cardImageIndex[id] + 1}/2`;
}

document.querySelectorAll(".type-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".type-btn.active").classList.remove("active");
        btn.classList.add("active");
        activeType = btn.dataset.type;
        renderServices();
    });
});

searchInput.addEventListener("input", renderServices);

/* --- 3. MODAL DETAIL & HARGA DINAMIS --- */
const modal = document.getElementById("product-modal");
const sideSelect = document.getElementById("side-select");
const speedSelect = document.getElementById("speed-select");
const eventInput = document.getElementById("event-input");
const deadlineInput = document.getElementById("deadline-input");
const notesInput = document.getElementById("notes-input");

function openModal(id) {
    currentService = services.find(s => s.id === id);
    if (!currentService) return;

    const modalImg = document.getElementById("modal-img");
    modalImg.src = currentService.images[0];

    const thumbsContainer = document.getElementById("modal-thumbs");
    thumbsContainer.innerHTML = "";
    currentService.images.forEach((src, idx) => {
        const thumb = document.createElement("img");
        thumb.src = src;
        if (idx === 0) thumb.classList.add("active");
        thumb.addEventListener("click", () => {
            modalImg.src = src;
            thumbsContainer.querySelectorAll("img").forEach(t => t.classList.remove("active"));
            thumb.classList.add("active");
        });
        thumbsContainer.appendChild(thumb);
    });

    document.getElementById("modal-meta").textContent = currentService.tag;
    document.getElementById("modal-title").textContent = currentService.name;
    document.getElementById("modal-desc").textContent = currentService.desc;
    document.getElementById("modal-output").textContent = currentService.output;

    sideSelect.value = "Depan + Belakang";
    speedSelect.value = "Reguler (2-3 Hari)";
    eventInput.value = "";
    deadlineInput.value = "";
    notesInput.value = "";
    updateModalPrice();
    modal.classList.add("open");
}

function calculateModalTotal() {
    if (!currentService) return 0;
    const extraSide = sideSelect.value.includes("Full Print") ? 20000 : 0;
    const extraSpeed = speedSelect.value.includes("Express") ? 25000 : 0;
    return currentService.basePrice + extraSide + extraSpeed;
}

function updateModalPrice() {
    document.getElementById("modal-price").textContent = formatRupiah(calculateModalTotal());
}

sideSelect.addEventListener("change", updateModalPrice);
speedSelect.addEventListener("change", updateModalPrice);
document.querySelector(".close-modal").addEventListener("click", () => modal.classList.remove("open"));

document.getElementById("modal-add-cart").addEventListener("click", () => {
    if (!currentService) return;
    cart.push({
        cartId: Date.now(),
        name: currentService.name,
        image: currentService.images[0],
        side: sideSelect.value,
        speed: speedSelect.value,
        eventName: eventInput.value.trim() || "-",
        deadline: deadlineInput.value || "-",
        notes: notesInput.value.trim() || "-",
        price: calculateModalTotal()
    });
    saveAndRenderCart();
    modal.classList.remove("open");
    openCart();
});

/* --- 4. KERANJANG & CHECKOUT WHATSAPP --- */
const cartSidebar = document.getElementById("cart-sidebar");
const overlay = document.getElementById("overlay");

function openCart() {
    cartSidebar.classList.add("open");
    overlay.classList.add("open");
}

function closeCart() {
    cartSidebar.classList.remove("open");
    overlay.classList.remove("open");
}

document.getElementById("cart-btn").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

function removeFromCart(cartId) {
    cart = cart.filter(item => item.cartId !== cartId);
    saveAndRenderCart();
}

function saveAndRenderCart() {
    localStorage.setItem("zeeas_cart", JSON.stringify(cart));
    document.getElementById("cart-count").textContent = cart.length;
    const container = document.getElementById("cart-items");
    container.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = `<p style="text-align:center; color:#94a3b8; margin-top:40px;">Belum ada brief desain yang dipilih.</p>`;
    } else {
        cart.forEach(item => {
            total += item.price;
            const div = document.createElement("div");
            div.className = "cart-item";
            div.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <small>Sisi: ${item.side} | ${item.speed}</small>
                    <small>Kontingen: ${item.eventName} | H: ${item.deadline}</small>
                    <small>Catatan: ${item.notes}</small>
                    <strong style="color:#a3e635;">${formatRupiah(item.price)}</strong><br>
                    <button class="remove-item" onclick="removeFromCart(${item.cartId})">Hapus</button>
                </div>
            `;
            container.appendChild(div);
        });
    }

    document.getElementById("cart-total-price").textContent = formatRupiah(total);
}

document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Daftar brief masih kosong!");
        return;
    }

    const nomorWA = "6281234567890"; // Ganti dengan nomor WhatsApp kamu
    let pesan = "Halo *ZEEAS DESIGN*, saya mau pesan jasa desain seragam kejuaraan:\n\n";
    let total = 0;

    cart.forEach((item, i) => {
        pesan += `${i + 1}. *${item.name}*\n`;
        pesan += `   - Cakupan: ${item.side} (${item.speed})\n`;
        pesan += `   - Kontingen/Tim: ${item.eventName}\n`;
        pesan += `   - Tanggal Kejuaraan: ${item.deadline}\n`;
        pesan += `   - Catatan: ${item.notes}\n`;
        pesan += `   - Estimasi: ${formatRupiah(item.price)}\n\n`;
        total += item.price;
    });

    pesan += `*Total Estimasi: ${formatRupiah(total)}*`;
    window.open(`https://wa.me/${6281299554086}?text=${encodeURIComponent(pesan)}`, "_blank");
});

renderServices();
saveAndRenderCart();