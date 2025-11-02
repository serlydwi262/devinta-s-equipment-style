
const appData = {
   
    products:[
    {id: 1, name: "Kemeja Satuan Premium", price: 250000,category: "Pakaian Atas", image: "images/kemeja_satuan_premium.jpg"},
    {id: 2, name: "Celana Kulot High Waist", price: 350000,category: "Pakaian Bawah", image: "images/celana_kulot_high_waist.jpg"},
    {id: 3, name: "Mini Dress Malam", price: 230000,category: "Gaun", image: "images/mini_dress_malam.jpg"},
    {id: 4, name: "Topi Baret beludru", price: 175000,category: "Aksesoris", image: "images/topi_baret_beludru.jpg"},
    {id: 5, name: "Blazer Garis Modern", price: 420000,category: "Luaran", image: "images/blazer_garis_modern.jpg"},
    {id: 6, name: "Boots Kulit Pergelangan Kaki", price: 500000,category: "Sepatu", image: "images/boots_kulit_pergelangan_kaki.jpg"},
    {id: 7, name: "Kalung Rantai Mas", price: 999000,category: "Perhiasan", image: "images/kalung_rantai_mas.jpg"},
    {id: 8, name: "Rok Plisket Metalik", price: 400000,category: "Pakaian Bawah", image: "images/rok_plisket_metalik.jpg"},
    {id: 9, name: "Jaket Denim Vintage", price: 750000,category: "Luaran", image: "images/jaket_denim_vintage.jpg"},
    {id: 10, name: "Setelan Piyama Sutra", price: 300000,category: "Loungewear", image: "images/setelan_piyama_sutra.jpg"},
    {id: 11, name: "Sepatu Flat Balet", price: 899000,category: "Sepatu", image: "images/sepatu_flat_balet.jpg"},
    {id: 12, name: "Scaraf Motif Geometris", price: 125000,category: "Aksesoris", image: "images/scaraf_motif_geometris.jpg"},
    ],

    
    contact: {
        email: "saridevinta32@gmail.com",
        whatsapp: "+62 812-4940-2882",
        instagram: "@devintaequipmentstyle",
        address: "desa laden, pamekasan, jawa timur",
    },


get categories() {
    const productCategories = this.products.map(p =>p.category);
    return [...new Set(productCategories)];
    }
};

let  cart = []; 

document.addEventListener('DOMContentLoaded',() =>{
    loadCart();
    renderCategories();
    renderProducts(appData.products);
});

function renderCategories(){
    const categoryHighlightDiv=
document.querySelector('.category-grid');
    categoryHighlightDiv.innerHTML ="";

    appData.categories.forEach(category =>{
        const categoryCard = document.createElement('div');
        categoryCard.className = 'category-card';
        categoryCard.textContent = category;
        categoryCard.onclick = () =>
    performSearchByCategory(category);
        categoryHighlightDiv.appendChild(categoryCard);
    });
}

function renderProducts(productList) {
    const productListDiv =
document.getElementById('product-list');
    productListDiv.innerHTML ="";

    if (productList.length === 0) {
        productListDiv.innerHTML = '<p style="text-align: center; grid-column: 1 / -1; color: var(--color-danger); font-weight: 600;"> Maaf, tidak ada produk yang sesuai dengan filter/pencarian anda.</p>';
        return;
    }

productList.forEach(product => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    productCard.innerHTML=`
<img src="${product.image}" alt="${product.name}"
onerror="this.onerror=null;
this.src='https://via.placeholder.com/350X350?text=Fashion+Elite';">
    <h3>${product.name}</h3>
    <p class="product-category">${product.category}</p>
        <p class="product-price">Rp ${product.price.toLocaleString('id-ID')}</p>
        <button onclick="addToCart(${product.id})"> Tambah ke Keranjang</button>
        `;
        productListDiv.appendChild(productCard);
});
}


function renderContactInfo() {
    const contactDetailDiv =
document.getElementById('contact-details'); 
    if(contactDetailDiv) {
        contactDetailDiv.innerHTML =`
        <p><i class="fas fa-envelope"></i> Email: <strong>${appData.contact.email}</strong></p>
        <p><i class="fab fa-whatsapp"></i> Whatsapp: <strong>${appData.contact.whatsapp}</strong></p>
        <p><i class="fab fa-instagram"></i> Instagram: <strong>${appData.contact.instagram}</strong></p>
        <p><i class="fas fa-map-marker-alt"></i> Alamat: <strong>${appData.contact.address}</strong></p>
        `;
    }
}


function performSearch(category = null) {
    let searchTerm;

    if (category) {
        searchTerm = category.toLowerCase();
    }else{
        const searchInput = 
        document.getElementById('search-input');
        searchTerm = searchInput.value.toLowerCase().trim();
        closeModal('search-modal');
    }

    if (searchTerm === "") {
        resetFilter();
        return;
    }

    const filteredProducts = appData.products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );

    renderProducts(filteredProducts);

document.getElementById('new-arrivals').scrollIntoView({behavior:'smooth'});
}

function performSearchByCategory(category) {
    const productSectionTitle =
document.querySelector('#new-arrivals h2');
    productSectionTitle.innerHTML = `Hasil Filter: ${category} <i class="fas fa-times-circle"
    style="cursor:pointer; color:var(--color-danger); margin-left: 10px;" onclick="resetFilter()"></i>`;

    performSearch(category);
}

function resetFilter() {
    const productSectionTitle =
document.querySelector('#new-arrivals h2');
    productSectionTitle.innerHTML = "Rekomendasi Spesial";
    renderProducts(appData.products);

document.getElementById('new-arrivals').scrollIntoView({behavior:'smooth'});
}


function addToCart(productId) {
    const product = appData.products.find(p => p.id === productId);
        if(!product) return;

    const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += 1;
        }else{
            cart.push({ ...product, quantity: 1 });
        }

        saveCart();
        updateCartDisplay();
        
            alert(`Produk Ditambahkan: ${product.name}!`);
    }

function updateCartDisplay() {
    const cartItemsDiv =
document.getElementById('cart-items');
    const cartCountSpan =
document.getElementById('cart-count');
    const cartTotalSpan =
document.getElementById('cart-total');

cartItemsDiv.innerHTML ="";
let total = 0;

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="text-align: center; color: #666;">Keranjang Anda Kosong. Ayo Belanja Sekarang!</p>';
    }else{
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total+= itemTotal;
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.innerHTML=`
                <span>${item.name} (x${item.quantity}) - Rp${itemTotal.toLocaleString('id-ID')}</span>
                `;
            cartItemsDiv.appendChild(itemDiv);
        });
}
        cartCountSpan.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartTotalSpan.textContent = `Rp ${total.toLocaleString('id-ID')}`;
}

function processCheckout() {
    if (cart.length === 0) {
        alert("Keranjang kosong. Tambahkan item untuk checkout.");
            return;
    }
    alert(`Total: Rp ${cart.reduce((sum,item) => sum + item.price * item.quantity, 0).toLocaleString('id-ID')}\n Transaksi Berhasil! Pesanan Anda Sedang Diproses.`);
    cart = [];
    saveCart();
    updateCartDisplay();
    closeModal('cart-modal');
}

function saveCart() {
    localStorage.setItem('fashionShopEliteCart',JSON.stringify(cart));
}

function loadCart() { 
    const savedCart = localStorage.getItem('fashionShopEliteCart');
    if (savedCart) { 
    cart = JSON.parse(savedCart);
    updateCartDisplay();
        }
      }

function showModal(modalId) {
    if (modalId === 'contact-modal') {
        renderContactInfo();
    }
    document.getElementById(modalId).style.display='block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display ='none';
}

function showCart() {
    updateCartDisplay();
    showModal('cart-modal');
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
    }

}