/**
 * Layered, drifting waves with a glowing crest, inspired by a
 * bioluminescent shoreline at night. Each SVG is two identical periods
 * wide so translating it by -50% loops seamlessly.
 */
const wave = (amp, offset) => {
  // two periods across a 2880-wide viewBox
  let d = `M0 ${offset}`;
  for (let i = 0; i < 4; i += 1) {
    const x = i * 720;
    const dir = i % 2 === 0 ? -1 : 1;
    d += ` C ${x + 240} ${offset + dir * amp}, ${x + 480} ${offset + dir * amp}, ${x + 720} ${offset}`;
  }
  return d;
};

const layers = [
  { amp: 26, offset: 70, fill: "var(--wave-1)", duration: 28, crest: false },
  { amp: 18, offset: 95, fill: "var(--wave-2)", duration: 18, crest: true },
  { amp: 12, offset: 125, fill: "var(--bg)", duration: 22, crest: false },
];

function OceanWaves() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[180px] overflow-hidden max-sm:h-[120px]" aria-hidden="true">
      {/* soft glow of the shoreline */}
      <div className="absolute inset-x-0 bottom-0 h-full bg-[radial-gradient(ellipse_at_50%_100%,var(--glow),transparent_70%)] opacity-60" />
      {layers.map((layer, index) => {
        const path = wave(layer.amp, layer.offset);
        return (
          <div
            className="wave-layer"
            key={index}
            style={{ animationDuration: `${layer.duration}s`, animationDirection: index === 1 ? "reverse" : "normal" }}
          >
            <svg viewBox="0 0 2880 180" preserveAspectRatio="none">
              <path d={`${path} L2880 180 L0 180 Z`} fill={layer.fill} />
              {layer.crest && (
                <path
                  className="wave-crest"
                  d={path}
                  fill="none"
                  stroke="var(--wave-crest)"
                  strokeWidth="2.5"
                  strokeDasharray="2 10 18 6 4 14"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </div>
        );
      })}
    </div>
  );
}

export default OceanWaves;
