const axios = require('axios');

const NEWS_KEYWORD = process.env.NEWS_KEYWORD || 'Airbus';
const NEWS_API_KEY = process.env.NEWS_API_KEY || '';

/**
 * Fetch news from NewsAPI.org
 */
async function fetchFromNewsAPI() {
  try {
    if (!NEWS_API_KEY) {
      console.warn('NEWS_API_KEY not set, skipping NewsAPI');
      return [];
    }

    const url = 'https://newsapi.org/v2/everything';
    const params = {
      q: NEWS_KEYWORD,
      sortBy: 'publishedAt',
      language: 'en',
      apiKey: NEWS_API_KEY
    };

    const response = await axios.get(url, { params, timeout: 5000 });

    return (response.data.articles || []).slice(0, 10).map(article => ({
      title: article.title,
      description: article.description,
      source: article.source.name,
      url: article.url,
      image: article.urlToImage,
      publishedAt: new Date(article.publishedAt).toISOString(),
      author: article.author
    }));
  } catch (error) {
    console.error('Error fetching from NewsAPI:', error.message);
    return [];
  }
}

/**
 * Fetch news from BBC RSS
 */
async function fetchFromBBCRSS() {
  try {
    const url = 'https://feeds.bbci.co.uk/news/rss.xml';
    const response = await axios.get(url, { timeout: 5000 });

    // Simple XML parsing - extract articles containing keyword
    const items = response.data.match(/<item>[\s\S]*?<\/item>/g) || [];

    return items
      .map(item => {
        const titleMatch = item.match(/<title>([^<]+)<\/title>/);
        const descMatch = item.match(/<description>([^<]+)<\/description>/);
        const linkMatch = item.match(/<link>([^<]+)<\/link>/);
        const pubDateMatch = item.match(/<pubDate>([^<]+)<\/pubDate>/);

        return {
          title: titleMatch ? titleMatch[1] : 'No title',
          description: descMatch ? descMatch[1] : 'No description',
          source: 'BBC News',
          url: linkMatch ? linkMatch[1] : '#',
          publishedAt: pubDateMatch ? new Date(pubDateMatch[1]).toISOString() : new Date().toISOString()
        };
      })
      .filter(article =>
        article.title.toLowerCase().includes(NEWS_KEYWORD.toLowerCase()) ||
        (article.description && article.description.toLowerCase().includes(NEWS_KEYWORD.toLowerCase()))
      )
      .slice(0, 5);
  } catch (error) {
    console.error('Error fetching from BBC RSS:', error.message);
    return [];
  }
}

/**
 * Fetch news from AeroTime (aviation news)
 */
async function fetchFromAeroTime() {
  try {
    // AeroTime RSS feed for aviation news
    const url = 'https://www.aerotime.aero/feed';
    const response = await axios.get(url, { timeout: 5000 });

    const items = response.data.match(/<item>[\s\S]*?<\/item>/g) || [];

    return items
      .map(item => {
        const titleMatch = item.match(/<title>([^<]+)<\/title>/);
        const descMatch = item.match(/<description><!\[CDATA\[([\s\S]*?)\]\]><\/description>/);
        const linkMatch = item.match(/<link>([^<]+)<\/link>/);
        const pubDateMatch = item.match(/<pubDate>([^<]+)<\/pubDate>/);

        return {
          title: titleMatch ? titleMatch[1] : 'No title',
          description: descMatch ? descMatch[1].replace(/<[^>]+>/g, '').substring(0, 200) : 'No description',
          source: 'AeroTime',
          url: linkMatch ? linkMatch[1] : '#',
          publishedAt: pubDateMatch ? new Date(pubDateMatch[1]).toISOString() : new Date().toISOString()
        };
      })
      .filter(article =>
        article.title.toLowerCase().includes(NEWS_KEYWORD.toLowerCase())
      )
      .slice(0, 5);
  } catch (error) {
    console.error('Error fetching from AeroTime:', error.message);
    return [];
  }
}

/**
 * Fetch news from multiple sources
 */
async function fetchNews() {
  console.log(`Fetching news for keyword: "${NEWS_KEYWORD}"`);

  try {
    const results = await Promise.allSettled([
      fetchFromNewsAPI(),
      fetchFromBBCRSS(),
      fetchFromAeroTime()
    ]);

    const allArticles = [];

    results.forEach((result, index) => {
      if (result.status === 'fulfilled') {
        allArticles.push(...result.value);
      } else {
        console.error(`Source ${index} failed:`, result.reason);
      }
    });

    // Remove duplicates and sort by date
    const uniqueArticles = Array.from(
      new Map(allArticles.map(article => [article.title, article])).values()
    );

    const sortedArticles = uniqueArticles.sort((a, b) => {
      return new Date(b.publishedAt) - new Date(a.publishedAt);
    });

    console.log(`Fetched ${sortedArticles.length} unique articles`);

    return sortedArticles;
  } catch (error) {
    console.error('Error in fetchNews:', error.message);
    throw error;
  }
}

module.exports = {
  fetchNews,
  fetchFromNewsAPI,
  fetchFromBBCRSS,
  fetchFromAeroTime
};
