const passwordDisplay = document.getElementById("password-display");
const copyBtn = document.getElementById("copy-btn");
const lengthSlider = document.getElementById("length-slider");
const lengthVal = document.getElementById("length-val");
const genBtn = document.getElementById("gen-btn");

// Définition des caractères possibles
const characters = {
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    numbers: "0123456789",
    symbols: "^!$%&|[](){}:;.,*+-#@<>~"
};

// Mise à jour de l'affichage de la longueur quand on bouge le curseur
lengthSlider.addEventListener("input", () => {
    lengthVal.innerText = lengthSlider.value;
});

function generatePassword() {
    let staticPassword = "";
    let randomPassword = "";
    let passLength = lengthSlider.value;
    let excludeDuplicate = false; // Optionnel : on pourrait ajouter une option pour ça

    // On regarde quelles cases sont cochées
    const options = document.querySelectorAll(".option input");

    options.forEach(option => {
        if(option.checked) {
            // Si coché, on ajoute les caractères correspondants à notre "poche" de caractères
            staticPassword += characters[option.id];
        }
    });

    if(staticPassword === "") {
        alert("Veuillez sélectionner au moins une option !");
        return;
    }

    // La boucle magique : on tire au hasard X fois
    for (let i = 0; i < passLength; i++) {
        let randomChar = staticPassword[Math.floor(Math.random() * staticPassword.length)];
        randomPassword += randomChar;
    }

    passwordDisplay.value = randomPassword;
}

// Fonction pour copier le mot de passe
function copyPassword() {
    if(passwordDisplay.value === "") return;
    
    // Utilisation de l'API moderne du presse-papier
    navigator.clipboard.writeText(passwordDisplay.value);
    
    // Petit effet visuel pour dire "Copié !"
    copyBtn.innerText = "check"; // Change l'icône en "V"
    copyBtn.style.color = "#4285F4";
    
    setTimeout(() => {
        copyBtn.innerText = "copy_all"; // Remet l'icône normale après 1.5s
        copyBtn.style.color = "#707070";
    }, 1500);
}

// Écouteurs d'événements
genBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyPassword);








