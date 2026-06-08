function SearchHistory({
  history,
  searchAgain,
  clearHistory,
}) {
  return (
    <div className="history">
      <h2>
        Recent Searches
      </h2>
      <div className="history-list">
        {history.map(
          (item) => (
            <button
              key={item}
              onClick={() =>
                searchAgain(
                  item
                )
              }
            >
              {item}
            </button>
          )
        )}
      </div>
      <button
        onClick={
          clearHistory
        }
      >
        Clear History
      </button>
    </div>
  );
}
export default SearchHistory;