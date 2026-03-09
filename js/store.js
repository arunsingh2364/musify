// ============================================================
//  MUSIFY — PLAYER STORE (Audio Singleton)
// ============================================================

const audio = new Audio();
audio.volume = 0.7;

const playerState = {
    currentSong: null,
    queue: [],
    isPlaying: false,
    progress: 0,
    currentTime: 0,
    duration: 0,
    volume: 70,
    isMuted: false,
    shuffle: false,
    repeat: 'none', // 'none' | 'one' | 'all'
    quality: '320kbps',
    isPlayerOpen: false,
    favorites: new Set(),
    history: [],
};

// Listeners for state changes
const listeners = [];
function subscribe(fn) { listeners.push(fn); }
function notify() { listeners.forEach(fn => fn(playerState)); }

// --- Actions ---
function playSong(song) {
    if (!song) return;
    playerState.currentSong = song;
    playerState.isPlaying = true;
    // Use real JioSaavn download URL based on quality setting
    const streamUrl = song.downloadUrl && song.downloadUrl.length
        ? getStreamUrl(song.downloadUrl, playerState.quality)
        : '';
    if (streamUrl) {
        audio.src = streamUrl;
    } else {
        // Fallback: try to fetch full song details from API
        apiGetSongById(song.id).then(fullSong => {
            if (fullSong && fullSong.downloadUrl && fullSong.downloadUrl.length) {
                song.downloadUrl = fullSong.downloadUrl;
                audio.src = getStreamUrl(fullSong.downloadUrl, playerState.quality);
            } else {
                audio.src = '';
                showToast('Stream not available');
                return;
            }
            audio.play().catch(() => { });
        });
        return; // Early return, play happens in the .then()
    }
    audio.play().catch(() => { });
    // Add to history
    playerState.history = playerState.history.filter(s => s.id !== song.id);
    playerState.history.unshift(song);
    if (playerState.history.length > 30) playerState.history.pop();
    notify();
}

function pauseSong() {
    audio.pause();
    playerState.isPlaying = false;
    notify();
}

function resumeSong() {
    audio.play().catch(() => { });
    playerState.isPlaying = true;
    notify();
}

function togglePlay() {
    if (playerState.isPlaying) pauseSong();
    else if (playerState.currentSong) resumeSong();
}

function nextSong() {
    const idx = playerState.queue.findIndex(s => s.id === playerState.currentSong?.id);
    if (playerState.shuffle) {
        const rand = Math.floor(Math.random() * playerState.queue.length);
        playSong(playerState.queue[rand]);
    } else if (idx < playerState.queue.length - 1) {
        playSong(playerState.queue[idx + 1]);
    } else if (playerState.repeat === 'all' && playerState.queue.length > 0) {
        playSong(playerState.queue[0]);
    } else if (playerState.currentSong) {
        // No next song — fetch suggestions from API
        showToast('Loading next...');
        apiGetSongSuggestions(playerState.currentSong.id, 10).then(suggestions => {
            if (suggestions && suggestions.length) {
                suggestions.forEach(s => addToQueue(s));
                const nextIdx = playerState.queue.findIndex(s => s.id === playerState.currentSong?.id);
                if (nextIdx < playerState.queue.length - 1) {
                    playSong(playerState.queue[nextIdx + 1]);
                }
            } else {
                showToast('No more songs available');
            }
        });
    }
}

function prevSong() {
    if (playerState.currentTime > 3) {
        seekTo(0);
        return;
    }
    const idx = playerState.queue.findIndex(s => s.id === playerState.currentSong?.id);
    if (idx > 0) {
        playSong(playerState.queue[idx - 1]);
    }
}

function seekTo(pct) {
    if (audio.duration) {
        audio.currentTime = (pct / 100) * audio.duration;
        playerState.progress = pct;
        playerState.currentTime = audio.currentTime;
        notify();
    }
}

function setVolume(v) {
    playerState.volume = v;
    playerState.isMuted = v === 0;
    audio.volume = v / 100;
    notify();
}

function toggleMute() {
    playerState.isMuted = !playerState.isMuted;
    audio.volume = playerState.isMuted ? 0 : playerState.volume / 100;
    notify();
}

function toggleShuffle() {
    playerState.shuffle = !playerState.shuffle;
    notify();
}

function toggleRepeat() {
    const modes = ['none', 'all', 'one'];
    const idx = modes.indexOf(playerState.repeat);
    playerState.repeat = modes[(idx + 1) % 3];
    notify();
}

function addToQueue(song) {
    if (!playerState.queue.find(s => s.id === song.id)) {
        playerState.queue.push(song);
        notify();
    }
}

function removeFromQueue(id) {
    playerState.queue = playerState.queue.filter(s => s.id !== id);
    notify();
}

function playPlaylist(songs, startIndex = 0) {
    playerState.queue = [...songs];
    playSong(songs[startIndex]);
}

function clearQueue() {
    playerState.queue = [];
    notify();
}

function toggleFavorite(songId) {
    if (playerState.favorites.has(songId)) {
        playerState.favorites.delete(songId);
    } else {
        playerState.favorites.add(songId);
    }
    notify();
    showToast(playerState.favorites.has(songId) ? 'Added to favorites' : 'Removed from favorites');
}

function isFavorite(songId) {
    return playerState.favorites.has(songId);
}

function openFullPlayer() {
    playerState.isPlayerOpen = true;
    const fp = document.getElementById('full-player');
    if (fp) {
        fp.style.display = 'flex';
        requestAnimationFrame(() => fp.classList.add('open'));
    }
    notify();
}

function closeFullPlayer() {
    const fp = document.getElementById('full-player');
    if (fp) {
        fp.classList.remove('open');
        setTimeout(() => { fp.style.display = 'none'; }, 450);
    }
    playerState.isPlayerOpen = false;
    notify();
}

// --- Audio events ---
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        playerState.progress = (audio.currentTime / audio.duration) * 100;
        playerState.currentTime = audio.currentTime;
        updateProgressUI();
    }
});

audio.addEventListener('loadedmetadata', () => {
    playerState.duration = audio.duration;
    notify();
});

audio.addEventListener('ended', () => {
    if (playerState.repeat === 'one') {
        audio.currentTime = 0;
        audio.play().catch(() => { });
    } else {
        const idx = playerState.queue.findIndex(s => s.id === playerState.currentSong?.id);
        const hasNext = idx < playerState.queue.length - 1;
        if (hasNext || playerState.repeat === 'all') {
            nextSong();
        } else if (playerState.currentSong) {
            // Auto-fetch suggestions for infinite playback
            apiGetSongSuggestions(playerState.currentSong.id, 5).then(suggestions => {
                if (suggestions && suggestions.length) {
                    suggestions.forEach(s => addToQueue(s));
                    nextSong();
                }
            });
        }
    }
});

// --- Toast ---
function showToast(msg) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2500);
}
