// Planilla "antes / ahora": el elemento central del sitio.
// Lo de antes aparece tachado; lo de ahora, en azul birome.
const Ledger = ({ rows, caption, animated = false, compact = false }) => {
  if (!rows?.length) return null;
  const className = ["ledger", compact && "ledger--compact", animated && "ledger--animated"]
    .filter(Boolean)
    .join(" ");

  return (
    <table className={className}>
      {caption && <caption>{caption}</caption>}
      <thead>
        <tr>
          <th scope="col">Indicador</th>
          <th scope="col">Antes</th>
          <th scope="col">Ahora</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={row.what} style={animated ? { "--i": i } : undefined}>
            <th scope="row">
              {row.what}
              {row.source && <span className="ledger__source">{row.source}</span>}
            </th>
            <td className="ledger__before">
              <s>{row.before}</s>
            </td>
            <td className="ledger__after">{row.after}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Ledger;
