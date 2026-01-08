const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// Fonction pour ajouter une tâche
function addTask(){
    if(inputBox.value === ''){
        alert("Vous devez écrire quelque chose !");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        
        // Création de la croix de suppression
        let span = document.createElement("span");
        span.innerHTML = "\u00d7"; // Code unicode pour une croix "x"
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData(); // On sauvegarde à chaque ajout
}

// Gestion du clic (Cocher ou Supprimer)
listContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData(); // On sauvegarde le changement d'état
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData(); // On sauvegarde la suppression
    }
}, false);

// Fonction pour sauvegarder dans le navigateur
function saveData(){
    // On stocke tout le HTML de la liste dans une variable nommée "data"
    localStorage.setItem("data", listContainer.innerHTML);
}

// Fonction pour récupérer les données quand on ouvre le site
function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}

// On lance l'affichage au démarrage
showTask();