import { useState } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import './Dashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {
  const [fitnessGoal, setFitnessGoal] = useState('General Fitness');
  const [dailyCalories, setDailyCalories] = useState('');
  const [calorieGoal, setCalorieGoal] = useState('2000');
  const [trainerMessage, setTrainerMessage] = useState('');
  const [trainerMessages, setTrainerMessages] = useState([
    { id: 1, text: 'Hello! Need help with your workout routine?', time: '10:30 AM' },
  ]);
  const [communityPost, setCommunityPost] = useState('');
  const [communityPosts, setCommunityPosts] = useState([
    { id: 1, author: 'Sarah', text: 'Just completed my first 5K run! Feeling amazing!', likes: 12 },
    { id: 2, author: 'John', text: 'Does anyone have good meal prep ideas for weight loss?', likes: 8 },
    { id: 3, author: 'Emily', text: 'Yoga session this morning was incredible!', likes: 15 },
  ]);

  const handleSendTrainerMessage = () => {
    if (trainerMessage.trim()) {
      const newMessage = {
        id: trainerMessages.length + 1,
        text: trainerMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setTrainerMessages([...trainerMessages, newMessage]);
      setTrainerMessage('');
    }
  };

  const handleCommunityPost = () => {
    if (communityPost.trim()) {
      const newPost = {
        id: communityPosts.length + 1,
        author: 'You',
        text: communityPost,
        likes: 0,
      };
      setCommunityPosts([newPost, ...communityPosts]);
      setCommunityPost('');
    }
  };

  const handleLikePost = (postId) => {
    setCommunityPosts(
      communityPosts.map((post) =>
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  // Chart data for progress tracking
  const progressChartData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
    datasets: [
      {
        label: 'Weight (kg)',
        data: [75, 74.5, 74, 73.8, 73.5, 73],
        borderColor: '#667eea',
        backgroundColor: 'rgba(102, 126, 234, 0.1)',
        tension: 0.1,
        fill: true,
      },
    ],
  };

  // Chart data for calories tracker
  const calorieChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Calories Consumed',
        data: [1800, 2100, 1950, 2000, 2200, 1900, 2050],
        backgroundColor: '#764ba2',
      },
      {
        label: 'Calorie Goal',
        data: [2000, 2000, 2000, 2000, 2000, 2000, 2000],
        backgroundColor: '#ff6b6b',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <header className="dashboard-header">
          <h1>Welcome to Your Dashboard</h1>
          <p>Track your fitness journey and achieve your goals</p>
        </header>

        {/* Fitness Goal Selection */}
        <section className="dashboard-section">
          <div className="section-header">
            <h2>Select Your Fitness Goal</h2>
          </div>
          <div className="goal-options">
            {['Weight Loss', 'Muscle Gain', 'General Fitness'].map((goal) => (
              <button
                key={goal}
                className={`goal-btn ${fitnessGoal === goal ? 'active' : ''}`}
                onClick={() => setFitnessGoal(goal)}
              >
                {goal}
              </button>
            ))}
          </div>
          <div className="goal-info">
            <p>
              <strong>Current Goal:</strong> {fitnessGoal}
            </p>
            {fitnessGoal === 'Weight Loss' && (
              <p>Focus on creating a calorie deficit and regular cardio exercises.</p>
            )}
            {fitnessGoal === 'Muscle Gain' && (
              <p>Focus on strength training and consuming adequate protein.</p>
            )}
            {fitnessGoal === 'General Fitness' && (
              <p>Balance all aspects: cardio, strength, and flexibility.</p>
            )}
          </div>
        </section>

        {/* Diet & Calorie Tracker */}
        <section className="dashboard-section">
          <div className="section-header">
            <h2>Diet & Calorie Tracker</h2>
          </div>
          <div className="tracker-inputs">
            <div className="input-group">
              <label htmlFor="dailyCalories">Today's Calories Consumed (kcal)</label>
              <input
                type="number"
                id="dailyCalories"
                value={dailyCalories}
                onChange={(e) => setDailyCalories(e.target.value)}
                placeholder="Enter calories consumed"
              />
            </div>
            <div className="input-group">
              <label htmlFor="calorieGoal">Daily Calorie Goal (kcal)</label>
              <input
                type="number"
                id="calorieGoal"
                value={calorieGoal}
                onChange={(e) => setCalorieGoal(e.target.value)}
                placeholder="Enter calorie goal"
              />
            </div>
          </div>
          {dailyCalories && (
            <div className="calorie-status">
              <p>
                You have consumed <strong>{dailyCalories}</strong> out of{' '}
                <strong>{calorieGoal}</strong> calories today.
              </p>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${Math.min((dailyCalories / calorieGoal) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          )}
          <div className="chart-container">
            <h3>Weekly Calorie Intake</h3>
            <Bar data={calorieChartData} options={chartOptions} />
          </div>
        </section>

        {/* Progress Tracking */}
        <section className="dashboard-section">
          <div className="section-header">
            <h2>Progress Tracking</h2>
          </div>
          <div className="chart-container">
            <h3>Weight Progress (Last 6 Weeks)</h3>
            <Line data={progressChartData} options={chartOptions} />
          </div>
          <div className="progress-stats">
            <div className="stat-card">
              <p className="stat-label">Starting Weight</p>
              <p className="stat-value">75 kg</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Current Weight</p>
              <p className="stat-value">73 kg</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Weight Lost</p>
              <p className="stat-value">2 kg</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Target Weight</p>
              <p className="stat-value">70 kg</p>
            </div>
          </div>
        </section>

        {/* Workout Videos */}
        <section className="dashboard-section">
          <div className="section-header">
            <h2>Workout Videos</h2>
          </div>
          <div className="videos-grid">
            <div className="video-card">
              <h3>Full Body Workout</h3>
              <iframe
                width="100%"
                height="250"
                src="https://www.youtube.com/embed/UIPvIYsjfpo"
                title="20 Min Full Body Workout"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
              <p>Complete full body workout - 20 minutes</p>
            </div>
            <div className="video-card">
              <h3>Cardio & Abs</h3>
              <iframe
                width="100%"
                height="250"
                src="https://www.youtube.com/embed/8ortypveAL0"
                title="20 Min Cardio and Abs"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
              <p>Cardio and abs workout - 20 minutes</p>
            </div>
            <div className="video-card">
              <h3>Beginner Yoga</h3>
              <iframe
                width="100%"
                height="250"
                src="https://www.youtube.com/embed/Wv24TIZcdGg"
                title="Beginner Yoga"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
              <p>Gentle yoga for beginners - 15 minutes</p>
            </div>
          </div>
        </section>

        {/* Trainer Interaction */}
        <section className="dashboard-section">
          <div className="section-header">
            <h2>Trainer Interaction</h2>
          </div>
          <div className="interaction-box">
            <div className="messages-container">
              {trainerMessages.map((msg) => (
                <div key={msg.id} className="message">
                  <p>{msg.text}</p>
                  <span className="message-time">{msg.time}</span>
                </div>
              ))}
            </div>
            <div className="input-container">
              <input
                type="text"
                value={trainerMessage}
                onChange={(e) => setTrainerMessage(e.target.value)}
                placeholder="Ask your trainer a question..."
                onKeyPress={(e) => e.key === 'Enter' && handleSendTrainerMessage()}
              />
              <button onClick={handleSendTrainerMessage}>Send</button>
            </div>
          </div>
        </section>

        {/* Community Forum */}
        <section className="dashboard-section">
          <div className="section-header">
            <h2>Community Forum</h2>
          </div>
          <div className="community-box">
            <div className="post-input">
              <textarea
                value={communityPost}
                onChange={(e) => setCommunityPost(e.target.value)}
                placeholder="Share your fitness journey or ask a question..."
                rows="3"
              ></textarea>
              <button onClick={handleCommunityPost} className="post-btn">
                Post
              </button>
            </div>
            <div className="posts-container">
              {communityPosts.map((post) => (
                <div key={post.id} className="post">
                  <div className="post-header">
                    <strong>{post.author}</strong>
                  </div>
                  <p className="post-text">{post.text}</p>
                  <button
                    className="like-btn"
                    onClick={() => handleLikePost(post.id)}
                  >
                    {post.likes} Likes
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
