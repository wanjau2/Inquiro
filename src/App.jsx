import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CategoryPage from './pages/CategoryPage';
import ArticlePage from './components/article/ArticlePage';
import WriterDashboard from './components/writer/WriterDashboard';
import AdminDashboard from './components/admin/AdminDashboard';
import './styles/global.css';

const Layout = ({ children, showFooter = true }) => {
  return (
    <>
      <Header />
      <main>{children}</main>
      {showFooter && <Footer />}
    </>
  );
};

// Simple Static Page Component
const StaticPage = ({ title }) => (
  <div className="container" style={{ padding: '4rem 0', minHeight: '60vh' }}>
    <h1 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-navy)', marginBottom: '1.5rem' }}>
      {title}
    </h1>
    <p style={{ color: 'var(--color-gray-600)', maxWidth: '600px' }}>
      This page is under construction. Content for {title} will be added soon.
    </p>
  </div>
);

// 404 Page
const NotFoundPage = () => (
  <div className="container" style={{ 
    padding: '6rem 0', 
    minHeight: '60vh', 
    textAlign: 'center' 
  }}>
    <h1 style={{ 
      fontFamily: 'var(--font-serif)', 
      fontSize: '6rem', 
      color: 'var(--color-navy)', 
      margin: 0 
    }}>
      404
    </h1>
    <h2 style={{ 
      fontFamily: 'var(--font-serif)', 
      color: 'var(--color-gray-700)', 
      marginBottom: '1rem' 
    }}>
      Page Not Found
    </h2>
    <p style={{ color: 'var(--color-gray-500)', marginBottom: '2rem' }}>
      The page you're looking for doesn't exist or has been moved.
    </p>
    <a href="/" className="btn btn-primary">
      Back to Home
    </a>
  </div>
);

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={
            <Layout>
              <HomePage />
            </Layout>
          } />
          
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          <Route path="/category/:slug" element={
            <Layout>
              <CategoryPage />
            </Layout>
          } />
          
          <Route path="/tag/:tag" element={
            <Layout>
              <CategoryPage />
            </Layout>
          } />
          
          <Route path="/:category/:slug" element={
            <Layout>
              <ArticlePage />
            </Layout>
          } />
          
          {/* Writer Dashboard */}
          <Route path="/writer/dashboard" element={
            <Layout showFooter={false}>
              <WriterDashboard />
            </Layout>
          } />
          
          {/* Admin Dashboard */}
          <Route path="/admin/dashboard" element={
            <AdminDashboard />
          } />
          
          {/* Static Pages */}
          <Route path="/about" element={
            <Layout>
              <StaticPage title="About Us" />
            </Layout>
          } />
          
          <Route path="/contact" element={
            <Layout>
              <StaticPage title="Contact Us" />
            </Layout>
          } />
          
          <Route path="/terms" element={
            <Layout>
              <StaticPage title="Terms of Service" />
            </Layout>
          } />
          
          <Route path="/privacy" element={
            <Layout>
              <StaticPage title="Privacy Policy" />
            </Layout>
          } />
          
          {/* 404 */}
          <Route path="*" element={
            <Layout>
              <NotFoundPage />
            </Layout>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
