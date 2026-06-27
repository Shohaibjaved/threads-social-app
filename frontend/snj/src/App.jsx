import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Feed from "./pages/Feed";
import CreateThread from "./pages/CreateThread";
import MyThreads from "./pages/MyThread";
import Profile from "./pages/Profile";
import Search from "./pages/Search";
import UserProfile from "./pages/UserProfile";
import Navbar from "./components/navbar.jsx";
import PageTransition from "./PageTransition.jsx";

import "./styles/app.css";

function App() {
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      if (user && user.id) {
        setIsLoggedIn(true);
      }
    } catch (error) {
      setIsLoggedIn(false);
    }
  }, []);

  return (
    <div className={darkMode ? "dark" : ""}>
      {isLoggedIn && (
        <Navbar darkMode={darkMode} onToggleTheme={() => setDarkMode((d) => !d)} />
      )}

      <PageTransition locationKey={location.key}>
        <Routes location={location}>
        {/* LOGIN */}
        <Route
          path="/"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />

        {/* REGISTER */}
        <Route path="/register" element={<Register />} />

        {/* SEARCH */}
        <Route path="/search" element={<Search />} />

        {/* USER PROFILE */}
        <Route path="/user/:username" element={<UserProfile />} />

        {/* FEED */}
        <Route
          path="/feed"
          element={
            isLoggedIn ? <Feed /> : <Navigate to="/" />
          }
        />

        {/* CREATE THREAD */}
        <Route
          path="/create"
          element={
            isLoggedIn ? <CreateThread /> : <Navigate to="/" />
          }
        />

        {/* MY THREADS */}
        <Route
          path="/mythreads"
          element={
            isLoggedIn ? <MyThreads /> : <Navigate to="/" />
          }
        />

        {/* PROFILE */}
        <Route
          path="/profile"
          element={
            isLoggedIn ? (
              <Profile setIsLoggedIn={setIsLoggedIn} />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        </Routes>
      </PageTransition>
    </div>
  );
}

export default App;
