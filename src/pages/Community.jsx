import { useState } from 'react';
import './Community.css';

function Community() {
  const [newPost, setNewPost] = useState('');
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Marcus',
      avatar: '👨',
      title: 'Weight Loss Journey',
      text: 'Started my weight loss journey 3 months ago! Lost 8kg so far. Feeling amazing!',
      likes: 24,
      comments: 5,
      timestamp: '2 hours ago',
    },
    {
      id: 2,
      author: 'Sarah',
      avatar: '👩',
      title: 'Best Cardio Routine',
      text: 'Has anyone tried the HIIT cardio routine? Incredible results! My endurance improved significantly.',
      likes: 18,
      comments: 8,
      timestamp: '4 hours ago',
    },
    {
      id: 3,
      author: 'John',
      avatar: '👨',
      title: 'Meal Prep Tips',
      text: 'Just started meal prepping on Sundays. Saves so much time during the week!',
      likes: 32,
      comments: 12,
      timestamp: '1 day ago',
    },
    {
      id: 4,
      author: 'Emily',
      avatar: '👩',
      title: 'Yoga Transformed My Life',
      text: 'Been doing yoga for 2 weeks and I already feel so much better, more flexible and relaxed!',
      likes: 28,
      comments: 7,
      timestamp: '1 day ago',
    },
  ]);

  const handlePostSubmit = () => {
    if (newPost.trim()) {
      const postTitle = newPost.split('\n')[0].substring(0, 50);
      const post = {
        id: posts.length + 1,
        author: 'You',
        avatar: '🙋',
        title: postTitle || 'New Post',
        text: newPost,
        likes: 0,
        comments: 0,
        timestamp: 'just now',
      };
      setPosts([post, ...posts]);
      setNewPost('');
    }
  };

  const handleLike = (postId) => {
    setPosts(
      posts.map((post) =>
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  return (
    <div className="community">
      <div className="community-container">
        <header className="community-header">
          <h1>👥 Community Forum</h1>
          <p>Connect, share, and inspire with fellow fitness enthusiasts</p>
        </header>

        <div className="community-content">
          <div className="post-creator">
            <div className="creator-header">
              <h2>Share Your Journey</h2>
            </div>
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Share your fitness achievements, ask questions, or inspire others..."
              rows="5"
            ></textarea>
            <button onClick={handlePostSubmit} className="submit-post-btn">
              Post
            </button>
          </div>

          <div className="posts-feed">
            <h2>Latest Posts</h2>
            {posts.map((post) => (
              <div key={post.id} className="post-card">
                <div className="post-header-section">
                  <div className="author-info">
                    <span className="author-avatar">{post.avatar}</span>
                    <div className="author-details">
                      <h3>{post.author}</h3>
                      <p className="timestamp">{post.timestamp}</p>
                    </div>
                  </div>
                </div>

                <div className="post-content">
                  <h3 className="post-title">{post.title}</h3>
                  <p className="post-text">{post.text}</p>
                </div>

                <div className="post-footer">
                  <button
                    className="action-btn"
                    onClick={() => handleLike(post.id)}
                  >
                    👍 {post.likes} Likes
                  </button>
                  <button className="action-btn">💬 {post.comments} Comments</button>
                  <button className="action-btn">📤 Share</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Community;
