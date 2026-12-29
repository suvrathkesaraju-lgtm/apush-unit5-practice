/* APUSH Unit 5 — Responsive Inline SVG Chart & Graph Renderer */
/* Plain script (no ES modules) so charts work via both file:// and http:// */
window.Unit5Charts = (function () {
  "use strict";

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmtVal(val, format) {
    const n = Number(val);
    if (!Number.isFinite(n)) return String(val);
    if (format === "thousands") {
      return Math.round(n).toLocaleString("en-US");
    }
    if (format === "k") {
      if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
      if (n >= 1000) return Math.round(n / 1000) + "k";
      return String(Math.round(n));
    }
    if (format === "percent") {
      return (Number.isInteger(n) ? n : n.toFixed(1)) + "%";
    }
    if (format === "index") {
      return Math.round(n).toLocaleString("en-US");
    }
    return Number.isInteger(n) ? String(n) : n.toFixed(1);
  }

  function renderLegend(series) {
    if (!Array.isArray(series) || series.length === 0) return "";
    return (
      '<div class="chart-legend" role="list" aria-label="Chart legend">' +
      series
        .map(function (s) {
          return (
            '<span class="chart-legend-item" role="listitem">' +
            '<span class="chart-legend-swatch" style="background:' + esc(s.color || "var(--primary)") + ';"></span>' +
            "<span>" + esc(s.label) + "</span>" +
            "</span>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  /* 1. Grouped Vertical Bar Chart (supports optional dual Y-axis via series[i].axis === 'right') */
  function renderGroupedBar(spec) {
    const cats = spec.categories || [];
    const series = spec.series || [];
    const hasRightAxis = series.some(function (s) { return s.axis === "right"; });
    const w = 720;
    const h = 300;
    const padL = 62;
    const padR = hasRightAxis ? 58 : 24;
    const padT = 26;
    const padB = 48;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const leftSeries = series.filter(function (s) { return s.axis !== "right"; });
    const rightSeries = series.filter(function (s) { return s.axis === "right"; });

    const leftMaxRaw = spec.maxValue || Math.max(1, ...leftSeries.reduce(function (acc, s) { return acc.concat(s.values || []); }, [0]));
    const leftNiceMax = spec.maxValue || niceCeil(leftMaxRaw);

    const rightMaxRaw = hasRightAxis
      ? spec.rightMaxValue || Math.max(1, ...rightSeries.reduce(function (acc, s) { return acc.concat(s.values || []); }, [0]))
      : 1;
    const rightNiceMax = hasRightAxis ? (spec.rightMaxValue || niceCeil(rightMaxRaw)) : 1;

    const leftFmt = spec.valueFormat || "number";
    const rightFmt = spec.rightValueFormat || leftFmt;

    const gridSteps = 4;
    let gridSvg = "";
    for (let i = 0; i <= gridSteps; i++) {
      const frac = i / gridSteps;
      const y = padT + plotH - frac * plotH;
      const lv = leftNiceMax * frac;
      gridSvg +=
        '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y.toFixed(1) +
        '" stroke="var(--border)" stroke-dasharray="' + (i === 0 ? "none" : "4 4") + '" stroke-width="1"/>' +
        '<text x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="var(--muted)">' +
        esc(fmtVal(lv, leftFmt === "thousands" ? "k" : leftFmt)) + "</text>";

      if (hasRightAxis) {
        const rv = rightNiceMax * frac;
        gridSvg +=
          '<text x="' + (w - padR + 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="start" font-size="11" fill="var(--muted)">' +
          esc(fmtVal(rv, rightFmt)) + "</text>";
      }
    }

    const groupCount = Math.max(1, cats.length);
    const groupW = plotW / groupCount;
    const innerPad = Math.min(24, groupW * 0.16);
    const availW = groupW - innerPad * 2;
    const barGap = 6;
    const barW = Math.max(14, (availW - barGap * (series.length - 1)) / Math.max(1, series.length));

    let barsSvg = "";
    cats.forEach(function (cat, ci) {
      const groupStart = padL + ci * groupW;
      const centerX = groupStart + groupW / 2;
      const totalBarsW = barW * series.length + barGap * (series.length - 1);
      const startX = centerX - totalBarsW / 2;

      series.forEach(function (s, si) {
        const val = Number((s.values || [])[ci] || 0);
        const isRight = s.axis === "right";
        const maxRef = isRight ? rightNiceMax : leftNiceMax;
        const fmt = isRight ? rightFmt : (s.format || leftFmt);
        const barH = Math.max(0, (val / maxRef) * plotH);
        const x = startX + si * (barW + barGap);
        const y = padT + plotH - barH;
        const color = s.color || "var(--primary)";
        const labelVal = s.valueLabels && s.valueLabels[ci] ? s.valueLabels[ci] : fmtVal(val, fmt === "thousands" ? "k" : fmt);

        barsSvg +=
          '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + barH.toFixed(1) +
          '" rx="3" fill="' + esc(color) + '">' +
          "<title>" + esc(cat + " — " + s.label + ": " + fmtVal(val, fmt)) + "</title></rect>" +
          '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + Math.max(12, y - 5).toFixed(1) +
          '" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">' +
          esc(labelVal) + "</text>";
      });

      barsSvg +=
        '<text x="' + centerX.toFixed(1) + '" y="' + (padT + plotH + 22) +
        '" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">' + esc(cat) + "</text>";
    });

    const axisTitles =
      (spec.yLabel
        ? '<text x="16" y="' + (padT + plotH / 2) + '" text-anchor="middle" font-size="11" font-weight="600" fill="var(--muted)" transform="rotate(-90 16 ' + (padT + plotH / 2) + ')">' + esc(spec.yLabel) + "</text>"
        : "") +
      (hasRightAxis && spec.rightYLabel
        ? '<text x="' + (w - 12) + '" y="' + (padT + plotH / 2) + '" text-anchor="middle" font-size="11" font-weight="600" fill="var(--muted)" transform="rotate(90 ' + (w - 12) + ' ' + (padT + plotH / 2) + ')">' + esc(spec.rightYLabel) + "</text>"
        : "");

    return (
      '<svg class="chart-svg" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + esc(spec.title || "Bar chart") + '">' +
      gridSvg + barsSvg + axisTitles + "</svg>" +
      renderLegend(series)
    );
  }

  /* 2. Horizontal Dual-Metric Comparison Chart (e.g., 1860 Election Pop % vs Electoral Votes) */
  function renderHorizontalCompare(spec) {
    const items = spec.items || [];
    const mA = spec.metricA || { label: "Metric A", max: 100, color: "var(--primary)", format: "percent" };
    const mB = spec.metricB || { label: "Metric B", max: 100, color: "var(--accent)", format: "number" };
    const w = 720;
    const rowH = 56;
    const padL = 185;
    const padR = 72;
    const padT = 18;
    const padB = 18;
    const h = padT + items.length * rowH + padB;
    const plotW = w - padL - padR;

    let rowsSvg = "";
    items.forEach(function (it, idx) {
      const yTop = padT + idx * rowH;
      const valA = Number(it.a || 0);
      const valB = Number(it.b || 0);
      const wA = Math.max(2, (valA / mA.max) * plotW);
      const wB = Math.max(2, (valB / mB.max) * plotW);

      rowsSvg +=
        '<text x="' + (padL - 12) + '" y="' + (yTop + 20) + '" text-anchor="end" font-size="12.5" font-weight="700" fill="var(--ink)">' + esc(it.label) + "</text>" +
        (it.sublabel
          ? '<text x="' + (padL - 12) + '" y="' + (yTop + 36) + '" text-anchor="end" font-size="10.5" fill="var(--muted)">' + esc(it.sublabel) + "</text>"
          : "") +
        // Bar A
        '<rect x="' + padL + '" y="' + (yTop + 8) + '" width="' + plotW + '" height="14" rx="3" fill="var(--surface-hover)"/>' +
        '<rect x="' + padL + '" y="' + (yTop + 8) + '" width="' + wA.toFixed(1) + '" height="14" rx="3" fill="' + esc(mA.color) + '">' +
        "<title>" + esc(it.label + " — " + mA.label + ": " + fmtVal(valA, mA.format)) + "</title></rect>" +
        '<text x="' + (padL + wA + 6).toFixed(1) + '" y="' + (yTop + 19) + '" font-size="11" font-weight="700" fill="var(--ink)">' + esc(fmtVal(valA, mA.format)) + "</text>" +
        // Bar B
        '<rect x="' + padL + '" y="' + (yTop + 26) + '" width="' + plotW + '" height="14" rx="3" fill="var(--surface-hover)"/>' +
        '<rect x="' + padL + '" y="' + (yTop + 26) + '" width="' + wB.toFixed(1) + '" height="14" rx="3" fill="' + esc(mB.color) + '">' +
        "<title>" + esc(it.label + " — " + mB.label + ": " + fmtVal(valB, mB.format)) + "</title></rect>" +
        '<text x="' + (padL + wB + 6).toFixed(1) + '" y="' + (yTop + 37) + '" font-size="11" font-weight="700" fill="var(--ink)">' + esc(it.bLabel || fmtVal(valB, mB.format)) + "</text>";

      if (idx < items.length - 1) {
        rowsSvg += '<line x1="12" y1="' + (yTop + rowH - 4) + '" x2="' + (w - 12) + '" y2="' + (yTop + rowH - 4) + '" stroke="var(--border)" stroke-width="1"/>';
      }
    });

    if (spec.thresholdB) {
      const tx = padL + (spec.thresholdB.value / mB.max) * plotW;
      rowsSvg +=
        '<line x1="' + tx.toFixed(1) + '" y1="6" x2="' + tx.toFixed(1) + '" y2="' + (h - 6) + '" stroke="var(--wrong)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<text x="' + tx.toFixed(1) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--wrong)">' + esc(spec.thresholdB.label) + "</text>";
    }

    return (
      '<svg class="chart-svg" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + esc(spec.title || "Comparison chart") + '">' +
      rowsSvg + "</svg>" +
      renderLegend([
        { label: mA.label, color: mA.color },
        { label: mB.label, color: mB.color }
      ])
    );
  }

  /* 3. 100% Stacked Horizontal Split Bars */
  function renderStacked100(spec) {
    const items = spec.items || [];
    const leftColor = spec.leftColor || "var(--primary)";
    const rightColor = spec.rightColor || "var(--accent)";
    const leftLabel = spec.leftLabel || "Group A";
    const rightLabel = spec.rightLabel || "Group B";
    const w = 720;
    const rowH = 44;
    const padL = 195;
    const padR = 24;
    const padT = 14;
    const padB = 26;
    const h = padT + items.length * rowH + padB;
    const plotW = w - padL - padR;

    let rowsSvg = "";
    items.forEach(function (it, idx) {
      const y = padT + idx * rowH + 8;
      const lPct = Math.max(0, Math.min(100, Number(it.left || 0)));
      const rPct = 100 - lPct;
      const lW = (lPct / 100) * plotW;
      const rW = plotW - lW;

      rowsSvg +=
        '<text x="' + (padL - 12) + '" y="' + (y + 18) + '" text-anchor="end" font-size="12.5" font-weight="600" fill="var(--ink)">' + esc(it.label) + "</text>" +
        '<rect x="' + padL + '" y="' + y + '" width="' + lW.toFixed(1) + '" height="26" fill="' + esc(leftColor) + '" rx="3">' +
        "<title>" + esc(it.label + " — " + leftLabel + ": " + lPct + "%") + "</title></rect>" +
        '<rect x="' + (padL + lW).toFixed(1) + '" y="' + y + '" width="' + rW.toFixed(1) + '" height="26" fill="' + esc(rightColor) + '" rx="3">' +
        "<title>" + esc(it.label + " — " + rightLabel + ": " + rPct + "%") + "</title></rect>";

      if (lPct >= 14) {
        rowsSvg +=
          '<text x="' + (padL + lW / 2).toFixed(1) + '" y="' + (y + 17) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">' +
          esc(it.leftText || Math.round(lPct) + "%") + "</text>";
      }
      if (rPct >= 14) {
        rowsSvg +=
          '<text x="' + (padL + lW + rW / 2).toFixed(1) + '" y="' + (y + 17) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">' +
          esc(it.rightText || Math.round(rPct) + "%") + "</text>";
      } else {
        rowsSvg +=
          '<text x="' + (padL + lW + rW - 5).toFixed(1) + '" y="' + (y + 17) + '" text-anchor="end" font-size="10.5" font-weight="700" fill="#ffffff">' +
          esc(it.rightText || Math.round(rPct) + "%") + "</text>";
      }
    });

    // Bottom 0-50-100% axis ticks
    [0, 25, 50, 75, 100].forEach(function (pct) {
      const tx = padL + (pct / 100) * plotW;
      rowsSvg +=
        '<line x1="' + tx + '" y1="' + padT + '" x2="' + tx + '" y2="' + (h - padB) + '" stroke="var(--border)" stroke-opacity="0.35" stroke-dasharray="3 3"/>' +
        '<text x="' + tx + '" y="' + (h - 8) + '" text-anchor="middle" font-size="10.5" fill="var(--muted)">' + pct + "%</text>";
    });

    return (
      '<svg class="chart-svg" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + esc(spec.title || "Stacked comparison chart") + '">' +
      rowsSvg + "</svg>" +
      renderLegend([
        { label: leftLabel, color: leftColor },
        { label: rightLabel, color: rightColor }
      ])
    );
  }

  /* 4. Multi-Series Line Chart (supports linear OR log10 scale for dramatic spikes like 9,000% inflation) */
  function renderLineChart(spec) {
    const labels = spec.labels || [];
    const series = spec.series || [];
    const useLog = Boolean(spec.logScale);
    const w = 720;
    const h = 290;
    const padL = 68;
    const padR = 38;
    const padT = 26;
    const padB = 46;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const allVals = series.reduce(function (acc, s) { return acc.concat(s.values || []); }, []);
    const yTicks = spec.yTicks || (useLog ? [100, 200, 500, 1000, 5000, 10000] : [0, 25, 50, 75, 100]);
    const minV = useLog ? Math.log10(Math.max(1, yTicks[0])) : Math.min(0, ...allVals, yTicks[0]);
    const maxV = useLog ? Math.log10(Math.max(10, yTicks[yTicks.length - 1])) : Math.max(...allVals, yTicks[yTicks.length - 1]);

    function mapY(val) {
      const scaled = useLog ? Math.log10(Math.max(1, val)) : val;
      const frac = maxV === minV ? 0 : (scaled - minV) / (maxV - minV);
      return padT + plotH - frac * plotH;
    }

    function mapX(idx) {
      if (labels.length <= 1) return padL + plotW / 2;
      return padL + (idx / (labels.length - 1)) * plotW;
    }

    let gridSvg = "";
    yTicks.forEach(function (tv, ti) {
      const y = mapY(tv);
      gridSvg +=
        '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y.toFixed(1) +
        '" stroke="var(--border)" stroke-dasharray="' + (ti === 0 ? "none" : "4 4") + '" stroke-width="1"/>' +
        '<text x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="var(--muted)">' +
        esc(fmtVal(tv, spec.valueFormat || "index")) + "</text>";
    });

    labels.forEach(function (lbl, i) {
      const x = mapX(i);
      gridSvg +=
        '<text x="' + x.toFixed(1) + '" y="' + (padT + plotH + 22) + '" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">' +
        esc(lbl) + "</text>";
    });

    let linesSvg = "";
    series.forEach(function (s, si) {
      const vals = s.values || [];
      const color = s.color || "var(--primary)";
      const pts = vals.map(function (v, i) {
        return mapX(i).toFixed(1) + "," + mapY(v).toFixed(1);
      });

      linesSvg +=
        '<polyline fill="none" stroke="' + esc(color) + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" points="' +
        pts.join(" ") + '"/>';

      vals.forEach(function (v, i) {
        const cx = mapX(i);
        const cy = mapY(v);
        const offset = s.labelOffset === "below" ? 17 : -10;
        const lblText = s.pointLabels && s.pointLabels[i] ? s.pointLabels[i] : fmtVal(v, spec.valueFormat || "index");
        linesSvg +=
          '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="4.5" fill="' + esc(color) + '" stroke="var(--surface)" stroke-width="2">' +
          "<title>" + esc(s.label + " (" + labels[i] + "): " + lblText) + "</title></circle>" +
          '<text x="' + cx.toFixed(1) + '" y="' + (cy + offset).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">' +
          esc(lblText) + "</text>";
      });
    });

    const yAxisTitle = spec.yLabel
      ? '<text x="16" y="' + (padT + plotH / 2) + '" text-anchor="middle" font-size="11" font-weight="600" fill="var(--muted)" transform="rotate(-90 16 ' + (padT + plotH / 2) + ')">' + esc(spec.yLabel) + "</text>"
      : "";

    return (
      '<svg class="chart-svg" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + esc(spec.title || "Line graph") + '">' +
      gridSvg + linesSvg + yAxisTitle + "</svg>" +
      renderLegend(series)
    );
  }

  function niceCeil(n) {
    if (n <= 0) return 10;
    const exp = Math.floor(Math.log10(n));
    const base = Math.pow(10, exp);
    const frac = n / base;
    if (frac <= 1) return 1 * base;
    if (frac <= 2) return 2 * base;
    if (frac <= 2.5) return 2.5 * base;
    if (frac <= 5) return 5 * base;
    return 10 * base;
  }

  function renderChart(spec) {
    if (!spec || typeof spec !== "object") return "";
    let body = "";
    if (spec.type === "grouped-bar") {
      body = renderGroupedBar(spec);
    } else if (spec.type === "horizontal-compare") {
      body = renderHorizontalCompare(spec);
    } else if (spec.type === "stacked-100") {
      body = renderStacked100(spec);
    } else if (spec.type === "line-chart") {
      body = renderLineChart(spec);
    } else {
      return "";
    }

    return (
      '<figure class="chart-wrapper">' +
      (spec.title ? '<figcaption class="chart-header"><strong class="chart-title">' + esc(spec.title) + "</strong>" +
        (spec.subtitle ? '<span class="chart-subtitle">' + esc(spec.subtitle) + "</span>" : "") +
        "</figcaption>" : "") +
      body +
      "</figure>"
    );
  }

  return {
    renderChart: renderChart
  };
})();
