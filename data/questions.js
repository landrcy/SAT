/* ==========================================================================
   SAT Desmos Practice Arena — 24 Verified Digital SAT Math Questions
   Every question includes exact Desmos steps, live "Load into Desmos" state,
   by-hand backup, and SAT distractor trap warnings.
   ========================================================================== */

window.SAT_QUESTION_TOPICS = [
  { id: 'all', label: 'All (28)' },
  { id: 'equations', label: 'Equations & Systems' },
  { id: 'sliders', label: 'Sliders & Constants' },
  { id: 'regression', label: 'Regression (~)' },
  { id: 'stats', label: 'Stats, Percents & Circles' },
  { id: 'bosses', label: 'Super Hard Bosses' },
  { id: 'geometry', label: 'Advanced Geometry' }
];

window.SAT_QUESTIONS = [
  /* ===================== EQUATIONS & SYSTEMS ===================== */
  {
    id: 'q1',
    topic: 'equations',
    difficulty: 'Medium',
    type: 'frq',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    stem: 'If \\(\\dfrac{5x - 7}{3} = 2x - 5\\), what is the value of \\(2x\\)?',
    acceptedAnswers: ['16'],
    desmosSteps: [
      'Line 1: Type <code>(5x - 7)/3 = 2x - 5</code>.',
      'Click the vertical line to see <code>x = 8</code>.',
      'Line 2: Type <code>2 * 8</code> → <strong>16</strong>.'
    ],
    desmosExpressions: [
      { id: 'q1a', latex: '\\frac{5x-7}{3}=2x-5' },
      { id: 'q1b', latex: '2\\cdot 8' }
    ],
    byHand: 'Multiply both sides by 3: \\(5x - 7 = 6x - 15 \\implies x = 8\\). Then \\(2x = 16\\).',
    trap: 'Entering <code>8</code> instead of <code>16</code>! Always check if the last sentence asks for <code>2x</code>, <code>x + 3</code>, or <code>x</code>.'
  },
  {
    id: 'q2',
    topic: 'equations',
    difficulty: 'Medium',
    type: 'frq',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    stem: 'The system of equations \\(4x + 3y = 29\\) and \\(2x - y = 7\\) has solution \\((x, y)\\). What is the value of \\(x + y\\)?',
    acceptedAnswers: ['8'],
    desmosSteps: [
      'Line 1: Type <code>4x + 3y = 29</code>.',
      'Line 2: Type <code>2x - y = 7</code>.',
      'Click the intersection dot <code>(5, 3)</code>, then add <code>5 + 3 = 8</code>.'
    ],
    desmosExpressions: [
      { id: 'q2a', latex: '4x+3y=29' },
      { id: 'q2b', latex: '2x-y=7' },
      { id: 'q2c', latex: '5+3' }
    ],
    byHand: 'From the second equation, \\(y = 2x - 7\\). Plug into the first: \\(4x + 3(2x - 7) = 29 \\implies 10x = 50 \\implies x = 5, y = 3\\). Sum = \\(8\\).',
    trap: 'No need to isolate y before graphing — Desmos graphs standard form equations directly.'
  },
  {
    id: 'q3',
    topic: 'equations',
    difficulty: 'Hard',
    type: 'frq',
    method: 'both',
    methodLabel: 'Desmos or Hand',
    stem: 'In the system of equations \\(6x - 9y = 14\\) and \\(kx + 15y = 20\\), \\(k\\) is a constant. If the system has <strong>no solution</strong>, what is the value of \\(k\\)?',
    acceptedAnswers: ['-10'],
    desmosSteps: [
      'Line 1: Type <code>6x - 9y = 14</code>.',
      'Line 2: Type <code>kx + 15y = 20</code> and add slider <code>k</code> (step 1).',
      'Slide <code>k</code> until the two lines are perfectly parallel (never cross): <strong>k = -10</strong>.'
    ],
    desmosExpressions: [
      { id: 'q3a', latex: '6x-9y=14' },
      { id: 'q3b', latex: 'kx+15y=20' },
      { id: 'q3c', latex: 'k=-10', sliderBounds: { min: '-20', max: '20', step: '1' } }
    ],
    byHand: 'No solution means identical slopes: \\(\\frac{6}{-9} = \\frac{k}{15} \\implies -\\frac{2}{3} = \\frac{k}{15} \\implies k = -10\\).',
    trap: 'Sign error! Because one equation has <code>-9y</code> and the other has <code>+15y</code>, <code>k</code> must be negative.'
  },
  {
    id: 'q4',
    topic: 'equations',
    difficulty: 'Medium',
    type: 'mcq',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    stem: 'Which point \\((x, y)\\) is a solution to the system of inequalities \\(y > 3x - 4\\) and \\(y \\le -2x + 11\\)?',
    choices: [
      { key: 'A', text: '\\((4, 5)\\)' },
      { key: 'B', text: '\\((2, 6)\\)' },
      { key: 'C', text: '\\((3, 5)\\)' },
      { key: 'D', text: '\\((5, 1)\\)' }
    ],
    correctChoice: 'B',
    desmosSteps: [
      'Line 1: <code>y > 3x - 4</code> (dashed line!).',
      'Line 2: <code>y <= -2x + 11</code> (solid line!).',
      'Plot all 4 points on Line 3: <code>(4,5), (2,6), (3,5), (5,1)</code>. Only <strong>(2, 6)</strong> sits strictly inside the double-shaded region.'
    ],
    desmosExpressions: [
      { id: 'q4a', latex: 'y>3x-4' },
      { id: 'q4b', latex: 'y\\le -2x+11' },
      { id: 'q4c', latex: '(2,6)', showLabel: true },
      { id: 'q4d', latex: '(3,5)', showLabel: true }
    ],
    byHand: 'Test (2, 6): \\(6 > 3(2) - 4 = 2\\) (true) and \\(6 \\le -2(2) + 11 = 7\\) (true).',
    trap: 'Choice C <code>(3, 5)</code> sits right on the <strong>dashed</strong> boundary line (5 is NOT strictly greater than 5)!'
  },
  {
    id: 'q5',
    topic: 'equations',
    difficulty: 'Medium',
    type: 'frq',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    stem: 'What is the <strong>maximum value</strong> of the function \\(f(x) = -3x^2 + 24x - 31\\)?',
    acceptedAnswers: ['17'],
    desmosSteps: [
      'Line 1: Type <code>f(x) = -3x^2 + 24x - 31</code> (press <kbd>→</kbd> after <code>^2</code>).',
      'Click the top peak (vertex) of the parabola: <code>(4, 17)</code>.',
      'The maximum value is the <strong>y-coordinate</strong>: <strong>17</strong>.'
    ],
    desmosExpressions: [
      { id: 'q5a', latex: 'f(x)=-3x^2+24x-31' }
    ],
    byHand: 'Vertex x-coordinate: \\(x = -\\frac{b}{2a} = -\\frac{24}{-6} = 4\\). Plug in: \\(f(4) = -3(16) + 24(4) - 31 = 17\\).',
    trap: 'Entering <code>4</code> (the x-coordinate) instead of <code>17</code> (the maximum y-value).'
  },

  /* ===================== SLIDERS & CONSTANTS ===================== */
  {
    id: 'q6',
    topic: 'sliders',
    difficulty: 'Hard',
    type: 'frq',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    stem: 'In the equation \\(kx^2 - 18x + 15 = 0\\), \\(k\\) is a positive integer constant. If the equation has <strong>no real solutions</strong>, what is the <strong>least</strong> possible value of \\(k\\)?',
    acceptedAnswers: ['6'],
    desmosSteps: [
      'Line 1: Type <code>kx^2 - 18x + 15 = 0</code> (press <kbd>→</kbd> after <code>^2</code>).',
      'Add slider <code>k</code> and set <strong>Step: 1</strong>.',
      'Slide <code>k</code> up: at <code>k = 5</code> two vertical lines exist; at <strong>k = 6</strong> they vanish!'
    ],
    desmosExpressions: [
      { id: 'q6a', latex: 'kx^2-18x+15=0' },
      { id: 'q6b', latex: 'k=6', sliderBounds: { min: '1', max: '15', step: '1' } }
    ],
    byHand: 'Discriminant \\(b^2 - 4ac < 0 \\implies (-18)^2 - 4(k)(15) < 0 \\implies 324 < 60k \\implies k > 5.4\\). Least integer = \\(6\\).',
    trap: 'Entering <code>5.4</code> or <code>5.5</code> — always re-read for the word <strong>integer</strong>!'
  },
  {
    id: 'q7',
    topic: 'sliders',
    difficulty: 'Hard',
    type: 'frq',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    stem: 'The equation \\(x^2 + bx + 49 = 0\\) has <strong>exactly one real solution</strong>, where \\(b\\) is a negative constant. What is the value of \\(b\\)?',
    acceptedAnswers: ['-14'],
    desmosSteps: [
      'Line 1: Type <code>y = x^2 + bx + 49</code> and add slider <code>b</code> (set min to <code>-20</code>, step <code>1</code>).',
      'Slide <code>b</code> into the negatives until the parabola\'s vertex touches the x-axis at exactly one point: <strong>b = -14</strong>.'
    ],
    desmosExpressions: [
      { id: 'q7a', latex: 'y=x^2+bx+49' },
      { id: 'q7b', latex: 'b=-14', sliderBounds: { min: '-20', max: '20', step: '1' } }
    ],
    byHand: 'Discriminant \\(b^2 - 4(1)(49) = 0 \\implies b^2 = 196 \\implies b = \\pm 14\\). Since \\(b < 0\\), \\(b = -14\\).',
    trap: 'Forgetting the negative constraint and entering <code>14</code> instead of <code>-14</code>.'
  },
  {
    id: 'q8',
    topic: 'sliders',
    difficulty: 'Hard',
    type: 'frq',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    stem: 'The function \\(h\\) is defined by \\(h(x) = x(x + 3)(x - 8)^2\\). The value of \\(h(5 - w)\\) is \\(0\\), where \\(w\\) is a constant. What is the <strong>sum of all possible values of \\(w\\)</strong>?',
    acceptedAnswers: ['10'],
    desmosSteps: [
      'Line 1: <code>h(x) = x(x + 3)(x - 8)^2</code> (click the colored circle to hide it if you want a clean graph).',
      'Line 2: <code>y = h(5 - x)</code>.',
      'Click all x-intercepts: <code>(-3, 0)</code>, <code>(5, 0)</code>, and <code>(8, 0)</code>. Line 3: <code>-3 + 5 + 8</code> → <strong>10</strong>.'
    ],
    desmosExpressions: [
      { id: 'q8a', latex: 'h(x)=x(x+3)(x-8)^2', hidden: true },
      { id: 'q8b', latex: 'y=h(5-x)' },
      { id: 'q8c', latex: '-3+5+8' }
    ],
    byHand: 'Zeros of \\(h\\) are \\(0, -3, 8\\). Set \\(5 - w = 0, -3, 8 \\implies w = 5, 8, -3\\). Sum = \\(5 + 8 - 3 = 10\\).',
    trap: 'Double-counting <code>w = -3</code> because of the squared factor <code>(x - 8)^2</code>! Desmos shows it as a single dot.'
  },
  {
    id: 'q9',
    topic: 'sliders',
    difficulty: 'Hard',
    type: 'frq',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    stem: 'The function \\(p\\) is defined by \\(p(x) = (x - 1)(x + 4)(x - 7)^2\\). If \\(p(2 - k) = 0\\), what is the <strong>sum of all possible values of \\(k\\)</strong>?',
    acceptedAnswers: ['2'],
    desmosSteps: [
      'Line 1: <code>p(x) = (x - 1)(x + 4)(x - 7)^2</code>.',
      'Line 2: <code>y = p(2 - x)</code>.',
      'Click all x-intercepts: <code>-5</code>, <code>1</code>, and <code>6</code>. Sum: <code>-5 + 1 + 6 = 2</code>.'
    ],
    desmosExpressions: [
      { id: 'q9a', latex: 'p(x)=(x-1)(x+4)(x-7)^2', hidden: true },
      { id: 'q9b', latex: 'y=p(2-x)' },
      { id: 'q9c', latex: '-5+1+6' }
    ],
    byHand: 'Zeros are \\(1, -4, 7\\). Set \\(2 - k = 1, -4, 7 \\implies k = 1, 6, -5\\). Sum = \\(1 + 6 - 5 = 2\\).',
    trap: 'Sign flip when solving <code>2 - k = -4</code> (that gives <code>k = 6</code>, not <code>-6</code>). Graphing <code>y = p(2 - x)</code> prevents sign flips.'
  },

  /* ===================== REGRESSION (~) ===================== */
  {
    id: 'q10',
    topic: 'regression',
    difficulty: 'Medium',
    type: 'frq',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    stem: 'A linear function \\(f\\) passes through the points \\((-3, -11)\\), \\((2, 9)\\), and \\((7, 29)\\). What is the value of \\(f(10)\\)?',
    acceptedAnswers: ['41'],
    desmosSteps: [
      'Click <strong>+</strong> → <strong>Table</strong> and enter <code>(-3, -11)</code>, <code>(2, 9)</code>, <code>(7, 29)</code>.',
      'Line 2: Type <code>y1 ~ mx1 + b</code> → Desmos gives <code>m = 4, b = 1</code>.',
      'Line 3: Type <code>m(10) + b</code> → <strong>41</strong>.'
    ],
    desmosExpressions: [
      {
        id: 'q10t',
        type: 'table',
        columns: [
          { latex: 'x_1', values: ['-3', '2', '7'] },
          { latex: 'y_1', values: ['-11', '9', '29'] }
        ]
      },
      { id: 'q10r', latex: 'y_1 \\sim mx_1 + b' },
      { id: 'q10e', latex: 'm(10)+b' }
    ],
    byHand: 'Slope \\(m = \\frac{9 - (-11)}{2 - (-3)} = 4\\). Using \\((2, 9)\\): \\(f(x) = 4x + 1 \\implies f(10) = 41\\).',
    trap: 'After regression, you can literally type <code>m(10) + b</code> directly — Desmos remembers <code>m</code> and <code>b</code>!'
  },
  {
    id: 'q11',
    topic: 'regression',
    difficulty: 'Hard',
    type: 'frq',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    stem: 'An exponential function \\(f(x) = ab^x\\) (where \\(a > 0\\) and \\(b > 0\\)) passes through \\((1, 12)\\) and \\((3, 108)\\). What is the value of \\(f(0)\\)?',
    acceptedAnswers: ['4'],
    desmosSteps: [
      'Click <strong>+</strong> → <strong>Table</strong> and enter <code>(1, 12)</code> and <code>(3, 108)</code>.',
      'Line 2: Type <code>y1 ~ ab^x1</code>.',
      'Read <strong>a = 4</strong> (and <code>b = 3</code>). Since \\(f(0) = a \\cdot b^0 = a\\), the answer is <strong>4</strong>.'
    ],
    desmosExpressions: [
      {
        id: 'q11t',
        type: 'table',
        columns: [
          { latex: 'x_1', values: ['1', '3'] },
          { latex: 'y_1', values: ['12', '108'] }
        ]
      },
      { id: 'q11r', latex: 'y_1 \\sim ab^{x_1}' }
    ],
    byHand: '\\(\\frac{ab^3}{ab^1} = \\frac{108}{12} = 9 \\implies b^2 = 9 \\implies b = 3\\). Then \\(a(3) = 12 \\implies a = 4 = f(0)\\).',
    trap: 'Always check the <strong>Log Mode</strong> box if an exponential regression looks slightly off (Bluebook turns it on automatically).'
  },
  {
    id: 'q12',
    topic: 'regression',
    difficulty: 'Hard',
    type: 'mcq',
    method: 'desmos',
    methodLabel: 'Hard M2 Destroyer',
    stem: 'The table shows three values of \\(x\\) and their corresponding values of \\(g(x)\\), where \\(g(x) = \\dfrac{f(x)}{x + 4}\\) and \\(f\\) is a linear function. What is the \\(y\\)-intercept of the graph of \\(y = f(x)\\)?' +
      '<table class="data-table"><thead><tr><th>x</th><th>-9</th><th>-5</th><th>1</th></tr></thead><tbody><tr><td>g(x)</td><td>4</td><td>0</td><td>6</td></tr></tbody></table>',
    choices: [
      { key: 'A', text: '\\((0, -5)\\)' },
      { key: 'B', text: '\\((0, 5)\\)' },
      { key: 'C', text: '\\((0, 20)\\)' },
      { key: 'D', text: '\\((0, 25)\\)' }
    ],
    correctChoice: 'D',
    desmosSteps: [
      'Click <strong>+</strong> → <strong>Table</strong> and enter <code>(-9, 4)</code>, <code>(-5, 0)</code>, <code>(1, 6)</code>.',
      'Line 2: Type <code>y1 ~ (mx1 + b)/(x1 + 4)</code>.',
      'Read PARAMETERS: <code>m = 5</code>, <strong>b = 25</strong> → <strong>(0, 25)</strong>!'
    ],
    desmosExpressions: [
      {
        id: 'q12t',
        type: 'table',
        columns: [
          { latex: 'x_1', values: ['-9', '-5', '1'] },
          { latex: 'y_1', values: ['4', '0', '6'] }
        ]
      },
      { id: 'q12r', latex: 'y_1 \\sim \\frac{mx_1+b}{x_1+4}' }
    ],
    byHand: '\\(f(x) = g(x)(x + 4)\\) gives \\((-5, 0)\\) and \\((1, 30)\\). Slope \\(m = \\frac{30 - 0}{1 - (-5)} = 5\\), so \\(f(x) = 5(x + 5) = 5x + 25\\).',
    trap: 'Don\'t forget to multiply by <code>(x + 4)</code> if doing by hand — or skip the algebra completely with Desmos regression!'
  },
  {
    id: 'q13',
    topic: 'regression',
    difficulty: 'Hard',
    type: 'mcq',
    method: 'desmos',
    methodLabel: 'Hard M2 Destroyer',
    stem: 'The table shows three values of \\(x\\) and their corresponding values of \\(g(x)\\), where \\(g(x) = \\dfrac{f(x)}{x - 2}\\) and \\(f\\) is a linear function. What is the \\(y\\)-intercept of the graph of \\(y = f(x)\\)?' +
      '<table class="data-table"><thead><tr><th>x</th><th>-6</th><th>6</th><th>14</th></tr></thead><tbody><tr><td>g(x)</td><td>0</td><td>9</td><td>5</td></tr></tbody></table>',
    choices: [
      { key: 'A', text: '\\((0, -6)\\)' },
      { key: 'B', text: '\\((0, 3)\\)' },
      { key: 'C', text: '\\((0, 9)\\)' },
      { key: 'D', text: '\\((0, 18)\\)' }
    ],
    correctChoice: 'D',
    desmosSteps: [
      'Click <strong>+</strong> → <strong>Table</strong> and enter <code>(-6, 0)</code>, <code>(6, 9)</code>, <code>(14, 5)</code>.',
      'Line 2: Type <code>y1 ~ (mx1 + b)/(x1 - 2)</code>.',
      'Read PARAMETERS: <code>m = 3</code>, <strong>b = 18</strong> → <strong>(0, 18)</strong>!'
    ],
    desmosExpressions: [
      {
        id: 'q13t',
        type: 'table',
        columns: [
          { latex: 'x_1', values: ['-6', '6', '14'] },
          { latex: 'y_1', values: ['0', '9', '5'] }
        ]
      },
      { id: 'q13r', latex: 'y_1 \\sim \\frac{mx_1+b}{x_1-2}' }
    ],
    byHand: '\\(f(x) = g(x)(x - 2)\\) gives \\((-6, 0)\\) and \\((6, 36)\\). Slope = \\(3\\), so \\(f(x) = 3(x + 6) = 3x + 18\\).',
    trap: 'Pay attention to the minus sign in <code>(x - 2)</code>.'
  },
  {
    id: 'q14',
    topic: 'regression',
    difficulty: 'Hard',
    type: 'frq',
    method: 'desmos',
    methodLabel: 'Illegal Tilde Trick',
    stem: 'The equation \\((3x + a)(bx - 5) = 12x^2 + cx - 35\\) is true for all values of \\(x\\), where \\(a, b, c\\) are constants. What is the value of \\(a + b + c\\)?',
    acceptedAnswers: ['24'],
    desmosSteps: [
      'Line 1: Create a list of test x-values: <code>x1 = [2, 3, 5, 7]</code>.',
      'Line 2: Replace <code>x</code> with <code>x1</code> and <code>=</code> with <code>~</code>: <code>(3x1 + a)(bx1 - 5) ~ 12x1^2 + cx1 - 35</code>.',
      'Desmos gives <code>a = 7, b = 4, c = 13</code>. Line 3: <code>a + b + c</code> → <strong>24</strong>!'
    ],
    desmosExpressions: [
      { id: 'q14a', latex: 'x_1=[2,3,5,7]' },
      { id: 'q14b', latex: '(3x_1+a)(bx_1-5)\\sim 12x_1^2+cx_1-35' },
      { id: 'q14c', latex: 'a+b+c' }
    ],
    byHand: 'Match terms: \\(3b = 12 \\implies b = 4\\); \\(-5a = -35 \\implies a = 7\\); \\(c = ab - 15 = 28 - 15 = 13\\). Sum = \\(7 + 4 + 13 = 24\\).',
    trap: 'Make sure your <code>x1</code> list has at least as many numbers as unknown constants (here 3 constants → 4 numbers is super safe).'
  },
  {
    id: 'q15',
    topic: 'regression',
    difficulty: 'Hard',
    type: 'mcq',
    method: 'both',
    methodLabel: 'Desmos or Hand',
    stem: 'The function \\(f\\) is defined by \\(f(x) = ax^2 + bx + c\\), where \\(a, b, c\\) are constants. The graph of \\(y = f(x)\\) passes through \\((6, 0)\\) and \\((-1, 0)\\). If \\(a\\) is an <strong>integer greater than 1</strong>, which of the following could be the value of \\(a + b\\)?',
    choices: [
      { key: 'A', text: '\\(-8\\)' },
      { key: 'B', text: '\\(-4\\)' },
      { key: 'C', text: '\\(4\\)' },
      { key: 'D', text: '\\(8\\)' }
    ],
    correctChoice: 'A',
    desmosSteps: [
      'Line 1: Table with <code>(6, 0)</code> and <code>(-1, 0)</code>.',
      'Line 2: Set <code>a = 2</code> (smallest integer greater than 1).',
      'Line 3: <code>y1 ~ ax1^2 + bx1 + c</code> → gives <code>b = -10</code>. Line 4: <code>a + b</code> → <strong>-8</strong>.'
    ],
    desmosExpressions: [
      {
        id: 'q15t',
        type: 'table',
        columns: [
          { latex: 'x_1', values: ['6', '-1'] },
          { latex: 'y_1', values: ['0', '0'] }
        ]
      },
      { id: 'q15a', latex: 'a=2' },
      { id: 'q15r', latex: 'y_1\\sim ax_1^2+bx_1+c' },
      { id: 'q15s', latex: 'a+b' }
    ],
    byHand: '\\(f(x) = a(x - 6)(x + 1) = ax^2 - 5ax - 6a\\), so \\(b = -5a\\) and \\(a + b = -4a\\). Since \\(a \\ge 2\\), \\(a = 2\\) gives \\(-8\\).',
    trap: 'Choice B <code>-4</code> is the decoy for <code>a = 1</code> — always check "greater than 1"!'
  },
  {
    id: 'q16',
    topic: 'regression',
    difficulty: 'Hard',
    type: 'mcq',
    method: 'both',
    methodLabel: 'Desmos or Hand',
    stem: 'The function \\(f\\) is defined by \\(f(x) = ax^2 + bx + c\\), where \\(a, b, c\\) are constants. The graph passes through \\((5, 0)\\) and \\((-2, 0)\\). If \\(a\\) is an <strong>integer greater than 2</strong>, which of the following could be the value of \\(a + b\\)?',
    choices: [
      { key: 'A', text: '\\(-6\\)' },
      { key: 'B', text: '\\(-4\\)' },
      { key: 'C', text: '\\(-2\\)' },
      { key: 'D', text: '\\(6\\)' }
    ],
    correctChoice: 'A',
    desmosSteps: [
      'Line 1: Table with <code>(5, 0)</code> and <code>(-2, 0)</code>.',
      'Line 2: Set <code>a = 3</code> (smallest integer greater than 2!).',
      'Line 3: <code>y1 ~ ax1^2 + bx1 + c</code> → gives <code>b = -9</code>. Line 4: <code>a + b</code> → <strong>-6</strong>.'
    ],
    desmosExpressions: [
      {
        id: 'q16t',
        type: 'table',
        columns: [
          { latex: 'x_1', values: ['5', '-2'] },
          { latex: 'y_1', values: ['0', '0'] }
        ]
      },
      { id: 'q16a', latex: 'a=3' },
      { id: 'q16r', latex: 'y_1\\sim ax_1^2+bx_1+c' },
      { id: 'q16s', latex: 'a+b' }
    ],
    byHand: '\\(f(x) = a(x - 5)(x + 2) = ax^2 - 3ax - 10a \\implies a + b = -2a\\). Since \\(a \\ge 3\\), \\(a = 3\\) gives \\(-6\\).',
    trap: 'Choice B <code>-4</code> uses <code>a = 2</code>, which is NOT greater than 2!'
  },

  /* ===================== STATS, PERCENTS & CIRCLES ===================== */
  {
    id: 'q17',
    topic: 'stats',
    difficulty: 'Hard',
    type: 'frq',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    stem: 'A data set consists of five integers: \\(41, 47, 52, 58\\), and \\(u\\), where \\(u < 70\\). If the <strong>mean</strong> of the data set is an <strong>integer greater than 50</strong>, what is the <strong>greatest</strong> possible value of \\(u\\)?',
    acceptedAnswers: ['67'],
    desmosSteps: [
      'Line 1: Type <code>L = [41, 47, 52, 58, u]</code>.',
      'Line 2: Add slider <code>u</code> with bounds <code>0</code> to <code>69</code> and <strong>Step: 1</strong>.',
      'Line 3: Type <code>mean(L)</code>. Start at 69 and step down: 69 → 53.4, 68 → 53.2, <strong>67 → 53</strong> (integer > 50)!'
    ],
    desmosExpressions: [
      { id: 'q17a', latex: 'L=[41,47,52,58,u]' },
      { id: 'q17b', latex: 'u=67', sliderBounds: { min: '50', max: '69', step: '1' } },
      { id: 'q17c', latex: '\\operatorname{mean}(L)' }
    ],
    byHand: 'Sum = \\(198 + u\\) must be divisible by 5. Greatest \\(u < 70\\) making \\(198 + u\\) end in 0 or 5 is \\(u = 67\\) (sum 265, mean 53).',
    trap: 'Don\'t test <code>u = 70</code> — the prompt says strictly <em>less than 70</em>!'
  },
  {
    id: 'q18',
    topic: 'stats',
    difficulty: 'Hard',
    type: 'mcq',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    stem: 'The positive number \\(a\\) is \\(1{,}680\\%\\) of the sum of the positive numbers \\(b\\) and \\(c\\), and \\(b\\) is \\(75\\%\\) of \\(c\\). What percent of \\(b\\) is \\(a\\)?',
    choices: [
      { key: 'A', text: '\\(39.2\\%\\)' },
      { key: 'B', text: '\\(392\\%\\)' },
      { key: 'C', text: '\\(2{,}240\\%\\)' },
      { key: 'D', text: '\\(3{,}920\\%\\)' }
    ],
    correctChoice: 'D',
    desmosSteps: [
      'Line 1: <code>c = 100</code>',
      'Line 2: <code>b = 0.75 * c</code>',
      'Line 3: <code>a = 16.8 * (b + c)</code> (1680% ÷ 100 = 16.8)',
      'Line 4: <code>(a / b) * 100</code> → <strong>3920</strong> → <strong>3,920%</strong>!'
    ],
    desmosExpressions: [
      { id: 'q18a', latex: 'c=100' },
      { id: 'q18b', latex: 'b=0.75c' },
      { id: 'q18c', latex: 'a=16.8(b+c)' },
      { id: 'q18d', latex: '\\frac{a}{b}\\cdot 100' }
    ],
    byHand: '\\(b = 0.75c \\implies a = 16.8(1.75c) = 29.4c\\). Then \\(\\frac{a}{b} \\times 100\\% = \\frac{29.4c}{0.75c} \\times 100\\% = 39.2 \\times 100\\% = 3{,}920\\%\\).',
    trap: 'Choice A <code>39.2%</code> is the classic trap for forgetting <code>* 100</code> at the very end!'
  },
  {
    id: 'q19',
    topic: 'stats',
    difficulty: 'Hard',
    type: 'frq',
    method: 'desmos',
    methodLabel: 'Desmos Winner',
    stem: 'A circle in the \\(xy\\)-plane has equation \\(x^2 + y^2 - 10x + 12y = 3\\). What is the length of the <strong>radius</strong> of the circle?',
    acceptedAnswers: ['8'],
    desmosSteps: [
      'Line 1: Type <code>x^2 + y^2 - 10x + 12y = 3</code> directly into Desmos.',
      'Click the top dot <code>(5, 2)</code> and bottom dot <code>(5, -14)</code>.',
      'Diameter = <code>2 - (-14) = 16</code> → Radius = <code>16 / 2 = 8</code>!'
    ],
    desmosExpressions: [
      { id: 'q19a', latex: 'x^2+y^2-10x+12y=3' },
      { id: 'q19b', latex: '(5,2)', showLabel: true },
      { id: 'q19c', latex: '(5,-14)', showLabel: true }
    ],
    byHand: 'Complete the square: \\((x - 5)^2 + (y + 6)^2 = 3 + 25 + 36 = 64 \\implies r = \\sqrt{64} = 8\\).',
    trap: 'Don\'t forget to divide the diameter by 2 (and don\'t enter <code>64</code>, which is \\(r^2\\)!).'
  },

  /* ===================== ADVANCED GEOMETRY ===================== */
  {
    id: 'q20',
    topic: 'geometry',
    difficulty: 'Hard',
    type: 'frq',
    method: 'hand',
    methodLabel: 'By Hand + Desmos Calc',
    stem: 'Line segments \\(\\overline{PR}\\) and \\(\\overline{ST}\\) intersect at point \\(M\\), forming two triangles \\(\\triangle PMT\\) and \\(\\triangle SMR\\) with \\(\\angle P = \\angle S = b^\\circ\\). If \\(SM = 36\\), \\(PM = 48\\), \\(PT = 52\\), and \\(TM = 84\\), what is the length of \\(\\overline{SR}\\)?',
    acceptedAnswers: ['39'],
    desmosSteps: [
      'Match corresponding sides by hand first: <code>PM (48) ↔ SM (36)</code> and <code>PT (52) ↔ SR</code> (ignore distractor <code>TM = 84</code>).',
      'Use Desmos for the clean arithmetic: <code>52 * (36 / 48)</code> → <strong>39</strong>.'
    ],
    desmosExpressions: [
      { id: 'q20a', latex: '52\\cdot\\frac{36}{48}' }
    ],
    byHand: 'Vertical angles at \\(M\\) and \\(\\angle P = \\angle S\\) give \\(\\triangle PMT \\sim \\triangle SMR\\). Scale factor = \\(\\frac{36}{48} = \\frac{3}{4}\\), so \\(SR = 52 \\times \\frac{3}{4} = 39\\).',
    trap: '<code>TM = 84</code> is a pure distractor! Always match sides by the angles they sit across from.'
  },
  {
    id: 'q21',
    topic: 'geometry',
    difficulty: 'Hard',
    type: 'frq',
    method: 'hand',
    methodLabel: 'By Hand + Desmos Calc',
    stem: 'A rectangle is inscribed in a circle so that all four vertices lie on the circle. The diagonal of the rectangle is twice the length of its shortest side. If the area of the rectangle is \\(256\\sqrt{3}\\) square units, what is the <strong>diameter</strong> of the circle?',
    acceptedAnswers: ['32'],
    desmosSteps: [
      'Diagonal = diameter = <code>2s</code>, short side = <code>s</code>, so by Pythagorean theorem long side = <code>s√3</code>.',
      'Area = <code>s^2 √3 = 256√3</code> → cancel <code>√3</code> → <code>s^2 = 256</code>.',
      'In Desmos: <code>sqrt(256)</code> (press <kbd>→</kbd>) <code>* 2</code> → <strong>32</strong>.'
    ],
    desmosExpressions: [
      { id: 'q21a', latex: 's=\\sqrt{256}' },
      { id: 'q21b', latex: '2s' }
    ],
    byHand: '\\(s^2 + L^2 = (2s)^2 \\implies L = s\\sqrt{3}\\). Area \\(s^2\\sqrt{3} = 256\\sqrt{3} \\implies s = 16\\). Diameter = \\(2s = 32\\).',
    trap: 'Stopping at <code>s = 16</code> instead of doubling it to get the diameter <code>32</code>!'
  },
  {
    id: 'q22',
    topic: 'geometry',
    difficulty: 'Hard',
    type: 'frq',
    method: 'hand',
    methodLabel: 'By Hand + Desmos Calc',
    stem: 'A circle has center \\(O\\), and points \\(P\\) and \\(Q\\) lie on the circle. Line segments \\(\\overline{PR}\\) and \\(\\overline{QR}\\) are tangent to the circle at \\(P\\) and \\(Q\\). If the radius is \\(15\\) cm and the perimeter of quadrilateral \\(OPRQ\\) is \\(102\\) cm, what is the distance between \\(O\\) and \\(R\\)?',
    acceptedAnswers: ['39'],
    desmosSteps: [
      'Two equal radii (15 + 15 = 30) + two equal tangents = 102 → <code>PR = (102 - 30) / 2 = 36</code>.',
      'Radius ⊥ tangent creates a 90° triangle with legs 15 and 36.',
      'In Desmos: <code>sqrt(15^2</code> (press <kbd>→</kbd>) <code>+ 36^2)</code> → <strong>39</strong>.'
    ],
    desmosExpressions: [
      { id: 'q22a', latex: 'p=\\frac{102-30}{2}' },
      { id: 'q22b', latex: '\\sqrt{15^2+p^2}' }
    ],
    byHand: '\\(15 + 15 + 2(PR) = 102 \\implies PR = 36\\). Right triangle \\(\\triangle OPR\\): \\(OR = \\sqrt{15^2 + 36^2} = \\sqrt{1521} = 39\\).',
    trap: 'Stopping at <code>PR = 36</code> — the distance from center O to R is the <strong>hypotenuse</strong>!'
  },
  {
    id: 'q23',
    topic: 'geometry',
    difficulty: 'Hard',
    type: 'frq',
    method: 'hand',
    methodLabel: 'By Hand',
    stem: 'In right triangle \\(ABC\\), angle \\(B\\) is a right angle, \\(AB = 24\\), and \\(BC = 7\\). Point \\(D\\) lies on \\(\\overline{AC}\\) such that \\(\\overline{BD} \\perp \\overline{AC}\\). What is the value of \\(\\cos(\\angle ABD)\\)?',
    acceptedAnswers: ['7/25', '0.28', '.28'],
    desmosSteps: [
      'Match angles first: in big △ABC, ∠A + ∠C = 90°; in small △ABD, ∠A + ∠ABD = 90° → so <strong>∠ABD = ∠C</strong>!',
      'In Desmos, find hypotenuse: <code>sqrt(24^2 + 7^2)</code> → <code>25</code>, then <code>7 / 25</code> → <strong>0.28</strong> (or <code>7/25</code>).'
    ],
    desmosExpressions: [
      { id: 'q23a', latex: 'h=\\sqrt{24^2+7^2}' },
      { id: 'q23b', latex: '\\frac{7}{h}' }
    ],
    byHand: '7–24–25 right triangle, so \\(AC = 25\\). Since \\(\\angle ABD = \\angle C\\), \\(\\cos(\\angle ABD) = \\cos(C) = \\frac{BC}{AC} = \\frac{7}{25} = 0.28\\).',
    trap: 'Never waste time computing messy sub-segments BD and AD — match the angles and read straight off the big triangle!'
  },
  {
    id: 'q24',
    topic: 'geometry',
    difficulty: 'Hard',
    type: 'frq',
    method: 'hand',
    methodLabel: 'By Hand + Desmos Calc',
    stem: 'Right circular cylinder \\(A\\) has a volume of \\(24\\) cubic centimeters. Right circular cylinder \\(B\\) has a radius that is \\(3\\) times the radius of cylinder \\(A\\) and a height that is \\(3\\) times the height of cylinder \\(A\\). What is the volume, in cubic centimeters, of cylinder \\(B\\)?',
    acceptedAnswers: ['648'],
    desmosSteps: [
      'When EVERY linear dimension scales by <code>k = 3</code>, volume scales by <code>k^3 = 3^3 = 27</code>.',
      'In Desmos: <code>24 * 3^3</code> → <strong>648</strong>.'
    ],
    desmosExpressions: [
      { id: 'q24a', latex: '24\\cdot 3^3' }
    ],
    byHand: '\\(V_B = \\pi (3r)^2 (3h) = 27\\pi r^2 h = 27 V_A = 27(24) = 648\\).',
    trap: 'Multiplying by <code>3</code> (72) or <code>9</code> (216) instead of <code>3^3 = 27</code>! Linear = k, Area = k², Volume = k³.'
  },

  /* ===================== SUPER HARD BOSSES (Q20-Q22) ===================== */
  {
    id: 'q25',
    topic: 'bosses',
    difficulty: 'Super Hard',
    type: 'frq',
    method: 'desmos',
    methodLabel: 'Super Hard M2 Boss',
    stem: 'In the \\(xy\\)-plane, the parabola \\(y = x^2 - 10x + k\\) and the line \\(y = 4x - 20\\) intersect at <strong>exactly one point</strong>, where \\(k\\) is a constant. What is the value of \\(k\\)?',
    acceptedAnswers: ['29'],
    desmosSteps: [
      'Line 1: Type <code>y = x^2 - 10x + k</code> and add slider <code>k</code> (bounds <code>0</code> to <code>40</code>, <strong>Step: 1</strong>).',
      'Line 2: Type <code>y = 4x - 20</code>.',
      'Slide <code>k</code> until the line kisses the parabola at exactly one dot <code>(7, 8)</code> → <strong>k = 29</strong>!'
    ],
    desmosExpressions: [
      { id: 'q25a', latex: 'y=x^2-10x+k' },
      { id: 'q25b', latex: 'y=4x-20' },
      { id: 'q25c', latex: 'k=29', sliderBounds: { min: '0', max: '40', step: '1' } }
    ],
    byHand: 'Set equal: \\(x^2 - 14x + (k + 20) = 0\\). Discriminant \\((-14)^2 - 4(k + 20) = 0 \\implies 196 - 4k - 80 = 0 \\implies 4k = 116 \\implies k = 29\\).',
    trap: 'Make sure you zoom out enough to see the intersection around <code>(7, 8)</code> when sliding <code>k</code>!'
  },
  {
    id: 'q26',
    topic: 'bosses',
    difficulty: 'Super Hard',
    type: 'frq',
    method: 'both',
    methodLabel: 'Super Hard M2 Boss',
    stem: 'The system of equations \\(4x - 6y = 15\\) and \\(ax + by = 45\\) has <strong>infinitely many solutions</strong>, where \\(a\\) and \\(b\\) are constants. What is the value of \\(a - b\\)?',
    acceptedAnswers: ['30'],
    desmosSteps: [
      'Scale factor from 15 to 45 is <code>45 / 15 = 3</code> → so <code>a = 4 * 3 = 12</code> and <code>b = -6 * 3 = -18</code>.',
      'Graph <code>4x - 6y = 15</code> and <code>12x - 18y = 45</code> in Desmos to confirm they overlap 100%.',
      'Compute <code>12 - (-18)</code> in Desmos → <strong>30</strong>!'
    ],
    desmosExpressions: [
      { id: 'q26a', latex: '4x-6y=15' },
      { id: 'q26b', latex: 'a=12' },
      { id: 'q26c', latex: 'b=-18' },
      { id: 'q26d', latex: 'ax+by=45' },
      { id: 'q26e', latex: 'a-b' }
    ],
    byHand: 'Multiply the first equation by 3: \\(12x - 18y = 45 \\implies a = 12, b = -18\\). Then \\(a - b = 12 - (-18) = 30\\).',
    trap: 'Entering <code>-6</code> because of a double-negative slip on <code>12 - (-18)</code>! Always let Desmos do <code>a - b</code>.'
  },
  {
    id: 'q27',
    topic: 'bosses',
    difficulty: 'Super Hard',
    type: 'frq',
    method: 'desmos',
    methodLabel: 'Super Hard M2 Boss',
    stem: 'The function \\(f\\) is defined by \\(f(x) = -2(x - 5)^2 + 12\\), and the function \\(g\\) is defined by \\(g(x) = f(x + 7) - 4\\). What is the <strong>x-coordinate of the vertex</strong> of the graph of \\(y = g(x)\\)?',
    acceptedAnswers: ['-2'],
    desmosSteps: [
      'Line 1: Type <code>f(x) = -2(x - 5)^2 + 12</code>.',
      'Line 2: Type <code>g(x) = f(x + 7) - 4</code>.',
      'Click the top vertex dot of <code>g(x)</code>: <code>(-2, 8)</code> → x-coordinate is <strong>-2</strong>!'
    ],
    desmosExpressions: [
      { id: 'q27a', latex: 'f(x)=-2(x-5)^2+12' },
      { id: 'q27b', latex: 'g(x)=f(x+7)-4' }
    ],
    byHand: '\\(g(x) = -2((x + 7) - 5)^2 + 12 - 4 = -2(x + 2)^2 + 8\\), so the vertex is \\((-2, 8)\\) and the x-coordinate is \\(-2\\).',
    trap: 'Entering <code>12</code> by shifting right instead of left, or entering <code>8</code> (the y-coordinate of the vertex)!'
  },
  {
    id: 'q28',
    topic: 'bosses',
    difficulty: 'Super Hard',
    type: 'frq',
    method: 'desmos',
    methodLabel: 'Super Hard M2 Boss',
    stem: 'The equation \\(\\dfrac{11x - 1}{(x - 2)(x + 1)} = \\dfrac{a}{x - 2} + \\dfrac{b}{x + 1}\\) is true for all \\(x \\ne 2, -1\\), where \\(a\\) and \\(b\\) are constants. What is the value of \\(ab\\)?',
    acceptedAnswers: ['28'],
    desmosSteps: [
      'Line 1: Type <code>x1 = [3, 4, 5, 6]</code> (avoiding <code>2</code> and <code>-1</code> so denominators never hit 0!).',
      'Line 2: Type <code>(11x1 - 1)/((x1 - 2)(x1 + 1)) ~ a/(x1 - 2) + b/(x1 + 1)</code>.',
      'Desmos immediately outputs <code>a = 7</code> and <code>b = 4</code>. Line 3: <code>a * b</code> → <strong>28</strong>!'
    ],
    desmosExpressions: [
      { id: 'q28a', latex: 'x_1=[3,4,5,6]' },
      { id: 'q28b', latex: '\\frac{11x_1-1}{(x_1-2)(x_1+1)}\\sim \\frac{a}{x_1-2}+\\frac{b}{x_1+1}' },
      { id: 'q28c', latex: 'a\\cdot b' }
    ],
    byHand: 'Multiply both sides by \\((x - 2)(x + 1)\\): \\(11x - 1 = a(x + 1) + b(x - 2)\\). Plug \\(x = 2 \\implies 21 = 3a \\implies a = 7\\); plug \\(x = -1 \\implies -12 = -3b \\implies b = 4\\). Product \\(ab = 28\\).',
    trap: 'Putting <code>2</code> or <code>-1</code> inside <code>x1</code> causes a divide-by-zero error — always pick clean numbers that avoid the excluded values!'
  }
];

