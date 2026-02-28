import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import './HeroCarousel.css';

const HeroCarousel = ({ articles }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % articles.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, articles.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + articles.length) % articles.length);
    setIsAutoPlaying(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % articles.length);
    setIsAutoPlaying(false);
  };

  if (!articles || articles.length === 0) return null;

  return (
    <div className="hero-carousel">
      <div className="carousel-track">
        {articles.map((article, index) => (
          <div
            key={article.id}
            className={`carousel-slide ${index === currentIndex ? 'active' : ''}`}
            style={{
              backgroundImage: `linear-gradient(to bottom, rgba(26, 31, 113, 0.3) 0%, rgba(26, 31, 113, 0.9) 100%), url(${article.featuredImage})`
            }}
          >
            <div className="carousel-content container">
              <div className="carousel-meta">
                <Link to={`/category/${article.categorySlug}`} className="carousel-category">
                  {article.category}
                </Link>
                {article.isFactChecked && (
                  <span className="fact-check-badge">
                    <CheckCircle size={14} />
                    Fact Checked
                  </span>
                )}
              </div>
              
              <h2 className="carousel-title">
                <Link to={`/${article.categorySlug}/${article.slug}`}>
                  {article.title}
                </Link>
              </h2>
              
              <p className="carousel-excerpt">{article.excerpt}</p>
              
              <div className="carousel-footer">
                <div className="carousel-author">
                  <img 
                    src={article.author.avatar} 
                    alt={article.author.name}
                    className="author-avatar"
                  />
                  <div className="author-info">
                    <span className="author-name">{article.author.name}</span>
                    <span className="article-date">{article.publishedAt}</span>
                  </div>
                </div>
                <Link to={`/${article.categorySlug}/${article.slug}`} className="btn btn-secondary">
                  Read Article
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button className="carousel-arrow carousel-arrow-prev" onClick={goToPrevious}>
        <ChevronLeft size={24} />
      </button>
      <button className="carousel-arrow carousel-arrow-next" onClick={goToNext}>
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="carousel-dots">
        {articles.map((_, index) => (
          <button
            key={index}
            className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
