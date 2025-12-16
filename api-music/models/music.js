// In-memory storage for musics
let musics = [
  { id: 1, title: 'Bohemian Rhapsody', artist: 'Queen', album: 'A Night at the Opera', year: 1975 },
  { id: 2, title: 'Imagine', artist: 'John Lennon', album: 'Imagine', year: 1971 },
  { id: 3, title: 'Hotel California', artist: 'Eagles', album: 'Hotel California', year: 1977 }
];

let nextId = 4;

// Get all musics
const getAllMusics = () => {
  return musics;
};

// Get music by ID
const getMusicById = (id) => {
  return musics.find(m => m.id === id);
};

// Create new music
const createMusic = (musicData) => {
  const newMusic = {
    id: nextId++,
    title: musicData.title,
    artist: musicData.artist,
    album: musicData.album || '',
    year: musicData.year || null
  };
  musics.push(newMusic);
  return newMusic;
};

// Update music
const updateMusic = (id, musicData) => {
  const index = musics.findIndex(m => m.id === id);
  if (index === -1) return null;
  
  musics[index] = {
    id,
    title: musicData.title,
    artist: musicData.artist,
    album: musicData.album || '',
    year: musicData.year || null
  };
  return musics[index];
};

// Delete music
const deleteMusic = (id) => {
  const index = musics.findIndex(m => m.id === id);
  if (index === -1) return null;
  
  const deletedMusic = musics.splice(index, 1)[0];
  return deletedMusic;
};

module.exports = {
  getAllMusics,
  getMusicById,
  createMusic,
  updateMusic,
  deleteMusic
};
