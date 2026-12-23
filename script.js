
const questions = [
    {
        question: "What is the capital of India?",
        options: ["Mumbai", "New Delhi", "Chennai", "Kolkata"],
        answer: 1,
        explanation: "New Delhi is the capital of India."
    },
    {
        question: "Which is the largest planet in our solar system?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: 2,
        explanation: "Jupiter is the largest planet in our solar system."
    },
    {
        question: "When did the Indian Constitution come into force?",
        options: ["15 August 1947", "26 January 1950", "2 October 1949", "26 November 1949"],
        answer: 1,
        explanation: "The Constitution came into force on 26 January 1950."
    },
    {
        question: "Which gas is essential for photosynthesis?",
        options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
        answer: 2,
        explanation: "Plants use carbon dioxide during photosynthesis."
    },
    {
        question: "What is the chemical formula of water?",
        options: ["CO2", "H2O", "O2", "NaCl"],
        answer: 1,
        explanation: "Water contains two hydrogen atoms and one oxygen atom."
    },
    {
        question: "Which is the longest river in India?",
        options: ["Yamuna", "Godavari", "Ganga", "Narmada"],
        answer: 2,
        explanation: "The Ganga is generally recognised as the longest river flowing within India."
    },
    {
        question: "Who is known as the Father of the Indian Constitution?",
        options: ["Mahatma Gandhi", "Jawaharlal Nehru", "B. R. Ambedkar", "Sardar Patel"],
        answer: 2,
        explanation: "Dr. B. R. Ambedkar chaired the Drafting Committee of the Constitution."
    },
    {
        question: "Which vitamin is produced in the human body through sunlight exposure?",
        options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
        answer: 3,
        explanation: "Sunlight helps the skin synthesise vitamin D."
    },
    {
        question: "What is the SI unit of force?",
        options: ["Joule", "Newton", "Watt", "Pascal"],
        answer: 1,
        explanation: "Newton (N) is the SI unit of force."
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Saturn", "Mars", "Mercury"],
        answer: 2,
        explanation: "Mars appears reddish because of iron oxide on its surface."
    }
];

const homeScreen = document.getElementById("homeScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const startBtn = document.getElementById("startBtn");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const timerElement = document.getElementById("timer");

let currentQuestion = 0;
let userAnswers = Array(questions.length).fill(null);
let timeLeft = 600;
let timerInterval = null;
let testSubmitted = false;

function startTest() {
    currentQuestion = 0;
    userAnswers = Array(questions.length).fill(null);
    timeLeft = 600;
    testSubmitted = false;

    homeScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    renderQuestion();
    updateTimer();

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimer();

        if (timeLeft <= 0) {
            submitTest(true);
        }
    }, 1000);
}

function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerElement.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    if (timeLeft <= 60) {
        timerElement.style.color = "#dc2626";
    } else {
        timerElement.style.color = "#c2410c";
    }
}

function renderQuestion() {
    const q = questions[currentQuestion];

    questionText.textContent = q.question;

    document.getElementById("questionCount").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    const progress = ((currentQuestion + 1) / questions.length) * 100;

    document.getElementById("progressBar").style.width = progress + "%";

    document.getElementById("progressPercent").textContent =
        Math.round(progress) + "%";

    optionsContainer.innerHTML = "";

    q.options.forEach((option, index) => {
        const label = document.createElement("label");
        label.className = "option";

        if (userAnswers[currentQuestion] === index) {
            label.classList.add("selected");
        }

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = index;
        radio.checked = userAnswers[currentQuestion] === index;

        const text = document.createElement("span");
        text.textContent =
            String.fromCharCode(65 + index) + ". " + option;

        label.appendChild(radio);
        label.appendChild(text);

        label.addEventListener("click", () => {
            userAnswers[currentQuestion] = index;
            renderQuestion();
        });

        optionsContainer.appendChild(label);
    });

    document.getElementById("prevBtn").disabled =
        currentQuestion === 0;

    document.getElementById("nextBtn").textContent =
        currentQuestion === questions.length - 1
            ? "Finish →"
            : "Next →";

    renderPalette();
}

function renderPalette() {
    const palette = document.getElementById("palette");
    palette.innerHTML = "";

    questions.forEach((q, index) => {
        const button = document.createElement("button");

        button.textContent = index + 1;
        button.className = "palette-btn";

        if (userAnswers[index] !== null) {
            button.classList.add("answered");
        }

        if (index === currentQuestion) {
            button.classList.add("current");
        }

        button.addEventListener("click", () => {
            currentQuestion = index;
            renderQuestion();
        });

        palette.appendChild(button);
    });
}

document.getElementById("prevBtn").addEventListener("click", () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
    }
});

document.getElementById("nextBtn").addEventListener("click", () => {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        renderQuestion();
    } else {
        submitTest(false);
    }
});

function submitTest(autoSubmit) {
    if (testSubmitted) return;

    if (!autoSubmit) {
        const unanswered = userAnswers.filter(
            answer => answer === null
        ).length;

        const message = unanswered > 0
            ? `You have ${unanswered} unanswered questions. Submit anyway?`
            : "Are you sure you want to submit your test?";

        if (!confirm(message)) return;
    }

    testSubmitted = true;
    clearInterval(timerInterval);

    showResult();
}

function showResult() {
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    questions.forEach((q, index) => {
        if (userAnswers[index] === null) {
            skipped++;
        } else if (userAnswers[index] === q.answer) {
            correct++;
        } else {
            wrong++;
        }
    });

    const score = (correct * 2) - (wrong * 0.5);
    const percentage = (score / 20) * 100;

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    document.getElementById("score").textContent =
        score.toFixed(2).replace(/\.00$/, "");

    document.getElementById("percentage").textContent =
        percentage.toFixed(1) + "% Score";

    document.getElementById("correctCount").textContent = correct;
    document.getElementById("wrongCount").textContent = wrong;
    document.getElementById("skippedCount").textContent = skipped;

    let message = "Keep Practising!";

    if (percentage >= 80) {
        message = "Excellent Performance! 🏆";
    } else if (percentage >= 60) {
        message = "Very Good! Keep it up!";
    } else if (percentage >= 40) {
        message = "Good Effort! Practise More!";
    }

    document.getElementById("resultMessage").textContent = message;

    document.getElementById("reviewContainer").classList.add("hidden");
    document.getElementById("reviewBtn").textContent = "Review Answers";
}

function showReview() {
    const reviewContainer = document.getElementById("reviewContainer");
    const reviewList = document.getElementById("reviewList");

    reviewList.innerHTML = "";

    questions.forEach((q, index) => {
        const item = document.createElement("div");
        item.className = "review-item";

        const heading = document.createElement("h4");
        heading.textContent = `${index + 1}. ${q.question}`;

        const yourAnswer = document.createElement("p");

        const correctAnswer = document.createElement("p");
        correctAnswer.className = "review-correct";

        correctAnswer.textContent =
            "Correct Answer: " + q.options[q.answer];

        if (userAnswers[index] === null) {
            yourAnswer.textContent = "Your Answer: Not Attempted";
            yourAnswer.className = "review-wrong";
        } else if (userAnswers[index] === q.answer) {
            yourAnswer.textContent =
                "Your Answer: " + q.options[userAnswers[index]] + " ✓";
            yourAnswer.className = "review-correct";
        } else {
            yourAnswer.textContent =
                "Your Answer: " + q.options[userAnswers[index]] + " ✗";
            yourAnswer.className = "review-wrong";
        }

        const explanation = document.createElement("p");
        explanation.textContent = "Explanation: " + q.explanation;

        item.appendChild(heading);
        item.appendChild(yourAnswer);
        item.appendChild(correctAnswer);
        item.appendChild(explanation);

        reviewList.appendChild(item);
    });

    reviewContainer.classList.toggle("hidden");

    document.getElementById("reviewBtn").textContent =
        reviewContainer.classList.contains("hidden")
            ? "Review Answers"
            : "Hide Review";
}

startBtn.addEventListener("click", startTest);

document.getElementById("submitBtn").addEventListener("click", () => {
    submitTest(false);
});

document.getElementById("reviewBtn").addEventListener("click", showReview);

document.getElementById("restartBtn").addEventListener("click", startTest);
