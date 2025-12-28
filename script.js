function calculateStress() {
    let score = 0;
    const form = document.getElementById("stressForm");
    const data = new FormData(form);

    for (let value of data.values()) {
        score += parseInt(value);
    }

    let resultText = "";
    let adviceText = "";

    if (score <= 7) {
        resultText = "Low Stress Level";
        adviceText = "You appear to be managing stress well. Continue maintaining a healthy study-life balance.";
    } else if (score <= 11) {
        resultText = "Moderate Stress Level";
        adviceText = "You may benefit from relaxation techniques and support resources.";
    } else {
        resultText = "High Stress Level";
        adviceText = "We recommend seeking guidance through counseling or support services.";
    }

    document.getElementById("result").innerText = resultText;
    document.getElementById("advice").innerText = adviceText;
}

function submitRequest(event) {
    event.preventDefault();
    document.getElementById("confirmation").innerText =
        "Your request has been securely submitted. A support representative will reach out soon.";
}
function updateMood() {
    const value = document.getElementById("moodSlider").value;
    const moodText = document.getElementById("moodText");

    if (value == 1) moodText.innerText = "😞 Feeling Very Low";
    else if (value == 2) moodText.innerText = "😕 Feeling Low";
    else if (value == 3) moodText.innerText = "🙂 Feeling Okay";
    else if (value == 4) moodText.innerText = "😊 Feeling Good";
    else moodText.innerText = "😁 Feeling Great";
}
const quotes = [
    "Your mental health is just as important as your grades.",
    "It’s okay to slow down. You’re doing your best.",
    "Progress matters more than perfection.",
    "Asking for help is a sign of strength.",
    "You are not alone in this journey."
];

window.addEventListener("load", () => {
    const quoteBox = document.getElementById("quoteText");
    if (quoteBox) {
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        quoteBox.innerText = randomQuote;
    }
});
let breathing = false;

function startBreathing() {
    if (breathing) return;
    breathing = true;

    const circle = document.getElementById("breathingCircle");
    let inhale = true;

    setInterval(() => {
        if (inhale) {
            circle.style.transform = "scale(1.4)";
            circle.innerText = "Breathe In";
        } else {
            circle.style.transform = "scale(1)";
            circle.innerText = "Breathe Out";
        }
        inhale = !inhale;
    }, 4000);
}
