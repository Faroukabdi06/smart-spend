import React, { useEffect } from 'react';
import { Wallet, TrendingUp, PieChart, Shield, BarChart3, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';



function Home({ onGetStarted, onLogin, onTryDemo }) {
  const navigate = useNavigate()

  function navigateSignup(){
    setTimeout(() => navigate('/signup'), 200);
  }
  function navigateLogin(){
    setTimeout(() => navigate('/login'), 200);
  }

  return (
    <div className="home-container">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-badge">✨ Simple. Smart. Secure.</div>
        <h1 className="hero-title">
          Take Control of Your
          <span>Financial Future</span>
        </h1>
        <p className="hero-description">
          Track your income and expenses effortlessly. Visualize your spending patterns,
          set budgets, and achieve your financial goals with our intuitive budget tracker.
        </p>
        <p className="hero-note">No credit card required • Works on all devices</p>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-header">
          <h2>Everything You Need to Manage Your Money</h2>
          <p>Powerful features designed to help you understand and control your finances better</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon" style={{ backgroundColor: '#dbeafe' }}>
              <TrendingUp className="text-blue-600" />
            </div>
            <h3>Income & Expense Tracking</h3>
            <p>Easily add, edit, and delete transactions. Keep a complete record of your financial activities.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon" style={{ backgroundColor: '#f3e8ff' }}>
              <PieChart className="text-purple-600" />
            </div>
            <h3>Visual Analytics</h3>
            <p>Interactive charts and graphs help you understand your spending patterns at a glance.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon" style={{ backgroundColor: '#dcfce7' }}>
              <BarChart3 className="text-green-600" />
            </div>
            <h3>Category Breakdown</h3>
            <p>Organize transactions by categories to see exactly where your money goes each month.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon" style={{ backgroundColor: '#ffedd5' }}>
              <Wallet className="text-orange-600" />
            </div>
            <h3>Budget Overview</h3>
            <p>Get instant insights into your financial health with real-time budget summaries.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon" style={{ backgroundColor: '#fee2e2' }}>
              <Shield className="text-red-600" />
            </div>
            <h3>Secure & Private</h3>
            <p>Your financial data is stored securely. Your privacy is our priority.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon" style={{ backgroundColor: '#ccfbf1' }}>
              <TrendingUp className="text-teal-600" />
            </div>
            <h3>Monthly Insights</h3>
            <p>Compare your income vs expenses month by month to track your financial progress.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-box">
          <h2>Ready to Transform Your Financial Life?</h2>
          <p>Join thousands of users who have taken control of their finances with SmartSpend</p>
         <div className="hero-buttons">
          <button onClick={()=>navigateSignup()} className="btn-primary">
            Start Tracking <ArrowRight className="inline-block ml-2" />
          </button>
          <button onClick={()=>navigateLogin()} className="btn-secondary">
            Continue Tracking
          </button>
        </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 SmartSpend. Track smarter, save better.</p>
      </footer>
    </div>
  );
}

export default Home;
