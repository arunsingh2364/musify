// ============================================================
//  MUSIFY — MAIN APP
// ============================================================

// --- SVG Icons ---
const Icons = {
  home: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  search: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  library: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/></svg>`,
  chart: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`,
  heart: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  heartFill: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  play: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
  pause: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`,
  skipBack: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/></svg>`,
  skipForward: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>`,
  shuffle: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/></svg>`,
  repeat: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>`,
  repeat1: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/><text x="11" y="16" font-size="8" fill="currentColor" stroke="none">1</text></svg>`,
  volume: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  volumeMute: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`,
  settings: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>`,
  download: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  music: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  playlist: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15V6"/><path d="M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/><path d="M12 12H3"/><path d="M16 6H3"/><path d="M12 18H3"/></svg>`,
  chevronRight: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  chevronDown: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
  x: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  menu: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  moreVert: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>`,
  user: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  clock: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  maximize: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`,
  youtube: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>`,
  palette: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
  headphones: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>`,
  info: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
  barChart: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>`,
  logOut: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  google: `<svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>`,
  grip: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/></svg>`,
  queueMusic: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M3 12h12"/><path d="M3 18h8"/><circle cx="19" cy="16" r="2"/><path d="M21 12v4"/></svg>`,
};

// --- Current Page ---
let currentPage = 'home';
let currentSubPage = null;

// --- Navigation ---
function navigateTo(page, subId = null) {
  // Close sidebar on mobile
  closeSidebar();

  currentPage = page;
  currentSubPage = subId;

  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const target = document.getElementById(`page-${page}`);
  if (target) {
    renderPage(page, subId);
    target.classList.add('active');
  }

  // Update sidebar active
  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('active', n.dataset.page === page);
  });

  // Update bottom nav active
  document.querySelectorAll('.bottom-nav-item').forEach(n => {
    n.classList.toggle('active', n.dataset.page === page);
  });

  // Scroll to top
  document.querySelector('.main-content').scrollTop = 0;
}

// --- Render Pages ---
function renderPage(page, subId) {
  switch (page) {
    case 'home': renderHome(); break;
    case 'search': renderSearch(); break;
    case 'library': renderLibrary(); break;
    case 'favorites': renderFavorites(); break;
    case 'charts': renderCharts(); break;
    case 'settings': renderSettings(); break;
    case 'settings-theme': renderSettingsTheme(); break;
    case 'settings-playback': renderSettingsPlayback(); break;
    case 'album': renderAlbum(subId); break;
    case 'artist': renderArtist(subId); break;
    case 'playlist': renderPlaylistPage(subId); break;
  }
}

// --- Home Page ---
function renderHome() {
  const container = document.getElementById('page-home');
  const hour = new Date().getHours();
  let greeting = 'Good Evening';
  if (hour < 12) greeting = 'Good Morning';
  else if (hour < 17) greeting = 'Good Afternoon';

  container.innerHTML = `
    <div class="home-greeting">
      <div class="hi">${greeting},</div>
      <div class="username">Priyam</div>
    </div>
    <div class="home-search">
      <div class="search-input-wrap">
        <span class="search-icon">${Icons.search}</span>
        <input type="text" class="search-input" placeholder="Search songs, artists, albums..." onclick="navigateTo('search')" readonly>
      </div>
    </div>
    <div class="section">
      <div class="section-header">
        <h2 class="section-title font-syne">Trending Now</h2>
        <span class="section-link" onclick="navigateTo('charts')">See All</span>
      </div>
      <div class="scroll-row" id="home-trending">${skeletonCards(6)}</div>
    </div>
    <div class="section">
      <div class="section-header">
        <h2 class="section-title font-syne">New Releases</h2>
        <span class="section-link">See All</span>
      </div>
      <div class="scroll-row" id="home-releases">${skeletonCards(5)}</div>
    </div>
    <div class="section">
      <div class="section-header">
        <h2 class="section-title font-syne">Top Artists</h2>
        <span class="section-link">See All</span>
      </div>
      <div class="scroll-row" id="home-artists">${skeletonCards(5)}</div>
    </div>
    <div class="section">
      <div class="section-header">
        <h2 class="section-title font-syne">Popular Right Now</h2>
        <span class="section-link">See All</span>
      </div>
      <div id="home-popular">${skeletonRows(5)}</div>
    </div>
  `;

  // Fetch trending songs
  apiSearchSongs('trending hindi songs', 0, 10).then(songs => {
    const el = document.getElementById('home-trending');
    if (el && songs.length) el.innerHTML = songs.map((s, i) => songCard(s, i)).join('');
    else if (el) el.innerHTML = MOCK_SONGS.slice(0, 8).map((s, i) => songCard(s, i)).join('');
  });

  // Fetch new releases
  apiSearchAlbums('new hindi songs 2024', 0, 8).then(albums => {
    const el = document.getElementById('home-releases');
    if (el && albums.length) el.innerHTML = albums.map((a, i) => albumCard(a, i)).join('');
    else if (el) el.innerHTML = MOCK_ALBUMS.map((a, i) => albumCard(a, i)).join('');
  });

  // Fetch top artists
  apiSearchArtists('hindi', 0, 8).then(artists => {
    const el = document.getElementById('home-artists');
    if (el && artists.length) el.innerHTML = artists.map((a, i) => artistCard(a, i)).join('');
    else if (el) el.innerHTML = MOCK_ARTISTS.map((a, i) => artistCard(a, i)).join('');
  });

  // Fetch popular songs
  apiSearchSongs('bollywood hits', 0, 8).then(songs => {
    const el = document.getElementById('home-popular');
    if (el && songs.length) el.innerHTML = songs.map((s, i) => songRow(s, i)).join('');
    else if (el) el.innerHTML = MOCK_SONGS.slice(0, 5).map((s, i) => songRow(s, i)).join('');
  });
}

// --- Search Page ---
function renderSearch() {
  const container = document.getElementById('page-search');
  container.innerHTML = `
    <div class="search-input-wrap" style="margin-bottom:24px">
      <span class="search-icon">${Icons.search}</span>
      <input type="text" class="search-input" id="search-field" placeholder="Search songs, artists, albums..." autofocus>
      <button class="search-clear" id="search-clear" onclick="clearSearch()">${Icons.x}</button>
    </div>
    <div class="tabs" id="search-tabs">
      <div class="tab active" data-tab="songs" onclick="switchSearchTab('songs')">Songs</div>
      <div class="tab" data-tab="albums" onclick="switchSearchTab('albums')">Albums</div>
      <div class="tab" data-tab="artists" onclick="switchSearchTab('artists')">Artists</div>
    </div>
    <div id="search-results">
      <div class="empty-state">
        ${Icons.search}
        <p>Search for songs, artists, or albums...</p>
      </div>
    </div>
  `;

  const input = document.getElementById('search-field');
  let timeout;
  input.addEventListener('input', () => {
    clearTimeout(timeout);
    const q = input.value.trim();
    document.getElementById('search-clear').classList.toggle('visible', q.length > 0);
    timeout = setTimeout(() => performSearch(q), 300);
  });

  setTimeout(() => input.focus(), 100);
}

let searchTab = 'songs';
function switchSearchTab(tab) {
  searchTab = tab;
  document.querySelectorAll('#search-tabs .tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  const q = document.getElementById('search-field')?.value?.trim();
  if (q) performSearch(q);
}

async function performSearch(query) {
  const container = document.getElementById('search-results');
  if (!query) {
    container.innerHTML = `<div class="empty-state">${Icons.search}<p>Search for songs, artists, or albums...</p></div>`;
    return;
  }

  // Show loading
  if (searchTab === 'songs') container.innerHTML = skeletonRows(6);
  else container.innerHTML = `<div class="scroll-row" style="flex-wrap:wrap;gap:20px">${skeletonCards(6)}</div>`;

  try {
    if (searchTab === 'songs') {
      const songs = await apiSearchSongs(query, 0, 20);
      container.innerHTML = songs.length
        ? songs.map((s, i) => songRow(s, i)).join('')
        : `<div class="empty-state">${Icons.music}<p>No songs found for "${query}"</p></div>`;
    } else if (searchTab === 'albums') {
      const albums = await apiSearchAlbums(query, 0, 15);
      container.innerHTML = albums.length
        ? `<div class="scroll-row" style="flex-wrap:wrap;gap:20px">${albums.map((a, i) => albumCard(a, i)).join('')}</div>`
        : `<div class="empty-state">${Icons.music}<p>No albums found for "${query}"</p></div>`;
    } else {
      const artists = await apiSearchArtists(query, 0, 15);
      container.innerHTML = artists.length
        ? `<div class="scroll-row" style="flex-wrap:wrap;gap:20px">${artists.map((a, i) => artistCard(a, i)).join('')}</div>`
        : `<div class="empty-state">${Icons.user}<p>No artists found for "${query}"</p></div>`;
    }
  } catch (err) {
    container.innerHTML = `<div class="empty-state">${Icons.music}<p>Search failed. Try again.</p></div>`;
  }
}

function clearSearch() {
  const input = document.getElementById('search-field');
  input.value = '';
  document.getElementById('search-clear').classList.remove('visible');
  document.getElementById('search-results').innerHTML = `<div class="empty-state">${Icons.search}<p>Search for songs, artists, or albums...</p></div>`;
  input.focus();
}

// --- Library Page ---
function renderLibrary() {
  const container = document.getElementById('page-library');
  const items = [
    { icon: Icons.music, name: 'Now Playing', desc: 'Current queue', page: 'home' },
    { icon: Icons.clock, name: 'Last Session', desc: `${playerState.history.length} songs`, page: 'home' },
    { icon: Icons.heart, name: 'Favorites', desc: `${playerState.favorites.size} songs`, page: 'favorites' },
    { icon: Icons.music, name: 'My Music', desc: 'Your collection', page: 'home' },
    { icon: Icons.download, name: 'Downloads', desc: 'Offline music', page: 'home' },
    { icon: Icons.playlist, name: 'Playlists', desc: `${MOCK_PLAYLISTS.length} playlists`, page: 'home' },
    { icon: Icons.barChart, name: 'Stats', desc: 'Your listening stats', page: 'home' },
  ];

  container.innerHTML = `
    <h1 class="text-h1 font-clash" style="margin-bottom:28px">Library</h1>
    <div class="library-menu">
      ${items.map(item => `
        <div class="library-item" onclick="navigateTo('${item.page}')">
          <div class="library-icon">${item.icon}</div>
          <div class="library-item-info">
            <div class="library-item-name">${item.name}</div>
            <div class="library-item-desc">${item.desc}</div>
          </div>
          <span class="chevron">${Icons.chevronRight}</span>
        </div>
      `).join('')}
    </div>
    <h2 class="text-h3 font-syne" style="margin:32px 0 16px">Your Playlists</h2>
    <div>
      ${MOCK_PLAYLISTS.map(pl => `
        <div class="playlist-card" onclick="navigateTo('playlist','${pl.id}')">
          <div class="playlist-card-art">
            <img src="${pl.coverUrl}" alt="${pl.name}" loading="lazy">
          </div>
          <div class="playlist-card-info">
            <div class="playlist-card-name">${pl.name}</div>
            <div class="playlist-card-count">${pl.songIds.length} songs</div>
          </div>
          <span class="chevron" style="color:var(--text-muted)">${Icons.chevronRight}</span>
        </div>
      `).join('')}
    </div>
  `;
}

// --- Favorites Page ---
function renderFavorites() {
  const container = document.getElementById('page-favorites');
  const favSongs = MOCK_SONGS.filter(s => playerState.favorites.has(s.id));

  container.innerHTML = `
    <h1 class="text-h1 font-clash" style="margin-bottom:8px">Favorites</h1>
    <p class="text-sec" style="margin-bottom:28px">${favSongs.length} songs</p>
    ${favSongs.length
      ? favSongs.map((s, i) => songRow(s, i)).join('')
      : `<div class="empty-state">${Icons.heart}<p>No favorites yet. Start liking songs to see them here.</p></div>`
    }
  `;
}

// --- Charts Page ---
function renderCharts() {
  const container = document.getElementById('page-charts');
  container.innerHTML = `
    <h1 class="text-h1 font-clash" style="margin-bottom:24px">Charts</h1>
    <div class="tabs" id="chart-tabs">
      <div class="tab active" data-tab="local" onclick="switchChartTab('local')">Local</div>
      <div class="tab" data-tab="global" onclick="switchChartTab('global')">Global</div>
    </div>
    <div id="chart-list">${skeletonRows(10)}</div>
  `;
  switchChartTab('local');
}

function switchChartTab(tab) {
  document.querySelectorAll('#chart-tabs .tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  const chartList = document.getElementById('chart-list');
  chartList.innerHTML = skeletonRows(10);
  const query = tab === 'global' ? 'top english songs 2024' : 'top hindi songs 2024';
  apiSearchSongs(query, 0, 20).then(songs => {
    if (songs.length) {
      chartList.innerHTML = songs.map((s, i) => chartRow(s, i)).join('');
    } else {
      chartList.innerHTML = MOCK_SONGS.map((s, i) => chartRow(s, i)).join('');
    }
  });
}

function chartRow(song, index) {
  return `
    <div class="chart-row stagger-item" style="animation-delay:${index * 0.04}s" onclick="playSongFromList('${song.id}')">
      <div class="chart-rank">${index + 1}</div>
      <div class="song-row-art"><img src="${song.coverUrl}" alt="${song.title}" loading="lazy"></div>
      <div class="song-row-info">
        <div class="song-row-title">${song.title}</div>
        <div class="song-row-artist">${song.artist}</div>
      </div>
      <div class="song-row-duration font-mono">${formatDuration(song.duration)}</div>
    </div>
  `;
}

// --- Settings Page ---
function renderSettings() {
  const container = document.getElementById('page-settings');
  const items = [
    { icon: Icons.palette, name: 'Theme', desc: 'Dark mode, accent colors', page: 'settings-theme' },
    { icon: Icons.headphones, name: 'Music & Playback', desc: 'Quality, autoplay', page: 'settings-playback' },
    { icon: Icons.download, name: 'Download', desc: 'Storage, quality', page: 'settings' },
    { icon: Icons.user, name: 'Account', desc: 'Profile, security', page: 'settings' },
    { icon: Icons.info, name: 'About', desc: 'Version 2.0.0', page: 'settings' },
  ];

  container.innerHTML = `
    <h1 class="text-h1 font-clash" style="margin-bottom:28px">Settings</h1>
    <div class="settings-group">
      ${items.map(item => `
        <div class="settings-item" onclick="navigateTo('${item.page}')">
          <div class="settings-item-left">
            <div class="settings-item-icon">${item.icon}</div>
            <div>
              <div class="settings-item-label">${item.name}</div>
              <div class="text-caption text-sec">${item.desc}</div>
            </div>
          </div>
          ${Icons.chevronRight}
        </div>
      `).join('')}
    </div>
  `;
}

// --- Settings Theme ---
function renderSettingsTheme() {
  const container = document.getElementById('page-settings-theme');
  const colors = [
    '#00E5CC', '#00FFA3', '#3B82F6', '#A855F7',
    '#FF6B9D', '#EF4444', '#F97316', '#EAB308',
    '#84CC16', '#06B6D4', '#8B5CF6', '#EC4899',
    '#14B8A6', '#6366F1', '#F43F5E', '#D946EF'
  ];

  container.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:28px">
      <button class="btn-icon" onclick="navigateTo('settings')">${Icons.chevronRight.replace('m9 18 6-6-6-6', 'm15 18-6-6 6-6')}</button>
      <h1 class="text-h1 font-clash">Theme</h1>
    </div>
    <div class="settings-group">
      <div class="toggle-wrap" onclick="this.querySelector('.toggle').classList.toggle('on')">
        <div><div class="toggle-label">Dark Mode</div><div class="toggle-sub">Use dark theme</div></div>
        <div class="toggle on"><div class="toggle-circle"></div></div>
      </div>
      <div class="toggle-wrap" onclick="this.querySelector('.toggle').classList.toggle('on')">
        <div><div class="toggle-label">Use System Theme</div><div class="toggle-sub">Match system appearance</div></div>
        <div class="toggle"><div class="toggle-circle"></div></div>
      </div>
    </div>
    <div class="settings-group">
      <div class="settings-group-title">Accent Color</div>
      <div class="color-grid">
        ${colors.map(c => `<div class="color-swatch ${c === '#00E5CC' ? 'active' : ''}" style="background:${c}" onclick="setAccentColor('${c}', this)"></div>`).join('')}
      </div>
    </div>
  `;
}

function setAccentColor(color, el) {
  document.documentElement.style.setProperty('--accent', color);
  document.documentElement.style.setProperty('--glow', color + '26');
  document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  showToast('Accent color updated');
}

// --- Settings Playback ---
function renderSettingsPlayback() {
  const container = document.getElementById('page-settings-playback');
  container.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:28px">
      <button class="btn-icon" onclick="navigateTo('settings')">${Icons.chevronRight.replace('m9 18 6-6-6-6', 'm15 18-6-6 6-6')}</button>
      <h1 class="text-h1 font-clash">Music & Playback</h1>
    </div>
    <div class="settings-group">
      <div class="settings-group-title">Language</div>
      <select class="select-field">
        <option>Hindi</option><option>English</option><option>Punjabi</option>
        <option>Tamil</option><option>Telugu</option><option>Bengali</option>
      </select>
    </div>
    <div class="settings-group">
      <div class="settings-group-title">Streaming Quality</div>
      <select class="select-field">
        <option>96 kbps</option><option>160 kbps</option><option selected>320 kbps</option>
      </select>
    </div>
    <div class="settings-group">
      <div class="settings-group-title">WiFi Quality</div>
      <select class="select-field">
        <option>96 kbps</option><option>160 kbps</option><option selected>320 kbps</option>
      </select>
    </div>
    <div class="settings-group">
      <div class="toggle-wrap" onclick="this.querySelector('.toggle').classList.toggle('on')">
        <div><div class="toggle-label">Autoplay</div><div class="toggle-sub">Play similar songs when queue ends</div></div>
        <div class="toggle on"><div class="toggle-circle"></div></div>
      </div>
      <div class="toggle-wrap" onclick="this.querySelector('.toggle').classList.toggle('on')">
        <div><div class="toggle-label">Load Last Session</div><div class="toggle-sub">Resume where you left off</div></div>
        <div class="toggle on"><div class="toggle-circle"></div></div>
      </div>
      <div class="toggle-wrap" onclick="this.querySelector('.toggle').classList.toggle('on')">
        <div><div class="toggle-label">Cache Songs</div><div class="toggle-sub">Store recently played songs</div></div>
        <div class="toggle"><div class="toggle-circle"></div></div>
      </div>
    </div>
  `;
}

// --- Album Detail ---
async function renderAlbum(id) {
  const container = document.getElementById('page-album');
  container.innerHTML = `<div style="padding:20px">${skeletonRows(6)}</div>`;

  // Try API first, fallback to mock
  let album = await apiGetAlbumById(id);
  if (!album) {
    album = getAlbumById(id);
    if (!album) { container.innerHTML = `<div class="empty-state"><p>Album not found</p></div>`; return; }
  }
  const songs = album.songs || [];
  // Store songs for playback
  window._currentPageSongs = songs;

  container.innerHTML = `
    <div class="detail-hero">
      <div class="detail-hero-art"><img src="${album.coverUrl}" alt="${album.title}" loading="lazy"></div>
      <div class="detail-hero-info">
        <div class="detail-hero-label">Album</div>
        <h1 class="detail-hero-title">${album.title}</h1>
        <div class="detail-hero-meta">${album.artist} · ${album.year} · ${songs.length} songs</div>
        <div class="detail-hero-actions">
          <button class="btn btn-primary" onclick="playPageSongs(0)">${Icons.play} Play All</button>
          <button class="btn btn-secondary" onclick="playPageSongs(-1)">${Icons.shuffle} Shuffle</button>
        </div>
      </div>
    </div>
    <div>
      ${songs.map((s, i) => songRow(s, i, true)).join('')}
    </div>
  `;
}

// --- Artist Detail ---
async function renderArtist(id) {
  const container = document.getElementById('page-artist');
  container.innerHTML = `<div style="padding:20px">${skeletonRows(6)}</div>`;

  // Try API first, fallback to mock
  let artist = await apiGetArtistById(id, 15, 5);
  if (!artist) {
    artist = getArtistById(id);
    if (!artist) { container.innerHTML = `<div class="empty-state"><p>Artist not found</p></div>`; return; }
  }
  const songs = artist.topSongs || artist.allSongs || [];
  window._currentPageSongs = songs;

  container.innerHTML = `
    <div class="detail-hero">
      <div class="detail-hero-art circle"><img src="${artist.imageUrl}" alt="${artist.name}" loading="lazy"></div>
      <div class="detail-hero-info">
        <div class="detail-hero-label">Artist</div>
        <h1 class="detail-hero-title">${artist.name}</h1>
        <div class="detail-hero-meta">${formatFollowers(artist.followers)} followers</div>
        <div class="detail-hero-actions">
          <button class="btn btn-primary" onclick="playPageSongs(0)">${Icons.play} Play All</button>
          <button class="btn btn-secondary" onclick="playPageSongs(-1)">${Icons.shuffle} Shuffle</button>
        </div>
      </div>
    </div>
    <div class="section">
      <div class="section-header"><h2 class="section-title font-syne">Top Songs</h2></div>
      <div>${songs.map((s, i) => songRow(s, i, true)).join('')}</div>
    </div>
    ${artist.topAlbums && artist.topAlbums.length ? `
    <div class="section">
      <div class="section-header"><h2 class="section-title font-syne">Albums</h2></div>
      <div class="scroll-row">${artist.topAlbums.map((a, i) => albumCard(a, i)).join('')}</div>
    </div>` : ''}
  `;
}

// --- Playlist Detail ---
function renderPlaylistPage(id) {
  const container = document.getElementById('page-playlist');
  const pl = getPlaylistById(id);
  if (!pl) return;

  container.innerHTML = `
    <div class="detail-hero">
      <div class="detail-hero-art"><img src="${pl.coverUrl}" alt="${pl.name}" loading="lazy"></div>
      <div class="detail-hero-info">
        <div class="detail-hero-label">Playlist</div>
        <h1 class="detail-hero-title">${pl.name}</h1>
        <div class="detail-hero-meta">${pl.songs.length} songs</div>
        <div class="detail-hero-actions">
          <button class="btn btn-primary" onclick="playPlaylist([${pl.songs.map(s => `getSongById('${s.id}')`).join(',')}])">${Icons.play} Play All</button>
          <button class="btn btn-secondary">${Icons.shuffle} Shuffle</button>
        </div>
      </div>
    </div>
    <div id="playlist-songs">
      ${pl.songs.map((s, i) => `
        <div class="song-row stagger-item" style="animation-delay:${i * 0.04}s" data-id="${s.id}">
          <div class="drag-handle">${Icons.grip}</div>
          <div class="song-row-art" onclick="playSongFromList('${s.id}')"><img src="${s.coverUrl}" alt="${s.title}" loading="lazy"></div>
          <div class="song-row-info" onclick="playSongFromList('${s.id}')">
            <div class="song-row-title">${s.title}</div>
            <div class="song-row-artist">${s.artist}</div>
          </div>
          <div class="song-row-duration font-mono">${formatDuration(s.duration)}</div>
        </div>
      `).join('')}
    </div>
  `;
}

// --- Component Generators ---
function songCard(song, index) {
  return `
    <div class="song-card stagger-item" style="animation-delay:${index * 0.04}s" onclick="playSongFromList('${song.id}')">
      <div class="song-card-art">
        <img src="${song.coverUrl}" alt="${song.title}" loading="lazy">
        <div class="song-card-overlay">
          <div class="song-card-play">${Icons.play}</div>
        </div>
      </div>
      <div class="song-card-info">
        <div class="song-card-title">${song.title}</div>
        <div class="song-card-artist">${song.artist}</div>
      </div>
    </div>
  `;
}

function songRow(song, index, numbered = false) {
  const isPlaying = playerState.currentSong?.id === song.id;
  return `
    <div class="song-row stagger-item ${isPlaying ? 'playing' : ''}" style="animation-delay:${index * 0.04}s" onclick="playSongFromList('${song.id}')">
      ${numbered ? `<div class="song-row-num">${index + 1}</div>` : ''}
      <div class="song-row-art">
        ${isPlaying && playerState.isPlaying
      ? `<div class="visualizer">${Array(5).fill('<div class="visualizer-bar"></div>').join('')}</div>`
      : `<img src="${song.coverUrl}" alt="${song.title}" loading="lazy">`
    }
      </div>
      <div class="song-row-info">
        <div class="song-row-title">${song.title}</div>
        <div class="song-row-artist">${song.artist}</div>
      </div>
      <div class="song-row-duration font-mono">${formatDuration(song.duration)}</div>
      <div class="song-row-actions">
        <button onclick="event.stopPropagation(); toggleFavorite('${song.id}')" class="${isFavorite(song.id) ? 'liked' : ''}">
          ${isFavorite(song.id) ? Icons.heartFill : Icons.heart}
        </button>
        <button onclick="event.stopPropagation()">${Icons.moreVert}</button>
      </div>
    </div>
  `;
}

function albumCard(album, index) {
  return `
    <div class="album-card stagger-item" style="animation-delay:${index * 0.04}s" onclick="navigateTo('album','${album.id}')">
      <div class="album-card-art"><img src="${album.coverUrl}" alt="${album.title}" loading="lazy"></div>
      <div class="album-card-info">
        <div class="album-card-title">${album.title}</div>
        <div class="album-card-year text-sec">${album.year}</div>
      </div>
    </div>
  `;
}

function artistCard(artist, index) {
  return `
    <div class="artist-card stagger-item" style="animation-delay:${index * 0.04}s" onclick="navigateTo('artist','${artist.id}')">
      <div class="artist-card-art"><img src="${artist.imageUrl}" alt="${artist.name}" loading="lazy"></div>
      <div class="artist-card-name">${artist.name}</div>
    </div>
  `;
}

// --- Play song from any list ---
async function playSongFromList(songId) {
  // First check if we already have this song with downloadUrl (from API)
  let song = window._currentPageSongs?.find(s => s.id === songId);

  // Try mock data as fallback
  if (!song) song = getSongById(songId);

  // If no downloadUrl, fetch full details from API
  if (!song || !song.downloadUrl || !song.downloadUrl.length) {
    showToast('Loading...');
    const apiSong = await apiGetSongById(songId);
    if (apiSong) song = apiSong;
  }

  if (!song) { showToast('Song not found'); return; }

  // Build queue from current page songs
  if (window._currentPageSongs && window._currentPageSongs.length) {
    playerState.queue = [...window._currentPageSongs];
  }
  if (!playerState.queue.find(s => s.id === songId)) {
    playerState.queue.push(song);
  }
  playSong(song);
}

// --- Play all songs from current page ---
function playPageSongs(startIndex) {
  const songs = window._currentPageSongs || [];
  if (!songs.length) return;
  if (startIndex === -1) {
    // Shuffle
    const shuffled = [...songs].sort(() => Math.random() - 0.5);
    playPlaylist(shuffled, 0);
  } else {
    playPlaylist(songs, startIndex);
  }
}

// --- UI Updates ---
function updatePlayerBar() {
  const bar = document.getElementById('player-bar');
  const song = playerState.currentSong;

  if (!song) {
    bar.classList.add('empty');
    return;
  }
  bar.classList.remove('empty');

  document.getElementById('pb-art').src = song.coverUrl;
  document.getElementById('pb-title').textContent = song.title;
  document.getElementById('pb-artist').textContent = song.artist;
  document.getElementById('pb-play-icon').innerHTML = playerState.isPlaying ? Icons.pause : Icons.play;

  const pbPlayMobile = document.getElementById('pb-play-icon-mobile');
  if (pbPlayMobile) pbPlayMobile.innerHTML = playerState.isPlaying ? Icons.pause : Icons.play;

  document.getElementById('pb-shuffle').classList.toggle('active', playerState.shuffle);
  document.getElementById('pb-repeat').classList.toggle('active', playerState.repeat !== 'none');

  // Like button
  const likeBtn = document.getElementById('pb-like');
  if (likeBtn) {
    likeBtn.innerHTML = isFavorite(song.id) ? Icons.heartFill : Icons.heart;
    likeBtn.classList.toggle('liked', isFavorite(song.id));
  }

  // Full player
  updateFullPlayer();
}

function updateProgressUI() {
  const fill = document.getElementById('pb-progress-fill');
  const currTime = document.getElementById('pb-time-current');
  const totalTime = document.getElementById('pb-time-total');
  const fpFill = document.getElementById('fp-progress-fill');
  const fpCurr = document.getElementById('fp-time-current');
  const fpTotal = document.getElementById('fp-time-total');

  if (fill) fill.style.width = playerState.progress + '%';
  if (currTime) currTime.textContent = formatDuration(Math.floor(playerState.currentTime));
  if (totalTime) totalTime.textContent = formatDuration(Math.floor(playerState.duration || playerState.currentSong?.duration || 0));

  if (fpFill) fpFill.style.width = playerState.progress + '%';
  if (fpCurr) fpCurr.textContent = formatDuration(Math.floor(playerState.currentTime));
  if (fpTotal) fpTotal.textContent = formatDuration(Math.floor(playerState.duration || playerState.currentSong?.duration || 0));
}

function updateFullPlayer() {
  const song = playerState.currentSong;
  if (!song) return;

  const fpArt = document.getElementById('fp-art');
  const fpBg = document.getElementById('fp-bg-img');
  const fpTitle = document.getElementById('fp-title');
  const fpArtist = document.getElementById('fp-artist');
  const fpPlayIcon = document.getElementById('fp-play-icon');
  const fpArtWrap = document.getElementById('fp-art-wrap');

  const fpShuffle = document.getElementById('fp-shuffle');
  const fpRepeat = document.getElementById('fp-repeat');

  if (fpArt) fpArt.src = song.coverUrl;
  if (fpBg) fpBg.src = song.coverUrl;
  if (fpTitle) fpTitle.textContent = song.title;
  if (fpArtist) fpArtist.textContent = song.artist;
  if (fpPlayIcon) fpPlayIcon.innerHTML = playerState.isPlaying ? Icons.pause : Icons.play;
  if (fpArtWrap) fpArtWrap.classList.toggle('playing', playerState.isPlaying);
  if (fpShuffle) fpShuffle.classList.toggle('active', playerState.shuffle);
  if (fpRepeat) fpRepeat.classList.toggle('active', playerState.repeat !== 'none');
}

// --- Progress bar click to seek ---
function setupProgressSeek(trackId) {
  const track = document.getElementById(trackId);
  if (!track) return;

  let dragging = false;

  function handleSeek(e) {
    const rect = track.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    seekTo(pct);
  }

  track.addEventListener('mousedown', (e) => { dragging = true; handleSeek(e); });
  document.addEventListener('mousemove', (e) => { if (dragging) handleSeek(e); });
  document.addEventListener('mouseup', () => { dragging = false; });
  track.addEventListener('click', handleSeek);
}

// --- Volume slider ---
function setupVolumeSlider() {
  const slider = document.getElementById('volume-slider');
  if (!slider) return;

  let dragging = false;

  function handleVol(e) {
    const rect = slider.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    setVolume(Math.round(pct));
    document.getElementById('volume-fill').style.width = pct + '%';
  }

  slider.addEventListener('mousedown', (e) => { dragging = true; handleVol(e); });
  document.addEventListener('mousemove', (e) => { if (dragging) handleVol(e); });
  document.addEventListener('mouseup', () => { dragging = false; });
}

// --- Sidebar mobile ---
function openSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebar-overlay').classList.add('visible');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('visible');
}

// --- Auth pages ---
function showLogin() {
  document.getElementById('auth-login').classList.add('active');
  document.getElementById('auth-register').classList.remove('active');
}

function showRegister() {
  document.getElementById('auth-register').classList.add('active');
  document.getElementById('auth-login').classList.remove('active');
}

function loginSubmit(e) {
  e.preventDefault();
  document.getElementById('auth-login').classList.remove('active');
  showToast('Welcome back!');
}

function registerSubmit(e) {
  e.preventDefault();
  document.getElementById('auth-register').classList.remove('active');
  showToast('Account created!');
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  // Subscribe to state changes
  subscribe(updatePlayerBar);

  // Render initial page
  renderHome();

  // Setup progress seek
  setupProgressSeek('pb-progress-track');
  setupProgressSeek('fp-progress-track');
  setupVolumeSlider();

  // Player bar initial state
  updatePlayerBar();
});

// --- Queue Panel ---
function toggleQueuePanel() {
  const panel = document.getElementById('queue-panel');
  const overlay = document.getElementById('queue-panel-overlay');
  const isOpen = panel.classList.contains('open');
  if (isOpen) {
    panel.classList.remove('open');
    overlay.classList.remove('visible');
  } else {
    renderQueuePanel();
    panel.classList.add('open');
    overlay.classList.add('visible');
  }
}

function renderQueuePanel() {
  const list = document.getElementById('queue-panel-list');
  if (!list) return;
  if (playerState.queue.length === 0) {
    list.innerHTML = '<div class="empty-state" style="padding:30px"><p>Queue is empty</p></div>';
    return;
  }
  list.innerHTML = playerState.queue.map((s, i) => {
    const isCurrent = playerState.currentSong && playerState.currentSong.id === s.id;
    return '<div class="song-row ' + (isCurrent ? 'playing' : '') + '" style="padding:10px 16px" onclick="playSong(playerState.queue[' + i + ']); renderQueuePanel()">' +
      '<div class="song-row-art" style="width:40px;height:40px">' +
      (isCurrent && playerState.isPlaying
        ? '<div class="visualizer" style="width:40px;height:40px"><div class="visualizer-bar"></div><div class="visualizer-bar"></div><div class="visualizer-bar"></div><div class="visualizer-bar"></div></div>'
        : '<img src="' + s.coverUrl + '" alt="' + s.title + '" loading="lazy" style="width:40px;height:40px;border-radius:6px;object-fit:cover">') +
      '</div>' +
      '<div class="song-row-info">' +
      '<div class="song-row-title" style="font-size:13px">' + s.title + '</div>' +
      '<div class="song-row-artist" style="font-size:11px">' + s.artist + '</div>' +
      '</div>' +
      '<button onclick="event.stopPropagation(); removeFromQueue(&#39;' + s.id + '&#39;); renderQueuePanel()" style="color:var(--text-muted);padding:4px">' +
      '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>' +
      '</button>' +
      '</div>';
  }).join('');
}

// --- Download Current Song ---
async function downloadCurrentSong() {
  const song = playerState.currentSong;
  if (!song) { showToast('No song playing'); return; }
  if (!song.downloadUrl || !song.downloadUrl.length) {
    showToast('Download not available');
    return;
  }
  const url = getStreamUrl(song.downloadUrl, playerState.quality);
  if (url) {
    showToast('Starting download...');
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('Network response was not ok');
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = blobUrl;
      const safeTitle = song.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
      const safeArtist = song.artist.replace(/[^a-z0-9]/gi, '_').toLowerCase();
      a.download = `${safeTitle}_${safeArtist}.mp4`;

      document.body.appendChild(a);
      a.click();

      window.URL.revokeObjectURL(blobUrl);
      document.body.removeChild(a);
      showToast('Download complete!');
    } catch (error) {
      console.error('Download failed:', error);
      // Fallback if CORS blocks it
      window.open(url, '_blank');
      showToast('Opened in new tab due to CORS');
    }
  } else {
    showToast('Download not available');
  }
}