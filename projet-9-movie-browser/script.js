// Remplace TON_API_KEY par ta clé TMDB
const API_KEY = 'e4077f719985d1e0e7c45b5a3ca99d87'; 
const BASE_URL = 'https://api.themoviedb.org/3';
const API_URL = `${BASE_URL}/discover/movie?sort_by=popularity.desc&api_key=${API_KEY}`;
const IMG_URL = 'https://image.tmdb.org/t/p/w500'; // Chemin pour les images
const SEARCH_URL = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=`;

const main = document.getElementById('main');
const form = document.getElementById('form');
const search = document.getElementById('search');

// 1. Récupérer les films populaires au chargement
getMovies(API_URL);

async function getMovies(url) {
    try {
        const res = await fetch(url);
        const data = await res.json();

        if (data.results && data.results.length > 0) {
            showMovies(data.results);
        } else {
            main.innerHTML = `<h2 style="color: #e74c3c; padding: 50px;">Aucun film trouvé.</h2>`;
        }
    } catch (error) {
        main.innerHTML = `<h2 style="color: #e74c3c; padding: 50px;">Erreur lors de la connexion à l'API. Vérifiez votre clé.</h2>`;
        console.error("Fetch Error:", error);
    }
}

// 2. Afficher les films sur le DOM
function showMovies(movies) {
    main.innerHTML = ''; // Nettoyer l'affichage précédent

    movies.forEach(movie => {
        const { title, poster_path, vote_average, overview } = movie;

        // Création de la carte de film
        const movieEl = document.createElement('div');
        movieEl.classList.add('movie');

        // Note la condition ternaire pour gérer les images manquantes
        const posterPath = poster_path 
            ? IMG_URL + poster_path 
            : 'https://via.placeholder.com/500x750?text=No+Image';

        movieEl.innerHTML = `
            <img src="${posterPath}" alt="${title}">
            <div class="movie-info">
                <h3>${title}</h3>
                <span class="${getClassByRate(vote_average)}">${vote_average.toFixed(1)}</span>
            </div>
            <div class="overview">
                <h4>Synopsis:</h4>
                <p>${overview || 'Aucun résumé disponible.'}</p>
            </div>
        `;

        main.appendChild(movieEl);
    });
}

// 3. Déterminer la classe CSS en fonction du score
function getClassByRate(vote) {
    if (vote >= 8) {
        return 'green';
    } else if (vote >= 5) {
        return 'orange';
    } else {
        return 'red';
    }
}

// 4. Gestion de la recherche
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const searchTerm = search.value;

    if (searchTerm && searchTerm !== '') {
        getMovies(SEARCH_URL + searchTerm);
        search.value = '';
    } else {
        window.location.reload(); // Recharger les films populaires
    }
});