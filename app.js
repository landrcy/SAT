/* ==========================================================================
   SAT Desmos — Interactive Application Controller
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Persistent State ---------- */
  const STORAGE_KEY = 'sat_desmos_state_v1';
  const defaultState = {
    theme: 'light',
    tab: 'math-course',
    unitId: 'u1',
    mathLessonId: 'l1',
    readingLessonId: 'l20',
    practiceTopic: 'all',
    mathQuestionId: 'q1',
    readingQuestionId: 'q29',
    geoId: 'g1',
    geoStep: 0,
    completedLessons: [],
    solvedQuestions: [],
    markedQuestions: []
  };

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return Object.assign({}, defaultState, saved);
    } catch {
      return Object.assign({}, defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        theme: state.theme,
        completedLessons: state.completedLessons,
        solvedQuestions: state.solvedQuestions,
        markedQuestions: state.markedQuestions
      }));
    } catch {
      /* ignore storage quota errors */
    }
  }

  const state = loadState();
  // Ephemeral UI state for current question & Bluebook test chrome
  let selectedChoice = null;
  let frqDraft = '';
  let answerChecked = false;
  let answerWasCorrect = false;
  let showSolution = false;
  let elimMode = false;
  const eliminatedMap = {}; // { qId: Set(['A', ...]) }
  let navPopoverOpen = false;
  let calcInstance = null;
  let degreeMode = true;
  let userHidCalc = false;

  // Bluebook 35-minute Math Module Timer
  let timerSeconds = 35 * 60;
  let timerRunning = false;
  let timerHidden = false;
  let timerInterval = null;

  function formatTimer(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function syncTimerDisplay() {
    const el = document.getElementById('bb-timer-readout');
    if (el) el.textContent = timerHidden ? '••:••' : formatTimer(timerSeconds);
  }

  function toggleTimer() {
    if (timerRunning) {
      clearInterval(timerInterval);
      timerRunning = false;
    } else {
      timerRunning = true;
      timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
          timerSeconds -= 1;
          syncTimerDisplay();
        } else {
          clearInterval(timerInterval);
          timerRunning = false;
          showToast('Time is up for this 35-minute module!');
        }
      }, 1000);
    }
    const btn = document.getElementById('bb-timer-start');
    if (btn) btn.textContent = timerRunning ? 'Pause' : 'Start';
  }

  function resetTimer() {
    clearInterval(timerInterval);
    timerRunning = false;
    timerSeconds = 35 * 60;
    syncTimerDisplay();
    const btn = document.getElementById('bb-timer-start');
    if (btn) btn.textContent = 'Start';
  }

  /* ---------- DOM References ---------- */
  const viewRoot = document.getElementById('view-root');
  const contentPaneEl = document.getElementById('content-pane');
  const workspaceEl = document.getElementById('workspace');
  const calcPaneEl = document.getElementById('calc-pane');
  const splitHandleEl = document.getElementById('split-handle');
  const calcBadgeEl = document.getElementById('calc-loaded-badge');
  const degRadBtn = document.getElementById('calc-deg-rad');
  const toastEl = document.getElementById('toast');
  const refModalEl = document.getElementById('ref-modal');

  /* ---------- Reference Sheet Modal ---------- */
  function openRefModal() {
    refModalEl.classList.remove('hidden');
    renderMath(document.getElementById('ref-modal-body'));
  }
  function closeRefModal() {
    refModalEl.classList.add('hidden');
  }
  document.getElementById('ref-sheet-btn').addEventListener('click', openRefModal);
  document.getElementById('ref-modal-close').addEventListener('click', closeRefModal);
  refModalEl.addEventListener('click', (e) => {
    if (e.target === refModalEl) closeRefModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !refModalEl.classList.contains('hidden')) closeRefModal();
  });

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  /* ---------- Theme ---------- */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    document.getElementById('theme-icon-moon').classList.toggle('hidden', theme === 'dark');
    document.getElementById('theme-icon-sun').classList.toggle('hidden', theme !== 'dark');
    if (calcInstance) {
      try {
        calcInstance.updateSettings({ invertedColors: theme === 'dark' });
      } catch { /* ignore */ }
    }
    saveState();
  }

  document.getElementById('theme-toggle').addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  /* ---------- Desmos Initialization ---------- */
  function initDesmos() {
    const container = document.getElementById('desmos-calculator');
    if (!window.Desmos || !container) {
      container.innerHTML =
        '<div style="padding:24px;font-size:14px;color:#475569;">' +
        'Desmos calculator could not load (offline or blocked). ' +
        '<a href="https://www.desmos.com/testing/cb-sat-ap/graphing" target="_blank" rel="noopener">Open SAT Desmos in a new tab ↗</a>' +
        '</div>';
      return;
    }

    calcInstance = Desmos.GraphingCalculator(container, {
      expressions: true,
      settingsMenu: true,
      zoomButtons: true,
      expressionsTopbar: true,
      degreeMode: true,
      invertedColors: state.theme === 'dark',
      border: false
    });

    degRadBtn.classList.add('active-mode');
  }

  function loadIntoDesmos(expressions, label) {
    if (!calcInstance) {
      showToast('Desmos is offline — open SAT Test Mode link below.');
      return;
    }
    calcInstance.setBlank();
    calcInstance.updateSettings({ degreeMode: degreeMode });
    if (Array.isArray(expressions) && expressions.length) {
      calcInstance.setExpressions(expressions);
    }
    calcBadgeEl.textContent = label || 'Loaded';
    calcBadgeEl.classList.add('loaded');
    if (window.innerWidth <= 960) {
      calcPaneEl.classList.add('mobile-open');
    }
    showToast('Loaded into Desmos!');
  }

  document.getElementById('calc-clear').addEventListener('click', () => {
    if (calcInstance) {
      calcInstance.setBlank();
      calcInstance.updateSettings({ degreeMode: degreeMode });
    }
    calcBadgeEl.textContent = 'Ready';
    calcBadgeEl.classList.remove('loaded');
  });

  degRadBtn.addEventListener('click', () => {
    degreeMode = !degreeMode;
    degRadBtn.textContent = degreeMode ? 'DEG' : 'RAD';
    degRadBtn.classList.toggle('active-mode', degreeMode);
    if (calcInstance) {
      calcInstance.updateSettings({ degreeMode: degreeMode });
    }
    showToast(degreeMode ? 'Calculator set to Degrees (DEG)' : 'Calculator set to Radians (RAD)');
  });

  /* ---------- Split Pane & Mobile Calculator Controls ---------- */
  function syncCalcVisibility() {
    const isReadingTab = state.tab === 'reading-course' || state.tab === 'reading-practice';
    const shouldHide = isReadingTab ? true : userHidCalc;
    workspaceEl.classList.toggle('calc-hidden', shouldHide);
    document.getElementById('toggle-calc-label').textContent = shouldHide ? 'Show Desmos' : 'Hide Desmos';
    if (!shouldHide && calcInstance) {
      setTimeout(() => calcInstance.resize(), 60);
    }
  }

  document.getElementById('toggle-calc-pane').addEventListener('click', () => {
    const isHidden = workspaceEl.classList.toggle('calc-hidden');
    if (state.tab !== 'reading-course' && state.tab !== 'reading-practice') {
      userHidCalc = isHidden;
    }
    document.getElementById('toggle-calc-label').textContent = isHidden ? 'Show Desmos' : 'Hide Desmos';
    if (!isHidden && calcInstance) {
      setTimeout(() => calcInstance.resize(), 60);
    }
  });

  document.getElementById('mobile-calc-toggle').addEventListener('click', () => {
    calcPaneEl.classList.toggle('mobile-open');
    if (calcInstance) setTimeout(() => calcInstance.resize(), 220);
  });

  document.getElementById('mobile-calc-close').addEventListener('click', () => {
    calcPaneEl.classList.remove('mobile-open');
  });

  // Draggable split handle
  let isDragging = false;
  splitHandleEl.addEventListener('mousedown', (e) => {
    isDragging = true;
    splitHandleEl.classList.add('dragging');
    document.body.style.userSelect = 'none';
    e.preventDefault();
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const rect = workspaceEl.getBoundingClientRect();
    const rightWidth = Math.max(320, Math.min(rect.width - 340, rect.right - e.clientX));
    const pct = (rightWidth / rect.width) * 100;
    calcPaneEl.style.flex = `0 0 ${pct.toFixed(1)}%`;
    if (calcInstance) calcInstance.resize();
  });

  window.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    splitHandleEl.classList.remove('dragging');
    document.body.style.userSelect = '';
  });

  /* ---------- Math & Numeric Helpers ---------- */
  function renderMath(el) {
    if (window.renderMathInElement) {
      window.renderMathInElement(el || viewRoot, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false
      });
    }
  }

  function parseNumeric(str) {
    const clean = String(str || '').trim().replace(/,/g, '').replace(/%$/, '');
    if (!clean) return NaN;
    if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(clean)) {
      const [num, den] = clean.split('/').map(Number);
      return den === 0 ? NaN : num / den;
    }
    return Number(clean);
  }

  function checkFreeResponse(userInput, acceptedList) {
    const raw = String(userInput || '').trim().replace(/,/g, '').replace(/%$/, '').toLowerCase();
    if (!raw) return false;
    for (const acc of acceptedList) {
      const normAcc = String(acc).trim().replace(/,/g, '').toLowerCase();
      if (raw === normAcc) return true;
      const uNum = parseNumeric(raw);
      const aNum = parseNumeric(normAcc);
      if (!Number.isNaN(uNum) && !Number.isNaN(aNum) && Math.abs(uNum - aNum) < 1e-4) {
        return true;
      }
    }
    return false;
  }

  function methodBadgeHtml(method, label) {
    const cls = method === 'desmos' ? 'badge-desmos' : (method === 'hand' ? 'badge-hand' : 'badge-both');
    return `<span class="badge ${cls}">${label}</span>`;
  }

  function getMathLessons() {
    return window.SAT_LESSONS.filter((l) => l.unit !== 'u6');
  }

  function getReadingLessons() {
    return window.SAT_LESSONS.filter((l) => l.unit === 'u6');
  }

  function getMathQuestions() {
    return window.SAT_QUESTIONS.filter((q) => q.topic !== 'grammar');
  }

  function getReadingQuestions() {
    return window.SAT_QUESTIONS.filter((q) => q.topic === 'grammar');
  }

  function updateProgressPills() {
    const mathL = getMathLessons();
    const readL = getReadingLessons();
    const mathQ = getMathQuestions();
    const readQ = getReadingQuestions();

    const mathLDone = mathL.filter((l) => state.completedLessons.includes(l.id)).length;
    const readLDone = readL.filter((l) => state.completedLessons.includes(l.id)).length;
    const mathQDone = mathQ.filter((q) => state.solvedQuestions.includes(q.id)).length;
    const readQDone = readQ.filter((q) => state.solvedQuestions.includes(q.id)).length;

    document.getElementById('math-course-pill').textContent = `${mathLDone}/${mathL.length}`;
    document.getElementById('math-practice-pill').textContent = `${mathQDone}/${mathQ.length}`;
    document.getElementById('reading-course-pill').textContent = `${readLDone}/${readL.length}`;
    document.getElementById('reading-practice-pill').textContent = `${readQDone}/${readQ.length}`;
  }

  /* ---------- Navigation ---------- */
  function switchTab(tab) {
    state.tab = tab;
    navPopoverOpen = false;
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    renderView();
    document.getElementById('content-pane').scrollTop = 0;
  }

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('brand-home').addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('math-course');
  });

  /* ---------- View 1: Math & Reading Courses ---------- */
  function renderCourse(section) {
    const isReading = section === 'reading';
    const lessons = isReading ? getReadingLessons() : getMathLessons();
    const units = isReading ? [] : window.SAT_UNITS.filter((u) => u.id !== 'u6');
    const activeLessonId = isReading ? state.readingLessonId : state.mathLessonId;
    const lesson = lessons.find((l) => l.id === activeLessonId) || lessons[0];

    if (isReading) state.readingLessonId = lesson.id;
    else {
      state.mathLessonId = lesson.id;
      state.unitId = lesson.unit;
    }

    const visibleLessons = isReading ? lessons : lessons.filter((l) => l.unit === state.unitId);
    const currentIndex = lessons.findIndex((l) => l.id === lesson.id);
    const isDone = state.completedLessons.includes(lesson.id);
    const sectionDoneCount = lessons.filter((l) => state.completedLessons.includes(l.id)).length;
    const pct = Math.round((sectionDoneCount / lessons.length) * 100);

    viewRoot.innerHTML = `
      <div class="course-shell">
        <div class="page-header">
          <div class="page-header-row">
            <h1>${isReading ? 'Reading & Writing — Grammar' : 'Math — SAT Desmos'}</h1>
            <span class="progress-label">${sectionDoneCount} / ${lessons.length} (${pct}%)</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>

        ${!isReading ? `
          <div class="unit-tabs" role="tablist" aria-label="Course units">
            ${units.map((u) => `
              <button class="unit-pill ${u.id === state.unitId ? 'active' : ''}" data-unit="${u.id}">${u.label}</button>
            `).join('')}
          </div>
        ` : ''}

        <div class="lesson-list-strip">
          ${visibleLessons.map((l, idx) => {
            const done = state.completedLessons.includes(l.id);
            const displayNum = isReading ? (idx + 1) : l.num;
            return `
              <button class="lesson-chip ${l.id === lesson.id ? 'active' : ''} ${done ? 'done' : ''}" data-lesson="${l.id}">
                <span class="lesson-chip-num">${done ? '✓' : displayNum}</span>
                <span class="lesson-chip-title">${l.title}</span>
              </button>
            `;
          }).join('')}
        </div>

        <article class="card">
          <div class="card-meta">
            <span class="badge badge-neutral">Lesson ${currentIndex + 1} of ${lessons.length}</span>
            ${methodBadgeHtml(lesson.method, lesson.methodLabel)}
            ${isDone ? '<span class="badge badge-desmos">✓ Completed</span>' : ''}
          </div>

          <h2 class="lesson-heading">${lesson.title}</h2>
          <p class="lesson-summary">${lesson.summary}</p>

          ${lesson.workedExample ? `
            <div class="example-box">
              <div class="example-box-header">
                <span class="badge ${lesson.unit === 'u5' ? 'badge-both' : 'badge-hand'}">${lesson.workedExample.tag}</span>
                <span class="example-answer">Answer: <strong>${lesson.workedExample.answer}</strong></span>
              </div>
              <p class="example-prompt">${lesson.workedExample.prompt}</p>
              <div class="example-walkthrough">${lesson.workedExample.walkthrough}</div>
            </div>
          ` : ''}

          <div class="section-label">${isReading ? 'Key Grammar Rules' : 'Step-by-Step Desmos Move'}</div>
          <ol class="steps-list">
            ${lesson.steps.map((s, idx) => `
              <li class="step-item">
                <span class="step-num">${idx + 1}</span>
                <div class="step-body">${s}</div>
              </li>
            `).join('')}
          </ol>

          ${lesson.desmosPreview && lesson.desmosPreview.length ? `
            <div class="desmos-code-box">
              <div class="desmos-code-header">
                <span class="section-label" style="margin:0;">Exact Desmos Lines</span>
                <button class="btn btn-primary btn-sm" id="btn-load-lesson-desmos">Load Example into Desmos →</button>
              </div>
              <div class="desmos-lines">
                ${lesson.desmosPreview.map((line, i) => `
                  <div class="desmos-line">
                    <span class="desmos-line-idx">${i + 1}</span>
                    <span>${line}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <div class="callout callout-warn">${lesson.trap}</div>

          <div class="quick-check">
            <div class="section-label" style="margin-top:0;">${isReading ? 'Quick Check' : 'Quick Check (Try It in Desmos!)'}</div>
            <p class="qc-prompt">${lesson.quickCheck.prompt}</p>
            <div class="qc-input-row">
              <input type="text" class="text-input" id="qc-input" placeholder="Your answer..." autocomplete="off" />
              <button class="btn btn-primary" id="qc-submit">Check Answer</button>
              <button class="btn btn-secondary" id="qc-mark-done">${isDone ? '✓ Mastered' : 'Mark Complete'}</button>
            </div>
            <div id="qc-feedback"></div>
          </div>

          <div class="lesson-nav-footer">
            <button class="btn btn-secondary" id="lesson-prev" ${currentIndex === 0 ? 'disabled' : ''}>← Previous</button>
            <button class="btn btn-primary" id="lesson-next">
              ${currentIndex < lessons.length - 1 ? 'Next Lesson →' : (isReading ? 'Go to Reading Practice →' : 'Go to Math Practice →')}
            </button>
          </div>
        </article>
      </div>
    `;

    // Bind unit switches (Math only)
    viewRoot.querySelectorAll('.unit-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.unitId = btn.dataset.unit;
        const firstInUnit = lessons.find((l) => l.unit === state.unitId);
        if (firstInUnit) state.mathLessonId = firstInUnit.id;
        renderCourse(section);
      });
    });

    // Bind lesson chips
    viewRoot.querySelectorAll('.lesson-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (isReading) state.readingLessonId = btn.dataset.lesson;
        else state.mathLessonId = btn.dataset.lesson;
        renderCourse(section);
      });
    });

    // Load into Desmos (math lessons only)
    const loadLessonBtn = document.getElementById('btn-load-lesson-desmos');
    if (loadLessonBtn) {
      loadLessonBtn.addEventListener('click', () => {
        loadIntoDesmos(lesson.desmosExpressions, `Lesson ${lesson.num}`);
      });
    }

    // Quick Check submit
    const qcInput = document.getElementById('qc-input');
    const checkQc = () => {
      const fb = document.getElementById('qc-feedback');
      const ok = checkFreeResponse(qcInput.value, [lesson.quickCheck.answer]);
      if (ok) {
        if (!state.completedLessons.includes(lesson.id)) {
          state.completedLessons.push(lesson.id);
          saveState();
          updateProgressPills();
        }
        fb.innerHTML = `<div class="feedback-banner correct"><strong>Correct!</strong> Answer: <code>${lesson.quickCheck.answer}</code> — lesson marked complete.</div>`;
      } else {
        fb.innerHTML = `<div class="feedback-banner wrong"><strong>Not quite.</strong> Hint: ${lesson.quickCheck.hint}</div>`;
      }
    };

    document.getElementById('qc-submit').addEventListener('click', checkQc);
    qcInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') checkQc();
    });

    document.getElementById('qc-mark-done').addEventListener('click', () => {
      if (!state.completedLessons.includes(lesson.id)) {
        state.completedLessons.push(lesson.id);
      } else {
        state.completedLessons = state.completedLessons.filter((id) => id !== lesson.id);
      }
      saveState();
      updateProgressPills();
      renderCourse(section);
    });

    document.getElementById('lesson-prev').addEventListener('click', () => {
      if (currentIndex > 0) {
        const prevId = lessons[currentIndex - 1].id;
        if (isReading) state.readingLessonId = prevId;
        else state.mathLessonId = prevId;
        renderCourse(section);
        document.getElementById('content-pane').scrollTop = 0;
      }
    });

    document.getElementById('lesson-next').addEventListener('click', () => {
      if (currentIndex < lessons.length - 1) {
        const nextId = lessons[currentIndex + 1].id;
        if (isReading) state.readingLessonId = nextId;
        else state.mathLessonId = nextId;
        renderCourse(section);
        document.getElementById('content-pane').scrollTop = 0;
      } else {
        switchTab(isReading ? 'reading-practice' : 'math-practice');
      }
    });

    renderMath(viewRoot);
  }

  /* ---------- View 2: Bluebook-Style Practice Test Arena (Math & Reading) ---------- */
  function renderPractice(section) {
    const isReading = section === 'reading';
    const mathTopics = window.SAT_QUESTION_TOPICS
      .filter((t) => t.id !== 'grammar')
      .map((t) => (t.id === 'all' ? { id: 'all', label: `All Math (${getMathQuestions().length})` } : t));

    const filtered = isReading
      ? getReadingQuestions()
      : (state.practiceTopic === 'all'
          ? getMathQuestions()
          : getMathQuestions().filter((q) => q.topic === state.practiceTopic));

    const activeQId = isReading ? state.readingQuestionId : state.mathQuestionId;
    let q = filtered.find((item) => item.id === activeQId);
    if (!q) {
      q = filtered[0];
      if (isReading) state.readingQuestionId = q.id;
      else state.mathQuestionId = q.id;
      resetQuestionUi();
    }
    const qIdx = filtered.findIndex((item) => item.id === q.id);
    const isSolved = state.solvedQuestions.includes(q.id);
    const isMarked = state.markedQuestions.includes(q.id);
    const elimSet = eliminatedMap[q.id] || new Set();
    const isGrammar = isReading || q.topic === 'grammar';
    const hasDesmos = !isReading && Array.isArray(q.desmosExpressions) && q.desmosExpressions.length > 0;

    viewRoot.innerHTML = `
      <div class="bb-shell">
        <!-- Bluebook Top Exam Header -->
        <div class="bb-header">
          <div class="bb-section-info">
            <span class="bb-section-title">${isReading ? 'Section 1: Reading & Writing — Grammar' : 'Section 2, Module 2: Math'}</span>
            ${!isReading ? `
              <select class="bb-topic-select" id="bb-topic-select" aria-label="Filter Math topic">
                ${mathTopics.map((t) => `
                  <option value="${t.id}" ${t.id === state.practiceTopic ? 'selected' : ''}>${t.label}</option>
                `).join('')}
              </select>
            ` : '<span class="progress-label">Standard English Conventions</span>'}
          </div>

          <div class="bb-timer-box">
            <div class="bb-timer-display" id="bb-timer-readout">${timerHidden ? '••:••' : formatTimer(timerSeconds)}</div>
            <div class="bb-timer-controls">
              <button class="bb-tiny-btn" id="bb-timer-start">${timerRunning ? 'Pause' : 'Start'}</button>
              <button class="bb-tiny-btn" id="bb-timer-hide">${timerHidden ? 'Show' : 'Hide'}</button>
              <button class="bb-tiny-btn" id="bb-timer-reset" title="Reset 35:00 timer">Reset</button>
            </div>
          </div>

          <div class="bb-header-tools">
            ${!isReading ? '<button class="bb-tiny-btn" id="bb-ref-trigger">Reference</button>' : ''}
          </div>
        </div>

        <!-- Centered Bluebook Question Stage -->
        <div class="bb-stage" id="bb-stage">
          <div class="bb-stage-inner">
            <!-- Bluebook Question Number & Mark-for-Review Ribbon -->
            <div class="bb-q-ribbon">
              <div class="bb-q-ribbon-left">
                <span class="bb-qnum">${qIdx + 1}</span>
                <button class="bb-flag-btn ${isMarked ? 'flagged' : ''}" id="bb-flag-btn">
                  <span>${isMarked ? '⚑' : '⚐'}</span>
                  <span>${isMarked ? 'Marked for Review' : 'Mark for Review'}</span>
                </button>
                <span class="badge ${q.difficulty !== 'Medium' ? 'badge-both' : 'badge-neutral'}">${q.difficulty}</span>
                ${isSolved ? '<span class="badge badge-desmos">✓ Solved</span>' : ''}
              </div>

              ${q.type === 'mcq' ? `
                <button class="bb-elim-toggle ${elimMode ? 'active' : ''}" id="bb-elim-toggle" title="Toggle option eliminator">
                  <span style="text-decoration:line-through;">ABC</span>
                </button>
              ` : '<span class="badge badge-neutral">Student-Produced Response</span>'}
            </div>

            <div class="question-stem">${q.stem}</div>

            ${q.type === 'mcq' ? `
              <div class="choices-list">
                ${q.choices.map((c) => {
                  const isElim = elimSet.has(c.key);
                  let cls = 'choice-btn';
                  if (selectedChoice === c.key) cls += ' selected';
                  if (answerChecked) {
                    if (c.key === q.correctChoice) cls += ' is-correct';
                    else if (selectedChoice === c.key && c.key !== q.correctChoice) cls += ' is-wrong';
                  }
                  return `
                    <div class="bb-choice-row ${isElim ? 'eliminated' : ''}">
                      <button class="${cls}" data-choice="${c.key}">
                        <span class="choice-letter">${c.key}</span>
                        <span>${c.text}</span>
                      </button>
                      ${elimMode ? `
                        <button class="bb-strike-btn" data-elim="${c.key}" title="${isElim ? 'Undo eliminate' : 'Eliminate choice ' + c.key}">
                          ${isElim ? '↺' : '✕'}
                        </button>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            ` : `
              <div class="bb-frq-box">
                <div class="qc-input-row">
                  <input type="text" class="text-input" id="frq-input" value="${frqDraft.replace(/"/g, '&quot;')}" placeholder="Enter answer (e.g. 16 or 7/25)" autocomplete="off" />
                </div>
                <div class="bb-frq-preview" id="bb-frq-preview">Answer Preview: <strong>${frqDraft || '—'}</strong></div>
              </div>
            `}

            <div class="action-row">
              <button class="btn btn-primary" id="btn-check-q">Check Answer</button>
              <button class="btn btn-secondary" id="btn-toggle-sol">${showSolution ? 'Hide Walkthrough' : (isGrammar ? 'Grammar Rule Walkthrough' : 'Desmos Walkthrough')}</button>
              ${hasDesmos ? '<button class="btn btn-secondary" id="btn-load-q-desmos">Load Solution into Desmos</button>' : ''}
            </div>

            <div id="q-feedback">
              ${answerChecked ? `
                <div class="feedback-banner ${answerWasCorrect ? 'correct' : 'wrong'}">
                  ${answerWasCorrect
                    ? '<strong>Correct!</strong> Check the walkthrough below to review the rule.'
                    : `<strong>Not quite.</strong> Correct answer: <code>${q.type === 'mcq' ? q.correctChoice : q.acceptedAnswers[0]}</code>. Check the walkthrough below.`}
                </div>
              ` : ''}
            </div>

            ${showSolution ? `
              <div class="solution-panel">
                <div class="card-meta">
                  ${methodBadgeHtml(q.method, q.methodLabel)}
                  <span class="badge badge-neutral">Answer: ${q.type === 'mcq' ? q.correctChoice : q.acceptedAnswers[0]}</span>
                </div>

                <div class="section-label">${isGrammar ? 'Grammar Rule Breakdown' : 'Desmos Step-by-Step'}</div>
                <ol class="steps-list">
                  ${q.desmosSteps.map((s, i) => `
                    <li class="step-item">
                      <span class="step-num">${i + 1}</span>
                      <div class="step-body">${s}</div>
                    </li>
                  `).join('')}
                </ol>

                <div class="callout callout-tip"><strong>${isGrammar ? 'Quick Rule:' : 'By-Hand Backup:'}</strong> ${q.byHand}</div>
                <div class="callout callout-warn"><strong>SAT Trap to Watch:</strong> ${q.trap}</div>
              </div>
            ` : ''}
          </div>
        </div>

        <!-- Sticky Bottom Bluebook Footer -->
        <div class="bb-footer">
          <span class="bb-footer-name">${isReading ? 'SAT Reading Practice' : 'SAT Math Practice'}</span>

          <button class="bb-nav-trigger" id="bb-nav-trigger" aria-expanded="${navPopoverOpen}">
            <span>Question ${qIdx + 1} of ${filtered.length}</span>
            <span>${navPopoverOpen ? '⌄' : '⌃'}</span>
          </button>

          <div class="bb-footer-actions">
            <button class="bb-pill-btn secondary" id="q-prev" ${qIdx === 0 ? 'disabled' : ''}>Back</button>
            <button class="bb-pill-btn primary" id="q-next" ${qIdx === filtered.length - 1 ? 'disabled' : ''}>Next</button>
          </div>

          ${navPopoverOpen ? `
            <div class="bb-nav-popover" id="bb-nav-popover" role="dialog" aria-label="Question navigator">
              <div class="bb-nav-pop-head">
                <span>${isReading ? 'Reading & Writing Questions' : 'Section 2, Module 2: Math Questions'}</span>
                <button class="bb-tiny-btn" id="bb-nav-close">✕</button>
              </div>
              <div class="bb-nav-legend">
                <span>● Current</span>
                <span>■ Solved</span>
                <span>⚑ Marked for Review</span>
              </div>
              <div class="bb-nav-grid">
                ${filtered.map((item, idx) => {
                  const isCurr = item.id === q.id;
                  const isDone = state.solvedQuestions.includes(item.id);
                  const isFlag = state.markedQuestions.includes(item.id);
                  return `
                    <button class="bb-nav-cell ${isCurr ? 'current' : ''} ${isDone ? 'solved' : ''}" data-qid="${item.id}">
                      ${idx + 1}
                      ${isFlag ? '<span class="bb-nav-flag-dot" title="Marked for Review"></span>' : ''}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    // Topic dropdown (Math only)
    const topicSelect = document.getElementById('bb-topic-select');
    if (topicSelect) {
      topicSelect.addEventListener('change', (e) => {
        state.practiceTopic = e.target.value;
        navPopoverOpen = false;
        resetQuestionUi();
        renderPractice(section);
      });
    }

    // Timer controls
    document.getElementById('bb-timer-start').addEventListener('click', toggleTimer);
    document.getElementById('bb-timer-reset').addEventListener('click', resetTimer);
    document.getElementById('bb-timer-hide').addEventListener('click', () => {
      timerHidden = !timerHidden;
      syncTimerDisplay();
      document.getElementById('bb-timer-hide').textContent = timerHidden ? 'Show' : 'Hide';
    });

    const refTrigger = document.getElementById('bb-ref-trigger');
    if (refTrigger) refTrigger.addEventListener('click', openRefModal);

    // Mark for Review flag
    document.getElementById('bb-flag-btn').addEventListener('click', () => {
      if (state.markedQuestions.includes(q.id)) {
        state.markedQuestions = state.markedQuestions.filter((id) => id !== q.id);
      } else {
        state.markedQuestions.push(q.id);
      }
      saveState();
      renderPractice(section);
    });

    // Option Eliminator toggle & per-choice strikethrough
    const elimToggleBtn = document.getElementById('bb-elim-toggle');
    if (elimToggleBtn) {
      elimToggleBtn.addEventListener('click', () => {
        elimMode = !elimMode;
        renderPractice(section);
      });
    }

    viewRoot.querySelectorAll('[data-elim]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!eliminatedMap[q.id]) eliminatedMap[q.id] = new Set();
        const key = btn.dataset.elim;
        if (eliminatedMap[q.id].has(key)) eliminatedMap[q.id].delete(key);
        else eliminatedMap[q.id].add(key);
        renderPractice(section);
      });
    });

    // MCQ selection
    viewRoot.querySelectorAll('.choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedChoice = btn.dataset.choice;
        answerChecked = false;
        renderPractice(section);
      });
    });

    // Live FRQ Answer Preview
    const frqInput = document.getElementById('frq-input');
    if (frqInput) {
      frqInput.addEventListener('input', (e) => {
        frqDraft = e.target.value;
        const prev = document.getElementById('bb-frq-preview');
        if (prev) prev.innerHTML = `Answer Preview: <strong>${frqDraft || '—'}</strong>`;
      });
    }

    // Check answer
    const doCheck = () => {
      if (q.type === 'mcq') {
        if (!selectedChoice) {
          showToast('Pick an answer choice first!');
          return;
        }
        answerWasCorrect = selectedChoice === q.correctChoice;
      } else {
        const val = frqInput ? frqInput.value : frqDraft;
        frqDraft = val;
        if (!val.trim()) {
          showToast('Type an answer first!');
          return;
        }
        answerWasCorrect = checkFreeResponse(val, q.acceptedAnswers);
      }
      answerChecked = true;
      showSolution = true;
      if (answerWasCorrect && !state.solvedQuestions.includes(q.id)) {
        state.solvedQuestions.push(q.id);
        saveState();
        updateProgressPills();
      }
      renderPractice(section);
    };

    document.getElementById('btn-check-q').addEventListener('click', doCheck);
    if (frqInput) {
      frqInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') doCheck();
      });
    }

    document.getElementById('btn-toggle-sol').addEventListener('click', () => {
      showSolution = !showSolution;
      renderPractice(section);
    });

    const loadQBtn = document.getElementById('btn-load-q-desmos');
    if (loadQBtn) {
      loadQBtn.addEventListener('click', () => {
        loadIntoDesmos(q.desmosExpressions, `Q${qIdx + 1} Solution`);
      });
    }

    // Bottom Navigator Popover
    document.getElementById('bb-nav-trigger').addEventListener('click', () => {
      navPopoverOpen = !navPopoverOpen;
      renderPractice(section);
    });

    const navClose = document.getElementById('bb-nav-close');
    if (navClose) {
      navClose.addEventListener('click', () => {
        navPopoverOpen = false;
        renderPractice(section);
      });
    }

    viewRoot.querySelectorAll('[data-qid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (isReading) state.readingQuestionId = btn.dataset.qid;
        else state.mathQuestionId = btn.dataset.qid;
        navPopoverOpen = false;
        resetQuestionUi();
        renderPractice(section);
      });
    });

    document.getElementById('q-prev').addEventListener('click', () => {
      if (qIdx > 0) {
        const prevId = filtered[qIdx - 1].id;
        if (isReading) state.readingQuestionId = prevId;
        else state.mathQuestionId = prevId;
        navPopoverOpen = false;
        resetQuestionUi();
        renderPractice(section);
      }
    });

    document.getElementById('q-next').addEventListener('click', () => {
      if (qIdx < filtered.length - 1) {
        const nextId = filtered[qIdx + 1].id;
        if (isReading) state.readingQuestionId = nextId;
        else state.mathQuestionId = nextId;
        navPopoverOpen = false;
        resetQuestionUi();
        renderPractice(section);
      }
    });

    renderMath(viewRoot);
  }

  function resetQuestionUi() {
    selectedChoice = null;
    frqDraft = '';
    answerChecked = false;
    answerWasCorrect = false;
    showSolution = false;
  }

  /* ---------- View 3: Advanced Geometry Lab ---------- */
  function renderGeometry() {
    const modules = window.SAT_GEO_MODULES;
    const mod = modules.find((m) => m.id === state.geoId) || modules[0];
    if (state.geoStep >= mod.steps.length) state.geoStep = 0;

    viewRoot.innerHTML = `
      <div class="page-header">
        <h1>Advanced Geometry Lab</h1>
        <p>Desmos can't draw triangles or circle tangents for you — master the 5 visual blueprints behind almost every Hard Module 2 geometry problem, then crunch the final numbers in Desmos.</p>
      </div>

      <div class="unit-tabs" style="margin-bottom:16px;">
        ${modules.map((m, i) => `
          <button class="unit-pill ${m.id === mod.id ? 'active' : ''}" data-geoid="${m.id}">${i + 1}. ${m.title}</button>
        `).join('')}
      </div>

      <article class="card">
        <div class="card-meta">
          <span class="badge badge-hand">Visual Blueprint</span>
          <span class="badge badge-neutral">Hard Module 2</span>
        </div>

        <h2 class="lesson-heading">${mod.title}</h2>
        <p class="lesson-summary">${mod.subtitle}</p>

        <div class="geo-svg-stage">
          <div class="geo-step-controls">
            ${mod.steps.map((st, idx) => `
              <button class="btn btn-sm ${idx === state.geoStep ? 'btn-primary' : 'btn-secondary'}" data-geostep="${idx}">${st.label}</button>
            `).join('')}
          </div>
          <div class="geo-svg-wrap">${mod.renderSvg(state.geoStep)}</div>
          <div class="geo-caption">${mod.steps[state.geoStep].caption}</div>
        </div>

        <div class="section-label">Rules to Lock In</div>
        <div class="rule-grid">
          ${mod.rules.map((r) => `
            <div class="rule-tile">
              <h4>${r.title}</h4>
              <div>${r.body}</div>
            </div>
          `).join('')}
        </div>

        <div class="lesson-nav-footer">
          <button class="btn btn-secondary" id="btn-geo-practice">Practice Hard Geometry Questions →</button>
        </div>
      </article>
    `;

    viewRoot.querySelectorAll('[data-geoid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.geoId = btn.dataset.geoid;
        state.geoStep = 0;
        renderGeometry();
      });
    });

    viewRoot.querySelectorAll('[data-geostep]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.geoStep = Number(btn.dataset.geostep);
        renderGeometry();
      });
    });

    document.getElementById('btn-geo-practice').addEventListener('click', () => {
      state.practiceTopic = 'geometry';
      state.mathQuestionId = 'q20';
      resetQuestionUi();
      switchTab('math-practice');
    });

    renderMath(viewRoot);
  }

  /* ---------- View 4: Quick Cheat Sheet ---------- */
  function renderCheatSheet() {
    viewRoot.innerHTML = `
      <div class="page-header">
        <h1>Test-Day SAT Desmos Cheat Sheet</h1>
        <p>Everything you need on one scannable page right before Saturday morning.</p>
      </div>

      <div class="cheat-grid">
        <section class="cheat-card">
          <h3>Regression (~) Templates</h3>
          <ul class="cheat-list">
            <li><strong>Linear:</strong> <code>y1 ~ mx1 + b</code></li>
            <li><strong>Quadratic:</strong> <code>y1 ~ ax1^2 + bx1 + c</code></li>
            <li><strong>Exponential:</strong> <code>y1 ~ ab^x1</code></li>
            <li><strong>Hidden linear in fraction:</strong> <code>y1 ~ (mx1 + b)/(x1 + 3)</code></li>
            <li><strong>Solve constants (all x):</strong> <code>x1 = [2, 3, 5, 7]</code> then <code>LHS ~ RHS</code></li>
            <li><strong>2-point quadratic (a &gt; 1):</strong> set <code>a = 2</code>, then <code>y1 ~ ax1^2 + bx1 + c</code></li>
          </ul>
        </section>

        <section class="cheat-card">
          <h3>The 7 Desmos Gotchas</h3>
          <ul class="cheat-list">
            <li><strong>Never use <code>r</code></strong> as a slider (polar circle!). Use <code>a</code>, <code>b</code>, or <code>k</code>.</li>
            <li><strong>Press <kbd>→</kbd></strong> to exit fractions, exponents, and square roots.</li>
            <li><strong>Check DEG vs RAD</strong> before every trig question.</li>
            <li><strong>Swap unknowns to <code>x</code></strong> (replace <code>t</code>, <code>w</code>, <code>n</code> with <code>x</code>).</li>
            <li><strong>Set slider Step = 1</strong> for integer questions.</li>
            <li><strong>Never plug in 0 or 1</strong> when testing equivalent expressions (use <code>2, 3, 5</code>).</li>
            <li><strong>Percents:</strong> "What percent of b is a?" = <code>(a / b) * 100</code>.</li>
          </ul>
        </section>

        <section class="cheat-card">
          <h3>Fast Keyboard Shortcuts</h3>
          <ul class="cheat-list">
            <li><strong>Table:</strong> <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>T</kbd> (or click <code>+</code> → Table)</li>
            <li><strong>Regression tilde:</strong> <kbd>Shift</kbd>+<kbd>\`</kbd> → <code>~</code></li>
            <li><strong>Square root:</strong> type <code>sqrt</code></li>
            <li><strong>Pi (π):</strong> type <code>pi</code></li>
            <li><strong>Inequalities:</strong> type <code>&lt;=</code> or <code>&gt;=</code></li>
            <li><strong>Stats lists:</strong> <code>L = [1, 2, u]</code> → <code>mean(L)</code>, <code>median(L)</code>, <code>stdev(L)</code></li>
          </ul>
        </section>

        <section class="cheat-card">
          <h3>When By Hand Is Faster</h3>
          <ul class="cheat-list">
            <li><strong>Adding rational fractions:</strong> Factor the larger denominator first.</li>
            <li><strong>Similar triangles / bowties:</strong> Match sides by opposite angles first, then compute in Desmos.</li>
            <li><strong>Inscribed shapes:</strong> Square diagonal = <code>s√2</code>; 30–60–90 rectangle = <code>s, s√3, 2s</code>.</li>
            <li><strong>Circle tangents:</strong> Equal tangents from outside point + radius ⊥ tangent = 90° right triangle.</li>
            <li><strong>3D scaling by k:</strong> Area × <code>k²</code>, Volume × <code>k³</code>.</li>
          </ul>
        </section>

        <section class="cheat-card">
          <h3>SAT Grammar Rules (All 7)</h3>
          <ul class="cheat-list">
            <li><strong>IC + IC:</strong> only <code>.</code>, <code>;</code>, <code>, FANBOYS</code>, or <code>:</code>. Never <code>, however,</code> (use <code>; however,</code>).</li>
            <li><strong>Nonessential:</strong> match <code>, ... ,</code> or <code>— ... —</code>. Title + Name = <strong>no commas</strong>.</li>
            <li><strong>Colons:</strong> full sentence BEFORE <code>:</code>. Never after <code>such as</code> or prepositions.</li>
            <li><strong>Subject–Verb:</strong> cross out prepositional phrases; use the 3-to-1 singular/plural split.</li>
            <li><strong>Verb Form:</strong> every clause needs a finite verb (not solo <code>-ing</code> or <code>to + verb</code>).</li>
            <li><strong>Modifiers:</strong> opening phrase + comma → exact subject MUST come right after!</li>
            <li><strong>Apostrophes:</strong> <code>its</code> = possessive, <code>it's</code> = it is; plural <code>s'</code> before noun, none before verb.</li>
          </ul>
        </section>
      </div>
    `;
    renderMath(viewRoot);
  }

  /* ---------- Master Render ---------- */
  function renderView() {
    updateProgressPills();
    syncCalcVisibility();
    const isPracticeTab = state.tab === 'math-practice' || state.tab === 'reading-practice';
    contentPaneEl.classList.toggle('bb-mode', isPracticeTab);
    if (state.tab === 'math-course') renderCourse('math');
    else if (state.tab === 'reading-course') renderCourse('reading');
    else if (state.tab === 'math-practice') renderPractice('math');
    else if (state.tab === 'reading-practice') renderPractice('reading');
    else if (state.tab === 'geometry') renderGeometry();
    else renderCheatSheet();
  }

  /* ---------- Boot ---------- */
  applyTheme(state.theme);
  initDesmos();
  renderView();
  window.addEventListener('load', () => renderMath(viewRoot));
})();
