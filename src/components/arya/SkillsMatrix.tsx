import { skillAreas, type SkillArea } from "@/config/site";
import { cn } from "@/lib/utils";

const colorVar: Record<SkillArea["color"], string> = {
  cobalt: "var(--cobalt)",
  yellow: "var(--yellow)",
  teal: "var(--teal)",
  coral: "var(--coral)",
};

/**
 * SkillsMatrix — honest skills radar visualization.
 * NOT percentage-based fake skill bars. Shows 8 skill areas on a 1-5 level
 * (honest: not all 5/5). Rendered as an SVG radar/spider chart with
 * neobrutalism styling.
 */
export function SkillsMatrix({ className }: { className?: string }) {
  const size = 280;
  const center = size / 2;
  const maxRadius = size / 2 - 50;
  const levels = 5;
  const angleStep = (Math.PI * 2) / skillAreas.length;

  // Calculate polygon points for each skill level
  function getPoint(index: number, level: number) {
    const angle = index * angleStep - Math.PI / 2;
    const radius = (level / levels) * maxRadius;
    return {
      x: center + Math.cos(angle) * radius,
      y: center + Math.sin(angle) * radius,
    };
  }

  // Build the skill polygon (outer shape)
  const skillPoints = skillAreas
    .map((skill, i) => {
      const p = getPoint(i, skill.level);
      return `${p.x},${p.y}`;
    })
    .join(" ");

  return (
    <div className={cn("bg-[var(--surface)] nb-border-2 nb-shadow-sm p-4", className)}>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-ink/70">
          Skills Radar
        </h3>
        <span className="font-mono-label text-[9px] font-bold uppercase tracking-wider text-ink/40">
          1–5 · honest
        </span>
      </div>

      <div className="grid place-items-center">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="h-auto w-full max-w-[280px]"
          role="img"
          aria-label="Radar kemampuan: 8 area skill dengan level 1 sampai 5"
        >
          {/* Grid polygons (concentric) */}
          {Array.from({ length: levels }, (_, i) => i + 1).map((level) => {
            const points = skillAreas
              .map((_, idx) => {
                const p = getPoint(idx, level);
                return `${p.x},${p.y}`;
              })
              .join(" ");
            return (
              <polygon
                key={level}
                points={points}
                fill="none"
                stroke="var(--ink)"
                strokeWidth={level === levels ? 2 : 1}
                strokeOpacity={level === levels ? 0.6 : 0.2}
              />
            );
          })}

          {/* Axis lines */}
          {skillAreas.map((_, i) => {
            const p = getPoint(i, levels);
            return (
              <line
                key={i}
                x1={center}
                y1={center}
                x2={p.x}
                y2={p.y}
                stroke="var(--ink)"
                strokeWidth={1}
                strokeOpacity={0.2}
              />
            );
          })}

          {/* Skill polygon (filled) */}
          <polygon
            points={skillPoints}
            fill="var(--cobalt)"
            fillOpacity={0.25}
            stroke="var(--cobalt)"
            strokeWidth={2.5}
            strokeLinejoin="round"
          />

          {/* Skill points (dots) */}
          {skillAreas.map((skill, i) => {
            const p = getPoint(i, skill.level);
            return (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r={6}
                fill={colorVar[skill.color]}
                stroke="var(--ink)"
                strokeWidth={1.5}
              />
            );
          })}

          {/* Labels */}
          {skillAreas.map((skill, i) => {
            const labelP = getPoint(i, levels + 0.8);
            return (
              <g key={i}>
                <text
                  x={labelP.x}
                  y={labelP.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="font-mono-label"
                  fontSize={9}
                  fontWeight={700}
                  fill="var(--ink)"
                >
                  {skill.short}
                </text>
                <text
                  x={labelP.x}
                  y={labelP.y + 11}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="font-mono-label"
                  fontSize={7}
                  fill="var(--ink)"
                  fillOpacity={0.5}
                >
                  {skill.level}/5
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="mt-3 grid grid-cols-2 gap-1">
        {skillAreas.map((skill) => (
          <div
            key={skill.name}
            className="flex items-center gap-1.5 font-mono-label text-[10px] font-semibold text-ink/70"
          >
            <span
              aria-hidden
              className="inline-block h-2 w-2 shrink-0"
              style={{ background: colorVar[skill.color], border: "1.5px solid var(--ink)" }}
            />
            <span className="flex-1 truncate">{skill.name}</span>
            <span className="text-ink/50">{skill.level}/5</span>
          </div>
        ))}
      </div>
    </div>
  );
}
