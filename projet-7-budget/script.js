const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

// Variable globale pour le graphique
let myChart;

// Tableau des transactions (initialement vide ou récupéré du LocalStorage si tu veux l'améliorer plus tard)
let transactions = [];

// 1. Ajouter une transaction
function addTransaction(e) {
    e.preventDefault();

    if (text.value.trim() === '' || amount.value.trim() === '') {
        alert('Veuillez ajouter un texte et un montant');
    } else {
        const transaction = {
            id: generateID(),
            text: text.value,
            amount: +amount.value // Le "+" convertit la chaîne en nombre
        };

        transactions.push(transaction);
        addTransactionDOM(transaction);
        updateValues();
        updateChart(); // Mettre à jour le graphique

        text.value = '';
        amount.value = '';
    }
}

// 2. Générer un ID aléatoire
function generateID() {
    return Math.floor(Math.random() * 100000000);
}

// 3. Ajouter la transaction dans la liste HTML
function addTransactionDOM(transaction) {
    const sign = transaction.amount < 0 ? '-' : '+';
    const item = document.createElement('li');

    // Ajout de la classe CSS (rouge ou vert)
    item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');

    item.innerHTML = `
        ${transaction.text} <span>${sign}${Math.abs(transaction.amount)}€</span> 
        <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    `;

    list.appendChild(item);
}

// 4. Mettre à jour le solde, revenus et dépenses
function updateValues() {
    const amounts = transactions.map(transaction => transaction.amount);

    // Calcul du total
    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);

    // Calcul des revenus (uniquement les nombres positifs)
    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);

    // Calcul des dépenses (uniquement les nombres négatifs)
    const expense = (
        amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1
    ).toFixed(2);

    balance.innerText = `${total}€`;
    money_plus.innerText = `+${income}€`;
    money_minus.innerText = `-${expense}€`;
}

// 5. Supprimer une transaction
function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    init();
}

// 6. Gestion du Graphique avec Chart.js
function updateChart() {
    const ctx = document.getElementById('budgetChart').getContext('2d');

    // Calculer les totaux pour le graphique
    const incomeTotal = transactions
        .filter(item => item.amount > 0)
        .reduce((acc, item) => (acc += item), 0);
    
    const expenseTotal = Math.abs(transactions
        .filter(item => item.amount < 0)
        .reduce((acc, item) => (acc += item), 0));

    // Si un graphique existe déjà, on le détruit pour éviter les bugs de superposition
    if (myChart) {
        myChart.destroy();
    }

    // Création du nouveau graphique
    myChart = new Chart(ctx, {
        type: 'doughnut', // Type "Beignet"
        data: {
            labels: ['Revenus', 'Dépenses'],
            datasets: [{
                data: [incomeTotal, expenseTotal],
                backgroundColor: ['#2ecc71', '#c0392b'], // Vert et Rouge
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
        }
    });
}

// 7. Initialisation
function init() {
    list.innerHTML = '';
    transactions.forEach(addTransactionDOM);
    updateValues();
    updateChart();
}

init();
form.addEventListener('submit', addTransaction);