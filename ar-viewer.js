// URL parametrlarini olish
const urlParams = new URLSearchParams(window.location.search);
const experienceId = urlParams.get('experience') || 'photosynthesis';

// AR titleni o'rnatish
const titles = {
    'photosynthesis': '🌿 Fotosintez Jarayoni',
    'water-cycle': '💧 Suv Aylanishi',
    'volcano': '🌋 Vulkan Portlashi',
    'solar-system': '🌌 Quyosh Tizimi',
    'dinosaurs': '🦕 Dinozavrlar Davri',
    'human-body': '🫀 Inson Tanasi'
};

document.getElementById('arTitle').textContent = titles[experienceId] || 'AR Tajriba';

// Info panelni ochish/yopish
function toggleInfo() {
    const panel = document.getElementById('infoPanel');
    panel.classList.toggle('active');
}

// ARdan chiqish
function exitAR() {
    if (confirm('AR tajribadan chiqishni xohlaysizmi?')) {
        window.location.href = 'education.html';
    }
}

// Marker topilganda
document.querySelector('#marker').addEventListener('markerFound', () => {
    console.log('Marker topildi!');
    // Animatsiyalarni boshlash
});

// Marker yo'qolganda
document.querySelector('#marker').addEventListener('markerLost', () => {
    console.log('Marker yo\'qoldi');
});