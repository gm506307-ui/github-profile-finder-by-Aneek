import {motion} from "framer-motion";
function Favorites({
  favorites,
  removeFavorite,
}) {
  return (
    <div className="favorites">
      <h2>Favorites ({favorites.length})</h2>
      {favorites.map(
        (fav) => (
          <motion.div
  key={fav.login}
  initial={{ x: -30, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
>
            {fav.login}
            <button
              onClick={() =>
                removeFavorite(
                  fav.login
                )
              }
            >
              ❌
            </button>
          </motion.div>
        )
      )}
    </div>
  );
}
export default Favorites;