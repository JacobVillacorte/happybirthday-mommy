// Initialize configuration
const config = window.BIRTHDAY_CONFIG;
let audioContext;
let microphone;
let analyser;
let microphoneActive = false;

// Apply theme colors
function applyTheme() {
    const root = document.documentElement;
    Object.entries(config.colors).forEach(([key, value]) => {
        root.style.setProperty(`--${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`, value);
    });
}

// Initialize on load
window.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    setupCountdown();
    createCandles();
    createFloatingElements();
    setupMusic();
    setupEventListeners();
    setupCardMessage();
    setupPhoto();
});

// Countdown Timer
function setupCountdown() {
    function updateCountdown() {
        const now = new Date();
        
        // Convert to Illinois timezone
        const nowIllinois = new Date(now.toLocaleString('en-US', {timeZone: config.birthday.timezone}));
        const birthdayIllinois = new Date(config.birthday.year, config.birthday.month - 1, config.birthday.day, 0, 0, 0);
        
        const distance = birthdayIllinois - nowIllinois;
        
        if (distance < 0) {
            document.getElementById('countdownSection').innerHTML = `
                <h2 class="section-title">🎉 It's Your Birthday! 🎉</h2>
                <p style="text-align: center; font-size: 1.5rem; color: var(--primary);">
                    Happy Birthday, ${config.name}! 🎂💖
                </p>
            `;
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Create Birthday Candles
function createCandles() {
    const candlesContainer = document.getElementById('candles');
    candlesContainer.innerHTML = '';
    
    for (let i = 0; i < config.numberOfCandles; i++) {
        const candle = document.createElement('div');
        candle.className = 'candle';
        candle.dataset.index = i;
        
        const flame = document.createElement('div');
        flame.className = 'flame';
        
        candle.appendChild(flame);
        candlesContainer.appendChild(candle);
        
        // Click to blow out
        candle.addEventListener('click', () => blowOutCandle(candle));
    }
}

// Blow out a single candle
function blowOutCandle(candle) {
    if (candle.classList.contains('blown-out')) return;
    
    candle.classList.add('blown-out');
    const flame = candle.querySelector('.flame');
    flame.style.display = 'none';
    
    // Add smoke effect
    const smoke = document.createElement('div');
    smoke.className = 'smoke';
    candle.appendChild(smoke);
    
    setTimeout(() => smoke.remove(), 1000);
    
    // Check if all candles are blown out
    checkAllCandlesBlown();
}

// Check if all candles are blown out
function checkAllCandlesBlown() {
    const candles = document.querySelectorAll('.candle');
    const blownOut = document.querySelectorAll('.candle.blown-out');
    
    if (candles.length === blownOut.length) {
        setTimeout(() => {
            celebrateBirthday();
        }, 500);
    }
}

// Birthday Celebration
function celebrateBirthday() {
    // Show confetti
    launchConfetti();
    
    // Show message section
    document.getElementById('messageSection').classList.remove('hidden');
    document.getElementById('messageSection').scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Play music if not playing
    const bgMusic = document.getElementById('bgMusic');
    if (bgMusic.paused && config.music.enabled && config.music.url) {
        bgMusic.play();
        document.getElementById('musicToggle').textContent = '🔇 Stop Music';
    }
}

// Microphone Blow Detection
document.getElementById('micButton').addEventListener('click', async () => {
    if (!microphoneActive) {
        try {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            microphone = audioContext.createMediaStreamSource(stream);
            analyser = audioContext.createAnalyser();
            analyser.fftSize = 256;
            microphone.connect(analyser);
            
            microphoneActive = true;
            document.getElementById('micButton').textContent = '🎤 Listening... Blow now!';
            document.getElementById('micButton').style.background = 'linear-gradient(135deg, #90EE90, #32CD32)';
            
            startBlowDetection();
        } catch (err) {
            alert('Microphone access denied. Please click on candles instead! 🕯️');
        }
    } else {
        stopMicrophone();
    }
});

// Detect loud blow sound
function startBlowDetection() {
    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    let blowDetected = false;
    
    function checkVolume() {
        if (!microphoneActive) return;
        
        analyser.getByteFrequencyData(dataArray);
        const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
        
        // Detect loud sound (blow)
        if (average > 50 && !blowDetected) {
            blowDetected = true;
            blowOutRandomCandle();
            
            setTimeout(() => {
                blowDetected = false;
            }, 500);
        }
        
        requestAnimationFrame(checkVolume);
    }
    
    checkVolume();
}

// Blow out random lit candle
function blowOutRandomCandle() {
    const litCandles = Array.from(document.querySelectorAll('.candle:not(.blown-out)'));
    if (litCandles.length > 0) {
        const randomCandle = litCandles[Math.floor(Math.random() * litCandles.length)];
        blowOutCandle(randomCandle);
    }
}

// Stop microphone
function stopMicrophone() {
    microphoneActive = false;
    if (microphone) {
        microphone.disconnect();
        audioContext.close();
    }
    document.getElementById('micButton').textContent = '🎤 Use Microphone to Blow';
    document.getElementById('micButton').style.background = '';
}

// Setup Event Listeners
function setupEventListeners() {
    const envelope = document.getElementById('envelope');
    envelope.addEventListener('click', () => {
        envelope.classList.add('open');
        setTimeout(() => {
            document.getElementById('birthdayCard').classList.remove('hidden');
            document.getElementById('birthdayCard').scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 500);
    });
}

// Setup Card Message
function setupCardMessage() {
    document.getElementById('cardMessage').innerHTML = config.message;
}

// Setup Photo
function setupPhoto() {
    if (config.photo.enabled && config.photo.url) {
        document.getElementById('photoSection').classList.remove('hidden');
        document.getElementById('photoImage').src = config.photo.url;
    }
}

// Floating Elements
function createFloatingElements() {
    const container = document.querySelector('.floating-elements');
    const emojis = ['🎈', '🎉', '🎁', '🎂', '💖', '✨', '🌟', '💝', '🎊'];
    
    for (let i = 0; i < 15; i++) {
        const element = document.createElement('div');
        element.className = Math.random() > 0.5 ? 'balloon' : 'sparkle';
        element.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        element.style.left = Math.random() * 100 + 'vw';
        element.style.animationDelay = Math.random() * 5 + 's';
        element.style.animationDuration = (15 + Math.random() * 10) + 's';
        container.appendChild(element);
    }
}

// Music Setup
function setupMusic() {
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    const musicSource = document.getElementById('musicSource');

    if (!config.music.enabled || !config.music.url) {
        musicToggle.style.display = 'none';
        return;
    }

    musicSource.src = config.music.url;
    bgMusic.volume = config.music.volume;
    bgMusic.load();

    musicToggle.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
            musicToggle.textContent = '🔇 Stop Music';
        } else {
            bgMusic.pause();
            musicToggle.textContent = '🎵 Play Birthday Song';
        }
    });
}

// Confetti Animation
function launchConfetti() {
    const canvas = document.getElementById('confetti');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confettiPieces = [];
    const colors = ['#ff69b4', '#ffd700', '#ff1493', '#ff6347', '#00bfff', '#9370db'];
    
    for (let i = 0; i < 150; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 6 + 4,
            d: Math.random() * 10 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.random() * 10 - 10,
            tiltAngleIncremental: Math.random() * 0.07 + 0.05,
            tiltAngle: 0
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        confettiPieces.forEach((confetti, index) => {
            ctx.beginPath();
            ctx.lineWidth = confetti.r / 2;
            ctx.strokeStyle = confetti.color;
            ctx.moveTo(confetti.x + confetti.tilt + confetti.r, confetti.y);
            ctx.lineTo(confetti.x + confetti.tilt, confetti.y + confetti.tilt + confetti.r);
            ctx.stroke();

            confetti.tiltAngle += confetti.tiltAngleIncremental;
            confetti.y += (Math.cos(confetti.d) + 3 + confetti.r / 2) / 2;
            confetti.x += Math.sin(confetti.d);
            confetti.tilt = Math.sin(confetti.tiltAngle - index / 3) * 15;

            if (confetti.y > canvas.height) {
                confettiPieces.splice(index, 1);
            }
        });

        if (confettiPieces.length > 0) {
            requestAnimationFrame(draw);
        } else {
            canvas.style.display = 'none';
        }
    }

    canvas.style.display = 'block';
    draw();
}
