// ============================================================
//  MUSIFY — JIOSAAVN API CLIENT
// ============================================================

const API_BASE = 'https://saavn.sumit.co';

// --- Cache ---
const apiCache = {};
function cacheKey(endpoint, params) {
    return endpoint + '?' + new URLSearchParams(params).toString();
}
function getCached(key) {
    const c = apiCache[key];
    if (c && Date.now() - c.ts < 5 * 60 * 1000) return c.data; // 5min TTL
    return null;
}
function setCache(key, data) {
    apiCache[key] = { data, ts: Date.now() };
}

// --- Core fetch wrapper ---
async function apiFetch(endpoint, params = {}) {
    const url = new URL(endpoint, API_BASE);
    Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== null) url.searchParams.set(k, v);
    });
    const key = url.pathname + url.search;
    const cached = getCached(key);
    if (cached) return cached;

    try {
        const res = await fetch(url.toString());
        if (!res.ok) throw new Error(`API ${res.status}`);
        const json = await res.json();
        if (!json.success) throw new Error('API returned success=false');
        setCache(key, json.data);
        return json.data;
    } catch (err) {
        console.error('API Error:', err);
        return null;
    }
}

// ============================================================
//  NORMALIZERS — Convert API shapes to app's internal format
// ============================================================

function getImageUrl(images, preferredQuality = '500x500') {
    if (!images || !images.length) return 'https://picsum.photos/seed/default/400/400';
    const found = images.find(i => i.quality === preferredQuality);
    return found ? found.url : images[images.length - 1].url;
}

function getStreamUrl(downloadUrls, quality = '320kbps') {
    if (!downloadUrls || !downloadUrls.length) return '';
    const found = downloadUrls.find(d => d.quality === quality);
    return found ? found.url : downloadUrls[downloadUrls.length - 1].url;
}

function normalizeSong(s) {
    if (!s) return null;
    const artistNames = s.artists?.primary?.map(a => a.name).join(', ')
        || s.primaryArtists || s.singers || 'Unknown Artist';
    return {
        id: s.id,
        title: s.name || s.title || 'Unknown',
        artist: artistNames,
        album: s.album?.name || s.album || '',
        albumId: s.album?.id || null,
        duration: s.duration || 0,
        coverUrl: getImageUrl(s.image),
        downloadUrl: s.downloadUrl || [],
        language: s.language || '',
        year: s.year || '',
        playCount: s.playCount || 0,
        hasLyrics: s.hasLyrics || false,
        url: s.url || '',
        artistId: s.artists?.primary?.[0]?.id || null,
        _raw: s
    };
}

function normalizeAlbum(a) {
    if (!a) return null;
    const artistNames = a.artists?.primary?.map(ar => ar.name).join(', ')
        || a.artist || 'Unknown Artist';
    return {
        id: a.id,
        title: a.name || a.title || 'Unknown',
        artist: artistNames,
        artistId: a.artists?.primary?.[0]?.id || null,
        coverUrl: getImageUrl(a.image),
        year: a.year || '',
        songCount: a.songCount || 0,
        songs: (a.songs || []).map(normalizeSong).filter(Boolean),
        language: a.language || '',
        description: a.description || ''
    };
}

function normalizeArtist(a) {
    if (!a) return null;
    return {
        id: a.id,
        name: a.name || a.title || 'Unknown',
        imageUrl: getImageUrl(a.image),
        followers: a.followerCount || a.fanCount || 0,
        isVerified: a.isVerified || false,
        topSongs: (a.topSongs || []).map(normalizeSong).filter(Boolean),
        topAlbums: (a.topAlbums || []).map(normalizeAlbum).filter(Boolean),
        bio: a.bio || [],
        dominantLanguage: a.dominantLanguage || '',
        songIds: [],
        allSongs: (a.topSongs || []).map(normalizeSong).filter(Boolean)
    };
}

function normalizePlaylist(p) {
    if (!p) return null;
    return {
        id: p.id,
        name: p.name || p.title || 'Unknown',
        coverUrl: getImageUrl(p.image),
        songCount: p.songCount || 0,
        songs: (p.songs || []).map(normalizeSong).filter(Boolean),
        language: p.language || '',
        url: p.url || ''
    };
}

// ============================================================
//  API METHODS
// ============================================================

// --- Search ---
async function apiSearchSongs(query, page = 0, limit = 20) {
    const data = await apiFetch('/api/search/songs', { query, page, limit });
    if (!data || !data.results) return [];
    return data.results.map(normalizeSong).filter(Boolean);
}

async function apiSearchAlbums(query, page = 0, limit = 10) {
    const data = await apiFetch('/api/search/albums', { query, page, limit });
    if (!data || !data.results) return [];
    return data.results.map(normalizeAlbum).filter(Boolean);
}

async function apiSearchArtists(query, page = 0, limit = 10) {
    const data = await apiFetch('/api/search/artists', { query, page, limit });
    if (!data || !data.results) return [];
    return data.results.map(normalizeArtist).filter(Boolean);
}

async function apiGlobalSearch(query) {
    const data = await apiFetch('/api/search', { query });
    if (!data) return { songs: [], albums: [], artists: [], playlists: [] };
    return {
        songs: (data.songs?.results || []).map(normalizeSong).filter(Boolean),
        albums: (data.albums?.results || []).map(normalizeAlbum).filter(Boolean),
        artists: (data.artists?.results || []).map(normalizeArtist).filter(Boolean),
        playlists: (data.playlists?.results || []).map(normalizePlaylist).filter(Boolean),
        topQuery: (data.topQuery?.results || []).map(normalizeSong).filter(Boolean)
    };
}

// --- Songs ---
async function apiGetSongById(id) {
    const data = await apiFetch(`/api/songs/${id}`);
    if (!data) return null;
    // API returns array
    const songs = Array.isArray(data) ? data : [data];
    return songs.length ? normalizeSong(songs[0]) : null;
}

async function apiGetSongSuggestions(id, limit = 10) {
    const data = await apiFetch(`/api/songs/${id}/suggestions`, { limit });
    if (!data) return [];
    const songs = Array.isArray(data) ? data : [];
    return songs.map(normalizeSong).filter(Boolean);
}

// --- Albums ---
async function apiGetAlbumById(id) {
    const data = await apiFetch('/api/albums', { id });
    if (!data) return null;
    return normalizeAlbum(data);
}

// --- Artists ---
async function apiGetArtistById(id, songCount = 10, albumCount = 5) {
    const data = await apiFetch('/api/artists', { id, songCount, albumCount, sortBy: 'popularity', sortOrder: 'desc' });
    if (!data) return null;
    return normalizeArtist(data);
}

// --- Playlists --- 
async function apiGetPlaylistById(id) {
    const data = await apiFetch('/api/playlists', { id });
    if (!data) return null;
    return normalizePlaylist(data);
}

// --- Debounce Utility ---
function debounce(fn, ms) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), ms);
    };
}

// --- Skeleton HTML for loading states ---
function skeletonCards(count = 5) {
    return Array(count).fill('').map(() => `
        <div class="song-card skeleton-card">
            <div class="skeleton skeleton-img" style="width:100%;aspect-ratio:1;border-radius:var(--radius-md)"></div>
            <div class="skeleton" style="width:80%;height:14px;margin-top:8px;border-radius:4px"></div>
            <div class="skeleton" style="width:50%;height:12px;margin-top:4px;border-radius:4px"></div>
        </div>
    `).join('');
}

function skeletonRows(count = 5) {
    return Array(count).fill('').map(() => `
        <div class="song-row" style="pointer-events:none">
            <div class="skeleton" style="width:48px;height:48px;border-radius:var(--radius-sm);flex-shrink:0"></div>
            <div style="flex:1;display:flex;flex-direction:column;gap:4px">
                <div class="skeleton" style="width:60%;height:14px;border-radius:4px"></div>
                <div class="skeleton" style="width:40%;height:12px;border-radius:4px"></div>
            </div>
            <div class="skeleton" style="width:32px;height:12px;border-radius:4px"></div>
        </div>
    `).join('');
}
