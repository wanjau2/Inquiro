import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  Eye, 
  CheckCircle, 
  Share2, 
  Twitter, 
  Facebook, 
  Linkedin,
  Link as LinkIcon,
  Bookmark,
  MessageCircle,
  ChevronRight
} from 'lucide-react';
import { articles } from '../../data/mockData';
import ArticleCard from '../common/ArticleCard';
import './ArticlePage.css';

const ArticlePage = () => {
  const { slug } = useParams();
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([
    {
      id: 1,
      author: 'John Kamau',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      content: 'Excellent investigative work. This is the kind of journalism Africa needs more of.',
      date: '2026-02-27'
    }
  ]);

  const article = articles.find(a => a.slug === slug) || articles[0];
  const relatedArticles = articles
    .filter(a => a.id !== article.id && a.categorySlug === article.categorySlug)
    .slice(0, 3);

  const formatViews = (views) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views;
  };

  const handleShare = (platform) => {
    const url = window.location.href;
    const text = article.title;
    
    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    };

    if (platform === 'copy') {
      navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    } else {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
    
    setShowShareMenu(false);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    
    setComments([
      ...comments,
      {
        id: Date.now(),
        author: 'You',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
        content: comment,
        date: new Date().toISOString().split('T')[0]
      }
    ]);
    setComment('');
  };

  return (
    <article className="article-page">
      {/* Breadcrumb */}
      <div className="article-breadcrumb">
        <div className="container">
          <nav className="breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to={`/category/${article.categorySlug}`}>{article.category}</Link>
            <ChevronRight size={14} />
            <span>{article.title.substring(0, 40)}...</span>
          </nav>
        </div>
      </div>

      {/* Article Header */}
      <header className="article-header">
        <div className="container">
          <div className="article-header-content">
            <div className="article-meta-top">
              <Link to={`/category/${article.categorySlug}`} className="article-category-badge">
                {article.category}
              </Link>
              {article.isFactChecked && (
                <span className="article-fact-badge">
                  <CheckCircle size={14} />
                  Fact Checked
                </span>
              )}
            </div>
            
            <h1 className="article-title">{article.title}</h1>
            
            <p className="article-excerpt">{article.excerpt}</p>
            
            <div className="article-meta-bottom">
              <Link to={`/writer/${article.author.id}`} className="article-author-card">
                <img 
                  src={article.author.avatar} 
                  alt={article.author.name}
                  className="author-avatar"
                />
                <div className="author-info">
                  <span className="author-name">{article.author.name}</span>
                  <span className="author-bio">{article.author.bio}</span>
                </div>
              </Link>
              
              <div className="article-stats">
                <span><Calendar size={14} /> {article.publishedAt}</span>
                <span><Clock size={14} /> {article.readTime} min read</span>
                <span><Eye size={14} /> {formatViews(article.views)} views</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      <div className="article-featured-image">
        <div className="container">
          <figure>
            <img 
              src={article.featuredImage} 
              alt={article.title}
            />
            <figcaption>
              Photo illustration for "{article.title}"
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Article Content */}
      <div className="container">
        <div className="article-layout">
          {/* Social Share Sidebar */}
          <aside className="article-share-sidebar">
            <div className="share-buttons-vertical">
              <button 
                className="share-btn share-btn-twitter"
                onClick={() => handleShare('twitter')}
                title="Share on Twitter"
              >
                <Twitter size={18} />
              </button>
              <button 
                className="share-btn share-btn-facebook"
                onClick={() => handleShare('facebook')}
                title="Share on Facebook"
              >
                <Facebook size={18} />
              </button>
              <button 
                className="share-btn share-btn-linkedin"
                onClick={() => handleShare('linkedin')}
                title="Share on LinkedIn"
              >
                <Linkedin size={18} />
              </button>
              <button 
                className="share-btn share-btn-copy"
                onClick={() => handleShare('copy')}
                title="Copy link"
              >
                <LinkIcon size={18} />
              </button>
              <button className="share-btn share-btn-bookmark" title="Bookmark">
                <Bookmark size={18} />
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="article-content">
            <div 
              className="article-body-content"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* Tags */}
            <div className="article-tags">
              <span className="tags-label">Tags:</span>
              <div className="tags-list">
                {article.tags.map(tag => (
                  <Link to={`/tag/${tag}`} key={tag} className="tag-link">
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>

            {/* References */}
            {article.references && article.references.length > 0 && (
              <div className="article-references">
                <h3>References & Sources</h3>
                <ul>
                  {article.references.map((ref, index) => (
                    <li key={index}>
                      <a href={ref.url} target="_blank" rel="noopener noreferrer">
                        {ref.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Share Bar */}
            <div className="article-share-bar">
              <span className="share-label">Share this article:</span>
              <div className="share-buttons-horizontal">
                <button 
                  className="share-btn share-btn-twitter"
                  onClick={() => handleShare('twitter')}
                >
                  <Twitter size={16} /> Twitter
                </button>
                <button 
                  className="share-btn share-btn-facebook"
                  onClick={() => handleShare('facebook')}
                >
                  <Facebook size={16} /> Facebook
                </button>
                <button 
                  className="share-btn share-btn-linkedin"
                  onClick={() => handleShare('linkedin')}
                >
                  <Linkedin size={16} /> LinkedIn
                </button>
              </div>
            </div>

            {/* Author Card */}
            <div className="author-card-full">
              <img 
                src={article.author.avatar} 
                alt={article.author.name}
                className="author-card-avatar"
              />
              <div className="author-card-info">
                <h4>Written by</h4>
                <Link to={`/writer/${article.author.id}`} className="author-card-name">
                  {article.author.name}
                </Link>
                <p className="author-card-bio">{article.author.bio}</p>
                <Link to={`/writer/${article.author.id}`} className="btn btn-outline btn-sm">
                  View all articles
                </Link>
              </div>
            </div>

            {/* Comments Section */}
            <section className="comments-section">
              <h3 className="comments-title">
                <MessageCircle size={20} />
                Comments ({comments.length})
              </h3>
              
              <form className="comment-form" onSubmit={handleCommentSubmit}>
                <textarea
                  placeholder="Share your thoughts..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="comment-input"
                  rows={3}
                />
                <button type="submit" className="btn btn-primary">
                  Post Comment
                </button>
              </form>

              <div className="comments-list">
                {comments.map(c => (
                  <div key={c.id} className="comment-item">
                    <img 
                      src={c.avatar} 
                      alt={c.author}
                      className="comment-avatar"
                    />
                    <div className="comment-content">
                      <div className="comment-header">
                        <span className="comment-author">{c.author}</span>
                        <span className="comment-date">{c.date}</span>
                      </div>
                      <p className="comment-text">{c.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="related-articles">
          <div className="container">
            <h2 className="section-title">Related Articles</h2>
            <div className="related-grid">
              {relatedArticles.map(article => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
};

export default ArticlePage;
