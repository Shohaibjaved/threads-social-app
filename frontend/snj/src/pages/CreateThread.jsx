import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreateThread() {
  const [text, setText] = useState("");
  const navigate = useNavigate();

  async function handlePost() {
    if (text.trim() === "") return;

    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      alert('Please login first');
      navigate('/');
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/threads', {
        user_id: user.id,
        content: text
      });

      if (response.data === "Thread created") {
        alert('Thread posted successfully!');
        setText("");
        navigate("/feed");
      } else {
        alert('Failed to post thread');
      }
    } catch (error) {
      alert('Error connecting to server');
    }
  }

  return (
    <div className="page">
      <h2>Create Thread</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={200}
        placeholder="What's happening?"
      />
      <p>{text.length}/200</p>
      <button onClick={handlePost}>Post</button>
    </div>
  );
}

export default CreateThread;
