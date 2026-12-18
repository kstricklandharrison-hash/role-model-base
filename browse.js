(() => {
  "use strict";

  // 1. YOUR TEACHERS LIST (add more teachers/mentors here)
  const MB_TEACHERS = [
    {
      id: "t1",
      displayName: "Ms. Elena Vance, M.Ed.",
      title: "Independent Homeschool & Online Teacher",
      role: "teacher",
      levels: ["early_childhood", "elementary", "middle_school"],
      ageRange: { minAge: 8, maxAge: 14, openEnded: false },
      grades: ["K-2", "3-5", "6-8"],
      location: { city: "Raleigh", state: "NC", zipCode: "27601" },
      modality: ["online", "in_person"],
      specialtyTags: [
        "writing_composition",
        "reading_phonics",
        "homeschool_support",
        "study_habits_executive_function"
      ],
      payRates: [
        { cadence: "hour", currency: "USD", minAmount: 45 },
        { cadence: "month", currency: "USD", minAmount: 600 }
      ]
    },
    {
      id: "t2",
      displayName: "Maya Lin",
      title: "College & Career Mentor",
      role: "mentor",
      levels: ["college", "adult_non_grade"],
      ageRange: { minAge: 18, maxAge: null, openEnded: true },
      grades: ["none"],
      location: { city: "Broad Creek", state: "NC", zipCode: "28532" },
      modality: ["online"],
      specialtyTags: ["career_life_mentorship", "college_test_prep"],
      payRates: [
        { cadence: "week", currency: "USD", minAmount: 140 }
      ]
    }
  ];

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(value) {
    return String(value ?? "").trim().toLowerCase();
  }

  function formatPayRate(rate) {
    if (!rate || typeof rate !== "object") return "";
    const cadence = escapeHtml(rate.cadence || "session");
    const min = Number(rate.minAmount);
    const max = Number(rate.maxAmount);
    const hasMin = Number.isFinite(min);
    const hasMax = Number.isFinite(max);

    if (hasMin && hasMax && max !== min) {
      return `$${escapeHtml(min)}–$${escapeHtml(max)}/${cadence}`;
    }
    if (hasMin) {
      return `$${escapeHtml(min)}/${cadence}`;
    }
    return `Rate on request/${cadence}`;
  }

  function formatAgeRange(ageRange) {
    if (!ageRange || typeof ageRange !== "object") return "All ages";
    const min = Number.isFinite(Number(ageRange.minAge)) ? Number(ageRange.minAge) : null;
    const max = Number.isFinite(Number(ageRange.maxAge)) ? Number(ageRange.maxAge) : null;

    if (ageRange.openEnded && min !== null) return `${min}+`;
    if (min !== null && max !== null) return `${min}–${max}`;
    if (min !== null) return `${min}+`;
    return "All ages";
  }

  function formatLocation(location) {
    if (!location || typeof location !== "object") return "";
    const cityState = [location.city, location.state]
      .map((part) => String(part ?? "").trim())
      .filter(Boolean)
      .join(", ");
    const zip = String(location.zipCode ?? "").trim();
    return [cityState, zip].filter(Boolean).join(" ");
  }

  function getFilterValue(id) {
    const el = document.getElementById(id);
    if (!el || typeof el.value !== "string") return "";
    return el.value.trim();
  }

  // Fallback filter so the page still works even if an external filter file isn't loaded
  function fallbackFilterTeacherProfiles(teachers, filters) {
    const nameQ = normalizeText(filters.name);
    const cityStateQ = normalizeText(filters.cityState);
    const zipQ = normalizeText(filters.zipCode);
    const levelQ = normalizeText(filters.level);
    const cadenceQ = normalizeText(filters.payCadence);
    const ageNum = filters.age !== "" ? Number(filters.age) : null;
    const hasValidAge = ageNum !== null && Number.isFinite(ageNum);

    return teachers.filter((t) => {
      if (nameQ) {
        const hay = `${t.displayName ?? ""} ${t.title ?? ""}`.toLowerCase();
        if (!hay.includes(nameQ)) return false;
      }

      if (cityStateQ) {
        const locHay = `${t.location?.city ?? ""} ${t.location?.state ?? ""}`.toLowerCase();
        if (!locHay.includes(cityStateQ)) return false;
      }

      if (zipQ) {
        const zipHay = String(t.location?.zipCode ?? "").toLowerCase();
        if (!zipHay.startsWith(zipQ)) return false;
      }

      if (levelQ) {
        const levels = Array.isArray(t.levels) ? t.levels.map(normalizeText) : [];
        if (!levels.includes(levelQ)) return false;
      }

      if (hasValidAge) {
        const min = Number.isFinite(Number(t.ageRange?.minAge)) ? Number(t.ageRange.minAge) : -Infinity;
        const max = t.ageRange?.openEnded
          ? Infinity
          : (Number.isFinite(Number(t.ageRange?.maxAge)) ? Number(t.ageRange.maxAge) : Infinity);
        if (ageNum < min || ageNum > max) return false;
      }

      if (cadenceQ) {
        const rates = Array.isArray(t.payRates) ? t.payRates : [];
        const matchesCadence = rates.some((r) => normalizeText(r?.cadence) === cadenceQ);
        if (!matchesCadence) return false;
      }

      return true;
    });
  }

  // 2. THE CARD DRAWER (reads boxes -> filters -> paints cards)
  function renderBrowseCards() {
    const resultsEl = document.getElementById("mb-browse-results");
    if (!resultsEl) return;

    const filters = {
      name: getFilterValue("mb-filter-name"),
      cityState: getFilterValue("mb-filter-city-state"),
      zipCode: getFilterValue("mb-filter-zip"),
      age: getFilterValue("mb-filter-age"),
      level: getFilterValue("mb-filter-level"),
      payCadence: getFilterValue("mb-filter-cadence")
    };

    const filterFn =
      typeof window.filterTeacherProfiles === "function"
        ? window.filterTeacherProfiles
        : fallbackFilterTeacherProfiles;

    let matches = [];
    try {
      const raw = filterFn(MB_TEACHERS, filters);
      matches = Array.isArray(raw) ? raw : [];
    } catch (err) {
      console.error("MentorBridge filter error:", err);
      resultsEl.innerHTML = "<p>Unable to filter profiles right now.</p>";
      return;
    }

    if (matches.length === 0) {
      resultsEl.innerHTML = "<p>No teachers or mentors match those filters.</p>";
      return;
    }

    resultsEl.innerHTML = matches
      .map((t) => {
        const rates =
          Array.isArray(t.payRates) && t.payRates.length
            ? t.payRates.map(formatPayRate).filter(Boolean).join(" · ")
            : "Rate on request";
        const ages = escapeHtml(formatAgeRange(t.ageRange));
        const levels = Array.isArray(t.levels) ? t.levels.map(escapeHtml).join(", ") : "";
        const loc = escapeHtml(formatLocation(t.location));
        const metaParts = [t.role, levels, `Ages ${ages}`]
          .filter(Boolean)
          .map(escapeHtml);

        return `
          <article class="mb-card">
            <h3>${escapeHtml(t.displayName || "Untitled Profile")}</h3>
            <p>${metaParts.join(" · ")}</p>
            ${loc ? `<p>${loc}</p>` : ""}
            <p>${rates}</p>
          </article>
        `;
      })
      .join("");
  }

  // 3. RE-DRAW WHENEVER ANY BOX CHANGES
  function bindBrowseFilters() {
    renderBrowseCards();
    document.querySelectorAll("[data-mb-filter]").forEach((input) => {
      if (input.dataset.mbBound === "1") return;
      input.dataset.mbBound = "1";
      const eventName =
        input.tagName === "SELECT" || input.type === "checkbox" || input.type === "radio"
          ? "change"
          : "input";
      input.addEventListener(eventName, renderBrowseCards);
    });
  }

  window.MB_TEACHERS = MB_TEACHERS;
  window.renderBrowseCards = renderBrowseCards;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindBrowseFilters, { once: true });
  } else {
    bindBrowseFilters();
  }
})();
