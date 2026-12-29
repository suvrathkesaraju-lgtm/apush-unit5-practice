/* APUSH Unit 5 (Period 5: 1844–1877) — Interactive App Controller */
(function () {
  "use strict";

  const STORAGE_KEY = "apush_unit5_state_v1";
  const LETTERS = ["A", "B", "C", "D"];
  const DBQ_TOTAL_SECONDS = 60 * 60; // 60 minutes (15m reading + 45m writing)
  const READING_PHASE_SECONDS = 15 * 60;

  const RUBRIC_CRITERIA = [
    { id: "thesis", label: "Thesis / Claim: Historically defensible thesis establishing a line of reasoning.", pts: 1 },
    { id: "context", label: "Contextualization: Broad historical context relevant to the prompt.", pts: 1 },
    { id: "doc_use", label: "Document Evidence (Part 1): Accurately describes content from at least 3 documents.", pts: 1 },
    { id: "doc_arg", label: "Document Evidence (Part 2): Uses at least 4 documents to support an argument.", pts: 1 },
    { id: "outside", label: "Outside Evidence: Uses at least 1 additional specific historical example beyond the docs.", pts: 1 },
    { id: "hipp", label: "Sourcing (HIPP): Explains POV, Purpose, Audience, or Situation for at least 2 documents.", pts: 1 },
    { id: "complexity", label: "Complexity: Nuance, corroboration, qualification, or insightful connections.", pts: 1 }
  ];

  const TOPIC_GROUPS = [
    { slug: "expansion", label: "5.2–5.3 Expansion" },
    { slug: "sectionalism", label: "5.4–5.6 Sectionalism" },
    { slug: "civil-war", label: "5.7–5.9 Civil War" },
    { slug: "reconstruction", label: "5.10–5.11 Reconstruction" }
  ];

  const esc = window.Unit5Scour ? window.Unit5Scour.escapeHtml : function (s) { return String(s || ""); };

  function defaultState() {
    return {
      theme: "light",
      answers: {}, // { [mcqId]: selectedIndex }
      expandedExplanations: {}, // { [mcqId]: boolean } (manual toggle when right)
      alwaysShowExplanation: false,
      activeMcqFilter: "all",
      shuffledOrder: null, // array of set IDs or null
      activeDbqVariety: "all",
      dbqDrafts: {}, // { [dbqId]: string }
      dbqRubric: {}, // { [dbqId]: { [criterionId]: boolean } }
      openHipp: {}, // { [`${dbqId}-${docNum}`]: boolean }
      importedMcqSets: [],
      importedDbqs: []
    };
  }

  let state = loadState();
  let supplementalSources = [];
  let activeTimerIntervals = {}; // { [dbqId]: intervalId }
  let timerSeconds = {}; // { [dbqId]: remainingSeconds }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed || {});
    } catch (_e) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_e) {
      // Storage may be unavailable in private browsing modes
    }
  }

  function getAllMcqSets() {
    const base = Array.isArray(window.UNIT5_MCQ_SETS) ? window.UNIT5_MCQ_SETS : [];
    const extra = Array.isArray(state.importedMcqSets) ? state.importedMcqSets : [];
    return base.concat(extra);
  }

  function getAllQuestionsFlat() {
    const list = [];
    getAllMcqSets().forEach(function (set) {
      (set.questions || []).forEach(function (q) {
        list.push(q);
      });
    });
    return list;
  }

  function getAllDbqs() {
    const base = Array.isArray(window.UNIT5_DBQS) ? window.UNIT5_DBQS : [];
    const extra = Array.isArray(state.importedDbqs) ? state.importedDbqs : [];
    return base.concat(extra);
  }

  /* ===========================
     Theme
     =========================== */
  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute("aria-label", state.theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
      btn.title = state.theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      btn.textContent = state.theme === "dark" ? "☀" : "☾";
    }
    saveState();
  }

  /* ===========================
     MCQ Stats & Hero Counters
     =========================== */
  function updateHeroAndScore() {
    const questions = getAllQuestionsFlat();
    const totalQ = questions.length;
    let answered = 0;
    let correct = 0;

    questions.forEach(function (q) {
      if (Object.prototype.hasOwnProperty.call(state.answers, q.id)) {
        answered += 1;
        if (state.answers[q.id] === q.correctIndex) {
          correct += 1;
        }
      }
    });

    const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const progressPct = totalQ > 0 ? Math.round((answered / totalQ) * 100) : 0;

    const pill = document.getElementById("score-pill");
    if (pill) {
      pill.innerHTML =
        '<span>Score: <strong>' + correct + "/" + answered + '</strong></span>' +
        '<span class="score-pct">(' + pct + '%)</span>';
    }

    const progFill = document.getElementById("mcq-progress-fill");
    const progLabel = document.getElementById("mcq-progress-label");
    if (progFill) progFill.style.width = progressPct + "%";
    if (progLabel) progLabel.textContent = answered + " / " + totalQ + " answered · " + pct + "% accuracy";

    const dbqs = getAllDbqs();
    const totalDocs = dbqs.reduce(function (sum, d) { return sum + (d.documents ? d.documents.length : 0); }, 0);
    const heroMcq = document.getElementById("hero-mcq-count");
    const heroDbq = document.getElementById("hero-dbq-count");
    if (heroMcq) heroMcq.textContent = totalQ + " Stimulus MCQs · Charts & Primary Sources";
    if (heroDbq) heroDbq.textContent = dbqs.length + " DBQ Varieties · " + totalDocs + " Documents";
  }

  function renderSourceMeta(meta, compact) {
    if (!meta) return "";
    const cls = compact ? "source-meta-card compact" : "source-meta-card";
    return (
      '<div class="' + cls + '">' +
      '<div class="source-meta-fields">' +
      (meta.author ? '<span class="source-meta-item"><strong>Author / Creator:</strong> ' + esc(meta.author) + "</span>" : "") +
      (meta.publication ? '<span class="source-meta-item"><strong>Published In:</strong> ' + esc(meta.publication) + "</span>" : "") +
      (meta.year ? '<span class="source-meta-item"><strong>Year:</strong> ' + esc(meta.year) + "</span>" : "") +
      "</div>" +
      (meta.context ? '<p class="source-context-line"><strong>Source Context:</strong> ' + esc(meta.context) + "</p>" : "") +
      "</div>"
    );
  }

  /* ===========================
     MCQ Filters & Rendering
     =========================== */
  function renderMcqFilterChips() {
    const container = document.getElementById("mcq-filter-chips");
    if (!container) return;

    const questions = getAllQuestionsFlat();
    const missedCount = questions.filter(function (q) {
      return Object.prototype.hasOwnProperty.call(state.answers, q.id) && state.answers[q.id] !== q.correctIndex;
    }).length;
    const unansweredCount = questions.filter(function (q) {
      return !Object.prototype.hasOwnProperty.call(state.answers, q.id);
    }).length;

    const visualCount = getAllMcqSets().reduce(function (sum, s) {
      return sum + (s.chart ? (s.questions || []).length : 0);
    }, 0);

    const chips = [
      { slug: "all", label: "All Topics (" + questions.length + ")" },
      { slug: "visual", label: "Visual Charts (" + visualCount + ")" },
      { slug: "expansion", label: "5.2–5.3 Expansion" },
      { slug: "sectionalism", label: "5.4–5.6 Sectionalism" },
      { slug: "civil-war", label: "5.7–5.9 Civil War" },
      { slug: "reconstruction", label: "5.10–5.11 Reconstruction" },
      { slug: "missed", label: "Missed Only (" + missedCount + ")" },
      { slug: "unanswered", label: "Unanswered (" + unansweredCount + ")" }
    ];

    container.innerHTML = chips
      .map(function (c) {
        const cls = state.activeMcqFilter === c.slug ? "chip active" : "chip";
        return '<button type="button" class="' + cls + '" data-mcq-filter="' + esc(c.slug) + '">' + esc(c.label) + "</button>";
      })
      .join("");
  }

  function questionMatchesFilter(q, set) {
    const f = state.activeMcqFilter;
    if (f === "all") return true;
    if (f === "visual") return Boolean(set && set.chart);
    if (f === "missed") {
      return Object.prototype.hasOwnProperty.call(state.answers, q.id) && state.answers[q.id] !== q.correctIndex;
    }
    if (f === "unanswered") {
      return !Object.prototype.hasOwnProperty.call(state.answers, q.id);
    }
    return q.topicGroup === f;
  }

  function buildDataTableHtml(table) {
    if (!table || !Array.isArray(table.headers) || !Array.isArray(table.rows)) return "";
    const ths = table.headers.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("");
    const trs = table.rows
      .map(function (row) {
        return "<tr>" + row.map(function (cell) { return "<td>" + esc(cell) + "</td>"; }).join("") + "</tr>";
      })
      .join("");
    return '<div class="data-table-wrap"><table class="data-table"><thead><tr>' + ths + "</tr></thead><tbody>" + trs + "</tbody></table></div>";
  }

  function buildMcqCardHtml(q, displayNumber) {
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
      const showExp =
        isWrong ||
        state.alwaysShowExplanation ||
        Boolean(state.expandedExplanations[q.id]);

      const bannerClass = isCorrect ? "feedback-banner correct" : "feedback-banner wrong";
      const bannerText = isCorrect
        ? "✓ Correct! You chose (" + LETTERS[selectedIdx] + ")."
        : "✕ Incorrect. You chose (" + LETTERS[selectedIdx] + "); the correct answer is (" + LETTERS[q.correctIndex] + ").";

      const toggleBtnHtml = !isWrong && !state.alwaysShowExplanation
        ? '<button type="button" class="btn btn-ghost btn-sm" data-toggle-exp="' + esc(q.id) + '">' +
          (showExp ? "Hide explanation" : "View explanation") +
          "</button>"
        : "";

      const retryBtnHtml =
        '<button type="button" class="btn btn-ghost btn-sm" data-retry-mcq="' + esc(q.id) + '">Retry</button>';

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
          "</div>" +
          "</div>";
      }

      feedbackHtml =
        '<div class="feedback-area">' +
        '<div class="' + bannerClass + '">' +
        "<span>" + bannerText + "</span>" +
        '<div class="feedback-actions">' + toggleBtnHtml + retryBtnHtml + "</div>" +
        "</div>" +
        expHtml +
        "</div>";
    }

    return (
      '<article class="mcq-card" id="card-' + esc(q.id) + '">' +
      '<div class="mcq-header">' +
      '<span class="mcq-number">Question ' + displayNumber + "</span>" +
      '<div class="mcq-tags">' +
      '<span class="badge">Topic ' + esc(q.topicCode) + "</span>" +
      '<span class="badge badge-amber">' + esc(q.skill || "Analysis") + "</span>" +
      (hasAnswered
        ? isCorrect
          ? '<span class="badge badge-green">Correct</span>'
          : '<span class="badge badge-red">Incorrect</span>'
        : "") +
      "</div>" +
      "</div>" +
      '<p class="mcq-question">' + esc(q.question) + "</p>" +
      '<div class="choices-list">' + choicesHtml + "</div>" +
      feedbackHtml +
      "</article>"
    );
  }

  function renderMcqs() {
    const container = document.getElementById("mcq-sets-container");
    if (!container) return;

    renderMcqFilterChips();
    updateHeroAndScore();

    let sets = getAllMcqSets().slice();
    if (Array.isArray(state.shuffledOrder) && state.shuffledOrder.length > 0) {
      const idxMap = {};
      state.shuffledOrder.forEach(function (id, i) { idxMap[id] = i; });
      sets.sort(function (a, b) {
        const ai = Object.prototype.hasOwnProperty.call(idxMap, a.id) ? idxMap[a.id] : 9999;
        const bi = Object.prototype.hasOwnProperty.call(idxMap, b.id) ? idxMap[b.id] : 9999;
        return ai - bi;
      });
    }

    let globalNum = 0;
    const htmlParts = [];

    sets.forEach(function (set) {
      const matchingQs = (set.questions || []).filter(function (q) { return questionMatchesFilter(q, set); });
      if (matchingQs.length === 0) return;

      const qsHtml = matchingQs
        .map(function (q) {
          globalNum += 1;
          return buildMcqCardHtml(q, globalNum);
        })
        .join("");

      const chartHtml = set.chart && window.Unit5Charts ? window.Unit5Charts.renderChart(set.chart) : "";

      htmlParts.push(
        '<div class="stimulus-set" data-set-id="' + esc(set.id) + '">' +
        '<div class="stimulus-box">' +
        '<div class="stimulus-meta">' +
        '<span class="stimulus-label">' + esc(set.title) + "</span>" +
        '<div class="mcq-tags">' +
        '<span class="badge badge-neutral">' + esc(set.stimulusType || "Stimulus") + "</span>" +
        '<span class="badge">' + esc(set.topicRange || "Unit 5") + "</span>" +
        "</div>" +
        "</div>" +
        renderSourceMeta(set.sourceMeta, false) +
        chartHtml +
        (set.excerpt ? '<blockquote class="stimulus-excerpt">' + esc(set.excerpt) + "</blockquote>" : "") +
        buildDataTableHtml(set.table) +
        '<p class="stimulus-citation">— ' + esc(set.citation) + "</p>" +
        "</div>" +
        '<div class="questions-list">' + qsHtml + "</div>" +
        "</div>"
      );
    });

    if (htmlParts.length === 0) {
      container.innerHTML =
        '<div class="empty-state">' +
        "<p><strong>No questions match this filter right now.</strong></p>" +
        '<button type="button" class="btn btn-secondary btn-sm" id="clear-mcq-filter-btn">Show all questions</button>' +
        "</div>";
      const clearBtn = document.getElementById("clear-mcq-filter-btn");
      if (clearBtn) {
        clearBtn.addEventListener("click", function () {
          state.activeMcqFilter = "all";
          saveState();
          renderMcqs();
        });
      }
    } else {
      container.innerHTML = htmlParts.join("");
    }

    renderMasterySummary();
  }

  function renderMasterySummary() {
    const card = document.getElementById("mastery-card");
    const grid = document.getElementById("mastery-grid");
    if (!card || !grid) return;

    const questions = getAllQuestionsFlat();
    const anyAnswered = questions.some(function (q) {
      return Object.prototype.hasOwnProperty.call(state.answers, q.id);
    });

    if (!anyAnswered) {
      card.hidden = true;
      return;
    }

    card.hidden = false;
    grid.innerHTML = TOPIC_GROUPS.map(function (group) {
      const groupQs = questions.filter(function (q) { return q.topicGroup === group.slug; });
      const ans = groupQs.filter(function (q) { return Object.prototype.hasOwnProperty.call(state.answers, q.id); });
      const corr = ans.filter(function (q) { return state.answers[q.id] === q.correctIndex; });
      const pct = ans.length > 0 ? Math.round((corr.length / ans.length) * 100) : 0;

      return (
        '<div class="mastery-item">' +
        '<div class="mastery-item-head">' +
        "<span>" + esc(group.label) + "</span>" +
        "<span>" + corr.length + "/" + groupQs.length + " (" + pct + "%)</span>" +
        "</div>" +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%;"></div></div>' +
        "</div>"
      );
    }).join("");
  }

  /* ===========================
     DBQ Section Rendering
     =========================== */
  function getUniqueDbqVarieties(dbqs) {
    const seen = {};
    const out = [];
    dbqs.forEach(function (d) {
      const slug = d.varietySlug || String(d.variety || "other").toLowerCase().replace(/[^a-z0-9]+/g, "-");
      if (!seen[slug]) {
        seen[slug] = true;
        out.push({ slug: slug, label: d.variety || "DBQ" });
      }
    });
    return out;
  }

  function renderDbqVarietyChips() {
    const container = document.getElementById("dbq-filter-chips");
    if (!container) return;

    const dbqs = getAllDbqs();
    const varieties = getUniqueDbqVarieties(dbqs);
    const chips = [{ slug: "all", label: "All Varieties (" + dbqs.length + ")" }].concat(varieties);

    container.innerHTML = chips
      .map(function (c) {
        const cls = state.activeDbqVariety === c.slug ? "chip active" : "chip";
        return '<button type="button" class="' + cls + '" data-dbq-filter="' + esc(c.slug) + '">' + esc(c.label) + "</button>";
      })
      .join("");
  }

  function formatTimer(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }

  function getRubricScore(dbqId) {
    const map = state.dbqRubric[dbqId] || {};
    return RUBRIC_CRITERIA.reduce(function (sum, c) {
      return sum + (map[c.id] ? c.pts : 0);
    }, 0);
  }

  function countWords(text) {
    const t = String(text || "").trim();
    if (!t) return 0;
    return t.split(/\s+/).length;
  }

  function renderDbqs() {
    const container = document.getElementById("dbq-list");
    if (!container) return;

    renderDbqVarietyChips();
    updateHeroAndScore();

    const dbqs = getAllDbqs().filter(function (d) {
      if (state.activeDbqVariety === "all") return true;
      const slug = d.varietySlug || String(d.variety || "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
      return slug === state.activeDbqVariety;
    });

    container.innerHTML = dbqs
      .map(function (dbq, idx) {
        const docs = dbq.documents || [];
        const remSec = Object.prototype.hasOwnProperty.call(timerSeconds, dbq.id)
          ? timerSeconds[dbq.id]
          : DBQ_TOTAL_SECONDS;
        const isRunning = Boolean(activeTimerIntervals[dbq.id]);
        const phaseLabel =
          remSec === 0
            ? "Time complete"
            : remSec > DBQ_TOTAL_SECONDS - READING_PHASE_SECONDS
            ? "Suggested: Reading period"
            : "Suggested: Writing period";

        const docsHtml = docs
          .map(function (doc) {
            const hippKey = dbq.id + "-" + doc.num;
            const hippOpen = Boolean(state.openHipp[hippKey]);
            return (
              '<div class="doc-card">' +
              '<div class="doc-head">' +
              '<span class="doc-num">Document ' + esc(doc.num) + " (" + esc(doc.year) + ")</span>" +
              '<span class="doc-type">' + esc(doc.type || "Source") + "</span>" +
              "</div>" +
              '<h5 class="doc-source">' + esc(doc.source) + "</h5>" +
              renderSourceMeta({
                author: doc.author,
                publication: doc.publication,
                year: doc.year,
                context: doc.sourceContext
              }, true) +
              (doc.chart && window.Unit5Charts ? window.Unit5Charts.renderChart(doc.chart) : "") +
              '<p class="doc-excerpt">' + esc(doc.excerpt) + "</p>" +
              '<button type="button" class="hipp-toggle" data-hipp-key="' + esc(hippKey) + '">' +
              (hippOpen ? "Hide HIPP hint" : "HIPP sourcing hint") +
              "</button>" +
              (hippOpen ? '<div class="hipp-box">' + esc(doc.hipp) + "</div>" : "") +
              "</div>"
            );
          })
          .join("");

        const outsideHtml = (dbq.outsideEvidence || [])
          .map(function (item) {
            if (typeof item === "string") {
              return '<div class="evidence-item"><strong>' + esc(item) + "</strong></div>";
            }
            return (
              '<div class="evidence-item"><strong>' +
              esc(item.term) +
              "</strong><span>" +
              esc(item.desc) +
              "</span></div>"
            );
          })
          .join("");

        const draftText = state.dbqDrafts[dbq.id] || "";
        const rubricMap = state.dbqRubric[dbq.id] || {};
        const rubricScore = getRubricScore(dbq.id);

        const rubricHtml = RUBRIC_CRITERIA.map(function (c) {
          const checked = rubricMap[c.id] ? " checked" : "";
          return (
            '<label class="rubric-item">' +
            '<input type="checkbox" data-rubric-dbq="' + esc(dbq.id) + '" data-rubric-id="' + esc(c.id) + '"' + checked + ">" +
            "<span>" + esc(c.label) + "</span>" +
            '<span class="rubric-pts">' + c.pts + " pt</span>" +
            "</label>"
          );
        }).join("");

        return (
          '<article class="dbq-card" id="' + esc(dbq.id) + '">' +
          '<div class="dbq-header">' +
          '<div class="dbq-badges">' +
          '<span class="badge badge-amber">DBQ ' + (idx + 1) + " · " + esc(dbq.variety) + "</span>" +
          '<span class="badge">' + esc(dbq.dateRange) + "</span>" +
          '<span class="badge badge-neutral">' + esc(dbq.topics) + "</span>" +
          '<span class="badge badge-green">' + docs.length + " Documents</span>" +
          "</div>" +
          '<h3 class="dbq-title">' + esc(dbq.title) + "</h3>" +
          '<p class="dbq-source-note">' + esc(dbq.sourceNote) + "</p>" +
          "</div>" +
          '<div class="dbq-body">' +
          '<div class="dbq-prompt-box">' +
          '<span class="dbq-prompt-label">DBQ Prompt</span>' +
          '<p class="dbq-prompt-text">' + esc(dbq.prompt) + "</p>" +
          '<p class="dbq-instructions"><strong>Exam Instructions:</strong> Suggested reading time: 15 minutes · Suggested writing time: 45 minutes. Respond to the prompt with a historically defensible thesis, describe broader historical context, use at least four documents to support your argument, include outside evidence, and analyze sourcing (HIPP) for at least two documents.</p>' +
          "</div>" +
          '<div class="docs-heading"><h4>Primary Source Documents (' + docs.length + ")</h4></div>" +
          '<div class="docs-grid">' + docsHtml + "</div>" +
          '<div class="dbq-accordions">' +
          '<details class="dbq-details">' +
          "<summary>Contextualization Guide</summary>" +
          '<div class="dbq-details-body">' + esc(dbq.contextualization) + "</div>" +
          "</details>" +
          '<details class="dbq-details">' +
          "<summary>Outside Evidence Bank (" + (dbq.outsideEvidence ? dbq.outsideEvidence.length : 0) + " key terms)</summary>" +
          '<div class="dbq-details-body"><div class="evidence-grid">' + outsideHtml + "</div></div>" +
          "</details>" +
          '<details class="dbq-details">' +
          "<summary>Sample High-Scoring Thesis & Line of Reasoning</summary>" +
          '<div class="dbq-details-body"><p class="sample-thesis">' + esc(dbq.sampleThesis) + "</p></div>" +
          "</details>" +
          '<details class="dbq-details">' +
          "<summary>Interactive Practice Workspace (60-Min Timer, Essay Box & 7-Pt Rubric)</summary>" +
          '<div class="dbq-details-body">' +
          '<div class="workspace-top">' +
          '<div class="timer-box">' +
          '<span class="timer-display" id="timer-display-' + esc(dbq.id) + '">' + formatTimer(remSec) + "</span>" +
          '<button type="button" class="btn btn-primary btn-sm" data-timer-toggle="' + esc(dbq.id) + '">' +
          (isRunning ? "Pause" : "Start 60m") +
          "</button>" +
          '<button type="button" class="btn btn-ghost btn-sm" data-timer-reset="' + esc(dbq.id) + '">Reset</button>' +
          '<span class="timer-phase" id="timer-phase-' + esc(dbq.id) + '">' + esc(phaseLabel) + "</span>" +
          "</div>" +
          '<span class="rubric-score" id="rubric-score-' + esc(dbq.id) + '">Self-Score: ' + rubricScore + " / 7 pts</span>" +
          "</div>" +
          '<div class="workspace-grid">' +
          "<div>" +
          '<textarea class="essay-textarea" data-essay-dbq="' + esc(dbq.id) + '" placeholder="Outline your thesis, contextualization, document groupings (Doc 1, Doc 2...), HIPP notes, and outside evidence here. Auto-saves in your browser.">' + esc(draftText) + "</textarea>" +
          '<div class="essay-meta">' +
          '<span id="word-count-' + esc(dbq.id) + '">' + countWords(draftText) + " words</span>" +
          "<span>Auto-saved locally</span>" +
          "</div>" +
          "</div>" +
          '<div class="rubric-list">' + rubricHtml + "</div>" +
          "</div>" +
          "</div>" +
          "</details>" +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  /* ===========================
     Timer Helpers
     =========================== */
  function toggleTimer(dbqId) {
    if (!Object.prototype.hasOwnProperty.call(timerSeconds, dbqId)) {
      timerSeconds[dbqId] = DBQ_TOTAL_SECONDS;
    }

    const btn = document.querySelector('[data-timer-toggle="' + dbqId + '"]');
    if (activeTimerIntervals[dbqId]) {
      clearInterval(activeTimerIntervals[dbqId]);
      delete activeTimerIntervals[dbqId];
      if (btn) btn.textContent = "Resume";
      return;
    }

    if (timerSeconds[dbqId] <= 0) {
      timerSeconds[dbqId] = DBQ_TOTAL_SECONDS;
    }

    if (btn) btn.textContent = "Pause";
    activeTimerIntervals[dbqId] = setInterval(function () {
      timerSeconds[dbqId] = Math.max(0, timerSeconds[dbqId] - 1);
      const disp = document.getElementById("timer-display-" + dbqId);
      const phase = document.getElementById("timer-phase-" + dbqId);
      if (disp) disp.textContent = formatTimer(timerSeconds[dbqId]);
      if (phase) {
        phase.textContent =
          timerSeconds[dbqId] === 0
            ? "Time complete"
            : timerSeconds[dbqId] > DBQ_TOTAL_SECONDS - READING_PHASE_SECONDS
            ? "Suggested: Reading period"
            : "Suggested: Writing period";
      }
      if (timerSeconds[dbqId] <= 0) {
        clearInterval(activeTimerIntervals[dbqId]);
        delete activeTimerIntervals[dbqId];
        const b = document.querySelector('[data-timer-toggle="' + dbqId + '"]');
        if (b) b.textContent = "Restart";
      }
    }, 1000);
  }

  function resetTimer(dbqId) {
    if (activeTimerIntervals[dbqId]) {
      clearInterval(activeTimerIntervals[dbqId]);
      delete activeTimerIntervals[dbqId];
    }
    timerSeconds[dbqId] = DBQ_TOTAL_SECONDS;
    const disp = document.getElementById("timer-display-" + dbqId);
    const phase = document.getElementById("timer-phase-" + dbqId);
    const btn = document.querySelector('[data-timer-toggle="' + dbqId + '"]');
    if (disp) disp.textContent = formatTimer(DBQ_TOTAL_SECONDS);
    if (phase) phase.textContent = "Suggested: Reading period";
    if (btn) btn.textContent = "Start 60m";
  }

  /* ===========================
     Live Web Scourer & Importer
     =========================== */
  function renderScourPresetsAndDirectory() {
    const presetContainer = document.getElementById("scour-presets");
    if (presetContainer && window.Unit5Scour) {
      presetContainer.innerHTML = window.Unit5Scour.PRESET_TOPICS.map(function (topic) {
        return '<button type="button" class="chip" data-scour-topic="' + esc(topic) + '">' + esc(topic) + "</button>";
      }).join("");
    }

    const dirList = document.getElementById("directory-list");
    if (dirList && window.Unit5Scour) {
      dirList.innerHTML = window.Unit5Scour.CURATED_DIRECTORY.map(function (item) {
        return (
          '<li class="directory-item">' +
          '<a href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer">' + esc(item.name) + " ↗</a>" +
          "<span>" + esc(item.desc) + "</span>" +
          "</li>"
        );
      }).join("");
    }
  }

  async function runLiveScour(query) {
    const statusEl = document.getElementById("scour-status");
    const resultsEl = document.getElementById("scour-results");
    if (!statusEl || !resultsEl || !window.Unit5Scour) return;

    const clean = String(query || "").trim();
    if (!clean) return;

    statusEl.textContent = 'Scouring Library of Congress, Wikisource, and Wikipedia for "' + clean + '"...';
    resultsEl.innerHTML = "";

    const data = await window.Unit5Scour.scourWebSources(clean);
    const total = data.loc.length + data.wikisource.length + data.wikipedia.length;
    statusEl.textContent =
      'Found ' + total + ' live resources for "' + data.query + '" (Library of Congress: ' +
      data.loc.length + ", Wikisource: " + data.wikisource.length + ", Wikipedia: " + data.wikipedia.length + ").";

    function renderCol(title, items, err, isLoc) {
      if (err) {
        return (
          '<div class="scour-col"><h4>' + esc(title) + '</h4><p class="scour-item-snippet">Could not reach API right now (' +
          esc(err) + ").</p></div>"
        );
      }
      if (!items.length) {
        return (
          '<div class="scour-col"><h4>' + esc(title) + '</h4><p class="scour-item-snippet">No matches found for this query.</p></div>'
        );
      }
      const listHtml = items
        .map(function (it) {
          const thumb = isLoc && it.image
            ? '<img class="scour-thumb" src="' + esc(it.image) + '" alt="' + esc(it.title) + '" loading="lazy">'
            : "";
          const dateTag = it.date ? " (" + esc(it.date) + ")" : "";
          return (
            '<div class="scour-item">' +
            '<a class="scour-item-title" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer">' +
            esc(it.title) + dateTag + " ↗</a>" +
            thumb +
            (it.snippet ? '<p class="scour-item-snippet">' + esc(it.snippet) + "</p>" : "") +
            "</div>"
          );
        })
        .join("");

      return '<div class="scour-col"><h4>' + esc(title) + '<span class="badge badge-neutral">' + items.length + "</span></h4>" + listHtml + "</div>";
    }

    resultsEl.innerHTML =
      renderCol("Library of Congress", data.loc, data.errors.loc, true) +
      renderCol("Wikisource Texts", data.wikisource, data.errors.wikisource, false) +
      renderCol("Wikipedia Context", data.wikipedia, data.errors.wikipedia, false);
  }

  function renderSupplementalBadge() {
    const el = document.getElementById("supplement-status");
    if (!el) return;
    if (supplementalSources.length > 0) {
      el.textContent = "Loaded " + supplementalSources.length + " pre-scoured web sources from data/scoured-supplement.json.";
    }
  }

  function handleJsonImport() {
    const textarea = document.getElementById("import-json-input");
    const msgEl = document.getElementById("import-status");
    if (!textarea || !msgEl) return;

    const raw = textarea.value.trim();
    if (!raw) {
      msgEl.textContent = "Paste a JSON question pack first.";
      return;
    }

    try {
      const parsed = JSON.parse(raw);
      let addedMcqs = 0;
      let addedDbqs = 0;

      if (Array.isArray(parsed.mcqSets)) {
        state.importedMcqSets = state.importedMcqSets.concat(parsed.mcqSets);
        parsed.mcqSets.forEach(function (s) { addedMcqs += (s.questions || []).length; });
      }
      if (Array.isArray(parsed.mcqs) && parsed.mcqs.length > 0) {
        const wrapper = {
          id: "imported-set-" + Date.now(),
          title: "Imported Custom MCQ Set",
          topicRange: "Unit 5 Custom",
          topicGroup: "sectionalism",
          stimulusType: "Imported Pack",
          excerpt: "Custom questions imported by user or scripts/scour_unit5.py.",
          citation: "Imported JSON",
          questions: parsed.mcqs
        };
        state.importedMcqSets.push(wrapper);
        addedMcqs += parsed.mcqs.length;
      }
      if (Array.isArray(parsed.dbqs) && parsed.dbqs.length > 0) {
        state.importedDbqs = state.importedDbqs.concat(parsed.dbqs);
        addedDbqs += parsed.dbqs.length;
      }

      saveState();
      renderMcqs();
      renderDbqs();
      msgEl.textContent = "Imported " + addedMcqs + " MCQ(s) and " + addedDbqs + " DBQ(s)!";
      textarea.value = "";
    } catch (err) {
      msgEl.textContent = "Invalid JSON: " + err.message;
    }
  }

  /* ===========================
     Event Delegation & Setup
     =========================== */
  function bindEvents() {
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    }

    const alwaysExpToggle = document.getElementById("always-show-exp");
    if (alwaysExpToggle) {
      alwaysExpToggle.checked = Boolean(state.alwaysShowExplanation);
      alwaysExpToggle.addEventListener("change", function () {
        state.alwaysShowExplanation = alwaysExpToggle.checked;
        saveState();
        renderMcqs();
      });
    }

    const shuffleBtn = document.getElementById("shuffle-mcqs-btn");
    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", function () {
        const ids = getAllMcqSets().map(function (s) { return s.id; });
        for (let i = ids.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = ids[i];
          ids[i] = ids[j];
          ids[j] = tmp;
        }
        state.shuffledOrder = ids;
        saveState();
        renderMcqs();
      });
    }

    const resetBtn = document.getElementById("reset-quiz-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (!window.confirm("Reset all your MCQ answers and quiz progress?")) return;
        state.answers = {};
        state.expandedExplanations = {};
        state.shuffledOrder = null;
        saveState();
        renderMcqs();
      });
    }

    // Delegated clicks across the page
    document.body.addEventListener("click", function (e) {
      const target = e.target;

      // MCQ filter chip
      const mcqFilterBtn = target.closest("[data-mcq-filter]");
      if (mcqFilterBtn) {
        state.activeMcqFilter = mcqFilterBtn.getAttribute("data-mcq-filter");
        saveState();
        renderMcqs();
        return;
      }

      // Answer choice clicked — IMMEDIATE grading & auto-explanation on wrong
      const choiceBtn = target.closest("[data-mcq-id][data-choice-idx]");
      if (choiceBtn && !choiceBtn.disabled) {
        const qId = choiceBtn.getAttribute("data-mcq-id");
        const idx = parseInt(choiceBtn.getAttribute("data-choice-idx"), 10);
        state.answers[qId] = idx;
        saveState();
        renderMcqs();
        return;
      }

      // Toggle explanation (for correct answers)
      const toggleExpBtn = target.closest("[data-toggle-exp]");
      if (toggleExpBtn) {
        const qId = toggleExpBtn.getAttribute("data-toggle-exp");
        state.expandedExplanations[qId] = !state.expandedExplanations[qId];
        saveState();
        renderMcqs();
        return;
      }

      // Retry single MCQ
      const retryBtn = target.closest("[data-retry-mcq]");
      if (retryBtn) {
        const qId = retryBtn.getAttribute("data-retry-mcq");
        delete state.answers[qId];
        delete state.expandedExplanations[qId];
        saveState();
        renderMcqs();
        return;
      }

      // DBQ variety filter chip
      const dbqFilterBtn = target.closest("[data-dbq-filter]");
      if (dbqFilterBtn) {
        state.activeDbqVariety = dbqFilterBtn.getAttribute("data-dbq-filter");
        saveState();
        renderDbqs();
        return;
      }

      // HIPP toggle
      const hippBtn = target.closest("[data-hipp-key]");
      if (hippBtn) {
        const key = hippBtn.getAttribute("data-hipp-key");
        state.openHipp[key] = !state.openHipp[key];
        saveState();
        const card = hippBtn.closest(".doc-card");
        if (card) {
          const existing = card.querySelector(".hipp-box");
          if (state.openHipp[key] && !existing) {
            const parts = key.split("-");
            const docNum = parseInt(parts[parts.length - 1], 10);
            const dbqId = parts.slice(0, -1).join("-");
            const dbq = getAllDbqs().find(function (d) { return d.id === dbqId; });
            const doc = dbq && (dbq.documents || []).find(function (x) { return x.num === docNum; });
            if (doc) {
              const box = document.createElement("div");
              box.className = "hipp-box";
              box.textContent = doc.hipp;
              card.appendChild(box);
            }
            hippBtn.textContent = "Hide HIPP hint";
          } else if (!state.openHipp[key] && existing) {
            existing.remove();
            hippBtn.textContent = "HIPP sourcing hint";
          }
        }
        return;
      }

      // DBQ Timer controls
      const timerToggle = target.closest("[data-timer-toggle]");
      if (timerToggle) {
        toggleTimer(timerToggle.getAttribute("data-timer-toggle"));
        return;
      }
      const timerReset = target.closest("[data-timer-reset]");
      if (timerReset) {
        resetTimer(timerReset.getAttribute("data-timer-reset"));
        return;
      }

      // Scour preset chip
      const scourChip = target.closest("[data-scour-topic]");
      if (scourChip) {
        const topic = scourChip.getAttribute("data-scour-topic");
        const input = document.getElementById("scour-input");
        if (input) input.value = topic;
        runLiveScour(topic);
        return;
      }
    });

    // Rubric checkboxes & Essay textarea auto-save
    document.body.addEventListener("change", function (e) {
      const cb = e.target.closest("[data-rubric-dbq][data-rubric-id]");
      if (cb) {
        const dbqId = cb.getAttribute("data-rubric-dbq");
        const critId = cb.getAttribute("data-rubric-id");
        if (!state.dbqRubric[dbqId]) state.dbqRubric[dbqId] = {};
        state.dbqRubric[dbqId][critId] = cb.checked;
        saveState();
        const scoreEl = document.getElementById("rubric-score-" + dbqId);
        if (scoreEl) {
          scoreEl.textContent = "Self-Score: " + getRubricScore(dbqId) + " / 7 pts";
        }
      }
    });

    document.body.addEventListener("input", function (e) {
      const ta = e.target.closest("[data-essay-dbq]");
      if (ta) {
        const dbqId = ta.getAttribute("data-essay-dbq");
        state.dbqDrafts[dbqId] = ta.value;
        saveState();
        const wcEl = document.getElementById("word-count-" + dbqId);
        if (wcEl) wcEl.textContent = countWords(ta.value) + " words";
      }
    });

    // Scour search form
    const scourForm = document.getElementById("scour-form");
    if (scourForm) {
      scourForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const input = document.getElementById("scour-input");
        if (input) runLiveScour(input.value);
      });
    }

    // JSON importer
    const importBtn = document.getElementById("import-json-btn");
    if (importBtn) {
      importBtn.addEventListener("click", handleJsonImport);
    }
  }

  async function init() {
    applyTheme(state.theme);
    renderScourPresetsAndDirectory();
    renderMcqs();
    renderDbqs();
    bindEvents();

    if (window.Unit5Scour && window.Unit5Scour.loadSupplementalJson) {
      const sup = await window.Unit5Scour.loadSupplementalJson();
      if (sup) {
        if (Array.isArray(sup.primarySources) && sup.primarySources.length > 0) {
          supplementalSources = sup.primarySources;
          renderSupplementalBadge();
        }
        let updated = false;
        if (Array.isArray(sup.mcqs) && sup.mcqs.length > 0 && !state.importedMcqSets.some(function (s) { return s.id === "supplement-mcqs"; })) {
          state.importedMcqSets.push({
            id: "supplement-mcqs",
            title: "Pre-Scoured Supplement MCQs",
            topicRange: "Unit 5 Supplement",
            topicGroup: "sectionalism",
            stimulusType: "Web Scoured",
            excerpt: "Additional questions loaded from data/scoured-supplement.json.",
            citation: "Local Scoured Archive",
            questions: sup.mcqs
          });
          updated = true;
        }
        if (updated) {
          renderMcqs();
        }
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
