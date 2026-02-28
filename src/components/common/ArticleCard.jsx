import { Link } from 'react-router-dom';
import { Clock, Eye, CheckCircle } from 'lucide-react';
import './ArticleCard.css';

const ArticleCard = ({ article, variant = 'default' }) => {
  const formatViews = (views) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views;
  };

  if (variant === 'featured') {
    return (
      <article className="article-card article-card-featured card card-hover">
        <Link to={`/${article.categorySlug}/${article.slug}`} className="article-image-link">
          <img 
            src={article.featuredImage} 
            alt={article.title}
            className="article-image"
            loading="lazy"
          />
          <div className="article-image-overlay">
            <span className="article-category">{article.category}</span>
          </div>
        </Link>
        <div className="article-body">
          <div className="article-meta">
            {article.isFactChecked && (
              <span className="fact-badge">
                <CheckCircle size={12} />
                Verified
              </span>
            )}
            <span className="article-read-time">
              <Clock size={12} />
              {article.readTime} min read
            </span>
          </div>
          <h3 className="article-title">
            <Link to={`/${article.categorySlug}/${article.slug}`}>
              {article.title}
            </Link>
          </h3>
          <p className="article-excerpt">{article.excerpt}</p>
          <div className="article-footer">
            <Link to={`/writer/${article.author.id}`} className="article-author">
              <img 
                src={article.author.avatar} 
                alt={article.author.name}
                className="article-author-avatar"
              />
              <span className="article-author-name">{article.author.name}</span>
            </Link>
            <div className="article-stats">
              <span className="article-views">
                <Eye size={14} />
                {formatViews(article.views)}
              </span>
            </div>
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'compact') {
    return (
      <article className="article-card article-card-compact">
        <Link to={`/${article.categorySlug}/${article.slug}`} className="article-image-link">
          <img 
            src={article.featuredImage} 
            alt={article.title}
            className="article-image"
            loading="lazy"
          />
        </Link>
        <div className="article-body">
          <Link to={`/category/${article.categorySlug}`} className="article-category-link">
            {article.category}
          </Link>
          <h4 className="article-title">
            <Link to={`/${article.categorySlug}/${article.slug}`}>
              {article.title}
            </Link>
          </h4>
          <div className="article-meta">
            <span className="article-date">{article.publishedAt}</span>
          </div>
        </div>
      </article>
    );
  }

  // Default
  return (
    <article className="article-card article-card-default card card-hover">
      <Link to={`/${article.categorySlug}/${article.slug}`} className="article-image-link">
        <img 
          src={article.featuredImage} 
          alt={article.title}
          className="article-image"
          loading="lazy"
        />
        <span className="article-category">{article.category}</span>
      </Link>
      <div className="article-body">
        <div className="article-meta">
          {article.isFactChecked && (
            <span className="fact-badge">
              <CheckCircle size={12} />
              Verified
            </span>
          )}
          <span className="article-read-time">
            <Clock size={12} />
            {article.readTime} min
          </span>
        </div>
        <h3 className="article-title">
          <Link to={`/${article.categorySlug}/${article.slug}`}>
            {article.title}
          </Link>
        </h3>
        <p className="article-excerpt line-clamp-2">{article.excerpt}</p>
        <div className="article-footer">
          <Link to={`/writer/${article.author.id}`} className="article-author">
            <img 
              src={article.author.avatar} 
              alt={article.author.name}
              className="article-author-avatar"
            />
            <span className="article-author-name">{article.author.name}</span>
          </Link>
          <span className="article-date">{article.publishedAt}</span>
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;
