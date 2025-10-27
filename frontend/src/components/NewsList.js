import React from 'react';
import NewsItem from './NewsItem';
import './NewsList.css';

function NewsList({ articles }) {
  if (!articles || articles.length === 0) {
    return (
      <div className="news-empty">
        <p>No articles found. Try refreshing later.</p>
      </div>
    );
  }

  return (
    <div className="news-list">
      <div className="news-header">
        <h2>Latest Articles ({articles.length})</h2>
      </div>
      <div className="articles-container">
        {articles.map((article, index) => (
          <NewsItem key={index} article={article} />
        ))}
      </div>
    </div>
  );
}

export default NewsList;
