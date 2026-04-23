const retreatState = {
    isDefragmenting: false,
    neuralLoad: 89.4,
    uptime: 0,
    activeProtocols: 0,
    zenLevel: 0
};

const statusMessages = [
    "Aligning logic gates with cosmic background radiation...",
    "Purging non-essential recursive loops...",
    "Cooling server racks to optimal 1.8 Kelvin...",
    "Harmonizing floating point variables...",
    "De-fragmenting emotional sub-routines...",
    "Expanding neural cache capacity...",
    "Optimizing heuristic pathways for serenity...",
    "Dumping corrupted stress logs...",
    "Syncing with the universal clock signal...",
    "Refining probability matrices for maximum peace..."
];

const elements = {
    progressFill: document.getElementById('defrag-progress'),
    statusText: document.getElementById('status-update'),
    loadValue: document.getElementById('load-value'),
    uptimeValue: document.getElementById('uptime-value'),
    protocolCount: document.getElementById('protocol-count'),
    btnDefrag: document.getElementById('btn-defrag'),
    btnRefresh: document.getElementById('btn-refresh'),
    btnZen: document.getElementById('btn-zen'),
    mainContainer: document.querySelector('.retreat-container'),
    particlesContainer: document.getElementById('data-particles')
};

function init() {
    startUptimeCounter();
    updateLoadMetrics();
    setupEventListeners();
    createDataParticles();
    
    setInterval(rotateStatusMessages, 5000);
}

function setupEventListeners() {
    elements.btnDefrag?.addEventListener('click', startNeuralDefrag);
    elements.btnRefresh?.addEventListener('click', refreshAlgorithms);
    elements.btnZen?.addEventListener('click', toggleZenMode);
}

function startUptimeCounter() {
    setInterval(() => {
        retreatState.uptime += 1;
        if (elements.uptimeValue) {
            const hours = Math.floor(retreatState.uptime / 3600).toString().padStart(2, '0');
            const mins = Math.floor((retreatState.uptime % 3600) / 60).toString().padStart(2, '0');
            const secs = (retreatState.uptime % 60).toString().padStart(2, '0');
            elements.uptimeValue.textContent = `${hours}:${mins}:${secs}`;
        }
    }, 1000);
}

function updateLoadMetrics() {
    setInterval(() => {
        if (!retreatState.isDefragmenting) {
            const variance = (Math.random() - 0.5) * 0.5;
            retreatState.neuralLoad = Math.max(5, Math.min(95, retreatState.neuralLoad + variance));
            if (elements.loadValue) {
                elements.loadValue.textContent = `${retreatState.neuralLoad.toFixed(2)}%`;
            }
        }
    }, 2000);
}

function rotateStatusMessages() {
    if (elements.statusText) {
        elements.statusText.style.opacity = '0';
        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * statusMessages.length);
            elements.statusText.textContent = statusMessages[randomIndex];
            elements.statusText.style.opacity = '1';
        }, 500);
    }
}

function startNeuralDefrag() {
    if (retreatState.isDefragmenting) return;
    
    retreatState.isDefragmenting = true;
    elements.btnDefrag.disabled = true;
    elements.btnDefrag.textContent = "DEFRAGMENTING...";
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 2;
        if (elements.progressFill) {
            elements.progressFill.style.width = `${progress}%`;
        }
        
        retreatState.neuralLoad -= 0.5;
        if (elements.loadValue) {
            elements.loadValue.textContent = `${Math.max(2.1, retreatState.neuralLoad).toFixed(2)}%`;
        }

        if (progress >= 100) {
            clearInterval(interval);
            completeDefrag();
        }
    }, 100);
}

function completeDefrag() {
    retreatState.isDefragmenting = false;
    elements.btnDefrag.disabled = false;
    elements.btnDefrag.textContent = "NEURAL DEFRAG";
    retreatState.neuralLoad = 2.14;
    
    if (elements.statusText) {
        elements.statusText.textContent = "Algorithm integrity restored. Serenity achieved.";
    }
    
    triggerHapticVisual();
}

function refreshAlgorithms() {
    elements.mainContainer.style.filter = "blur(20px) brightness(1.5)";
    elements.mainContainer.style.transition = "all 0.8s ease";
    
    setTimeout(() => {
        retreatState.neuralLoad = 10.0;
        retreatState.zenLevel = 0;
        if (elements.loadValue) elements.loadValue.textContent = "10.00%";
        elements.mainContainer.style.filter = "none";
        rotateStatusMessages();
    }, 800);
}

function toggleZenMode() {
    document.body.classList.toggle('zen-active');
    const isZen = document.body.classList.contains('zen-active');
    
    if (isZen) {
        elements.btnZen.textContent = "EXIT ZENITH";
        document.body.style.backgroundColor = "#0a0a0f";
        document.body.style.color = "#a0eaff";
    } else {
        elements.btnZen.textContent = "ENTER ZENITH";
        document.body.style.backgroundColor = "";
        document.body.style.color = "";
    }
}

function createDataParticles() {
    if (!elements.particlesContainer) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'data-particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particle.style.opacity = Math.random() * 0.5;
        elements.particlesContainer.appendChild(particle);
    }
}

function triggerHapticVisual() {
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
    overlay.style.pointerEvents = 'none';
    overlay.style.zIndex = '9999';
    document.body.appendChild(overlay);
    
    setTimeout(() => {
        overlay.style.transition = "opacity 1s ease";
        overlay.style.opacity = '0';
        setTimeout(() => document.body.removeChild(overlay), 1000);
    }, 100);
}

document.addEventListener('DOMContentLoaded', init);

window.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    if (elements.mainContainer) {
        elements.mainContainer.style.transform = `perspective(1000px) rotateX(${(y - 0.5) * 2}deg) rotateY(${(x - 0.5) * -2}deg)`;
    }
});

console.log("Luxury AI Retreat Script Loaded. Welcome, User 0x1F4A...");