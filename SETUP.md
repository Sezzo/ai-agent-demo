# Airbus News Aggregator - Setup Guide

## Overview

The Airbus News Aggregator is a lightweight web system that automatically collects, analyzes, and presents recent news articles about Airbus from the internet in a clean, minimal web interface.

## Project Structure

```
.
├── backend/                    # Node.js/Express backend service
│   ├── server.js              # Main server file
│   ├── fetcher.js             # News fetching logic
│   ├── cache.js               # In-memory cache implementation
│   ├── package.json           # Backend dependencies
│   ├── Dockerfile             # Docker configuration for backend
│   └── .env.example           # Environment variables template
│
├── frontend/                   # React frontend application
│   ├── src/
│   │   ├── App.js             # Main React component
│   │   ├── App.css            # Main styles
│   │   └── components/        # React components
│   │       ├── NewsList.js    # News list component
│   │       ├── NewsItem.js    # Individual news item
│   │       ├── LoadingSpinner.js
│   │       ├── ErrorMessage.js
│   │       └── *.css          # Component styles
│   ├── package.json           # Frontend dependencies
│   └── Dockerfile             # Docker configuration for frontend
│
├── docker-compose.yml         # Docker Compose configuration
└── SETUP.md                   # This file
```

## Prerequisites

- Docker and Docker Compose (recommended for easy setup)
- OR Node.js v20+ (for local development)

## Quick Start with Docker Compose

### 1. Clone or Navigate to Project

```bash
cd ai-agent-demo
```

### 2. Create Environment File (Optional)

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` to add your NewsAPI.org key if you have one:

```env
NODE_ENV=production
PORT=5000
NEWS_KEYWORD=Airbus
NEWS_API_KEY=your_api_key_here
CACHE_DURATION=30
```

### 3. Start the Application

```bash
docker compose up
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/health

### 4. Stop the Application

```bash
docker compose down
```

## Local Development Setup

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start the server
npm start
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will run on `http://localhost:3000`

### Environment Variables

**Backend** (`backend/.env`):
```env
NODE_ENV=development
PORT=5000
NEWS_KEYWORD=Airbus        # Change this to any topic
NEWS_API_KEY=your_key      # Optional: From newsapi.org
CACHE_DURATION=30          # Cache duration in minutes
```

**Frontend** (`frontend/.env` or `.env.local`):
```env
REACT_APP_API_URL=http://localhost:5000
```

## API Endpoints

### GET `/health`
Health check endpoint

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2025-10-27T12:00:00.000Z"
}
```

### GET `/api/news`
Fetches the latest news articles

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "title": "Airbus Reports Q3 Earnings",
      "description": "Article description...",
      "source": "Reuters",
      "url": "https://example.com/article",
      "image": "https://example.com/image.jpg",
      "publishedAt": "2025-10-27T10:00:00.000Z",
      "author": "John Doe"
    }
  ],
  "source": "api",
  "timestamp": "2025-10-27T12:00:00.000Z"
}
```

## Features

✅ **Automatic News Collection**
- Fetches from multiple sources (NewsAPI, RSS feeds)
- Filters by keyword (configurable via .env)
- Deduplication of articles

✅ **In-Memory Caching**
- 30-minute default cache duration
- Configurable TTL
- Automatic expiration

✅ **Responsive Web Interface**
- Clean, minimal design
- Mobile-friendly layout
- Loading states and error handling
- Auto-refresh every 5 minutes

✅ **Easy Deployment**
- Docker Compose setup
- No database required
- Simple configuration via .env

## News Sources

The aggregator fetches from:
1. **NewsAPI.org** - Requires API key (optional but recommended)
2. **BBC RSS Feed** - No authentication required
3. **AeroTime** - Aviation-specific news

## Customization

### Change the News Topic

Edit `backend/.env`:
```env
NEWS_KEYWORD=Tesla  # Instead of Airbus
```

Restart the application for changes to take effect.

### Change Cache Duration

Edit `backend/.env`:
```env
CACHE_DURATION=60  # Cache for 60 minutes instead of 30
```

## Troubleshooting

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check `REACT_APP_API_URL` environment variable
- Verify Docker network configuration

### No articles displayed
- Check that NEWS_API_KEY is set (optional but improves results)
- Verify internet connection
- Check backend logs: `docker compose logs backend`
- Wait a moment - initial fetch may take a few seconds

### Backend fails to start
- Check port 5000 is available
- Review logs: `docker compose logs backend`
- Ensure Node.js v20+ if running locally

## Performance

- Initial fetch: < 5 seconds
- Cached response: < 100ms
- Articles displayed: 5-15+
- Cache expiration: 30 minutes (configurable)

## Development

### Adding a New News Source

Edit `backend/fetcher.js` and add a new function:

```javascript
async function fetchFromNewSource() {
  // Implementation
  return articles;
}
```

Then add it to the `fetchNews()` function's Promise.allSettled array.

### Modifying the UI

Edit components in `frontend/src/components/` and their corresponding CSS files.

## Deployment

### AWS EC2
```bash
docker pull ubuntu:22.04
# Install Docker and Docker Compose
docker compose up -d
```

### Heroku
```bash
git push heroku main
```

### DigitalOcean App Platform
Connect GitHub repository and select `docker-compose.yml`

## Success Criteria

- ✅ `docker compose up` starts both services without errors
- ✅ Frontend accessible at http://localhost:3000
- ✅ At least 5 articles displayed within 5 seconds
- ✅ Articles are from the last 3 days
- ✅ Topic keyword is customizable via .env
- ✅ Clicking article links opens original source

## Future Enhancements

- [ ] Persistent database (SQLite/PostgreSQL)
- [ ] User authentication
- [ ] Sentiment analysis of articles
- [ ] Multiple topics tracking
- [ ] Email notifications for breaking news
- [ ] Advanced filtering and search

## License

MIT License

## Support

For issues or questions, check:
- Backend logs: `docker compose logs backend`
- Frontend logs: Browser developer console (F12)
- Docker status: `docker compose ps`

---

**Created:** October 27, 2025
**Version:** 1.0
