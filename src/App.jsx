import { useState, useEffect } from "react";
import "./App.css";
import ProfileCard from "./components/ProfileCard";
import RepoList from "./components/RepoList";
import Favorites from "./components/Favorites";
import SearchHistory from "./components/SearchHistory";
import Loader from "./components/Loader";
import useLocalStorage from "./hooks/useLocalStorage";
import LanguageChart from "./components/LanguageChart";
import Analytics from "./components/Analytics";
import {
  getUser,
  getRepos,
} from "./utils/githubApi";
function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [loading, setLoading] =
    useState(false);
  const [error, setError] =
    useState("");
  const [darkMode, setDarkMode] =
    useLocalStorage("theme", false);
  const [favorites, setFavorites] =
    useLocalStorage(
      "favorites",
      []
    );
  const [history, setHistory] =
    useLocalStorage(
      "history",
      []
    );
    const clearHistory = () => {
      setHistory([]);
    }
  const fetchUser = async (
    searchName = username
  ) => {
    if (!searchName.trim()) return;
    setLoading(true);
    setError("");
    const userData =
      await getUser(searchName);
    if (
      userData.message ===
      "Not Found"
    ) {
      setError(
        "User not found"
      );
      setUser(null);
      setRepos([]);
      setLoading(false);
      return;
    }
    setUser(userData);
    const repoData =
      await getRepos(searchName);
    setRepos(repoData);
    window.scrollTo({
  top: 0,
  behavior: "smooth",
});
    const newHistory = [
      searchName,
      ...history.filter(
        (item) =>
          item !== searchName
      ),
    ].slice(0, 5);
    setHistory(newHistory);
    setLoading(false);
  };
  const addFavorite = () => {
    if (
      favorites.some(
        (item) =>
          item.login ===
          user.login
      )
    )
      return;
    setFavorites([
      ...favorites,
      user,
    ]);
  };
  const removeFavorite = (
    login
  ) => {
    setFavorites(
      favorites.filter(
        (item) =>
          item.login !== login
      )
    );
  };
  const copyProfile = () => {
    navigator.clipboard.writeText(
      user.html_url
    );
    alert(
      "Profile URL copied!"
    );
  };
  return (
    <div
      className={
        darkMode
          ? "container dark"
          : "container"
      }
    >
      <h1>
     🚀 GitHub Profile Finder
     </h1>
<p>
  Search GitHub users,
  save favorites and
  explore repositories.
</p>
      <button
        onClick={() =>
          setDarkMode(
            !darkMode
          )
        }
      >
        {darkMode
          ? "☀️ Light"
          : "🌙 Dark"}
      </button>
      <div className="search-box">
        <input
          type="text"
          placeholder="GitHub username..."
          value={username}
          onChange={(e) =>
            setUsername(
              e.target.value
            )
          }
          onKeyDown={(e) => {
            if (
              e.key ===
              "Enter"
            ) {
              fetchUser();
            }
          }}
        />
        <button
          onClick={() =>
            fetchUser()
          }
        >
          Search
        </button>
      </div>
      {loading && <Loader />}
      {error && (
        <div className="error-card"> {error} </div>
      )}
      {!user &&
      !loading &&
      !error && (
        <div className="welcome-card">
        Search any GitHub
        username to begin
      </div>
)}
      {user && (
        <ProfileCard
          user={user}
          addFavorite={
            addFavorite
          }
          copyProfile={
            copyProfile
          }
        />
      )}
      {favorites.length >
        0 && (
        <Favorites
          favorites={
            favorites
          }
          removeFavorite={
            removeFavorite
          }
        />
      )}
      {history.length >
        0 && (
        <SearchHistory
          history={
            history
          }
          searchAgain={
            fetchUser
          }
          clearHistory={clearHistory}
        />
      )}
      <select
  value={
    selectedLanguage
  }
  onChange={(e) =>
    setSelectedLanguage(
      e.target.value
    )
  }
>
  <option value="All">
    All
  </option>
  <option value="JavaScript">
    JavaScript
  </option>
  <option value="TypeScript">
    TypeScript
  </option>
  <option value="Python">
    Python
  </option>
  <option value="Java">
    Java
  </option>
</select>
{repos.length > 0 && (
  <Analytics
    repos={repos}
  />
)}
{repos.length > 0 && (
  <LanguageChart
    repos={repos}
  />
)}
{repos.length > 0 && (
  <RepoList
    repos={repos}
    selectedLanguage={selectedLanguage}
  />
)}
<footer>
  Built with React + GitHub API by Aneek
</footer>
    </div>
  );
}
export default App;