export default function ComparisonTable({ rows }) {
  return (
    <section id="porownanie" className="section">
      <div className="container">
        <h2>Zestawienie parametrów technicznych</h2>
        <div className="table-wrapper">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Parametr</th>
                <th>BAC Concorde</th>
                <th>McDonnell Douglas DC-10</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.parameter}>
                  <td data-label="Parametr">{row.parameter}</td>
                  <td data-label="BAC Concorde">{row.concorde}</td>
                  <td data-label="McDonnell Douglas DC-10">{row.dc10}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}