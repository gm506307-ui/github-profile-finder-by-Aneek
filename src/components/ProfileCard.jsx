import {motion} from "framer-motion";
function ProfileCard({
  user,
  addFavorite,
  copyProfile,
}) {
  return (
    <motion.div
  className="profile-card"
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}>
      <img
        src={user.avatar_url}
        alt={user.login}
      />
      <h2>{user.name}</h2>
      <p>@{user.login}</p>
      <p>{user.bio}</p>
      <p>Joined:{" "}{new Date(user.created_at).toLocaleDateString()}</p>
      <div className="stats">
        <div className="stat-card">
          <h3>{user.followers}</h3>
          <p>Followers</p>
        </div>
        <div className="stat-card">
          <h3>{user.following}</h3>
          <p>Following</p>
        </div>
        <div className="stat-card">
          <h3>{user.public_repos}</h3>
          <p>Repos</p>
        </div>
      </div>
      <button onClick={addFavorite}>
        ⭐ Favorite
      </button>
      <button onClick={copyProfile}>
        📋 Copy URL
      </button>
      <br />
      <a
        href={user.html_url}
        target="_blank"
        rel="noreferrer"
      >
        View Profile
      </a>
    </motion.div>
  );
}
export default ProfileCard;