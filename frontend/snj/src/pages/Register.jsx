import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  async function handleRegister() {
    const username = document.querySelector('input[placeholder="Username"]').value;
    const email = document.querySelector('input[placeholder="Email"]').value;
    const password = document.querySelector('input[type="password"]').value;

    try {
      const response = await axios.post('http://localhost:5000/users', {
        username: username,
        email: email,
        password: password
      });

      if (response.data === "User registered successfully") {
        alert('Registration successful! Please login.');
        navigate("/");
      } else {
        alert('Registration failed');
      }
    } catch (error) {
      alert('Error connecting to server');
    }
  }

  return (
    <div className="auth-page">
      <h1 className="app-title">Threads</h1>

      <input placeholder="Username" />
      <input placeholder="Email" />
      <input type="password" placeholder="Password" />

      <button onClick={handleRegister}>
        Register
      </button>

      <p className="auth-text">
        Already have an account?
        <span onClick={() => navigate("/")}> Login</span>
      </p>
    </div>
  );
}

export default Register;
