/* ==========================================================================
   SAT Desmos — Interactive Application Controller
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Persistent State ---------- */
  const STORAGE_KEY = 'sat_desmos_state_v1';
  const defaultState = {
    theme: 'light',
    tab: 'course',
    unitId: 'u1',
    lessonId: 'l1',
    practiceTopic: 'all',
    questionId: 'q1',
    geoId: 'g1',
    geoStep: 0,
    completedLessons: [],
    solvedQuestions: []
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
        solvedQuestions: state.solvedQuestions
      }));
    } catch {
      /* ignore storage quota errors */
    }
  }

  const state = loadState();
  // Ephemeral UI state for current question
  let selectedChoice = null;
  let answerChecked = false;
  let answerWasCorrect = false;
  let showSolution = false;
  let calcInstance = null;
  let degreeMode = true;

  /* ---------- DOM References ---------- */
  const viewRoot = document.getElementById('view-root');
  const workspaceEl = document.getElementById('workspace');
  const calcPaneEl = document.getElementById('calc-pane');
  const splitHandleEl = document.getElementById('split-handle');
  const calcBadgeEl = document.getElementById('calc-loaded-badge');
  const degRadBtn = document.getElementById('calc-deg-rad');
  const toastEl = document.getElementById('toast');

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
  document.getElementById('toggle-calc-pane').addEventListener('click', () => {
    const isHidden = workspaceEl.classList.toggle('calc-hidden');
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

  function updateProgressPills() {
    document.getElementById('course-progress-pill').textContent =
      `${state.completedLessons.length}/${window.SAT_LESSONS.length}`;
    document.getElementById('practice-progress-pill').textContent =
      `${state.solvedQuestions.length}/${window.SAT_QUESTIONS.length}`;
  }

  /* ---------- Navigation ---------- */
  function switchTab(tab) {
    state.tab = tab;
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
    switchTab('course');
  });

  /* ---------- View 1: Desmos Crash Course ---------- */
  function renderCourse() {
    const lessons = window.SAT_LESSONS;
    const units = window.SAT_UNITS;
    const lesson = lessons.find((l) => l.id === state.lessonId) || lessons[0];
    state.unitId = lesson.unit;
    const unitLessons = lessons.filter((l) => l.unit === state.unitId);
    const currentIndex = lessons.findIndex((l) => l.id === lesson.id);
    const isDone = state.completedLessons.includes(lesson.id);
    const pct = Math.round((state.completedLessons.length / lessons.length) * 100);

    viewRoot.innerHTML = `
      <div class="course-shell">
        <div class="page-header">
          <h1>SAT Desmos Crash Course</h1>
          <p>Master every high-leverage Desmos move on the Digital SAT — free forever, with a live calculator right beside every lesson.</p>
          <div class="progress-strip">
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <span class="progress-label">${state.completedLessons.length} of ${lessons.length} mastered (${pct}%)</span>
          </div>
        </div>

        <div class="unit-tabs" role="tablist" aria-label="Course units">
          ${units.map((u) => `
            <button class="unit-pill ${u.id === state.unitId ? 'active' : ''}" data-unit="${u.id}">${u.label}</button>
          `).join('')}
        </div>

        <div class="lesson-list-strip">
          ${unitLessons.map((l) => {
            const done = state.completedLessons.includes(l.id);
            return `
              <button class="lesson-chip ${l.id === lesson.id ? 'active' : ''} ${done ? 'done' : ''}" data-lesson="${l.id}">
                <span class="lesson-chip-num">${done ? '✓' : l.num}</span>
                <span class="lesson-chip-title">${l.title}</span>
              </button>
            `;
          }).join('')}
        </div>

        <article class="card">
          <div class="card-meta">
            <span class="badge badge-neutral">Lesson ${lesson.num} of ${lessons.length}</span>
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

          <div class="section-label">Step-by-Step Desmos Move</div>
          <ol class="steps-list">
            ${lesson.steps.map((s, idx) => `
              <li class="step-item">
                <span class="step-num">${idx + 1}</span>
                <div class="step-body">${s}</div>
              </li>
            `).join('')}
          </ol>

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

          <div class="callout callout-warn">${lesson.trap}</div>

          <div class="quick-check">
            <div class="section-label" style="margin-top:0;">Quick Check (Try It in Desmos!)</div>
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
              ${currentIndex < lessons.length - 1 ? 'Next Lesson →' : 'Go to Practice Arena →'}
            </button>
          </div>
        </article>
      </div>
    `;

    // Bind unit switches
    viewRoot.querySelectorAll('.unit-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.unitId = btn.dataset.unit;
        const firstInUnit = lessons.find((l) => l.unit === state.unitId);
        if (firstInUnit) state.lessonId = firstInUnit.id;
        renderCourse();
      });
    });

    // Bind lesson chips
    viewRoot.querySelectorAll('.lesson-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lessonId = btn.dataset.lesson;
        renderCourse();
      });
    });

    // Load into Desmos
    document.getElementById('btn-load-lesson-desmos').addEventListener('click', () => {
      loadIntoDesmos(lesson.desmosExpressions, `Lesson ${lesson.num}`);
    });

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
      renderCourse();
    });

    document.getElementById('lesson-prev').addEventListener('click', () => {
      if (currentIndex > 0) {
        state.lessonId = lessons[currentIndex - 1].id;
        renderCourse();
        document.getElementById('content-pane').scrollTop = 0;
      }
    });

    document.getElementById('lesson-next').addEventListener('click', () => {
      if (currentIndex < lessons.length - 1) {
        state.lessonId = lessons[currentIndex + 1].id;
        renderCourse();
        document.getElementById('content-pane').scrollTop = 0;
      } else {
        switchTab('practice');
      }
    });

    renderMath(viewRoot);
  }

  /* ---------- View 2: Practice Arena ---------- */
  function renderPractice() {
    const topics = window.SAT_QUESTION_TOPICS;
    const filtered = state.practiceTopic === 'all'
      ? window.SAT_QUESTIONS
      : window.SAT_QUESTIONS.filter((q) => q.topic === state.practiceTopic);

    let q = filtered.find((item) => item.id === state.questionId);
    if (!q) {
      q = filtered[0];
      state.questionId = q.id;
      resetQuestionUi();
    }
    const qIdx = filtered.findIndex((item) => item.id === q.id);
    const isSolved = state.solvedQuestions.includes(q.id);

    viewRoot.innerHTML = `
      <div class="page-header">
        <h1>SAT Math Practice Arena</h1>
        <p>Solve each question using the live Desmos calculator on the right, check your answer, then load the exact Desmos walkthrough to compare.</p>
      </div>

      <div class="filter-bar">
        <div class="filter-group">
          ${topics.map((t) => `
            <button class="unit-pill ${t.id === state.practiceTopic ? 'active' : ''}" data-topic="${t.id}">${t.label}</button>
          `).join('')}
        </div>
      </div>

      <div class="q-grid-strip" aria-label="Question selector">
        ${filtered.map((item, idx) => `
          <button class="q-dot ${item.id === q.id ? 'active' : ''} ${state.solvedQuestions.includes(item.id) ? 'solved' : ''}" data-qid="${item.id}" title="Question ${idx + 1}">
            ${idx + 1}
          </button>
        `).join('')}
      </div>

      <article class="card">
        <div class="card-meta">
          <span class="badge badge-neutral">Question ${qIdx + 1} of ${filtered.length}</span>
          <span class="badge ${q.difficulty !== 'Medium' ? 'badge-both' : 'badge-neutral'}">${q.difficulty}</span>
          <span class="badge badge-neutral">${q.type === 'frq' ? 'Free Response' : 'Multiple Choice'}</span>
          ${isSolved ? '<span class="badge badge-desmos">✓ Solved</span>' : ''}
        </div>

        <div class="question-stem">${q.stem}</div>

        ${q.type === 'mcq' ? `
          <div class="choices-list">
            ${q.choices.map((c) => {
              let cls = 'choice-btn';
              if (selectedChoice === c.key) cls += ' selected';
              if (answerChecked) {
                if (c.key === q.correctChoice) cls += ' is-correct';
                else if (selectedChoice === c.key && c.key !== q.correctChoice) cls += ' is-wrong';
              }
              return `
                <button class="${cls}" data-choice="${c.key}">
                  <span class="choice-letter">${c.key}</span>
                  <span>${c.text}</span>
                </button>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="qc-input-row" style="margin-bottom:14px;">
            <input type="text" class="text-input" id="frq-input" placeholder="Type answer (e.g. 16 or 7/25)" autocomplete="off" />
          </div>
        `}

        <div class="action-row">
          <button class="btn btn-primary" id="btn-check-q">Check Answer</button>
          <button class="btn btn-secondary" id="btn-toggle-sol">${showSolution ? 'Hide Walkthrough' : 'Show Desmos Walkthrough'}</button>
          <button class="btn btn-secondary" id="btn-load-q-desmos">Load Solution into Desmos</button>
        </div>

        <div id="q-feedback">
          ${answerChecked ? `
            <div class="feedback-banner ${answerWasCorrect ? 'correct' : 'wrong'}">
              ${answerWasCorrect
                ? '<strong>Spot on!</strong> Nice work — check the walkthrough below if you want to compare the fastest Desmos setup.'
                : `<strong>Not quite.</strong> Correct answer: <code>${q.type === 'mcq' ? q.correctChoice : q.acceptedAnswers[0]}</code>. Open the walkthrough below to see the exact Desmos shortcut.`}
            </div>
          ` : ''}
        </div>

        ${showSolution ? `
          <div class="solution-panel">
            <div class="card-meta">
              ${methodBadgeHtml(q.method, q.methodLabel)}
              <span class="badge badge-neutral">Answer: ${q.type === 'mcq' ? q.correctChoice : q.acceptedAnswers[0]}</span>
            </div>

            <div class="section-label">Desmos Step-by-Step</div>
            <ol class="steps-list">
              ${q.desmosSteps.map((s, i) => `
                <li class="step-item">
                  <span class="step-num">${i + 1}</span>
                  <div class="step-body">${s}</div>
                </li>
              `).join('')}
            </ol>

            <div class="callout callout-tip"><strong>By-Hand Backup:</strong> ${q.byHand}</div>
            <div class="callout callout-warn"><strong>SAT Trap to Watch:</strong> ${q.trap}</div>
          </div>
        ` : ''}

        <div class="lesson-nav-footer">
          <button class="btn btn-secondary" id="q-prev" ${qIdx === 0 ? 'disabled' : ''}>← Previous</button>
          <button class="btn btn-primary" id="q-next" ${qIdx === filtered.length - 1 ? 'disabled' : ''}>Next Question →</button>
        </div>
      </article>
    `;

    // Topic filters
    viewRoot.querySelectorAll('[data-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.practiceTopic = btn.dataset.topic;
        resetQuestionUi();
        renderPractice();
      });
    });

    // Question dots
    viewRoot.querySelectorAll('[data-qid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.questionId = btn.dataset.qid;
        resetQuestionUi();
        renderPractice();
      });
    });

    // MCQ selection
    viewRoot.querySelectorAll('.choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedChoice = btn.dataset.choice;
        answerChecked = false;
        renderPractice();
      });
    });

    // Check answer
    const doCheck = () => {
      if (q.type === 'mcq') {
        if (!selectedChoice) {
          showToast('Pick an answer choice first!');
          return;
        }
        answerWasCorrect = selectedChoice === q.correctChoice;
      } else {
        const val = document.getElementById('frq-input').value;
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
      renderPractice();
    };

    document.getElementById('btn-check-q').addEventListener('click', doCheck);
    const frqInput = document.getElementById('frq-input');
    if (frqInput) {
      frqInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') doCheck();
      });
    }

    document.getElementById('btn-toggle-sol').addEventListener('click', () => {
      showSolution = !showSolution;
      renderPractice();
    });

    document.getElementById('btn-load-q-desmos').addEventListener('click', () => {
      loadIntoDesmos(q.desmosExpressions, `Q${qIdx + 1} Solution`);
    });

    document.getElementById('q-prev').addEventListener('click', () => {
      if (qIdx > 0) {
        state.questionId = filtered[qIdx - 1].id;
        resetQuestionUi();
        renderPractice();
      }
    });

    document.getElementById('q-next').addEventListener('click', () => {
      if (qIdx < filtered.length - 1) {
        state.questionId = filtered[qIdx + 1].id;
        resetQuestionUi();
        renderPractice();
      }
    });

    renderMath(viewRoot);
  }

  function resetQuestionUi() {
    selectedChoice = null;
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
      state.questionId = 'q20';
      resetQuestionUi();
      switchTab('practice');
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
      </div>
    `;
    renderMath(viewRoot);
  }

  /* ---------- Master Render ---------- */
  function renderView() {
    updateProgressPills();
    if (state.tab === 'course') renderCourse();
    else if (state.tab === 'practice') renderPractice();
    else if (state.tab === 'geometry') renderGeometry();
    else renderCheatSheet();
  }

  /* ---------- Boot ---------- */
  applyTheme(state.theme);
  initDesmos();
  renderView();
})();
