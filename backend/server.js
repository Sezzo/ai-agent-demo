require('dotenv').config();
const express = require('express');
const cors = require('cors');
const newsFetcher = require('./fetcher');
const cache = require('./cache');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Main news API endpoint
app.get('/api/news', async (req, res) => {
  try {
    // Check cache first
    const cachedNews = cache.get('news');

    if (cachedNews) {
      console.log('Serving from cache');
      return res.json({
        success: true,
        data: cachedNews,
        source: 'cache',
        timestamp: new Date().toISOString()
      });
    }

    // Fetch fresh news
    console.log('Fetching fresh news...');
    const news = await newsFetcher.fetchNews();

    // Store in cache
    cache.set('news', news);

    res.json({
      success: true,
      data: news,
      source: 'api',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error fetching news:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch news',
      message: error.message
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: err.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`News keyword: ${process.env.NEWS_KEYWORD || 'Airbus'}`);
});

module.exports = app;
