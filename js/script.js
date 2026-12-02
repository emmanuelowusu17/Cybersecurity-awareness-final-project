// =====================================================================
// Assessment page JavaScript
// US2: Assessment page interactivity (quiz scoring and phishing email detection)
// Part 1: Multiple-Choice Quiz
// Part 2: Spot the Phishing Email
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

    // Show the button that takes the visitor to Part 2
    document.getElementById("continue-btn").classList.remove("d-none");
}


// ===== FUNCTION: goToPart2 =====
// Runs when the visitor clicks Continue to Part 2. Scrolls down to the phishing email.
function goToPart2() {
    document.getElementById("part2").scrollIntoView({ behavior: "smooth" });
    // Move the keyboard focus to the Part 2 heading too
    document.getElementById("part2-heading").focus({ preventScroll: true });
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


// =====================================================================
// PART 2: SPOT THE PHISHING EMAIL
// =====================================================================

// The 7 red flags. Each name matches a data-flag="..." in the email's HTML.
const redFlags = ["sender", "greeting", "urgent", "spelling", "link", "info", "attachment"];

// The name shown in the checklist for each red flag
const flagNames = {
    sender: "Sender address",
    greeting: "Generic greeting",
    urgent: "Urgent language",
    spelling: "Spelling errors",
    link: "Fake link",
    info: "Asks for personal info",
    attachment: "Attachment"
};

// The explanation shown when a red flag is found (or missed)
const flagExplanations = {
    sender: "The address doesn't match the real company. \"bank-secure-alertz.co\" is not your bank's website, and \"alertz\" is misspelled.",
    greeting: "\"Dear Customer\" is a generic greeting. Your real bank would use your name.",
    urgent: "Urgent threats like \"URGENT\" and \"closed in 24 hours\" pressure you to act before you think.",
    spelling: "\"you're informations\" has spelling and grammar mistakes. Real companies check their messages carefully.",
    link: "The button says \"Verify Account Now,\" but its real web address is http://bank-secure-alertz.co.login-verify.net, not your bank's website.",
    info: "Real banks never ask for your password or full account number in an email.",
    attachment: "You weren't expecting this file. Zip attachments can hide harmful software like ransomware."
};

// Variable (array) that keeps track of the red flags the visitor has found
let foundFlags = [];


// ===== FUNCTION: checkFlag =====
// Runs when the visitor clicks any part of the email.
function checkFlag(event) {
    // event.currentTarget is the button that was clicked; dataset.flag reads its data-flag
    const flag = event.currentTarget.dataset.flag;
    const feedback = document.getElementById("phishing-feedback");
    feedback.classList.remove("d-none", "alert-warning", "alert-info", "alert-secondary");

    if (flag !== "safe") {
        // It's a red flag
        if (foundFlags.includes(flag)) {
            // Already found: don't count it again
            feedback.innerHTML = "You already found this one!";
            feedback.classList.add("alert-info");
        } else {
            // New red flag: highlight it, explain it, tick it, and add 1 to the counter
            foundFlags.push(flag);
            highlightFlag(flag, "flag-found");
            feedback.innerHTML = '<span aria-hidden="true">⚠</span> <strong>Red flag: ' + flagNames[flag] + ".</strong> " +
                flagExplanations[flag];
            feedback.classList.add("alert-warning");
            tickChecklist(flag);
            document.getElementById("flag-count").innerHTML = foundFlags.length;
        }
    } else {
        // It's a safe part of the email
        feedback.innerHTML = "This part is not a red flag. Look closer!";
        feedback.classList.add("alert-secondary");
    }
}


// ===== FUNCTION: highlightFlag =====
// Adds a highlight class to every part of the email that belongs to this red flag.
function highlightFlag(flag, className) {
    const parts = document.querySelectorAll('.email-part[data-flag="' + flag + '"]');
    for (let i = 0; i < parts.length; i++) {
        parts[i].classList.remove("flag-missed");
        parts[i].classList.add(className);
    }
}


// ===== FUNCTION: tickChecklist =====
// Changes ☐ to ☑ for a found red flag. The hidden "(found)" text is for screen readers.
function tickChecklist(flag) {
    const item = document.getElementById("check-" + flag);
    item.innerHTML = '<span aria-hidden="true">☑</span> ' + flagNames[flag] + ' <span class="visually-hidden">(found)</span>';
    item.classList.add("text-success", "fw-bold");
}


// ===== FUNCTION: checkPhishing =====
// Runs when the visitor clicks Check My Answers.
function checkPhishing() {
    const result = document.getElementById("phishing-result");
    result.classList.remove("d-none", "alert-success", "alert-warning");

    if (foundFlags.length === redFlags.length) {
        result.innerHTML = "<strong>7 / 7 – Great job! You spotted every red flag.</strong>";
        result.classList.add("alert-success");
    } else {
        // Show the score, then highlight and explain every red flag that was missed
        let html = "<strong>You found " + foundFlags.length + " / 7 red flags.</strong> Here's what you missed:<ul class=\"mb-0\">";
        for (let i = 0; i < redFlags.length; i++) {
            const flag = redFlags[i];
            if (!foundFlags.includes(flag)) {
                highlightFlag(flag, "flag-missed");
                html = html + "<li><strong>" + flagNames[flag] + ":</strong> " + flagExplanations[flag] + "</li>";
            }
        }
        html = html + "</ul>";
        result.innerHTML = html;
        result.classList.add("alert-warning");
    }
}


// ===== FUNCTION: resetPhishing =====
// Clears all highlights, ticks, feedback, and sets the counter back to 0 / 7.
function resetPhishing() {
    foundFlags = [];

    const parts = document.querySelectorAll(".email-part");
    for (let i = 0; i < parts.length; i++) {
        parts[i].classList.remove("flag-found", "flag-missed");
    }

    for (let i = 0; i < redFlags.length; i++) {
        const item = document.getElementById("check-" + redFlags[i]);
        item.innerHTML = '<span aria-hidden="true">☐</span> ' + flagNames[redFlags[i]];
        item.classList.remove("text-success", "fw-bold");
    }

    document.getElementById("flag-count").innerHTML = "0";
    const feedback = document.getElementById("phishing-feedback");
    const result = document.getElementById("phishing-result");
    feedback.innerHTML = "";
    result.innerHTML = "";
    feedback.classList.add("d-none");
    result.classList.add("d-none");
}


// ===== FUNCTION: retakeAssessment =====
// Runs when the visitor clicks Retake Assessment. Clears both parts and goes back to Question 1.
function retakeAssessment() {
    quizScore = 0;
    resetPhishing();
    document.getElementById("continue-btn").classList.add("d-none");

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
document.getElementById("continue-btn").addEventListener("click", goToPart2);
document.getElementById("check-phishing").addEventListener("click", checkPhishing);
document.getElementById("retake-btn").addEventListener("click", retakeAssessment);

// Every clickable part of the email gets the same listener, using a loop
const emailParts = document.querySelectorAll(".email-part");
for (let i = 0; i < emailParts.length; i++) {
    emailParts[i].addEventListener("click", checkFlag);
}
