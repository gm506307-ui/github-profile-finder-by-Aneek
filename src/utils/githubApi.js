export const getUser =
  async (username) => {
    const response =
      await fetch(
        `https://api.github.com/users/${username}`
      );

    return await response.json();
  };
export const getRepos =
  async (username) => {
    const response =
      await fetch(
        `https://api.github.com/users/${username}/repos`
      );
    return await response.json();
  };