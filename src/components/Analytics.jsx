function Analytics({ repos }) {
  const totalStars = repos.reduce(
    (sum, repo) =>
      sum + repo.stargazers_count,
    0
  );
  const totalForks = repos.reduce(
    (sum, repo) =>
      sum + repo.forks,
    0
  );
  const mostStarred =
    repos.length > 0
      ? repos.reduce(
          (prev, current) =>
            prev.stargazers_count >
            current.stargazers_count
              ? prev
              : current
        )
      : null;
  const languageCount = {};
  repos.forEach((repo) => {
    if (repo.language) {
      languageCount[
        repo.language
      ] =
        (languageCount[
          repo.language
        ] || 0) + 1;
    }
  });
  const topLanguage =
    Object.keys(languageCount)
      .length > 0
      ? Object.keys(
          languageCount
        ).reduce((a, b) =>
          languageCount[a] >
          languageCount[b]
            ? a
            : b
        )
      : "N/A";
  return (
    <div className="analytics">
      <h2>
        GitHub Analytics
      </h2>
      <p>
        ⭐ Total Stars:
        {totalStars}
      </p>
      <p>
        🍴 Total Forks:
        {totalForks}
      </p>
      <p>
        📦 Repositories:
        {repos.length}
      </p>
      <p>
        🏆 Most Starred:
        {mostStarred
          ? mostStarred.name
          : "N/A"}
      </p>
      <p>
        💻 Top Language:
        {topLanguage}
      </p>
    </div>
  );
}
export default Analytics;