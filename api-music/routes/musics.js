const express = require('express');
const router = express.Router();
const Music = require('../models/music');

// GET all musics
router.get('/', (req, res) => {
  const musics = Music.getAllMusics();
  res.json({
    success: true,
    count: musics.length,
    data: musics
  });
});

// GET single music by ID
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const music = Music.getMusicById(id);
  
  if (!music) {
    return res.status(404).json({
      success: false,
      message: `Music with id ${id} not found`
    });
  }
  
  res.json({
    success: true,
    data: music
  });
});

// POST create new music
router.post('/', (req, res) => {
  const { title, artist, album, year } = req.body;
  
  // Basic validation
  if (!title || !artist) {
    return res.status(400).json({
      success: false,
      message: 'Title and artist are required'
    });
  }
  
  const newMusic = Music.createMusic({ title, artist, album, year });
  
  res.status(201).json({
    success: true,
    message: 'Music created successfully',
    data: newMusic
  });
});

// PUT update music by ID
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, artist, album, year } = req.body;
  
  // Basic validation
  if (!title || !artist) {
    return res.status(400).json({
      success: false,
      message: 'Title and artist are required'
    });
  }
  
  const updatedMusic = Music.updateMusic(id, { title, artist, album, year });
  
  if (!updatedMusic) {
    return res.status(404).json({
      success: false,
      message: `Music with id ${id} not found`
    });
  }
  
  res.json({
    success: true,
    message: 'Music updated successfully',
    data: updatedMusic
  });
});

// DELETE music by ID
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const deletedMusic = Music.deleteMusic(id);
  
  if (!deletedMusic) {
    return res.status(404).json({
      success: false,
      message: `Music with id ${id} not found`
    });
  }
  
  res.json({
    success: true,
    message: 'Music deleted successfully',
    data: deletedMusic
  });
});

module.exports = router;
