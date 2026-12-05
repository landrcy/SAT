/* ==========================================================================
   SAT Desmos Crash Course — 19 Lessons across 5 Mastery Units
   Every lesson includes a full Worked SAT Example, exact Desmos keystrokes,
   live Desmos API expressions, trap warnings, and an interactive Quick Check.
   ========================================================================== */

window.SAT_UNITS = [
  { id: 'u1', label: 'Unit 1: Foundations & Gotchas' },
  { id: 'u2', label: 'Unit 2: Quadratics & Sliders' },
  { id: 'u3', label: 'Unit 3: Regression (~) Superpower' },
  { id: 'u4', label: 'Unit 4: Stats, Percents & Circles' },
  { id: 'u5', label: 'Unit 5: Super Hard M2 Bosses' },
  { id: 'u6', label: 'Unit 6: Grammar Rules (R&W)' }
];

window.SAT_LESSONS = [
  /* ======================= UNIT 1 ======================= */
  {
    id: 'l1',
    unit: 'u1',
    num: 1,
    title: 'One-Variable Equations',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    summary: 'Solve any nasty single-variable equation in 5 seconds without doing algebra — Desmos draws a vertical line right on the answer.',
    workedExample: {
      tag: 'Worked SAT Example',
      prompt: 'If \\(\\dfrac{3x - 5}{4} = x - 3\\), what is the value of \\(x\\)?',
      answer: 'x = 7',
      walkthrough: 'Type <code>(3x - 5)/4 = x - 3</code> straight into Desmos — a vertical line appears at <strong>x = 7</strong>. Click it to confirm!'
    },
    steps: [
      'Type the entire equation into Line 1 using <code>x</code> (even if the problem uses <code>t</code>, <code>n</code>, or <code>w</code> — always swap the unknown to <code>x</code>).',
      'Desmos draws a vertical line at every real solution. Click the vertical line to read the exact x-coordinate.',
      '<strong>Backup (when no line appears):</strong> Split the equation into two lines: <code>y = (left side)</code> and <code>y = (right side)</code>, then click where the two graphs intersect!'
    ],
    desmosPreview: [
      '(3x - 5)/4 = x - 3'
    ],
    desmosExpressions: [
      { id: 'ex1', latex: '\\frac{3x-5}{4}=x-3' }
    ],
    trap: '<strong>Watch out:</strong> If a square-root or fraction equation has an extraneous solution, Desmos automatically hides fake solutions — every vertical line it draws is a real, valid solution.',
    quickCheck: {
      prompt: 'Use Desmos to solve \\(\\dfrac{5x + 1}{2} = 3x - 4\\). What is the value of \\(x\\)?',
      answer: '9',
      hint: 'Type (5x + 1)/2 = 3x - 4 into Desmos and click the vertical line at x = 9.'
    }
  },
  {
    id: 'l2',
    unit: 'u1',
    num: 2,
    title: 'Systems of Equations',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    summary: 'Never do elimination or substitution by hand on a 2-variable system — graph both equations and click the gray intersection dot.',
    workedExample: {
      tag: 'Worked SAT Example',
      prompt: 'The system \\(2x + y = 17\\) and \\(3x - y = 8\\) has solution \\((x, y)\\). What is the value of \\(x + y\\)?',
      answer: '12',
      walkthrough: 'Graph both lines as written. Click the intersection dot <code>(5, 7)</code>, then add <code>5 + 7 = 12</code>.'
    },
    steps: [
      'Type Equation 1 on Line 1 and Equation 2 on Line 2 exactly as written (you do <em>not</em> need to isolate <code>y</code> first!).',
      'Click the gray dot where the two lines cross. The point <code>(x, y)</code> gives both variables at once.',
      '<strong>Special cases:</strong> Parallel lines that never cross = <strong>no solution</strong>. Two lines stacked right on top of each other = <strong>infinitely many solutions</strong>.'
    ],
    desmosPreview: [
      '2x + y = 17',
      '3x - y = 8'
    ],
    desmosExpressions: [
      { id: 'ex1', latex: '2x+y=17' },
      { id: 'ex2', latex: '3x-y=8' }
    ],
    trap: '<strong>SAT Trap:</strong> Always re-read the final question! Half the time they ask for <code>x + y</code> or <code>2x</code> instead of just <code>x</code>.',
    quickCheck: {
      prompt: 'Graph \\(2x + y = 17\\) and \\(3x - y = 8\\) in Desmos. What is the value of \\(x + y\\)?',
      answer: '12',
      hint: 'They intersect at (5, 7), so x + y = 5 + 7 = 12.'
    }
  },
  {
    id: 'l3',
    unit: 'u1',
    num: 3,
    title: 'Inequalities & Overlap',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    summary: 'Graph both inequalities and plot the answer-choice points directly — the right answer sits inside the double-shaded region.',
    workedExample: {
      tag: 'Worked SAT Example',
      prompt: 'Is the point \\((2, 5)\\) a solution to the system \\(y > 2x - 1\\) and \\(y \\le -x + 8\\)?',
      answer: 'Yes — inside double-shaded region',
      walkthrough: 'Graph both inequalities and type <code>(2, 5)</code> on Line 3. The dot lands cleanly inside the overlapping shaded area!'
    },
    steps: [
      'Type both inequalities on Lines 1 and 2. For ≤ or ≥, just type <code>&lt;=</code> or <code>&gt;=</code> on your keyboard.',
      'Notice the boundary line: <strong>dashed</strong> means &lt; or &gt; (points on the line do <em>not</em> count); <strong>solid</strong> means ≤ or ≥ (points on the line <em>do</em> count).',
      'To test multiple-choice points, type them on Line 3 like <code>(2, 5)</code> and check if the dot lands inside the double-shaded overlap.'
    ],
    desmosPreview: [
      'y > 2x - 1',
      'y <= -x + 8',
      '(2, 5)'
    ],
    desmosExpressions: [
      { id: 'ex1', latex: 'y>2x-1' },
      { id: 'ex2', latex: 'y\\le -x+8' },
      { id: 'ex3', latex: '(2,5)', showLabel: true }
    ],
    trap: '<strong>SAT Trap:</strong> A point sitting right on a <em>dashed</em> boundary line is NOT a solution. Only solid lines include their boundary!',
    quickCheck: {
      prompt: 'Look at the boundary intersection of \\(y > 2x - 1\\) and \\(y \\le -x + 8\\) in Desmos. What is the y-coordinate where the two boundary lines cross?',
      answer: '5',
      hint: 'Click the intersection of the two boundary lines: (3, 5).'
    }
  },
  {
    id: 'l4',
    unit: 'u1',
    num: 4,
    title: 'The 7 Desmos Gotchas',
    method: 'desmos',
    methodLabel: 'Must Know',
    summary: 'Seven tiny Desmos quirks that trip up 90% of students on test day — learn them once and never get burned.',
    workedExample: {
      tag: 'Worked SAT Example',
      prompt: 'Evaluate \\(\\sin(30^\\circ)\\) and \\(\\sqrt{16} + 5\\) in Desmos without falling for the RAD mode or square-root cursor traps.',
      answer: '0.5 and 9',
      walkthrough: 'Switch to <strong>DEG</strong> mode so <code>sin(30) = 0.5</code> (not -0.988!). For <code>sqrt(16) + 5</code>, press <kbd>→</kbd> after 16 so <code>+ 5</code> stays outside the root.'
    },
    steps: [
      '<strong>Never use <code>r</code> as a slider!</strong> Desmos treats <code>r</code> as polar coordinates (a circle). Always use <code>a</code>, <code>b</code>, or <code>k</code> instead. Also avoid <code>e</code> and <code>i</code>.',
      '<strong>Press <kbd>→</kbd> to escape</strong> fractions, exponents, and square roots. Example: typing <code>sqrt(16) + 5</code> without pressing <kbd>→</kbd> puts <code>+ 5</code> inside the root!',
      '<strong>Check DEG vs RAD:</strong> Click the wrench icon (or our <code>DEG</code> button above). SAT trig problems in degrees need <strong>Degrees</strong>; radians (like <code>π/3</code>) need <strong>Radians</strong>.',
      '<strong>Swap variables to <code>x</code> and <code>y</code>:</strong> If an equation uses <code>t</code> and <code>h</code>, type <code>x</code> and <code>y</code> so Desmos graphs it immediately.'
    ],
    desmosPreview: [
      'sin(30)',
      'sqrt(16) + 5'
    ],
    desmosExpressions: [
      { id: 'ex1', latex: '\\sin(30)' },
      { id: 'ex2', latex: '\\sqrt{16}+5' }
    ],
    trap: '<strong>Keyboard speed boost:</strong> Type <code>sqrt</code> for √, <code>pi</code> for π, <code>/</code> for a fraction, <code>^</code> for an exponent, and <code>~</code> (Shift + key left of 1) for regression.',
    quickCheck: {
      prompt: 'Make sure Desmos is in <strong>DEG</strong> mode and evaluate \\(\\sin(30^\\circ)\\). Enter the decimal value.',
      answer: '0.5',
      hint: 'Click the DEG button in the calculator toolbar if you see -0.988 instead of 0.5!'
    }
  },

  /* ======================= UNIT 2 ======================= */
  {
    id: 'l5',
    unit: 'u2',
    num: 5,
    title: 'Parabola Anatomy',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    summary: 'Read the vertex, minimum/maximum value, x-intercepts, and y-intercept straight off gray clickable dots.',
    workedExample: {
      tag: 'Worked SAT Example',
      prompt: 'What is the <strong>minimum value</strong> of the function \\(f(x) = 2x^2 - 12x + 25\\)?',
      answer: '7',
      walkthrough: 'Graph <code>f(x) = 2x^2 - 12x + 25</code> and click the bottom vertex dot <code>(3, 7)</code>. The minimum value is the <strong>y-coordinate: 7</strong>.'
    },
    steps: [
      'Type the quadratic directly: <code>f(x) = 2x^2 - 12x + 25</code> (remember <kbd>→</kbd> after <code>^2</code>).',
      'Click the parabola — Desmos highlights the <strong>vertex</strong>, <strong>x-intercepts</strong>, and <strong>y-intercept</strong> as clickable gray dots.',
      '<strong>Read carefully:</strong> "What is the minimum/maximum value?" = the <strong>y-coordinate</strong> of the vertex. "For what value of x does the minimum occur?" = the <strong>x-coordinate</strong>!'
    ],
    desmosPreview: [
      'f(x) = 2x^2 - 12x + 25'
    ],
    desmosExpressions: [
      { id: 'ex1', latex: 'f(x)=2x^2-12x+25' }
    ],
    trap: '<strong>SAT Trap:</strong> Mixing up the x-coordinate and y-coordinate of the vertex is one of the most common 20-point mistakes on Module 2.',
    quickCheck: {
      prompt: 'Graph \\(f(x) = 2x^2 - 12x + 25\\) in Desmos. What is the <strong>minimum value</strong> of \\(f(x)\\)?',
      answer: '7',
      hint: 'Click the bottom vertex dot (3, 7). The minimum value is the y-coordinate: 7.'
    }
  },
  {
    id: 'l6',
    unit: 'u2',
    num: 6,
    title: 'Sliders for Constants (k)',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    summary: 'Destroy "no real solutions" and "least integer k" quadratic problems in 10 seconds with the 1-line slider trick.',
    workedExample: {
      tag: 'Worked SAT Example',
      prompt: 'In \\(kx^2 - 12x + 10 = 0\\), \\(k\\) is a positive integer. If the equation has <strong>no real solutions</strong>, what is the <strong>least</strong> possible value of \\(k\\)?',
      answer: 'k = 4',
      walkthrough: 'Type <code>kx^2 - 12x + 10 = 0</code>, add slider <code>k</code> with <code>step: 1</code>. At <code>k = 3</code> two vertical lines appear; at <strong>k = 4</strong> they vanish completely!'
    },
    steps: [
      'Type the equation directly on Line 1: <code>kx^2 - 12x + 10 = 0</code> (press <kbd>→</kbd> after <code>^2</code>).',
      'Click <strong>all</strong> to add a slider for <code>k</code>. Click the slider bounds and set <strong>Step: 1</strong> if the problem says <em>integer</em>.',
      'Slide <code>k</code> up until the vertical solution lines <strong>completely vanish</strong> (no real solutions) — or until two lines merge into one (exactly one solution).'
    ],
    desmosPreview: [
      'kx^2 - 12x + 10 = 0',
      'k = 4  (step: 1)'
    ],
    desmosExpressions: [
      { id: 'ex1', latex: 'kx^2-12x+10=0' },
      { id: 'ex2', latex: 'k=4', sliderBounds: { min: '-5', max: '15', step: '1' } }
    ],
    trap: '<strong>Check both directions!</strong> Sometimes the question asks for the <em>least</em> integer and sometimes the <em>greatest</em> integer. Test the integer right next to it (like k = 3 vs k = 4) to be 100% sure.',
    quickCheck: {
      prompt: 'For \\(kx^2 - 12x + 10 = 0\\) where \\(k\\) is a positive integer, what is the <strong>least</strong> value of \\(k\\) that gives <strong>no real solutions</strong>?',
      answer: '4',
      hint: 'At k = 3 you still see two vertical lines. At k = 4 they vanish!'
    }
  },
  {
    id: 'l7',
    unit: 'u2',
    num: 7,
    title: 'Function Shifts & Zeros',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    summary: 'Solve tricky shifted-zero questions like g(6 − w) = 0 in two lines — without ever double-counting a squared root!',
    workedExample: {
      tag: 'Worked SAT Example',
      prompt: 'The function \\(g\\) is defined by \\(g(x) = x(x - 4)(x + 5)^2\\). The value of \\(g(6 - w)\\) is \\(0\\). What is the sum of all possible values of \\(w\\)?',
      answer: '19',
      walkthrough: 'Define <code>g(x)</code> on Line 1, then graph <code>y = g(6 - x)</code> on Line 2. Click the three x-intercepts: <code>2</code>, <code>6</code>, and <code>11</code> → <code>2 + 6 + 11 = 19</code>.'
    },
    steps: [
      'Line 1: Define the given function: <code>g(x) = x(x - 4)(x + 5)^2</code>.',
      'Line 2: Graph the shifted version by replacing <code>w</code> with <code>x</code>: <code>y = g(6 - x)</code>.',
      'Click every x-intercept of the new graph (both crossings and bounce points) and add their x-coordinates on Line 3!'
    ],
    desmosPreview: [
      'g(x) = x(x - 4)(x + 5)^2',
      'y = g(6 - x)'
    ],
    desmosExpressions: [
      { id: 'ex1', latex: 'g(x)=x(x-4)(x+5)^2', hidden: true },
      { id: 'ex2', latex: 'y=g(6-x)' }
    ],
    trap: '<strong>Why Desmos saves points here:</strong> By hand, people often double-count the squared factor <code>(x + 5)^2</code>. On Desmos, it shows up as ONE single dot on the x-axis, so you can\'t double-count it.',
    quickCheck: {
      prompt: 'Given \\(g(x) = x(x - 4)(x + 5)^2\\) and \\(g(6 - w) = 0\\), what is the <strong>sum of all possible values of \\(w\\)</strong>?',
      answer: '19',
      hint: 'The x-intercepts of y = g(6 - x) are 2, 6, and 11. Add 2 + 6 + 11.'
    }
  },
  {
    id: 'l8',
    unit: 'u2',
    num: 8,
    title: 'Equivalent Expressions',
    method: 'both',
    methodLabel: 'Desmos or Hand',
    summary: 'Test "which expression is equivalent to..." by graphing the original and seeing which choice overlaps 100% — or plugging in a = 2.',
    workedExample: {
      tag: 'Worked SAT Example',
      prompt: 'For \\(a > 0\\), which expression is equivalent to \\(\\dfrac{6a^2 + 12a}{3a}\\)? (A) \\(2a + 4\\) &nbsp; (B) \\(2a + 12\\) &nbsp; (C) \\(3a + 4\\)',
      answer: '(A) 2a + 4',
      walkthrough: 'Set <code>a = 2</code> on Line 1. The original equals <strong>8</strong>. Choice A (<code>2a + 4</code>) also equals <strong>8</strong>, while B gives 16 and C gives 10.'
    },
    steps: [
      '<strong>1-variable expressions:</strong> Graph <code>y = (original expression)</code>, then graph the answer choices. The correct choice overlaps the original curve completely!',
      '<strong>Multi-variable expressions:</strong> Assign simple non-trivial numbers like <code>a = 2</code>, <code>b = 3</code> (avoid 0 and 1!) and type the original + each choice — the matching decimal wins.',
      '<strong>When by hand is faster:</strong> For adding two rational fractions with a factorable denominator, factoring the bigger denominator by hand is often quicker.'
    ],
    desmosPreview: [
      'a = 2',
      '(6a^2 + 12a) / (3a)'
    ],
    desmosExpressions: [
      { id: 'ex1', latex: 'a=2' },
      { id: 'ex2', latex: '\\frac{6a^2+12a}{3a}' }
    ],
    trap: '<strong>Never plug in 0 or 1!</strong> Both <code>x</code> and <code>x^2</code> equal 1 when x = 1, so two wrong choices can accidentally tie. Always use <code>2</code>, <code>3</code>, or <code>5</code>.',
    quickCheck: {
      prompt: 'Evaluate \\(\\frac{6a^2 + 12a}{3a}\\) when \\(a = 2\\) in Desmos.',
      answer: '8',
      hint: 'With a = 2, (6(4) + 24) / 6 = 48 / 6 = 8.'
    }
  },

  /* ======================= UNIT 3 ======================= */
  {
    id: 'l9',
    unit: 'u3',
    num: 9,
    title: 'Table Regressions (~)',
    method: 'desmos',
    methodLabel: 'Desmos Superpower',
    summary: 'Given 2+ points from a linear, quadratic, or exponential function, let Desmos regression (~) spit out the exact equation in 10 seconds.',
    workedExample: {
      tag: 'Worked SAT Example',
      prompt: 'A linear function \\(f\\) passes through \\((2, 11)\\) and \\((6, 27)\\). What is the y-intercept of \\(y = f(x)\\)?',
      answer: '(0, 3)',
      walkthrough: 'Put <code>(2, 11)</code> and <code>(6, 27)</code> in a Desmos table, then type <code>y1 ~ mx1 + b</code>. Desmos instantly outputs <code>m = 4</code> and <strong>b = 3</strong>.'
    },
    steps: [
      'Click <strong>+</strong> (top-left) → <strong>Table</strong> (shortcut: <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>T</kbd>). Enter the given points in <code>x1</code> and <code>y1</code>.',
      'On Line 2, type your model using <code>~</code> (Shift + key left of 1):<br>• Linear: <code>y1 ~ mx1 + b</code><br>• Quadratic: <code>y1 ~ ax1^2 + bx1 + c</code><br>• Exponential: <code>y1 ~ ab^x1</code>',
      'Read the exact numbers right out of the <strong>PARAMETERS</strong> box below Line 2!'
    ],
    desmosPreview: [
      'Table: (2, 11) and (6, 27)',
      'y1 ~ mx1 + b'
    ],
    desmosExpressions: [
      {
        id: 'tbl1',
        type: 'table',
        columns: [
          { latex: 'x_1', values: ['2', '6'] },
          { latex: 'y_1', values: ['11', '27'] }
        ]
      },
      { id: 'reg1', latex: 'y_1 \\sim mx_1 + b' }
    ],
    trap: '<strong>Pro tip:</strong> You don\'t need to manually subscript the 1 — just type <code>y1</code> and <code>x1</code> and Desmos automatically turns 1 into a subscript.',
    quickCheck: {
      prompt: 'A linear function passes through \\((2, 11)\\) and \\((6, 27)\\). Use <code>y1 ~ mx1 + b</code> in Desmos to find the y-intercept \\(b\\).',
      answer: '3',
      hint: 'Check the PARAMETERS box under y1 ~ mx1 + b: m = 4 and b = 3.'
    }
  },
  {
    id: 'l10',
    unit: 'u3',
    num: 10,
    title: 'Hidden Functions in Fractions',
    method: 'desmos',
    methodLabel: 'Hard M2 Destroyer',
    summary: 'Destroy Hard Module 2 table problems like g(x) = f(x)/(x + 2) where f is linear — plug mx1 + b straight into the fraction!',
    workedExample: {
      tag: 'Worked SAT Example',
      prompt: 'A table gives points \\((-4, 0)\\), \\((1, 5)\\), and \\((4, 4)\\) for \\(g(x) = \\dfrac{f(x)}{x + 2}\\), where \\(f\\) is a linear function. What is the y-intercept of \\(y = f(x)\\)?',
      answer: '(0, 12)',
      walkthrough: 'Put the 3 points in a table and type <code>y1 ~ (mx1 + b)/(x1 + 2)</code>. Desmos outputs <code>m = 3</code> and <strong>b = 12</strong>!'
    },
    steps: [
      'Enter the given table of <code>(x, g(x))</code> values into a Desmos table (<code>x1</code> and <code>y1</code>).',
      'Since the problem says <strong>f is a linear function</strong>, replace <code>f(x)</code> with <code>mx1 + b</code> right inside the given fraction.',
      'Type on Line 2: <code>y1 ~ (mx1 + b)/(x1 + 2)</code>. Desmos immediately solves for both slope <code>m</code> and y-intercept <code>b</code>!'
    ],
    desmosPreview: [
      'Table: (-4, 0), (1, 5), (4, 4)',
      'y1 ~ (mx1 + b)/(x1 + 2)'
    ],
    desmosExpressions: [
      {
        id: 'tbl1',
        type: 'table',
        columns: [
          { latex: 'x_1', values: ['-4', '1', '4'] },
          { latex: 'y_1', values: ['0', '5', '4'] }
        ]
      },
      { id: 'reg1', latex: 'y_1 \\sim \\frac{mx_1 + b}{x_1 + 2}' }
    ],
    trap: '<strong>Works for quadratics too!</strong> If a question says <em>f is a quadratic function</em>, just replace <code>f(x)</code> with <code>ax1^2 + bx1 + c</code> inside the exact same regression.',
    quickCheck: {
      prompt: 'Using the loaded table for \\(g(x) = \\frac{f(x)}{x + 2}\\) where \\(f\\) is linear, what is the y-intercept \\(b\\) of \\(y = f(x)\\)?',
      answer: '12',
      hint: 'Look at the PARAMETERS box: m = 3 and b = 12!'
    }
  },
  {
    id: 'l11',
    unit: 'u3',
    num: 11,
    title: 'The "Illegal" Tilde Trick',
    method: 'desmos',
    methodLabel: 'Hard M2 Destroyer',
    summary: 'When two expressions with unknown constants (a, b, c) are equal for ALL values of x, give Desmos a list x1 = [2, 3, 5, 7] and run LHS ~ RHS!',
    workedExample: {
      tag: 'Worked SAT Example',
      prompt: 'The equation \\((ax + 4)(2x - b) = 6x^2 + cx - 20\\) is true for all values of \\(x\\). What is the value of \\(c\\)?',
      answer: '-7',
      walkthrough: 'Set <code>x1 = [2, 3, 5, 7]</code> on Line 1, then run <code>(ax1 + 4)(2x1 - b) ~ 6x1^2 + cx1 - 20</code>. Desmos solves all 3 constants at once: <code>a = 3, b = 5, c = -7</code>!'
    },
    steps: [
      'Line 1: Create a quick list of test values for <code>x1</code> (use at least as many numbers as unknown constants): <code>x1 = [2, 3, 5, 7]</code>.',
      'Line 2: Type the entire equation, replacing every <code>x</code> with <code>x1</code> and replacing <code>=</code> with <code>~</code>.',
      'Desmos solves for <strong>every single constant simultaneously</strong> in the PARAMETERS box!'
    ],
    desmosPreview: [
      'x1 = [2, 3, 5, 7]',
      '(ax1 + 4)(2x1 - b) ~ 6x1^2 + cx1 - 20'
    ],
    desmosExpressions: [
      { id: 'ex1', latex: 'x_1=[2,3,5,7]' },
      { id: 'ex2', latex: '(ax_1+4)(2x_1-b) \\sim 6x_1^2+cx_1-20' }
    ],
    trap: '<strong>Watch out for constraints:</strong> If the problem says <code>x > 5</code>, just pick numbers that obey it, like <code>x1 = [6, 7, 8, 9]</code>. Also check that <code>R^2 = 1</code> (perfect fit)!',
    quickCheck: {
      prompt: 'If \\((ax + 4)(2x - b) = 6x^2 + cx - 20\\) for all \\(x\\), use the tilde trick to find the value of \\(c\\).',
      answer: '-7',
      hint: 'Load the example into Desmos and check c in the PARAMETERS box: a = 3, b = 5, c = -7.'
    }
  },
  {
    id: 'l12',
    unit: 'u3',
    num: 12,
    title: '2-Point Quadratics + Fixed Constant',
    method: 'both',
    methodLabel: 'Desmos or Hand',
    summary: 'When a quadratic passes through 2 points and "a is an integer greater than 1", fix a = 2 and let Desmos regression solve for b and c.',
    workedExample: {
      tag: 'Worked SAT Example',
      prompt: 'The graph of \\(f(x) = ax^2 + bx + c\\) passes through \\((4, 0)\\) and \\((-2, 0)\\). If \\(a\\) is an integer greater than \\(1\\), what could be the value of \\(a + b\\)?',
      answer: '-2 (when a = 2)',
      walkthrough: 'Enter <code>(4, 0)</code> and <code>(-2, 0)</code> in a table, set <code>a = 2</code>, run <code>y1 ~ ax1^2 + bx1 + c</code> → Desmos gives <code>b = -4</code>, so <code>a + b = -2</code>.'
    },
    steps: [
      'Line 1: Click <strong>+</strong> → <strong>Table</strong> and enter the two given points, e.g. <code>(4, 0)</code> and <code>(-2, 0)</code>.',
      'Line 2: Fix the constrained constant to its smallest valid value: <code>a = 2</code>.',
      'Line 3: Run <code>y1 ~ ax1^2 + bx1 + c</code> (press <kbd>→</kbd> after <code>^2</code>). Desmos immediately outputs <code>b</code> and <code>c</code>!',
      'Line 4: Compute whatever the question asks (like <code>a + b</code>).'
    ],
    desmosPreview: [
      'Table: (4, 0) and (-2, 0)',
      'a = 2',
      'y1 ~ ax1^2 + bx1 + c',
      'a + b'
    ],
    desmosExpressions: [
      {
        id: 'tbl1',
        type: 'table',
        columns: [
          { latex: 'x_1', values: ['4', '-2'] },
          { latex: 'y_1', values: ['0', '0'] }
        ]
      },
      { id: 'ex2', latex: 'a=2' },
      { id: 'ex3', latex: 'y_1 \\sim ax_1^2+bx_1+c' },
      { id: 'ex4', latex: 'a+b' }
    ],
    trap: '<strong>Read "greater than 1" carefully!</strong> Using <code>a = 1</code> will always match a trap answer choice. Always check strict (&gt;) vs inclusive (≥).',
    quickCheck: {
      prompt: 'A quadratic \\(f(x) = ax^2 + bx + c\\) passes through \\((4, 0)\\) and \\((-2, 0)\\) with \\(a = 2\\). What is \\(a + b\\)?',
      answer: '-2',
      hint: 'Load into Desmos: a = 2, b = -4, so a + b = -2.'
    }
  },

  /* ======================= UNIT 4 ======================= */
  {
    id: 'l13',
    unit: 'u4',
    num: 13,
    title: 'Mean, Median & List Sliders',
    method: 'desmos',
    methodLabel: 'Desmos Superpower',
    summary: 'Put any dataset into a list L = [...] — even with an unknown slider u — and let Desmos compute mean(L), median(L), and stdev(L) live!',
    workedExample: {
      tag: 'Worked SAT Example',
      prompt: 'A data set has four integers: \\(32, 44, 52\\), and \\(u\\), where \\(u < 70\\). What is the greatest integer \\(u\\) such that the mean of the data set is an integer?',
      answer: 'u = 68',
      walkthrough: 'Type <code>L = [32, 44, 52, u]</code>, add slider <code>u</code> (step 1, max 69), and type <code>mean(L)</code>. Step down from 69: at <strong>u = 68</strong>, <code>mean(L) = 49</code>!'
    },
    steps: [
      'Line 1: Type your dataset in square brackets: <code>L = [32, 44, 52, u]</code>.',
      'Line 2: Add a slider for <code>u</code> and set its bounds (e.g. <code>Step: 1</code>, max <code>69</code> if "each integer is less than 70").',
      'Line 3: Type <code>mean(L)</code> (and/or <code>median(L)</code>). Slide <code>u</code> until the mean hits the exact condition in the problem!'
    ],
    desmosPreview: [
      'L = [32, 44, 52, u]',
      'u = 68  (step: 1)',
      'mean(L)'
    ],
    desmosExpressions: [
      { id: 'ex1', latex: 'L=[32,44,52,u]' },
      { id: 'ex2', latex: 'u=68', sliderBounds: { min: '0', max: '69', step: '1' } },
      { id: 'ex3', latex: '\\operatorname{mean}(L)' }
    ],
    trap: '<strong>Remember all built-in stats functions:</strong> <code>mean(L)</code>, <code>median(L)</code>, <code>stdev(L)</code>, <code>min(L)</code>, <code>max(L)</code>, and <code>total(L)</code> all work in Bluebook Desmos!',
    quickCheck: {
      prompt: 'For \\(L = [32, 44, 52, u]\\) where \\(u\\) is an integer less than \\(70\\), what is the <strong>greatest</strong> possible value of \\(u\\) such that \\(\\text{mean}(L)\\) is an integer?',
      answer: '68',
      hint: 'Slide u down from 69 with Step: 1 — at u = 68, mean(L) = 49 (an integer!).'
    }
  },
  {
    id: 'l14',
    unit: 'u4',
    num: 14,
    title: 'Stacked Percents (c = 100)',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    summary: 'Never get tangled in chained percent algebra ("a is 400% of b + c, b is 80% of c") — set the last letter to 100 in Desmos.',
    workedExample: {
      tag: 'Worked SAT Example',
      prompt: 'The positive number \\(a\\) is \\(400\\%\\) of \\(b + c\\), and \\(b\\) is \\(80\\%\\) of \\(c\\). What percent of \\(b\\) is \\(a\\)?',
      answer: '900%',
      walkthrough: 'Set <code>c = 100</code>, <code>b = 0.80c = 80</code>, <code>a = 4(b + c) = 720</code>. Then <code>(a / b) * 100 = 900%</code>!'
    },
    steps: [
      'Line 1: Set the final variable in the chain to 100: <code>c = 100</code>.',
      'Line 2: Translate each percent by dividing by 100: <code>b = 0.80 * c</code>.',
      'Line 3: Chain the next equation: <code>a = 4 * (b + c)</code> (400% = 4).',
      'Line 4: "What percent of b is a?" ALWAYS equals <code>(a / b) * 100</code>!'
    ],
    desmosPreview: [
      'c = 100',
      'b = 0.80 * c',
      'a = 4 * (b + c)',
      '(a / b) * 100'
    ],
    desmosExpressions: [
      { id: 'ex1', latex: 'c=100' },
      { id: 'ex2', latex: 'b=0.80c' },
      { id: 'ex3', latex: 'a=4(b+c)' },
      { id: 'ex4', latex: '\\frac{a}{b}\\cdot 100' }
    ],
    trap: '<strong>The #1 Percent Trap:</strong> Forgetting <code>* 100</code> at the end! The SAT ALWAYS puts the raw ratio (like <code>9%</code> instead of <code>900%</code>) as a decoy choice.',
    quickCheck: {
      prompt: 'If \\(a\\) is \\(400\\%\\) of \\((b + c)\\) and \\(b\\) is \\(80\\%\\) of \\(c\\), what percent of \\(b\\) is \\(a\\)? (Enter the number without the % sign.)',
      answer: '900',
      hint: 'With c = 100, b = 80, a = 720. Then (720 / 80) * 100 = 900.'
    }
  },
  {
    id: 'l15',
    unit: 'u4',
    num: 15,
    title: 'Circles in the xy-Plane',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    summary: 'Skip completing the square! Type any messy circle equation straight into Desmos to read its center, radius, and tangent lines visually.',
    workedExample: {
      tag: 'Worked SAT Example',
      prompt: 'A circle in the \\(xy\\)-plane has equation \\(x^2 + y^2 - 6x + 8y = 0\\). What is the length of its radius?',
      answer: '5',
      walkthrough: 'Graph the equation directly. Click the top dot <code>(3, 1)</code> and bottom dot <code>(3, -9)</code> → diameter is <code>10</code> → radius = <strong>5</strong>!'
    },
    steps: [
      'Type the unfactored circle equation directly: <code>x^2 + y^2 - 6x + 8y = 0</code>.',
      'Click the <strong>top</strong> and <strong>bottom</strong> (or left and right) edges of the circle.',
      'The <strong>diameter</strong> is the distance between top and bottom (or left and right). Divide by 2 for the <strong>radius</strong>, and average them for the <strong>center</strong>!'
    ],
    desmosPreview: [
      'x^2 + y^2 - 6x + 8y = 0'
    ],
    desmosExpressions: [
      { id: 'ex1', latex: 'x^2+y^2-6x+8y=0' }
    ],
    trap: '<strong>Check points on/inside a circle:</strong> Plot any point <code>(h, k)</code> on Line 2 to instantly see if it sits inside, on, or outside the circle.',
    quickCheck: {
      prompt: 'Graph \\(x^2 + y^2 - 6x + 8y = 0\\) in Desmos. What is the <strong>radius</strong> of the circle?',
      answer: '5',
      hint: 'Top point is (3, 1) and bottom point is (3, -9). Distance = 10, so radius = 10 / 2 = 5.'
    }
  },

  /* ======================= UNIT 5: SUPER HARD M2 BOSSES ======================= */
  {
    id: 'l16',
    unit: 'u5',
    num: 16,
    title: 'Parabola + Line Tangency (1 Solution)',
    method: 'desmos',
    methodLabel: 'Super Hard M2 Boss',
    summary: 'When a parabola and a line intersect at "exactly one point" with an unknown constant c, graph both and slide c until the line kisses the curve!',
    workedExample: {
      tag: 'Super Hard SAT Example (Q21/Q22)',
      prompt: 'The system \\(y = x^2 - 6x + c\\) and \\(y = 2x - 9\\) has <strong>exactly one real solution</strong>, where \\(c\\) is a constant. What is the value of \\(c\\)?',
      answer: 'c = 7',
      walkthrough: 'Graph both equations, add slider <code>c</code> (step 1), and slide until the parabola just kisses the line at a single dot <code>(4, -1)</code> → <strong>c = 7</strong>!'
    },
    steps: [
      'Line 1: Type the parabola: <code>y = x^2 - 6x + c</code> and add slider <code>c</code> (set <strong>Step: 1</strong> if integer, or leave smooth if decimal).',
      'Line 2: Type the line: <code>y = 2x - 9</code>.',
      'Slide <code>c</code> until the two intersection dots merge into <strong>one single tangent point</strong> (zoom in if needed to confirm!).'
    ],
    desmosPreview: [
      'y = x^2 - 6x + c',
      'y = 2x - 9',
      'c = 7  (step: 1)'
    ],
    desmosExpressions: [
      { id: 'ex1', latex: 'y=x^2-6x+c' },
      { id: 'ex2', latex: 'y=2x-9' },
      { id: 'ex3', latex: 'c=7', sliderBounds: { min: '-5', max: '15', step: '1' } }
    ],
    trap: '<strong>Bonus trick:</strong> If the answer isn\'t a nice integer, type the combined equation <code>x^2 - 6x + c = 2x - 9</code> and use the discriminant by hand (<code>b^2 - 4ac = 0</code>) as a 10-second exact check.',
    quickCheck: {
      prompt: 'The system \\(y = x^2 + 4x + k\\) and \\(y = 6x + 3\\) intersects at <strong>exactly one point</strong>. Slide \\(k\\) in Desmos to find \\(k\\).',
      answer: '4',
      hint: 'Graph y = x^2 + 4x + k and y = 6x + 3. At k = 4, they touch at exactly one point (1, 9)!'
    }
  },
  {
    id: 'l17',
    unit: 'u5',
    num: 17,
    title: 'Infinite Solutions (2 Constants a & b)',
    method: 'both',
    methodLabel: 'Super Hard M2 Boss',
    summary: 'For infinitely many solutions, both equations must be the EXACT same line — scale the constant term, then verify visually in Desmos.',
    workedExample: {
      tag: 'Super Hard SAT Example (Q20/Q21)',
      prompt: 'The system \\(3x - 5y = 12\\) and \\(ax + by = 36\\) has <strong>infinitely many solutions</strong>. What is the value of \\(a - b\\)?',
      answer: '24',
      walkthrough: 'To turn <code>12</code> into <code>36</code>, multiply the whole first equation by <strong>3</strong>: <code>9x - 15y = 36</code>. So <code>a = 9, b = -15</code> → <code>a - b = 9 - (-15) = 24</code>. Confirm in Desmos that the two lines overlap 100%!'
    },
    steps: [
      'Line up both equations in standard form: <code>3x - 5y = 12</code> and <code>ax + by = 36</code>.',
      'Find the multiplier from the known right-hand sides: <code>36 / 12 = 3</code>. Multiply every coefficient by 3 to get <code>a = 9</code> and <code>b = -15</code>.',
      '<strong>Desmos 3-second double-check:</strong> Graph both equations with your values of <code>a</code> and <code>b</code> — the second line should completely cover the first line! Then compute <code>a - b</code> in Desmos so you never botch a double negative.'
    ],
    desmosPreview: [
      '3x - 5y = 12',
      'a = 9',
      'b = -15',
      'ax + by = 36',
      'a - b'
    ],
    desmosExpressions: [
      { id: 'ex1', latex: '3x-5y=12' },
      { id: 'ex2', latex: 'a=9' },
      { id: 'ex3', latex: 'b=-15' },
      { id: 'ex4', latex: 'ax+by=36' },
      { id: 'ex5', latex: 'a-b' }
    ],
    trap: '<strong>Double-negative trap!</strong> Computing <code>a - b</code> by hand when <code>b = -15</code> is where half of 750+ scorers slip. Always type <code>a - b</code> into Desmos.',
    quickCheck: {
      prompt: 'The system \\(2x + 7y = 10\\) and \\(ax + by = 25\\) has <strong>infinitely many solutions</strong>. What is the value of \\(a + b\\)?',
      answer: '22.5',
      hint: 'Scale factor is 25 / 10 = 2.5, so a = 5 and b = 17.5 → a + b = 22.5.'
    }
  },
  {
    id: 'l18',
    unit: 'u5',
    num: 18,
    title: 'Function Translations & Vertex Shifts',
    method: 'desmos',
    methodLabel: 'Super Hard M2 Boss',
    summary: 'Never guess whether f(x + 4) shifts left or right! Define f(x) on Line 1, type g(x) = f(x + 4) - 11 on Line 2, and click the new vertex.',
    workedExample: {
      tag: 'Super Hard SAT Example (Q21)',
      prompt: 'If \\(f(x) = 2(x - 3)^2 + 5\\) and \\(g(x) = f(x + 4) - 11\\), what is the <strong>x-coordinate of the vertex</strong> of \\(y = g(x)\\)?',
      answer: '-1',
      walkthrough: 'Type <code>f(x) = 2(x - 3)^2 + 5</code> on Line 1 and <code>g(x) = f(x + 4) - 11</code> on Line 2. Click the vertex of <code>g(x)</code>: <code>(-1, -6)</code> → x-coordinate is <strong>-1</strong>!'
    },
    steps: [
      'Line 1: Type the original function exactly as written: <code>f(x) = 2(x - 3)^2 + 5</code>.',
      'Line 2: Type the translated function literally using <code>f(...)</code>: <code>g(x) = f(x + 4) - 11</code>.',
      'Click the vertex (or x-intercept / y-intercept) of <code>g(x)</code> right off the graph — zero mental sign-flipping!'
    ],
    desmosPreview: [
      'f(x) = 2(x - 3)^2 + 5',
      'g(x) = f(x + 4) - 11'
    ],
    desmosExpressions: [
      { id: 'ex1', latex: 'f(x)=2(x-3)^2+5' },
      { id: 'ex2', latex: 'g(x)=f(x+4)-11' }
    ],
    trap: '<strong>Why this beats algebra:</strong> Under time pressure, <code>f(x + 4)</code> shifting <em>left</em> by 4 tricks tons of students into adding 4 instead of subtracting 4. Desmos can\'t get the direction wrong.',
    quickCheck: {
      prompt: 'If \\(f(x) = 3(x + 2)^2 - 4\\) and \\(g(x) = f(x - 5) + 9\\), what is the <strong>minimum value</strong> of \\(g(x)\\)?',
      answer: '5',
      hint: 'Graph f(x) and g(x) = f(x - 5) + 9 in Desmos and click the bottom vertex of g(x): (3, 5).'
    }
  },
  {
    id: 'l19',
    unit: 'u5',
    num: 19,
    title: 'Partial Fractions & Rational Constants (~)',
    method: 'desmos',
    methodLabel: 'Super Hard M2 Boss',
    summary: 'Solve brutal Q22 rational-identity / partial-fraction questions in 8 seconds using the list tilde trick — zero common denominators needed!',
    workedExample: {
      tag: 'Super Hard SAT Example (Q22 Boss)',
      prompt: 'The equation \\(\\dfrac{10x + 2}{(x - 1)(x + 3)} = \\dfrac{a}{x - 1} + \\dfrac{b}{x + 3}\\) is true for all \\(x \\ne 1, -3\\). What is the value of \\(a + b\\)?',
      answer: '10',
      walkthrough: 'Set <code>x1 = [2, 4, 5, 6]</code> (avoiding 1 and -3!), then type <code>(10x1 + 2)/((x1 - 1)(x1 + 3)) ~ a/(x1 - 1) + b/(x1 + 3)</code>. Desmos outputs <code>a = 3, b = 7</code> → <strong>a + b = 10</strong>!'
    },
    steps: [
      'Line 1: Create a list <code>x1 = [2, 4, 5, 6]</code> — make sure none of your numbers make any denominator equal to 0!',
      'Line 2: Type the whole identity, replacing <code>x</code> with <code>x1</code> and <code>=</code> with <code>~</code>.',
      'Line 3: Type whatever expression the question asks for (like <code>a + b</code> or <code>a * b</code>) — Desmos computes it straight from the regression parameters!'
    ],
    desmosPreview: [
      'x1 = [2, 4, 5, 6]',
      '(10x1 + 2)/((x1 - 1)(x1 + 3)) ~ a/(x1 - 1) + b/(x1 + 3)',
      'a + b'
    ],
    desmosExpressions: [
      { id: 'ex1', latex: 'x_1=[2,4,5,6]' },
      { id: 'ex2', latex: '\\frac{10x_1+2}{(x_1-1)(x_1+3)}\\sim \\frac{a}{x_1-1}+\\frac{b}{x_1+3}' },
      { id: 'ex3', latex: 'a+b' }
    ],
    trap: '<strong>Avoid denominator zeros!</strong> If a denominator is <code>(x - 1)</code>, never include <code>1</code> in your <code>x1</code> list or Desmos will show an error.',
    quickCheck: {
      prompt: 'If \\(\\dfrac{7x + 11}{(x + 1)(x + 3)} = \\dfrac{a}{x + 1} + \\dfrac{b}{x + 3}\\) for all \\(x \\ne -1, -3\\), use the tilde trick to find \\(a\\).',
      answer: '2',
      hint: 'Use x1 = [2, 4, 5, 6] and run (7x1 + 11)/((x1 + 1)(x1 + 3)) ~ a/(x1 + 1) + b/(x1 + 3) → a = 2, b = 5.'
    }
  },

  /* ======================= UNIT 6: GRAMMAR RULES (R&W) ======================= */
  {
    id: 'l20',
    unit: 'u6',
    num: 20,
    title: 'Sentence Boundaries (IC + IC)',
    method: 'hand',
    methodLabel: 'Grammar Rule #1',
    summary: 'The #1 most tested Digital SAT grammar rule: know the only 4 legal ways to join two complete sentences (Independent Clauses).',
    workedExample: {
      tag: 'Worked SAT Grammar Example',
      prompt: 'Rachel Carson published <em>Silent Spring</em>, which galvanized the modern environmental ______ despite fierce opposition, the book prompted the creation of the EPA.<br><strong>A)</strong> movement, &nbsp; <strong>B)</strong> movement; &nbsp; <strong>C)</strong> movement and &nbsp; <strong>D)</strong> movement',
      answer: 'B — movement;',
      walkthrough: 'Both sides of the blank are complete sentences (IC + IC). A comma alone (A) is a comma splice, <code>and</code> without a comma (C) is a run-on, and nothing (D) is fused. Only a semicolon (<strong>B</strong>) legally joins IC + IC!'
    },
    steps: [
      '<strong>4 legal ways to join IC + IC:</strong> <code>IC. IC</code> (period) · <code>IC; IC</code> (semicolon) · <code>IC, FANBOYS IC</code> (comma + <em>for, and, nor, but, or, yet, so</em>) · <code>IC: IC</code> (colon when 2nd explains 1st).',
      '<strong>3 illegal traps:</strong> <code>IC, IC</code> (comma splice) · <code>IC and IC</code> (missing comma before FANBOYS with a new subject!) · <code>IC, however, IC</code> (needs <code>; however,</code>).',
      '<strong>Cheat Code:</strong> If two choices are identical except one has a period (<code>.</code>) and one has a semicolon (<code>;</code>), <strong>eliminate both</strong> — they do the exact same job!'
    ],
    desmosPreview: [],
    desmosExpressions: [],
    trap: '<strong>Watch for conjunctive adverbs:</strong> <code>however</code>, <code>therefore</code>, and <code>moreover</code> are NOT FANBOYS! Joining two full sentences with <code>, however,</code> is always a comma splice — it must be <code>; however,</code> or <code>. However,</code>.',
    quickCheck: {
      prompt: 'Which choice is legal between two complete sentences? Type <code>A</code>, <code>B</code>, <code>C</code>, or <code>D</code>:<br><strong>A)</strong> , however, &nbsp; <strong>B)</strong> ; however, &nbsp; <strong>C)</strong> and &nbsp; <strong>D)</strong> ,',
      answer: 'B',
      hint: 'Only a semicolon before "however" legally joins two independent clauses!'
    }
  },
  {
    id: 'l21',
    unit: 'u6',
    num: 21,
    title: 'Nonessential Clauses & Title + Name',
    method: 'hand',
    methodLabel: 'Grammar Rule #2',
    summary: 'Match pairs of commas/dashes around removable info, never split subject from verb with a single comma, and keep Title + Name comma-free.',
    workedExample: {
      tag: 'Worked SAT Grammar Example',
      prompt: 'Working in the 1930s, Indian ______ bred hardy sugarcane hybrids well suited to the country\'s climate.<br><strong>A)</strong> botanist, Janaki Ammal, &nbsp; <strong>B)</strong> botanist Janaki Ammal &nbsp; <strong>C)</strong> botanist Janaki Ammal, &nbsp; <strong>D)</strong> botanist, Janaki Ammal',
      answer: 'B — botanist Janaki Ammal',
      walkthrough: 'When a job title sits directly before a name (<code>Indian botanist Janaki Ammal</code>), use <strong>NO commas</strong>! Putting commas around the name implies there was only one Indian botanist.'
    },
    steps: [
      '<strong>The Cross-Out Test:</strong> If you can cross out a middle phrase and the sentence still works, wrap it in a <strong>matching pair</strong>: <code>, ... ,</code> OR <code>— ... —</code> OR <code>( ... )</code>. Never mix a dash with a comma!',
      '<strong>Title + Name = NO commas:</strong> <em>"Marine biologist Rachel Carson published..."</em> (not <em>"Marine biologist, Rachel Carson, published..."</em>).',
      '<strong>Forbidden single commas:</strong> Never drop a lone comma between a <strong>subject and its verb</strong>, or right after <code>that</code>, <code>such as</code>, or a preposition.'
    ],
    desmosPreview: [],
    desmosExpressions: [],
    trap: '<strong>Dash + Comma mismatch:</strong> If an interrupting phrase opens with a dash (<code>—</code>), scan immediately for the choice that closes it with a matching dash (<code>—</code>)!',
    quickCheck: {
      prompt: 'The James Webb Telescope—launched in 2021 to study early ______ orbits the Sun. Pick <code>A</code> (galaxies,) or <code>B</code> (galaxies—).',
      answer: 'B',
      hint: 'It opened with a dash (—), so it MUST close with a matching dash (—)!'
    }
  },
  {
    id: 'l22',
    unit: 'u6',
    num: 22,
    title: 'Colons (:) & Single Dashes (—)',
    method: 'hand',
    methodLabel: 'Grammar Rule #3',
    summary: 'A colon or single dash introduces an explanation, definition, or list — and the part BEFORE it must be a complete sentence.',
    workedExample: {
      tag: 'Worked SAT Grammar Example',
      prompt: 'Neuroscientists made a discovery that reshaped modern ______ specialized "grid cells" act as an internal GPS.<br><strong>A)</strong> neuroscience, &nbsp; <strong>B)</strong> neuroscience &nbsp; <strong>C)</strong> neuroscience: &nbsp; <strong>D)</strong> neuroscience, that',
      answer: 'C — neuroscience:',
      walkthrough: 'Everything before the blank is a full sentence (IC), and everything after explains what that discovery was → <strong>colon (:)</strong>!'
    },
    steps: [
      '<strong>Left-Side Rule:</strong> Check everything BEFORE the colon (or single dash). It MUST be a complete sentence (Independent Clause) that can stand alone.',
      '<strong>Right-Side Rule:</strong> Everything AFTER can be a single word, a list, a phrase, or a full sentence that explains or elaborates the first part.',
      '<strong>Instant Elimination:</strong> NEVER place a colon right after <code>such as</code>, <code>including</code>, <code>like</code>, <code>is/are</code>, or a preposition (<code>of:</code>, <code>with:</code>).'
    ],
    desmosPreview: [],
    desmosExpressions: [],
    trap: '<strong>"Such as:" is ALWAYS wrong!</strong> The words <code>such as</code> already introduce the list, so adding a colon or comma right after <code>such as</code> breaks the sentence.',
    quickCheck: {
      prompt: 'Which is grammatically correct? Type <code>A</code> or <code>B</code>:<br><strong>A)</strong> The kit includes three tools: a wrench, pliers, and tape.<br><strong>B)</strong> The kit includes: a wrench, pliers, and tape.',
      answer: 'A',
      hint: '"The kit includes" is NOT a complete sentence, so B fails the Left-Side Rule!'
    }
  },
  {
    id: 'l23',
    unit: 'u6',
    num: 23,
    title: 'Subject–Verb Agreement (3-to-1 Code)',
    method: 'hand',
    methodLabel: 'Grammar Rule #4',
    summary: 'Cross out all prepositional phrases and comma-hugged modifiers between the subject and verb — and use the 3-to-1 singular/plural cheat code.',
    workedExample: {
      tag: 'Worked SAT Grammar Example',
      prompt: 'Such iconic French <strong>recipes</strong>, described in brief detail in <em>Le Guide Culinaire</em>, ______ classical Victorian cuisine.<br><strong>A)</strong> epitomize &nbsp; <strong>B)</strong> has epitomized &nbsp; <strong>C)</strong> epitomizes &nbsp; <strong>D)</strong> was epitomizing',
      answer: 'A — epitomize',
      walkthrough: 'Cross out everything between the commas: <em>"Such iconic French <strong>recipes</strong> ______..."</em> Plural subject → plural verb. Notice B, C, and D are all singular and <strong>A</strong> is the ONLY plural choice!'
    },
    steps: [
      '<strong>Cross out the noise:</strong> Ignore prepositional phrases (<code>of the...</code>, <code>in the...</code>, <code>with...</code>) and nonessential clauses between commas.',
      '<strong>Match number:</strong> Singular verbs usually end in <strong>-s</strong> (<em>runs, has, is</em>); plural verbs drop the -s (<em>run, have, are</em>).',
      '<strong>3-to-1 Cheat Code:</strong> When 3 choices are singular and 1 is plural (or 3 plural / 1 singular), the odd one out is almost always right — just confirm the subject!'
    ],
    desmosPreview: [],
    desmosExpressions: [],
    trap: '<strong>Tricky singular subjects:</strong> <code>Each</code>, <code>every</code>, <code>either</code>, <code>neither</code>, <code>everyone</code>, and <code>the number of</code> are ALL <strong>singular</strong> (<em>"Each of the vessels <strong>contains</strong>..."</em>).',
    quickCheck: {
      prompt: 'Each of the ancient ceramic vessels recovered from the shipwreck ______ traces of olive oil. Type <code>A</code> (contain) or <code>B</code> (contains).',
      answer: 'B',
      hint: 'Cross out "of the ancient ceramic vessels..." — the true subject is "Each" (singular)!'
    }
  },
  {
    id: 'l24',
    unit: 'u6',
    num: 24,
    title: 'Verb Form (-ing Trap) & Tense',
    method: 'hand',
    methodLabel: 'Grammar Rule #5',
    summary: 'Every independent clause needs a real (finite) main verb — not just an -ing participle or "to + verb" — and its tense must match time clues.',
    workedExample: {
      tag: 'Worked SAT Grammar Example',
      prompt: 'Completed in 1937 after four years of construction, the Golden Gate Bridge ______ more than 80,000 miles of steel wire.<br><strong>A)</strong> incorporating &nbsp; <strong>B)</strong> to incorporate &nbsp; <strong>C)</strong> incorporates &nbsp; <strong>D)</strong> having incorporated',
      answer: 'C — incorporates',
      walkthrough: 'The subject is <em>"the Golden Gate Bridge"</em> and there is NO other main verb in the sentence! Choices A, B, and D are all non-finite forms that create fragments — only <strong>C (incorporates)</strong> is a main verb.'
    },
    steps: [
      '<strong>Check if the clause already has a main verb:</strong> If it has NO main verb yet, you MUST pick a finite verb (like <code>incorporates</code>, <code>designed</code>, <code>has built</code>) — eliminate <code>-ing</code> and <code>to + verb</code>!',
      '<strong>If it ALREADY has a main verb:</strong> Then an <code>-ing</code> participle (or <code>which + verb</code>) is often needed so you don\'t accidentally create two main verbs with no conjunction.',
      '<strong>Match time clues:</strong> Specific past date (<code>In 1920</code>) → simple past; ongoing general fact → present; <code>since 2010</code> → <code>has/have + past participle</code>.'
    ],
    desmosPreview: [],
    desmosExpressions: [],
    trap: '<strong>The "-ing" Fragment Trap:</strong> Words ending in <code>-ing</code> (without <code>is/are/was/were</code> in front) can NEVER act as the main verb of a sentence!',
    quickCheck: {
      prompt: 'The architect, celebrated worldwide for her minimalist museums, ______ a new civic center in 2024. Type <code>A</code> (designing) or <code>B</code> (designed).',
      answer: 'B',
      hint: 'Cross out the middle phrase: "The architect ______ a new civic center in 2024" needs a real main verb!'
    }
  },
  {
    id: 'l25',
    unit: 'u6',
    num: 25,
    title: 'Dangling & Misplaced Modifiers',
    method: 'hand',
    methodLabel: 'Grammar Rule #6',
    summary: 'Whenever a sentence opens with a descriptive phrase + comma, the VERY NEXT NOUN must be the exact person or thing being described.',
    workedExample: {
      tag: 'Worked SAT Grammar Example',
      prompt: 'Widely admired for her vivid self-portraits, ______<br><strong>A)</strong> the paintings of Frida Kahlo draw record crowds.<br><strong>B)</strong> Frida Kahlo created works that draw record crowds.',
      answer: 'B — Frida Kahlo created...',
      walkthrough: 'Who is "widely admired for <em>her</em> vivid self-portraits"? <strong>Frida Kahlo</strong> — NOT "the paintings"! So <strong>Frida Kahlo</strong> must appear immediately after the comma.'
    },
    steps: [
      '<strong>Spot the trigger:</strong> An opening phrase (often starting with an <code>-ed</code> or <code>-ing</code> word, like <em>"Known for..."</em>, <em>"Walking along..."</em>, or <em>"Originally built in 1890,"</em>) followed by a comma and a blank.',
      '<strong>Ask "WHO or WHAT?":</strong> Ask who/what the opening phrase describes.',
      '<strong>Check the first 2–3 words of each choice:</strong> Eliminate every choice that doesn\'t start with that EXACT person or thing (watch out for possessive traps like <em>"Frida Kahlo\'s paintings"</em> — the noun there is <em>paintings</em>, not Kahlo!).'
    ],
    desmosPreview: [],
    desmosExpressions: [],
    trap: '<strong>The Possessive Trap:</strong> <em>"Frida Kahlo\'s paintings"</em> makes <strong>paintings</strong> the subject, NOT Frida Kahlo! Always look at the actual noun, not the possessive owner before it.',
    quickCheck: {
      prompt: 'Having orbited Mars for over a decade, ______. Pick <code>A</code> (the rover\'s cameras captured...) or <code>B</code> (the spacecraft transmitted...).',
      answer: 'B',
      hint: 'What orbited Mars? The spacecraft — not the rover\'s cameras!'
    }
  },
  {
    id: 'l26',
    unit: 'u6',
    num: 26,
    title: 'Pronouns & Possessive Apostrophes',
    method: 'hand',
    methodLabel: 'Grammar Rule #7',
    summary: 'Match singular/plural pronouns to the true noun, keep contractions (it\'s) separate from possessives (its), and check if the next word is a noun or verb.',
    workedExample: {
      tag: 'Worked SAT Grammar Example',
      prompt: 'After analyzing twelve ancient pines, the ______ showed a severe ninth-century drought.<br><strong>A)</strong> researchers\' findings &nbsp; <strong>B)</strong> researchers findings\' &nbsp; <strong>C)</strong> researchers findings &nbsp; <strong>D)</strong> researcher\'s finding\'s',
      answer: 'A — researchers\' findings',
      walkthrough: 'The findings belong to multiple researchers → plural possessive <code>researchers\'</code>. The word after <code>findings</code> is a verb (<code>showed</code>), so <code>findings</code> takes NO apostrophe!'
    },
    steps: [
      '<strong>Contraction test:</strong> Always expand <code>it\'s</code> → <em>it is</em>, <code>they\'re</code> → <em>they are</em>, <code>who\'s</code> → <em>who is</em>. If it sounds wrong expanded, use the no-apostrophe possessive (<code>its</code>, <code>their</code>, <code>whose</code>)!',
      '<strong>Singular vs. Plural Possessive:</strong> 1 owner → <code>\'s</code> (<em>scientist\'s</em>). 2+ owners ending in s → <code>s\'</code> (<em>scientists\'</em>).',
      '<strong>Noun vs. Verb Test:</strong> If the next word is a <strong>noun</strong> being owned (<em>scientists\' data</em>), use an apostrophe. If the next word is a <strong>verb</strong> (<em>scientists found</em>), NO apostrophe!'
    ],
    desmosPreview: [],
    desmosExpressions: [],
    trap: '<strong>Collective nouns are singular:</strong> <em>"The <strong>committee</strong> of scientists released <strong>its</strong> report"</em> — ignore <code>of scientists</code>; <code>committee</code> is singular so use <code>its</code>, not <code>their</code>!',
    quickCheck: {
      prompt: 'The orchestra tuned ______ instruments before the curtain rose. Type <code>A</code> (its) or <code>B</code> (it\'s).',
      answer: 'A',
      hint: '"it\'s" means "it is" — you want the possessive "its" (no apostrophe)!'
    }
  }
];

