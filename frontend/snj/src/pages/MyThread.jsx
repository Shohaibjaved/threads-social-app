import { useState, useEffect } from "react";
import ThreadCard from "../components/ThreadCard";
import axios from "axios";

function MyThreads() {
  const [threads, setThreads] = useState([]);

  useEffect(() => {
    async function fetchMyThreads() {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user) return;

        const response = await axios.get('http://localhost:5000/threads');
        
        if (Array.isArray(response.data)) {
          const userThreads = response.data.filter(thread => thread.user_id === user.id);
          setThreads(userThreads);
        }
      } catch (error) {
        alert('Error loading your threads');
      }
    }

    fetchMyThreads();
  }, []);

  async function deleteThread(id) {
    try {
      await axios.delete(`http://localhost:5000/threads/${id}`);
      setThreads(threads.filter((t) => t.id !== id));
      alert('Thread deleted successfully');
    } catch (error) {
      alert('Error deleting thread');
    }
  }

  return (
    <div className="page">
      <h2>My Threads</h2>
      {threads.map((thread) => (
        <ThreadCard
          key={thread.id}
          thread={thread}
          showDelete={true}
          onDelete={deleteThread}
        />
      ))}
    </div>
  );
}

export default MyThreads;
