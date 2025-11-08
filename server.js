const express = require('express');
const fetch = require('node-fetch');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));
app.use(express.json());

app.post('/extract', async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'No URL provided' });
  res.json({ videoUrl: 'https://example.com/video.mp4' });
});

app.get('/download', async (req, res) => {
  const videoUrl = req.query.url;
  if (!videoUrl) return res.status(400).send('Missing URL');
  const response = await fetch(videoUrl);
  res.setHeader('Content-Disposition', 'attachment; filename="video.mp4"');
  response.body.pipe(res);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
