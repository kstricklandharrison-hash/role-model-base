<<<<<<< HEAD
const MAX_SENTENCES = 5;

const profiles = [
  {
    id: "jordan-m",
    name: "Jordan M.",
    category: "role-model",
    status: "Verified",
    headline: "Math & Study Habits Mentor • Ages 9–14",
    whyLoveTeaching:
      "I love seeing a student shift from 'I cannot do this' to explaining a solution out loud. Math clicks faster when kids feel safe asking questions without judgment. Watching steady confidence carry over into other classes is why I mentor. I keep sessions focused, encouraging, and practical. Every small win builds real momentum.",
    howHelpSucceed: [
      "Breaks multi-step problems into short, clear checkpoints",
      "Asks students to teach back the rule in their own words",
      "Builds a calm 20-minute daily review habit"
    ],
    recordingOption: "Online session recordings or written recap notes (with family permission)",
    introVideoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    introVideoLabel: "60-second mentoring style intro (sample placeholder)"
  },
  {
    id: "maya-r",
    name: "Maya R.",
    category: "role-model",
    status: "Verified",
    headline: "Reading Confidence & Leadership Mentor • Ages 8–13",
    whyLoveTeaching:
      "Helping a hesitant reader find a book or topic that sparks curiosity is one of the best parts of mentoring. I love watching quiet students speak up with steady confidence. Clear structure helps young learners feel grounded from day one. I focus on effort and growth rather than perfection.",
    howHelpSucceed: [
      "Pairs structured reading practice with high-interest topics",
      "Tracks weekly reading milestones so progress feels visible",
      "Encourages calm self-checking before asking for rescue help"
    ],
    recordingOption: "Written session recap notes & approved online practice clips on request",
    introVideoUrl: "",
    introVideoLabel: "No intro video added yet (text & recap summary only)"
  },
  {
    id: "devon-t",
    name: "Devon T.",
    category: "role-model",
    status: "Screening",
    headline: "Goal-Setting & Sports/Focus Mentor • Ages 10–16",
    whyLoveTeaching:
      "I enjoy helping young people connect daily discipline with goals they actually care about. When a student learns how to reset after a tough day, their focus changes everywhere. I keep expectations clear, steady, and supportive. Consistency matters more than flashy pep talks.",
    howHelpSucceed: [
      "Sets one clear weekly goal with simple daily check-ins",
      "Uses quick focus resets for homework and practice blocks",
      "Reinforces accountability and respectful communication"
    ],
    recordingOption: "Session recap sheet after each meeting (no video recording during screening)",
    introVideoUrl: "",
    introVideoLabel: "Optional intro video slot ready"
  },
  {
    id: "elena-v",
    name: "Coach / Ms. Elena V.",
    category: "teacher",
    status: "Verified",
    headline: "Independent Homeschool & Online Teacher • Writing & Foundations",
    whyLoveTeaching:
      "Teaching independently lets me tailor explanations to how an individual child actually thinks. I love watching structured sentences and clear reasoning click into place. Patienctly guiding students through rough drafts builds lasting pride in their work. Clear routines remove guesswork for both students and parents.",
    howHelpSucceed: [
      "Uses step-by-step checklists from outline to final draft",
      "Checks understanding with quick warm-ups at the start of class",
      "Shares clear weekly skill targets with families"
    ],
    recordingOption: "Online class recordings available for review (with parent consent)",
    introVideoUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
    introVideoLabel: "Sample teaching walkthrough video (placeholder)"
  },
  {
    id: "marcus-h",
    name: "Mr. Marcus H.",
    category: "teacher",
    status: "Verified",
    headline: "Independent Online Teacher • STEM & Problem Solving",
    whyLoveTeaching:
      "I love helping students see how everyday science and problem solving fit together. When a learner spots their own mistake and fixes it calmly, real mastery begins. I keep lessons active, structured, and easy to follow at home.",
    howHelpSucceed: [
      "Demonstrates worked examples before guided student practice",
      "Turns common mistakes into a quick 'spot-the-trap' review",
      "Provides concise recap notes for at-home reinforcement"
    ],
    recordingOption: "Online session recording + step recap available upon family request",
    introVideoUrl: "",
    introVideoLabel: "No intro video added yet"
  }
];

const roleModelGrid = document.getElementById("roleModelGrid");
const teacherGrid = document.getElementById("teacherGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

const detailName = document.getElementById("detailName");
const detailRole = document.getElementById("detailRole");
const detailStatus = document.getElementById("detailStatus");
const detailWhy = document.getElementById("detailWhy");
const detailSuccessList = document.getElementById("detailSuccessList");
const detailRecording = document.getElementById("detailRecording");
const detailVideoInfo = document.getElementById("detailVideoInfo");
const detailVideoPreview = document.getElementById("detailVideoPreview");
const jumpToBookingBtn = document.getElementById("jumpToBookingBtn");

const bookingProvider = document.getElementById("bookingProvider");
const bookingFormat = document.getElementById("bookingFormat");
const bookingSlot = document.getElementById("bookingSlot");
const bookingRecording = document.getElementById("bookingRecording");
const bookingGoal = document.getElementById("bookingGoal");
const bookingForm = document.getElementById("bookingForm");
const bookingConfirmation = document.getElementById("bookingConfirmation");

const pitchForm = document.getElementById("pitchForm");
const pitchWhy = document.getElementById("pitchWhy");
const sentenceCounter = document.getElementById("sentenceCounter");
const sentenceWarning = document.getElementById("sentenceWarning");
const pitchPreviewOutput = document.getElementById("pitchPreviewOutput");

let activeFilter = "all";
let selectedProfileId = profiles[0].id;

function countSentences(text) {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  const matches = cleaned.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g);
  return matches ? matches.length : 0;
}

function toEmbedUrl(url) {
  if (!url) return "";
  const trimmed = url.trim();
  const watchMatch = trimmed.match(/[?&]v=([^&]+)/);
  if (watchMatch) {
    return `https://www.youtube.com/embed/${watchMatch[1]}`;
  }
  const shortMatch = trimmed.match(/youtu\.be\/([^?&]+)/);
  if (shortMatch) {
    return `https://www.youtube.com/embed/${shortMatch[1]}`;
  }
  return trimmed;
}

function createProfileCard(profile) {
  const card = document.createElement("article");
  card.className = "profile-card";

  const bulletsHtml = profile.howHelpSucceed
    .map((item) => `<li>${item}</li>`)
    .join("");

  const videoTag = profile.introVideoUrl
    ? `<span class="info-tag">Intro video included</span>`
    : `<span class="info-tag">Optional video slot</span>`;

  card.innerHTML = `
    <div>
      <div class="card-top">
        <div>
          <h3>${profile.name}</h3>
          <p class="muted">${profile.headline}</p>
        </div>
        <span class="badge">${profile.status}</span>
      </div>

      <p class="why-quote">${profile.whyLoveTeaching}</p>

      <ul class="clean-list">
        ${bulletsHtml}
      </ul>
    </div>

    <div>
      <div class="tag-row">
        <span class="info-tag">${profile.recordingOption}</span>
        ${videoTag}
      </div>

      <div class="card-actions">
        <button type="button" class="btn" data-preview-id="${profile.id}">Preview Profile</button>
        <button type="button" class="btn btn-primary" data-book-id="${profile.id}">Book Session</button>
      </div>
    </div>
  `;

  return card;
}

function renderCards() {
  roleModelGrid.innerHTML = "";
  teacherGrid.innerHTML = "";

  const roleModels = profiles.filter((p) => {
    if (p.category !== "role-model") return false;
    if (activeFilter === "verified") return p.status === "Verified";
    if (activeFilter === "screening") return p.status === "Screening";
    return true;
  });

  if (roleModels.length === 0) {
    roleModelGrid.innerHTML = `<p class="muted">No sample role models match this filter.</p>`;
  } else {
    roleModels.forEach((p) => roleModelGrid.appendChild(createProfileCard(p)));
  }

  const teachers = profiles.filter((p) => p.category === "teacher");
  teachers.forEach((p) => teacherGrid.appendChild(createProfileCard(p)));
}

function renderProfileDetail(profileId, scrollIntoView = false) {
  const profile = profiles.find((p) => p.id === profileId) || profiles[0];
  selectedProfileId = profile.id;

  detailStatus.textContent = profile.status;
  detailName.textContent = profile.name;
  detailRole.textContent = profile.headline;
  detailWhy.textContent = profile.whyLoveTeaching;
  detailRecording.textContent = profile.recordingOption;

  detailSuccessList.innerHTML = profile.howHelpSucceed
    .map((item) => `<li>${item}</li>`)
    .join("");

  const embedSrc = toEmbedUrl(profile.introVideoUrl);
  if (embedSrc) {
    detailVideoInfo.textContent = profile.introVideoLabel;
    detailVideoPreview.hidden = false;
    detailVideoPreview.innerHTML = `
      <iframe
        class="video-frame"
        src="${embedSrc}"
        title="${profile.name} intro video preview"
        allowfullscreen
      ></iframe>
    `;
  } else {
    detailVideoInfo.textContent = profile.introVideoLabel;
    detailVideoPreview.hidden = true;
    detailVideoPreview.innerHTML = "";
  }

  if (scrollIntoView) {
    document.getElementById("profileDetail").scrollIntoView({ behavior: "smooth" });
  }
}

function populateBookingDropdown() {
  bookingProvider.innerHTML = profiles
    .map((p) => `<option value="${p.id}">${p.name} — ${p.headline}</option>`)
    .join("");
  bookingProvider.value = selectedProfileId;
}

function updateSentenceCounter() {
  const count = countSentences(pitchWhy.value);
  sentenceCounter.textContent = `${count} / ${MAX_SENTENCES} sentences`;

  const overLimit = count > MAX_SENTENCES;
  sentenceCounter.classList.toggle("over-limit", overLimit);
  sentenceWarning.hidden = !overLimit;
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderCards();
  });
});

document.addEventListener("click", (event) => {
  const previewBtn = event.target.closest("[data-preview-id]");
  if (previewBtn) {
    renderProfileDetail(previewBtn.dataset.previewId, true);
    return;
  }

  const bookBtn = event.target.closest("[data-book-id]");
  if (bookBtn) {
    const id = bookBtn.dataset.bookId;
    renderProfileDetail(id, false);
    bookingProvider.value = id;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  }
});

jumpToBookingBtn.addEventListener("click", () => {
  bookingProvider.value = selectedProfileId;
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const provider = profiles.find((p) => p.id === bookingProvider.value) || profiles[0];
  const goalText = bookingGoal.value.trim() || "General mentorship / study support";

  bookingConfirmation.hidden = false;
  bookingConfirmation.innerHTML = `
    <strong>Demo Booking Request Ready:</strong> ${provider.name} •
    <strong>Format:</strong> ${bookingFormat.value} •
    <strong>Time:</strong> ${bookingSlot.value} •
    <strong>Recording / Recap:</strong> ${bookingRecording.value}<br />
    <span><strong>Focus Note:</strong> ${goalText}</span>
  `;
});

pitchWhy.addEventListener("input", updateSentenceCounter);

pitchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("pitchName").value.trim() || "Sample Mentor / Teacher";
  const roleType = document.getElementById("pitchRoleType").value;
  const whyText = pitchWhy.value.trim() || "Sample teaching motivation preview.";
  const sentenceCount = countSentences(whyText);
  const recordingChoice = document.getElementById("pitchRecording").value;
  const videoUrl = document.getElementById("pitchVideoUrl").value.trim();

  const successItems = (document.getElementById("pitchSuccess").value || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (sentenceCount > MAX_SENTENCES) {
    updateSentenceCounter();
    pitchWhy.focus();
    return;
  }

  pitchPreviewOutput.hidden = false;
  pitchPreviewOutput.innerHTML = `
    <strong>Preview for ${name}</strong> (${roleType} • ${sentenceCount}/${MAX_SENTENCES} sentences)<br />
    <p style="margin: 8px 0;">${whyText}</p>
    <div><strong>How I Help Students Succeed:</strong> ${
      successItems.length ? successItems.join(" • ") : "Structured steps & check-ins"
    }</div>
    <div><strong>Recordings / Recaps:</strong> ${recordingChoice}</div>
    <div><strong>Profile Video:</strong> ${videoUrl ? videoUrl : "None added (optional)"}</div>
  `;
});

renderCards();
renderProfileDetail(selectedProfileId, false);
populateBookingDropdown();
=======
const MAX_SENTENCES = 5;

const profiles = [
  {
    id: "jordan-m",
    name: "Jordan M.",
    category: "role-model",
    status: "Verified",
    headline: "Math & Study Habits Mentor • Ages 9–14",
    whyLoveTeaching:
      "I love seeing a student shift from 'I cannot do this' to explaining a solution out loud. Math clicks faster when kids feel safe asking questions without judgment. Watching steady confidence carry over into other classes is why I mentor. I keep sessions focused, encouraging, and practical. Every small win builds real momentum.",
    howHelpSucceed: [
      "Breaks multi-step problems into short, clear checkpoints",
      "Asks students to teach back the rule in their own words",
      "Builds a calm 20-minute daily review habit"
    ],
    recordingOption: "Online session recordings or written recap notes (with family permission)",
    introVideoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    introVideoLabel: "60-second mentoring style intro (sample placeholder)"
  },
  {
    id: "maya-r",
    name: "Maya R.",
    category: "role-model",
    status: "Verified",
    headline: "Reading Confidence & Leadership Mentor • Ages 8–13",
    whyLoveTeaching:
      "Helping a hesitant reader find a book or topic that sparks curiosity is one of the best parts of mentoring. I love watching quiet students speak up with steady confidence. Clear structure helps young learners feel grounded from day one. I focus on effort and growth rather than perfection.",
    howHelpSucceed: [
      "Pairs structured reading practice with high-interest topics",
      "Tracks weekly reading milestones so progress feels visible",
      "Encourages calm self-checking before asking for rescue help"
    ],
    recordingOption: "Written session recap notes & approved online practice clips on request",
    introVideoUrl: "",
    introVideoLabel: "No intro video added yet (text & recap summary only)"
  },
  {
    id: "devon-t",
    name: "Devon T.",
    category: "role-model",
    status: "Screening",
    headline: "Goal-Setting & Sports/Focus Mentor • Ages 10–16",
    whyLoveTeaching:
      "I enjoy helping young people connect daily discipline with goals they actually care about. When a student learns how to reset after a tough day, their focus changes everywhere. I keep expectations clear, steady, and supportive. Consistency matters more than flashy pep talks.",
    howHelpSucceed: [
      "Sets one clear weekly goal with simple daily check-ins",
      "Uses quick focus resets for homework and practice blocks",
      "Reinforces accountability and respectful communication"
    ],
    recordingOption: "Session recap sheet after each meeting (no video recording during screening)",
    introVideoUrl: "",
    introVideoLabel: "Optional intro video slot ready"
  },
  {
    id: "elena-v",
    name: "Coach / Ms. Elena V.",
    category: "teacher",
    status: "Verified",
    headline: "Independent Homeschool & Online Teacher • Writing & Foundations",
    whyLoveTeaching:
      "Teaching independently lets me tailor explanations to how an individual child actually thinks. I love watching structured sentences and clear reasoning click into place. Patienctly guiding students through rough drafts builds lasting pride in their work. Clear routines remove guesswork for both students and parents.",
    howHelpSucceed: [
      "Uses step-by-step checklists from outline to final draft",
      "Checks understanding with quick warm-ups at the start of class",
      "Shares clear weekly skill targets with families"
    ],
    recordingOption: "Online class recordings available for review (with parent consent)",
    introVideoUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
    introVideoLabel: "Sample teaching walkthrough video (placeholder)"
  },
  {
    id: "marcus-h",
    name: "Mr. Marcus H.",
    category: "teacher",
    status: "Verified",
    headline: "Independent Online Teacher • STEM & Problem Solving",
    whyLoveTeaching:
      "I love helping students see how everyday science and problem solving fit together. When a learner spots their own mistake and fixes it calmly, real mastery begins. I keep lessons active, structured, and easy to follow at home.",
    howHelpSucceed: [
      "Demonstrates worked examples before guided student practice",
      "Turns common mistakes into a quick 'spot-the-trap' review",
      "Provides concise recap notes for at-home reinforcement"
    ],
    recordingOption: "Online session recording + step recap available upon family request",
    introVideoUrl: "",
    introVideoLabel: "No intro video added yet"
  }
];

const roleModelGrid = document.getElementById("roleModelGrid");
const teacherGrid = document.getElementById("teacherGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

const detailName = document.getElementById("detailName");
const detailRole = document.getElementById("detailRole");
const detailStatus = document.getElementById("detailStatus");
const detailWhy = document.getElementById("detailWhy");
const detailSuccessList = document.getElementById("detailSuccessList");
const detailRecording = document.getElementById("detailRecording");
const detailVideoInfo = document.getElementById("detailVideoInfo");
const detailVideoPreview = document.getElementById("detailVideoPreview");
const jumpToBookingBtn = document.getElementById("jumpToBookingBtn");

const bookingProvider = document.getElementById("bookingProvider");
const bookingFormat = document.getElementById("bookingFormat");
const bookingSlot = document.getElementById("bookingSlot");
const bookingRecording = document.getElementById("bookingRecording");
const bookingGoal = document.getElementById("bookingGoal");
const bookingForm = document.getElementById("bookingForm");
const bookingConfirmation = document.getElementById("bookingConfirmation");

const pitchForm = document.getElementById("pitchForm");
const pitchWhy = document.getElementById("pitchWhy");
const sentenceCounter = document.getElementById("sentenceCounter");
const sentenceWarning = document.getElementById("sentenceWarning");
const pitchPreviewOutput = document.getElementById("pitchPreviewOutput");

let activeFilter = "all";
let selectedProfileId = profiles[0].id;

function countSentences(text) {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  const matches = cleaned.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g);
  return matches ? matches.length : 0;
}

function toEmbedUrl(url) {
  if (!url) return "";
  const trimmed = url.trim();
  const watchMatch = trimmed.match(/[?&]v=([^&]+)/);
  if (watchMatch) {
    return `https://www.youtube.com/embed/${watchMatch[1]}`;
  }
  const shortMatch = trimmed.match(/youtu\.be\/([^?&]+)/);
  if (shortMatch) {
    return `https://www.youtube.com/embed/${shortMatch[1]}`;
  }
  return trimmed;
}

function createProfileCard(profile) {
  const card = document.createElement("article");
  card.className = "profile-card";

  const bulletsHtml = profile.howHelpSucceed
    .map((item) => `<li>${item}</li>`)
    .join("");

  const videoTag = profile.introVideoUrl
    ? `<span class="info-tag">Intro video included</span>`
    : `<span class="info-tag">Optional video slot</span>`;

  card.innerHTML = `
    <div>
      <div class="card-top">
        <div>
          <h3>${profile.name}</h3>
          <p class="muted">${profile.headline}</p>
        </div>
        <span class="badge">${profile.status}</span>
      </div>

      <p class="why-quote">${profile.whyLoveTeaching}</p>

      <ul class="clean-list">
        ${bulletsHtml}
      </ul>
    </div>

    <div>
      <div class="tag-row">
        <span class="info-tag">${profile.recordingOption}</span>
        ${videoTag}
      </div>

      <div class="card-actions">
        <button type="button" class="btn" data-preview-id="${profile.id}">Preview Profile</button>
        <button type="button" class="btn btn-primary" data-book-id="${profile.id}">Book Session</button>
      </div>
    </div>
  `;

  return card;
}

function renderCards() {
  roleModelGrid.innerHTML = "";
  teacherGrid.innerHTML = "";

  const roleModels = profiles.filter((p) => {
    if (p.category !== "role-model") return false;
    if (activeFilter === "verified") return p.status === "Verified";
    if (activeFilter === "screening") return p.status === "Screening";
    return true;
  });

  if (roleModels.length === 0) {
    roleModelGrid.innerHTML = `<p class="muted">No sample role models match this filter.</p>`;
  } else {
    roleModels.forEach((p) => roleModelGrid.appendChild(createProfileCard(p)));
  }

  const teachers = profiles.filter((p) => p.category === "teacher");
  teachers.forEach((p) => teacherGrid.appendChild(createProfileCard(p)));
}

function renderProfileDetail(profileId, scrollIntoView = false) {
  const profile = profiles.find((p) => p.id === profileId) || profiles[0];
  selectedProfileId = profile.id;

  detailStatus.textContent = profile.status;
  detailName.textContent = profile.name;
  detailRole.textContent = profile.headline;
  detailWhy.textContent = profile.whyLoveTeaching;
  detailRecording.textContent = profile.recordingOption;

  detailSuccessList.innerHTML = profile.howHelpSucceed
    .map((item) => `<li>${item}</li>`)
    .join("");

  const embedSrc = toEmbedUrl(profile.introVideoUrl);
  if (embedSrc) {
    detailVideoInfo.textContent = profile.introVideoLabel;
    detailVideoPreview.hidden = false;
    detailVideoPreview.innerHTML = `
      <iframe
        class="video-frame"
        src="${embedSrc}"
        title="${profile.name} intro video preview"
        allowfullscreen
      ></iframe>
    `;
  } else {
    detailVideoInfo.textContent = profile.introVideoLabel;
    detailVideoPreview.hidden = true;
    detailVideoPreview.innerHTML = "";
  }

  if (scrollIntoView) {
    document.getElementById("profileDetail").scrollIntoView({ behavior: "smooth" });
  }
}

function populateBookingDropdown() {
  bookingProvider.innerHTML = profiles
    .map((p) => `<option value="${p.id}">${p.name} — ${p.headline}</option>`)
    .join("");
  bookingProvider.value = selectedProfileId;
}

function updateSentenceCounter() {
  const count = countSentences(pitchWhy.value);
  sentenceCounter.textContent = `${count} / ${MAX_SENTENCES} sentences`;

  const overLimit = count > MAX_SENTENCES;
  sentenceCounter.classList.toggle("over-limit", overLimit);
  sentenceWarning.hidden = !overLimit;
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderCards();
  });
});

document.addEventListener("click", (event) => {
  const previewBtn = event.target.closest("[data-preview-id]");
  if (previewBtn) {
    renderProfileDetail(previewBtn.dataset.previewId, true);
    return;
  }

  const bookBtn = event.target.closest("[data-book-id]");
  if (bookBtn) {
    const id = bookBtn.dataset.bookId;
    renderProfileDetail(id, false);
    bookingProvider.value = id;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  }
});

jumpToBookingBtn.addEventListener("click", () => {
  bookingProvider.value = selectedProfileId;
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const provider = profiles.find((p) => p.id === bookingProvider.value) || profiles[0];
  const goalText = bookingGoal.value.trim() || "General mentorship / study support";

  bookingConfirmation.hidden = false;
  bookingConfirmation.innerHTML = `
    <strong>Demo Booking Request Ready:</strong> ${provider.name} •
    <strong>Format:</strong> ${bookingFormat.value} •
    <strong>Time:</strong> ${bookingSlot.value} •
    <strong>Recording / Recap:</strong> ${bookingRecording.value}<br />
    <span><strong>Focus Note:</strong> ${goalText}</span>
  `;
});

pitchWhy.addEventListener("input", updateSentenceCounter);

pitchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("pitchName").value.trim() || "Sample Mentor / Teacher";
  const roleType = document.getElementById("pitchRoleType").value;
  const whyText = pitchWhy.value.trim() || "Sample teaching motivation preview.";
  const sentenceCount = countSentences(whyText);
  const recordingChoice = document.getElementById("pitchRecording").value;
  const videoUrl = document.getElementById("pitchVideoUrl").value.trim();

  const successItems = (document.getElementById("pitchSuccess").value || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (sentenceCount > MAX_SENTENCES) {
    updateSentenceCounter();
    pitchWhy.focus();
    return;
  }

  pitchPreviewOutput.hidden = false;
  pitchPreviewOutput.innerHTML = `
    <strong>Preview for ${name}</strong> (${roleType} • ${sentenceCount}/${MAX_SENTENCES} sentences)<br />
    <p style="margin: 8px 0;">${whyText}</p>
    <div><strong>How I Help Students Succeed:</strong> ${
      successItems.length ? successItems.join(" • ") : "Structured steps & check-ins"
    }</div>
    <div><strong>Recordings / Recaps:</strong> ${recordingChoice}</div>
    <div><strong>Profile Video:</strong> ${videoUrl ? videoUrl : "None added (optional)"}</div>
  `;
});

renderCards();
renderProfileDetail(selectedProfileId, false);
populateBookingDropdown();
>>>>>>> df8db7695399ed3752afe093660bacc7f74e5060
updateSentenceCounter();