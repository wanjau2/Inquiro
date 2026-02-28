import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Image, 
  BarChart3, 
  DollarSign, 
  Plus,
  Edit,
  Eye,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Upload,
  Trash2,
  Filter
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { writerArticles } from '../../data/mockData';
import './WriterDashboard.css';

const WriterDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('articles');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showNewArticleForm, setShowNewArticleForm] = useState(false);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle size={16} className="status-icon success" />;
      case 'pending':
        return <Clock size={16} className="status-icon warning" />;
      case 'needs-revision':
        return <AlertCircle size={16} className="status-icon error" />;
      case 'rejected':
        return <XCircle size={16} className="status-icon error" />;
      default:
        return <FileText size={16} className="status-icon muted" />;
    }
  };

  const getStatusBadge = (status) => {
    const classes = {
      'approved': 'badge badge-success',
      'pending': 'badge badge-warning',
      'needs-revision': 'badge badge-error',
      'rejected': 'badge badge-error',
      'draft': 'badge badge-info'
    };
    const labels = {
      'approved': 'Approved',
      'pending': 'Pending Review',
      'needs-revision': 'Needs Revision',
      'rejected': 'Rejected',
      'draft': 'Draft'
    };
    return <span className={classes[status]}>{labels[status]}</span>;
  };

  const filteredArticles = statusFilter === 'all' 
    ? writerArticles 
    : writerArticles.filter(a => a.status === statusFilter);

  const stats = {
    total: writerArticles.length,
    published: writerArticles.filter(a => a.status === 'approved').length,
    pending: writerArticles.filter(a => a.status === 'pending').length,
    totalViews: writerArticles.reduce((sum, a) => sum + a.views, 0),
    totalRevenue: writerArticles.reduce((sum, a) => sum + a.revenue, 0)
  };

  return (
    <div className="writer-dashboard">
      <div className="container">
        {/* Header */}
        <header className="dashboard-header">
          <div className="dashboard-header-info">
            <h1>Writer Dashboard</h1>
            <p>Welcome back, {user?.name || 'Writer'}</p>
          </div>
          <button 
            className="btn btn-primary"
            onClick={() => setShowNewArticleForm(true)}
          >
            <Plus size={18} />
            New Article
          </button>
        </header>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon stat-icon-primary">
              <FileText size={24} />
            </div>
            <div className="stat-info">
              <span className="stat-value">{stats.total}</span>
              <span className="stat-label">Total Articles</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon stat-icon-success">
              <CheckCircle size={24} />
            </div>
            <div className="stat-info">
              <span className="stat-value">{stats.published}</span>
              <span className="stat-label">Published</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon stat-icon-warning">
              <Clock size={24} />
            </div>
            <div className="stat-info">
              <span className="stat-value">{stats.pending}</span>
              <span className="stat-label">Pending Review</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon stat-icon-info">
              <Eye size={24} />
            </div>
            <div className="stat-info">
              <span className="stat-value">{stats.totalViews.toLocaleString()}</span>
              <span className="stat-label">Total Views</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon stat-icon-gold">
              <DollarSign size={24} />
            </div>
            <div className="stat-info">
              <span className="stat-value">${stats.totalRevenue.toFixed(2)}</span>
              <span className="stat-label">Total Revenue</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="dashboard-tabs">
          <button 
            className={`tab-btn ${activeTab === 'articles' ? 'active' : ''}`}
            onClick={() => setActiveTab('articles')}
          >
            <FileText size={18} />
            My Articles
          </button>
          <button 
            className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <BarChart3 size={18} />
            Analytics
          </button>
          <button 
            className={`tab-btn ${activeTab === 'media' ? 'active' : ''}`}
            onClick={() => setActiveTab('media')}
          >
            <Image size={18} />
            Media Library
          </button>
        </div>

        {/* Tab Content */}
        <div className="dashboard-content">
          {activeTab === 'articles' && (
            <div className="articles-tab">
              {/* Filter */}
              <div className="filter-bar">
                <div className="filter-group">
                  <Filter size={16} />
                  <select 
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="filter-select"
                  >
                    <option value="all">All Status</option>
                    <option value="draft">Drafts</option>
                    <option value="pending">Pending</option>
                    <option value="needs-revision">Needs Revision</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>

              {/* Articles List */}
              <div className="articles-list">
                {filteredArticles.map(article => (
                  <div key={article.id} className="article-row">
                    <div className="article-row-main">
                      {getStatusIcon(article.status)}
                      <div className="article-row-info">
                        <h4 className="article-row-title">{article.title}</h4>
                        <div className="article-row-meta">
                          {getStatusBadge(article.status)}
                          {article.submittedAt && (
                            <span className="article-row-date">
                              Submitted: {article.submittedAt}
                            </span>
                          )}
                        </div>
                        {article.revisionNotes && (
                          <p className="revision-notes">
                            <AlertCircle size={14} />
                            {article.revisionNotes}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="article-row-stats">
                      {article.status === 'approved' && (
                        <>
                          <div className="stat-mini">
                            <Eye size={14} />
                            <span>{article.views.toLocaleString()}</span>
                          </div>
                          <div className="stat-mini">
                            <DollarSign size={14} />
                            <span>${article.revenue.toFixed(2)}</span>
                          </div>
                        </>
                      )}
                    </div>
                    <div className="article-row-actions">
                      <button className="btn btn-outline btn-sm">
                        <Edit size={14} />
                        Edit
                      </button>
                      {article.status === 'approved' && (
                        <Link to={`/article/${article.id}`} className="btn btn-outline btn-sm">
                          <Eye size={14} />
                          View
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="analytics-tab">
              <div className="analytics-card">
                <h3>Article Performance</h3>
                <p className="analytics-placeholder">
                  Analytics charts and detailed performance metrics will be displayed here.
                </p>
                <div className="analytics-mock">
                  <div className="analytics-bar" style={{ height: '60%' }}>
                    <span>Article 1</span>
                  </div>
                  <div className="analytics-bar" style={{ height: '85%' }}>
                    <span>Article 2</span>
                  </div>
                  <div className="analytics-bar" style={{ height: '45%' }}>
                    <span>Article 3</span>
                  </div>
                  <div className="analytics-bar" style={{ height: '70%' }}>
                    <span>Article 4</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'media' && (
            <div className="media-tab">
              <div className="media-upload-zone">
                <Upload size={48} />
                <h3>Upload Media</h3>
                <p>Drag and drop files here, or click to browse</p>
                <button className="btn btn-primary">
                  Select Files
                </button>
              </div>
              <div className="media-grid">
                <div className="media-item">
                  <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&h=200&fit=crop" alt="Upload 1" />
                  <button className="media-delete">
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="media-item">
                  <img src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=200&h=200&fit=crop" alt="Upload 2" />
                  <button className="media-delete">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* New Article Modal */}
        {showNewArticleForm && (
          <div className="modal-overlay" onClick={() => setShowNewArticleForm(false)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <h2>Create New Article</h2>
              <form className="article-form">
                <div className="form-group">
                  <label className="label">Title</label>
                  <input type="text" className="input" placeholder="Article title..." />
                </div>
                <div className="form-group">
                  <label className="label">Category</label>
                  <select className="input">
                    <option>Politics</option>
                    <option>Business & Economy</option>
                    <option>Education & Youth</option>
                    <option>Health</option>
                    <option>Technology</option>
                    <option>Environment</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="label">Excerpt</label>
                  <textarea className="input" rows={3} placeholder="Brief summary..."></textarea>
                </div>
                <div className="form-group">
                  <label className="label">Content</label>
                  <textarea className="input" rows={10} placeholder="Write your article..."></textarea>
                </div>
                <div className="form-group">
                  <label className="label">Tags (comma separated)</label>
                  <input type="text" className="input" placeholder="tag1, tag2, tag3" />
                </div>
                <div className="form-group">
                  <label className="label">References (one per line)</label>
                  <textarea className="input" rows={3} placeholder="Reference 1&#10;Reference 2"></textarea>
                </div>
                <div className="form-group">
                  <label className="label">SEO Title</label>
                  <input type="text" className="input" placeholder="SEO optimized title..." />
                </div>
                <div className="form-group">
                  <label className="label">Meta Description</label>
                  <textarea className="input" rows={2} placeholder="SEO meta description..."></textarea>
                </div>
                <div className="form-actions">
                  <button type="button" className="btn btn-outline" onClick={() => setShowNewArticleForm(false)}>
                    Cancel
                  </button>
                  <button type="button" className="btn btn-outline">
                    Save as Draft
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Submit for Review
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WriterDashboard;
