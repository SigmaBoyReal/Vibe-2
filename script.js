// Mengambil elemen dari HTML
const homeContainer = document.getElementById('home-container');
const gameContainer = document.getElementById('game-container');
const startButton = document.getElementById('startButton');
const gameMessage = document.getElementById('game-message');
const homeButton = document.getElementById('homeButton');

// Elemen untuk Game Over
const gameOverOverlay = document.getElementById('gameOverOverlay');

// Variabel untuk menyimpan status permainan
let state = 'home'; // Status: 'home', 'waiting', 'ready', 'result', 'gameover'
let timerId;        // Timer untuk mengubah biru ke hijau
let timeoutIdGameOver; // Timer untuk batas waktu 10 detik
let startTime;      

// 1. Event listener tombol Mulai
startButton.addEventListener('click', () => {
    homeContainer.style.display = 'none';
    gameContainer.style.display = 'flex';
    resetGameOverAnimation(); 
    setToWaitState();
});

// 2. Event listener tombol Kembali
homeButton.addEventListener('click', (event) => {
    event.stopPropagation(); 
    
    // Batalkan kedua timer
    clearTimeout(timerId);
    clearTimeout(timeoutIdGameOver); 

    homeContainer.style.display = 'flex';
    gameContainer.style.display = 'none';
    
    state = 'home';
    resetGameOverAnimation(); 
});

// 3. Event listener utama layar game
gameContainer.addEventListener('click', handleGameClick);

// 4. Fungsi status "menunggu" (layar biru)
function setToWaitState() {
    state = 'waiting';
    gameContainer.className = 'state-wait'; 
    gameMessage.textContent = 'Tunggu sampai layar menjadi hijau...';
    gameMessage.classList.remove('hidden'); 

    // Waktu acak (1-4 detik) sebelum hijau
    const randomDelay = Math.random() * 3000 + 1000; 

    timerId = setTimeout(() => {
        setToReadyState();
    }, randomDelay);
}

// 5. Fungsi status "siap" (layar hijau)
function setToReadyState() {
    if (state === 'gameover') return; 
    
    state = 'ready';
    gameContainer.className = 'state-ready';
    gameMessage.textContent = 'KLIK SEKARANG!';
    
    startTime = Date.now();

    // Timer 10 detik dimulai SETELAH layar hijau
    timeoutIdGameOver = setTimeout(() => {
        if (state === 'ready') { // Hanya picu jika masih di layar hijau
            triggerGameOverAnimation();
        }
    }, 10000); // Batas waktu 10 detik untuk bereaksi
}

// 6. Fungsi utama yang menangani klik
function handleGameClick() {
    
    if (state === 'gameover') {
        resetGameOverAnimation();
        setToWaitState();
        return;
    }

    if (state === 'waiting') {
        // --- Klik TERLALU CEPAT ---
        clearTimeout(timerId); 
        clearTimeout(timeoutIdGameOver); 
        
        state = 'result';
        gameContainer.className = 'state-fail';
        gameMessage.textContent = 'Terlalu cepat! Klik untuk mencoba lagi.';
    } 
    else if (state === 'ready') {
        // --- Klik TEPAT WAKTU ---
        
        // Batalkan timer game over karena Anda berhasil mengklik
        clearTimeout(timeoutIdGameOver);

        const endTime = Date.now();
        const reactionTime = endTime - startTime;
        
        state = 'result';
        gameContainer.className = 'state-result'; 
        gameMessage.innerHTML = `Waktu Anda: <strong>${reactionTime} ms</strong><br><small>Klik untuk mencoba lagi.</small>`;
    } 
    else if (state === 'result') {
        // --- Klik untuk main lagi ---
        setToWaitState(); 
    }
}

// 7. Fungsi untuk memicu animasi Game Over
function triggerGameOverAnimation() {
    state = 'gameover';
    clearTimeout(timerId); // Hentikan timer hijau
    
    gameContainer.className = ''; 
    gameContainer.style.backgroundColor = '#1a1a1a'; 
    
    gameMessage.classList.add('hidden');
    gameOverOverlay.classList.remove('hidden');
}

// 8. Fungsi untuk mereset animasi Game Over
function resetGameOverAnimation() {
    gameOverOverlay.classList.add('hidden');
    gameContainer.style.backgroundColor = '';
    gameMessage.classList.remove('hidden');
}