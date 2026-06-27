import { useState, useEffect } from "react";
import ThreadCard from "../components/ThreadCard";
import axios from "axios";

function Feed() {
  const [threads, setThreads] = useState([]);

  useEffect(() => {
    async function fetchThreads() {
      try {
        const response = await axios.get('http://localhost:5000/threads');
        
        if (Array.isArray(response.data)) {
          setThreads(response.data);
        } else {
          alert('Failed to load threads');
        }
      } catch (error) {
        alert('Error connecting to server');
      }
    }

    fetchThreads();
  }, []);

  return (
    <div className="page">
      <h2>Feed</h2>
      {threads.map((thread) => (
        <ThreadCard key={thread.id} thread={thread} />
      ))}
    </div>
  );
}

export default Feed;
