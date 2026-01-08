const API_URL = 'https://api.github.com/users/';

const form = document.getElementById('form');
const search = document.getElementById('search');
const cardContainer = document.getElementById('card-container');

// Fonction principale pour récupérer les données de l'utilisateur
async function getUser(username) {
    try {
        // 1. Première requête pour l'utilisateur principal
        const userResponse = await fetch(API_URL + username);
        
        // GESTION DES ERREURS 
        if (userResponse.status === 404) {
            // Si le statut est 404 (Non trouvé), on affiche le message d'erreur
            createErrorCard('Aucun profil trouvé pour ce nom d\'utilisateur. 😥');
            return; // Arrête l'exécution de la fonction
        } else if (!userResponse.ok) {
            // Gérer d'autres erreurs potentielles (e.g., 500 Internal Server Error)
            throw new Error(`Erreur HTTP: ${userResponse.status}`);
        }

        const userData = await userResponse.json();
        
        // 2. Deuxième requête pour les repos (nécessaire pour séparer l'affichage)
        const reposResponse = await fetch(API_URL + username + '/repos?sort=created');
        const reposData = await reposResponse.json();

        // 3. Afficher les données
        createCard(userData, reposData);

    } catch (error) {
        // Gérer les erreurs de réseau (pas de connexion, etc.)
        console.error('Erreur lors de la récupération des données:', error);
        createErrorCard(`Une erreur est survenue lors de la connexion à l'API. ${error.message}`);
    }
}


// ----------------------------------------------------
// AFFICHEURS
// ----------------------------------------------------

// 1. Créer la carte de profil HTML
function createCard(user, repos) {
    const cardHTML = `
        <div class="card" id="user-card">
            <div>
                <img src="${user.avatar_url}" alt="${user.name || user.login}" class="avatar">
            </div>
            <div class="user-info">
                <h2>${user.name || user.login}</h2>
                <p>${user.bio || 'Pas de biographie disponible.'}</p>

                <ul class="stats">
                    <li><strong>${user.followers}</strong> Followers</li>
                    <li><strong>${user.following}</strong> Following</li>
                    <li><strong>${user.public_repos}</strong> Repos</li>
                </ul>
                
                <h4 style="margin-top: 20px;">Derniers Projets:</h4>
                <div id="repo-list" class="repo-list">
                    </div>
            </div>
        </div>
    `;

    // Remplacer le contenu du conteneur
    cardContainer.innerHTML = cardHTML;
    
    // Insérer les liens des repos
    addReposToCard(repos);
}

// 2. Afficher les 5 derniers repos dans la carte
function addReposToCard(repos) {
    const repoEl = document.getElementById('repo-list');

    // On prend seulement les 5 premiers repos (triés par date de création par l'API)
    repos
        .slice(0, 5) 
        .forEach(repo => {
            const repoLink = document.createElement('a');
            repoLink.href = repo.html_url;
            repoLink.target = '_blank'; // Ouvre dans un nouvel onglet
            repoLink.innerText = repo.name;
            repoEl.appendChild(repoLink);
        });
}


// 3. Créer une carte d'erreur (si l'utilisateur n'est pas trouvé)
function createErrorCard(msg) {
    const errorCardHTML = `
        <div class="card" id="user-card">
            <h2 style="color: #e74c3c; text-align: center;">${msg}</h2>
        </div>
    `;
    cardContainer.innerHTML = errorCardHTML;
}


// ----------------------------------------------------
// ÉCOUTEUR D'ÉVÉNEMENTS
// ----------------------------------------------------

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Empêche le rechargement de la page

    const user = search.value;

    if (user) {
        getUser(user);
        search.value = ''; // Effacer le champ après la recherche
    }
});

// Appel initial pour montrer un profil par défaut (optionnel)
getUser('facebook');