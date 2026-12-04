// Red neuronal en SVG: es el elemento gráfico central de la identidad.
// Capas de nodos huecos unidas por líneas finas; el último nodo (la salida)
// se rellena con el color de acento. Un recorrido resaltado muestra cómo
// la información llega a la salida.

const W = 520;
const H = 420;

function layout(layers) {
  const xs = layers.map((_, i) => 50 + (i * (W - 110)) / (layers.length - 1));
  return layers.map((count, i) => {
    const gap = Math.min(78, (H - 80) / Math.max(count - 1, 1));
    const top = H / 2 - (gap * (count - 1)) / 2;
    return Array.from({ length: count }, (_, j) => ({ x: xs[i], y: top + gap * j }));
  });
}

const NeuralNet = ({ layers = [4, 5, 4, 1], path = [1, 2, 1, 0], label, decorative = false, className = "" }) => {
  const pts = layout(layers);
  const lines = [];
  pts.slice(0, -1).forEach((layer, i) =>
    layer.forEach((a, ai) =>
      pts[i + 1].forEach((b, bi) => lines.push({ a, b, key: `${i}-${ai}-${bi}` }))
    )
  );
  const trail = path.map((n, i) => pts[i][n]);
  const d = trail.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ");
  const last = pts[pts.length - 1][0];

  return (
    <svg
      className={`neural ${className}`}
      viewBox={`0 0 ${W} ${H}`}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? "true" : undefined}
      focusable="false"
    >
      <g className="neural__links">
        {lines.map(({ a, b, key }) => (
          <line key={key} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
        ))}
      </g>
      <path className="neural__trail" d={d} pathLength="100" />
      <g className="neural__nodes">
        {pts.slice(0, -1).flat().map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="7" />
        ))}
      </g>
      <circle className="neural__halo" cx={last.x} cy={last.y} r="22" />
      <circle className="neural__out" cx={last.x} cy={last.y} r="12" />
    </svg>
  );
};

export default NeuralNet;
