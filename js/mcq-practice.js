/* APUSH Unit 5 — Section-by-Section MCQ Practice Controller */
/* Shares localStorage state (`apush_unit5_state_v1`) with index.html */
(function () {
  "use strict";

  const STORAGE_KEY = "apush_unit5_state_v1";
  const LETTERS = ["A", "B", "C", "D"];
  const esc = window.Unit5Scour ? window.Unit5Scour.escapeHtml : function (s) { return String(s || ""); };

  function defaultState() {
    return {
      theme: "light",
      answers: {},
      expandedExplanations: {},
      alwaysShowExplanation: false,
      activeMcqFilter: "all",
      shuffledOrder: null,
      activeDbqVariety: "all",
      dbqDrafts: {},
      dbqRubric: {},
      openHipp: {},
      importedMcqSets: [],
      importedDbqs: []
    };
  }

  let state = loadState();
  let currentIndex = 0;
  let showingSummary = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw) || {});
    } catch (_e) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_e) {
      // ignore storage errors
    }
  }

  function getAllSets() {
    const base = Array.isArray(window.UNIT5_MCQ_SETS) ? window.UNIT5_MCQ_SETS : [];
    const extra = Array.isArray(state.importedMcqSets) ? state.importedMcqSets : [];
    return base.concat(extra);
  }

  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.textContent = state.theme === "dark" ? "☀" : "☾";
      btn.title = state.theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      btn.setAttribute("aria-label", btn.title);
    }
    saveState();
  }

  function getStats(sets) {
    let total = 0;
    let answered = 0;
    let correct = 0;
    sets.forEach(function (set) {
      (set.questions || []).forEach(function (q) {
        total += 1;
        if (Object.prototype.hasOwnProperty.call(state.answers, q.id)) {
          answered += 1;
          if (state.answers[q.id] === q.correctIndex) correct += 1;
        }
      });
    });
    const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const progressPct = total > 0 ? Math.round((answered / total) * 100) : 0;
    return { total: total, answered: answered, correct: correct, pct: pct, progressPct: progressPct };
  }

  function renderTopStats(sets) {
    const st = getStats(sets);
    const pill = document.getElementById("practice-score-pill");
    if (pill) {
      pill.innerHTML =
        '<span>Score: <strong>' + st.correct + "/" + st.answered + '</strong></span>' +
        '<span class="score-pct">(' + st.pct + '%)</span>';
    }
    const fill = document.getElementById("practice-progress-fill");
    const label = document.getElementById("practice-progress-label");
    if (fill) fill.style.width = st.progressPct + "%";
    if (label) label.textContent = st.answered + " / " + st.total + " answered · " + st.pct + "% accuracy";
  }

  function renderStepper(sets) {
    const nav = document.getElementById("stepper-nav");
    if (!nav) return;

    nav.innerHTML = sets
      .map(function (set, idx) {
        const qs = set.questions || [];
        let ans = 0;
        let corr = 0;
        qs.forEach(function (q) {
          if (Object.prototype.hasOwnProperty.call(state.answers, q.id)) {
            ans += 1;
            if (state.answers[q.id] === q.correctIndex) corr += 1;
          }
        });
        const isCompleted = qs.length > 0 && ans === qs.length;
        const isActive = !showingSummary && idx === currentIndex;
        const cls = "step-pill" + (isActive ? " active" : "") + (isCompleted ? " completed" : "");
        const chartIcon = set.chart ? " 📊" : "";
        const badgeText = isCompleted ? "✓ " + corr + "/" + qs.length : ans + "/" + qs.length;
        const title = set.sectionTitle || set.title;

        return (
          '<button type="button" class="' + cls + '" data-goto-section="' + idx + '"' +
          (isActive ? ' aria-current="step"' : "") + ">" +
          '<span class="step-pill-label">' + (idx + 1) + ". " + esc(title) + chartIcon + "</span>" +
          '<span class="step-badge">' + esc(badgeText) + "</span>" +
          "</button>"
        );
      })
      .join("");
  }

  function renderSourceMeta(meta) {
    if (!meta) return "";
    return (
      '<div class="source-meta-card">' +
      '<div class="source-meta-fields">' +
      '<span class="source-meta-item"><strong>Author / Creator:</strong> ' + esc(meta.author || "Unknown") + "</span>" +
      '<span class="source-meta-item"><strong>Published In:</strong> ' + esc(meta.publication || "Primary Record") + "</span>" +
      '<span class="source-meta-item"><strong>Year:</strong> ' + esc(meta.year || "n.d.") + "</span>" +
      "</div>" +
      (meta.context
        ? '<p class="source-context-line"><strong>Source Context:</strong> ' + esc(meta.context) + "</p>"
        : "") +
      "</div>"
    );
  }

  function buildTableHtml(table) {
    if (!table || !Array.isArray(table.headers) || !Array.isArray(table.rows)) return "";
    const ths = table.headers.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("");
    const trs = table.rows
      .map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; })
      .join("");
    return '<div class="data-table-wrap"><table class="data-table"><thead><tr>' + ths + "</tr></thead><tbody>" + trs + "</tbody></table></div>";
  }

  function buildMcqCardHtml(q, num) {
    const hasAnswered = Object.prototype.hasOwnProperty.call(state.answers, q.id);
    const selectedIdx = hasAnswered ? state.answers[q.id] : null;
    const isCorrect = hasAnswered && selectedIdx === q.correctIndex;
    const isWrong = hasAnswered && !isCorrect;

    const choicesHtml = q.choices
      .map(function (text, idx) {
        let cls = "choice-btn";
        let tag = "";
        if (hasAnswered) {
          if (idx === q.correctIndex) {
            cls += " is-correct";
            tag = '<span class="choice-tag">Correct Answer</span>';
          } else if (idx === selectedIdx && isWrong) {
            cls += " is-wrong";
            tag = '<span class="choice-tag">Your Choice</span>';
          } else {
            cls += " is-muted";
          }
        }
        return (
          '<button type="button" class="' + cls + '" data-mcq-id="' + esc(q.id) + '" data-choice-idx="' + idx + '"' +
          (hasAnswered ? " disabled" : "") + ">" +
          '<span class="choice-letter">' + LETTERS[idx] + "</span>" +
          '<span class="choice-text">' + esc(text) + "</span>" +
          tag +
          "</button>"
        );
      })
      .join("");

    let feedbackHtml = "";
    if (hasAnswered) {
      const showExp = isWrong || state.alwaysShowExplanation || Boolean(state.expandedExplanations[q.id]);
      const bannerClass = isCorrect ? "feedback-banner correct" : "feedback-banner wrong";
      const bannerText = isCorrect
        ? "✓ Correct! You chose (" + LETTERS[selectedIdx] + ")."
        : "✕ Incorrect. You chose (" + LETTERS[selectedIdx] + "); the correct answer is (" + LETTERS[q.correctIndex] + ").";

      const toggleBtn = !isWrong && !state.alwaysShowExplanation
        ? '<button type="button" class="btn btn-ghost btn-sm" data-toggle-exp="' + esc(q.id) + '">' +
          (showExp ? "Hide explanation" : "View explanation") + "</button>"
        : "";
      const retryBtn = '<button type="button" class="btn btn-ghost btn-sm" data-retry-mcq="' + esc(q.id) + '">Retry</button>';

      let expHtml = "";
      if (showExp) {
        const panelClass = isWrong ? "explanation-panel wrong-panel" : "explanation-panel correct-panel";
        const wrongSpecific = isWrong && q.choiceExplanations && q.choiceExplanations[selectedIdx]
          ? '<p class="explanation-item"><span class="exp-why-wrong">Why (' + LETTERS[selectedIdx] + ") is incorrect:</span> " +
            esc(q.choiceExplanations[selectedIdx].replace(/^Incorrect:\s*/i, "")) + "</p>"
          : "";
        const rightSpecific = q.choiceExplanations && q.choiceExplanations[q.correctIndex]
          ? '<p class="explanation-item"><span class="exp-why-right">Why (' + LETTERS[q.correctIndex] + ") is correct:</span> " +
            esc(q.choiceExplanations[q.correctIndex].replace(/^Correct:\s*/i, "")) + "</p>"
          : "";
        const othersList = (q.choiceExplanations || [])
          .map(function (exp, i) {
            if (i === q.correctIndex || (isWrong && i === selectedIdx)) return "";
            return "<li><strong>(" + LETTERS[i] + "):</strong> " + esc(exp.replace(/^(Incorrect|Correct):\s*/i, "")) + "</li>";
          })
          .filter(Boolean)
          .join("");
        const sourceLink = q.source && q.source.url
          ? '<a href="' + esc(q.source.url) + '" target="_blank" rel="noopener noreferrer">' + esc(q.source.name || "Source") + " ↗</a>"
          : '<span>' + esc((q.source && q.source.name) || "APUSH Unit 5 Archive") + "</span>";

        expHtml =
          '<div class="' + panelClass + '">' +
          wrongSpecific +
          rightSpecific +
          '<p class="explanation-item"><strong>Historical Context & Key Takeaway:</strong> ' + esc(q.explanation) + "</p>" +
          (othersList ? '<ul class="exp-other-list">' + othersList + "</ul>" : "") +
          '<div class="source-attribution">' +
          "<span>Topic " + esc(q.topicCode) + " · " + esc(q.topicLabel) + " · Skill: " + esc(q.skill || "Analysis") + "</span>" +
          sourceLink +
          "</div></div>";
      }

      feedbackHtml =
        '<div class="feedback-area">' +
        '<div class="' + bannerClass + '"><span>' + bannerText + '</span><div class="feedback-actions">' +
        toggleBtn + retryBtn + "</div></div>" + expHtml + "</div>";
    }

    return (
      '<article class="mcq-card" id="practice-card-' + esc(q.id) + '">' +
      '<div class="mcq-header">' +
      '<span class="mcq-number">Question ' + num + "</span>" +
      '<div class="mcq-tags">' +
      '<span class="badge">Topic ' + esc(q.topicCode) + "</span>" +
      '<span class="badge badge-amber">' + esc(q.skill || "Analysis") + "</span>" +
      (hasAnswered
        ? isCorrect
          ? '<span class="badge badge-green">Correct</span>'
          : '<span class="badge badge-red">Incorrect</span>'
        : "") +
      "</div></div>" +
      '<p class="mcq-question">' + esc(q.question) + "</p>" +
      '<div class="choices-list">' + choicesHtml + "</div>" +
      feedbackHtml +
      "</article>"
    );
  }

  function renderSummary(sets) {
    const stage = document.getElementById("practice-stage");
    const st = getStats(sets);
    const firstMissedIdx = sets.findIndex(function (s) {
      return (s.questions || []).some(function (q) {
        return Object.prototype.hasOwnProperty.call(state.answers, q.id) && state.answers[q.id] !== q.correctIndex;
      });
    });

    const cardsHtml = sets
      .map(function (s, idx) {
        const qs = s.questions || [];
        let ans = 0;
        let corr = 0;
        qs.forEach(function (q) {
          if (Object.prototype.hasOwnProperty.call(state.answers, q.id)) {
            ans += 1;
            if (state.answers[q.id] === q.correctIndex) corr += 1;
          }
        });
        const spct = ans > 0 ? Math.round((corr / ans) * 100) : 0;
        return (
          '<button type="button" class="summary-section-card" data-goto-section="' + idx + '">' +
          '<div class="mastery-item-head"><span>' + (idx + 1) + ". " + esc(s.sectionTitle || s.title) +
          '</span><span>' + corr + "/" + qs.length + "</span></div>" +
          '<div class="progress-track"><div class="progress-fill" style="width:' + spct + '%;"></div></div>' +
          '<span style="font-size:0.78rem; color:var(--muted);">' + ans + "/" + qs.length + " answered · Click to review</span>" +
          "</button>"
        );
      })
      .join("");

    stage.innerHTML =
      '<div class="summary-view">' +
      '<div class="summary-hero">' +
      '<span class="section-kicker">APUSH Unit 5 Practice Complete</span>' +
      "<h2>Section-by-Section Summary</h2>" +
      '<div class="summary-big-score">' + st.correct + " / " + st.total + " (" + (st.total ? Math.round((st.correct / st.total) * 100) : 0) + "%)</div>" +
      '<p style="margin:0; color:var(--muted);">You answered ' + st.answered + " of " + st.total + " questions (" + st.pct + "% accuracy on answered items).</p>" +
      "</div>" +
      '<div class="summary-grid">' + cardsHtml + "</div>" +
      '<div class="summary-actions">' +
      (firstMissedIdx >= 0
        ? '<button type="button" class="btn btn-secondary" data-goto-section="' + firstMissedIdx + '">Review Missed Sections</button>'
        : "") +
      '<a href="index.html#dbq-section" class="btn btn-primary">Continue to Unit 5 DBQs →</a>' +
      '<a href="index.html" class="btn btn-ghost">Back to Main Hub</a>' +
      "</div></div>";
  }

  function render() {
    const sets = getAllSets();
    if (sets.length === 0) return;

    currentIndex = Math.max(0, Math.min(currentIndex, sets.length - 1));
    renderTopStats(sets);
    renderStepper(sets);

    const footerNav = document.getElementById("practice-footer-nav");
    const prevBtn = document.getElementById("prev-section-btn");
    const nextBtn = document.getElementById("next-section-btn");
    const indicator = document.getElementById("step-indicator");

    if (showingSummary) {
      renderSummary(sets);
      if (footerNav) footerNav.hidden = true;
      return;
    }

    if (footerNav) footerNav.hidden = false;
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) {
      nextBtn.textContent = currentIndex === sets.length - 1 ? "Finish & View Summary →" : "Next Section →";
    }
    if (indicator) indicator.textContent = "Section " + (currentIndex + 1) + " of " + sets.length;

    const set = sets[currentIndex];
    const chartHtml = set.chart && window.Unit5Charts ? window.Unit5Charts.renderChart(set.chart) : "";
    const qsHtml = (set.questions || [])
      .map(function (q, i) { return buildMcqCardHtml(q, i + 1); })
      .join("");

    const stage = document.getElementById("practice-stage");
    stage.innerHTML =
      '<div class="stimulus-set">' +
      '<div class="stimulus-box">' +
      '<div class="stimulus-meta">' +
      '<span class="stimulus-label">' + esc(set.title) + "</span>" +
      '<div class="mcq-tags">' +
      '<span class="badge badge-neutral">' + esc(set.stimulusType || "Stimulus") + "</span>" +
      '<span class="badge">' + esc(set.topicRange || "Unit 5") + "</span>" +
      "</div></div>" +
      renderSourceMeta(set.sourceMeta) +
      chartHtml +
      (set.excerpt ? '<blockquote class="stimulus-excerpt">' + esc(set.excerpt) + "</blockquote>" : "") +
      buildTableHtml(set.table) +
      '<p class="stimulus-citation">— ' + esc(set.citation) + "</p>" +
      "</div>" +
      '<div class="questions-list">' + qsHtml + "</div>" +
      "</div>";
  }

  function bindEvents() {
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    }

    const alwaysExp = document.getElementById("practice-always-exp");
    if (alwaysExp) {
      alwaysExp.checked = Boolean(state.alwaysShowExplanation);
      alwaysExp.addEventListener("change", function () {
        state.alwaysShowExplanation = alwaysExp.checked;
        saveState();
        render();
      });
    }

    const resetBtn = document.getElementById("practice-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (!window.confirm("Reset all your MCQ answers and section progress?")) return;
        state.answers = {};
        state.expandedExplanations = {};
        showingSummary = false;
        currentIndex = 0;
        saveState();
        render();
      });
    }

    const prevBtn = document.getElementById("prev-section-btn");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        if (currentIndex > 0) {
          currentIndex -= 1;
          showingSummary = false;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }

    const nextBtn = document.getElementById("next-section-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        const sets = getAllSets();
        if (currentIndex < sets.length - 1) {
          currentIndex += 1;
          showingSummary = false;
        } else {
          showingSummary = true;
        }
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    document.body.addEventListener("click", function (e) {
      const gotoBtn = e.target.closest("[data-goto-section]");
      if (gotoBtn) {
        currentIndex = parseInt(gotoBtn.getAttribute("data-goto-section"), 10) || 0;
        showingSummary = false;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const choiceBtn = e.target.closest("[data-mcq-id][data-choice-idx]");
      if (choiceBtn && !choiceBtn.disabled) {
        const qId = choiceBtn.getAttribute("data-mcq-id");
        const idx = parseInt(choiceBtn.getAttribute("data-choice-idx"), 10);
        state.answers[qId] = idx;
        saveState();
        render();
        return;
      }

      const toggleBtn = e.target.closest("[data-toggle-exp]");
      if (toggleBtn) {
        const qId = toggleBtn.getAttribute("data-toggle-exp");
        state.expandedExplanations[qId] = !state.expandedExplanations[qId];
        saveState();
        render();
        return;
      }

      const retryBtn = e.target.closest("[data-retry-mcq]");
      if (retryBtn) {
        const qId = retryBtn.getAttribute("data-retry-mcq");
        delete state.answers[qId];
        delete state.expandedExplanations[qId];
        saveState();
        render();
      }
    });
  }

  function init() {
    applyTheme(state.theme);

    const params = new URLSearchParams(window.location.search);
    const reqId = params.get("section");
    if (reqId) {
      const found = getAllSets().findIndex(function (s) { return s.id === reqId; });
      if (found >= 0) currentIndex = found;
    }

    bindEvents();
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
