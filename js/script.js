// =====================================================================
// Assessment page JavaScript
// Part 1: Multiple-Choice Quiz
// =====================================================================

// ===== QUIZ DATA (arrays) =====
// Each array has 10 items, one per question, in order.
// Arrays start counting at 0, so correctAnswers[0] is Question 1.

// The value of the correct radio button for each question
const correctAnswers = ["b", "c", "b", "c", "d", "a", "c", "b", "b", "d"];

// A short explanation shown under each question after the quiz is submitted
const explanations = [
    "Phishing is a fake email or text that pretends to be from a company you trust, so you'll click a link or share information.",
    "A passphrase of unrelated words is long and random. The others are short, common, or use tricks criminals already know.",
    "MFA adds a second check, like a code or your fingerprint, so a stolen password isn't enough to get into your account.",
    "Don't use the link. Go to the company's website or app yourself. Scammers use scary deadlines so you act before you think.",
    "Updates fix security flaws that criminals could use to get into your device. Turn on automatic updates.",
    "Your phone's data or a VPN keeps your connection private. Public Wi-Fi can be fake or watched by others.",
    "Ransomware locks your files and demands money to unlock them. It often gets in through phishing links and attachments.",
    "Pretending to be someone you trust to get information is social engineering. Never share an MFA code with anyone.",
    "HTTPS means your connection is encrypted. Scam sites can use HTTPS too, so always check the web address.",
    "A backup to the cloud or an external drive lets you get your files back if your device breaks or gets ransomware."
];

// The lesson to review for each question if the visitor gets it wrong
const lessons = [
    { topic: "Spot Phishing", page: "phishing.html" },
    { topic: "Create Strong Passwords", page: "passwords.html" },
    { topic: "Turn On MFA", page: "mfa.html" },
    { topic: "Urgent or Threatening Emails", page: "phishing.html" },
    { topic: "Software Updates", page: "resources.html#updates" },
    { topic: "Public Wi-Fi and VPNs", page: "resources.html#wifi" },
    { topic: "Ransomware", page: "resources.html#ransomware" },
    { topic: "Social Engineering", page: "resources.html#social-engineering" },
    { topic: "What HTTPS Means", page: "resources.html#https" },
    { topic: "Backing Up Your Files", page: "resources.html#backups" }
];

const totalQuestions = 10;

// Variable that keeps track of how many questions are correct
let quizScore = 0;


// ===== FUNCTION: checkQuiz =====
// Runs when the visitor clicks Submit Quiz.
function checkQuiz() {
    quizScore = 0;
    let unanswered = [];
    const quizMessage = document.getElementById("quiz-message");

    // Loop 1: find any questions that have no answer selected
    for (let i = 1; i <= totalQuestions; i++) {
        // Finds the checked radio button in this question's group (q1, q2...).
        // If nothing is checked, selected is null.
        const selected = document.querySelector('input[name="q' + i + '"]:checked');
        if (selected === null) {
            unanswered.push(i);
        }
    }

    // If any are unanswered, ask the visitor to finish and stop here (no score yet)
    if (unanswered.length > 0) {
        quizMessage.innerHTML = "Please answer every question before submitting. Unanswered: Question " +
            unanswered.join(", ") + ".";
        quizMessage.classList.remove("d-none");
        return;
    }
    quizMessage.classList.add("d-none");

    // Loop 2: check each answer and show feedback under the question
    let missedLessons = [];
    for (let i = 1; i <= totalQuestions; i++) {
        const selected = document.querySelector('input[name="q' + i + '"]:checked');
        const feedback = document.getElementById("feedback" + i);
        const card = document.getElementById("question" + i);
        const index = i - 1; // arrays start at 0

        // Clear the colors from any earlier submit
        feedback.classList.remove("d-none", "alert-success", "alert-danger");
        card.classList.remove("correct", "incorrect");

        if (selected.value === correctAnswers[index]) {
            // Correct: green message with explanation, add 1 to the score
            feedback.innerHTML = '<span aria-hidden="true">✓</span> <strong>Correct!</strong> ' + explanations[index];
            feedback.classList.add("alert-success");
            card.classList.add("correct");
            quizScore = quizScore + 1;
        } else {
            // Incorrect: red message with the right answer, score stays the same
            feedback.innerHTML = '<span aria-hidden="true">✗</span> <strong>Incorrect.</strong> The right answer is ' +
                correctAnswers[index].toUpperCase() + ". " + explanations[index];
            feedback.classList.add("alert-danger");
            card.classList.add("incorrect");
            missedLessons.push(lessons[index]);
        }
    }

    // Update the score on the page, then show the rating and the lessons to review
    document.getElementById("quiz-score").innerHTML = quizScore;
    showRating(quizScore);
    showMissedTopics(missedLessons);
}


// ===== FUNCTION: showRating =====
// Picks the rating that matches the quiz score and highlights its row in the Your Results table.
function showRating(score) {
    clearRatingHighlight();

    let rating = "";
    let rowId = "";

    if (score >= 9) {
        rating = "Cyber Guardian – Excellent! You know how to stay safe online.";
        rowId = "rating-high";
    } else if (score >= 6) {
        rating = "Cyber Aware – Good job! Review the topics you missed.";
        rowId = "rating-medium";
    } else {
        rating = "Needs Practice – Revisit the Hub lessons and try again.";
        rowId = "rating-low";
    }

    document.getElementById("quiz-rating").innerHTML = "Rating: " + rating;
    // table-primary is a Bootstrap class that colors the row blue
    document.getElementById(rowId).classList.add("table-primary");
}


// ===== FUNCTION: clearRatingHighlight =====
// Removes the highlight from every row in the Your Results table.
function clearRatingHighlight() {
    document.getElementById("rating-high").classList.remove("table-primary");
    document.getElementById("rating-medium").classList.remove("table-primary");
    document.getElementById("rating-low").classList.remove("table-primary");
}


// ===== FUNCTION: showMissedTopics =====
// Fills the Learn More box with links to the lessons for the questions the visitor got wrong.
function showMissedTopics(missedLessons) {
    const list = document.getElementById("missed-topics");

    if (missedLessons.length === 0) {
        list.innerHTML = "<li>You didn't miss any quiz topics. Great work!</li>";
        return;
    }

    let html = "";
    let pagesAdded = [];
    for (let i = 0; i < missedLessons.length; i++) {
        const lesson = missedLessons[i];
        // Two questions can point to the same page, so only add each page once
        if (!pagesAdded.includes(lesson.page)) {
            html = html + '<li>Review: <a href="' + lesson.page + '">' + lesson.topic + "</a></li>";
            pagesAdded.push(lesson.page);
        }
    }
    list.innerHTML = html;
}


// ===== FUNCTION: retakeAssessment =====
// Runs when the visitor clicks Retake Assessment. Clears everything and goes back to Question 1.
function retakeAssessment() {
    quizScore = 0;

    for (let i = 1; i <= totalQuestions; i++) {
        // Uncheck every radio button in this question
        const choices = document.querySelectorAll('input[name="q' + i + '"]');
        for (let j = 0; j < choices.length; j++) {
            choices[j].checked = false;
        }

        // Hide and empty the feedback, and remove the green/red stripe
        const feedback = document.getElementById("feedback" + i);
        feedback.innerHTML = "";
        feedback.classList.remove("alert-success", "alert-danger");
        feedback.classList.add("d-none");
        document.getElementById("question" + i).classList.remove("correct", "incorrect");
    }

    document.getElementById("quiz-score").innerHTML = "0";
    document.getElementById("quiz-rating").innerHTML = "";
    document.getElementById("quiz-message").classList.add("d-none");
    document.getElementById("missed-topics").innerHTML = "";
    clearRatingHighlight();

    // Scroll back to Question 1 and put the keyboard focus on its first answer
    document.getElementById("question1").scrollIntoView({ behavior: "smooth" });
    document.getElementById("q1a").focus({ preventScroll: true });
}


// ===== EVENT LISTENERS =====
// Connect each button to the function that should run when it's clicked.
document.getElementById("submit-quiz").addEventListener("click", checkQuiz);
document.getElementById("retake-btn").addEventListener("click", retakeAssessment);
