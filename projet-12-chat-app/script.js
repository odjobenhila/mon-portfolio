// Les objets Firebase sont passés via le scope window dans l'HTML.
// Si cela ne fonctionnait pas, il faudrait mettre tout le code JS dans le <script type="module"> de l'HTML.

const messagesContainer = document.getElementById('messages-container');
const messageForm = document.getElementById('message-form');
const usernameInput = document.getElementById('username');
const messageInput = document.getElementById('message-input');

// Nom de la collection dans Firestore
const MESSAGE_COLLECTION = 'messages'; 

// ----------------------------------------------------
// 1. ENVOI DE MESSAGE (Écriture dans Firestore)
// ----------------------------------------------------

messageForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = usernameInput.value;
    const messageText = messageInput.value;

    if (username && messageText) {
        try {
            await window.addDoc(window.collection(window.db, MESSAGE_COLLECTION), {
                username: username,
                text: messageText,
                timestamp: Date.now() // Enregistre l'heure pour le tri
            });

            messageInput.value = ''; // Effacer le champ de message
            messagesContainer.scrollTop = messagesContainer.scrollHeight; // Défiler en bas
        } catch (e) {
            console.error("Erreur lors de l'ajout du document: ", e);
            alert("Erreur lors de l'envoi du message. Vérifiez la console Firebase.");
        }
    }
});

// ----------------------------------------------------
// 2. RÉCEPTION DE MESSAGE (Lecture en Temps Réel)
// ----------------------------------------------------

function displayMessage(doc) {
    const data = doc.data();
    const messageEl = document.createElement('div');
    messageEl.classList.add('message');
    
    // Déterminer le style (sent/received). Pour simplifier, on traite tous les messages comme "received" ici.
    // Pour une vraie distinction, il faudrait stocker l'ID de l'utilisateur actuel.
    messageEl.classList.add('received'); 

    // Conversion du timestamp en format lisible (simple)
    const date = new Date(data.timestamp);
    const timeString = date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

    messageEl.innerHTML = `
        <div class="message-meta">${data.username} (${timeString})</div>
        <div class="message-text">${data.text}</div>
    `;

    messagesContainer.appendChild(messageEl);
}

// Configurer l'écouteur en temps réel
const q = window.query(
    window.collection(window.db, MESSAGE_COLLECTION), 
    window.orderBy('timestamp', 'asc') // Trier par heure d'envoi
);

// onSnapshot écoute les changements en temps réel
const unsubscribe = window.onSnapshot(q, (snapshot) => {
    snapshot.docChanges().forEach((change) => {
        if (change.type === "added") {
            displayMessage(change.doc);
        }
        // NOTE: On pourrait aussi gérer change.type === "modified" ou "removed" ici.
    });
    // S'assurer que le conteneur défile au dernier message
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
});

// Démarrer l'écouteur pour afficher les messages existants au chargement
// L'écouteur `onSnapshot` s'occupe de cela automatiquement.