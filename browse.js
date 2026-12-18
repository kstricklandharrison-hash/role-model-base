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

// 2. THE CARD DRAWER (reads boxes -> filters -> paints cards)
function renderBrowseCards() {
  const resultsEl = document.getElementById("mb-browse-results");
  if (!resultsEl || typeof filterTeacherProfiles !== "function") return;

  const filters = {
    name: document.getElementById("mb-filter-name")?.value || "",
    cityState: document.getElementById("mb-filter-city-state")?.value || "",
    zipCode: document.getElementById("mb-filter-zip")?.value || "",
    age: document.getElementById("mb-filter-age")?.value || "",
    level: document.getElementById("mb-filter-level")?.value || "",
    payCadence: document.getElementById("mb-filter-cadence")?.value || ""
  };

  const matches = filterTeacherProfiles(MB_TEACHERS, filters);

  if (matches.length === 0) {
    resultsEl.innerHTML = "<p>No teachers or mentors match those filters.</p>";
    return;
  }

  resultsEl.innerHTML = matches
    .map((t) => {
      const rates = (t.payRates || [])
        .map((r) => `$${r.minAmount}/${r.cadence}`)
        .join(" · ");
      const ages = t.ageRange?.openEnded
        ? `${t.ageRange.minAge}+`
        : `${t.ageRange.minAge}–${t.ageRange.maxAge}`;

      return `
        <article class="mb-card">
          <h3>${t.displayName}</h3>
          <p>${t.role} · ${t.levels.join(", ")} · Ages ${ages}</p>
          <p>${t.location.city}, ${t.location.state} ${t.location.zipCode || ""}</p>
          <p>${rates}</p>
        </article>
      `;
    })
    .join("");
}

// 3. RE-DRAW WHENEVER ANY BOX CHANGES
document.addEventListener("DOMContentLoaded", () => {
  renderBrowseCards();
  document.querySelectorAll("[data-mb-filter]").forEach((input) => {
    input.addEventListener("input", renderBrowseCards);
    input.addEventListener("change", renderBrowseCards);
  });
});