// Şarkı sözleri ve zamanlamaları (Saniye)
const lyrics = [
    { time: 0.5, text: "🎶" },
    { time: 3, text: "Doğum günün kutlu olsun bebeğim..." },
    { time: 6, text: "İyi ki doğdun sevgilim..." },
    { time: 9, text: "Nice mutlu senelere her şeyim..." },
    { time: 12, text: "Her şey gönlünce olsun..." },
    { time: 15, text: "Seni çok seviyorum..." },
    { time: 18, text: "Prensesim❤️" },
];

let isOpen = false;
let isFlipped = false;
let canFlip = false;

const audio = document.getElementById('birthday-audio');
const envelope = document.getElementById('envelope');
const envelopeContainer = document.getElementById('envelope-container');
const lyricsText = document.getElementById('lyrics-text');

function createEnvelopeEruption() {
    const particleCount = 120;
    // Parçacıkları envelope-container içine ekleyeceğiz ki koordinatlar göreceli olsun
    // Ancak overflow:visible olması lazım. Container'da transform-style:3d var, sorun olabilir.
    // Garanti olsun diye body'e ekleyip koordinat hesaplayalım.

    // Zarfın konumunu al
    const rect = envelopeContainer.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2; // Tam ortası (kabaca iç yüzey)

    for (let i = 0; i < particleCount; i++) {
        const p = document.createElement('div');
        p.classList.add('realistic-petal');

        const isPetal = Math.random() > 0.2;
        if (isPetal) {
            p.classList.add('petal-shape-real');
            const size = 15 + Math.random() * 10;
            p.style.setProperty('--size', `${size}px`);
        } else {
            p.classList.add('heart-shape-real');
            p.innerHTML = '🤍';
            const size = 15 + Math.random() * 10;
            p.style.setProperty('--size', `${size}px`);
        }

        // BAŞLANGIÇ NOKTASI: Zarfın İçi
        p.style.left = `${centerX}px`;
        p.style.top = `${centerY}px`;

        // HEDEF NOKTA (Eject): Yukarı ve Sağa/Sola
        // Y ekseninde: -100px ile -300px yukarı fırlasın (ekran dışına çıkmayacak kadar)
        const ty = -150 - Math.random() * 200;
        // X ekseninde: -200px ile +200px sağa sola
        const tx = (Math.random() - 0.5) * 400;

        p.style.setProperty('--tx', `${tx}px`);
        p.style.setProperty('--ty', `${ty}px`);

        // Animasyon Hızları
        const ejectSpeed = 0.8 + Math.random() * 0.5; // 0.8s - 1.3s arası fırlama
        const fallDuration = 3 + Math.random() * 2; // Süzülme
        const swayDuration = 2 + Math.random();

        p.style.setProperty('--eject-speed', `${ejectSpeed}s`);
        p.style.setProperty('--fall-duration', `${fallDuration}s`);
        p.style.setProperty('--sway-duration', `${swayDuration}s`);

        // Bu eject animasyonu bittiğinde başlayacak olan 'top' konumu
        // CSS driftDown animasyonu bu değeri kullanacak
        // rect.top + ty yaklaşık tepe nokta
        p.style.setProperty('--start-top', `${rect.top + ty}px`);

        document.body.appendChild(p);

        // Temizlik
        setTimeout(() => {
            p.remove();
        }, (ejectSpeed + fallDuration) * 1000);
    }
}

function handleOpen() {
    if (isOpen) return;
    isOpen = true;

    audio.volume = 0;
    audio.play().then(() => {
        audio.pause();
        audio.currentTime = 0;
    }).catch(e => console.log("Unlock failed", e));

    envelope.classList.add('open');

    // Zarf kapağı açılmaya başladığı anda değil, biraz açıldığında fırlasın (0.2s gecikme)
    setTimeout(() => {
        createEnvelopeEruption();
    }, 300);

    setTimeout(() => {
        lyricsText.textContent = "🎶";
        audio.volume = 0.6;
        audio.play().catch(e => {
            console.log("Play error:", e);
            lyricsText.textContent = "Dokun 🎵";
        });
    }, 2500);
}

function handleFlip() {
    if (canFlip && !isFlipped) {
        isFlipped = true;
        envelopeContainer.classList.add('flipped');
    }
}

envelopeContainer.addEventListener('click', (e) => {
    if (!isOpen) {
        handleOpen();
    }
    else if (canFlip) {
        handleFlip();
    }
});

audio.addEventListener('timeupdate', () => {
    if (canFlip) return;

    const curTime = audio.currentTime;
    const matchingLyric = lyrics.slice().reverse().find(l => curTime >= l.time);

    if (matchingLyric) {
        lyricsText.textContent = matchingLyric.text;
    }
});

audio.addEventListener('ended', () => {
    canFlip = true;
    lyricsText.innerHTML = "Zarfı çevirmek için tıkla <br><span style='font-size:2rem'>↻</span>";
    envelope.style.cursor = "pointer";
});
