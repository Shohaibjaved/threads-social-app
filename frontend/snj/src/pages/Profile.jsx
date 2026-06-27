import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Profile({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const userData = JSON.parse(localStorage.getItem('user'));
      setUser(userData);
    } catch (error) {
      setUser(null);
    }
  }, []);

  if (!user) {
    return (
      <div className="page profile">
        <h2>Please login to view profile</h2>
      </div>
    );
  }

  return (
    <div className="page profile">
      <h2>@{user.username}</h2>

      <p><b>Email:</b> {user.email}</p>
      <p><b>Bio:</b> {user.bio || 'No bio'}</p>
      <p><b>Joined:</b> {new Date(user.created_at).toLocaleDateString()}</p>

      <div className="stats">
        <div>
          <b>12</b>
          <span>Threads</span>
        </div>
        <div>
          <b>34</b>
          <span>Likes</span>
        </div>
      </div>

      <button onClick={() => {
        localStorage.removeItem('user');
        setIsLoggedIn(false);
        navigate("/");
      }}>
        Logout
      </button>
    </div>
  );
}

export default Profile;
