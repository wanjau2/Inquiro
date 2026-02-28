import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Users,
  Flag,
  Tag,
  BarChart3,
  Settings,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Eye,
  DollarSign,
  TrendingUp,
  Clock,
  ChevronRight,
  Search,
  Filter,
  UserPlus,
  Trash2,
  Edit
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { 
  pendingArticles, 
  adminStats, 
  categories, 
  tags, 
  writers 
} from '../../data/mockData';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'articles', label: 'Article Queue', icon: FileText },
    { id: 'writers', label: 'Writers', icon: Users },
    { id: 'flags', label: 'Flags', icon: Flag },
    { id: 'categories', label: 'Categories', icon: Tag },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num;
  };

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <h2>Admin Panel</h2>
          <span className="admin-role">Administrator</span>
        </div>
        <nav className="admin-nav">
          {sidebarItems.map(item => (
            <button
              key={item.id}
              className={`admin-nav-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => setActiveSection(item.id)}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
              {item.id === 'articles' && adminStats.pendingReview > 0 && (
                <span className="nav-badge">{adminStats.pendingReview}</span>
              )}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* Overview Section */}
        {activeSection === 'overview' && (
          <div className="admin-section">
            <h1 className="section-heading">Dashboard Overview</h1>
            
            {/* Stats Grid */}
            <div className="admin-stats-grid">
              <div className="admin-stat-card">
                <div className="stat-card-icon stat-icon-primary">
                  <FileText size={24} />
                </div>
                <div className="stat-card-content">
                  <span className="stat-card-value">{adminStats.totalArticles}</span>
                  <span className="stat-card-label">Total Articles</span>
                </div>
                <div className="stat-card-trend positive">
                  <TrendingUp size={14} />
                  +{adminStats.articlesThisMonth} this month
                </div>
              </div>

              <div className="admin-stat-card">
                <div className="stat-card-icon stat-icon-warning">
                  <Clock size={24} />
                </div>
                <div className="stat-card-content">
                  <span className="stat-card-value">{adminStats.pendingReview}</span>
                  <span className="stat-card-label">Pending Review</span>
                </div>
                <Link to="#" className="stat-card-link" onClick={() => setActiveSection('articles')}>
                  Review now <ChevronRight size={14} />
                </Link>
              </div>

              <div className="admin-stat-card">
                <div className="stat-card-icon stat-icon-success">
                  <Users size={24} />
                </div>
                <div className="stat-card-content">
                  <span className="stat-card-value">{adminStats.totalWriters}</span>
                  <span className="stat-card-label">Active Writers</span>
                </div>
              </div>

              <div className="admin-stat-card">
                <div className="stat-card-icon stat-icon-info">
                  <Eye size={24} />
                </div>
                <div className="stat-card-content">
                  <span className="stat-card-value">{formatNumber(adminStats.monthlyViews)}</span>
                  <span className="stat-card-label">Monthly Views</span>
                </div>
              </div>

              <div className="admin-stat-card highlight">
                <div className="stat-card-icon stat-icon-gold">
                  <DollarSign size={24} />
                </div>
                <div className="stat-card-content">
                  <span className="stat-card-value">${formatNumber(adminStats.monthlyRevenue)}</span>
                  <span className="stat-card-label">Monthly Revenue</span>
                </div>
                <div className="stat-card-trend positive">
                  <TrendingUp size={14} />
                  +12% vs last month
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
              <h3>Quick Actions</h3>
              <div className="quick-actions-grid">
                <button className="quick-action-btn" onClick={() => setActiveSection('articles')}>
                  <FileText size={20} />
                  Review Articles
                </button>
                <button className="quick-action-btn" onClick={() => setActiveSection('writers')}>
                  <UserPlus size={20} />
                  Add Writer
                </button>
                <button className="quick-action-btn" onClick={() => setActiveSection('flags')}>
                  <Flag size={20} />
                  View Flags
                </button>
                <button className="quick-action-btn" onClick={() => setActiveSection('analytics')}>
                  <BarChart3 size={20} />
                  View Reports
                </button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="recent-activity">
              <h3>Recent Submissions</h3>
              <div className="activity-list">
                {pendingArticles.slice(0, 3).map(article => (
                  <div key={article.id} className="activity-item">
                    <div className="activity-icon">
                      {article.flagged ? (
                        <AlertTriangle size={16} className="text-warning" />
                      ) : (
                        <FileText size={16} />
                      )}
                    </div>
                    <div className="activity-info">
                      <span className="activity-title">{article.title}</span>
                      <span className="activity-meta">
                        by {article.author} • {article.submittedAt}
                      </span>
                    </div>
                    <div className="activity-actions">
                      <button className="btn btn-sm btn-outline">Review</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Article Queue Section */}
        {activeSection === 'articles' && (
          <div className="admin-section">
            <div className="section-header-row">
              <h1 className="section-heading">Article Queue</h1>
              <div className="section-tools">
                <div className="search-box">
                  <Search size={18} />
                  <input
                    type="text"
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button className="btn btn-outline">
                  <Filter size={16} />
                  Filter
                </button>
              </div>
            </div>

            <div className="articles-queue">
              {pendingArticles.map(article => (
                <div key={article.id} className={`queue-card ${article.flagged ? 'flagged' : ''}`}>
                  <div className="queue-card-header">
                    <div className="queue-card-meta">
                      <span className="queue-category">{article.category}</span>
                      {article.flagged && (
                        <span className="queue-flag">
                          <AlertTriangle size={14} />
                          Flagged
                        </span>
                      )}
                    </div>
                    <span className="queue-date">{article.submittedAt}</span>
                  </div>
                  
                  <h3 className="queue-title">{article.title}</h3>
                  <p className="queue-author">by {article.author}</p>
                  
                  {article.flagReason && (
                    <div className="queue-flag-reason">
                      <AlertTriangle size={14} />
                      {article.flagReason}
                    </div>
                  )}
                  
                  <div className="queue-card-footer">
                    <span className="queue-references">
                      {article.references} references
                    </span>
                    <div className="queue-actions">
                      <button className="btn btn-sm btn-outline">
                        <Eye size={14} />
                        Preview
                      </button>
                      <button className="btn btn-sm btn-outline" style={{ color: 'var(--color-error)' }}>
                        <XCircle size={14} />
                        Reject
                      </button>
                      <button className="btn btn-sm btn-primary">
                        <CheckCircle size={14} />
                        Approve
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Writers Section */}
        {activeSection === 'writers' && (
          <div className="admin-section">
            <div className="section-header-row">
              <h1 className="section-heading">Writers Management</h1>
              <button className="btn btn-primary">
                <UserPlus size={18} />
                Add Writer
              </button>
            </div>

            <div className="writers-table">
              <div className="table-header">
                <span>Writer</span>
                <span>Articles</span>
                <span>Total Views</span>
                <span>Status</span>
                <span>Actions</span>
              </div>
              {writers.map(writer => (
                <div key={writer.id} className="table-row">
                  <div className="writer-cell">
                    <img src={writer.avatar} alt={writer.name} className="writer-avatar-sm" />
                    <div>
                      <span className="writer-name-sm">{writer.name}</span>
                      <span className="writer-bio-sm">{writer.bio}</span>
                    </div>
                  </div>
                  <span className="cell-value">{writer.articlesCount}</span>
                  <span className="cell-value">{formatNumber(writer.totalViews)}</span>
                  <span className="badge badge-success">Active</span>
                  <div className="cell-actions">
                    <button className="icon-btn">
                      <Edit size={16} />
                    </button>
                    <button className="icon-btn danger">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Categories Section */}
        {activeSection === 'categories' && (
          <div className="admin-section">
            <div className="section-header-row">
              <h1 className="section-heading">Categories & Tags</h1>
              <button className="btn btn-primary">
                <Tag size={18} />
                Add Category
              </button>
            </div>

            <div className="categories-tags-grid">
              <div className="manage-card">
                <h3>Categories</h3>
                <div className="manage-list">
                  {categories.map(cat => (
                    <div key={cat.id} className="manage-item">
                      <div className="manage-item-info">
                        <span className="manage-item-name">{cat.name}</span>
                        <span className="manage-item-count">{cat.count} articles</span>
                      </div>
                      <div className="manage-item-actions">
                        <button className="icon-btn">
                          <Edit size={14} />
                        </button>
                        <button className="icon-btn danger">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="manage-card">
                <h3>Popular Tags</h3>
                <div className="tags-manage-list">
                  {tags.map(tag => (
                    <div key={tag.id} className="tag-manage-item">
                      <span>#{tag.name}</span>
                      <span className="tag-count">{tag.count}</span>
                      <button className="icon-btn-sm danger">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Flags Section */}
        {activeSection === 'flags' && (
          <div className="admin-section">
            <h1 className="section-heading">Flagged Content</h1>
            
            <div className="flags-list">
              {pendingArticles.filter(a => a.flagged).map(article => (
                <div key={article.id} className="flag-card">
                  <div className="flag-icon">
                    <AlertTriangle size={24} />
                  </div>
                  <div className="flag-content">
                    <h4>{article.title}</h4>
                    <p className="flag-reason">{article.flagReason}</p>
                    <span className="flag-meta">
                      Submitted by {article.author} on {article.submittedAt}
                    </span>
                  </div>
                  <div className="flag-actions">
                    <button className="btn btn-outline btn-sm">Dismiss Flag</button>
                    <button className="btn btn-primary btn-sm">Review Article</button>
                  </div>
                </div>
              ))}
              {pendingArticles.filter(a => a.flagged).length === 0 && (
                <div className="empty-state">
                  <CheckCircle size={48} />
                  <h3>No Flagged Content</h3>
                  <p>All content is clear. Great work!</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Analytics Section */}
        {activeSection === 'analytics' && (
          <div className="admin-section">
            <h1 className="section-heading">Analytics & Reports</h1>
            
            <div className="analytics-overview">
              <div className="analytics-card-lg">
                <h3>Views Over Time</h3>
                <div className="chart-placeholder">
                  <BarChart3 size={48} />
                  <p>Views chart will be displayed here</p>
                </div>
              </div>
              
              <div className="analytics-card-lg">
                <h3>Revenue Breakdown</h3>
                <div className="chart-placeholder">
                  <DollarSign size={48} />
                  <p>Revenue chart will be displayed here</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Settings Section */}
        {activeSection === 'settings' && (
          <div className="admin-section">
            <h1 className="section-heading">Settings</h1>
            
            <div className="settings-card">
              <h3>General Settings</h3>
              <div className="settings-form">
                <div className="form-group">
                  <label className="label">Site Name</label>
                  <input type="text" className="input" defaultValue="Inquiro" />
                </div>
                <div className="form-group">
                  <label className="label">Tagline</label>
                  <input type="text" className="input" defaultValue="Africa's Investigative Lens" />
                </div>
                <div className="form-group">
                  <label className="label">Contact Email</label>
                  <input type="email" className="input" defaultValue="contact@inquiro.africa" />
                </div>
                <button className="btn btn-primary">Save Changes</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
