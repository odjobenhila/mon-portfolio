// 1. Base de données fictive (Tableau d'objets JSON)
const products = [
    {
        id: 1,
        name: "Nike Air Max",
        price: 120,
        category: "chaussures",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 2,
        name: "T-Shirt Basic White",
        price: 25,
        category: "vetements",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 3,
        name: "Rolex Submariner",
        price: 8500,
        category: "montres",
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=500&q=60"
    },
    // {
    //     id: 4,
    //     name: "Adidas Ultraboost",
    //     price: 140,
    //     category: "chaussures",
    //     image: "https://images.unsplash.com/photo-1556906781-9a412961d289?auto=format&fit=crop&w=500&q=60"
    // },
    {
        id: 5,
        name: "Veste en Jean",
        price: 60,
        category: "vetements",
        image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 6,
        name: "Apple Watch",
        price: 350,
        category: "montres",
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=500&q=60"
    }
];

const container = document.getElementById("product-container");
const btns = document.querySelectorAll(".filter-btn");
const cartCount = document.getElementById("cart-count");
let count = 0;

// 2. Fonction pour afficher les produits
function displayProducts(list) {
    container.innerHTML = list.map(product => {
        return `
            <div class="product-box">
                <img src="${product.image}" alt="${product.name}" class="product-img">
                <h3 class="product-title">${product.name}</h3>
                <span class="product-price">${product.price}€</span>
                <i class="add-cart" onclick="addToCart()">+</i>
            </div>
        `;
    }).join(''); // .join('') enlève les virgules entre les éléments du tableau
}

// 3. Fonction de filtrage
btns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        // Gestion de la classe "active"
        document.querySelector(".active").classList.remove("active");
        e.target.classList.add("active");

        // Logique de filtre
        const category = e.target.dataset.filter;
        
        if(category === "all") {
            displayProducts(products);
        } else {
            // On utilise .filter() pour créer un nouveau tableau avec seulement la catégorie voulue
            const filteredProducts = products.filter(item => item.category === category);
            displayProducts(filteredProducts);
        }
    });
});

// 4. Fonction simple d'ajout au panier
function addToCart() {
    count++;
    cartCount.innerText = count;
    // Petit effet d'animation optionnel pourrait être ajouté ici
}

// Initialisation : On affiche tout au démarrage
displayProducts(products);