// Switches screens smoothly
function nextStage(current, next) {
    document.getElementById(`stage${current}`).classList.remove('active');
    document.getElementById(`stage${next}`).classList.add('active');
}

// Trivia Error Handler
function wrongAnswer(element, errorId) {
    const roasts = [
        "😾 Wow Churja... I am highly offended right now.",
        "🙀 Wrong! Did your beautiful singing voice distract your memory?",
        "❌ Denied! No Chinese food for you until you get this right."
    ];
    document.getElementById(errorId).innerText = roasts[Math.floor(Math.random() * roasts.length)];
}

function correctAnswer(current, next, errorId) {
    document.getElementById(errorId).innerText = "";
    nextStage(current, next);
}

// Stage 4: Momo Game Mechanics
let count = 0;
function feedMomo() {
    count++;
    const cat = document.getElementById('momoCat');
    const display = document.getElementById('momoCount');
    
    display.innerText = count;
    
    if (count === 1) cat.innerText = "😋";
    if (count === 3) cat.innerText = "😻";
    
    if (count >= 5) {
        alert("🥟 The Churja is completely full and happy! Level unlocked! ✨");
        nextStage(4, 5); // Transitions from Stage 4 to Stage 5
    }
}

// Stage 5: The Running "No" Button Hook
const noBtn = document.getElementById('noBtn');

function moveNoButton() {
    const maxWidth = 140; 
    const maxHeight = 160; 
    
    const randomX = Math.floor(Math.random() * maxWidth) - (maxWidth / 2);
    const randomY = Math.floor(Math.random() * maxHeight) - (maxHeight / 2) - 40;
    
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
}

noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); 
    moveNoButton();
});

function acceptProposal() {
    nextStage(5, 6);
    triggerVictoryConfetti();
}

// Final Confetti Fireworks Spray
function triggerVictoryConfetti() {
    let duration = 3 * 1000;
    let end = Date.now() + duration;

    (function frame() {
        window.confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 } });
        window.confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 } });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}
