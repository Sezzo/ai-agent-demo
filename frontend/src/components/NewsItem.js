import React from 'react';
import './NewsItem.css';

function NewsItem({ article }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <article className="news-item">
      {article.image && (
        <div className="news-image">
          <img src={article.image} alt={article.title} onError={(e) => e.target.style.display = 'none'} />
        </div>
      )}
      <div className="news-content">
        <h3 className="news-title">{article.title}</h3>
        {article.description && (
          <p className="news-description">{article.description}</p>
        )}
        <div className="news-meta">
          <span className="news-source">{article.source}</span>
          <span className="news-date">{formatDate(article.publishedAt)}</span>
        </div>
        <a href={article.url} target="_blank" rel="noopener noreferrer" className="news-link">
          Read Full Article →
        </a>
      </div>
    </article>
  );
}

export default NewsItem;
