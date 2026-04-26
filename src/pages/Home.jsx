import { Link } from 'react-router-dom';
import './Home.css';

function Home({ isAuthenticated }) {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
<<<<<<< HEAD
          <h1>Welcome to Fitness and Wellness Portal</h1>
=======
          <h1>💪 Welcome to Fitness and Wellness Portal</h1>
>>>>>>> gs
          <p className="tagline">Your Centralized Fitness Management Solution</p>
          <p className="description">
            Get complete control over your fitness journey. Track your diet, monitor progress,
            follow workout videos, and connect with our community of fitness enthusiasts.
          </p>
          <div className="hero-buttons">
            {!isAuthenticated ? (
              <>
                <Link to="/register" className="btn btn-primary">Get Started</Link>
                <Link to="/login" className="btn btn-secondary">Login</Link>
              </>
            ) : (
              <Link to="/dashboard" className="btn btn-primary">Go to Dashboard</Link>
            )}
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Key Features</h2>
        <div className="features-grid">
          <div className="feature-card">
<<<<<<< HEAD
            <div className="feature-icon"></div>
=======
            <div className="feature-icon">🎯</div>
>>>>>>> gs
            <h3>Set Your Goals</h3>
            <p>Choose from Weight Loss, Muscle Gain, or General Fitness and get personalized recommendations.</p>
          </div>
          <div className="feature-card">
<<<<<<< HEAD
            <div className="feature-icon"></div>
=======
            <div className="feature-icon">🍎</div>
>>>>>>> gs
            <h3>Track Diet & Calories</h3>
            <p>Monitor your daily calorie intake and nutrition with our easy-to-use tracking tool.</p>
          </div>
          <div className="feature-card">
<<<<<<< HEAD
            <div className="feature-icon"></div>
=======
            <div className="feature-icon">📈</div>
>>>>>>> gs
            <h3>Progress Tracking</h3>
            <p>Visualize your fitness progress with detailed charts and statistics over time.</p>
          </div>
          <div className="feature-card">
<<<<<<< HEAD
            <div className="feature-icon"></div>
=======
            <div className="feature-icon">🎬</div>
>>>>>>> gs
            <h3>Workout Videos</h3>
            <p>Access a curated collection of fitness videos to guide your workouts.</p>
          </div>
          <div className="feature-card">
<<<<<<< HEAD
            <div className="feature-icon"></div>
=======
            <div className="feature-icon">👨‍🏫</div>
>>>>>>> gs
            <h3>Trainer Support</h3>
            <p>Get expert advice from our trainers through the interaction section.</p>
          </div>
          <div className="feature-card">
<<<<<<< HEAD
            <div className="feature-icon"></div>
=======
            <div className="feature-icon">👥</div>
>>>>>>> gs
            <h3>Community Forum</h3>
            <p>Connect with other fitness enthusiasts and share your journey.</p>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Start Your Fitness Journey Today</h2>
        <p>Join thousands of users who are transforming their lives</p>
        {!isAuthenticated && (
          <Link to="/register" className="btn btn-primary btn-large">
            Create Account Now
          </Link>
        )}
      </section>
    </div>
  );
}

export default Home;
