// Representaciones conceptuales de proyectos sin captura pública.
// Son diagramas, no capturas: siempre se rotulan como conceptuales.
import NeuralNet from "./NeuralNet";

const flows = {
  vinitec: {
    label: "Diagrama conceptual de App Vinitec: planilla móvil, sincronización y panel de escritorio",
    steps: [["Planilla", "móvil"], ["Sincronización"], ["Panel de", "escritorio"]],
  },
  barberia: {
    label: "Diagrama conceptual de App Barbería: sucursales, caja diaria y clientes con puntos",
    steps: [["Sucursales"], ["Caja", "diaria"], ["Clientes", "y puntos"]],
  },
};

const Flow = ({ steps, label }) => (
  <svg viewBox="0 0 480 260" role="img" aria-label={label} className="concept__svg" focusable="false">
    {steps.map((lines, i) => {
      const x = 10 + i * 160;
      const yOf = (n) => (n === 1 ? 62 : 104);
      const y = yOf(i);
      return (
        <g key={lines.join("")}>
          {i > 0 && <line className="concept__link" x1={x - 20} y1={yOf(i - 1) + 46} x2={x} y2={y + 46} />}
          <rect className={i === 1 ? "concept__box concept__box--hot" : "concept__box"} x={x} y={y} width="140" height="92" rx="8" />
          {lines.map((t, j) => (
            <text className="concept__text" key={t} x={x + 70} y={y + 46 + (j - (lines.length - 1) / 2) * 24 + 7} textAnchor="middle">
              {t}
            </text>
          ))}
        </g>
      );
    })}
  </svg>
);

const Concept = ({ kind }) => {
  const flow = flows[kind];
  return (
    <div className="concept">
      {flow ? (
        <Flow steps={flow.steps} label={flow.label} />
      ) : (
        <NeuralNet layers={[3, 4, 3, 1]} path={[1, 2, 1, 0]} label="Diagrama conceptual de una red neuronal, identidad de este portfolio" />
      )}
      <span className="concept__tag">Representación conceptual</span>
    </div>
  );
};

export default Concept;
