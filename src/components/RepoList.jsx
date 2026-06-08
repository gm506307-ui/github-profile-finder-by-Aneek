import { motion } from "framer-motion";
function RepoList({
repos,
selectedLanguage,
}) {
const filteredRepos =
selectedLanguage === "All"
? repos
: repos.filter(
(repo) =>
repo.language ===
selectedLanguage
);
const sortedRepos = [
...filteredRepos,
]
.sort(
(a, b) =>
b.stargazers_count -
a.stargazers_count
)
.slice(0, 5);
return (
<div className="repo-section">
<h2>
Top Repositories (
{filteredRepos.length}
)
</h2>
  {sortedRepos.map(
    (repo) => (
      <motion.div
        key={repo.id}
        className="repo-card"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.3,
        }}
      >
        <h3>
          {repo.name}
        </h3>
        <p>
          ⭐{" "}
          {
            repo.stargazers_count
          }
        </p>
        <p>
          {repo.language ||
            "N/A"}
        </p>
        <a
          href={
            repo.html_url
          }
          target="_blank"
          rel="noreferrer"
        >
          Open Repo
        </a>
      </motion.div>
    )
  )}
</div>
);
}
export default RepoList;