// Kamera sozlamalari
let stream = null;
const video = document.getElementById('camera');
const canvas = document.getElementById('snapshot');
const captureBtn = document.getElementById('captureBtn');
const fileUpload = document.getElementById('fileUpload');
const resultSection = document.getElementById('resultSection');

// O'simliklar bazasi (demo)
const plantDatabase = [{
        name: "Pomidor",
        scientificName: "Solanum lycopersicum",
        family: "Paslyonovlar",
        watering: "Kunlik, ertalab yoki kechqurun",
        sunlight: "To'liq quyosh (6-8 soat)",
        temperature: "18-26°C",
        co2: 15,
        oxygen: 40,
        image: "🍅"
    },
    {
        name: "Atirgul",
        scientificName: "Rosa",
        family: "Rosaceae",
        watering: "Haftasiga 2-3 marta",
        sunlight: "To'liq quyosh (6 soat)",
        temperature: "15-25°C",
        co2: 12,
        oxygen: 35,
        image: "🌹"
    },
    {
        name: "Terak",
        scientificName: "Populus",
        family: "Salicaceae",
        watering: "Yomg'ir yetarli",
        sunlight: "To'liq quyosh",
        temperature: "5-30°C",
        co2: 48,
        oxygen: 120,
        image: "🌳"
    },
    {
        name: "Bodring",
        scientificName: "Cucumis sativus",
        family: "Qovoqdoshlar",
        watering: "Kunlik",
        sunlight: "To'liq quyosh (6-8 soat)",
        temperature: "18-28°C",
        co2: 10,
        oxygen: 28,
        image: "🥒"
    },
    {
        name: "Kaktus",
        scientificName: "Cactaceae",
        family: "Cactaceae",
        watering: "Oyiga 1-2 marta",
        sunlight: "To'liq quyosh",
        temperature: "20-35°C",
        co2: 8,
        oxygen: 20,
        image: "🌵"
    }
];

// Kamerani ishga tushirish
async function startCamera() {
    try {
        stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' }
        });
        video.srcObject = stream;
    } catch (err) {
        console.error("Kamera xatosi:", err);
        alert("Kamera ishga tushmadi. Rasm yuklash funksiyasidan foydalaning.");
    }
}

// Rasm olish
captureBtn.addEventListener('click', () => {
    const context = canvas.getContext('2d');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0);

    const imageData = canvas.toDataURL('image/png');
    analyzeImage(imageData);
});

// Fayl yuklash
fileUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            analyzeImage(event.target.result);
        };
        reader.readAsDataURL(file);
    }
});

// Rasmni tahlil qilish (demo - tasodifiy natija)
function analyzeImage(imageData) {
    // Loading animation
    resultSection.style.display = 'block';
    document.getElementById('plantName').textContent = 'Aniqlanyapti...';

    setTimeout(() => {
        const randomPlant = plantDatabase[Math.floor(Math.random() * plantDatabase.length)];
        displayResult(randomPlant, imageData);
    }, 2000);
}

// Natijani ko'rsatish
function displayResult(plant, imageData) {
    document.getElementById('capturedImage').src = imageData;
    document.getElementById('plantName').textContent = plant.image + ' ' + plant.name;
    document.getElementById('scientificName').textContent = plant.scientificName;
    document.getElementById('family').textContent = plant.family;
    document.getElementById('watering').textContent = plant.watering;
    document.getElementById('sunlight').textContent = plant.sunlight;
    document.getElementById('temperature').textContent = plant.temperature;
    document.getElementById('co2Value').textContent = plant.co2 + ' kg/yil';
    document.getElementById('oxygenValue').textContent = plant.oxygen + ' kg/yil';

    // Ma'lumotni saqlash
    sessionStorage.setItem('currentPlant', JSON.stringify(plant));
}

// Bog'imga qo'shish
function addToGarden() {
    const plantData = JSON.parse(sessionStorage.getItem('currentPlant'));

    let myGarden = JSON.parse(localStorage.getItem('myGarden')) || [];
    myGarden.push({
        ...plantData,
        addedDate: new Date().toISOString(),
        id: Date.now()
    });

    localStorage.setItem('myGarden', JSON.stringify(myGarden));

    // Statistikani yangilash
    addTree(plantData.name, plantData.co2);

    alert('✅ O\'simlik bog\'ingizga qo\'shildi!');
    location.href = 'my-garden.html';
}

// Sahifa yuklanganda kamerani ishga tushirish
window.addEventListener('load', startCamera);

// Sahifa yopilganda kamerani to'xtatish
window.addEventListener('beforeunload', () => {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
});