import HeroCarousel from '../components/home/HeroCarousel';
import CategorySection from '../components/home/CategorySection';
import Sidebar from '../components/layout/Sidebar';
import { articles } from '../data/mockData';
import './HomePage.css';

const HomePage = () => {
  const featuredArticles = articles.filter(a => a.isFeatured).slice(0, 3);
  const politicsArticles = articles.filter(a => a.categorySlug === 'politics');
  const businessArticles = articles.filter(a => a.categorySlug === 'business-economy');
  const educationArticles = articles.filter(a => a.categorySlug === 'education-youth');

  return (
    <div className="home-page">
      {/* Hero Carousel */}
      <HeroCarousel articles={featuredArticles} />
      
      {/* Main Content */}
      <div className="container">
        <div className="home-layout">
          <main className="home-main">
            {/* Politics Section */}
            <CategorySection 
              title="Politics" 
              slug="politics" 
              articles={politicsArticles.length > 0 ? politicsArticles : articles.slice(0, 3)} 
            />
            
            {/* Business & Economy Section */}
            <CategorySection 
              title="Business & Economy" 
              slug="business-economy" 
              articles={businessArticles.length > 0 ? businessArticles : articles.slice(1, 4)} 
            />
            
            {/* Education & Youth Section */}
            <CategorySection 
              title="Education & Youth" 
              slug="education-youth" 
              articles={educationArticles.length > 0 ? educationArticles : articles.slice(2, 5)} 
            />
          </main>
          
          <aside className="home-sidebar">
            <Sidebar />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
