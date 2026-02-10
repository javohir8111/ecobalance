const wasteCamera = document.getElementById('wasteCamera');
const wasteSnapshot = document.getElementById('wasteSnapshot');
const wasteCaptureBtn = document.getElementById('wasteCaptureBtn');
const wasteResults = document.getElementById('wasteResults');

let cameraStream = null;

// Kamerani ishga tushirish
async function initWasteCamera() {
    try {
        cameraStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' }
        });
        wasteCamera.srcObject = cameraStream;
    } catch (err) {
        alert('Kamera xatosi: ' + err.message);
    }
}

// Rasm olish
wasteCaptureBtn.addEventListener('click', () => {
    const ctx = wasteSnapshot.getContext('2d');
    wasteSnapshot.width = wasteCamera.videoWidth;
    wasteSnapshot.height = wasteCamera.videoHeight;
    ctx.drawImage(wasteCamera, 0, 0);

    const imageData = wasteSnapshot.toDataURL('image/png');
    analyzeWaste(imageData);
});

// AI tahlil (demo - tasodifiy)
function analyzeWaste(imageData) {
    wasteResults.innerHTML = '<div class="loading">🔄 Tahlil qilinmoqda...</div>';
    wasteResults.style.display = 'block';

    setTimeout(() => {
        // Tasodifiy chiqindilar
        const detectedWaste = [
            { type: 'plastic', count: Math.floor(Math.random() * 5) + 1, confidence: 95 },
            { type: 'paper', count: Math.floor(Math.random() * 3) + 1, confidence: 88 },
            { type: 'glass', count: Math.floor(Math.random() * 2) + 1, confidence: 92 }
        ];

        displayWasteResults(detectedWaste, imageData);
    }, 2000);
}

// Natijalarni ko'rsatish
function displayWasteResults(items, imageData) {
    let totalPoints = 0;
    const wasteTypes = {
        plastic: { name: 'Plastik', icon: '🥤', color: '#3498db', points: 10, bin: 'Ko\'k konteyner' },
        paper: { name: 'Qog\'oz', icon: '📄', color: '#e67e22', points: 8, bin: 'Sariq konteyner' },
        glass: { name: 'Shisha', icon: '🍾', color: '#2ecc71', points: 12, bin: 'Yashil konteyner' }
    };

    const resultsHTML = `
        <div class="results-card">
            <img src="${imageData}" class="scanned-waste-img">
            
            <h3>🎯 Aniqlangan Chiqindilar:</h3>
            <div class="detected-items">
                ${items.map(item => {
                    const waste = wasteTypes[item.type];
                    const points = waste.points * item.count;
                    totalPoints += points;
                    
                    return `
                        <div class="waste-item">
                            <div class="waste-icon" style="background: ${waste.color}20;">
                                ${waste.icon}
                            </div>
                            <div class="waste-details">
                                <div class="waste-name">${waste.name}</div>
                                <div class="waste-count">${item.count} dona</div>
                                <div class="waste-bin">→ ${waste.bin}</div>
                            </div>
                            <div class="waste-points">+${points}</div>
                        </div>
                    `;
                }).join('')}
            </div>
            
            <div class="results-summary">
                <div class="summary-item">
                    <span class="summary-label">Jami ball:</span>
                    <span class="summary-value">+${totalPoints}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Saralash darajasi:</span>
                    <span class="summary-value">Mukammal! ✅</span>
                </div>
            </div>
            
            <button class="save-waste-btn" onclick="saveWasteLog(${JSON.stringify(items)}, ${totalPoints})">
                💾 Saqlash va Ball Olish
            </button>
        </div>
    `;
    
    wasteResults.innerHTML = resultsHTML;
}

// Ma'lumotlarni saqlash
function saveWasteLog(items, points) {
    // LocalStorage'ga saqlash
    let history = JSON.parse(localStorage.getItem('wasteHistory')) || [];
    
    items.forEach(item => {
        history.unshift({
            type: item.type,
            amount: item.count + ' dona',
            date: new Date().toISOString(),
            points: points
        });
    });
    
    localStorage.setItem('wasteHistory', JSON.stringify(history));
    
    // Ballarni qo'shish
    let currentScore = parseInt(localStorage.getItem('score')) || 0;
    localStorage.setItem('score', currentScore + points);
    
    alert('✅ Muvaffaqiyatli saqlandi! +' + points + ' ball olindi.');
    location.href = 'waste.html';
}

// Sahifa yuklanganda
window.addEventListener('load', initWasteCamera);

// Sahifa yopilganda kamerani to'xtatish
window.addEventListener('beforeunload', () => {
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
    }
});