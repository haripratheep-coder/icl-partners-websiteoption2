import React, { useMemo, useState } from 'react';
import { LineMaskHeading, Reveal } from './Reveal';

type LonLat = [number, number];

// Simplified geographic outlines centered around Asia-Pacific & Eurasia [lon, lat]
const CONTINENT_POLYGONS: LonLat[][] = [
  // Eurasia mainland (Europe -> Middle East -> India -> SE Asia -> East Asia -> Siberia)
  [
    [-9, 37], [-9, 43], [-2, 43], [2, 51], [9, 54], [12, 58], [20, 60],
    [28, 70], [45, 68], [68, 70], [100, 74], [135, 71], [170, 66],
    [162, 59], [156, 51], [142, 53], [136, 44], [129, 40], [126, 35],
    [122, 37], [119, 39], [122, 31], [119, 25], [114, 22], [108, 21],
    [109, 13], [104, 10], [101, 13], [103, 2], [100, 5], [98, 15],
    [94, 18], [89, 22], [85, 19], [80, 13], [77, 8], [73, 18],
    [69, 23], [62, 25], [56, 26], [51, 24], [58, 22], [53, 16],
    [44, 13], [39, 21], [35, 29], [32, 31], [35, 36], [27, 37],
    [24, 38], [20, 40], [14, 41], [12, 44], [7, 43], [3, 42], [-5, 36],
  ],
  // Africa
  [
    [-16, 15], [-17, 28], [-6, 35], [10, 37], [25, 32], [32, 31],
    [42, 12], [51, 11], [41, -2], [40, -15], [33, -26], [20, -35],
    [15, -24], [12, -10], [9, 4], [2, 6], [-8, 5],
  ],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [136, -15], [142, -11],
    [146, -18], [153, -26], [150, -37], [141, -38], [135, -34],
    [126, -33], [116, -34], [114, -27],
  ],
  // New Zealand
  [
    [173, -35], [178, -38], [175, -41], [171, -43], [167, -46], [170, -40],
  ],
  // Japan
  [
    [130, 32], [135, 34], [140, 36], [141, 41], [145, 44], [141, 45],
    [139, 39], [134, 35],
  ],
  // Sumatra & Java
  [
    [96, 5], [104, -1], [106, -6], [114, -8], [113, -9], [104, -6], [98, 1],
  ],
  // Borneo
  [
    [109, 1], [115, 6], [118, 5], [117, -2], [112, -3],
  ],
  // Philippines
  [
    [120, 18], [122, 16], [124, 11], [126, 7], [122, 8], [120, 14],
  ],
  // UK & Ireland
  [
    [-5, 50], [-2, 58], [1, 53], [-1, 51],
  ],
];

const CX = 220;
const CY = 220;
const RADIUS = 162;
const ORBIT_RX = RADIUS + 36;
const ORBIT_RY = 72;

function projectPoint(
  lonDeg: number,
  latDeg: number,
  centerLon: number,
  centerLat: number
): { x: number; y: number; z: number } {
  const rad = Math.PI / 180;
  const lon = lonDeg * rad;
  const lat = latDeg * rad;
  const lon0 = centerLon * rad;
  const lat0 = centerLat * rad;

  const dLon = lon - lon0;
  const cosLat = Math.cos(lat);
  const sinLat = Math.sin(lat);
  const cosLat0 = Math.cos(lat0);
  const sinLat0 = Math.sin(lat0);

  const z = sinLat0 * sinLat + cosLat0 * cosLat * Math.cos(dLon);
  let dx = RADIUS * cosLat * Math.sin(dLon);
  let dy = -RADIUS * (cosLat0 * sinLat - sinLat0 * cosLat * Math.cos(dLon));

  // Clamp back-hemisphere vertices smoothly onto the horizon limb so clipped continent fills stay intact
  if (z < 0) {
    const len = Math.hypot(dx, dy) || 1;
    dx = (dx / len) * (RADIUS + 4);
    dy = (dy / len) * (RADIUS + 4);
  }

  return { x: CX + dx, y: CY + dy, z };
}

function buildContinentPath(
  points: LonLat[],
  centerLon: number,
  centerLat: number
): string {
  const projected = points.map(([lon, lat]) =>
    projectPoint(lon, lat, centerLon, centerLat)
  );
  if (!projected.some((p) => p.z > 0.02)) return '';
  return (
    projected
      .map(
        (pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`
      )
      .join(' ') + ' Z'
  );
}

function buildGraticulePath(
  points: LonLat[],
  centerLon: number,
  centerLat: number
): string {
  const projected = points.map(([lon, lat]) =>
    projectPoint(lon, lat, centerLon, centerLat)
  );
  const segments: string[] = [];
  let penDown = false;
  for (const pt of projected) {
    if (pt.z >= -0.02) {
      segments.push(
        `${penDown ? 'L' : 'M'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`
      );
      penDown = true;
    } else {
      penDown = false;
    }
  }
  return segments.join(' ');
}

export function GlobalPerspectiveSection() {
  const [hoverOffset, setHoverOffset] = useState<{ lon: number; lat: number }>({
    lon: 0,
    lat: 0,
  });

  const centerLon = 98 + hoverOffset.lon;
  const centerLat = 16 + hoverOffset.lat;

  const { landPaths, graticulePaths } = useMemo(() => {
    const lands = CONTINENT_POLYGONS.map((poly) =>
      buildContinentPath(poly, centerLon, centerLat)
    ).filter(Boolean);

    const grats: string[] = [];
    for (let lat = -60; lat <= 60; lat += 30) {
      const ring: LonLat[] = [];
      for (let lon = -180; lon <= 180; lon += 6) {
        ring.push([lon, lat]);
      }
      const p = buildGraticulePath(ring, centerLon, centerLat);
      if (p) grats.push(p);
    }
    for (let lon = -180; lon < 180; lon += 30) {
      const meridian: LonLat[] = [];
      for (let lat = -84; lat <= 84; lat += 6) {
        meridian.push([lon, lat]);
      }
      const p = buildGraticulePath(meridian, centerLon, centerLat);
      if (p) grats.push(p);
    }
    return { landPaths: lands, graticulePaths: grats };
  }, [centerLon, centerLat]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setHoverOffset({
      lon: Math.round(nx * 24 * 10) / 10,
      lat: Math.round(-ny * 16 * 10) / 10,
    });
  };

  const resetOffset = () => setHoverOffset({ lon: 0, lat: 0 });

  // Exact parametric points on the orbital ellipse (angles in radians)
  const orbitNodes = [
    { angle: Math.PI, r: 3.5, fill: '#D7AD6B', front: true },
    { angle: -Math.PI * 0.24, r: 3.5, fill: '#D7AD6B', front: false },
    { angle: Math.PI * 0.65, r: 3.5, fill: '#D7AD6B', front: true },
    { angle: Math.PI * 0.22, r: 3, fill: '#FBF7F1', front: true },
  ];

  const backArc = `M ${CX - ORBIT_RX} ${CY} A ${ORBIT_RX} ${ORBIT_RY} 0 0 1 ${CX + ORBIT_RX} ${CY}`;
  const frontArc = `M ${CX + ORBIT_RX} ${CY} A ${ORBIT_RX} ${ORBIT_RY} 0 0 1 ${CX - ORBIT_RX} ${CY}`;

  return (
    <section
      id="global-perspective"
      className="bg-[#1C352D] text-[#FBF7F1] icl-section-py"
    >
      <div className="icl-container">
        <Reveal>
          <div className="border border-[#FBF7F1]/14 bg-[#274036]/45 p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <Reveal>
                <p className="type-eyebrow text-[#D7AD6B] mb-5">
                  GLOBAL PERSPECTIVE
                </p>
              </Reveal>
              <LineMaskHeading
                className="type-h1 text-[#FBF7F1]"
                lines={[
                  'Based in Asia.',
                  <em className="font-serif italic text-[#D7AD6B]">
                    Working globally.
                  </em>,
                ]}
              />

              <Reveal delayMs={100}>
                <div className="w-[40px] h-px bg-[#D7AD6B] my-7" />

                <p className="type-body text-[#FBF7F1]/78 max-w-[460px]">
                  ICL Partners works with founders and leadership teams across markets and cultures. Our global experience broadens the perspective we bring, while the work remains grounded in the context of each business.
                </p>
              </Reveal>
            </div>

            {/* Right Redesigned Architectural Globe */}
            <div
              className="lg:col-span-6 flex items-center justify-center"
              onMouseMove={handleMouseMove}
              onMouseLeave={resetOffset}
            >
              <div className="relative w-full max-w-[360px] lg:max-w-[440px] aspect-square">
                <svg
                  viewBox="0 0 440 440"
                  className="w-full h-full select-none"
                  role="img"
                  aria-label="Global perspective globe centered on Asia with international orbital connections"
                >
                  <defs>
                    <radialGradient id="icl-globe-bg" cx="42%" cy="38%" r="62%">
                      <stop offset="0%" stopColor="#2E4B40" />
                      <stop offset="68%" stopColor="#1C352D" />
                      <stop offset="100%" stopColor="#162A23" />
                    </radialGradient>
                    <clipPath id="icl-globe-clip">
                      <circle cx={CX} cy={CY} r={RADIUS} />
                    </clipPath>
                  </defs>

                  {/* Outer reference ring */}
                  <circle
                    cx={CX}
                    cy={CY}
                    r={RADIUS + 26}
                    fill="none"
                    stroke="#FBF7F1"
                    strokeOpacity={0.08}
                    strokeDasharray="2 6"
                  />

                  {/* Back half of tilted Gold orbital arc */}
                  <g transform={`rotate(-22 ${CX} ${CY})`}>
                    <path
                      d={backArc}
                      fill="none"
                      stroke="#D7AD6B"
                      strokeOpacity={0.35}
                      strokeWidth={1}
                    />
                    {orbitNodes
                      .filter((n) => !n.front)
                      .map((n, idx) => (
                        <circle
                          key={`back-node-${idx}`}
                          cx={CX + ORBIT_RX * Math.cos(n.angle)}
                          cy={CY + ORBIT_RY * Math.sin(n.angle)}
                          r={n.r}
                          fill={n.fill}
                          opacity={0.75}
                        />
                      ))}
                  </g>

                  {/* Globe sphere */}
                  <circle
                    cx={CX}
                    cy={CY}
                    r={RADIUS}
                    fill="url(#icl-globe-bg)"
                    stroke="#D7AD6B"
                    strokeOpacity={0.45}
                    strokeWidth={1}
                  />

                  {/* Graticules & Continents clipped to sphere */}
                  <g clipPath="url(#icl-globe-clip)">
                    {graticulePaths.map((d, i) => (
                      <path
                        key={`grat-${i}`}
                        d={d}
                        fill="none"
                        stroke="#FBF7F1"
                        strokeOpacity={0.09}
                        strokeWidth={0.8}
                      />
                    ))}

                    {landPaths.map((d, i) => (
                      <path
                        key={`land-${i}`}
                        d={d}
                        fill="#D7AD6B"
                        fillOpacity={0.22}
                        stroke="#D7AD6B"
                        strokeOpacity={0.62}
                        strokeWidth={1}
                        strokeLinejoin="round"
                      />
                    ))}
                  </g>

                  {/* Front half of tilted Gold orbital arc */}
                  <g transform={`rotate(-22 ${CX} ${CY})`}>
                    <path
                      d={frontArc}
                      fill="none"
                      stroke="#D7AD6B"
                      strokeOpacity={0.78}
                      strokeWidth={1.1}
                    />
                    {orbitNodes
                      .filter((n) => n.front)
                      .map((n, idx) => (
                        <circle
                          key={`front-node-${idx}`}
                          cx={CX + ORBIT_RX * Math.cos(n.angle)}
                          cy={CY + ORBIT_RY * Math.sin(n.angle)}
                          r={n.r}
                          fill={n.fill}
                        />
                      ))}
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
