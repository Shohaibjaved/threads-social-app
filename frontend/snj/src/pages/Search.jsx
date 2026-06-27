import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  async function handleSearch(e) {
    const searchQuery = e.target.value;
    setQuery(searchQuery);

    if (searchQuery.trim() === "") {
      setResults([]);
      return;
    }

    try {
      const response = await axios.get(`http://localhost:5000/users/search?query=${searchQuery}`);
      
      if (Array.isArray(response.data)) {
        setResults(response.data);
      } else {
        setResults([]);
      }
    } catch (error) {
      setResults([]);
    }
  }

  return (
    <div className="page">
      <h2>Search Users</h2>
      <input
        type="text"
        placeholder="Search by username..."
        value={query}
        onChange={handleSearch}
        style={{ width: "100%", padding: "10px", marginBottom: "14px" }}
      />
      <ul>
        {results.map((user) => (
          <li key={user.id} style={{ marginBottom: "8px" }}>
            <Link to={`/user/${user.username}`} style={{ textDecoration: "none", color: "inherit" }}>
              <b>@{user.username}</b>{" "}
              <span style={{ color: "#888" }}>{user.bio || 'No bio'}</span>
            </Link>
          </li>
        ))}
        {query && results.length === 0 && <li>No users found.</li>}
      </ul>
    </div>
  );
}

export default Search;
