// Product data array
let products = [];

// Load products from localStorage
function loadProducts() {
    const storedProducts = localStorage.getItem('karyanaProducts');
    if (storedProducts) {
        products = JSON.parse(storedProducts);
    }
}

// Save products to localStorage
function saveProducts() {
    localStorage.setItem('karyanaProducts', JSON.stringify(products));
}

// Render products in the table
function renderProducts(filter = '') {
    const tbody = document.getElementById('products-body');
    tbody.innerHTML = '';

    const filteredProducts = products.filter(product => {
        const searchTerm = filter.toLowerCase();
        return (
            product.name.toLowerCase().includes(searchTerm) ||
            product.inventoryNumber.toLowerCase().includes(searchTerm)
        );
    });

    filteredProducts.forEach((product, index) => {
        const tr = document.createElement('tr');

        const inventoryTd = document.createElement('td');
        inventoryTd.textContent = product.inventoryNumber;
        tr.appendChild(inventoryTd);

        const nameTd = document.createElement('td');
        nameTd.textContent = product.name;
        tr.appendChild(nameTd);

        const priceTd = document.createElement('td');
        priceTd.textContent = product.price.toFixed(2) + ' per ' + product.unit;
        tr.appendChild(priceTd);

        const quantityTd = document.createElement('td');
        quantityTd.textContent = product.quantity + ' ' + product.unit;
        tr.appendChild(quantityTd);

        const totalValueTd = document.createElement('td');
        const totalValue = product.price * product.quantity;
        totalValueTd.textContent = totalValue.toFixed(2);
        tr.appendChild(totalValueTd);

        const actionsTd = document.createElement('td');
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.classList.add('delete-btn');
        deleteBtn.addEventListener('click', () => {
            deleteProduct(index);
        });
        actionsTd.appendChild(deleteBtn);
        tr.appendChild(actionsTd);

        tbody.appendChild(tr);
    });
}

// Generate sequential inventory number starting from 001
function generateInventoryNumber() {
    const maxNumber = products.reduce((max, product) => {
        const num = parseInt(product.inventoryNumber.replace('INV-', ''), 10);
        return num > max ? num : max;
    }, 0);
    const nextNumber = maxNumber + 1;
    return 'INV-' + nextNumber.toString().padStart(3, '0');
}

// Add new product
function addProduct(event) {
    event.preventDefault();

    const nameInput = document.getElementById('product-name');
    const priceInput = document.getElementById('product-price');
    const quantityInput = document.getElementById('product-quantity');
    const unitSelect = document.getElementById('product-unit');

    const name = nameInput.value.trim();
    const price = parseFloat(priceInput.value);
    const quantity = parseFloat(quantityInput.value);
    const unit = unitSelect.value;

    if (!name || isNaN(price) || price < 0 || isNaN(quantity) || quantity < 0) {
        alert('Please enter valid product details.');
        return;
    }

    const inventoryNumber = generateInventoryNumber();

    const newProduct = { inventoryNumber, name, price, quantity, unit };
    products.push(newProduct);
    saveProducts();
    renderProducts();

    // Reset form
    nameInput.value = '';
    priceInput.value = '';
    quantityInput.value = '';
    unitSelect.value = 'kg';
}

// Delete product by index
function deleteProduct(index) {
    products.splice(index, 1);
    saveProducts();
    renderProducts();
}

function init() {
    loadProducts();
    renderProducts();

    const form = document.getElementById('product-form');
    form.addEventListener('submit', addProduct);

    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', (e) => {
        renderProducts(e.target.value);
    });
}

document.addEventListener('DOMContentLoaded', init);
