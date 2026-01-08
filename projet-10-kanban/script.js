const columns = document.querySelectorAll('.items'); 
let draggedItem = null; 

// ----------------------------------------------------
// NOUVELLES FONCTIONS CRUD
// ----------------------------------------------------

// Fonction pour SUPPRIMER une tâche
function deleteTask(button) {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette tâche ?")) {
        const item = button.closest('.item');
        item.remove();
    }
}

// Fonction pour MODIFIER une tâche (double-clic)
function handleEdit(e) {
    // Vérifie que l'élément cliqué est bien la carte, et non le bouton 'x'
    if (e.target.classList.contains('item')) {
        const currentText = e.target.querySelector('span').textContent;
        const newText = prompt("Modifier la tâche :", currentText);
        
        if (newText && newText.trim() !== "") {
            e.target.querySelector('span').textContent = newText.trim();
        }
    }
}

// ----------------------------------------------------
// GESTION DES LISTENERS
// ----------------------------------------------------

// Fonction qui ajoute TOUS les écouteurs (Drag, Edit) à un élément
function setupItemListeners(item) {
    // 1. Listeners Drag & Drop
    item.addEventListener('dragstart', (e) => {
        draggedItem = e.target;
        setTimeout(() => {
            e.target.classList.add('dragging');
        }, 0);
    });

    item.addEventListener('dragend', (e) => {
        e.target.classList.remove('dragging');
        draggedItem = null;
    });

    // 2. Listener Edit (Double-clic)
    item.addEventListener('dblclick', handleEdit);
    
    // 3. Listener Delete (pour les boutons déjà existants au chargement)
    const deleteBtn = item.querySelector('.delete-btn');
    if (deleteBtn) {
        deleteBtn.onclick = () => deleteTask(deleteBtn);
    }
}


// ----------------------------------------------------
// 4. MISE À JOUR : FONCTION D'AJOUT DE NOUVELLE CARTE
// ----------------------------------------------------

function addItem(containerId) {
    const text = prompt("Entrez le nom de la nouvelle tâche :");
    
    if (text && text.trim() !== "") {
        const newItem = document.createElement('div');
        newItem.classList.add('item');
        newItem.setAttribute('draggable', 'true');
        
        // Ajout du contenu et du bouton de suppression dans le HTML interne
        newItem.innerHTML = `
            <span>${text.trim()}</span>
            <button class="delete-btn">x</button>
        `;
        
        // APPLICATON DE TOUS LES ÉCOUTEURS (Drag, Edit, Delete)
        setupItemListeners(newItem); 

        document.getElementById(containerId).appendChild(newItem);
    }
}


// ----------------------------------------------------
// 5. Initialisation des cartes existantes (au chargement de la page)
// ----------------------------------------------------

// On modifie l'HTML initial pour inclure le span et le bouton dans les 3 cartes
document.querySelectorAll('.item').forEach(item => {
    const textContent = item.textContent.trim();
    item.innerHTML = `
        <span>${textContent}</span>
        <button class="delete-btn">x</button>
    `;
    setupItemListeners(item);
});

// ----------------------------------------------------
// 6. GESTION DES CONTENEURS (DROP) - (Code existant inchangé)
// ----------------------------------------------------

columns.forEach(container => {
    container.addEventListener('dragover', (e) => {
        e.preventDefault(); 
        container.classList.add('over');
    });

    container.addEventListener('dragleave', () => {
        container.classList.remove('over');
    });

    container.addEventListener('drop', (e) => {
        e.preventDefault();
        container.classList.remove('over');

        if (draggedItem) {
            container.appendChild(draggedItem);
        }
    });
});