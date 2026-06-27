import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function UserProfile() {
  const { username } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await axios.get(`http://localhost:5000/users/search?query=${username}`);
        
        if (Array.isArray(response.data) && response.data.length > 0) {
          const foundUser = response.data.find(u => u.username === username);
          if (foundUser) {
            setUser(foundUser);
          }
        }
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    }

    fetchUser();
  }, [username]);

  if (loading) {
    return (
      <div className="page profile">
        <h2>Loading...</h2>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="page profile">
        <h2>User not found</h2>
        <Link className="back-link" to="/search">
          ← Back to search
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="user-profile">
        <div className="avatar big">
          {user.username[0].toUpperCase()}
        </div>

        <h2>@{user.username}</h2>
        <p className="bio">{user.bio || 'No bio'}</p>

        <div className="profile-info">
          <p><b>Email:</b> {user.email || 'No email'}</p>
          <p><b>Joined:</b> Recently</p>
        </div>

        <div className="stats">
          <div>
            <b>0</b>
            <span>Threads</span>
          </div>
          <div>
            <b>0</b>
            <span>Likes</span>
          </div>
        </div>

        <Link className="back-link" to="/search">
          ← Back to search
        </Link>
      </div>
    </div>
  );
}

export default UserProfile;
