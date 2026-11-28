# Stay Safe Online: Cybersecurity Awareness Hub

An educational website that helps students, everyday internet users, and people new to cybersecurity recognize common online threats and learn how to use the internet safely. Visitors learn about phishing, strong passwords, and multi-factor authentication (MFA), then test what they learned with an interactive assessment.

**Live site:** https://emmanuelowusu17.github.io/Cybersecurity-awareness-final-project/

## Problem Statement

Students, everyday internet users, and people unfamiliar with cybersecurity threats need a platform to learn how to use the internet safely, because many people do not recognize phishing emails, suspicious links, or other cybersecurity threats.

## Pages

| Page | What it covers |
|---|---|
| **Home** (`index.html`) | Why cybersecurity matters, an FBI phishing loss statistic, links to each lesson, safety recommendations |
| **Phishing** (`phishing.html`) | Warning signs, a labeled sample phishing email, what to do if you clicked, where to report |
| **Passwords** (`passwords.html`) | Rules for strong passwords, weak vs. strong examples, passphrases, password managers, NIST myths vs. facts |
| **MFA** (`mfa.html`) | Types of MFA, how it stops criminals, methods ranked from strongest to weakest, how to turn it on |
| **Resources** (`resources.html`) | Safety checklist, short lessons on updates, Wi-Fi, ransomware, social engineering, HTTPS and backups, where to report scams, sources |
| **Assessment** (`assessment.html`) | Interactive quiz and phishing email activity (see below) |

## Interactive Assessment (JavaScript)

**Part 1: Multiple-Choice Quiz**
- 10 questions with four answer choices each, covering phishing, passwords, MFA, urgent emails, software updates, Wi-Fi and VPNs, ransomware, social engineering, HTTPS, and backups.
- After **Submit Quiz**, each question shows ✓ Correct or ✗ Incorrect with an explanation, plus a score out of 10.
- A rating is shown and highlighted in the results table: **Cyber Guardian** (9–10), **Cyber Aware** (6–8), or **Needs Practice** (0–5).
- Links to the lessons for any missed topics appear in the Learn More box.

**Part 2: Spot the Phishing Email**
- Visitors click the parts of a sample email they think are suspicious.
- Each red flag found is highlighted, explained, and ticked off in a checklist with a **Red Flags Found: __ / 7** counter.
- **Check My Answers** shows the score out of 7 and highlights any missed red flags with explanations.

**Retake Assessment** clears both parts and starts again at Question 1.

**JavaScript concepts used:** functions, event handling (`addEventListener`), conditional statements (`if / else`), DOM manipulation (`classList`, `innerHTML`), radio buttons (`:checked`), arrays, and loops.

## Technologies

- HTML5 and CSS3
- [Bootstrap 5.3](https://getbootstrap.com/) for the responsive layout, navbar, cards, and accordion
- JavaScript for the assessment (`js/script.js`)
- jQuery to load the shared navigation bar (`nav.html`) into every page

## Accessibility and Responsive Design

- Responsive layout with the Bootstrap grid: content stacks into one column on phones, and the navbar collapses into a menu button.
- Images have alt text; decorative emoji are hidden from screen readers with `aria-hidden`.
- Quiz questions use `<fieldset>` and `<legend>`, and every answer has a `<label>`.
- Every clickable part of the phishing email is a real `<button>`, so the activity works with a keyboard (Tab + Enter).
- Feedback and scores use `aria-live` so screen readers announce changes.
- Pages were checked with the [WAVE accessibility tool](https://wave.webaim.org/).

## Project Structure

```
├── index.html          Home page
├── phishing.html       Phishing lesson
├── passwords.html      Passwords lesson
├── mfa.html            MFA lesson
├── resources.html      Resources, checklist, and sources
├── assessment.html     Interactive quiz and phishing activity
├── nav.html            Shared navigation bar
├── css/style.css       Site styles
├── js/script.js        Assessment JavaScript
└── images/             Image files
```

## How to Run Locally

The shared navbar is loaded with jQuery, so the site needs a web server. Opening a file by double-clicking it will not show the navbar.

1. Clone the repository.
2. Open the folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**.

## Sources

- CISA: [Secure Our World](https://www.cisa.gov/secure-our-world)
- FTC: [How to Recognize and Avoid Phishing Scams](https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams)
- NIST: [Digital Identity Guidelines (SP 800-63-4)](https://pages.nist.gov/800-63-4/)
- FBI IC3: [2025 Internet Crime Report](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf)
- CISA: [#StopRansomware](https://www.cisa.gov/stopransomware)
- FTC: [Are Public Wi-Fi Networks Safe?](https://consumer.ftc.gov/articles/are-public-wi-fi-networks-safe-what-you-need-know)
- W3Schools JavaScript tutorials, used for learning the JavaScript concepts

The sample phishing emails on this site are made up for learning. They do not represent real companies.
