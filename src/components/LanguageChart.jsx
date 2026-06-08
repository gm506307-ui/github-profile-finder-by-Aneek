import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";
function LanguageChart({
  repos,
}) {
  const languageCount =
    {};
  repos.forEach(
    (repo) => {
      if (
        repo.language
      ) {
        languageCount[
          repo.language
        ] =
          (languageCount[
            repo.language
          ] || 0) + 1;
      }
    }
  );
  const data =
    Object.entries(
      languageCount
    ).map(
      ([name, value]) => ({
        name,
        value,
      })
    );
  return (
    <div>
      <h2>
        Language Usage
      </h2>
      <PieChart
        width={350}
        height={300}
      >
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          outerRadius={
            100
          }
        >
          {data.map(
            (
              entry,
              index
            ) => (
              <Cell
                key={
                  index
                }
              />
            )
          )}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}
export default LanguageChart;