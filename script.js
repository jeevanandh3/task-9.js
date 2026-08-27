let allProducts = [];
let displayedProducts = [];


const container = document.getElementById("product-container");

const countDisplay = document.getElementById("total-count");

const categoryContainer = document.getElementById("category-container");


async function fetchProducts() {

    try {

        const response = await fetch("https://fakestoreapi.com/products");

        const jsData = await response.json();

    allProducts = jsData;
    
    
    countDisplay.textContent = `Total Products: ${jsData.length}`;

   

    displayedProducts = [...allProducts]; // Default: Load all products

    renderProducts(displayedProducts);

    createCategoryButtons(allProducts);

 } catch (error) {

    container.innerHTML = `<p>Error loading products.</p>`;

 }
}


function renderProducts(products) {
 
    container.innerHTML = "";

  products.forEach(product => {
 
    const card = document.createElement("div");
 
    card.classList.add("card");

    card.innerHTML = `

    <img src="${product.image}" alt="${product.title}">

    <h3>${product.title}</h3>

    <div class="category">${product.category}</div>

    <div class="price">$${product.price}</div>

    <div class="description">${product.description}</div>

    <button onclick="alert('Viewing: ${product.title.replace(/'/g, "\\'")}')">View Product</button>

    `;

    container.appendChild(card);

});
}


document.getElementById("search-btn").addEventListener("click", () => {

    const query = document.getElementById("search-input").value.toLowerCase();

    const filtered = displayedProducts.filter(product =>

        product.title.toLowerCase().includes(query)

    );

    renderProducts(filtered);

});


document.getElementById("sort-low-high").addEventListener("click", () => {

    const sorted = [...displayedProducts].sort((a, b) => a.price - b.price);

    renderProducts(sorted);

});


document.getElementById("sort-high-low").addEventListener("click", () => {

    const sorted = [...displayedProducts].sort((a, b) => b.price - a.price);

    renderProducts(sorted);

});


function createCategoryButtons(data) {

    const categories = ["All", ...new Set(data.map(item => item.category))];

    categoryContainer.innerHTML = "";

    categories.forEach(category => {
  
        const btn = document.createElement("button");
  
        btn.textContent = category;

  
        btn.addEventListener("click", () => {

            if (category === "All") {

                displayedProducts = [...allProducts];

            } else {

                displayedProducts = allProducts.filter(item => item.category === category);

            }

            renderProducts(displayedProducts);

        });

    categoryContainer.appendChild(btn);

});
}

fetchProducts();