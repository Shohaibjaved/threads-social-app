import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login({ setIsLoggedIn }) {
  const navigate = useNavigate();

  async function handleLogin() {
    const email = document.querySelector('input[type="email"]').value;
    const password = document.querySelector('input[type="password"]').value;

    try {
      const response = await axios.post('http://localhost:5000/login', {
        email: email,
        password: password
      });

      if (response.data.length > 0) {
        localStorage.setItem('user', JSON.stringify(response.data[0]));
        setIsLoggedIn(true);
        navigate("/feed");
      } else {
        alert('Invalid credentials');
      }
    } catch (error) {
      alert('Error connecting to server');
    }
  }

  return (
    <div className="auth-page">
      <h1 className="app-title">Threads</h1>

      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />

      <button onClick={handleLogin}>
        Login
      </button>

      <p className="auth-text">
        Don’t have an account?
        <span onClick={() => navigate("/register")}> Register</span>
      </p>
    </div>
  );
}

export default Login;
