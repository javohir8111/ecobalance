// LocalStorage ma'lumotlari
const userData = {
    trees: parseInt(localStorage.getItem('trees')) || 0,
    co2Saved: parseInt(localStorage.getItem('co2Saved')) || 0,
    wasteRecycled: parseInt(localStorage.getItem('wasteRecycled')) || 0,
    score: parseInt(localStorage.getItem('score')) || 1250
};

// Sahifa yuklanganda statistikani yangilash
document.addEventListener('DOMContentLoaded', () => {
    updateStats();
    animateNumbers();
});

function updateStats() {
    const treesEl = document.getElementById('totalTrees');
    const co2El = document.getElementById('co2Saved');
    const wasteEl = document.getElementById('wasteRecycled');

    if (treesEl) treesEl.textContent = userData.trees;
    if (co2El) co2El.textContent = userData.co2Saved + ' kg';
    if (wasteEl) wasteEl.textContent = userData.wasteRecycled + '%';
}

function animateNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 50;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target + (stat.textContent.includes('kg') ? ' kg' : stat.textContent.includes('%') ? '%' : '');
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current);
            }
        }, 20);
    });
}

// Eco Tip
const ecoTips = [
    "🌱 Har kuni 1 litr suv tejasangiz, yiliga 365 litr tejaysiz!",
    "♻️ Plastik shishani qayta ishlash 75% energiya tejaydi",
    "🚶 1 km piyoda yursangiz, 200g CO₂ kamayadi",
    "💡 LED lampochka oddiy lampadan 80% kam energiya sarflaydi",
    "🌳 Bitta daraxt yiliga 22 kg CO₂ ni yutadi"
];

function showEcoTip() {
    const randomTip = ecoTips[Math.floor(Math.random() * ecoTips.length)];
    alert(randomTip);
}

// Yangi daraxt qo'shish
function addTree(plantName, co2Absorption) {
    userData.trees++;
    userData.co2Saved += co2Absorption;
    userData.score += 50;

    localStorage.setItem('trees', userData.trees);
    localStorage.setItem('co2Saved', userData.co2Saved);
    localStorage.setItem('score', userData.score);

    updateStats();
}