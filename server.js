const express = require('express');
const app = express();
app.use(express.json());
const Track = require('./setup');

app.get('/api/tracks', async (req, res) => {
  const tracks = await Track.findAll();
  res.json(tracks);
});

app.get('/api/tracks/:id', async (req, res) => {
  const track = await Track.findByPk(req.params.id);
  if (!track) return res.status(404).json({ error: 'Track not found' });
  res.json(track);
});

app.post('/api/tracks', async (req, res) => {
  try {
    const track = await Track.create(req.body);
    res.status(201).json(track);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/tracks/:id', async (req, res) => {
  const track = await Track.findByPk(req.params.id);
  if (!track) return res.status(404).json({ error: 'Track not found' });
  await track.update(req.body);
  res.json(track);
});

app.delete('/api/tracks/:id', async (req, res) => {
  const track = await Track.findByPk(req.params.id);
  if (!track) return res.status(404).json({ error: 'Track not found' });
  await track.destroy();
  res.json({ message: 'Track deleted' });
});

app.listen(3000, () => console.log('Server running on port 3000'));
