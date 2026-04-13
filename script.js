const app = document.getElementById("app");
const music = document.getElementById("bgMusic");

const shayariList = [
"You are not just someone I love, you are the feeling I never want to lose, the comfort I never want to replace, and the happiness I never want to fade away.",
"I don’t just love you for who you are, I love you for how you make me feel—safe, understood, and truly alive.",
"Loving you isn’t just a feeling, it’s a part of who I am now. Without you, I wouldn’t be the same person.",
"I don’t need perfect moments, I just need you beside me to make every moment perfect.",
"Even after a long day, just talking to you makes everything feel okay again.",
"You are the reason my heart feels full and my mind feels at peace.",
"Being loved by you is the most beautiful feeling I have ever known.",
"No distance, no time can ever change what I feel for you.",
"You are my favorite notification and my happiest thought.",
"You are not just part of my life, you are the reason my life feels complete.",
"I love you sweetheart ❤️",
"Always yours 💖"
];

let index = 0;

// ❤️ Start Page
function showStart() {
    app.innerHTML = `
        <div class="container">
            <h2 id="text">Thank you my love for everything, taking care of me and I love you with my whole heart ❤️</h2>
            <button onclick="start()">Start</button>
        </div>
    `;
}

// ✍️ Typewriter Effect
function typeText(text, element, speed = 40) {
    element.innerHTML = "";
    let i = 0;
    let interval = setInterval(() => {
        element.innerHTML += text[i];
        i++;
        if (i >= text.length) clearInterval(interval);
    }, speed);
}

// 💌 Show Shayari
function showShayari() {
    app.innerHTML = `
        <div class="container">
            <h2 id="shayari"></h2>
            <button onclick="next()">Next</button>
        </div>
    `;

    typeText(shayariList[index], document.getElementById("shayari"));
}

// ➡️ Next
function next() {
    index++;
    if (index < shayariList.length) {
        showShayari();
    } else {
        app.innerHTML = `
            <div class="container">
                <h2>Forever Yours ❤️</h2>
            </div>
        `;
    }
}

// 🎬 Start
function start() {
    music.play();
    showShayari();
    createHearts();
}

// ❤️ Floating Hearts Generator
function createHearts() {
    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerText = "❤️";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = Math.random() * 20 + 10 + "px";
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 300);
}

showStart();