// Playlist completa com variedade de gêneros
const songs = [
    // Sertanejo
    {
        id: 1,
        title: "Céu Explica Tudo",
        artist: "Henrique",
        genre: "sertanejo",
        cover: "images/ceu-explica.jpg",
        duration: "3:45",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        id: 2,
        title: "White Noise",
        artist: "SleepyJohn",
        genre: "sertanejo",
        cover: "images/white-noise.jpg",
        duration: "4:12",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        id: 3,
        title: "Coração Cigano",
        artist: "Luan Santana",
        genre: "sertanejo",
        cover: "images/capa-sertanejo.jpg",
        duration: "3:28",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        id: 4,
        title: "Chorar por Amor",
        artist: "Jorge & Mateus",
        genre: "sertanejo",
        cover: "images/capa-sertanejo.jpg",
        duration: "3:52",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    },
    {
        id: 5,
        title: "Cuida Bem Dela",
        artist: "Henrique & Juliano",
        genre: "sertanejo",
        cover: "images/capa-sertanejo.jpg",
        duration: "3:18",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    },
    
    // Funk
    {
        id: 6,
        title: "Baile de Favela",
        artist: "MC João",
        genre: "funk",
        cover: "images/capa-funk.jpg",
        duration: "2:58",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
    },
    {
        id: 7,
        title: "Senta Danada",
        artist: "MC Kevinho",
        genre: "funk",
        cover: "images/capa-funk.jpg",
        duration: "3:05",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
    },
    {
        id: 8,
        title: "Bum Bum Tam Tam",
        artist: "MC Fioti",
        genre: "funk",
        cover: "images/capa-funk.jpg",
        duration: "3:35",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
    },
    {
        id: 9,
        title: "Vai Malandra",
        artist: "Anitta, MC Zaac",
        genre: "funk",
        cover: "images/capa-funk.jpg",
        duration: "3:42",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3"
    },
    {
        id: 10,
        title: "Olha a Explosão",
        artist: "MC Kevinho",
        genre: "funk",
        cover: "images/capa-funk.jpg",
        duration: "2:42",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3"
    },
    
    // Pop
    {
        id: 11,
        title: "Blinding Lights",
        artist: "The Weeknd",
        genre: "pop",
        cover: "images/capa-pop.jpg",
        duration: "3:20",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3"
    },
    {
        id: 12,
        title: "Shape of You",
        artist: "Ed Sheeran",
        genre: "pop",
        cover: "images/capa-pop.jpg",
        duration: "3:54",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3"
    },
    {
        id: 13,
        title: "Levitating",
        artist: "Dua Lipa",
        genre: "pop",
        cover: "images/capa-pop.jpg",
        duration: "3:23",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3"
    },
    
    // Rock
    {
        id: 14,
        title: "Bohemian Rhapsody",
        artist: "Queen",
        genre: "rock",
        cover: "images/capa-rock.jpg",
        duration: "5:55",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3"
    },
    {
        id: 15,
        title: "Sweet Child O' Mine",
        artist: "Guns N' Roses",
        genre: "rock",
        cover: "images/capa-rock.jpg",
        duration: "5:56",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3"
    },
    {
        id: 16,
        title: "Smells Like Teen Spirit",
        artist: "Nirvana",
        genre: "rock",
        cover: "images/capa-rock.jpg",
        duration: "5:01",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3"
    },
    
    // Eletrônica
    {
        id: 17,
        title: "Strobe",
        artist: "Deadmau5",
        genre: "eletronica",
        cover: "images/capa-eletronica.jpg",
        duration: "10:34",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3"
    },
    {
        id: 18,
        title: "Titanium",
        artist: "David Guetta",
        genre: "eletronica",
        cover: "images/capa-eletronica.jpg",
        duration: "4:05",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-18.mp3"
    },
    {
        id: 19,
        title: "Wake Me Up",
        artist: "Avicii",
        genre: "eletronica",
        cover: "images/capa-eletronica.jpg",
        duration: "4:07",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-19.mp3"
    },
    
    // MPB
    {
        id: 20,
        title: "Trem Bala",
        artist: "Ana Vilela",
        genre: "mpb",
        cover: "images/capa-mpb.jpg",
        duration: "3:58",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-20.mp3"
    },
    {
        id: 21,
        title: "Epitáfio",
        artist: "Titãs",
        genre: "rock",
        cover: "images/capa-rock.jpg",
        duration: "4:12",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    
    // Rap
    {
        id: 22,
        title: "Lose Yourself",
        artist: "Eminem",
        genre: "rap",
        cover: "images/capa-rap.jpg",
        duration: "5:26",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        id: 23,
        title: "Sicko Mode",
        artist: "Travis Scott",
        genre: "rap",
        cover: "images/capa-rap.jpg",
        duration: "5:12",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    }
];

// Elementos DOM
const audio = document.getElementById('audio');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const currentTimeSpan = document.getElementById('currentTime');
const durationSpan = document.getElementById('duration');
const volumeSlider = document.getElementById('volumeSlider');
const currentCover = document.getElementById('currentCover');
const currentTitle = document.getElementById('currentTitle');
const currentArtist = document.getElementById('currentArtist');
const playlistContainer = document.getElementById('playlist');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const searchInput = document.getElementById('searchInput');
const globalSearch = document.getElementById('globalSearch');
const featuredGrid = document.getElementById('featuredGrid');
const searchResults = document.getElementById('searchResults');
const totalSongsSpan = document.getElementById('totalSongs');
const totalDurationSpan = document.getElementById('totalDuration');
const likedSongsSpan = document.getElementById('likedSongs');
const favoritesList = document.getElementById('favoritesList');

// Variáveis de estado
let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let currentGenre = 'all';
let likedSongs = JSON.parse(localStorage.getItem('likedSongs')) || [];
let currentPlaylist = [...songs];

// Salvar favoritos no localStorage
function saveLikedSongs() {
    localStorage.setItem('likedSongs', JSON.stringify(likedSongs));
}

// Alternar like
function toggleLike(songId) {
    const index = likedSongs.indexOf(songId);
    if (index === -1) {
        likedSongs.push(songId);
    } else {
        likedSongs.splice(index, 1);
    }
    saveLikedSongs();
    renderPlaylist();
    renderFavorites();
    updateStats();
}

// Verificar se música é curtida
function isLiked(songId) {
    return likedSongs.includes(songId);
}

// Atualizar estatísticas
function updateStats() {
    totalSongsSpan.textContent = currentPlaylist.length;
    const totalMinutes = currentPlaylist.reduce((total, song) => {
        const [minutes, seconds] = song.duration.split(':');
        return total + parseInt(minutes) + parseInt(seconds) / 60;
    }, 0);
    totalDurationSpan.textContent = Math.floor(totalMinutes / 60);
    likedSongsSpan.textContent = likedSongs.length;
}

// Renderizar destaques
function renderFeatured() {
    const featured = songs.slice(0, 6);
    featuredGrid.innerHTML = featured.map(song => `
        <div class="featured-card" onclick="playSongById(${song.id})">
            <img src="${song.cover}" alt="${song.title}">
            <h4>${song.title}</h4>
            <p>${song.artist}</p>
        </div>
    `).join('');
}

// Renderizar playlist
function renderPlaylist() {
    let filteredSongs = currentGenre === 'all' 
        ? [...currentPlaylist] 
        : currentPlaylist.filter(song => song.genre === currentGenre);
    
    if (searchInput.value) {
        const searchTerm = searchInput.value.toLowerCase();
        filteredSongs = filteredSongs.filter(song => 
            song.title.toLowerCase().includes(searchTerm) || 
            song.artist.toLowerCase().includes(searchTerm)
        );
    }
    
    playlistContainer.innerHTML = filteredSongs.map((song, idx) => {
        const originalIndex = currentPlaylist.findIndex(s => s.id === song.id);
        const isActive = originalIndex === currentSongIndex;
        const liked = isLiked(song.id);
        
        return `
            <div class="playlist-item ${isActive ? 'active' : ''}" data-id="${song.id}" data-index="${originalIndex}">
                <img src="${song.cover}" alt="${song.title}">
                <div class="playlist-item-info">
                    <div class="playlist-item-title">${song.title}</div>
                    <div class="playlist-item-artist">${song.artist}</div>
                </div>
                <span class="playlist-item-genre">${song.genre}</span>
                <div class="playlist-item-duration">${song.duration}</div>
                <button class="playlist-item-like ${liked ? 'liked' : ''}" data-id="${song.id}">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        `;
    }).join('');
    
    // Adicionar eventos
    document.querySelectorAll('.playlist-item').forEach(item => {
        item.addEventListener('click', (e) => {
            if (!e.target.closest('.playlist-item-like')) {
                const id = parseInt(item.dataset.id);
                playSongById(id);
            }
        });
    });
    
    document.querySelectorAll('.playlist-item-like').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            toggleLike(id);
        });
    });
}

// Renderizar favoritos
function renderFavorites() {
    const favoriteSongs = songs.filter(song => likedSongs.includes(song.id));
    favoritesList.innerHTML = favoriteSongs.map(song => `
        <div class="playlist-item" onclick="playSongById(${song.id})">
            <img src="${song.cover}" alt="${song.title}">
            <div class="playlist-item-info