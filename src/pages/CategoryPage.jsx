import { useParams, Link } from 'react-router-dom';
import { articles, categories } from '../data/mockData';
import ArticleCard from '../components/common/ArticleCard';
import Sidebar from '../components/layout/Sidebar';
import './CategoryPage.css';

const CategoryPage = () => {
  const { slug } = useParams();
  
  const category = categories.find(c => c.slug === slug);
  const categoryArticles = articles.filter(a => a.categorySlug === slug);

  // If category not found, show all articles
  const displayArticles = categoryArticles.length > 0 ? categoryArticles : articles;
  const displayCategory = category || { name: 'All Articles', description: 'Browse all our articles' };

  return (
    <div className="category-page">
      {/* Header */}
      <header className="category-header">
        <div className="container">
          <nav className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>{displayCategory.name}</span>
          </nav>
          <h1>{displayCategory.name}</h1>
          <p>{displayCategory.description}</p>
        </div>
      </header>

      {/* Content */}
      <div className="container">
        <div className="category-layout">
          <main className="category-main">
            <div className="articles-grid">
              {displayArticles.map(article => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
            
            {displayArticles.length === 0 && (
              <div className="empty-state">
                <h3>No articles found</h3>
                <p>There are no articles in this category yet.</p>
              </div>
            )}
          </main>
          
          <aside className="category-sidebar">
            <Sidebar />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
