// LocalStorage ma'lumotlari
let wasteData = {
    history: JSON.parse(localStorage.getItem('wasteHistory')) || [],
    weeklyProgress: parseInt(localStorage.getItem('weeklyProgress')) || 50,
    daysActive: parseInt(localStorage.getItem('daysActive')) || 5,
    currentStreak: parseInt(localStorage.getItem('currentStreak')) || 12,
    totalPoints: parseInt(localStorage.getItem('score')) || 1250,
    availableCoupons: parseInt(localStorage.getItem('coupons')) || 3
};

// Chiqindi turlari
const wasteTypes = {
    plastic: { name: 'Plastik', icon: '🥤', color: '#3498db', points: 10 },
    paper: { name: 'Qog\'oz', icon: '📄', color: '#e67e22', points: 8 },
    glass: { name: 'Shisha', icon: '🍾', color: '#2ecc71', points: 12 },
    metal: { name: 'Metall', icon: '🥫', color: '#95a5a6', points: 15 },
    organic: { name: 'Organik', icon: '🍎', color: '#27ae60', points: 5 },
    electronics: { name: 'Elektronika', icon: '📱', color: '#9b59b6', points: 25 }
};

// Mahallalar ma'lumotlari (demo)
const neighborhoods = [
    { name: 'Chilonzor', members: 1250, score: 45820, change: '+15%' },
    { name: 'Yunusobod', members: 980, score: 42150, change: '+12%' },
    { name: 'Mirzo Ulug\'bek', members: 1100, score: 38900, change: '+8%' },
    { name: 'Yakkasaroy', members: 850, score: 35200, change: '+5%' },
    { name: 'Sergeli', members: 920, score: 32100, change: '+3%' }
];

// Mukofotlar
const rewards = [{
        id: 1,
        title: 'EcoShop',
        desc: '20% chegirma ekologik mahsulotlarga',
        cost: 500,
        logo: '🛒',
        unlocked: true
    },
    {
        id: 2,
        title: 'Green Cafe',
        desc: 'Bepul kofe har 5-ta sotib olgandan so\'ng',
        cost: 300,
        logo: '☕',
        unlocked: true
    },
    {
        id: 3,
        title: 'BioCar Wash',
        desc: '15% chegirma ekologik avtomoyka',
        cost: 800,
        logo: '🚗',
        unlocked: true
    },
    {
        id: 4,
        title: 'Solar Energy',
        desc: 'Quyosh panellari o\'rnatishda 10% chegirma',
        cost: 2000,
        logo: '☀️',
        unlocked: false
    }
];

// Sahifa yuklanganda
document.addEventListener('DOMContentLoaded', () => {
    updateWeeklyProgress();
    loadHistory();
    loadRanking('daily');
    loadRewards();
});

// Haftalik progressni yangilash
function updateWeeklyProgress() {
    const percentage = wasteData.weeklyProgress;
    const circumference = 2 * Math.PI * 80; // r=80
    const offset = circumference - (percentage / 100) * circumference;

    document.getElementById('weeklyProgress').style.strokeDashoffset = offset;
    document.getElementById('weeklyPercentage').textContent = percentage + '%';
    document.getElementById('daysActive').textContent = wasteData.daysActive;
    document.getElementById('currentStreak').textContent = wasteData.currentStreak;
    document.getElementById('totalPoints').textContent = wasteData.totalPoints.toLocaleString();
    document.getElementById('availableCoupons').textContent = wasteData.availableCoupons;
}

// Tarixni yuklash
function loadHistory() {
    const historyList = document.getElementById('historyList');

    if (wasteData.history.length === 0) {
        // Demo ma'lumotlar
        wasteData.history = [{
                type: 'plastic',
                amount: '3 dona',
                date: new Date().toISOString(),
                points: 30
            },
            {
                type: 'paper',
                amount: '1 kg',
                date: new Date(Date.now() - 86400000).toISOString(),
                points: 8
            },
            {
                type: 'glass',
                amount: '2 dona',
                date: new Date(Date.now() - 172800000).toISOString(),
                points: 24
            }
        ];
    }

    historyList.innerHTML = wasteData.history.slice(0, 5).map(item => {
        const waste = wasteTypes[item.type];
        const date = new Date(item.date);
        const timeAgo = getTimeAgo(date);

        return `
            <div class="history-item">
                <div class="history-icon" style="background: ${waste.color}20;">
                    ${waste.icon}
                </div>
                <div class="history-info">
                    <div class="history-title">${waste.name}</div>
                    <div class="history-meta">${item.amount} • ${timeAgo}</div>
                </div>
                <div class="history-score">+${item.points}</div>
            </div>
        `;
    }).join('');
}

// Reytingni yuklash
function loadRanking(period) {
    const rankingList = document.getElementById('rankingList');

    rankingList.innerHTML = neighborhoods.map((hood, index) => {
        const position = index + 1;
        let posClass = '';
        if (position === 1) posClass = 'gold';
        else if (position === 2) posClass = 'silver';
        else if (position === 3) posClass = 'bronze';

        return `
            <div class="ranking-item ${position <= 3 ? 'top-3' : ''}">
                <div class="ranking-position ${posClass}">
                    ${position <= 3 ? ['🥇', '🥈', '🥉'][position - 1] : position}
                </div>
                <div class="ranking-info">
                    <div class="ranking-name">${hood.name}</div>
                    <div class="ranking-members">${hood.members.toLocaleString()} ishtirokchi</div>
                </div>
                <div class="ranking-score">
                    <span class="score-value">${hood.score.toLocaleString()}</span>
                    <span class="score-label">${hood.change}</span>
                </div>
            </div>
        `;
    }).join('');
}

// Mukofotlarni yuklash
function loadRewards() {
    const rewardsList = document.getElementById('rewardsList');

    rewardsList.innerHTML = rewards.map(reward => {
                const locked = !reward.unlocked || wasteData.totalPoints < reward.cost;
                return `
            <div class="reward-card ${locked ? 'locked' : ''}" 
                 onclick="${!locked ? `claimReward(${reward.id})` : ''}">
                <div class="reward-logo">${reward.logo}</div>
                <div class="reward-title">${reward.title}</div>
                <div class="reward-desc">${reward.desc}</div>
                <div class="reward-cost">
                    ${locked && wasteData.totalPoints < reward.cost ? '🔒 ' : ''}
                    ${reward.cost} ball
                </div>
            </div>
        `;
    }).join('');
}

// Mukofotni olish
function claimReward(rewardId) {
    const reward = rewards.find(r => r.id === rewardId);
    
    if (confirm(`${reward.title} chegirmasini ishlatishni xohlaysizmi? (${reward.cost} ball)`)) {
        wasteData.totalPoints -= reward.cost;
        wasteData.availableCoupons++;
        
        localStorage.setItem('score', wasteData.totalPoints);
        localStorage.setItem('coupons', wasteData.availableCoupons);
        
        alert('✅ Mukofot muvaffaqiyatli olindi! "Mening kuponlarim" bo\'limida ko\'rishingiz mumkin.');
        updateWeeklyProgress();
        loadRewards();
    }
}

// Reytingni o'zgartirish
function showRanking(period) {
    // Toggle buttonlarni yangilash
    document.querySelectorAll('.toggle-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    loadRanking(period);
}

// Vaqtni hisoblash
function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    
    if (seconds < 60) return 'Hozirgina';
    if (seconds < 3600) return Math.floor(seconds / 60) + ' daqiqa oldin';
    if (seconds < 86400) return Math.floor(seconds / 3600) + ' soat oldin';
    if (seconds < 604800) return Math.floor(seconds / 86400) + ' kun oldin';
    return date.toLocaleDateString('uz-UZ');
}

// Voice Input Modal
function showVoiceInput() {
    document.getElementById('voiceModal').style.display = 'block';
}

function closeVoiceModal() {
    document.getElementById('voiceModal').style.display = 'none';
    stopVoiceRecognition();
}

// Voice Recognition
let recognition;
let isRecording = false;

function startVoiceRecognition() {
    const btn = document.getElementById('startVoiceBtn');
    const result = document.getElementById('voiceResult');
    
    if (!isRecording) {
        // Web Speech API
        if ('webkitSpeechRecognition' in window) {
            recognition = new webkitSpeechRecognition();
            recognition.lang = 'uz-UZ';
            recognition.continuous = false;
            recognition.interimResults = false;
            
            recognition.onstart = () => {
                isRecording = true;
                btn.textContent = '⏸️ To\'xtatish';
                btn.classList.add('recording');
                result.classList.add('active');
                result.innerHTML = '<p style="color: var(--primary);">🎤 Eshitilmoqda...</p>';
            };
            
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                result.innerHTML = `<p><strong>Siz aytdingiz:</strong> "${transcript}"</p>`;
                processVoiceInput(transcript);
            };
            
            recognition.onerror = (event) => {
                result.innerHTML = `<p style="color: var(--danger);">⚠️ Xato: ${event.error}</p>`;
                stopVoiceRecognition();
            };
            
            recognition.onend = () => {
                stopVoiceRecognition();
            };
            
            recognition.start();
        } else {
            alert('Ovozli kirish bu brauzerda qo\'llab-quvvatlanmaydi. Chrome yoki Edge dan foydalaning.');
        }
    } else {
        stopVoiceRecognition();
    }
}

function stopVoiceRecognition() {
    if (recognition) {
        recognition.stop();
    }
    isRecording = false;
    const btn = document.getElementById('startVoiceBtn');
    btn.textContent = '🎙️ Boshlash';
    btn.classList.remove('recording');
}

function processVoiceInput(text) {
    // Oddiy parsing (real loyihada NLP kerak bo'ladi)
    let totalPoints = 0;
    const entries = [];
    
    // Plastik
    const plasticMatch = text.match(/(\d+)\s*(ta|dona)?\s*plastik/i);
    if (plasticMatch) {
        const count = parseInt(plasticMatch[1]);
        totalPoints += count * wasteTypes.plastic.points;
        entries.push({ type: 'plastic', amount: `${count} dona`, points: count * wasteTypes.plastic.points });
    }
    
    // Qog'oz
    const paperMatch = text.match(/(\d+)\s*(kg|kilo)?\s*qog'oz/i);
    if (paperMatch) {
        const weight = parseInt(paperMatch[1]);
        totalPoints += weight * wasteTypes.paper.points;
        entries.push({ type: 'paper', amount: `${weight} kg`, points: weight * wasteTypes.paper.points });
    }
    
    // Shisha
    const glassMatch = text.match(/(\d+)\s*(ta|dona)?\s*shisha/i);
    if (glassMatch) {
        const count = parseInt(glassMatch[1]);
        totalPoints += count * wasteTypes.glass.points;
        entries.push({ type: 'glass', amount: `${count} dona`, points: count * wasteTypes.glass.points });
    }
    
    if (entries.length > 0) {
        // Ma'lumotlarni saqlash
        entries.forEach(entry => {
            wasteData.history.unshift({
                ...entry,
                date: new Date().toISOString()
            });
        });
        
        wasteData.totalPoints += totalPoints;
        wasteData.weeklyProgress = Math.min(100, wasteData.weeklyProgress + 5);
        
        localStorage.setItem('wasteHistory', JSON.stringify(wasteData.history));
        localStorage.setItem('score', wasteData.totalPoints);
        localStorage.setItem('weeklyProgress', wasteData.weeklyProgress);
        
        const result = document.getElementById('voiceResult');
        result.innerHTML = `
            <p style="color: var(--primary); font-weight: bold;">✅ Muvaffaqiyatli saqlandi!</p>
            <p>Jami ball: +${totalPoints}</p>
            <button onclick="closeVoiceModal(); location.reload();" 
                    style="margin-top: 1rem; padding: 0.5rem 1rem; background: var(--primary); 
                           color: white; border: none; border-radius: 20px; cursor: pointer;">
                Tayyor
            </button>
        `;
    } else {
        const result = document.getElementById('voiceResult');
        result.innerHTML = `
            <p style="color: var(--danger);">⚠️ Chiqindi aniqlanmadi. Qaytadan urinib ko'ring.</p>
            <p style="font-size: 0.85rem; margin-top: 0.5rem;">Misol: "3 ta plastik shisha, 1 kg qog'oz"</p>
        `;
    }
}

// Chiqindi qo'llanmasini ko'rsatish
function showWasteGuide() {
    alert(`♻️ CHIQINDILARNI SARALASH QO'LLANMASI

🥤 PLASTIK (Ko'k konteyner):
- Plastik shishalar
- Plastik idishlar
- Paketlar
- Shlangi va quvurlar

📄 QOG'OZ (Sariq konteyner):
- Gazeta, jurnal
- Karton qutular
- Ofis qog'ozlari
- Kitoblar

🍾 SHISHA (Yashil konteyner):
- Shisha shishalar
- Banotka idishlari
- Oyna parchalari

🥫 METALL (Kulrang konteyner):
- Alyuminiy qutilar
- Metall idishlar
- Temir parchalari

🍎 ORGANIK (Jigarrang konteyner):
- Oziq-ovqat qoldiqlari
- Meva-sabzavot po'choqlari
- Daraxt barglari

📱 ELEKTRONIKA (Maxsus punkt):
- Telefon, planshet
- Kompyuter qismlari
- Batareyalar
- Lampochkalar`);
}

// Modal tashqarisiga bosilganda yopish
window.onclick = function(event) {
    const modal = document.getElementById('voiceModal');
    if (event.target == modal) {
        closeVoiceModal();
    }
}