// Définition des questions
const questions = [
    {
        question: "Quelle méthode JavaScript est utilisée pour itérer sur un tableau ?",
        answers: [
            { text: "Array.walk()", correct: false },
            { text: "Array.loop()", correct: false },
            { text: "Array.forEach()", correct: true },
            { text: "Array.cycle()", correct: false }
        ]
    },
    {
        question: "Quel opérateur renvoie 'true' si les deux opérandes sont égaux ET du même type ?",
        answers: [
            { text: "==", correct: false },
            { text: "===", correct: true },
            { text: "!=", correct: false },
            { text: "<>", correct: false }
        ]
    },
    {
        question: "Lequel n'est PAS un type de données primitif en JavaScript ?",
        answers: [
            { text: "Boolean", correct: false },
            { text: "String", correct: false },
            { text: "Array", correct: true }, // Array est un Object
            { text: "Number", correct: false }
        ]
    },
    {
        question: "Quel mot-clé est utilisé pour gérer une erreur dans une fonction asynchrone ?",
        answers: [
            { text: "try...catch", correct: true },
            { text: "if...error", correct: false },
            { text: "throw new Error", correct: false },
            { text: "async...fail", correct: false }
        ]
    }
];

// ----------------------------------------------------
// ÉLÉMENTS DU DOM ET VARIABLES D'ÉTAT
// ----------------------------------------------------
const questionElement = document.getElementById("question");
const answerButtonsElement = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");
const quizContainer = document.getElementById("quiz");
const resultsContainer = document.getElementById("results");
const finalScoreElement = document.getElementById("final-score");
const restartButton = document.getElementById("restart-btn");
const totalQuestionsElement = document.getElementById("total-questions");


let currentQuestionIndex = 0;
let score = 0;
let timerInterval;
const TIME_LIMIT = 10; // Temps par question

// ----------------------------------------------------
// LOGIQUE DE DÉMARRAGE ET DE MINUTERIE
// ----------------------------------------------------

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreElement.textContent = score;
    resultsContainer.classList.add('hide');
    quizContainer.classList.remove('hide');
    nextButton.classList.remove('hide');
    nextButton.textContent = "Question Suivante";
    
    showQuestion();
}

function startTimer() {
    let timeLeft = TIME_LIMIT;
    timerElement.textContent = timeLeft;
    
    // On efface l'intervalle précédent pour éviter les doubles exécutions
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    timerInterval = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            // Simuler la sélection pour passer à la question suivante
            handleNextButton(); 
        }
    }, 1000);
}

// ----------------------------------------------------
// LOGIQUE D'AFFICHAGE ET DE SÉLECTION
// ----------------------------------------------------

function showQuestion() {
    resetState();
    startTimer();
    
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.textContent = `${questionNo}. ${currentQuestion.question}`;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("btn");
        
        if (answer.correct) {
            // Stocke la réponse correcte directement sur l'élément bouton
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function resetState() {
    // Cache le bouton 'Suivant' et supprime les anciens boutons
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    clearInterval(timerInterval); // Arrête le temps

    // ... (votre code de vérification correct/incorrect)

    // ... (votre code de désactivation des boutons de réponse)

    // LIGNE À AJOUTER : Activer le bouton Suivant
    nextButton.disabled = false; 

    nextButton.classList.remove("hide");
    
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    // Désactiver tous les boutons de réponse après la sélection
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Révéler la réponse correcte
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
    });
    
    if (isCorrect) {
        score++;
        scoreElement.textContent = score;
        selectedBtn.classList.add("correct");
    } else {
        selectedBtn.classList.add("incorrect");
    }

    nextButton.classList.remove("hide"); // Afficher le bouton Suivant
}

// ----------------------------------------------------
// GESTION DE LA FIN DU JEU
// ----------------------------------------------------

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    clearInterval(timerInterval);
    quizContainer.classList.add('hide');
    resultsContainer.classList.remove('hide');
    
    finalScoreElement.textContent = score;
    totalQuestionsElement.textContent = questions.length;
}


// ----------------------------------------------------
// ÉCOUTEURS D'ÉVÉNEMENTS
// ----------------------------------------------------

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    }
});

restartButton.addEventListener("click", startQuiz);

// Démarrer le Quiz au chargement
startQuiz();