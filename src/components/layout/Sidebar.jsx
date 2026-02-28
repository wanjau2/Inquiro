import { Link } from 'react-router-dom';
import { Mail, TrendingUp } from 'lucide-react';
import { writers, tags } from '../../data/mockData';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      {/* Top Writers */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">Top Writers</h3>
        <div className="writers-list">
          {writers.slice(0, 4).map(writer => (
            <Link to={`/writer/${writer.id}`} key={writer.id} className="writer-card">
              <img 
                src={writer.avatar} 
                alt={writer.name}
                className="writer-avatar"
              />
              <div className="writer-info">
                <span className="writer-name">{writer.name}</span>
                <span className="writer-bio">{writer.bio}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Trending Tags */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">
          <TrendingUp size={18} />
          Trending Topics
        </h3>
        <div className="tags-cloud">
          {tags.slice(0, 8).map(tag => (
            <Link 
              to={`/tag/${tag.name}`} 
              key={tag.id}
              className="tag-item"
            >
              #{tag.name}
              <span className="tag-count">{tag.count}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Newsletter Signup */}
      <div className="sidebar-section newsletter-box">
        <div className="newsletter-icon">
          <Mail size={24} />
        </div>
        <h3 className="newsletter-title">Weekly Digest</h3>
        <p className="newsletter-text">
          Get the most important African stories delivered to your inbox every Friday.
        </p>
        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Your email address"
            className="input"
          />
          <button type="submit" className="btn btn-primary btn-lg">
            Subscribe Free
          </button>
        </form>
        <p className="newsletter-disclaimer">
          Join 50,000+ readers. Unsubscribe anytime.
        </p>
      </div>

      {/* Ad Space */}
      <div className="sidebar-section ad-box">
        <div className="ad-placeholder">
          <span className="ad-label">Advertisement</span>
          <div className="ad-content">
            <p>Your ad here</p>
            <Link to="/advertise" className="ad-link">Contact us</Link>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
