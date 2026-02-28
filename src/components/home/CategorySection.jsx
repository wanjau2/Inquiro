import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ArticleCard from '../common/ArticleCard';
import './CategorySection.css';

const CategorySection = ({ title, slug, articles }) => {
  return (
    <section className="category-section">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        <Link to={`/category/${slug}`} className="section-link">
          View All <ArrowRight size={16} />
        </Link>
      </div>
      <div className="category-grid">
        {articles.slice(0, 3).map((article, index) => (
          <ArticleCard 
            key={article.id} 
            article={article} 
            variant={index === 0 ? 'featured' : 'default'}
          />
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
