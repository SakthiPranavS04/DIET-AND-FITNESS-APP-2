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
  const [weeklyCalories, setWeeklyCalories] = useState([1800, 2100, 1950, 2000, 2200, 1900, 2050]);
  const [calorieGoal, setCalorieGoal] = useState('2000');
  const [todayCalories, setTodayCalories] = useState('');
  
  // Get today's day of week (0 = Sunday, 1 = Monday, etc.)
  const today = new Date();
  const dayOfWeek = today.getDay();
  const todayIndex = dayOfWeek === 0 ? 6 : dayOfWeek - 1; // Convert to 0 = Monday
  
  // Get dates for the week (Monday to Sunday)
  const getWeekDates = () => {
    const dates = [];
    const current = new Date(today);
    const diff = current.getDate() - current.getDay() + (current.getDay() === 0 ? -6 : 1); // Adjust to Monday
    current.setDate(diff);
    
    for (let i = 0; i < 7; i++) {
      dates.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    return dates;
  };
  
  const weekDates = getWeekDates();
  
  const handleWeeklyCalorieChange = (day, value) => {
    const newWeekly = [...weeklyCalories];
    newWeekly[day] = value ? parseInt(value) : 0;
    setWeeklyCalories(newWeekly);
  };
  
  const handleTodayCalorieChange = (value) => {
    setTodayCalories(value);
    const numValue = value ? parseInt(value) : 0;
    const newWeekly = [...weeklyCalories];
    newWeekly[todayIndex] = numValue;
    setWeeklyCalories(newWeekly);
  };
  const [trainerMessage, setTrainerMessage] = useState('');
  const [trainerMessages, setTrainerMessages] = useState([
    { id: 1, text: 'Hello! Need help with your workout routine? Ask me anything about fitness, nutrition, or workouts!', time: '10:30 AM', sender: 'ai' },
  ]);
  const [communityPost, setCommunityPost] = useState('');
  const [communityPosts, setCommunityPosts] = useState([
    { id: 1, author: 'Sarah', text: 'Just completed my first 5K run! Feeling amazing!', likes: 12 },
    { id: 2, author: 'John', text: 'Does anyone have good meal prep ideas for weight loss?', likes: 8 },
    { id: 3, author: 'Emily', text: 'Yoga session this morning was incredible!', likes: 15 },
  ]);
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  const getAIResponse = async (userMessage) => {
    try {
      setIsLoadingAI(true);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Local fitness AI knowledge base
      const lowerMessage = userMessage.toLowerCase();
      
      const fitnessResponses = {
        weight: "To lose weight effectively, create a calorie deficit by consuming fewer calories than you burn. Aim for 300-500 calories below your maintenance level daily. Combine this with regular cardio (30 min, 5x/week) and strength training (3x/week). Stay consistent and patient—healthy weight loss is 1-2 kg per week.",
        
        workout: "For beginners, start with 3 days/week of mixed training: 20 min cardio (walking, cycling, swimming) + 20 min strength (bodyweight or light weights) + 10 min stretching. Rest days are crucial for recovery. Gradually increase intensity and frequency as you improve.",
        
        calories: "Your daily calorie needs depend on age, weight, and activity level. A general guideline: multiply your body weight (kg) by 30-35 for sedentary, 35-40 for moderate, or 40-45 for active lifestyle. Track consistently to find your maintenance level.",
        
        protein: "Aim for 1.6-2.2g of protein per kg of body weight daily for muscle building, or 1.2-1.6g for weight loss. Protein sources: chicken, fish, eggs, yogurt, legumes, tofu, and whey protein. Spread intake across meals for better absorption.",
        
        cardio: "Best cardio for weight loss: HIIT (High-Intensity Interval Training) for 20-30 min, or steady-state cardio (running, cycling, swimming) for 30-45 min. Do 3-5x per week. Mix both types for best results.",
        
        strength: "Strength training builds muscle, boosts metabolism, and improves tone. Focus on compound exercises (squats, deadlifts, bench press, rows). Do 3-4 sets of 8-12 reps. Train each muscle group 2x per week with adequate rest.",
        
        diet: "A balanced diet includes: 40% carbs, 30% protein, 30% fat. Eat whole foods—lean meats, vegetables, fruits, whole grains, nuts. Avoid sugary drinks and processed food. Meal prep on weekends to stay consistent.",
        
        motivation: "Stay motivated by: setting realistic goals, tracking progress, finding a workout buddy, celebrating small wins, and remembering your 'why'. Take progress photos and measurements—the scale doesn't show everything!",
        
        beginner: "Starting your fitness journey? Begin with 3 days/week of 45 min sessions: 15 min warm-up, 20 min moderate cardio, 10 min stretching. Add strength training gradually. Most importantly: consistency beats intensity. Build habits first, intensity later.",
        
        fat: "Healthy fat sources: olive oil, avocados, nuts, seeds, fatty fish (salmon). They're calorie-dense but essential for hormone production and satiety. Include 20-30% of calories from healthy fats.",
      };
      
      // Find best matching response
      let response = "Great question! Remember: fitness is a marathon, not a sprint. Stay consistent with your diet and workouts, and results will follow. What specific aspect would you like to know more about?";
      
      for (const [keyword, answer] of Object.entries(fitnessResponses)) {
        if (lowerMessage.includes(keyword)) {
          response = answer;
          break;
        }
      }
      
      return response;
    } catch (error) {
      console.error('AI Response Error:', error);
      return 'I encountered an issue. Please try again!';
    } finally {
      setIsLoadingAI(false);
    }
  };

  const handleSendTrainerMessage = async () => {
    if (trainerMessage.trim()) {
      // Add user message
      const userMsg = {
        id: trainerMessages.length + 1,
        text: trainerMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sender: 'user'
      };
      setTrainerMessages([...trainerMessages, userMsg]);
      const messageToSend = trainerMessage;
      setTrainerMessage('');

      // Get AI response
      const aiResponseText = await getAIResponse(messageToSend);
      
      const aiMsg = {
        id: trainerMessages.length + 2,
        text: aiResponseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sender: 'ai'
      };
      setTrainerMessages(prev => [...prev, aiMsg]);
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

  // Weekly calorie data
  const goalCalories = parseInt(calorieGoal) || 2000;
  const startingWeight = 75;
  
  // Calculate weight based on calorie deficit (3500 kcal = 1 kg)
  const calculateWeightProgress = () => {
    const weights = [startingWeight];
    let cumulativeDeficit = 0;
    
    for (let i = 0; i < 5; i++) {
      // Simulate weekly average (assume 7 days of similar intake)
      const weeklyIntake = weeklyCalories[i] || goalCalories;
      const dailyDeficit = goalCalories - weeklyIntake;
      const weeklyDeficit = dailyDeficit * 7;
      cumulativeDeficit += weeklyDeficit;
      const weightLoss = cumulativeDeficit / 3500;
      weights.push(parseFloat((startingWeight - weightLoss).toFixed(1)));
    }
    return weights;
  };
  
  const weightData = calculateWeightProgress();
  const currentWeight = parseFloat(weightData[weightData.length - 1].toFixed(1));
  const totalWeightLoss = parseFloat((startingWeight - currentWeight).toFixed(1));

  // Chart data for progress tracking
  const progressChartData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
    datasets: [
      {
        label: 'Weight (kg)',
        data: weightData,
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
        data: weeklyCalories,
        backgroundColor: '#764ba2',
      },
      {
        label: 'Calorie Goal',
        data: [goalCalories, goalCalories, goalCalories, goalCalories, goalCalories, goalCalories, goalCalories],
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
          <h1>👤 Welcome to Your Dashboard</h1>
          <p>Track your fitness journey and achieve your goals</p>
        </header>

        {/* Fitness Goal Selection */}
        <section className="dashboard-section">
          <div className="section-header">
            <h2>🎯 Select Your Fitness Goal</h2>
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
            <h2>🍎 Diet & Calorie Tracker</h2>
          </div>
          <div className="tracker-inputs">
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

          <div className="tracker-inputs">
            <div className="input-group">
              <label htmlFor="todayCalories">Today's Calorie Intake (kcal)</label>
              <input
                type="number"
                id="todayCalories"
                value={todayCalories}
                onChange={(e) => handleTodayCalorieChange(e.target.value)}
                placeholder="Enter today's calories"
              />
            </div>
          </div>

          <div className="weekly-inputs">
            <h3>Weekly Calorie Intake</h3>
            <div className="days-grid">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, index) => {
                const isToday = index === todayIndex;
                const dateStr = weekDates[index].toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                return (
                  <div key={day} className={`day-input ${isToday ? 'today' : ''}`}>
                    <label htmlFor={`day-${index}`}>
                      {day.substring(0, 3)} <span className="date-label">{dateStr}</span>
                      {isToday && <span className="today-badge">📍</span>}
                    </label>
                    <input
                      type="number"
                      id={`day-${index}`}
                      value={weeklyCalories[index]}
                      onChange={(e) => handleWeeklyCalorieChange(index, e.target.value)}
                      placeholder="0"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="chart-container">
            <h3>Weekly Calorie Intake</h3>
            <Bar data={calorieChartData} options={chartOptions} />
          </div>
        </section>

        {/* Progress Tracking */}
        <section className="dashboard-section">
          <div className="section-header">
            <h2>📈 Progress Tracking</h2>
          </div>
          <div className="chart-container">
            <h3>Weight Progress (Last 6 Weeks)</h3>
            <Line data={progressChartData} options={chartOptions} />
          </div>
          <div className="progress-stats">
            <div className="stat-card">
              <p className="stat-label">Starting Weight</p>
              <p className="stat-value">{startingWeight} kg</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Current Weight</p>
              <p className="stat-value">{currentWeight} kg</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Weight Lost</p>
              <p className="stat-value">{totalWeightLoss} kg</p>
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
            <h2>🎬 Workout Videos</h2>
          </div>
          <div className="videos-grid">
            <div className="video-card">
              <h3>Full Body Workout</h3>
              <iframe
                width="100%"
                height="250"
                src="https://www.youtube.com/embed/4RJ0s-9d8tM"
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
                src="https://www.youtube.com/embed/zcDwVXKQUkY"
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
                src="https://www.youtube.com/embed/g_tea8i_MKU"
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
            <h2>👨‍🏫 Trainer Interaction</h2>
          </div>
          <div className="interaction-box">
            <div className="messages-container">
              {trainerMessages.map((msg) => (
                <div key={msg.id} className={`message ${msg.sender === 'user' ? 'user-message' : 'trainer-message'}`}>
                  <p>{msg.text}</p>
                  <span className="message-time">{msg.time}</span>
                </div>
              ))}
              {isLoadingAI && (
                <div className="message trainer-message loading">
                  <p>🤖 AI Trainer is thinking...</p>
                </div>
              )}
            </div>
            <div className="input-container">
              <input
                type="text"
                value={trainerMessage}
                onChange={(e) => setTrainerMessage(e.target.value)}
                placeholder="Ask your trainer a question..."
                onKeyPress={(e) => e.key === 'Enter' && !isLoadingAI && handleSendTrainerMessage()}
                disabled={isLoadingAI}
              />
              <button onClick={handleSendTrainerMessage} disabled={isLoadingAI}>
                {isLoadingAI ? 'Loading...' : 'Send'}
              </button>
            </div>
          </div>
        </section>

        {/* Community Forum */}
        <section className="dashboard-section">
          <div className="section-header">
            <h2>👥 Community Forum</h2>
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
                    👍 {post.likes} Likes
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
