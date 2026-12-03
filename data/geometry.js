/* ==========================================================================
   Advanced Geometry Lab — 5 Interactive SVG Modules for Hard SAT Geometry
   (For the visual proofs Desmos can't draw for you!)
   ========================================================================== */

window.SAT_GEO_MODULES = [
  {
    id: 'g1',
    title: 'Bowtie & Nested Similar Triangles',
    subtitle: 'Match corresponding sides by angles — never trust how the drawing looks, and ignore distractor sides.',
    rules: [
      { title: 'AA Similarity', body: 'Two equal angles guarantee similar triangles. Look for vertical angles (X-shape) or parallel lines (alternate interior angles).' },
      { title: 'Match by Opposite Angle', body: 'Pair the side across from angle Q in Triangle 1 with the side across from angle Q in Triangle 2.' },
      { title: 'Expect 1 Distractor Side', body: 'Hard SAT questions almost always give you an extra side length you never use.' }
    ],
    steps: [
      { label: 'All Sides', caption: 'Equal angles (<strong>a°</strong> and vertical angles at <strong>Q</strong>) lock in matching sides: <strong>70 ↔ 63</strong> and <strong>60 ↔ YZ</strong>.' },
      { label: 'Pair 1: 70 ↔ 63', caption: '<strong>Between a° and Q:</strong> WQ = 70 matches YQ = 63 → scale factor = 63 / 70 = 9/10.' },
      { label: 'Pair 2: 60 ↔ YZ', caption: '<strong>Opposite Q:</strong> WX = 60 matches YZ → YZ = 60 × (63 / 70) = <strong>54</strong>.' },
      { label: 'Trap: 120', caption: '<strong>Distractor (opposite a°):</strong> XQ = 120 matches QZ, which is neither given nor asked for — ignore it!' }
    ],
    renderSvg: function (stepIdx) {
      const op = (list) => (stepIdx === 0 || list.includes(stepIdx)) ? '1' : '0.18';
      return `
        <svg viewBox="0 0 520 220" aria-label="Bowtie similar triangles diagram">
          <polygon points="120,54 260,110 80,182" fill="#1d4ed8" fill-opacity="0.06" />
          <polygon points="385,60 260,110 410,170" fill="#15803d" fill-opacity="0.06" />
          <path d="M 111,78 A 26,26 0 0,0 144,64" fill="none" stroke="#d97706" stroke-width="2" />
          <path d="M 361,70 A 26,26 0 0,0 391,85" fill="none" stroke="#d97706" stroke-width="2" />
          <path d="M 237,101 A 25,25 0 0,0 237,119" fill="none" stroke="#1d4ed8" stroke-width="2" />
          <path d="M 283,101 A 25,25 0 0,1 283,119" fill="none" stroke="#1d4ed8" stroke-width="2" />

          <line x1="260" y1="110" x2="410" y2="170" stroke="var(--text-muted)" stroke-width="2" opacity="${op([3])}" />
          <line x1="80" y1="182" x2="260" y2="110" stroke="var(--text-muted)" stroke-width="2.5" stroke-dasharray="6 4" opacity="${op([3])}" />

          <line x1="120" y1="54" x2="260" y2="110" stroke="#1d4ed8" stroke-width="3.5" stroke-linecap="round" opacity="${op([1])}" />
          <line x1="260" y1="110" x2="385" y2="60" stroke="#1d4ed8" stroke-width="3.5" stroke-linecap="round" opacity="${op([1])}" />

          <line x1="120" y1="54" x2="80" y2="182" stroke="#15803d" stroke-width="3.5" stroke-linecap="round" opacity="${op([2])}" />
          <line x1="385" y1="60" x2="410" y2="170" stroke="#15803d" stroke-width="3.5" stroke-linecap="round" opacity="${op([2])}" />

          <circle cx="120" cy="54" r="3.5" fill="var(--text)" />
          <circle cx="80" cy="182" r="3.5" fill="var(--text)" />
          <circle cx="260" cy="110" r="4" fill="var(--text)" />
          <circle cx="385" cy="60" r="3.5" fill="var(--text)" />
          <circle cx="410" cy="170" r="3.5" fill="var(--text)" />

          <text x="112" y="42" font-size="14" font-weight="700" fill="var(--text)">W</text>
          <text x="62" y="196" font-size="14" font-weight="700" fill="var(--text)">X</text>
          <text x="255" y="140" font-size="14" font-weight="700" fill="var(--text)">Q</text>
          <text x="382" y="46" font-size="14" font-weight="700" fill="var(--text)">Y</text>
          <text x="418" y="182" font-size="14" font-weight="700" fill="var(--text)">Z</text>

          <text x="122" y="92" font-size="12" font-weight="700" fill="#d97706">a°</text>
          <text x="364" y="92" font-size="12" font-weight="700" fill="#d97706">a°</text>

          <text x="184" y="70" font-size="13" font-weight="700" fill="#1d4ed8" opacity="${op([1])}">70</text>
          <text x="310" y="72" font-size="13" font-weight="700" fill="#1d4ed8" opacity="${op([1])}">63</text>
          <text x="72" y="118" font-size="13" font-weight="700" fill="#15803d" opacity="${op([2])}">60</text>
          <text x="408" y="114" font-size="13" font-weight="700" fill="#15803d" opacity="${op([2])}">YZ = 54</text>
          <text x="160" y="168" font-size="12.5" font-weight="600" fill="var(--text-muted)" opacity="${op([3])}">120 (trap)</text>
        </svg>
      `;
    }
  },
  {
    id: 'g2',
    title: 'Inscribed Shapes & Special Right Triangles',
    subtitle: 'Whenever a square or rectangle sits inside a circle, its diagonal IS the circle\'s diameter.',
    rules: [
      { title: 'Inscribed Square (45–45–90)', body: 'Diagonal = Diameter = s√2. Area = s².' },
      { title: 'Inscribed Rectangle (30–60–90)', body: 'If diagonal = 2s, Pythagorean theorem gives long side = s√3 and Area = s²√3.' },
      { title: 'Final Step Trap', body: 'Always check whether they ask for radius (s), diameter (2s), or area!' }
    ],
    steps: [
      { label: '1. Diagonal = Diameter', caption: 'Every corner of an inscribed rectangle is 90°, so its diagonal passes right through the circle\'s center: <strong>d = 2s</strong>.' },
      { label: '2. Pythagorean / 30–60–90', caption: 'From s² + L² = (2s)², we get L² = 3s², so <strong>L = s√3</strong>.' },
      { label: '3. Area → Diameter', caption: 'Area = s · s√3 = s²√3 = 1,089√3 → s² = 1,089 → <strong>s = 33</strong> → Diameter = 2(33) = <strong>66</strong>.' }
    ],
    renderSvg: function (stepIdx) {
      const lblD = stepIdx === 2 ? 'd = 66' : 'd = 2s';
      const lblS = stepIdx === 2 ? '33' : 's';
      const lblL = stepIdx === 0 ? 'L = ?' : (stepIdx === 1 ? 's√3' : '33√3');
      const triOp = stepIdx >= 1 ? '0.16' : '0.04';
      const lOp = stepIdx >= 1 ? '1' : '0.35';
      return `
        <svg viewBox="0 0 420 245" aria-label="Rectangle inscribed in circle diagram">
          <circle cx="210" cy="122" r="96" fill="none" stroke="var(--text-muted)" stroke-width="2" opacity="0.65" />
          <polygon points="126.9,170 293.1,170 293.1,74" fill="#15803d" fill-opacity="${triOp}" />
          <rect x="126.9" y="74" width="166.2" height="96" fill="none" stroke="var(--text)" stroke-width="2" opacity="0.45" />

          <line x1="293.1" y1="74" x2="293.1" y2="170" stroke="#15803d" stroke-width="3.5" stroke-linecap="round" />
          <line x1="126.9" y1="170" x2="293.1" y2="170" stroke="#d97706" stroke-width="3.5" stroke-linecap="round" opacity="${lOp}" />
          <line x1="126.9" y1="170" x2="293.1" y2="74" stroke="#1d4ed8" stroke-width="3.5" stroke-linecap="round" />

          <polyline points="281.1,170 281.1,158 293.1,158" fill="none" stroke="var(--text)" stroke-width="2" />
          <circle cx="210" cy="122" r="4" fill="#1d4ed8" />

          <text x="155" y="162" font-size="12" font-weight="700" fill="#d97706" opacity="${stepIdx === 1 ? '1' : '0.25'}">30°</text>
          <text x="266" y="102" font-size="12" font-weight="700" fill="#d97706" opacity="${stepIdx === 1 ? '1' : '0.25'}">60°</text>

          <text x="156" y="113" font-size="13.5" font-weight="700" fill="#1d4ed8">${lblD}</text>
          <text x="303" y="126" font-size="13.5" font-weight="700" fill="#15803d">${lblS}</text>
          <text x="196" y="191" font-size="13.5" font-weight="700" fill="#d97706" opacity="${lOp}">${lblL}</text>
        </svg>
      `;
    }
  },
  {
    id: 'g3',
    title: 'Circle Tangents & Kite Right Triangles',
    subtitle: 'Two tangents from an outside point are always equal, and each radius meets the tangent at 90°.',
    rules: [
      { title: 'Equal Tangents', body: 'If MH and NH are both tangent to the circle from external point H, then MH = NH.' },
      { title: 'Radius ⊥ Tangent = 90°', body: 'Connecting the center G to tangency point M creates a right triangle △GMH with hypotenuse GH!' },
      { title: 'Use Desmos for √(a² + b²)', body: 'Once you find the tangent leg from the perimeter, type sqrt(r^2 + leg^2) in Desmos.' }
    ],
    steps: [
      { label: '1. Kite Perimeter', caption: 'Two equal radii (<strong>15 + 15</strong>) + two equal tangents (<strong>PR + QR</strong>) = 102.' },
      { label: '2. Solve Tangent Leg', caption: '102 − 30 = 72 left for both tangents → divide by 2: <strong>PR = QR = 36</strong>.' },
      { label: '3. Right △ → Hypotenuse', caption: 'Radius ⊥ tangent makes <strong>90° at P</strong> → hypotenuse <strong>OR = √(15² + 36²) = 39</strong>!' }
    ],
    renderSvg: function (stepIdx) {
      const botOp = stepIdx === 2 ? '0.2' : '1';
      const ghOp = stepIdx === 2 ? '1' : '0.25';
      const triOp = stepIdx === 2 ? '0.16' : '0';
      const lblP = stepIdx === 0 ? 'PR' : '36';
      const lblQ = stepIdx === 0 ? 'QR = PR' : (stepIdx === 1 ? '36' : '');
      const lblOR = stepIdx === 2 ? 'OR = 39' : 'OR = ?';
      return `
        <svg viewBox="0 0 430 235" aria-label="Circle tangents kite diagram">
          <circle cx="130" cy="120" r="70" fill="none" stroke="var(--text-muted)" stroke-width="2" opacity="0.55" />
          <polygon points="130,120 151.3,53.3 360,120" fill="#1d4ed8" fill-opacity="${triOp}" />

          <line x1="130" y1="120" x2="151.3" y2="186.7" stroke="#15803d" stroke-width="3" opacity="${botOp}" />
          <line x1="151.3" y1="186.7" x2="360" y2="120" stroke="#d97706" stroke-width="3" opacity="${botOp}" />

          <line x1="130" y1="120" x2="151.3" y2="53.3" stroke="#15803d" stroke-width="3.5" stroke-linecap="round" />
          <line x1="151.3" y1="53.3" x2="360" y2="120" stroke="#d97706" stroke-width="3.5" stroke-linecap="round" />
          <line x1="130" y1="120" x2="360" y2="120" stroke="#1d4ed8" stroke-width="3.5" stroke-dasharray="7 4" opacity="${ghOp}" />

          <polyline points="147.6,64.7 159.1,68.4 162.7,57.0" fill="none" stroke="#d97706" stroke-width="2.5" opacity="${ghOp}" />

          <circle cx="130" cy="120" r="4" fill="var(--text)" />
          <circle cx="151.3" cy="53.3" r="3.5" fill="var(--text)" />
          <circle cx="151.3" cy="186.7" r="3.5" fill="var(--text)" />
          <circle cx="360" cy="120" r="4" fill="var(--text)" />

          <text x="108" y="125" font-size="14" font-weight="700" fill="var(--text)">O</text>
          <text x="148" y="42" font-size="14" font-weight="700" fill="var(--text)">P</text>
          <text x="148" y="206" font-size="14" font-weight="700" fill="var(--text)">Q</text>
          <text x="370" y="125" font-size="14" font-weight="700" fill="var(--text)">R</text>

          <text x="114" y="84" font-size="13" font-weight="700" fill="#15803d">15</text>
          <text x="114" y="166" font-size="13" font-weight="700" fill="#15803d" opacity="${botOp}">15</text>
          <text x="252" y="74" font-size="13" font-weight="700" fill="#d97706">${lblP}</text>
          <text x="248" y="176" font-size="13" font-weight="700" fill="#d97706" opacity="${botOp}">${lblQ}</text>
          <text x="225" y="140" font-size="13" font-weight="700" fill="#1d4ed8" opacity="${ghOp}">${lblOR}</text>
        </svg>
      `;
    }
  },
  {
    id: 'g4',
    title: 'Altitude-to-Hypotenuse & Right-Triangle Trig',
    subtitle: 'Drop an altitude from the right angle and every nested triangle has the exact same angles — no messy sub-segments needed!',
    rules: [
      { title: 'Match Angles First', body: 'In △ABC, ∠A + ∠C = 90°. In △ABD, ∠A + ∠ABD = 90°. Therefore ∠ABD = ∠C!' },
      { title: 'Complementary Trig Identity', body: 'For any acute angles A + C = 90°: sin(A) = cos(C) and cos(A) = sin(C).' },
      { title: 'SAT Pythagorean Triples', body: 'Memorize: 3–4–5, 5–12–13, 7–24–25, 8–15–17 (and all multiples like 6–8–10).' }
    ],
    steps: [
      { label: '1. Big Triangle 7–24–25', caption: 'Right △ABC has legs AB = 24 and BC = 7 → hypotenuse AC = √(24² + 7²) = <strong>25</strong>.' },
      { label: '2. Angle Match (∠ABD = ∠C)', caption: 'Both ∠ABD and ∠C add with ∠A to make 90°, so <strong>∠ABD = ∠C</strong>!' },
      { label: '3. Read Trig Off Big △', caption: 'cos(∠ABD) = cos(∠C) = adjacent / hypotenuse = BC / AC = <strong>7/25 = 0.28</strong>.' }
    ],
    renderSvg: function (stepIdx) {
      const matchOp = stepIdx >= 1 ? '1' : '0.2';
      return `
        <svg viewBox="0 0 460 220" aria-label="Altitude to hypotenuse trig diagram">
          <polygon points="70,175 390,175 150,50" fill="#1d4ed8" fill-opacity="0.06" />
          <line x1="70" y1="175" x2="150" y2="50" stroke="#1d4ed8" stroke-width="3" />
          <line x1="150" y1="50" x2="390" y2="175" stroke="#15803d" stroke-width="3" />
          <line x1="70" y1="175" x2="390" y2="175" stroke="var(--text)" stroke-width="2.5" />

          <!-- Altitude BD -->
          <line x1="150" y1="50" x2="150" y2="175" stroke="#d97706" stroke-width="2.5" stroke-dasharray="6 4" />
          <polyline points="150,163 162,163 162,175" fill="none" stroke="#d97706" stroke-width="2" />

          <!-- Matching angle arcs at ∠ABD and ∠C -->
          <path d="M 134,74 A 28,28 0 0,0 150,78" fill="none" stroke="#15803d" stroke-width="3" opacity="${matchOp}" />
          <path d="M 358,158 A 34,34 0 0,0 356,175" fill="none" stroke="#15803d" stroke-width="3" opacity="${matchOp}" />

          <text x="52" y="180" font-size="14" font-weight="700" fill="var(--text)">A</text>
          <text x="146" y="38" font-size="14" font-weight="700" fill="var(--text)">B</text>
          <text x="398" y="180" font-size="14" font-weight="700" fill="var(--text)">C</text>
          <text x="145" y="196" font-size="14" font-weight="700" fill="#d97706">D</text>

          <text x="86" y="106" font-size="13" font-weight="700" fill="#1d4ed8">24</text>
          <text x="275" y="102" font-size="13" font-weight="700" fill="#15803d">7</text>
          <text x="240" y="196" font-size="13" font-weight="700" fill="var(--text)">AC = 25</text>
          <text x="122" y="96" font-size="12" font-weight="700" fill="#15803d" opacity="${matchOp}">θ</text>
          <text x="336" y="168" font-size="12" font-weight="700" fill="#15803d" opacity="${matchOp}">θ</text>
        </svg>
      `;
    }
  },
  {
    id: 'g5',
    title: '3D Scaling (k, k², k³) & Circle Arcs',
    subtitle: 'Two fast rules that save 2+ minutes on Hard Module 2 geometry questions.',
    rules: [
      { title: 'Similar Scaling Law', body: 'If every linear dimension multiplies by k: Perimeter × k, Surface Area × k², Volume × k³.' },
      { title: 'Arc Length & Sector Area', body: 'Fraction of the circle = (central angle / 360°) = (radians / 2π). Multiply by 2πr for arc length or πr² for sector area.' },
      { title: 'Inscribed vs Central Angle', body: 'An inscribed angle on the circle edge is ALWAYS half the central angle facing the same arc.' }
    ],
    steps: [
      { label: '1. Scale by k = 3', caption: 'Radius × 3 and height × 3 means every linear dimension scales by <strong>k = 3</strong>.' },
      { label: '2. Surface Area × 3²', caption: 'Surface area scales by <strong>k² = 3² = 9</strong> times larger.' },
      { label: '3. Volume × 3³', caption: 'Volume scales by <strong>k³ = 3³ = 27</strong> times larger → 24 × 27 = <strong>648</strong>!' }
    ],
    renderSvg: function (stepIdx) {
      const badge = stepIdx === 0 ? 'Length × 3' : (stepIdx === 1 ? 'Area × 9 (3²)' : 'Volume × 27 (3³)');
      return `
        <svg viewBox="0 0 460 215" aria-label="3D cylinder scaling diagram">
          <!-- Small cylinder A -->
          <ellipse cx="110" cy="120" rx="28" ry="10" fill="#1d4ed8" fill-opacity="0.12" stroke="#1d4ed8" stroke-width="2" />
          <line x1="82" y1="120" x2="82" y2="170" stroke="#1d4ed8" stroke-width="2" />
          <line x1="138" y1="120" x2="138" y2="170" stroke="#1d4ed8" stroke-width="2" />
          <path d="M 82,170 A 28,10 0 0,0 138,170" fill="none" stroke="#1d4ed8" stroke-width="2" />
          <text x="110" y="195" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">Cylinder A (V = 24)</text>

          <!-- Arrow -->
          <line x1="168" y1="135" x2="232" y2="135" stroke="var(--text-muted)" stroke-width="2.5" />
          <polyline points="224,128 234,135 224,142" fill="none" stroke="var(--text-muted)" stroke-width="2.5" />
          <text x="200" y="120" text-anchor="middle" font-size="12.5" font-weight="700" fill="#15803d">${badge}</text>

          <!-- Big cylinder B -->
          <ellipse cx="330" cy="48" rx="64" ry="20" fill="#15803d" fill-opacity="0.14" stroke="#15803d" stroke-width="2.5" />
          <line x1="266" y1="48" x2="266" y2="165" stroke="#15803d" stroke-width="2.5" />
          <line x1="394" y1="48" x2="394" y2="165" stroke="#15803d" stroke-width="2.5" />
          <path d="M 266,165 A 64,20 0 0,0 394,165" fill="none" stroke="#15803d" stroke-width="2.5" />
          <text x="330" y="198" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">Cylinder B (r → 3r, h → 3h)</text>
        </svg>
      `;
    }
  }
];
