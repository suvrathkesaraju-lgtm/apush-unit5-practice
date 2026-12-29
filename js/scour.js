/* APUSH Unit 5 — Live Web Scourer & Curated Resource Directory */
/* Queries CORS-friendly public APIs: Library of Congress, Wikisource, Wikipedia */
window.Unit5Scour = (function () {
  const TIMEOUT_MS = 8500;

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function stripHtml(html) {
    return String(html || "")
      .replace(/<[^>]*>/g, "")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, "&")
      .replace(/&#039;|&apos;/g, "'")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .trim();
  }

  async function fetchJsonWithTimeout(url) {
    const controller = new AbortController();
    const timer = setTimeout(function () {
      controller.abort();
    }, TIMEOUT_MS);
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) {
        throw new Error("HTTP " + res.status);
      }
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function scourLibraryOfCongress(query) {
    const url =
      "https://www.loc.gov/search/?q=" +
      encodeURIComponent(query + " 1844..1877") +
      "&fo=json&c=6";
    const data = await fetchJsonWithTimeout(url);
    const items = Array.isArray(data.results) ? data.results : [];
    return items.slice(0, 6).map(function (item) {
      const desc = Array.isArray(item.description)
        ? item.description[0]
        : item.description || "";
      const thumb =
        Array.isArray(item.image_url) && item.image_url.length > 0
          ? item.image_url[0]
          : "";
      return {
        title: item.title || "Untitled Library of Congress Item",
        url: item.url || item.id || "https://www.loc.gov/",
        date: item.date || "",
        snippet: String(desc).slice(0, 180),
        image: thumb
      };
    });
  }

  async function scourWikisource(query) {
    const url =
      "https://en.wikisource.org/w/api.php?origin=*&action=query&list=search&srsearch=" +
      encodeURIComponent(query) +
      "&srlimit=5&format=json";
    const data = await fetchJsonWithTimeout(url);
    const items =
      data && data.query && Array.isArray(data.query.search)
        ? data.query.search
        : [];
    return items.map(function (item) {
      return {
        title: item.title || "Wikisource Document",
        url:
          "https://en.wikisource.org/wiki/" +
          encodeURIComponent((item.title || "").replace(/ /g, "_")),
        snippet: stripHtml(item.snippet).slice(0, 180)
      };
    });
  }

  async function scourWikipedia(query) {
    const url =
      "https://en.wikipedia.org/w/api.php?origin=*&action=query&list=search&srsearch=" +
      encodeURIComponent(query + " US history") +
      "&srlimit=5&format=json";
    const data = await fetchJsonWithTimeout(url);
    const items =
      data && data.query && Array.isArray(data.query.search)
        ? data.query.search
        : [];
    return items.map(function (item) {
      return {
        title: item.title || "Wikipedia Article",
        url:
          "https://en.wikipedia.org/wiki/" +
          encodeURIComponent((item.title || "").replace(/ /g, "_")),
        snippet: stripHtml(item.snippet).slice(0, 180)
      };
    });
  }

  async function scourWebSources(query) {
    const cleanQuery = String(query || "").trim();
    if (!cleanQuery) {
      return { loc: [], wikisource: [], wikipedia: [], errors: {} };
    }

    const [locRes, wsRes, wpRes] = await Promise.allSettled([
      scourLibraryOfCongress(cleanQuery),
      scourWikisource(cleanQuery),
      scourWikipedia(cleanQuery)
    ]);

    return {
      query: cleanQuery,
      loc: locRes.status === "fulfilled" ? locRes.value : [],
      wikisource: wsRes.status === "fulfilled" ? wsRes.value : [],
      wikipedia: wpRes.status === "fulfilled" ? wpRes.value : [],
      errors: {
        loc: locRes.status === "rejected" ? String(locRes.reason.message || locRes.reason) : null,
        wikisource: wsRes.status === "rejected" ? String(wsRes.reason.message || wsRes.reason) : null,
        wikipedia: wpRes.status === "rejected" ? String(wpRes.reason.message || wpRes.reason) : null
      }
    };
  }

  async function loadSupplementalJson() {
    if (window.location.protocol === "file:") {
      return null;
    }
    try {
      const data = await fetchJsonWithTimeout("data/scoured-supplement.json");
      if (!data || typeof data !== "object") return null;
      return data;
    } catch (_err) {
      return null;
    }
  }

  const PRESET_TOPICS = [
    "Manifest Destiny",
    "Mexican-American War",
    "Compromise of 1850",
    "Kansas-Nebraska Act",
    "Dred Scott",
    "Emancipation Proclamation",
    "Freedmen's Bureau",
    "Compromise of 1877"
  ];

  const CURATED_DIRECTORY = [
    {
      name: "College Board AP Central — Past APUSH Exam Questions & DBQs",
      url: "https://apcentral.collegeboard.org/courses/ap-united-states-history/exam/past-exam-questions",
      desc: "Official released free-response questions, DBQs, scoring guidelines, and sample student essays."
    },
    {
      name: "Khan Academy — AP U.S. History Period 5 (1844–1877)",
      url: "https://www.khanacademy.org/humanities/ap-us-history/period-5",
      desc: "Stimulus-based practice quizzes, video lectures, and unit reviews for Topics 5.1–5.12."
    },
    {
      name: "Fiveable — APUSH Unit 5 Study Guides & Practice",
      url: "https://library.fiveable.me/apush/unit-5",
      desc: "Concise key-concept reviews, timelines, and cram sheets covering Manifest Destiny through Reconstruction."
    },
    {
      name: "Gilder Lehrman Institute — APUSH Period 5 Archive",
      url: "https://ap.gilderlehrman.org/period/5",
      desc: "Curated primary-source documents, historian essays, and thematic timelines for 1844–1877."
    },
    {
      name: "Library of Congress — Civil War & Reconstruction Collections",
      url: "https://www.loc.gov/collections/",
      desc: "Digitized photographs, political cartoons, maps, manuscripts, and slave narratives."
    },
    {
      name: "OpenStax U.S. History — Chapters 11–16 (Free Textbook)",
      url: "https://openstax.org/details/books/us-history",
      desc: "Open-licensed college textbook covering westward expansion, antebellum conflict, the Civil War, and Reconstruction."
    }
  ];

  return {
    escapeHtml: escapeHtml,
    scourWebSources: scourWebSources,
    loadSupplementalJson: loadSupplementalJson,
    PRESET_TOPICS: PRESET_TOPICS,
    CURATED_DIRECTORY: CURATED_DIRECTORY
  };
})();
