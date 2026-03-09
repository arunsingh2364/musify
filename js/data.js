// ============================================================
//  MUSIFY — MOCK DATA
// ============================================================

const MOCK_SONGS = [
  { id: '1', title: 'Midnight Mirage', artist: 'Luna Eclipse', album: 'Neon Horizons', duration: 234, coverUrl: 'https://picsum.photos/seed/s1/400/400', language: 'English' },
  { id: '2', title: 'Velvet Thunder', artist: 'Storm Collective', album: 'Electric Pulse', duration: 198, coverUrl: 'https://picsum.photos/seed/s2/400/400', language: 'English' },
  { id: '3', title: 'Ocean Drive', artist: 'Sunset Waves', album: 'Coastal Dreams', duration: 267, coverUrl: 'https://picsum.photos/seed/s3/400/400', language: 'English' },
  { id: '4', title: 'Stardust Memory', artist: 'Nebula Five', album: 'Cosmic Voyage', duration: 312, coverUrl: 'https://picsum.photos/seed/s4/400/400', language: 'English' },
  { id: '5', title: 'Neon Heartbeat', artist: 'Pixel Dreams', album: 'Digital Love', duration: 189, coverUrl: 'https://picsum.photos/seed/s5/400/400', language: 'English' },
  { id: '6', title: 'Golden Hour', artist: 'Amber Skies', album: 'Daylight Fades', duration: 245, coverUrl: 'https://picsum.photos/seed/s6/400/400', language: 'English' },
  { id: '7', title: 'Crystal Echoes', artist: 'Luna Eclipse', album: 'Neon Horizons', duration: 278, coverUrl: 'https://picsum.photos/seed/s7/400/400', language: 'English' },
  { id: '8', title: 'Phantom Streets', artist: 'Dark Velvet', album: 'Shadow City', duration: 203, coverUrl: 'https://picsum.photos/seed/s8/400/400', language: 'English' },
  { id: '9', title: 'Aurora Borealis', artist: 'Northern Lights', album: 'Arctic Glow', duration: 356, coverUrl: 'https://picsum.photos/seed/s9/400/400', language: 'English' },
  { id: '10', title: 'Electric Dream', artist: 'Synth Wave', album: 'Retro Future', duration: 224, coverUrl: 'https://picsum.photos/seed/s10/400/400', language: 'English' },
  { id: '11', title: 'Rainy Jazz', artist: 'Smooth Collective', album: 'Urban Nights', duration: 298, coverUrl: 'https://picsum.photos/seed/s11/400/400', language: 'English' },
  { id: '12', title: 'Desert Wind', artist: 'Sand Dunes', album: 'Sahara Nights', duration: 187, coverUrl: 'https://picsum.photos/seed/s12/400/400', language: 'English' },
  { id: '13', title: 'Tokyo Drift', artist: 'Neon Tokyo', album: 'City Lights', duration: 215, coverUrl: 'https://picsum.photos/seed/s13/400/400', language: 'Japanese' },
  { id: '14', title: 'Moonlit Sonata', artist: 'Classical Fusion', album: 'Timeless', duration: 342, coverUrl: 'https://picsum.photos/seed/s14/400/400', language: 'English' },
  { id: '15', title: 'Cyber Pulse', artist: 'Pixel Dreams', album: 'Digital Love', duration: 176, coverUrl: 'https://picsum.photos/seed/s15/400/400', language: 'English' },
];

const MOCK_ALBUMS = [
  { id: 'a1', title: 'Neon Horizons', artist: 'Luna Eclipse', coverUrl: 'https://picsum.photos/seed/al1/400/400', year: 2024, songIds: ['1', '7'] },
  { id: 'a2', title: 'Electric Pulse', artist: 'Storm Collective', coverUrl: 'https://picsum.photos/seed/al2/400/400', year: 2024, songIds: ['2'] },
  { id: 'a3', title: 'Coastal Dreams', artist: 'Sunset Waves', coverUrl: 'https://picsum.photos/seed/al3/400/400', year: 2023, songIds: ['3'] },
  { id: 'a4', title: 'Digital Love', artist: 'Pixel Dreams', coverUrl: 'https://picsum.photos/seed/al4/400/400', year: 2024, songIds: ['5', '15'] },
  { id: 'a5', title: 'Shadow City', artist: 'Dark Velvet', coverUrl: 'https://picsum.photos/seed/al5/400/400', year: 2023, songIds: ['8'] },
];

const MOCK_ARTISTS = [
  { id: 'ar1', name: 'Luna Eclipse', imageUrl: 'https://picsum.photos/seed/art1/400/400', followers: 284500, songIds: ['1', '7'] },
  { id: 'ar2', name: 'Pixel Dreams', imageUrl: 'https://picsum.photos/seed/art2/400/400', followers: 192300, songIds: ['5', '15'] },
  { id: 'ar3', name: 'Storm Collective', imageUrl: 'https://picsum.photos/seed/art3/400/400', followers: 156800, songIds: ['2'] },
  { id: 'ar4', name: 'Sunset Waves', imageUrl: 'https://picsum.photos/seed/art4/400/400', followers: 98200, songIds: ['3'] },
  { id: 'ar5', name: 'Dark Velvet', imageUrl: 'https://picsum.photos/seed/art5/400/400', followers: 121700, songIds: ['8'] },
];

const MOCK_PLAYLISTS = [
  { id: 'p1', name: 'Late Night Vibes', coverUrl: 'https://picsum.photos/seed/pl1/400/400', songIds: ['1', '3', '6', '9', '11'] },
  { id: 'p2', name: 'Workout Energy', coverUrl: 'https://picsum.photos/seed/pl2/400/400', songIds: ['2', '5', '10', '12', '15'] },
  { id: 'p3', name: 'Chill Mornings', coverUrl: 'https://picsum.photos/seed/pl3/400/400', songIds: ['4', '7', '8', '13', '14'] },
];

function getSongById(id) {
  return MOCK_SONGS.find(s => s.id === id);
}

function getAlbumById(id) {
  const album = MOCK_ALBUMS.find(a => a.id === id);
  if (album) {
    album.songs = album.songIds.map(getSongById).filter(Boolean);
  }
  return album;
}

function getArtistById(id) {
  const artist = MOCK_ARTISTS.find(a => a.id === id);
  if (artist) {
    artist.topSongs = artist.songIds.map(getSongById).filter(Boolean);
    // add all songs by this artist
    artist.allSongs = MOCK_SONGS.filter(s => s.artist === artist.name);
  }
  return artist;
}

function getPlaylistById(id) {
  const pl = MOCK_PLAYLISTS.find(p => p.id === id);
  if (pl) {
    pl.songs = pl.songIds.map(getSongById).filter(Boolean);
  }
  return pl;
}

function formatDuration(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function formatFollowers(num) {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}
