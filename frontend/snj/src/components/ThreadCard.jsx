import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";

function ThreadCard({ thread, showDelete = false, onDelete }) {
  const [likes, setLikes] = useState(thread.likes_count || 0);
  const [liked, setLiked] = useState(false);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        
        // Check if liked
        if (user) {
          const likesResponse = await axios.get(`http://localhost:5000/likes/${user.id}`);
          const userLikes = likesResponse.data;
          const isLiked = userLikes.some(like => like.thread_id === thread.id);
          setLiked(isLiked);
        }

        // Get comments
        const commentsResponse = await axios.get(`http://localhost:5000/comments/${thread.id}`);
        setComments(commentsResponse.data || []);
      } catch (error) {
        // Silent fail
      }
    }

    fetchData();
  }, [thread.id]);

  async function handleLike() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      alert('Please login to like');
      return;
    }

    try {
      if (liked) {
        // Unlike
        const response = await axios({
          method: 'delete',
          url: 'http://localhost:5000/likes',
          data: {
            user_id: user.id,
            thread_id: thread.id
          }
        });

        if (response.data === "Like removed") {
          setLikes(likes - 1);
          setLiked(false);
        }
      } else {
        // Like
        const response = await axios.post('http://localhost:5000/likes', {
          user_id: user.id,
          thread_id: thread.id
        });

        if (response.data === "Thread liked") {
          setLikes(likes + 1);
          setLiked(true);
        }
      }
    } catch (error) {
      alert('Error connecting to server');
    }
  }

  async function handleComment() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      alert('Please login to comment');
      return;
    }

    if (comment.trim() === "") return;

    try {
      const response = await axios.post('http://localhost:5000/comments', {
        user_id: user.id,
        thread_id: thread.id,
        content: comment
      });

      if (response.data === "Comment added") {
        alert('Comment posted!');
        setComment("");
        
        // Refresh comments
        const commentsResponse = await axios.get(`http://localhost:5000/comments/${thread.id}`);
        setComments(commentsResponse.data || []);
      }
    } catch (error) {
      alert('Error posting comment');
    }
  }

  return (
    <motion.div
      className="thread-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <p className="username">@{thread.username}</p>
      <p className="thread-text">{thread.content}</p>

      <div className="thread-actions">
        <motion.button
          whileTap={{ scale: 1.05 }}
          className={`like-btn ${liked ? "liked" : ""}`}
          onClick={handleLike}
        >
          {liked ? '❤️' : '🤍'} {likes}
        </motion.button>

        {showDelete && typeof onDelete === "function" && (
          <button className="delete-btn" onClick={() => onDelete(thread.id)}>
            Delete
          </button>
        )}
      </div>

      <div className="comment-section">
        <input
          className="comment-input"
          placeholder="Add a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button className="comment-btn" onClick={handleComment}>
          Post
        </button>
      </div>

      {comments.length > 0 && (
        <div className="comments-list">
          <h4>Comments ({comments.length})</h4>
          {comments.map((comment) => (
            <div key={comment.id} className="comment">
              <strong>@{comment.username}:</strong> {comment.content}
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default ThreadCard;
